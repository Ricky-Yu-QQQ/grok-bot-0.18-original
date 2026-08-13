// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/buffer.js
var require_buffer = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/buffer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.buffer = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function buffer(closingNotifier) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let currentBuffer = [];
        (0, Observable_js_1.from)(closingNotifier).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            const b2 = currentBuffer;
            currentBuffer = [];
            destination.next(b2);
          },
          complete: noop_js_1.noop
        }));
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => currentBuffer.push(value),
          complete: () => {
            destination.next(currentBuffer);
            destination.complete();
          }
        }));
        return () => {
          currentBuffer = null;
        };
      });
    }
    exports2.buffer = buffer;
  }
});

