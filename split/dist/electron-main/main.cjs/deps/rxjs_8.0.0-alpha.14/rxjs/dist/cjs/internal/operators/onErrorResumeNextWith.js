// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/onErrorResumeNextWith.js
var require_onErrorResumeNextWith = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/onErrorResumeNextWith.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.onErrorResumeNextWith = void 0;
    var argsOrArgArray_js_1 = require_argsOrArgArray();
    var onErrorResumeNext_js_1 = require_onErrorResumeNext();
    function onErrorResumeNextWith(...sources) {
      const nextSources = (0, argsOrArgArray_js_1.argsOrArgArray)(sources);
      return (source) => (0, onErrorResumeNext_js_1.onErrorResumeNext)(source, ...nextSources);
    }
    exports2.onErrorResumeNextWith = onErrorResumeNextWith;
  }
});

