// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsapAction.js
var require_AsapAction = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsapAction.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AsapAction = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var immediateProvider_js_1 = require_immediateProvider();
    var AsapAction = class extends AsyncAction_js_1.AsyncAction {
      scheduler;
      work;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      requestAsyncId(scheduler, id, delay4 = 0) {
        if (delay4 !== null && delay4 > 0) {
          return super.requestAsyncId(scheduler, id, delay4);
        }
        scheduler.actions.push(this);
        return scheduler._scheduled || (scheduler._scheduled = immediateProvider_js_1.immediateProvider.setImmediate(scheduler.flush.bind(scheduler, void 0)));
      }
      recycleAsyncId(scheduler, id, delay4 = 0) {
        if (delay4 != null ? delay4 > 0 : this.delay > 0) {
          return super.recycleAsyncId(scheduler, id, delay4);
        }
        const { actions } = scheduler;
        if (id != null && actions[actions.length - 1]?.id !== id) {
          immediateProvider_js_1.immediateProvider.clearImmediate(id);
          if (scheduler._scheduled === id) {
            scheduler._scheduled = void 0;
          }
        }
        return void 0;
      }
    };
    exports2.AsapAction = AsapAction;
  }
});

