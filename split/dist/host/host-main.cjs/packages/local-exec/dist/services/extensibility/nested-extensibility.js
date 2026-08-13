// ../packages/local-exec/dist/services/extensibility/nested-extensibility.js
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
var SKILLS_DIR_PATTERNS;
var init_nested_extensibility = __esm({
  "../packages/local-exec/dist/services/extensibility/nested-extensibility.js"() {
    "use strict";
    init_ripwalk_cache();
    init_common3();
    init_skill_discovery();
    SKILLS_DIR_PATTERNS = SKILL_CONFIG_DIRS.map(({ configDir, subdir, thirdParty }) => ({
      pattern: new RegExp(`[/\\\\]${escapeRegExp(configDir)}[/\\\\]${escapeRegExp(subdir)}[/\\\\]`, "i"),
      requiresThirdParty: thirdParty
    }));
  }
});

