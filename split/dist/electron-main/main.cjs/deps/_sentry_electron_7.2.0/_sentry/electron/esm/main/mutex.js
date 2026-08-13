// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/mutex.js
var Mutex;
var init_mutex = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/mutex.js"() {
    Mutex = class {
      constructor() {
        this._entries = [];
        this._waiters = [];
        this._value = 1;
      }
      /** Run a task when all pending tasks are complete */
      async runExclusive(task) {
        const release3 = await this._acquire();
        try {
          return await task();
        } finally {
          release3();
        }
      }
      /** Gets a promise that resolves when all pending tasks are complete */
      _acquire() {
        return new Promise((resolve14, reject3) => {
          this._entries.push({ resolve: resolve14, reject: reject3 });
          this._dispatch();
        });
      }
      /** Releases after a task is complete */
      _release() {
        this._value += 1;
        this._dispatch();
      }
      /** Dispatches pending tasks */
      _dispatch() {
        for (let weight = this._value; weight > 0; weight--) {
          const queueEntry = this._entries?.shift();
          if (!queueEntry)
            continue;
          this._value -= weight;
          weight = this._value + 1;
          queueEntry.resolve(this._newReleaser());
        }
        this._drainUnlockWaiters();
      }
      /** Creates a new releaser */
      _newReleaser() {
        let called = false;
        return () => {
          if (called)
            return;
          called = true;
          this._release();
        };
      }
      /** Drain unlock waiters */
      _drainUnlockWaiters() {
        for (let weight = this._value; weight > 0; weight--) {
          if (!this._waiters[weight - 1])
            continue;
          this._waiters.forEach((waiter) => waiter());
          this._waiters = [];
        }
      }
    };
  }
});

