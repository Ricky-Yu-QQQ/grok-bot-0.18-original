// ../packages/cursor-plugins/dist/validate-subpath.js
function validateAndResolveSubpath(baseDir, subPath) {
  const resolvedBase = (0, import_node_path18.resolve)(baseDir);
  const resolved = (0, import_node_path18.resolve)(baseDir, subPath);
  const rel = (0, import_node_path18.relative)(resolvedBase, resolved);
  if (rel.startsWith("..") || (0, import_node_path18.isAbsolute)(rel)) {
    throw new Error(`Invalid subPath: path traversal not allowed (${JSON.stringify(subPath)})`);
  }
  return resolved;
}
var import_node_path18;
var init_validate_subpath = __esm({
  "../packages/cursor-plugins/dist/validate-subpath.js"() {
    "use strict";
    import_node_path18 = require("node:path");
  }
});

