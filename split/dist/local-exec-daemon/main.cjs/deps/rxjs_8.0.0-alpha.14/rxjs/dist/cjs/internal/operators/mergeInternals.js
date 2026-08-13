// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeInternals.js
var require_mergeInternals = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/mergeInternals.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.mergeInternals = void 0;
    var Observable_js_1 = require_Observable();
    var executeSchedule_js_1 = require_executeSchedule();
    function mergeInternals(source, destination, project2, concurrent, onBeforeNext, expand3, innerSubScheduler, additionalFinalizer) {
      const buffer = [];
      let active = 0;
      let index = 0;
      let isComplete = false;
      const checkComplete = () => {
        if (isComplete && !buffer.length && !active) {
          destination.complete();
        }
      };
      const outerNext = (value) => active < concurrent ? doInnerSub(value) : buffer.push(value);
      const doInnerSub = (value) => {
        expand3 && destination.next(value);
        active++;
        let innerComplete = false;
        (0, Observable_js_1.from)(project2(value, index++)).subscribe((0, Observable_js_1.operate)({
          destination,
          next: (innerValue) => {
            onBeforeNext?.(innerValue);
            if (expand3) {
              outerNext(innerValue);
            } else {
              destination.next(innerValue);
            }
          },
          complete: () => {
            innerComplete = true;
          },
          finalize: () => {
            if (innerComplete) {
              try {
                active--;
                while (buffer.length && active < concurrent) {
                  const bufferedValue = buffer.shift();
                  if (innerSubScheduler) {
                    (0, executeSchedule_js_1.executeSchedule)(destination, innerSubScheduler, () => doInnerSub(bufferedValue));
                  } else {
                    doInnerSub(bufferedValue);
                  }
                }
                checkComplete();
              } catch (err) {
                destination.error(err);
              }
            }
          }
        }));
      };
      source.subscribe((0, Observable_js_1.operate)({
        destination,
        next: outerNext,
        complete: () => {
          isComplete = true;
          checkComplete();
        }
      }));
      return () => {
        additionalFinalizer?.();
      };
    }
    exports2.mergeInternals = mergeInternals;
  }
});

