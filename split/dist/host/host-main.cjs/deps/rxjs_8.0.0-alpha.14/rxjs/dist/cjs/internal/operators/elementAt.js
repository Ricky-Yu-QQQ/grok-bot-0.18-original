// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/elementAt.js
var require_elementAt = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/elementAt.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.elementAt = void 0;
    var ArgumentOutOfRangeError_js_1 = require_ArgumentOutOfRangeError();
    var Observable_js_1 = require_Observable();
    function elementAt(index, defaultValue) {
      if (index < 0) {
        throw new ArgumentOutOfRangeError_js_1.ArgumentOutOfRangeError();
      }
      const hasDefaultValue = arguments.length >= 2;
      return (source) => new Observable_js_1.Observable((destination) => {
        let i = 0;
        const operatorSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            if (i++ === index) {
              operatorSubscriber.unsubscribe();
              destination.next(value);
              destination.complete();
            }
          },
          complete: () => {
            if (!hasDefaultValue) {
              destination.error(new ArgumentOutOfRangeError_js_1.ArgumentOutOfRangeError());
            } else {
              destination.next(defaultValue);
              destination.complete();
            }
          }
        });
        source.subscribe(operatorSubscriber);
      });
    }
    exports2.elementAt = elementAt;
  }
});

