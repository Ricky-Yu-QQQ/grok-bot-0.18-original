// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/timer.js
var require_timer = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/timer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.timer = void 0;
    var Observable_js_1 = require_Observable();
    var async_js_1 = require_async();
    var isScheduler_js_1 = require_isScheduler();
    var isDate_js_1 = require_isDate();
    var executeSchedule_js_1 = require_executeSchedule();
    function timer2(dueTime = 0, intervalOrScheduler, scheduler = async_js_1.asyncScheduler) {
      let intervalDuration = -1;
      if (intervalOrScheduler != null) {
        if ((0, isScheduler_js_1.isScheduler)(intervalOrScheduler)) {
          scheduler = intervalOrScheduler;
        } else {
          intervalDuration = intervalOrScheduler;
        }
      }
      return new Observable_js_1.Observable((subscriber) => {
        let due = (0, isDate_js_1.isValidDate)(dueTime) ? +dueTime - scheduler.now() : dueTime;
        if (due < 0) {
          due = 0;
        }
        let n = 0;
        return (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
          subscriber.next(n++);
          if (0 <= intervalDuration) {
            (0, executeSchedule_js_1.executeSchedule)(subscriber, scheduler, () => {
              subscriber.next(n++);
            }, intervalDuration, true);
          } else {
            subscriber.complete();
          }
        }, due);
      });
    }
    exports2.timer = timer2;
  }
});

