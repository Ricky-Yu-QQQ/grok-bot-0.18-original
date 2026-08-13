// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/audit.js
var require_audit = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/audit.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.audit = void 0;
    var Observable_js_1 = require_Observable();
    function audit(durationSelector) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let hasValue = false;
        let lastValue = null;
        let durationSubscriber = null;
        let isComplete = false;
        const endDuration = () => {
          durationSubscriber?.unsubscribe();
          durationSubscriber = null;
          if (hasValue) {
            hasValue = false;
            const value = lastValue;
            lastValue = null;
            destination.next(value);
          }
          isComplete && destination.complete();
        };
        const cleanupDuration = () => {
          durationSubscriber = null;
          isComplete && destination.complete();
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            hasValue = true;
            lastValue = value;
            if (!durationSubscriber) {
              (0, Observable_js_1.from)(durationSelector(value)).subscribe(durationSubscriber = (0, Observable_js_1.operate)({
                destination,
                next: endDuration,
                complete: cleanupDuration
              }));
            }
          },
          complete: () => {
            isComplete = true;
            (!hasValue || !durationSubscriber || durationSubscriber.closed) && destination.complete();
          }
        }));
      });
    }
    exports2.audit = audit;
  }
});

