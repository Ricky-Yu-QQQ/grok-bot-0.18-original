// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/merge.js
var require_merge = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/merge.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.merge = void 0;
    var Observable_js_1 = require_Observable();
    var mergeAll_js_1 = require_mergeAll();
    var empty_js_1 = require_empty();
    var args_js_1 = require_args();
    var scheduled_js_1 = require_scheduled();
    function merge6(...args) {
      const scheduler = (0, args_js_1.popScheduler)(args);
      const concurrent = (0, args_js_1.popNumber)(args, Infinity);
      const sources = args;
      return !sources.length ? empty_js_1.EMPTY : sources.length === 1 ? (0, Observable_js_1.from)(sources[0]) : (0, mergeAll_js_1.mergeAll)(concurrent)(scheduler ? (0, scheduled_js_1.scheduled)(sources, scheduler) : (0, Observable_js_1.from)(sources));
    }
    exports2.merge = merge6;
  }
});

