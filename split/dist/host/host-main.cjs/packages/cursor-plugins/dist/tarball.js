// ../packages/cursor-plugins/dist/tarball.js
function packPluginArtifact(dirPath) {
  return __awaiter37(this, void 0, void 0, function* () {
    const archivePath = (0, import_node_path24.join)(yield (0, import_promises12.mkdtemp)((0, import_node_path24.join)((0, import_node_os8.tmpdir)(), "cursor-plugin-artifact-")), "plugin.tgz");
    try {
      const entries = yield (0, import_promises12.readdir)(dirPath);
      yield Qn({
        cwd: dirPath,
        file: archivePath,
        gzip: true,
        portable: true,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        filter: (_path, stat29) => {
          var _a21;
          return !((_a21 = stat29.isSymbolicLink) === null || _a21 === void 0 ? void 0 : _a21.call(stat29));
        }
      }, entries);
      return yield (0, import_promises12.readFile)(archivePath);
    } finally {
      yield (0, import_promises12.rm)((0, import_node_path24.dirname)(archivePath), { recursive: true, force: true }).catch(() => {
      });
    }
  });
}
var import_promises12, import_node_os8, import_node_path24, __awaiter37;
var init_tarball = __esm({
  "../packages/cursor-plugins/dist/tarball.js"() {
    "use strict";
    import_promises12 = require("node:fs/promises");
    import_node_os8 = require("node:os");
    import_node_path24 = require("node:path");
    init_index_min();
    init_manifest_parser();
    __awaiter37 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve30) {
          resolve30(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject2(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject2(e);
          }
        }
        function step(result) {
          result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
  }
});

