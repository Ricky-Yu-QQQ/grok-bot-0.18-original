// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/retryWhen.js
var require_retryWhen = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/retryWhen.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.retryWhen = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function retryWhen(notifier) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let innerSub;
        let syncResub = false;
        let errors$;
        const subscribeForRetryWhen = () => {
          innerSub = source.subscribe((0, Observable_js_1.operate)({
            destination,
            error: (err) => {
              if (!errors$) {
                errors$ = new Subject_js_1.Subject();
                (0, Observable_js_1.from)(notifier(errors$)).subscribe((0, Observable_js_1.operate)({
                  destination,
                  next: () => innerSub ? subscribeForRetryWhen() : syncResub = true
                }));
              }
              if (errors$) {
                errors$.next(err);
              }
            }
          }));
          if (syncResub) {
            innerSub.unsubscribe();
            innerSub = null;
            syncResub = false;
            subscribeForRetryWhen();
          }
        };
        subscribeForRetryWhen();
      });
    }
    exports2.retryWhen = retryWhen;
  }
});

