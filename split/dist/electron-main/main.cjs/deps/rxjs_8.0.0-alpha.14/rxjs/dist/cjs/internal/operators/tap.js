// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/tap.js
var require_tap = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/tap.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.tap = void 0;
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    function tap(observerOrNext) {
      const tapObserver = (0, Observable_js_1.isFunction)(observerOrNext) ? { next: observerOrNext } : observerOrNext;
      return tapObserver ? (source) => new Observable_js_1.Observable((destination) => {
        tapObserver.subscribe?.();
        let isUnsub = true;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            tapObserver.next?.(value);
            destination.next(value);
          },
          error: (err) => {
            isUnsub = false;
            tapObserver.error?.(err);
            destination.error(err);
          },
          complete: () => {
            isUnsub = false;
            tapObserver.complete?.();
            destination.complete();
          },
          finalize: () => {
            if (isUnsub) {
              tapObserver.unsubscribe?.();
            }
            tapObserver.finalize?.();
          }
        }));
      }) : identity_js_1.identity;
    }
    exports2.tap = tap;
  }
});

