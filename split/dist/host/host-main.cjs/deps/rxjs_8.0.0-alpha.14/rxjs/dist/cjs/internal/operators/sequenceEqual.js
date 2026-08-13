// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sequenceEqual.js
var require_sequenceEqual = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/sequenceEqual.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.sequenceEqual = void 0;
    var Observable_js_1 = require_Observable();
    function sequenceEqual(compareTo, comparator = (a, b2) => a === b2) {
      return (source) => new Observable_js_1.Observable((destination) => {
        const aState = createState();
        const bState = createState();
        const emit = (isEqual2) => {
          destination.next(isEqual2);
          destination.complete();
        };
        const createSubscriber = (selfState, otherState) => {
          const sequenceEqualSubscriber = (0, Observable_js_1.operate)({
            destination,
            next: (a) => {
              const { buffer, complete } = otherState;
              if (buffer.length === 0) {
                complete ? emit(false) : selfState.buffer.push(a);
              } else {
                !comparator(a, buffer.shift()) && emit(false);
              }
            },
            complete: () => {
              selfState.complete = true;
              const { complete, buffer } = otherState;
              complete && emit(buffer.length === 0);
              sequenceEqualSubscriber?.unsubscribe();
            }
          });
          return sequenceEqualSubscriber;
        };
        source.subscribe(createSubscriber(aState, bState));
        (0, Observable_js_1.from)(compareTo).subscribe(createSubscriber(bState, aState));
      });
    }
    exports2.sequenceEqual = sequenceEqual;
    function createState() {
      return {
        buffer: [],
        complete: false
      };
    }
  }
});

