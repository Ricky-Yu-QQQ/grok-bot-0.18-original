// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/QueueAction.js
var require_QueueAction = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/QueueAction.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.QueueAction = void 0;
    var AsyncAction_js_1 = require_AsyncAction();
    var QueueAction = class extends AsyncAction_js_1.AsyncAction {
      scheduler;
      work;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      schedule(state, delay2 = 0) {
        if (delay2 > 0) {
          return super.schedule(state, delay2);
        }
        this.delay = delay2;
        this.state = state;
        this.scheduler.flush(this);
        return this;
      }
      execute(state, delay2) {
        return delay2 > 0 || this.closed ? super.execute(state, delay2) : this._execute(state, delay2);
      }
      requestAsyncId(scheduler, id, delay2 = 0) {
        if (delay2 != null && delay2 > 0 || delay2 == null && this.delay > 0) {
          return super.requestAsyncId(scheduler, id, delay2);
        }
        scheduler.flush(this);
        return 0;
      }
    };
    exports2.QueueAction = QueueAction;
  }
});

