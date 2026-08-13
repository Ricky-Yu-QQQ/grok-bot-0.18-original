// ../packages/utils/dist/path-utils.js
function untildify(path29) {
  return path29.replace(/^~(?=$|\/|\\)/, (0, import_node_os.homedir)());
}
function stripFileUrlIfPresent(path29) {
  if (!path29.startsWith("file://")) {
    return path29;
  }
  try {
    return (0, import_node_url.fileURLToPath)(path29);
  } catch (_a21) {
    return path29;
  }
}
function resolvePath(path29, basePath) {
  const untildified = untildify(stripFileUrlIfPresent(path29));
  if (basePath && !(0, import_node_path.isAbsolute)(untildified)) {
    return (0, import_node_path.resolve)(basePath, untildified);
  }
  return (0, import_node_path.resolve)(untildified);
}
function resolveRealPathStrict(path29, basePath) {
  return __awaiter15(this, void 0, void 0, function* () {
    const normalized = resolvePath(path29, basePath);
    let current = normalized;
    while (true) {
      try {
        const resolvedCurrent = yield (0, import_promises3.realpath)(current);
        return (0, import_node_path.resolve)(resolvedCurrent, (0, import_node_path.relative)(current, normalized));
      } catch (err) {
        if (err.code !== "ENOENT") {
          return null;
        }
        const parent = (0, import_node_path.dirname)(current);
        if (parent === current) {
          return normalized;
        }
        current = parent;
      }
    }
  });
}
function isPathWithin2({ basePath, targetPath }) {
  const resolvedBase = (0, import_node_path.resolve)(basePath);
  const resolvedTarget = (0, import_node_path.resolve)(basePath, targetPath);
  if (resolvedBase === (0, import_node_path.parse)(resolvedBase).root) {
    return (
      // 1) The resolved target root is the same as the resolved base root
      (0, import_node_path.parse)(resolvedTarget).root === resolvedBase && // 2) target is root OR is a path under the root.
      (resolvedTarget === resolvedBase || resolvedTarget.length > resolvedBase.length)
    );
  }
  return resolvedTarget === resolvedBase || resolvedTarget.startsWith(resolvedBase + import_node_path.sep);
}
function isPathWithinAnyRoot(targetPath, roots) {
  for (const root of roots) {
    if (isPathWithin2({ basePath: root, targetPath })) {
      return true;
    }
  }
  return false;
}
function normalizeToUnixPath(path29) {
  return path29.replace(/\\/g, SEP);
}
function isWorktreesPath(path29) {
  const normalizedPath = normalizeToUnixPath(path29);
  return normalizedPath.includes(".cursor/worktrees");
}
function getWorktreesRepoRoot(worktreePath) {
  var _a21;
  const normalizedPath = normalizeToUnixPath(worktreePath);
  const marker17 = "/.cursor/worktrees/";
  const markerIndex = normalizedPath.indexOf(marker17);
  if (markerIndex === -1) {
    return void 0;
  }
  const afterMarker = normalizedPath.slice(markerIndex + marker17.length);
  const parts = afterMarker.split("/");
  if (parts.length < 2) {
    return void 0;
  }
  const repoName = (_a21 = parts[0]) !== null && _a21 !== void 0 ? _a21 : "";
  if (repoName.length === 0) {
    return void 0;
  }
  return normalizedPath.slice(0, markerIndex + marker17.length + repoName.length);
}
function shouldBlockWorktreePath(params) {
  const { targetPath, workspacePaths, mainWorktreePath } = params;
  if (targetPath === void 0) {
    return false;
  }
  if (workspacePaths.length === 0) {
    return false;
  }
  if (!workspacePaths.every((path29) => isWorktreesPath(path29))) {
    return false;
  }
  if (isPathWithinAnyRoot(targetPath, workspacePaths)) {
    return false;
  }
  const resolvedTargets = (0, import_node_path.isAbsolute)(targetPath) ? [(0, import_node_path.resolve)(targetPath)] : workspacePaths.map((workspacePath) => (0, import_node_path.resolve)(workspacePath, targetPath));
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
var import_promises3, import_node_os, import_node_path, import_node_url, __awaiter15, SEP, WORKTREE_GUARD_ERROR;
var init_path_utils = __esm({
  "../packages/utils/dist/path-utils.js"() {
    "use strict";
    import_promises3 = require("node:fs/promises");
    import_node_os = require("node:os");
    import_node_path = require("node:path");
    import_node_url = require("node:url");
    __awaiter15 = function(thisArg, _arguments, P2, generator) {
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
    SEP = "/";
    WORKTREE_GUARD_ERROR = "You cannot search other worktrees for this repository, stay within your workspace paths.";
  }
});

