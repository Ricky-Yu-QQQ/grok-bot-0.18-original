// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/repeat.js
var require_repeat = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/repeat.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.repeat = void 0;
    var Observable_js_1 = require_Observable();
    var empty_js_1 = require_empty();
    var timer_js_1 = require_timer();
    function repeat2(countOrConfig) {
      let count = Infinity;
      let delay2;
      if (countOrConfig != null) {
        if (typeof countOrConfig === "object") {
          ({ count = Infinity, delay: delay2 } = countOrConfig);
        } else {
          count = countOrConfig;
        }
      }
      return count <= 0 ? () => empty_js_1.EMPTY : (source) => new Observable_js_1.Observable((destination) => {
        let soFar = 0;
        let sourceSub;
        const resubscribe = () => {
          sourceSub?.unsubscribe();
          sourceSub = null;
          if (delay2 != null) {
            const notifier = typeof delay2 === "number" ? (0, timer_js_1.timer)(delay2) : (0, Observable_js_1.from)(delay2(soFar));
            const notifierSubscriber = (0, Observable_js_1.operate)({
              destination,
              next: () => {
                notifierSubscriber.unsubscribe();
                subscribeToSource();
              }
            });
            notifier.subscribe(notifierSubscriber);
          } else {
            subscribeToSource();
          }
        };
        const subscribeToSource = () => {
          let syncUnsub = false;
          sourceSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            complete: () => {
              if (++soFar < count) {
                if (sourceSub) {
                  resubscribe();
                } else {
                  syncUnsub = true;
                }
              } else {
                destination.complete();
              }
            }
          }));
          if (syncUnsub) {
            resubscribe();
          }
        };
        subscribeToSource();
      });
    }
    exports2.repeat = repeat2;
  }
});

