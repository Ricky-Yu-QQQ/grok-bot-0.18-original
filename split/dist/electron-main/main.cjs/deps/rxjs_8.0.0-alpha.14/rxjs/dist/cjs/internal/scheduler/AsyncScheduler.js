// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsyncScheduler.js
var require_AsyncScheduler = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsyncScheduler.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AsyncScheduler = void 0;
    var Scheduler_js_1 = require_Scheduler();
    var AsyncScheduler = class extends Scheduler_js_1.Scheduler {
      actions = [];
      _active = false;
      _scheduled;
      constructor(SchedulerAction, now = Scheduler_js_1.Scheduler.now) {
        super(SchedulerAction, now);
      }
      flush(action) {
        const { actions } = this;
        if (this._active) {
          actions.push(action);
          return;
        }
        let error6;
        this._active = true;
        do {
          if (error6 = action.execute(action.state, action.delay)) {
            break;
          }
        } while (action = actions.shift());
        this._active = false;
        if (error6) {
          while (action = actions.shift()) {
            action.unsubscribe();
          }
          throw error6;
        }
      }
    };
    exports2.AsyncScheduler = AsyncScheduler;
  }
});

