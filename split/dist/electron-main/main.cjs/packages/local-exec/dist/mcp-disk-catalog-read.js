// ../packages/local-exec/dist/mcp-disk-catalog-read.js
async function readMcpDiskCatalogToolNamesForProjectDir(projectDir, serverIdentifier) {
  const sanitized = sanitizeServerName(serverIdentifier);
  const toolsDir = (0, import_node_path25.join)(projectDir, MCP_DISK_CATALOG_MCPS_DIR, sanitized, MCP_DISK_CATALOG_TOOLS_DIR);
  let entries;
  try {
    entries = await (0, import_promises10.readdir)(toolsDir);
  } catch (err) {
    if (err?.code === "ENOENT") {
      return { toolNames: [], toolsDirExists: false };
    }
    throw err;
  }
  const toolNames = await Promise.all(entries.map(async (entryName) => {
    if (!entryName.endsWith(".json")) {
      return void 0;
    }
    try {
      const content = await (0, import_promises10.readFile)((0, import_node_path25.join)(toolsDir, entryName), "utf8");
      return parseMcpToolNameFromDiskDefinitionJson(content);
    } catch {
      return void 0;
    }
  }));
  const unique = /* @__PURE__ */ new Set();
  for (const name of toolNames) {
    if (name) {
      unique.add(name);
    }
  }
  const sorted = Array.from(unique).sort((a, b2) => a.localeCompare(b2));
  return { toolNames: sorted, toolsDirExists: true };
}
var import_promises10, import_node_path25;
var init_mcp_disk_catalog_read = __esm({
  "../packages/local-exec/dist/mcp-disk-catalog-read.js"() {
    "use strict";
    import_promises10 = require("node:fs/promises");
    import_node_path25 = require("node:path");
    init_dist6();
    init_mcp4();
  }
});

