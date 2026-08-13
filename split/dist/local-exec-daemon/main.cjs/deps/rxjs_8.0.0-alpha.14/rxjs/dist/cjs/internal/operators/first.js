// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/first.js
var require_first = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/first.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.first = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    function first(predicate, defaultValue) {
      const hasDefaultValue = arguments.length >= 2;
      return (source) => new Observable_js_1.Observable((destination) => {
        let index = 0;
        const operatorSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            const passed = predicate ? predicate(value, index++, source) : true;
            if (passed) {
              operatorSubscriber.unsubscribe();
              destination.next(value);
              destination.complete();
            }
          },
          complete: () => {
            if (hasDefaultValue) {
              destination.next(defaultValue);
              destination.complete();
            } else {
              destination.error(new EmptyError_js_1.EmptyError());
            }
          }
        });
        source.subscribe(operatorSubscriber);
      });
    }
    exports2.first = first;
  }
});

