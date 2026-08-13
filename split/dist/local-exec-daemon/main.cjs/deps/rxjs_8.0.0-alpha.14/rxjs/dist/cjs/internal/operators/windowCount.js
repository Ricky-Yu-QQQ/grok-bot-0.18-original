// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowCount.js
var require_windowCount = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/operators/windowCount.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.windowCount = void 0;
    var Observable_js_1 = require_Observable();
    var Subject_js_1 = require_Subject();
    function windowCount(windowSize, startWindowEvery = 0) {
      const startEvery = startWindowEvery > 0 ? startWindowEvery : windowSize;
      return (source) => new Observable_js_1.Observable((destination) => {
        let windows = [new Subject_js_1.Subject()];
        let starts = [];
        let count = 0;
        destination.next(windows[0].asObservable());
        source.subscribe((0, Observable_js_1.operate)({
          destination,
          next: (value) => {
            for (const window2 of windows) {
              window2.next(value);
            }
            const c = count - windowSize + 1;
            if (c >= 0 && c % startEvery === 0) {
              windows.shift().complete();
            }
            if (++count % startEvery === 0) {
              const window2 = new Subject_js_1.Subject();
              windows.push(window2);
              destination.next(window2.asObservable());
            }
          },
          error: (err) => {
            while (windows.length > 0) {
              windows.shift().error(err);
            }
            destination.error(err);
          },
          complete: () => {
            while (windows.length > 0) {
              windows.shift().complete();
            }
            destination.complete();
          },
          finalize: () => {
            starts = null;
            windows = null;
          }
        }));
      });
    }
    exports2.windowCount = windowCount;
  }
});

