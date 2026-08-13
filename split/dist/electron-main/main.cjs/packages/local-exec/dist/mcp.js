// ../packages/local-exec/dist/mcp.js
function sanitizeServerName(name) {
  const sanitized = name.replace(/\s/g, "_").replace(/[^a-zA-Z0-9_.-]/g, "");
  const normalizedDots = sanitized.replace(/\.+/g, ".");
  if (normalizedDots === "." || normalizedDots === "..") {
    return normalizedDots.replace(/\./g, "_");
  }
  return normalizedDots.length === 0 ? "_" : normalizedDots;
}
var logger13;
var init_mcp4 = __esm({
  "../packages/local-exec/dist/mcp.js"() {
    "use strict";
    init_dist6();
    init_node2();
    init_dist();
    init_dist13();
    init_mcp_file_system_writer();
    init_pending_decision_provider();
    init_edit_block_handler();
    logger13 = createLogger("local-exec:mcp");
  }
});

