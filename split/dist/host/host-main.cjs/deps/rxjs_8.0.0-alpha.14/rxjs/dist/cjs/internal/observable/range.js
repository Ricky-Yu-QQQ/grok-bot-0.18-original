// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/range.js
var require_range = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/range.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.range = void 0;
    var Observable_js_1 = require_Observable();
    var empty_js_1 = require_empty();
    var executeSchedule_js_1 = require_executeSchedule();
    function range2(start, count, scheduler) {
      if (count == null) {
        count = start;
        start = 0;
      }
      if (count <= 0) {
        return empty_js_1.EMPTY;
      }
      const end = count + start;
      return new Observable_js_1.Observable(scheduler ? (subscriber) => {
        let n = start;
        const emit = () => {
          if (n < end) {
            subscriber.next(n++);
            if (!subscriber.closed) {
              (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit);
            }
          } else {
            subscriber.complete();
          }
        };
        (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit);
      } : (subscriber) => {
        let n = start;
        while (n < end && !subscriber.closed) {
          subscriber.next(n++);
        }
        subscriber.complete();
      });
    }
    exports2.range = range2;
  }
});

