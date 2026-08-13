// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleIterable.js
var require_scheduleIterable = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleIterable.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.scheduleIterable = void 0;
    var Observable_js_1 = require_Observable();
    var iterator_js_1 = require_iterator();
    var executeSchedule_js_1 = require_executeSchedule();
    function scheduleIterable(input, scheduler) {
      return new Observable_js_1.Observable((subscriber) => {
        let iterator;
        (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
          iterator = input[iterator_js_1.iterator]();
          (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
            let value;
            let done;
            try {
              ({ value, done } = iterator.next());
            } catch (err) {
              subscriber.error(err);
              return;
            }
            if (done) {
              subscriber.complete();
            } else {
              subscriber.next(value);
            }
          }, 0, true);
        });
        return () => (0, Observable_js_1.isFunction)(iterator?.return) && iterator.return();
      });
    }
    exports2.scheduleIterable = scheduleIterable;
  }
});

