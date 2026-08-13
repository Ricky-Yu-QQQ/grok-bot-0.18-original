#!/usr/bin/env node
// Mechanical splitter for Grok Bot 0.18.0 runtime bundles.
//
// Slices each unminified esbuild bundle at its per-module path-comment
// boundaries (lines like `// ../packages/foo/dist/bar.js`). Zero code
// modification: the concatenation of all segments in manifest order is
// byte-identical to the original bundle. The script asserts this before
// writing the split tree.
//
// Usage: node tools/split-bundles.mjs <macAsar> <winAsar> <outDir>

import { createHash } from "node:crypto";
import { closeSync, mkdirSync, openSync, readFileSync, readSync, writeFileSync } from "node:fs";
import path from "node:path";

const [macAsarPath, winAsarPath, outDir] = process.argv.slice(2);
if (!macAsarPath || !winAsarPath || !outDir) {
  console.error("usage: node tools/split-bundles.mjs <macAsar> <winAsar> <outDir>");
  process.exit(1);
}

const sha256 = (buf) => createHash("sha256").update(buf).digest("hex");

// --- minimal asar reader ---------------------------------------------------
function readAsarHeader(fd) {
  const lead = Buffer.alloc(16);
  readSync(fd, lead, 0, 16, 0);
  const jsonSize = lead.readUInt32LE(12);
  const hb = Buffer.alloc(jsonSize);
  readSync(fd, hb, 0, jsonSize, 16);
  return { header: JSON.parse(hb.toString("utf8")), base: 16 + jsonSize };
}

function listAsarFiles(node, prefix = "", out = []) {
  if (!node.files) return out;
  for (const [name, meta] of Object.entries(node.files)) {
    const p = prefix ? `${prefix}/${name}` : name;
    if (meta.files) listAsarFiles(meta, p, out);
    else out.push(p);
  }
  return out;
}

function findAsarNode(root, asarPath) {
  let node = root;
  for (const part of asarPath.split("/")) {
    node = node.files?.[part];
    if (!node) return null;
  }
  return node;
}

function readAsarFile(fd, asar, asarPath) {
  const node = findAsarNode(asar.header, asarPath);
  const buf = Buffer.alloc(node.size);
  readSync(fd, buf, 0, node.size, asar.base + Number(node.offset));
  return buf;
}

// --- bundle selection --------------------------------------------------------
// App-owned runtime code only: everything under dist/ except vendored
// third-party deps (dist/deps/), the minified renderer (dist/renderer/),
// and native binaries (dist/native/).
const isRuntimeBundle = (p) =>
  p.startsWith("dist/") &&
  !p.startsWith("dist/deps/") &&
  !p.startsWith("dist/renderer/") &&
  !p.startsWith("dist/native/") &&
  /\.(?:cjs|mjs|js)$/.test(p);

// --- splitter ------------------------------------------------------------------
const BOUNDARY = /^\/\/ (\S+?\.(?:[cm]?js|json))\r?$/;

function splitBundle(bytes) {
  const segments = [];
  let current = null;
  let start = 0;
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] !== 0x0a) continue;
    const from = start;
    const to = i + 1;
    const text = bytes.subarray(from, to).toString("latin1").replace(/\r?\n$/, "");
    const match = BOUNDARY.exec(text);
    if (match) {
      current = { declaredPath: match[1], from, to };
      segments.push(current);
    } else if (current) {
      current.to = to;
    }
    start = to;
  }
  if (start < bytes.length && current) current.to = bytes.length;
  const preludeEnd = segments.length > 0 ? segments[0].from : bytes.length;
  return [{ declaredPath: null, from: 0, to: preludeEnd }, ...segments];
}

// Layout normalization only — file CONTENTS are never touched, and every
// segment's full original comment path is preserved verbatim in
// split-manifest.json (declaredPath).
const CI_PREFIX = /^(?:private|tmp)\/tmp\/buildkite-job-[^/]+\/sand-release-build-[^/]+\//;
const PNPM_STORE = /^pnpm-virtual-store\/([^/]+)\/node_modules\/(.+)$/;

function sanitizePath(declared, used) {
  let p = declared.replace(/\\/g, "/");
  while (p.startsWith("../")) p = p.slice(3);
  p = p.replace(/^\/+/, "");
  p = p.replace(CI_PREFIX, "");
  p = p.replace(PNPM_STORE, "deps/$1/$2");
  p = p.replace(/[^A-Za-z0-9._/-]+/g, "_");
  if (!p || p === "." || p.split("/").includes("..")) p = `_unnamed_${declared.replace(/\W+/g, "_")}`;
  if (p.length > 180) p = `${p.slice(0, 140)}--${createHash("sha256").update(declared).digest("hex").slice(0, 12)}`;
  let unique = p;
  for (let n = 2; used.has(unique); n++) unique = `${p}--${n}`;
  used.add(unique);
  return unique;
}

// --- driver ----------------------------------------------------------------------
const macFd = openSync(macAsarPath, "r");
const winFd = openSync(winAsarPath, "r");
const macAsar = readAsarHeader(macFd);
const winAsar = readAsarHeader(winFd);

const bundles = listAsarFiles(macAsar.header).filter(isRuntimeBundle).sort();
const verbatimDir = path.join(outDir, "bundles-verbatim");
const splitRoot = path.join(outDir, "split");
mkdirSync(verbatimDir, { recursive: true });
mkdirSync(splitRoot, { recursive: true });

const manifest = {
  generatedBy: "tools/split-bundles.mjs",
  policy: "byte slices at esbuild module-path comment boundaries; zero modification",
  macAsarSha256: sha256(readFileSync(macAsarPath)),
  winAsarSha256: sha256(readFileSync(winAsarPath)),
  bundles: [],
};

for (const bundlePath of bundles) {
  const bytes = readAsarFile(macFd, macAsar, bundlePath);
  const winNode = findAsarNode(winAsar.header, bundlePath);
  const winBytes = winNode ? readAsarFile(winFd, winAsar, bundlePath) : null;

  // lossless-reassembly assertion before anything is written
  const segments = splitBundle(bytes);
  {
    let cursor = 0;
    const parts = [];
    for (const seg of segments) {
      if (seg.from !== cursor) throw new Error(`${bundlePath}: non-contiguous slice at ${seg.from}`);
      parts.push(bytes.subarray(seg.from, seg.to));
      cursor = seg.to;
    }
    if (cursor !== bytes.length || !Buffer.concat(parts).equals(bytes)) {
      throw new Error(`${bundlePath}: reassembly mismatch`);
    }
  }

  // verbatim copy (macOS arm64 build is the canonical artifact)
  const vPath = path.join(verbatimDir, bundlePath);
  mkdirSync(path.dirname(vPath), { recursive: true });
  writeFileSync(vPath, bytes);

  const used = new Set();
  const entries = [];
  const splitBundleDir = path.join(splitRoot, bundlePath);
  mkdirSync(splitBundleDir, { recursive: true });
  writeFileSync(path.join(splitBundleDir, "_prelude.txt"), bytes.subarray(0, segments[0].to));
  for (const seg of segments.slice(1)) {
    const rel = sanitizePath(seg.declaredPath, used);
    const segPath = path.join(splitBundleDir, rel);
    mkdirSync(path.dirname(segPath), { recursive: true });
    writeFileSync(segPath, bytes.subarray(seg.from, seg.to));
    entries.push({ path: rel, declaredPath: seg.declaredPath, byteOffset: seg.from, bytes: seg.to - seg.from });
  }

  manifest.bundles.push({
    bundle: bundlePath,
    bytes: bytes.length,
    sha256Mac: sha256(bytes),
    sha256Win: winBytes ? sha256(winBytes) : null,
    identicalAcrossPlatforms: winBytes ? winBytes.equals(bytes) : null,
    segments: entries.length,
    segmentsManifest: entries,
  });
}

closeSync(macFd);
closeSync(winFd);
writeFileSync(path.join(outDir, "split-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");

const totalSegs = manifest.bundles.reduce((n, b) => n + b.segments, 0);
console.log(`bundles: ${manifest.bundles.length}, segments: ${totalSegs}`);
for (const b of manifest.bundles) {
  console.log(
    `${String(b.segments).padStart(5)} segs  ${b.identicalAcrossPlatforms === false ? "MAC!=WIN" : "mac=win"}  ${b.bundle}`
  );
}
