// ../packages/agent-exec/dist/mcp-disk-catalog.js
function parseMcpToolNameFromDiskDefinitionJson(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    if (typeof parsed.name === "string" && parsed.name.length > 0) {
      return parsed.name;
    }
    if (typeof parsed.toolName === "string" && parsed.toolName.length > 0) {
      return parsed.toolName;
    }
    return void 0;
  } catch (_a21) {
    return void 0;
  }
}
var MCP_DISK_CATALOG_MCPS_DIR, MCP_DISK_CATALOG_TOOLS_DIR;
var init_mcp_disk_catalog = __esm({
  "../packages/agent-exec/dist/mcp-disk-catalog.js"() {
    "use strict";
    MCP_DISK_CATALOG_MCPS_DIR = "mcps";
    MCP_DISK_CATALOG_TOOLS_DIR = "tools";
  }
});

