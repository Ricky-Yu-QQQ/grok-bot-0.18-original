// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/share.js
var require_share = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/share.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.share = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function share2(options2 = {}) {
      const { connector = () => new Subject_js_1.Subject(), resetOnError = true, resetOnComplete = true, resetOnRefCountZero = true } = options2;
      return (source) => {
        let connection;
        let resetConnection;
        let subject;
        let refCount = 0;
        let hasCompleted = false;
        let hasErrored = false;
        const cancelReset = () => {
          resetConnection?.unsubscribe();
          resetConnection = void 0;
        };
        const reset = () => {
          cancelReset();
          connection = subject = void 0;
          hasCompleted = hasErrored = false;
        };
        const resetAndUnsubscribe = () => {
          const conn = connection;
          reset();
          conn?.unsubscribe();
        };
        return new Observable_js_1.Observable((subscriber) => {
          refCount++;
          if (!hasErrored && !hasCompleted) {
            cancelReset();
          }
          const dest = subject = subject ?? connector();
          subscriber.add(() => {
            refCount--;
            if (refCount === 0 && !hasErrored && !hasCompleted) {
              resetConnection = handleReset(resetAndUnsubscribe, resetOnRefCountZero);
            }
          });
          dest.subscribe(subscriber);
          if (!connection && refCount > 0) {
            connection = new Observable_js_1.Subscriber({
              next: (value) => dest.next(value),
              error: (err) => {
                hasErrored = true;
                cancelReset();
                resetConnection = handleReset(reset, resetOnError, err);
                dest.error(err);
              },
              complete: () => {
                hasCompleted = true;
                cancelReset();
                resetConnection = handleReset(reset, resetOnComplete);
                dest.complete();
              }
            });
            (0, Observable_js_1.from)(source).subscribe(connection);
          }
        });
      };
    }
    exports2.share = share2;
    function handleReset(reset, on, ...args) {
      if (on === true) {
        reset();
        return;
      }
      if (on === false) {
        return;
      }
      const onSubscriber = new Observable_js_1.Subscriber({
        next: () => {
          onSubscriber.unsubscribe();
          reset();
        }
      });
      return (0, Observable_js_1.from)(on(...args)).subscribe(onSubscriber);
    }
  }
});

