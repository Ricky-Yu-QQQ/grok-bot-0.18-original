// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/lib/to-file.js
var require_to_file = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/lib/to-file.js"(exports2, module2) {
    "use strict";
    var typeOf = require_kind_of();
    var stringify = require_stringify();
    var utils2 = require_utils3();
    module2.exports = function(file2) {
      if (typeOf(file2) !== "object") {
        file2 = { content: file2 };
      }
      if (typeOf(file2.data) !== "object") {
        file2.data = {};
      }
      if (file2.contents && file2.content == null) {
        file2.content = file2.contents;
      }
      utils2.define(file2, "orig", utils2.toBuffer(file2.content));
      utils2.define(file2, "language", file2.language || "");
      utils2.define(file2, "matter", file2.matter || "");
      utils2.define(file2, "stringify", function(data, options2) {
        if (options2 && options2.language) {
          file2.language = options2.language;
        }
        return stringify(file2, data, options2);
      });
      file2.content = utils2.toString(file2.content);
      file2.isEmpty = false;
      file2.excerpt = "";
      return file2;
    };
  }
});

