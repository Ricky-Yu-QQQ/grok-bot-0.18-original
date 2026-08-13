// ../packages/cursor-plugins/dist/plugin-variables.js
function expandPluginVariables(value, pluginPath) {
  return value.replace(/\$\{CLAUDE_PLUGIN_ROOT\}/g, () => pluginPath).replace(/\$\{CURSOR_PLUGIN_ROOT\}/g, () => pluginPath);
}
var init_plugin_variables = __esm({
  "../packages/cursor-plugins/dist/plugin-variables.js"() {
    "use strict";
  }
});

