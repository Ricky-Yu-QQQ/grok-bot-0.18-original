// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/concatWith.js
var require_concatWith = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/concatWith.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.concatWith = void 0;
    var Observable_js_1 = require_Observable();
    var concatAll_js_1 = require_concatAll();
    function concatWith(...otherSources) {
      return (source) => new Observable_js_1.Observable((subscriber) => {
        (0, concatAll_js_1.concatAll)()((0, Observable_js_1.from)([source, ...otherSources])).subscribe(subscriber);
      });
    }
    exports2.concatWith = concatWith;
  }
});

