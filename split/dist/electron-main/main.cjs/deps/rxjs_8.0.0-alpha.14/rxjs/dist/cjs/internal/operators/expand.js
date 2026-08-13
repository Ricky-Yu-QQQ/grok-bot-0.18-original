// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/expand.js
var require_expand = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/expand.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.expand = void 0;
    var Observable_js_1 = require_Observable();
    var mergeInternals_js_1 = require_mergeInternals();
    function expand2(project2, concurrent = Infinity, scheduler) {
      concurrent = (concurrent || 0) < 1 ? Infinity : concurrent;
      return (source) => new Observable_js_1.Observable((subscriber) => (0, mergeInternals_js_1.mergeInternals)(source, subscriber, project2, concurrent, void 0, true, scheduler));
    }
    exports2.expand = expand2;
  }
});

