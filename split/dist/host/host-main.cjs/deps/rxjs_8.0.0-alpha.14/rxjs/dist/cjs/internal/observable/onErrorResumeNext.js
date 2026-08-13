// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/onErrorResumeNext.js
var require_onErrorResumeNext = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/onErrorResumeNext.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.onErrorResumeNext = void 0;
    var Observable_js_1 = require_Observable();
    var argsOrArgArray_js_1 = require_argsOrArgArray();
    var noop_js_1 = require_noop();
    function onErrorResumeNext(...sources) {
      const nextSources = (0, argsOrArgArray_js_1.argsOrArgArray)(sources);
      return new Observable_js_1.Observable((destination) => {
        let sourceIndex = 0;
        const subscribeNext = () => {
          if (sourceIndex < nextSources.length) {
            let nextSource;
            try {
              nextSource = (0, Observable_js_1.from)(nextSources[sourceIndex++]);
            } catch (err) {
              subscribeNext();
              return;
            }
            const innerSubscriber = (0, Observable_js_1.operate)({ destination, error: noop_js_1.noop, complete: noop_js_1.noop });
            nextSource.subscribe(innerSubscriber);
            innerSubscriber.add(subscribeNext);
          } else {
            destination.complete();
          }
        };
        subscribeNext();
      });
    }
    exports2.onErrorResumeNext = onErrorResumeNext;
  }
});

