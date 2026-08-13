// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/exhaustMap.js
var require_exhaustMap = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/exhaustMap.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.exhaustMap = void 0;
    var Observable_js_1 = require_Observable();
    function exhaustMap(project2) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let index = 0;
        let innerSub = null;
        let isComplete = false;
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (outerValue) => {
            if (!innerSub) {
              innerSub = (0, Observable_js_1.operate)({
                destination,
                complete: () => {
                  innerSub = null;
                  isComplete && destination.complete();
                }
              });
              (0, Observable_js_1.from)(project2(outerValue, index++)).subscribe(innerSub);
            }
          },
          complete: () => {
            isComplete = true;
            !innerSub && destination.complete();
          }
        }));
      });
    }
    exports2.exhaustMap = exhaustMap;
  }
});

