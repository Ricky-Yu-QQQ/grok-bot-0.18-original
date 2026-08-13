// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleArray.js
var require_scheduleArray = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleArray.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.scheduleArray = void 0;
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function scheduleArray(input, scheduler) {
      return new Observable_js_1.Observable((subscriber) => {
        let i = 0;
        const emit = () => {
          if (i === input.length) {
            subscriber.complete();
          } else {
            subscriber.next(input[i++]);
            (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit);
          }
        };
        return (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, emit);
      });
    }
    exports2.scheduleArray = scheduleArray;
  }
});

