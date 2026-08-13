// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowWhen.js
var require_windowWhen = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowWhen.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.windowWhen = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    var noop_js_1 = require_noop();
    function windowWhen(closingSelector) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let window2;
        let closingSubscriber;
        const handleError = (err) => {
          window2.error(err);
          destination.error(err);
        };
        const openWindow = () => {
          closingSubscriber?.unsubscribe();
          window2?.complete();
          window2 = new Subject_js_1.Subject();
          destination.next(window2.asObservable());
          let closingNotifier;
          try {
            closingNotifier = (0, Observable_js_1.from)(closingSelector());
          } catch (err) {
            handleError(err);
            return;
          }
          closingNotifier.subscribe(closingSubscriber = (0, Observable_js_1.operate)({
            destination,
            next: openWindow,
            error: handleError,
            complete: noop_js_1.noop
          }));
        };
        openWindow();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => window2.next(value),
          error: handleError,
          complete: () => {
            window2.complete();
            destination.complete();
          },
          finalize: () => {
            closingSubscriber?.unsubscribe();
            window2 = null;
          }
        }));
      });
    }
    exports2.windowWhen = windowWhen;
  }
});

