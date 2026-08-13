// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipLast.js
var require_skipLast = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipLast.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.skipLast = void 0;
    var identity_js_1 = require_identity();
    var Observable_js_1 = require_Observable();
    function skipLast(skipCount) {
      return skipCount <= 0 ? identity_js_1.identity : (source) => new Observable_js_1.Observable((destination) => {
        let ring = new Array(skipCount);
        let seen = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            const valueIndex = seen++;
            if (valueIndex < skipCount) {
              ring[valueIndex] = value;
            } else {
              const index = valueIndex % skipCount;
              const oldValue = ring[index];
              ring[index] = value;
              destination.next(oldValue);
            }
          }
        }));
        return () => {
          ring = null;
        };
      });
    }
    exports2.skipLast = skipLast;
  }
});

