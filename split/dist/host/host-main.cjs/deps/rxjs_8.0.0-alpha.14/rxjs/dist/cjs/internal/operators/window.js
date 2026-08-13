// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/window.js
var require_window = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/window.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.window = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    var noop_js_1 = require_noop();
    function window2(windowBoundaries) {
      return (source) => new Observable_js_1.Observable((destination) => {
        let windowSubject = new Subject_js_1.Subject();
        destination.next(windowSubject.asObservable());
        const errorHandler = (err) => {
          windowSubject.error(err);
          destination.error(err);
        };
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => windowSubject?.next(value),
          complete: () => {
            windowSubject.complete();
            destination.complete();
          },
          error: errorHandler
        }));
        (0, Observable_js_1.from)(windowBoundaries).subscribe((0, Observable_js_1.operate)({
          destination,
          next: () => {
            windowSubject.complete();
            destination.next(windowSubject = new Subject_js_1.Subject());
          },
          complete: noop_js_1.noop,
          error: errorHandler
        }));
        return () => {
          windowSubject?.unsubscribe();
          windowSubject = null;
        };
      });
    }
    exports2.window = window2;
  }
});

