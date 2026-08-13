// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/animationFrameProvider.js
var require_animationFrameProvider = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/animationFrameProvider.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.animationFrameProvider = void 0;
    var Observable_js_1 = require_Observable();
    exports2.animationFrameProvider = {
      schedule(callback) {
        let request3 = requestAnimationFrame;
        let cancel = cancelAnimationFrame;
        const { delegate } = exports2.animationFrameProvider;
        if (delegate) {
          request3 = delegate.requestAnimationFrame;
          cancel = delegate.cancelAnimationFrame;
        }
        const handle = request3((timestamp2) => {
          cancel = void 0;
          callback(timestamp2);
        });
        return new Observable_js_1.Subscription(() => cancel?.(handle));
      },
      requestAnimationFrame(...args) {
        const { delegate } = exports2.animationFrameProvider;
        return (delegate?.requestAnimationFrame || requestAnimationFrame)(...args);
      },
      cancelAnimationFrame(...args) {
        const { delegate } = exports2.animationFrameProvider;
        return (delegate?.cancelAnimationFrame || cancelAnimationFrame)(...args);
      },
      delegate: void 0
    };
  }
});

