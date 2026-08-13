// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/AsyncSubject.js
var require_AsyncSubject = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/AsyncSubject.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AsyncSubject = void 0;
    var Subject_js_1 = require_Subject();
    var AsyncSubject2 = class extends Subject_js_1.Subject {
      _value = null;
      _hasValue = false;
      _isComplete = false;
      _checkFinalizedStatuses(subscriber) {
        const { hasError, _hasValue, _value, thrownError, _closed, _isComplete } = this;
        if (hasError) {
          subscriber.error(thrownError);
        } else if (_closed || _isComplete) {
          _hasValue && subscriber.next(_value);
          subscriber.complete();
        }
      }
      next(value) {
        if (!this._closed) {
          this._value = value;
          this._hasValue = true;
        }
      }
      complete() {
        const { _hasValue, _value, _isComplete } = this;
        if (!_isComplete) {
          this._isComplete = true;
          _hasValue && super.next(_value);
          super.complete();
        }
      }
    };
    exports2.AsyncSubject = AsyncSubject2;
  }
});

