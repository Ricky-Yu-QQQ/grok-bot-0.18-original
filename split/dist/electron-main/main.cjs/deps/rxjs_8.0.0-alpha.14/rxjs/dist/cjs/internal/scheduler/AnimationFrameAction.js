// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AnimationFrameAction.js
var require_AnimationFrameAction = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AnimationFrameAction.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AnimationFrameAction = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var animationFrameProvider_js_1 = require_animationFrameProvider();
    var AnimationFrameAction = class extends AsyncAction_js_1.AsyncAction {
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
        return scheduler._scheduled || (scheduler._scheduled = animationFrameProvider_js_1.animationFrameProvider.requestAnimationFrame(() => scheduler.flush(void 0)));
      }
      recycleAsyncId(scheduler, id, delay4 = 0) {
        if (delay4 != null ? delay4 > 0 : this.delay > 0) {
          return super.recycleAsyncId(scheduler, id, delay4);
        }
        const { actions } = scheduler;
        if (id != null && actions[actions.length - 1]?.id !== id) {
          animationFrameProvider_js_1.animationFrameProvider.cancelAnimationFrame(id);
          scheduler._scheduled = void 0;
        }
        return void 0;
      }
    };
    exports2.AnimationFrameAction = AnimationFrameAction;
  }
});

