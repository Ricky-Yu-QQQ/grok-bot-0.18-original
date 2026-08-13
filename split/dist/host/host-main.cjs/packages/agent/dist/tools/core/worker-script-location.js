// ../packages/agent/dist/tools/core/worker-script-location.js
var import_node_fs40 = __toESM(require("node:fs"), 1);
var import_node_path79 = __toESM(require("node:path"), 1);
var import_node_url7 = require("node:url");
function resolveWorkerLocation(moduleUrl, representativeWorker) {
  const moduleDir = import_node_path79.default.dirname((0, import_node_url7.fileURLToPath)(moduleUrl));
  if (import_node_fs40.default.existsSync(import_node_path79.default.join(moduleDir, `${representativeWorker}.ts`))) {
    return { dir: moduleDir, extension: "ts" };
  }
  if (import_node_fs40.default.existsSync(import_node_path79.default.join(moduleDir, `${representativeWorker}.js`))) {
    return { dir: moduleDir, extension: "js" };
  }
  const entry = process.argv[1];
  if (entry) {
    const entryDir = import_node_path79.default.dirname(entry);
    if (import_node_fs40.default.existsSync(import_node_path79.default.join(entryDir, `${representativeWorker}.js`))) {
      return { dir: entryDir, extension: "js" };
    }
  }
  return { dir: moduleDir, extension: "js" };
}

