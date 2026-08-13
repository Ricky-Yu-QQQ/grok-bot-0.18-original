// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/BehaviorSubject.js
var require_BehaviorSubject = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/BehaviorSubject.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BehaviorSubject = void 0;
    var Subject_js_1 = require_Subject();
    var BehaviorSubject = class extends Subject_js_1.Subject {
      _value;
      constructor(_value) {
        super();
        this._value = _value;
      }
      get value() {
        return this.getValue();
      }
      _subscribe(subscriber) {
        const subscription = super._subscribe(subscriber);
        !subscription.closed && subscriber.next(this._value);
        return subscription;
      }
      getValue() {
        const { hasError, thrownError, _value } = this;
        if (hasError) {
          throw thrownError;
        }
        return _value;
      }
      next(value) {
        super.next(this._value = value);
      }
    };
    exports2.BehaviorSubject = BehaviorSubject;
  }
});

