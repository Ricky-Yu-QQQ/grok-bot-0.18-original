// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sample.js
var require_sample = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sample.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.sample = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function sample(notifier) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let hasValue = false;
        let lastValue = null;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            hasValue = true;
            lastValue = value;
          }
        }));
        (0, Observable_js_1.from)(notifier).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            if (hasValue) {
              hasValue = false;
              const value = lastValue;
              lastValue = null;
              destination.next(value);
            }
          },
          complete: noop_js_1.noop
        }));
      });
    }
    exports2.sample = sample;
  }
});

