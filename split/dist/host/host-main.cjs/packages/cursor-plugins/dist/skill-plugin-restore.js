// ../packages/cursor-plugins/dist/skill-plugin-restore.js
function restoreSkillsFromPluginDir(options2) {
  return __awaiter38(this, void 0, void 0, function* () {
    const { skillDirs, pluginSkillsRoot, skillsRoot } = options2;
    if (skillDirs.length === 0) {
      throw new Error("At least one skill directory is required");
    }
    const restores = skillDirs.map((skillDir) => {
      const relativePath = (0, import_node_path25.relative)((0, import_node_path25.resolve)(pluginSkillsRoot), (0, import_node_path25.resolve)(skillDir));
      if (relativePath === "" || (0, import_node_path25.isAbsolute)(relativePath) || relativePath.split(import_node_path25.sep)[0] === "..") {
        throw new Error(`Skill folder "${skillDir}" is not inside the plugin's skills directory`);
      }
      return { skillDir, target: (0, import_node_path25.join)(skillsRoot, relativePath) };
    });
    const duplicates = restores.map(({ target }) => target).filter((target, index, targets) => targets.indexOf(target) !== index);
    if (duplicates.length > 0) {
      throw new Error(`Multiple skill folders would restore to the same path: ${duplicates.join(", ")}`);
    }
    for (const { skillDir, target } of restores) {
      if (!(yield isDirectory(skillDir))) {
        throw new Error(`Skill folder "${skillDir}" is not a directory`);
      }
      if (yield pathExists(target)) {
        throw new Error(`Cannot restore skill to "${target}": that path already exists`);
      }
    }
    yield (0, import_promises13.mkdir)(skillsRoot, { recursive: true });
    for (const { skillDir, target } of restores) {
      yield (0, import_promises13.mkdir)((0, import_node_path25.dirname)(target), { recursive: true });
      yield (0, import_promises13.cp)(skillDir, target, {
        recursive: true,
        force: false,
        errorOnExist: true
      });
    }
    return restores.map(({ target }) => target);
  });
}
function isDirectory(path29) {
  return __awaiter38(this, void 0, void 0, function* () {
    try {
      return (yield (0, import_promises13.stat)(path29)).isDirectory();
    } catch (_a21) {
      return false;
    }
  });
}
function pathExists(path29) {
  return __awaiter38(this, void 0, void 0, function* () {
    try {
      yield (0, import_promises13.stat)(path29);
      return true;
    } catch (_a21) {
      return false;
    }
  });
}
var import_promises13, import_node_path25, __awaiter38;
var init_skill_plugin_restore = __esm({
  "../packages/cursor-plugins/dist/skill-plugin-restore.js"() {
    "use strict";
    import_promises13 = require("node:fs/promises");
    import_node_path25 = require("node:path");
    __awaiter38 = function(thisArg, _arguments, P2, generator) {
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
  }
});

