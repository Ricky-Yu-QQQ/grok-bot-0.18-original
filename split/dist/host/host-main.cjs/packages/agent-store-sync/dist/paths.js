// ../packages/agent-store-sync/dist/paths.js
var fs2 = __toESM(require("node:fs"), 1);
var os = __toESM(require("node:os"), 1);
var path2 = __toESM(require("node:path"), 1);
init_dist();
init_dist();
var AGENT_STORE_SYNC_DIR_NAME = ".sync";
function isReservedRelPath(relPath) {
  return relPath.split("/").some(isReservedRelPathSegment);
}
function isReservedRelPathSegment(segment) {
  return segment.slice(0, AGENT_STORE_RESERVED_CURSOR_PATH_PREFIX.length).toLowerCase() === AGENT_STORE_RESERVED_CURSOR_PATH_PREFIX;
}
var AGENT_STORE_CONFLICT_EVENTS_FILE_NAME = "conflict-events.jsonl";
var AGENT_STORE_CONFLICT_PENDING_FILE_NAME = "conflict-events.pending.jsonl";
var PRIVATE_DIR_MODE = 448;
function classifyAgentStoreSourceId(sourceId) {
  if (parseUserAgentStoreSourceId(sourceId) !== void 0) {
    return "user";
  }
  if (parseTeamAgentStoreSourceId(sourceId) !== void 0) {
    return "team";
  }
  if (isCloudAgentStoreId(sourceId)) {
    return "cloud";
  }
  if (isValidBareUuid(sourceId)) {
    return "local";
  }
  if (isAgentStoreId(sourceId) || isAgentStoreShareMountKey(sourceId)) {
    return "store";
  }
  return "unknown";
}
var AgentStorePathError = class extends Error {
  constructor({ code, message, failedPath }) {
    super(message);
    this.name = "AgentStorePathError";
    this.code = code;
    this.failedPath = failedPath;
  }
};
function assertNoSymlinkInPath(targetPath, options2 = {}) {
  const deps = getDeps(options2);
  const resolved = deps.path.resolve(targetPath);
  const segments = getPathSegments(resolved, deps.path);
  for (const segment of segments) {
    const stat29 = tryLstat(segment, deps.fs);
    if (!stat29) {
      return;
    }
    if (stat29.isSymbolicLink()) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Refusing to use symlinked agent store path: ${segment}`,
        failedPath: segment
      });
    }
  }
}
function ensureSecureDirectoryChain(targetDir, options2 = {}) {
  const deps = getDeps(options2);
  const resolvedTarget = deps.path.resolve(targetDir);
  const trustedBase = options2.trustedBase !== void 0 ? deps.path.resolve(options2.trustedBase) : findTrustedDirectoryAncestor(resolvedTarget, deps);
  if (resolvedTarget === trustedBase) {
    assertRealDirectorySegment(trustedBase, deps);
    return;
  }
  const relative17 = deps.path.relative(trustedBase, resolvedTarget);
  if (relative17.length === 0 || relative17.startsWith("..") || deps.path.isAbsolute(relative17)) {
    throw new AgentStorePathError({
      code: "invalid_store_base",
      message: `Refusing to create ${resolvedTarget} outside trusted base ${trustedBase}`,
      failedPath: resolvedTarget
    });
  }
  const segments = relative17.split(deps.path.sep).filter((segment) => segment.length > 0);
  let current = trustedBase;
  for (const segment of segments) {
    assertRealDirectorySegment(current, deps);
    current = deps.path.join(current, segment);
    ensureRealDirectorySegment(current, deps);
  }
}
function getDeps(options2) {
  var _a21;
  var _b2, _c2, _d, _e2, _f, _g, _h;
  return {
    env: (_b2 = options2.env) !== null && _b2 !== void 0 ? _b2 : process.env,
    fs: (_c2 = options2.fs) !== null && _c2 !== void 0 ? _c2 : fs2,
    geteuid: (_d = options2.geteuid) !== null && _d !== void 0 ? _d : (_a21 = process.geteuid) === null || _a21 === void 0 ? void 0 : _a21.bind(process),
    osTmpdir: (_e2 = options2.osTmpdir) !== null && _e2 !== void 0 ? _e2 : os.tmpdir,
    path: (_f = options2.path) !== null && _f !== void 0 ? _f : path2,
    platform: (_g = options2.platform) !== null && _g !== void 0 ? _g : process.platform,
    windowsAcl: (_h = options2.windowsAcl) !== null && _h !== void 0 ? _h : {}
  };
}
function assertDirectoryStat(targetPath, stat29) {
  if (stat29.isSymbolicLink()) {
    throw new AgentStorePathError({
      code: "symlink_refused",
      message: `Refusing to use symlinked agent store path: ${targetPath}`,
      failedPath: targetPath
    });
  }
  if (!stat29.isDirectory()) {
    throw new AgentStorePathError({
      code: "not_directory",
      message: `Agent store path is not a directory: ${targetPath}`,
      failedPath: targetPath
    });
  }
}
function findTrustedDirectoryAncestor(targetPath, deps) {
  var _a21;
  const segments = getPathSegments(deps.path.resolve(targetPath), deps.path);
  let trusted = (_a21 = segments[0]) !== null && _a21 !== void 0 ? _a21 : deps.path.resolve(targetPath);
  for (let i = 1; i < segments.length; i++) {
    const segment = segments[i];
    const stat29 = tryLstat(segment, deps.fs);
    if (!stat29) {
      break;
    }
    if (stat29.isSymbolicLink()) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Refusing to use symlinked agent store path: ${segment}`,
        failedPath: segment
      });
    }
    if (!stat29.isDirectory()) {
      throw new AgentStorePathError({
        code: "not_directory",
        message: `Agent store path is not a directory: ${segment}`,
        failedPath: segment
      });
    }
    trusted = segment;
  }
  return trusted;
}
function assertRealDirectorySegment(targetPath, deps) {
  const stat29 = tryLstat(targetPath, deps.fs);
  if (!stat29) {
    throw new AgentStorePathError({
      code: "not_directory",
      message: `Trusted directory does not exist: ${targetPath}`,
      failedPath: targetPath
    });
  }
  assertDirectoryStat(targetPath, stat29);
}
function ensureRealDirectorySegment(targetPath, deps) {
  let stat29 = tryLstat(targetPath, deps.fs);
  if (!stat29) {
    try {
      deps.fs.mkdirSync(targetPath, { mode: PRIVATE_DIR_MODE });
    } catch (error4) {
      if (!isNodeError2(error4) || error4.code !== "EEXIST") {
        throw error4;
      }
    }
    stat29 = tryLstat(targetPath, deps.fs);
    if (!stat29) {
      throw new AgentStorePathError({
        code: "not_directory",
        message: `Failed to create directory: ${targetPath}`,
        failedPath: targetPath
      });
    }
  }
  assertDirectoryStat(targetPath, stat29);
}
function getPathSegments(targetPath, pathModule) {
  const root = pathModule.parse(targetPath).root;
  const rest = targetPath.slice(root.length);
  const parts = rest.split(/[\\/]+/).filter(Boolean);
  const segments = [];
  let current = root;
  if (root) {
    segments.push(root);
  }
  for (const part of parts) {
    current = current === root ? pathModule.join(root, part) : pathModule.join(current, part);
    segments.push(current);
  }
  return segments;
}
function tryLstat(targetPath, fsModule) {
  try {
    return fsModule.lstatSync(targetPath);
  } catch (err) {
    if (isNodeError2(err) && err.code === "ENOENT") {
      return void 0;
    }
    throw err;
  }
}
function isNodeError2(err) {
  return err instanceof Error && typeof err.code === "string";
}

