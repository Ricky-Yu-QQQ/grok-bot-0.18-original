// ../packages/agent-store-sync/dist/safe-paths.js
var fs = __toESM(require("node:fs"), 1);
var path = __toESM(require("node:path"), 1);
var UnsafeAgentStorePathError = class extends Error {
  constructor(options2) {
    super(options2.message);
    this.name = "UnsafeAgentStorePathError";
    this.code = options2.code;
    this.relPath = options2.relPath;
    this.failedPath = options2.failedPath;
  }
};
var MAX_SEGMENT_LENGTH_BYTES = 255;
var WINDOWS_RESERVED = /* @__PURE__ */ new Set([
  "con",
  "prn",
  "aux",
  "nul",
  "com1",
  "com2",
  "com3",
  "com4",
  "com5",
  "com6",
  "com7",
  "com8",
  "com9",
  "lpt1",
  "lpt2",
  "lpt3",
  "lpt4",
  "lpt5",
  "lpt6",
  "lpt7",
  "lpt8",
  "lpt9"
]);
var WINDOWS_FORBIDDEN_FILENAME_CHARS = /[<>:"|?*]/;
function normalizeRelPath(relPath) {
  if (typeof relPath !== "string" || relPath.length === 0) {
    throw new UnsafeAgentStorePathError({
      code: "empty_path",
      message: "Agent store relative path must be a non-empty string",
      relPath
    });
  }
  if (relPath.includes("\0")) {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: "Agent store relative path must not contain NUL bytes",
      relPath
    });
  }
  if (path.posix.isAbsolute(relPath) || path.win32.isAbsolute(relPath)) {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: `Agent store relative path must not be absolute: ${relPath}`,
      relPath
    });
  }
  const rawSegments = relPath.replaceAll("\\", "/").split("/");
  const segments = [];
  for (const raw of rawSegments) {
    if (raw.length === 0 || raw === ".") {
      continue;
    }
    if (raw === "..") {
      throw new UnsafeAgentStorePathError({
        code: "invalid_segment",
        message: `Agent store relative path must not contain '..': ${relPath}`,
        relPath
      });
    }
    assertSafeSegment({ segment: raw, relPath });
    segments.push(raw);
  }
  if (segments.length === 0) {
    throw new UnsafeAgentStorePathError({
      code: "empty_path",
      message: `Agent store relative path resolved to empty: ${relPath}`,
      relPath
    });
  }
  return segments.join("/");
}
function validateRawSegmentName(name17) {
  if (typeof name17 !== "string" || name17.length === 0) {
    throw new UnsafeAgentStorePathError({
      code: "empty_path",
      message: "Agent store segment name must be a non-empty string",
      relPath: name17
    });
  }
  if (name17 === "." || name17 === "..") {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: `Agent store segment name must not be '.' or '..': ${name17}`,
      relPath: name17
    });
  }
  if (name17.includes("/")) {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: `Agent store segment name must not contain '/': ${name17}`,
      relPath: name17
    });
  }
  if (name17.includes("\\")) {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: `Agent store segment name must not contain '\\\\': ${name17}`,
      relPath: name17
    });
  }
  assertSafeSegment({ segment: name17, relPath: name17 });
  return name17;
}
function assertSafeSegment({ segment, relPath }) {
  if (Buffer.byteLength(segment, "utf8") > MAX_SEGMENT_LENGTH_BYTES) {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: `Agent store path segment exceeds ${MAX_SEGMENT_LENGTH_BYTES} bytes: ${segment}`,
      relPath
    });
  }
  for (let i = 0; i < segment.length; i++) {
    const code = segment.charCodeAt(i);
    if (code < 32 || code === 127) {
      throw new UnsafeAgentStorePathError({
        code: "invalid_segment",
        message: `Agent store path segment contains control character (0x${code.toString(16)}): ${segment}`,
        relPath
      });
    }
  }
  const lastChar = segment.charAt(segment.length - 1);
  if (lastChar === "." || lastChar === " ") {
    throw new UnsafeAgentStorePathError({
      code: "invalid_segment",
      message: `Agent store path segment must not end with '.' or space (Windows trims these): ${segment}`,
      relPath
    });
  }
  const stem = segment.toLowerCase().split(".")[0];
  if (stem !== void 0 && WINDOWS_RESERVED.has(stem)) {
    throw new UnsafeAgentStorePathError({
      code: "reserved_name",
      message: `Agent store path segment uses a reserved device name: ${segment}`,
      relPath
    });
  }
}
function hasWindowsIncompatibleFilenameChars(relPath) {
  for (const segment of relPath.split("/")) {
    if (segment.length > 0 && WINDOWS_FORBIDDEN_FILENAME_CHARS.test(segment)) {
      return true;
    }
  }
  return false;
}
function assertWindowsMaterializableRelPath({ relPath, platform: platform2 = process.platform }) {
  if (platform2 !== "win32" || !hasWindowsIncompatibleFilenameChars(relPath)) {
    return;
  }
  throw new UnsafeAgentStorePathError({
    code: "windows_incompatible",
    message: `Agent store path is not materializable on Windows (illegal filename character < > : " | ? *): ${relPath}`,
    relPath
  });
}
function resolveSafeChildPath({ base, relPath }) {
  if (!path.isAbsolute(base)) {
    throw new UnsafeAgentStorePathError({
      code: "outside_base",
      message: `Agent store base must be absolute: ${base}`,
      relPath
    });
  }
  const normalized = normalizeRelPath(relPath);
  const resolvedBase = path.resolve(base);
  const resolved = path.resolve(resolvedBase, normalized);
  if (!isEqualOrParent({ parent: resolvedBase, candidate: resolved })) {
    throw new UnsafeAgentStorePathError({
      code: "outside_base",
      message: `Agent store relative path resolves outside the base: ${relPath}`,
      relPath,
      failedPath: resolved
    });
  }
  return resolved;
}
function isEqualOrParent({ parent, candidate }) {
  if (candidate === parent) {
    return true;
  }
  const withSep = parent.endsWith(path.sep) ? parent : parent + path.sep;
  return candidate.startsWith(withSep);
}
function safeWalk(base, options2 = {}) {
  var _a21;
  const fsModule = (_a21 = options2.fs) !== null && _a21 !== void 0 ? _a21 : fs;
  if (!path.isAbsolute(base)) {
    throw new UnsafeAgentStorePathError({
      code: "outside_base",
      message: `safeWalk base must be absolute: ${base}`,
      failedPath: base
    });
  }
  const resolvedBase = path.resolve(base);
  assertAncestorChainNoSymlinks(resolvedBase, fsModule);
  const baseStat = fsModule.lstatSync(resolvedBase);
  if (baseStat.isSymbolicLink()) {
    throw new UnsafeAgentStorePathError({
      code: "symlink_refused",
      message: `Refusing to walk symlinked agent store base: ${resolvedBase}`,
      failedPath: resolvedBase
    });
  }
  if (!baseStat.isDirectory()) {
    throw new UnsafeAgentStorePathError({
      code: "not_regular_file",
      message: `safeWalk base is not a directory: ${resolvedBase}`,
      failedPath: resolvedBase
    });
  }
  const result = { files: [], refusals: [] };
  walkDirectory({
    fsModule,
    absDir: resolvedBase,
    relDir: "",
    base: resolvedBase,
    result,
    expectedDev: baseStat.dev,
    expectedIno: baseStat.ino
  });
  return result;
}
function safeStatChild({ base, relPath, fs: fsOverride }) {
  const fsModule = fsOverride !== null && fsOverride !== void 0 ? fsOverride : fs;
  const absPath = resolveSafeChildPath({ base, relPath });
  const resolvedBase = path.resolve(base);
  assertAncestorChainNoSymlinks(resolvedBase, fsModule);
  const baseStat = fsModule.lstatSync(resolvedBase);
  if (baseStat.isSymbolicLink()) {
    throw new UnsafeAgentStorePathError({
      code: "symlink_refused",
      message: `Refusing to stat under symlinked agent store base: ${resolvedBase}`,
      failedPath: resolvedBase
    });
  }
  if (!baseStat.isDirectory()) {
    throw new UnsafeAgentStorePathError({
      code: "not_regular_file",
      message: `Agent store base is not a directory: ${resolvedBase}`,
      failedPath: resolvedBase
    });
  }
  const normalized = normalizeRelPath(relPath);
  const segments = normalized.split("/");
  let currentAbs = resolvedBase;
  let currentRel = "";
  const intermediates = [];
  for (const segment of segments.slice(0, -1)) {
    currentAbs = path.join(currentAbs, segment);
    currentRel = currentRel.length === 0 ? segment : `${currentRel}/${segment}`;
    let stat29;
    try {
      stat29 = fsModule.lstatSync(currentAbs);
    } catch (error4) {
      if (isNodeError(error4) && error4.code === "ENOENT") {
        return { kind: "absent" };
      }
      throw error4;
    }
    if (stat29.isSymbolicLink()) {
      return {
        kind: "refused",
        refusal: { relPath: currentRel, reason: "symlink_refused" }
      };
    }
    if (!stat29.isDirectory()) {
      return {
        kind: "refused",
        refusal: { relPath: currentRel, reason: "not_regular_file" }
      };
    }
    intermediates.push({
      abs: currentAbs,
      rel: currentRel,
      dev: stat29.dev,
      ino: stat29.ino
    });
  }
  for (const intermediate of intermediates) {
    let postStat;
    try {
      postStat = fsModule.lstatSync(intermediate.abs);
    } catch (error4) {
      if (isNodeError(error4) && error4.code === "ENOENT") {
        return { kind: "absent" };
      }
      throw error4;
    }
    if (postStat.isSymbolicLink() || !postStat.isDirectory() || postStat.dev !== intermediate.dev || postStat.ino !== intermediate.ino) {
      return {
        kind: "refused",
        refusal: {
          relPath: intermediate.rel,
          reason: postStat.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
        }
      };
    }
  }
  let leafStat;
  try {
    leafStat = fsModule.lstatSync(absPath);
  } catch (error4) {
    if (isNodeError(error4) && error4.code === "ENOENT") {
      return { kind: "absent" };
    }
    throw error4;
  }
  if (leafStat.isSymbolicLink()) {
    return {
      kind: "refused",
      refusal: { relPath: normalized, reason: "symlink_refused" }
    };
  }
  if (!leafStat.isFile()) {
    return {
      kind: "refused",
      refusal: { relPath: normalized, reason: "not_regular_file" }
    };
  }
  return {
    kind: "file",
    entry: {
      relPath: normalized,
      absPath,
      size: leafStat.size,
      mtimeMs: leafStat.mtimeMs,
      dev: leafStat.dev,
      ino: leafStat.ino
    }
  };
}
function walkDirectory({ fsModule, absDir, relDir, base, result, expectedDev, expectedIno }) {
  let entries;
  try {
    entries = fsModule.readdirSync(absDir, { withFileTypes: true });
  } catch (error4) {
    if (isNodeError(error4) && error4.code === "ENOENT") {
      result.refusals.push({
        relPath: relDir.length === 0 ? "." : relDir,
        reason: "not_regular_file"
      });
      return;
    }
    throw error4;
  }
  let postStat;
  try {
    postStat = fsModule.lstatSync(absDir);
  } catch (error4) {
    if (isNodeError(error4) && error4.code === "ENOENT") {
      result.refusals.push({
        relPath: relDir.length === 0 ? "." : relDir,
        reason: "not_regular_file"
      });
      return;
    }
    throw error4;
  }
  if (postStat.isSymbolicLink() || !postStat.isDirectory() || postStat.dev !== expectedDev || postStat.ino !== expectedIno) {
    result.refusals.push({
      relPath: relDir.length === 0 ? "." : relDir,
      reason: postStat.isSymbolicLink() ? "symlink_refused" : "not_regular_file"
    });
    return;
  }
  for (const entry of entries) {
    if (entry.name === "." || entry.name === "..") {
      continue;
    }
    let segment;
    try {
      segment = validateRawSegmentName(entry.name);
    } catch (_a21) {
      result.refusals.push({
        relPath: posixJoin({ dir: relDir, segment: entry.name }),
        reason: "not_regular_file"
      });
      continue;
    }
    const childRel = posixJoin({ dir: relDir, segment });
    const childAbs = path.join(absDir, segment);
    if (!isEqualOrParent({ parent: base, candidate: childAbs })) {
      result.refusals.push({
        relPath: childRel,
        reason: "not_regular_file"
      });
      continue;
    }
    let childStat;
    try {
      childStat = fsModule.lstatSync(childAbs);
    } catch (error4) {
      if (isNodeError(error4) && error4.code === "ENOENT") {
        continue;
      }
      throw error4;
    }
    if (childStat.isSymbolicLink()) {
      result.refusals.push({ relPath: childRel, reason: "symlink_refused" });
      continue;
    }
    if (childStat.isDirectory()) {
      walkDirectory({
        fsModule,
        absDir: childAbs,
        relDir: childRel,
        base,
        result,
        expectedDev: childStat.dev,
        expectedIno: childStat.ino
      });
      continue;
    }
    if (!childStat.isFile()) {
      result.refusals.push({
        relPath: childRel,
        reason: "not_regular_file"
      });
      continue;
    }
    result.files.push({
      relPath: childRel,
      absPath: childAbs,
      size: childStat.size,
      mtimeMs: childStat.mtimeMs,
      dev: childStat.dev,
      ino: childStat.ino
    });
  }
}
function posixJoin({ dir, segment }) {
  return dir.length === 0 ? segment : `${dir}/${segment}`;
}
function isNodeError(error4) {
  return error4 instanceof Error && typeof error4.code === "string";
}
function assertAncestorChainNoSymlinks(absPath, fsModule) {
  const parsed = path.parse(absPath);
  const tail = absPath.slice(parsed.root.length);
  const segments = tail.split(path.sep).filter((s3) => s3.length > 0);
  let current = parsed.root;
  for (const segment of segments) {
    current = path.join(current, segment);
    let stat29;
    try {
      stat29 = fsModule.lstatSync(current);
    } catch (error4) {
      if (isNodeError(error4) && error4.code === "ENOENT") {
        return;
      }
      throw error4;
    }
    if (stat29.isSymbolicLink()) {
      throw new UnsafeAgentStorePathError({
        code: "symlink_refused",
        message: `Refusing to walk agent store path whose ancestor is a symlink: ${current}`,
        failedPath: current
      });
    }
  }
}

