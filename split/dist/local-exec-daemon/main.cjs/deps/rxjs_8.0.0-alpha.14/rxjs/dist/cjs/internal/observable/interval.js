// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/interval.js
var require_interval = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/interval.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.interval = void 0;
    var async_js_1 = require_async();
    var timer_js_1 = require_timer();
    function interval(period = 0, scheduler = async_js_1.asyncScheduler) {
      if (period < 0) {
        period = 0;
      }
      return (0, timer_js_1.timer)(period, period, scheduler);
    }
    exports2.interval = interval;
  }
});

