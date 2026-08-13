// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/raceWith.js
var require_raceWith = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/raceWith.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.raceWith = void 0;
    var race_js_1 = require_race();
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    function raceWith(...otherSources) {
      return !otherSources.length ? identity_js_1.identity : (source) => new Observable_js_1.Observable((subscriber) => {
        (0, race_js_1.raceInit)([source, ...otherSources])(subscriber);
      });
    }
    exports2.raceWith = raceWith;
  }
});

