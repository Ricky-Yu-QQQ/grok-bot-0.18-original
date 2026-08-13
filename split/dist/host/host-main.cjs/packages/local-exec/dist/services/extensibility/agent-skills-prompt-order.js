// ../packages/local-exec/dist/services/extensibility/agent-skills-prompt-order.js
function normalizeFsPath(p2) {
  return p2.replace(/\\/g, "/");
}
function isUnderAnyDir(pathNorm, dirs) {
  for (const d of dirs) {
    const dir = normalizeFsPath(d);
    if (pathNorm === dir || pathNorm.startsWith(`${dir}/`)) {
      return true;
    }
  }
  return false;
}
function isPluginSkill(skill) {
  return Boolean(skill.plugin?.trim() || skill.pluginId?.trim() || skill.marketplaceId?.trim());
}
function buildPromptSortPrefixes(ctx) {
  const builtinDirs = [
    getBuiltinExtensibilitySkillRoot(ctx.userHomeDirectory).dirPath
  ];
  const userDirs = getUserExtensibilitySkillRoots(ctx.userHomeDirectory, true).map((r) => r.dirPath);
  const workspaceDirs = [];
  for (const ws2 of ctx.workspacePaths) {
    workspaceDirs.push((0, import_node_path34.join)(ws2, ".cursor", "rules"));
    for (const root of getProjectExtensibilitySkillRoots(ws2, true)) {
      workspaceDirs.push(root.dirPath);
    }
  }
  return { builtinDirs, userDirs, workspaceDirs };
}
function tierForSkill(skill, prefixes) {
  if (isPluginSkill(skill)) {
    return SkillPromptTier.Plugin;
  }
  const pathNorm = normalizeFsPath(skill.fullPath);
  if (isUnderAnyDir(pathNorm, prefixes.builtinDirs)) {
    return SkillPromptTier.Builtin;
  }
  if (isUnderAnyDir(pathNorm, prefixes.userDirs)) {
    return SkillPromptTier.UserHome;
  }
  if (isUnderAnyDir(pathNorm, prefixes.workspaceDirs)) {
    return SkillPromptTier.Workspace;
  }
  return SkillPromptTier.Workspace;
}
function sortAgentSkillsForPromptOrder(skills, ctx) {
  if (skills.length <= 1) {
    return skills;
  }
  const prefixes = buildPromptSortPrefixes(ctx);
  const decorated = skills.map((skill, index) => ({
    skill,
    index,
    tier: tierForSkill(skill, prefixes)
  }));
  decorated.sort((a, b2) => a.tier - b2.tier || a.index - b2.index);
  return decorated.map((d) => d.skill);
}
var import_node_path34, SkillPromptTier;
var init_agent_skills_prompt_order = __esm({
  "../packages/local-exec/dist/services/extensibility/agent-skills-prompt-order.js"() {
    "use strict";
    import_node_path34 = require("node:path");
    init_skill_discovery();
    (function(SkillPromptTier2) {
      SkillPromptTier2[SkillPromptTier2["Builtin"] = 0] = "Builtin";
      SkillPromptTier2[SkillPromptTier2["UserHome"] = 1] = "UserHome";
      SkillPromptTier2[SkillPromptTier2["Workspace"] = 2] = "Workspace";
      SkillPromptTier2[SkillPromptTier2["Plugin"] = 3] = "Plugin";
    })(SkillPromptTier || (SkillPromptTier = {}));
  }
});

