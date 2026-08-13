// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/concat.js
var require_concat = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/concat.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.concat = void 0;
    var Observable_js_1 = require_Observable();
    var concatAll_js_1 = require_concatAll();
    var args_js_1 = require_args();
    var scheduled_js_1 = require_scheduled();
    function concat(...args) {
      const scheduler = (0, args_js_1.popScheduler)(args);
      return (0, concatAll_js_1.concatAll)()(scheduler ? (0, scheduled_js_1.scheduled)(args, scheduler) : (0, Observable_js_1.from)(args));
    }
    exports2.concat = concat;
  }
});

