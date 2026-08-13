// ../packages/local-exec/dist/internal-paths.js
var import_node_os12, import_node_path33, CURSOR_PROJECTS_ROOT, CURSOR_WORKTREES_ROOT;
var init_internal_paths = __esm({
  "../packages/local-exec/dist/internal-paths.js"() {
    "use strict";
    import_node_os12 = require("node:os");
    import_node_path33 = require("node:path");
    CURSOR_PROJECTS_ROOT = (0, import_node_path33.join)((0, import_node_os12.homedir)(), ".cursor", "projects");
    CURSOR_WORKTREES_ROOT = (0, import_node_path33.join)((0, import_node_os12.homedir)(), ".cursor", "worktrees");
  }
});

