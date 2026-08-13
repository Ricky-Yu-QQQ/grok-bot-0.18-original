// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/debounceTime.js
var require_debounceTime = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/debounceTime.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.debounceTime = void 0;
    var async_js_1 = require_async();
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function debounceTime(dueTime, scheduler = async_js_1.asyncScheduler) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let lastValue;
        let activeTask;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            lastValue = value;
            activeTask?.unsubscribe();
            activeTask = (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => {
              activeTask = void 0;
              const v2 = lastValue;
              lastValue = null;
              destination.next(v2);
            }, dueTime);
          },
          complete: () => {
            if (activeTask) {
              destination.next(lastValue);
            }
            destination.complete();
          },
          finalize: () => {
            lastValue = activeTask = null;
          }
        }));
      });
    }
    exports2.debounceTime = debounceTime;
  }
});

