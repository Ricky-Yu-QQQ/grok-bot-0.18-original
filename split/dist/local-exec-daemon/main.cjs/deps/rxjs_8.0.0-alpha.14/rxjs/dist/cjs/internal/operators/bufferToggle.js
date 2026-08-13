// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferToggle.js
var require_bufferToggle = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferToggle.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.bufferToggle = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    var arrRemove_js_1 = require_arrRemove();
    function bufferToggle(openings, closingSelector) {
      return (source) => new Observable_js_1.Observable((destination) => {
        const buffers = [];
        (0, Observable_js_1.from)(openings).subscribe((0, Observable_js_1.operate)({
          destination,
          next: (openValue) => {
            const buffer = [];
            buffers.push(buffer);
            const closingSubscription = new Observable_js_1.Subscription();
            const emitBuffer = () => {
              (0, arrRemove_js_1.arrRemove)(buffers, buffer);
              destination.next(buffer);
              closingSubscription.unsubscribe();
            };
            closingSubscription.add((0, Observable_js_1.from)(closingSelector(openValue)).subscribe((0, Observable_js_1.operate)({ destination, next: emitBuffer, complete: noop_js_1.noop })));
          },
          complete: noop_js_1.noop
        }));
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            for (const buffer of buffers) {
              buffer.push(value);
            }
          },
          complete: () => {
            while (buffers.length > 0) {
              destination.next(buffers.shift());
            }
            destination.complete();
          }
        }));
      });
    }
    exports2.bufferToggle = bufferToggle;
  }
});

