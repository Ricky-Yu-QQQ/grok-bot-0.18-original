// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferCount.js
var require_bufferCount = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferCount.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.bufferCount = void 0;
    var Observable_js_1 = require_Observable();
    var arrRemove_js_1 = require_arrRemove();
    function bufferCount(bufferSize, startBufferEvery = null) {
      startBufferEvery = startBufferEvery ?? bufferSize;
      return (source) => new Observable_js_1.Observable((destination) => {
        let buffers = [];
        let count = 0;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            let toEmit = null;
            if (count++ % startBufferEvery === 0) {
              buffers.push([]);
            }
            for (const buffer of buffers) {
              buffer.push(value);
              if (bufferSize <= buffer.length) {
                toEmit = toEmit ?? [];
                toEmit.push(buffer);
              }
            }
            if (toEmit) {
              for (const buffer of toEmit) {
                (0, arrRemove_js_1.arrRemove)(buffers, buffer);
                destination.next(buffer);
              }
            }
          },
          complete: () => {
            for (const buffer of buffers) {
              destination.next(buffer);
            }
            destination.complete();
          },
          finalize: () => {
            buffers = null;
          }
        }));
      });
    }
    exports2.bufferCount = bufferCount;
  }
});

