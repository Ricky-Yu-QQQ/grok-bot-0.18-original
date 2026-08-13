// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/semver@7.8.0/node_modules/semver/functions/valid.js
var require_valid = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/semver@7.8.0/node_modules/semver/functions/valid.js"(exports2, module2) {
    "use strict";
    var parse9 = require_parse3();
    var valid = (version3, options) => {
      const v2 = parse9(version3, options);
      return v2 ? v2.version : null;
    };
    module2.exports = valid;
  }
});

