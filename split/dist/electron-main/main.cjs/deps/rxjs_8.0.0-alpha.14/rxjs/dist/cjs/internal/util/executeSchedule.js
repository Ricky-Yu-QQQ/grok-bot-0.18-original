// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/executeSchedule.js
var require_executeSchedule = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/executeSchedule.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.executeSchedule = void 0;
    function executeSchedule(parentSubscription, scheduler, work, delay4 = 0, repeat2 = false) {
      if (!parentSubscription.closed) {
        const scheduleSubscription = scheduler.schedule(function() {
          work();
          if (repeat2) {
            parentSubscription.add(this.schedule(null, delay4));
          } else {
            this.unsubscribe();
          }
        }, delay4);
        parentSubscription.add(scheduleSubscription);
        if (!repeat2) {
          return scheduleSubscription;
        }
      }
    }
    exports2.executeSchedule = executeSchedule;
  }
});

