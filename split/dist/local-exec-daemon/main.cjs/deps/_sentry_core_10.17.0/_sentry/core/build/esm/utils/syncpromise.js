// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/syncpromise.js
var STATE_PENDING = 0;
var STATE_RESOLVED = 1;
var STATE_REJECTED = 2;
function resolvedSyncPromise(value) {
  return new SyncPromise((resolve14) => {
    resolve14(value);
  });
}
function rejectedSyncPromise(reason) {
  return new SyncPromise((_2, reject2) => {
    reject2(reason);
  });
}
var SyncPromise = class _SyncPromise {
  constructor(executor) {
    this._state = STATE_PENDING;
    this._handlers = [];
    this._runExecutor(executor);
  }
  /** @inheritdoc */
  then(onfulfilled, onrejected) {
    return new _SyncPromise((resolve14, reject2) => {
      this._handlers.push([
        false,
        (result) => {
          if (!onfulfilled) {
            resolve14(result);
          } else {
            try {
              resolve14(onfulfilled(result));
            } catch (e) {
              reject2(e);
            }
          }
        },
        (reason) => {
          if (!onrejected) {
            reject2(reason);
          } else {
            try {
              resolve14(onrejected(reason));
            } catch (e) {
              reject2(e);
            }
          }
        }
      ]);
      this._executeHandlers();
    });
  }
  /** @inheritdoc */
  catch(onrejected) {
    return this.then((val) => val, onrejected);
  }
  /** @inheritdoc */
  finally(onfinally) {
    return new _SyncPromise((resolve14, reject2) => {
      let val;
      let isRejected;
      return this.then(
        (value) => {
          isRejected = false;
          val = value;
          if (onfinally) {
            onfinally();
          }
        },
        (reason) => {
          isRejected = true;
          val = reason;
          if (onfinally) {
            onfinally();
          }
        }
      ).then(() => {
        if (isRejected) {
          reject2(val);
          return;
        }
        resolve14(val);
      });
    });
  }
  /** Excute the resolve/reject handlers. */
  _executeHandlers() {
    if (this._state === STATE_PENDING) {
      return;
    }
    const cachedHandlers = this._handlers.slice();
    this._handlers = [];
    cachedHandlers.forEach((handler) => {
      if (handler[0]) {
        return;
      }
      if (this._state === STATE_RESOLVED) {
        handler[1](this._value);
      }
      if (this._state === STATE_REJECTED) {
        handler[2](this._value);
      }
      handler[0] = true;
    });
  }
  /** Run the executor for the SyncPromise. */
  _runExecutor(executor) {
    const setResult = (state, value) => {
      if (this._state !== STATE_PENDING) {
        return;
      }
      if (isThenable(value)) {
        void value.then(resolve14, reject2);
        return;
      }
      this._state = state;
      this._value = value;
      this._executeHandlers();
    };
    const resolve14 = (value) => {
      setResult(STATE_RESOLVED, value);
    };
    const reject2 = (reason) => {
      setResult(STATE_REJECTED, reason);
    };
    try {
      executor(resolve14, reject2);
    } catch (e) {
      reject2(e);
    }
  }
};

