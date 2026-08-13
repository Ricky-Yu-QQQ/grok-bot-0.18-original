// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinct.js
var require_distinct = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/distinct.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.distinct = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function distinct(keySelector, flushes) {
      return (source) => new Observable_js_1.Observable((destination) => {
        const distinctKeys = /* @__PURE__ */ new Set();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            const key = keySelector ? keySelector(value) : value;
            if (!distinctKeys.has(key)) {
              distinctKeys.add(key);
              destination.next(value);
            }
          }
        }));
        flushes && (0, Observable_js_1.from)(flushes).subscribe((0, Observable_js_1.operate)({ destination, next: () => distinctKeys.clear(), complete: noop_js_1.noop }));
      });
    }
    exports2.distinct = distinct;
  }
});

