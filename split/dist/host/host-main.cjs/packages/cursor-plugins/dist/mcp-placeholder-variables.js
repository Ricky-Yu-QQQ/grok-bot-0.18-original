// ../packages/cursor-plugins/dist/mcp-placeholder-variables.js
function humanize(name17) {
  return name17.split("_").filter((word) => word.length > 0).map((word) => {
    const lower = word.toLowerCase();
    return ACRONYMS.has(lower) ? word.toUpperCase() : word.charAt(0).toUpperCase() + lower.slice(1);
  }).join(" ");
}
function collectFromStrings(value, into) {
  if (typeof value === "string") {
    for (const [, name17, defaultValue] of value.matchAll(PLACEHOLDER)) {
      if (LOADER_PROVIDED.has(name17) || into.has(name17)) {
        continue;
      }
      into.set(name17, defaultValue);
    }
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      collectFromStrings(item, into);
    }
    return;
  }
  if (value !== null && typeof value === "object") {
    for (const nested of Object.values(value)) {
      collectFromStrings(nested, into);
    }
  }
}
function inferMcpPlaceholderVariables(config3) {
  if ((config3 === null || config3 === void 0 ? void 0 : config3.mcpServers) === void 0) {
    return void 0;
  }
  const placeholders = /* @__PURE__ */ new Map();
  collectFromStrings(config3.mcpServers, placeholders);
  if (placeholders.size === 0) {
    return void 0;
  }
  const properties = {};
  for (const name17 of [...placeholders.keys()].sort()) {
    const defaultValue = placeholders.get(name17);
    properties[name17] = Object.assign({ type: "string", title: humanize(name17), description: defaultValue === void 0 || defaultValue.length === 0 ? `Referenced as \`\${${name17}}\` in this plugin's MCP configuration.` : `Referenced as \`\${${name17}}\` in this plugin's MCP configuration. Defaults to \`${defaultValue}\` when left blank.` }, isSecretPluginVariableName(name17) ? { writeOnly: true } : {});
  }
  return { type: "object", properties };
}
var PLACEHOLDER, LOADER_PROVIDED, ACRONYMS;
var init_mcp_placeholder_variables = __esm({
  "../packages/cursor-plugins/dist/mcp-placeholder-variables.js"() {
    "use strict";
    init_secret_variable_names();
    PLACEHOLDER = /\$\{([A-Z][A-Z0-9_]*)(?::-([^}]*))?\}/g;
    LOADER_PROVIDED = /* @__PURE__ */ new Set(["CURSOR_PLUGIN_ROOT", "CLAUDE_PLUGIN_ROOT"]);
    ACRONYMS = /* @__PURE__ */ new Set([
      "api",
      "aws",
      "db",
      "dd",
      "gcp",
      "http",
      "https",
      "id",
      "mcp",
      "ssl",
      "tls",
      "uri",
      "url"
    ]);
  }
});

