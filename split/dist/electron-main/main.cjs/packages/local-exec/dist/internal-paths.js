// ../packages/local-exec/dist/internal-paths.js
var import_node_os11, import_node_path27, CURSOR_PROJECTS_ROOT, CURSOR_WORKTREES_ROOT;
var init_internal_paths = __esm({
  "../packages/local-exec/dist/internal-paths.js"() {
    "use strict";
    import_node_os11 = require("node:os");
    import_node_path27 = require("node:path");
    CURSOR_PROJECTS_ROOT = (0, import_node_path27.join)((0, import_node_os11.homedir)(), ".cursor", "projects");
    CURSOR_WORKTREES_ROOT = (0, import_node_path27.join)((0, import_node_os11.homedir)(), ".cursor", "worktrees");
  }
});

