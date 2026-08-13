// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/lastValueFrom.js
var require_lastValueFrom = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/lastValueFrom.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.lastValueFrom = void 0;
    var EmptyError_js_1 = require_EmptyError();
    function lastValueFrom2(source, config3) {
      const hasConfig = typeof config3 === "object";
      return new Promise((resolve30, reject2) => {
        let _hasValue = false;
        let _value;
        source.subscribe({
          next: (value) => {
            _value = value;
            _hasValue = true;
          },
          error: reject2,
          complete: () => {
            if (_hasValue) {
              resolve30(_value);
            } else if (hasConfig) {
              resolve30(config3.defaultValue);
            } else {
              reject2(new EmptyError_js_1.EmptyError());
            }
          }
        });
      });
    }
    exports2.lastValueFrom = lastValueFrom2;
  }
});

