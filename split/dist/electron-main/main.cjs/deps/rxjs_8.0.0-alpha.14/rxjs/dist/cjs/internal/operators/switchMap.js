// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/switchMap.js
var require_switchMap = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/switchMap.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.switchMap = void 0;
    var Observable_js_1 = require_Observable();
    function switchMap(project2) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let innerSubscriber = null;
        let index = 0;
        let isComplete = false;
        const checkComplete = () => isComplete && !innerSubscriber && destination.complete();
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            innerSubscriber?.unsubscribe();
            const outerIndex = index++;
            (0, Observable_js_1.from)(project2(value, outerIndex)).subscribe(innerSubscriber = (0, Observable_js_1.operate)({
              destination,
              complete: () => {
                innerSubscriber = null;
                checkComplete();
              }
            }));
          },
          complete: () => {
            isComplete = true;
            checkComplete();
          }
        }));
      });
    }
    exports2.switchMap = switchMap;
  }
});

