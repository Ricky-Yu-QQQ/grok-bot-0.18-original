// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/semver@7.8.0/node_modules/semver/functions/satisfies.js
var require_satisfies = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/semver@7.8.0/node_modules/semver/functions/satisfies.js"(exports2, module2) {
    "use strict";
    var Range2 = require_range2();
    var satisfies = (version3, range2, options) => {
      try {
        range2 = new Range2(range2, options);
      } catch (er2) {
        return false;
      }
      return range2.test(version3);
    };
    module2.exports = satisfies;
  }
});

