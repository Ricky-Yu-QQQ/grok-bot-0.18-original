// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeLast.js
var require_takeLast = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/takeLast.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.takeLast = void 0;
    var empty_js_1 = require_empty();
    var Observable_js_1 = require_Observable();
    function takeLast(count) {
      return count <= 0 ? () => empty_js_1.EMPTY : (source) => new Observable_js_1.Observable((destination) => {
        let ring = new Array(count);
        let counter = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            ring[counter++ % count] = value;
          },
          complete: () => {
            const start = count <= counter ? counter : 0;
            const total = Math.min(count, counter);
            for (let n = 0; n < total; n++) {
              destination.next(ring[(start + n) % count]);
            }
            destination.complete();
          },
          finalize: () => {
            ring = null;
          }
        }));
      });
    }
    exports2.takeLast = takeLast;
  }
});

