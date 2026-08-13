// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeout.js
var require_timeout = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/timeout.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.timeout = exports2.TimeoutError = void 0;
    var async_js_1 = require_async();
    var isDate_js_1 = require_isDate();
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    var TimeoutError2 = class extends Error {
      info;
      constructor(info2 = null) {
        super("Timeout has occurred");
        this.info = info2;
        this.name = "TimeoutError";
      }
    };
    exports2.TimeoutError = TimeoutError2;
    function timeout2(config3, schedulerArg) {
      const { first, each, with: _with = timeoutErrorFactory, scheduler = schedulerArg ?? async_js_1.asyncScheduler, meta: meta3 = null } = (0, isDate_js_1.isValidDate)(config3) ? { first: config3 } : typeof config3 === "number" ? { each: config3 } : config3;
      if (first == null && each == null) {
        throw new TypeError("No timeout provided.");
      }
      return (source) => new Observable_js_1.Observable((destination) => {
        let originalSourceSubscription;
        let timerSubscription;
        let lastValue = null;
        let seen = 0;
        const startTimer = (delay4) => {
          timerSubscription = (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => {
            try {
              originalSourceSubscription.unsubscribe();
              (0, Observable_js_1.from)(_with({
                meta: meta3,
                lastValue,
                seen
              })).subscribe(destination);
            } catch (err) {
              destination.error(err);
            }
          }, delay4);
        };
        originalSourceSubscription = source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            timerSubscription?.unsubscribe();
            seen++;
            destination.next(lastValue = value);
            each > 0 && startTimer(each);
          },
          finalize: () => {
            timerSubscription?.unsubscribe();
            lastValue = null;
          }
        }));
        !seen && startTimer(first != null ? typeof first === "number" ? first : +first - scheduler.now() : each);
      });
    }
    exports2.timeout = timeout2;
    function timeoutErrorFactory(info2) {
      throw new TimeoutError2(info2);
    }
  }
});

