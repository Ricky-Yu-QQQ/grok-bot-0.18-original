// ../packages/local-exec/dist/services/extensibility/skill-discovery.js
function getBuiltinExtensibilitySkillRoot(userHomeDirectory) {
  return {
    dirPath: (0, import_node_path23.join)(userHomeDirectory, BUILTIN_SKILL_CONFIG_DIR.configDir, BUILTIN_SKILL_CONFIG_DIR.subdir),
    scope: "builtin",
    source: "builtin"
  };
}
function getDiscoverableSkillConfigDirs(thirdPartyExtensibilityEnabled) {
  return SKILL_CONFIG_DIRS.filter((dir) => !dir.builtin && (thirdPartyExtensibilityEnabled || !dir.thirdParty));
}
function getProjectExtensibilitySkillRoots(projectRoot, thirdPartyExtensibilityEnabled) {
  return getDiscoverableSkillConfigDirs(thirdPartyExtensibilityEnabled).map((dir) => ({
    dirPath: (0, import_node_path23.join)(projectRoot, dir.configDir, dir.subdir),
    scope: "project",
    source: "workspace"
  }));
}
function getUserExtensibilitySkillRoots(userHomeDirectory, thirdPartyExtensibilityEnabled) {
  return getDiscoverableSkillConfigDirs(thirdPartyExtensibilityEnabled).map((dir) => ({
    dirPath: (0, import_node_path23.join)(userHomeDirectory, dir.configDir, dir.subdir),
    scope: "user",
    source: "user"
  }));
}
var import_node_path23, BUILTIN_SKILL_CONFIG_DIR, SKILL_CONFIG_DIRS, EXTENSIBILITY_MARKER_DIRS;
var init_skill_discovery = __esm({
  "../packages/local-exec/dist/services/extensibility/skill-discovery.js"() {
    "use strict";
    import_node_path23 = require("node:path");
    BUILTIN_SKILL_CONFIG_DIR = {
      configDir: ".cursor",
      subdir: "skills-cursor",
      thirdParty: false,
      builtin: true
    };
    SKILL_CONFIG_DIRS = [
      { configDir: ".claude", subdir: "skills", thirdParty: true, builtin: false },
      { configDir: ".codex", subdir: "skills", thirdParty: true, builtin: false },
      { configDir: ".agents", subdir: "skills", thirdParty: false, builtin: false },
      { configDir: ".cursor", subdir: "skills", thirdParty: false, builtin: false },
      BUILTIN_SKILL_CONFIG_DIR
    ];
    EXTENSIBILITY_MARKER_DIRS = new Set(SKILL_CONFIG_DIRS.map((dir) => dir.configDir));
  }
});

