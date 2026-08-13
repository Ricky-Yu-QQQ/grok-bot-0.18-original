// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/find.js
var require_find = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/find.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.createFind = exports2.find = void 0;
    var Observable_js_1 = require_Observable();
    function find(predicate) {
      return (source) => new Observable_js_1.Observable((subscriber) => createFind(predicate, "value", source, subscriber));
    }
    exports2.find = find;
    function createFind(predicate, emit, source, destination) {
      const findIndex = emit === "index";
      let index = 0;
      source.subscribe((0, Observable_js_1.operate)({
        destination,
        next: (value) => {
          const i = index++;
          if (predicate(value, i, source)) {
            destination.next(findIndex ? i : value);
            destination.complete();
          }
        },
        complete: () => {
          destination.next(findIndex ? -1 : void 0);
          destination.complete();
        }
      }));
    }
    exports2.createFind = createFind;
  }
});

