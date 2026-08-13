// ../packages/cursor-plugins/dist/validate-subpath.js
var import_node_path24 = require("node:path");
function validateAndResolveSubpath(baseDir, subPath) {
  const resolvedBase = (0, import_node_path24.resolve)(baseDir);
  const resolved = (0, import_node_path24.resolve)(baseDir, subPath);
  const rel = (0, import_node_path24.relative)(resolvedBase, resolved);
  if (rel.startsWith("..") || (0, import_node_path24.isAbsolute)(rel)) {
    throw new Error(`Invalid subPath: path traversal not allowed (${JSON.stringify(subPath)})`);
  }
  return resolved;
}

