// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/Subject.js
var require_Subject = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/Subject.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Subject = void 0;
    var Observable_js_1 = require_Observable();
    var Subject2 = class extends Observable_js_1.Observable {
      _closed = false;
      get closed() {
        return this._closed;
      }
      _observerCounter = 0;
      currentObservers = /* @__PURE__ */ new Map();
      observerSnapshot;
      get observers() {
        return this.observerSnapshot ??= Array.from(this.currentObservers.values());
      }
      hasError = false;
      thrownError = null;
      constructor() {
        super();
      }
      _clearObservers() {
        this.currentObservers.clear();
        this.observerSnapshot = void 0;
      }
      next(value) {
        if (!this._closed) {
          const { observers } = this;
          const len = observers.length;
          for (let i = 0; i < len; i++) {
            observers[i].next(value);
          }
        }
      }
      error(err) {
        if (!this._closed) {
          this.hasError = this._closed = true;
          this.thrownError = err;
          const { observers } = this;
          const len = observers.length;
          for (let i = 0; i < len; i++) {
            observers[i].error(err);
          }
          this._clearObservers();
        }
      }
      complete() {
        if (!this._closed) {
          this._closed = true;
          const { observers } = this;
          const len = observers.length;
          for (let i = 0; i < len; i++) {
            observers[i].complete();
          }
          this._clearObservers();
        }
      }
      unsubscribe() {
        this._closed = true;
        this._clearObservers();
      }
      get observed() {
        return this.currentObservers.size > 0;
      }
      _subscribe(subscriber) {
        this._checkFinalizedStatuses(subscriber);
        return this._innerSubscribe(subscriber);
      }
      _innerSubscribe(subscriber) {
        if (this.hasError || this._closed) {
          return Observable_js_1.Subscription.EMPTY;
        }
        const { currentObservers } = this;
        const observerId = this._observerCounter++;
        currentObservers.set(observerId, subscriber);
        this.observerSnapshot = void 0;
        subscriber.add(() => {
          currentObservers.delete(observerId);
          this.observerSnapshot = void 0;
        });
        return subscriber;
      }
      _checkFinalizedStatuses(subscriber) {
        const { hasError, thrownError, _closed } = this;
        if (hasError) {
          subscriber.error(thrownError);
        } else if (_closed) {
          subscriber.complete();
        }
      }
      asObservable() {
        return new Observable_js_1.Observable((subscriber) => this.subscribe(subscriber));
      }
    };
    exports2.Subject = Subject2;
  }
});

