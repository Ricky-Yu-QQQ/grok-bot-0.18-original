// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleObservable.js
var require_scheduleObservable = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduleObservable.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.scheduleObservable = void 0;
    var Observable_js_1 = require_Observable();
    var observeOn_js_1 = require_observeOn();
    var subscribeOn_js_1 = require_subscribeOn();
    function scheduleObservable(input, scheduler) {
      return (0, Observable_js_1.from)(input).pipe((0, subscribeOn_js_1.subscribeOn)(scheduler), (0, observeOn_js_1.observeOn)(scheduler));
    }
    exports2.scheduleObservable = scheduleObservable;
  }
});

