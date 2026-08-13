// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinctUntilChanged.js
var require_distinctUntilChanged = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinctUntilChanged.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.distinctUntilChanged = void 0;
    var identity_js_1 = require_identity();
    var Observable_js_1 = require_Observable();
    function distinctUntilChanged(comparator, keySelector = identity_js_1.identity) {
      comparator = comparator ?? defaultCompare;
      return (source) => new Observable_js_1.Observable((destination) => {
        let previousKey;
        let first = true;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            const currentKey = keySelector(value);
            if (first || !comparator(previousKey, currentKey)) {
              first = false;
              previousKey = currentKey;
              destination.next(value);
            }
          }
        }));
      });
    }
    exports2.distinctUntilChanged = distinctUntilChanged;
    function defaultCompare(a, b2) {
      return a === b2;
    }
  }
});

