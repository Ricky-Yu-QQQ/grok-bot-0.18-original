// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/intervalProvider.js
var require_intervalProvider = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/intervalProvider.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.intervalProvider = void 0;
    exports2.intervalProvider = {
      setInterval(handler, timeout2, ...args) {
        const { delegate } = exports2.intervalProvider;
        if (delegate?.setInterval) {
          return delegate.setInterval(handler, timeout2, ...args);
        }
        return setInterval(handler, timeout2, ...args);
      },
      clearInterval(handle) {
        const { delegate } = exports2.intervalProvider;
        return (delegate?.clearInterval || clearInterval)(handle);
      },
      delegate: void 0
    };
  }
});

