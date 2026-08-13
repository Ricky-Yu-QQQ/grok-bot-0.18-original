// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferTime.js
var require_bufferTime = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/bufferTime.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.bufferTime = void 0;
    var Observable_js_1 = require_Observable();
    var arrRemove_js_1 = require_arrRemove();
    var async_js_1 = require_async();
    var args_js_1 = require_args();
    var executeSchedule_js_1 = require_executeSchedule();
    function bufferTime(bufferTimeSpan, ...otherArgs) {
      const scheduler = (0, args_js_1.popScheduler)(otherArgs) ?? async_js_1.asyncScheduler;
      const bufferCreationInterval = otherArgs[0] ?? null;
      const maxBufferSize = otherArgs[1] || Infinity;
      return (source) => new Observable_js_1.Observable((destination) => {
        let bufferRecords = [];
        let restartOnEmit = false;
        const emit = (record3) => {
          const { buffer, subs } = record3;
          subs.unsubscribe();
          (0, arrRemove_js_1.arrRemove)(bufferRecords, record3);
          destination.next(buffer);
          restartOnEmit && startBuffer();
        };
        const startBuffer = () => {
          if (bufferRecords) {
            const subs = new Observable_js_1.Subscription();
            destination.add(subs);
            const buffer = [];
            const record3 = {
              buffer,
              subs
            };
            bufferRecords.push(record3);
            (0, executeSchedule_js_1.executeSchedule)(subs, scheduler, () => emit(record3), bufferTimeSpan);
          }
        };
        if (bufferCreationInterval !== null && bufferCreationInterval >= 0) {
          (0, executeSchedule_js_1.executeSchedule)(destination, scheduler, startBuffer, bufferCreationInterval, true);
        } else {
          restartOnEmit = true;
        }
        startBuffer();
        const bufferTimeSubscriber = (0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            const recordsCopy = bufferRecords.slice();
            for (const record3 of recordsCopy) {
              const { buffer } = record3;
              buffer.push(value);
              maxBufferSize <= buffer.length && emit(record3);
            }
          },
          complete: () => {
            while (bufferRecords?.length) {
              destination.next(bufferRecords.shift().buffer);
            }
            bufferTimeSubscriber?.unsubscribe();
            destination.complete();
            destination.unsubscribe();
          },
          finalize: () => bufferRecords = null
        });
        source.subscribe(bufferTimeSubscriber);
      });
    }
    exports2.bufferTime = bufferTime;
  }
});

