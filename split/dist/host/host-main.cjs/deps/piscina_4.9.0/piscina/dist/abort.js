// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/piscina@4.9.0/node_modules/piscina/dist/abort.js
var require_abort = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/piscina@4.9.0/node_modules/piscina/dist/abort.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AbortError = void 0;
    exports2.onabort = onabort;
    var AbortError = class extends Error {
      constructor(reason) {
        super("The task has been aborted", { cause: reason });
      }
      get name() {
        return "AbortError";
      }
    };
    exports2.AbortError = AbortError;
    function onabort(abortSignal, listener) {
      if ("addEventListener" in abortSignal) {
        abortSignal.addEventListener("abort", listener, { once: true });
      } else {
        abortSignal.once("abort", listener);
      }
    }
  }
});

