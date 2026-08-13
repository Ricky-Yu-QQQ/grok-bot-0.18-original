// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/debounce.js
var require_debounce = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/debounce.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.debounce = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function debounce2(durationSelector) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let hasValue = false;
        let lastValue = null;
        let durationSubscriber = null;
        const emit = () => {
          durationSubscriber?.unsubscribe();
          durationSubscriber = null;
          if (hasValue) {
            hasValue = false;
            const value = lastValue;
            lastValue = null;
            destination.next(value);
          }
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            durationSubscriber?.unsubscribe();
            hasValue = true;
            lastValue = value;
            durationSubscriber = (0, Observable_js_1.operate)({ destination, next: emit, complete: noop_js_1.noop });
            (0, Observable_js_1.from)(durationSelector(value)).subscribe(durationSubscriber);
          },
          complete: () => {
            emit();
            destination.complete();
          },
          finalize: () => {
            lastValue = durationSubscriber = null;
          }
        }));
      });
    }
    exports2.debounce = debounce2;
  }
});

