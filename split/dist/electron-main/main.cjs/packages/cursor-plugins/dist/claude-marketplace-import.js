// ../packages/cursor-plugins/dist/claude-marketplace-import.js
var import_node_os7, import_node_path21, DEFAULT_CLAUDE_MARKETPLACES_DIR;
var init_claude_marketplace_import = __esm({
  "../packages/cursor-plugins/dist/claude-marketplace-import.js"() {
    "use strict";
    import_node_os7 = require("node:os");
    import_node_path21 = require("node:path");
    init_loader();
    init_manifest_parser();
    init_marketplace_cache();
    DEFAULT_CLAUDE_MARKETPLACES_DIR = (0, import_node_path21.join)((0, import_node_os7.homedir)(), ".claude", "plugins", "marketplaces");
  }
});

