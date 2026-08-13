// ../packages/utils/dist/path-utils.js
function untildify(path13) {
  return path13.replace(/^~(?=$|\/|\\)/, (0, import_node_os2.homedir)());
}
function stripFileUrlIfPresent(path13) {
  if (!path13.startsWith("file://")) {
    return path13;
  }
  try {
    return (0, import_node_url.fileURLToPath)(path13);
  } catch (_a4) {
    return path13;
  }
}
function resolvePath(path13, basePath) {
  const untildified = untildify(stripFileUrlIfPresent(path13));
  if (basePath && !(0, import_node_path6.isAbsolute)(untildified)) {
    return (0, import_node_path6.resolve)(basePath, untildified);
  }
  return (0, import_node_path6.resolve)(untildified);
}
function resolveRealPathStrict(path13, basePath) {
  return __awaiter5(this, void 0, void 0, function* () {
    const normalized = resolvePath(path13, basePath);
    let current = normalized;
    while (true) {
      try {
        const resolvedCurrent = yield (0, import_promises4.realpath)(current);
        return (0, import_node_path6.resolve)(resolvedCurrent, (0, import_node_path6.relative)(current, normalized));
      } catch (err) {
        if (err.code !== "ENOENT") {
          return null;
        }
        const parent = (0, import_node_path6.dirname)(current);
        if (parent === current) {
          return normalized;
        }
        current = parent;
      }
    }
  });
}
function isPathWithin2({ basePath, targetPath }) {
  const resolvedBase = (0, import_node_path6.resolve)(basePath);
  const resolvedTarget = (0, import_node_path6.resolve)(basePath, targetPath);
  if (resolvedBase === (0, import_node_path6.parse)(resolvedBase).root) {
    return (
      // 1) The resolved target root is the same as the resolved base root
      (0, import_node_path6.parse)(resolvedTarget).root === resolvedBase && // 2) target is root OR is a path under the root.
      (resolvedTarget === resolvedBase || resolvedTarget.length > resolvedBase.length)
    );
  }
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + import_node_path6.sep);
}
function isPathWithinAnyRoot(targetPath, roots) {
  for (const root of roots) {
    if (isPathWithin2({ basePath: root, targetPath })) {
      return true;
    }
  }
  return false;
}
function normalizeToUnixPath(path13) {
  return path13.replace(/\\/g, SEP);
}
function isWorktreesPath(path13) {
  const normalizedPath = normalizeToUnixPath(path13);
  return normalizedPath.includes(".cursor/worktrees");
}
function getWorktreesRepoRoot(worktreePath) {
  var _a4;
  const normalizedPath = normalizeToUnixPath(worktreePath);
  const marker = "/.cursor/worktrees/";
  const markerIndex = normalizedPath.indexOf(marker);
  if (markerIndex === -1) {
    return void 0;
  }
  const afterMarker = normalizedPath.slice(markerIndex + marker.length);
  const parts = afterMarker.split("/");
  if (parts.length < 2) {
    return void 0;
  }
  const repoName = (_a4 = parts[0]) !== null && _a4 !== void 0 ? _a4 : "";
  if (repoName.length === 0) {
    return void 0;
  }
  return normalizedPath.slice(0, markerIndex + marker.length + repoName.length);
}
function shouldBlockWorktreePath(params) {
  const { targetPath, workspacePaths, mainWorktreePath } = params;
  if (targetPath === void 0) {
    return false;
  }
  if (workspacePaths.length === 0) {
    return false;
  }
  if (!workspacePaths.every((path13) => isWorktreesPath(path13))) {
    return false;
  }
  if (isPathWithinAnyRoot(targetPath, workspacePaths)) {
    return false;
  }
  const resolvedTargets = (0, import_node_path6.isAbsolute)(targetPath) ? [(0, import_node_path6.resolve)(targetPath)] : workspacePaths.map((workspacePath) => (0, import_node_path6.resolve)(workspacePath, targetPath));
  const worktreeRepoRoots = workspacePaths.map((root) => getWorktreesRepoRoot(root)).filter((root) => root !== void 0);
  if (worktreeRepoRoots.length > 0) {
    if (resolvedTargets.some((target) => isPathWithinAnyRoot(target, worktreeRepoRoots))) {
      return true;
    }
  }
  if (mainWorktreePath !== void 0 && resolvedTargets.some((target) => isPathWithinAnyRoot(target, [mainWorktreePath]))) {
    return true;
  }
  return false;
}
var import_promises4, import_node_os2, import_node_path6, import_node_url, __awaiter5, SEP, WORKTREE_GUARD_ERROR;
var init_path_utils = __esm({
  "../packages/utils/dist/path-utils.js"() {
    "use strict";
    import_promises4 = require("node:fs/promises");
    import_node_os2 = require("node:os");
    import_node_path6 = require("node:path");
    import_node_url = require("node:url");
    __awaiter5 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve14) {
          resolve14(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve14, reject2) {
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
          result.done ? resolve14(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    SEP = "/";
    WORKTREE_GUARD_ERROR = "You cannot search other worktrees for this repository, stay within your workspace paths.";
  }
});

