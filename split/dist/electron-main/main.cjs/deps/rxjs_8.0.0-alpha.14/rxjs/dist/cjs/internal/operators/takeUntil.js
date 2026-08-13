// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeUntil.js
var require_takeUntil = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeUntil.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.takeUntil = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function takeUntil(notifier) {
      return (source) => new Observable_js_1.Observable((destination) => {
        (0, Observable_js_1.from)(notifier).subscribe((0, Observable_js_1.operate)({ destination, next: () => destination.complete(), complete: noop_js_1.noop }));
        !destination.closed && source.subscribe(destination);
      });
    }
    exports2.takeUntil = takeUntil;
  }
});

