// ../packages/local-exec/dist/mcp-disk-catalog-read.js
async function readMcpDiskCatalogToolNamesForProjectDir(projectDir, serverIdentifier) {
  const sanitized = sanitizeServerName(serverIdentifier);
  const toolsDir = (0, import_node_path31.join)(projectDir, MCP_DISK_CATALOG_MCPS_DIR, sanitized, MCP_DISK_CATALOG_TOOLS_DIR);
  let entries;
  try {
    entries = await (0, import_promises18.readdir)(toolsDir);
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
      const content = await (0, import_promises18.readFile)((0, import_node_path31.join)(toolsDir, entryName), "utf8");
      return parseMcpToolNameFromDiskDefinitionJson(content);
    } catch {
      return void 0;
    }
  }));
  const unique = /* @__PURE__ */ new Set();
  for (const name17 of toolNames) {
    if (name17) {
      unique.add(name17);
    }
  }
  const sorted = Array.from(unique).sort((a, b2) => a.localeCompare(b2));
  return { toolNames: sorted, toolsDirExists: true };
}
var import_promises18, import_node_path31;
var init_mcp_disk_catalog_read = __esm({
  "../packages/local-exec/dist/mcp-disk-catalog-read.js"() {
    "use strict";
    import_promises18 = require("node:fs/promises");
    import_node_path31 = require("node:path");
    init_dist12();
    init_mcp4();
  }
});

