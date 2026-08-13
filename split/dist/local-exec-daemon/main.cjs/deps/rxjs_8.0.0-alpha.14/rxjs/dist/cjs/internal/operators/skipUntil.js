// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipUntil.js
var require_skipUntil = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/skipUntil.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.skipUntil = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function skipUntil(notifier) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let taking = false;
        const skipSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: () => {
            skipSubscriber?.unsubscribe();
            taking = true;
          },
          complete: noop_js_1.noop
        });
        (0, Observable_js_1.from)(notifier).subscribe(skipSubscriber);
        source.subscribe((0, Observable_js_1.operate)({ destination, next: (value) => taking && destination.next(value) }));
      });
    }
    exports2.skipUntil = skipUntil;
  }
});

