// ../packages/agent/dist/utils/request-path.js
var import_node_path76 = __toESM(require("node:path"), 1);
function getRequestPathModule(requestContext) {
  const isWindows4 = requestContext.env?.osVersion?.toLowerCase().includes("win32") === true;
  return isWindows4 ? import_node_path76.default.win32 : import_node_path76.default.posix;
}

