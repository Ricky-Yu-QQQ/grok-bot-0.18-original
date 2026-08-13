// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/retry.js
var require_retry = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/retry.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.retry = void 0;
    var Observable_js_1 = require_Observable();
    var identity_js_1 = require_identity();
    var timer_js_1 = require_timer();
    function retry2(configOrCount = Infinity) {
      let config3;
      if (configOrCount && typeof configOrCount === "object") {
        config3 = configOrCount;
      } else {
        config3 = {
          count: configOrCount
        };
      }
      const { count = Infinity, delay: delay6, resetOnSuccess = false } = config3;
      return count <= 0 ? identity_js_1.identity : (source) => new Observable_js_1.Observable((destination) => {
        let soFar = 0;
        let innerSub;
        const subscribeForRetry = () => {
          let syncUnsub = false;
          innerSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            next: (value) => {
              if (resetOnSuccess) {
                soFar = 0;
              }
              destination.next(value);
            },
            error: (err) => {
              if (soFar++ < count) {
                const resub = () => {
                  if (innerSub) {
                    innerSub.unsubscribe();
                    innerSub = null;
                    subscribeForRetry();
                  } else {
                    syncUnsub = true;
                  }
                };
                if (delay6 != null) {
                  const notifier = typeof delay6 === "number" ? (0, timer_js_1.timer)(delay6) : (0, Observable_js_1.from)(delay6(err, soFar));
                  const notifierSubscriber = (0, Observable_js_1.operate)({
                    destination,
                    next: () => {
                      notifierSubscriber.unsubscribe();
                      resub();
                    },
                    complete: () => {
                      destination.complete();
                    }
                  });
                  notifier.subscribe(notifierSubscriber);
                } else {
                  resub();
                }
              } else {
                destination.error(err);
              }
            }
          }));
          if (syncUnsub) {
            innerSub.unsubscribe();
            innerSub = null;
            subscribeForRetry();
          }
        };
        subscribeForRetry();
      });
    }
    exports2.retry = retry2;
  }
});

