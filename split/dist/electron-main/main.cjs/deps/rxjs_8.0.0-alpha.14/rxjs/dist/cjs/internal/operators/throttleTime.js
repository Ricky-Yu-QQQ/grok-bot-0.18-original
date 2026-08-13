// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/throttleTime.js
var require_throttleTime = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/throttleTime.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.throttleTime = void 0;
    var async_js_1 = require_async();
    var throttle_js_1 = require_throttle();
    var timer_js_1 = require_timer();
    function throttleTime(duration5, scheduler = async_js_1.asyncScheduler, config3) {
      const duration$ = (0, timer_js_1.timer)(duration5, scheduler);
      return (0, throttle_js_1.throttle)(() => duration$, config3);
    }
    exports2.throttleTime = throttleTime;
  }
});

