// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/firstValueFrom.js
var require_firstValueFrom = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/firstValueFrom.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.firstValueFrom = void 0;
    var Observable_js_1 = require_Observable();
    var EmptyError_js_1 = require_EmptyError();
    function firstValueFrom2(source, config3) {
      const hasConfig = typeof config3 === "object";
      return new Promise((resolve14, reject3) => {
        const subscriber = new Observable_js_1.Subscriber({
          next: (value) => {
            resolve14(value);
            subscriber.unsubscribe();
          },
          error: reject3,
          complete: () => {
            if (hasConfig) {
              resolve14(config3.defaultValue);
            } else {
              reject3(new EmptyError_js_1.EmptyError());
            }
          }
        });
        source.subscribe(subscriber);
      });
    }
    exports2.firstValueFrom = firstValueFrom2;
  }
});

