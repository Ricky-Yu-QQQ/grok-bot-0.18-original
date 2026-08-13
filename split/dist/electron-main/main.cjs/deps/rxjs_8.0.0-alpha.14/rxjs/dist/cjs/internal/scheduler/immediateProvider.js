// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/immediateProvider.js
var require_immediateProvider = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/immediateProvider.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.immediateProvider = void 0;
    var Immediate_js_1 = require_Immediate();
    var { setImmediate: setImmediate2, clearImmediate: clearImmediate2 } = Immediate_js_1.Immediate;
    exports2.immediateProvider = {
      setImmediate(...args) {
        const { delegate } = exports2.immediateProvider;
        return (delegate?.setImmediate || setImmediate2)(...args);
      },
      clearImmediate(handle) {
        const { delegate } = exports2.immediateProvider;
        return (delegate?.clearImmediate || clearImmediate2)(handle);
      },
      delegate: void 0
    };
  }
});

