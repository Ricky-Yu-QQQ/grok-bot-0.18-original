// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferWhen.js
var require_bufferWhen = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferWhen.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.bufferWhen = void 0;
    var Observable_js_1 = require_Observable();
    var noop_js_1 = require_noop();
    function bufferWhen(closingSelector) {
      return (source) => new Observable_js_1.Observable((subscriber) => {
        let buffer = null;
        let closingSubscriber = null;
        const openBuffer = () => {
          closingSubscriber?.unsubscribe();
          const b2 = buffer;
          buffer = [];
          b2 && subscriber.next(b2);
          (0, Observable_js_1.from)(closingSelector()).subscribe(closingSubscriber = (0, Observable_js_1.operate)({
            destination: subscriber,
            next: openBuffer,
            complete: noop_js_1.noop
          }));
        };
        openBuffer();
        source.subscribe((0, Observable_js_1.operate)({
          destination: subscriber,
          next: (value) => buffer?.push(value),
          complete: () => {
            buffer && subscriber.next(buffer);
            subscriber.complete();
          },
          finalize: () => buffer = closingSubscriber = null
        }));
      });
    }
    exports2.bufferWhen = bufferWhen;
  }
});

