// ../packages/agent-store-sync/dist/secure-open.js
var fs4 = __toESM(require("node:fs"), 1);
var path4 = __toESM(require("node:path"), 1);
var __awaiter2 = function(thisArg, _arguments, P2, generator) {
  function adopt(value) {
    return value instanceof P2 ? value : new P2(function(resolve30) {
      resolve30(value);
    });
  }
  return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject2(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject2(e);
      }
    }
    function step(result) {
      result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
function openSecureSqlitePath(resolvedPath, mode) {
  const parentDir = path4.dirname(resolvedPath);
  const parentDirFd = openParentDirectoryNoFollow(parentDir);
  let cleanupParentFd = true;
  try {
    const parentStat = fs4.fstatSync(parentDirFd);
    if (!parentStat.isDirectory()) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Refusing to open sqlite under non-directory parent: ${parentDir}`,
        failedPath: parentDir
      });
    }
    const parentIdentity = {
      dev: parentStat.dev,
      ino: parentStat.ino
    };
    assertParentDirInodeMatchesPath(parentIdentity, parentDir);
    const leafFd = openRegularFileNoFollowCreate(resolvedPath, mode);
    let leafIdentity;
    try {
      const leafStat = fs4.fstatSync(leafFd);
      if (!leafStat.isFile()) {
        throw new AgentStorePathError({
          code: "symlink_refused",
          message: `Refusing to open non-regular sqlite path: ${resolvedPath}`,
          failedPath: resolvedPath
        });
      }
      assertResolvedPathStillCanonical(resolvedPath);
      leafIdentity = { dev: leafStat.dev, ino: leafStat.ino };
    } finally {
      fs4.closeSync(leafFd);
    }
    let verified = false;
    let closed2 = false;
    const closeParent = () => {
      if (closed2) {
        return;
      }
      closed2 = true;
      fs4.closeSync(parentDirFd);
    };
    const verifyOpenedInode = () => {
      if (verified) {
        return;
      }
      assertParentDirInodeMatchesPath(parentIdentity, parentDir);
      assertLeafInodeUnchanged(resolvedPath, leafIdentity);
      verified = true;
    };
    cleanupParentFd = false;
    return {
      sqlitePath: resolvedPath,
      verifyOpenedInode,
      close: closeParent
    };
  } finally {
    if (cleanupParentFd) {
      fs4.closeSync(parentDirFd);
    }
  }
}
function writeLockFileExclusive(lockPath, contents, mode) {
  return __awaiter2(this, void 0, void 0, function* () {
    const flags = symlinkSafeExclusiveWriteFlags();
    let fd;
    try {
      fd = yield fs4.promises.open(lockPath, flags, mode);
      assertResolvedPathStillCanonical(lockPath);
      yield fd.writeFile(contents, { encoding: "utf8" });
    } catch (error4) {
      if (isNofollowSymlinkRefusal(error4)) {
        throw new AgentStorePathError({
          code: "symlink_refused",
          message: `Refusing to create lockfile at symlinked path: ${lockPath}`,
          failedPath: lockPath
        });
      }
      throw error4;
    } finally {
      yield fd === null || fd === void 0 ? void 0 : fd.close();
    }
  });
}
function openRegularFileNoFollowCreate(filePath, mode) {
  const flags = symlinkSafeOpenCreateFlags();
  try {
    return fs4.openSync(filePath, flags, mode);
  } catch (error4) {
    if (isNofollowSymlinkRefusal(error4)) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Refusing to open symlinked path: ${filePath}`,
        failedPath: filePath
      });
    }
    throw error4;
  }
}
function openParentDirectoryNoFollow(parentDir) {
  const flags = symlinkSafeDirectoryOpenFlags();
  try {
    return fs4.openSync(parentDir, flags);
  } catch (error4) {
    if (isNofollowSymlinkRefusal(error4) || isNodeError3(error4) && error4.code === "ENOTDIR" && isSymlink(parentDir)) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Refusing to open sqlite under symlinked parent: ${parentDir}`,
        failedPath: parentDir
      });
    }
    throw error4;
  }
}
function isSymlink(targetPath) {
  try {
    return fs4.lstatSync(targetPath).isSymbolicLink();
  } catch (_a21) {
    return false;
  }
}
function assertResolvedPathStillCanonical(resolvedPath) {
  let realpath4;
  try {
    realpath4 = fs4.realpathSync.native(resolvedPath);
  } catch (error4) {
    throw new AgentStorePathError({
      code: "symlink_refused",
      message: `Unable to resolve realpath for ${resolvedPath}: ${error4 instanceof Error ? error4.message : String(error4)}`,
      failedPath: resolvedPath
    });
  }
  if (realpath4 !== resolvedPath) {
    throw new AgentStorePathError({
      code: "symlink_refused",
      message: `Refusing path with symlinked parent: ${resolvedPath} -> ${realpath4}`,
      failedPath: resolvedPath
    });
  }
}
function assertLeafInodeUnchanged(resolvedPath, expected) {
  const flags = symlinkSafeReopenFlags();
  let fd;
  try {
    fd = fs4.openSync(resolvedPath, flags);
  } catch (error4) {
    if (isNofollowSymlinkRefusal(error4)) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Sqlite path became symlinked between open and verification: ${resolvedPath}`,
        failedPath: resolvedPath
      });
    }
    throw error4;
  }
  try {
    const stat29 = fs4.fstatSync(fd);
    assertResolvedPathStillCanonical(resolvedPath);
    if (stat29.dev !== expected.dev || stat29.ino !== expected.ino) {
      throw new AgentStorePathError({
        code: "symlink_refused",
        message: `Sqlite path inode drifted between open and verification (expected dev=${expected.dev} ino=${expected.ino}, got dev=${stat29.dev} ino=${stat29.ino}): ${resolvedPath}`,
        failedPath: resolvedPath
      });
    }
  } finally {
    fs4.closeSync(fd);
  }
}
function assertParentDirInodeMatchesPath(expected, parentDir) {
  let pathStat;
  try {
    pathStat = fs4.lstatSync(parentDir);
  } catch (error4) {
    throw new AgentStorePathError({
      code: "symlink_refused",
      message: `Unable to lstat parent directory ${parentDir}: ${error4 instanceof Error ? error4.message : String(error4)}`,
      failedPath: parentDir
    });
  }
  if (pathStat.isSymbolicLink()) {
    throw new AgentStorePathError({
      code: "symlink_refused",
      message: `Parent directory became symlinked between open and verification: ${parentDir}`,
      failedPath: parentDir
    });
  }
  if (pathStat.dev !== expected.dev || pathStat.ino !== expected.ino) {
    throw new AgentStorePathError({
      code: "symlink_refused",
      message: `Parent directory inode drifted between open and verification (expected dev=${expected.dev} ino=${expected.ino}, got dev=${pathStat.dev} ino=${pathStat.ino}): ${parentDir}`,
      failedPath: parentDir
    });
  }
}
function symlinkSafeOpenCreateFlags() {
  var _a21;
  const constants9 = fs4.constants;
  let flags = (_a21 = constants9.O_RDWR) !== null && _a21 !== void 0 ? _a21 : 0;
  if (typeof constants9.O_CREAT === "number") {
    flags |= constants9.O_CREAT;
  }
  if (typeof constants9.O_NOFOLLOW === "number") {
    flags |= constants9.O_NOFOLLOW;
  }
  if (typeof constants9.O_CLOEXEC === "number") {
    flags |= constants9.O_CLOEXEC;
  }
  return flags;
}
function symlinkSafeReopenFlags() {
  var _a21;
  const constants9 = fs4.constants;
  let flags = (_a21 = constants9.O_RDONLY) !== null && _a21 !== void 0 ? _a21 : 0;
  if (typeof constants9.O_NOFOLLOW === "number") {
    flags |= constants9.O_NOFOLLOW;
  }
  if (typeof constants9.O_CLOEXEC === "number") {
    flags |= constants9.O_CLOEXEC;
  }
  return flags;
}
function symlinkSafeDirectoryOpenFlags() {
  var _a21;
  const constants9 = fs4.constants;
  let flags = (_a21 = constants9.O_RDONLY) !== null && _a21 !== void 0 ? _a21 : 0;
  if (typeof constants9.O_DIRECTORY === "number") {
    flags |= constants9.O_DIRECTORY;
  }
  if (typeof constants9.O_NOFOLLOW === "number") {
    flags |= constants9.O_NOFOLLOW;
  }
  if (typeof constants9.O_CLOEXEC === "number") {
    flags |= constants9.O_CLOEXEC;
  }
  return flags;
}
function symlinkSafeExclusiveWriteFlags() {
  var _a21;
  const constants9 = fs4.constants;
  let flags = (_a21 = constants9.O_WRONLY) !== null && _a21 !== void 0 ? _a21 : 0;
  if (typeof constants9.O_CREAT === "number") {
    flags |= constants9.O_CREAT;
  }
  if (typeof constants9.O_EXCL === "number") {
    flags |= constants9.O_EXCL;
  }
  if (typeof constants9.O_NOFOLLOW === "number") {
    flags |= constants9.O_NOFOLLOW;
  }
  if (typeof constants9.O_CLOEXEC === "number") {
    flags |= constants9.O_CLOEXEC;
  }
  return flags;
}
function isNofollowSymlinkRefusal(error4) {
  if (!isNodeError3(error4)) {
    return false;
  }
  if (error4.code === "ELOOP" || error4.code === "EMLINK") {
    return true;
  }
  if (error4.code === "EPERM" && hasNofollowConstant()) {
    return true;
  }
  return false;
}
function hasNofollowConstant() {
  return typeof fs4.constants.O_NOFOLLOW === "number";
}
function isNodeError3(error4) {
  return error4 instanceof Error && typeof error4.code === "string";
}

