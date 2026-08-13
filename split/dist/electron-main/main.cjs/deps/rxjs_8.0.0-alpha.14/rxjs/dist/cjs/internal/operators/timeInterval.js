// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeInterval.js
var require_timeInterval = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeInterval.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TimeInterval = exports2.timeInterval = void 0;
    var async_js_1 = require_async();
    var Observable_js_1 = require_Observable();
    function timeInterval(scheduler = async_js_1.asyncScheduler) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let last = scheduler.now();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            const now = scheduler.now();
            const interval = now - last;
            last = now;
            destination.next(new TimeInterval(value, interval));
          }
        }));
      });
    }
    exports2.timeInterval = timeInterval;
    var TimeInterval = class {
      value;
      interval;
      constructor(value, interval) {
        this.value = value;
        this.interval = interval;
      }
    };
    exports2.TimeInterval = TimeInterval;
  }
});

