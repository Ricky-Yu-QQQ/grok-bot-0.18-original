// ../packages/git-core/dist/process-env.js
function readGitConfigCount(env) {
  const raw = env.GIT_CONFIG_COUNT;
  if (raw === void 0 || raw === "") {
    return 0;
  }
  const parsed2 = Number.parseInt(String(raw), 10);
  if (!Number.isFinite(parsed2) || parsed2 < 0) {
    return 0;
  }
  return parsed2;
}
function applyPinnedGitConfig(env) {
  const count = readGitConfigCount(env);
  const result = Object.assign({}, env);
  const foundKeys = /* @__PURE__ */ new Set();
  for (let index = 0; index < count; index++) {
    const existingKey = result[`GIT_CONFIG_KEY_${index}`];
    for (const [pinnedKey, pinnedValue] of PINNED_GIT_CONFIG_ENTRIES) {
      if (existingKey === pinnedKey) {
        result[`GIT_CONFIG_VALUE_${index}`] = pinnedValue;
        foundKeys.add(pinnedKey);
      }
    }
  }
  let nextIndex = count;
  for (const [pinnedKey, pinnedValue] of PINNED_GIT_CONFIG_ENTRIES) {
    if (foundKeys.has(pinnedKey)) {
      continue;
    }
    result[`GIT_CONFIG_KEY_${nextIndex}`] = pinnedKey;
    result[`GIT_CONFIG_VALUE_${nextIndex}`] = pinnedValue;
    nextIndex++;
  }
  if (nextIndex !== count) {
    result.GIT_CONFIG_COUNT = String(nextIndex);
  }
  return result;
}
function createGitProcessEnv(options) {
  const merged = Object.assign(Object.assign(Object.assign(Object.assign({}, process.env), options.spawnerEnv), { LC_ALL: "en_US.UTF-8", LANG: "en_US.UTF-8", GIT_PAGER: "cat" }), options.optionsEnv);
  if (options.command !== void 0) {
    merged.VSCODE_GIT_COMMAND = options.command;
  } else {
    delete merged.VSCODE_GIT_COMMAND;
  }
  return applyPinnedGitConfig(merged);
}
var import_node_os6, PINNED_GIT_CONFIG_ENTRIES;
var init_process_env = __esm({
  "../packages/git-core/dist/process-env.js"() {
    "use strict";
    import_node_os6 = require("node:os");
    PINNED_GIT_CONFIG_ENTRIES = [
      ["safe.bareRepository", "explicit"],
      ["core.fsmonitor", "false"],
      ["core.hooksPath", import_node_os6.devNull],
      ["core.attributesFile", import_node_os6.devNull]
    ];
  }
});

