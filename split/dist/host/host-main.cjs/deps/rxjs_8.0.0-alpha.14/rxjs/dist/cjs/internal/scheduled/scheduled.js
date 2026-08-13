// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduled.js
var require_scheduled = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduled/scheduled.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.scheduled = void 0;
    var scheduleObservable_js_1 = require_scheduleObservable();
    var schedulePromise_js_1 = require_schedulePromise();
    var scheduleArray_js_1 = require_scheduleArray();
    var scheduleIterable_js_1 = require_scheduleIterable();
    var scheduleAsyncIterable_js_1 = require_scheduleAsyncIterable();
    var Observable_js_1 = require_Observable();
    var scheduleReadableStreamLike_js_1 = require_scheduleReadableStreamLike();
    function scheduled(input, scheduler) {
      const type2 = (0, Observable_js_1.getObservableInputType)(input);
      switch (type2) {
        case Observable_js_1.ObservableInputType.Own:
        case Observable_js_1.ObservableInputType.InteropObservable:
          return (0, scheduleObservable_js_1.scheduleObservable)(input, scheduler);
        case Observable_js_1.ObservableInputType.Promise:
          return (0, schedulePromise_js_1.schedulePromise)(input, scheduler);
        case Observable_js_1.ObservableInputType.ArrayLike:
          return (0, scheduleArray_js_1.scheduleArray)(input, scheduler);
        case Observable_js_1.ObservableInputType.Iterable:
          return (0, scheduleIterable_js_1.scheduleIterable)(input, scheduler);
        case Observable_js_1.ObservableInputType.AsyncIterable:
          return (0, scheduleAsyncIterable_js_1.scheduleAsyncIterable)(input, scheduler);
        case Observable_js_1.ObservableInputType.ReadableStreamLike:
          return (0, scheduleReadableStreamLike_js_1.scheduleReadableStreamLike)(input, scheduler);
      }
    }
    exports2.scheduled = scheduled;
  }
});

