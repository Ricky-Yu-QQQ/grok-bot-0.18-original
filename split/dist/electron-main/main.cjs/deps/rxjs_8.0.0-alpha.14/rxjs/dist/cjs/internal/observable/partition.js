// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/partition.js
var require_partition = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/partition.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.partition = void 0;
    var not_js_1 = require_not();
    var filter_js_1 = require_filter();
    var Observable_js_1 = require_Observable();
    function partition(source, predicate, thisArg) {
      return [(0, filter_js_1.filter)(predicate, thisArg)((0, Observable_js_1.from)(source)), (0, filter_js_1.filter)((0, not_js_1.not)(predicate, thisArg))((0, Observable_js_1.from)(source))];
    }
    exports2.partition = partition;
  }
});

