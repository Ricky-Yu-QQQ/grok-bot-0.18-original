// ../packages/agent-store-sync/dist/bcs-list-adapter.js
function adaptFlatAgentStoreList({ files, relPath, tombstones, listingComplete }) {
  const requestedRelPath = normalizeListDirRelPath(relPath);
  const prefix = listDirPrefix(requestedRelPath);
  const subdirs = /* @__PURE__ */ new Set();
  const matchedFiles = [];
  let skippedUnsafeEntries = 0;
  for (const file2 of files) {
    let normalizedPath;
    try {
      normalizedPath = normalizeRelPath(file2.relPath);
    } catch (_a21) {
      skippedUnsafeEntries += 1;
      continue;
    }
    collectSubdir({ prefix, relObjectPath: normalizedPath, subdirs });
    if (!normalizedPath.startsWith(prefix)) {
      continue;
    }
    matchedFiles.push(Object.assign(Object.assign({}, file2), { relPath: normalizedPath }));
  }
  return Object.assign(Object.assign(Object.assign({ files: matchedFiles.sort((left, right) => left.relPath.localeCompare(right.relPath)), subdirs: [...subdirs].sort() }, tombstones !== void 0 ? { tombstones } : {}), listingComplete !== void 0 ? { listingComplete } : {}), { skippedUnsafeEntries });
}
function normalizeListDirRelPath(relPath) {
  if (relPath === "") {
    return "";
  }
  return normalizeRelPath(relPath);
}
function listDirPrefix(requestedRelPath) {
  if (requestedRelPath.length === 0) {
    return "";
  }
  return `${requestedRelPath.replace(/\/$/, "")}/`;
}
function collectSubdir({ prefix, relObjectPath, subdirs }) {
  if (!relObjectPath.startsWith(prefix)) {
    return;
  }
  const remaining = relObjectPath.slice(prefix.length);
  const firstSlash = remaining.indexOf("/");
  if (firstSlash > 0) {
    subdirs.add(`${prefix}${remaining.slice(0, firstSlash)}`);
  }
}

