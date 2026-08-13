// ../packages/utils/dist/path-utils.js
function untildify(path19) {
  return path19.replace(/^~(?=$|\/|\\)/, (0, import_node_os2.homedir)());
}
function stripFileUrlIfPresent(path19) {
  if (!path19.startsWith("file://")) {
    return path19;
  }
  try {
    return (0, import_node_url.fileURLToPath)(path19);
  } catch (_a4) {
    return path19;
  }
}
function resolvePath(path19, basePath) {
  const untildified = untildify(stripFileUrlIfPresent(path19));
  if (basePath && !(0, import_node_path3.isAbsolute)(untildified)) {
    return (0, import_node_path3.resolve)(basePath, untildified);
  }
  return (0, import_node_path3.resolve)(untildified);
}
function resolveRealPathStrict(path19, basePath) {
  return __awaiter4(this, void 0, void 0, function* () {
    const normalized = resolvePath(path19, basePath);
    let current = normalized;
    while (true) {
      try {
        const resolvedCurrent = yield (0, import_promises3.realpath)(current);
        return (0, import_node_path3.resolve)(resolvedCurrent, (0, import_node_path3.relative)(current, normalized));
      } catch (err) {
        if (err.code !== "ENOENT") {
          return null;
        }
        const parent = (0, import_node_path3.dirname)(current);
        if (parent === current) {
          return normalized;
        }
        current = parent;
      }
    }
  });
}
function isPathWithin2({ basePath, targetPath }) {
  const resolvedBase = (0, import_node_path3.resolve)(basePath);
  const resolvedTarget = (0, import_node_path3.resolve)(basePath, targetPath);
  if (resolvedBase === (0, import_node_path3.parse)(resolvedBase).root) {
    return (
      // 1) The resolved target root is the same as the resolved base root
      (0, import_node_path3.parse)(resolvedTarget).root === resolvedBase && // 2) target is root OR is a path under the root.
      (resolvedTarget === resolvedBase || resolvedTarget.length > resolvedBase.length)
    );
  }
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + import_node_path3.sep);
}
function isPathWithinAnyRoot(targetPath, roots) {
  for (const root of roots) {
    if (isPathWithin2({ basePath: root, targetPath })) {
      return true;
    }
  }
  return false;
}
function normalizeToUnixPath(path19) {
  return path19.replace(/\\/g, SEP);
}
function isWorktreesPath(path19) {
  const normalizedPath = normalizeToUnixPath(path19);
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
  if (!workspacePaths.every((path19) => isWorktreesPath(path19))) {
    return false;
  }
  if (isPathWithinAnyRoot(targetPath, workspacePaths)) {
    return false;
  }
  const resolvedTargets = (0, import_node_path3.isAbsolute)(targetPath) ? [(0, import_node_path3.resolve)(targetPath)] : workspacePaths.map((workspacePath) => (0, import_node_path3.resolve)(workspacePath, targetPath));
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
var import_promises3, import_node_os2, import_node_path3, import_node_url, __awaiter4, SEP, WORKTREE_GUARD_ERROR;
var init_path_utils = __esm({
  "../packages/utils/dist/path-utils.js"() {
    "use strict";
    import_promises3 = require("node:fs/promises");
    import_node_os2 = require("node:os");
    import_node_path3 = require("node:path");
    import_node_url = require("node:url");
    __awaiter4 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve14) {
          resolve14(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve14, reject3) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject3(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject3(e);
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

