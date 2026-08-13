// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsyncAction.js
var require_AsyncAction = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/scheduler/AsyncAction.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AsyncAction = void 0;
    var Action_js_1 = require_Action();
    var intervalProvider_js_1 = require_intervalProvider();
    var arrRemove_js_1 = require_arrRemove();
    var AsyncAction = class extends Action_js_1.Action {
      scheduler;
      work;
      id;
      state;
      delay;
      pending = false;
      constructor(scheduler, work) {
        super(scheduler, work);
        this.scheduler = scheduler;
        this.work = work;
      }
      schedule(state, delay2 = 0) {
        if (this.closed) {
          return this;
        }
        this.state = state;
        const id = this.id;
        const scheduler = this.scheduler;
        if (id != null) {
          this.id = this.recycleAsyncId(scheduler, id, delay2);
        }
        this.pending = true;
        this.delay = delay2;
        this.id = this.id ?? this.requestAsyncId(scheduler, this.id, delay2);
        return this;
      }
      requestAsyncId(scheduler, _id, delay2 = 0) {
        return intervalProvider_js_1.intervalProvider.setInterval(scheduler.flush.bind(scheduler, this), delay2);
      }
      recycleAsyncId(_scheduler, id, delay2 = 0) {
        if (delay2 != null && this.delay === delay2 && this.pending === false) {
          return id;
        }
        if (id != null) {
          intervalProvider_js_1.intervalProvider.clearInterval(id);
        }
        return void 0;
      }
      execute(state, delay2) {
        if (this.closed) {
          return new Error("executing a cancelled action");
        }
        this.pending = false;
        const error4 = this._execute(state, delay2);
        if (error4) {
          return error4;
        } else if (this.pending === false && this.id != null) {
          this.id = this.recycleAsyncId(this.scheduler, this.id, null);
        }
      }
      _execute(state, _delay) {
        let errored = false;
        let errorValue;
        try {
          this.work(state);
        } catch (e) {
          errored = true;
          errorValue = e ? e : new Error("Scheduled action threw falsy error");
        }
        if (errored) {
          this.unsubscribe();
          return errorValue;
        }
      }
      unsubscribe() {
        if (!this.closed) {
          const { id, scheduler } = this;
          const { actions } = scheduler;
          this.work = this.state = this.scheduler = null;
          this.pending = false;
          (0, arrRemove_js_1.arrRemove)(actions, this);
          if (id != null) {
            this.id = this.recycleAsyncId(scheduler, id, null);
          }
          this.delay = null;
          super.unsubscribe();
        }
      }
    };
    exports2.AsyncAction = AsyncAction;
  }
});

