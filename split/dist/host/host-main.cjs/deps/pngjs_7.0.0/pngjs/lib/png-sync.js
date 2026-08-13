// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/pngjs@7.0.0/node_modules/pngjs/lib/png-sync.js
var require_png_sync = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/pngjs@7.0.0/node_modules/pngjs/lib/png-sync.js"(exports2) {
    "use strict";
    var parse11 = require_parser_sync();
    var pack = require_packer_sync();
    exports2.read = function(buffer, options2) {
      return parse11(buffer, options2 || {});
    };
    exports2.write = function(png2, options2) {
      return pack(png2, options2);
    };
  }
});

