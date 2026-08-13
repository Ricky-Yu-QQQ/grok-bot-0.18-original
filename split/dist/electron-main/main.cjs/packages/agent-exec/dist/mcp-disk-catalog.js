// ../packages/agent-exec/dist/mcp-disk-catalog.js
function parseMcpToolNameFromDiskDefinitionJson(jsonText) {
  try {
    const parsed2 = JSON.parse(jsonText);
    if (typeof parsed2.name === "string" && parsed2.name.length > 0) {
      return parsed2.name;
    }
    if (typeof parsed2.toolName === "string" && parsed2.toolName.length > 0) {
      return parsed2.toolName;
    }
    return void 0;
  } catch (_a4) {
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

