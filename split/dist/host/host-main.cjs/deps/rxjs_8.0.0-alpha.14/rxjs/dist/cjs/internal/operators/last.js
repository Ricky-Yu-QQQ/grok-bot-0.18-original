// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/last.js
var require_last = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/last.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.last = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    function last(predicate, defaultValue) {
      const hasDefaultValue = arguments.length >= 2;
      return (source) => new Observable_js_1.Observable((destination) => {
        let index = 0;
        let found = false;
        let lastValue;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next(value) {
            if (!predicate || predicate(value, index++, source)) {
              found = true;
              lastValue = value;
            }
          },
          complete() {
            if (found) {
              destination.next(lastValue);
              destination.complete();
            } else if (hasDefaultValue) {
              destination.next(defaultValue);
              destination.complete();
            } else {
              destination.error(new EmptyError_js_1.EmptyError());
            }
          }
        }));
      });
    }
    exports2.last = last;
  }
});

