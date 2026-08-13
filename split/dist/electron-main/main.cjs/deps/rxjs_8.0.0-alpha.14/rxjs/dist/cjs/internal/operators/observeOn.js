// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/observeOn.js
var require_observeOn = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/observeOn.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.observeOn = void 0;
    var executeSchedule_js_1 = require_executeSchedule();
    var Observable_js_1 = require_Observable();
    function observeOn(scheduler, delay4 = 0) {
      return (source) => new Observable_js_1.Observable((destination) => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => destination.next(value), delay4),
          error: (err) => (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => destination.error(err), delay4),
          complete: () => (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, () => destination.complete(), delay4)
        }));
      });
    }
    exports2.observeOn = observeOn;
  }
});

