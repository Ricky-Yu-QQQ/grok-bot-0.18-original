// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/scanInternals.js
var require_scanInternals = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/scanInternals.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.scanInternals = void 0;
    var Observable_js_1 = require_Observable();
    function scanInternals(accumulator, seed, hasSeed, emitOnNext, emitBeforeComplete, source, destination) {
      let hasState = hasSeed;
      let state = seed;
      let index = 0;
      source.subscribe((0, Observable_js_1.operate)({
        destination,
        next: (value) => {
          const i = index++;
          state = hasState ? accumulator(state, value, i) : (hasState = true, value);
          emitOnNext && destination.next(state);
        },
        complete: emitBeforeComplete ? () => {
          hasState && destination.next(state);
          destination.complete();
        } : void 0
      }));
    }
    exports2.scanInternals = scanInternals;
  }
});

