// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/lib/excerpt.js
var require_excerpt = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/lib/excerpt.js"(exports2, module2) {
    "use strict";
    var defaults2 = require_defaults();
    module2.exports = function(file2, options2) {
      const opts = defaults2(options2);
      if (file2.data == null) {
        file2.data = {};
      }
      if (typeof opts.excerpt === "function") {
        return opts.excerpt(file2, opts);
      }
      const sep15 = file2.data.excerpt_separator || opts.excerpt_separator;
      if (sep15 == null && (opts.excerpt === false || opts.excerpt == null)) {
        return file2;
      }
      const delimiter3 = typeof opts.excerpt === "string" ? opts.excerpt : sep15 || opts.delimiters[0];
      const idx = file2.content.indexOf(delimiter3);
      if (idx !== -1) {
        file2.excerpt = file2.content.slice(0, idx);
      }
      return file2;
    };
  }
});

