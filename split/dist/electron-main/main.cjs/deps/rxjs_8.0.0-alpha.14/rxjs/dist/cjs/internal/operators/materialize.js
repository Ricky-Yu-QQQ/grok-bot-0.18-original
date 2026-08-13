// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/materialize.js
var require_materialize = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/materialize.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.materialize = void 0;
    var Observable_js_1 = require_Observable();
    function materialize2() {
      return (source) => new Observable_js_1.Observable((destination) => {
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            destination.next((0, Observable_js_1.nextNotification)(value));
          },
          error: (error6) => {
            destination.next((0, Observable_js_1.errorNotification)(error6));
            destination.complete();
          },
          complete: () => {
            destination.next(Observable_js_1.COMPLETE_NOTIFICATION);
            destination.complete();
          }
        }));
      });
    }
    exports2.materialize = materialize2;
  }
});

