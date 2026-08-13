// ../packages/cursor-config/dist/paths.js
function getConfigDir() {
  const override = process.env.CURSOR_CONFIG_DIR;
  if (override === null || override === void 0 ? void 0 : override.trim())
    return override;
  const xdg = process.env.XDG_CONFIG_HOME;
  if (xdg === null || xdg === void 0 ? void 0 : xdg.trim())
    return (0, import_node_path35.join)(xdg, "cursor");
  return (0, import_node_path35.join)((0, import_node_os13.homedir)(), ".cursor");
}
var import_node_os13, import_node_path35, HASH_LENGTH, MAX_SOCKET_PATH_LENGTH, WINDOWS_SOCK_LENGTH, MAX_PREFIX_LENGTH_BEFORE_HASH, MAX_FULL_PATH_LENGTH;
var init_paths = __esm({
  "../packages/cursor-config/dist/paths.js"() {
    "use strict";
    import_node_os13 = require("node:os");
    import_node_path35 = require("node:path");
    HASH_LENGTH = 7;
    MAX_SOCKET_PATH_LENGTH = 104;
    WINDOWS_SOCK_LENGTH = "worker.sock".length;
    MAX_PREFIX_LENGTH_BEFORE_HASH = MAX_SOCKET_PATH_LENGTH - 1 - HASH_LENGTH - 1 - WINDOWS_SOCK_LENGTH;
    MAX_FULL_PATH_LENGTH = MAX_SOCKET_PATH_LENGTH - WINDOWS_SOCK_LENGTH - 1;
  }
});

