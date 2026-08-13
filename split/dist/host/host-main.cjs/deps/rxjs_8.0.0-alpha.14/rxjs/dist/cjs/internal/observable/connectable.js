// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/connectable.js
var require_connectable = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/observable/connectable.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.connectable = void 0;
    var Subject_js_1 = require_Subject();
    var Observable_js_1 = require_Observable();
    var defer_js_1 = require_defer();
    var DEFAULT_CONFIG2 = {
      connector: () => new Subject_js_1.Subject(),
      resetOnDisconnect: true
    };
    function connectable(source, config3 = DEFAULT_CONFIG2) {
      let connection = null;
      const { connector, resetOnDisconnect = true } = config3;
      let subject = connector();
      const result = new Observable_js_1.Observable((subscriber) => {
        return subject.subscribe(subscriber);
      });
      result.connect = () => {
        if (!connection || connection.closed) {
          connection = (0, defer_js_1.defer)(() => source).subscribe(subject);
          if (resetOnDisconnect) {
            connection.add(() => subject = connector());
          }
        }
        return connection;
      };
      return result;
    }
    exports2.connectable = connectable;
  }
});

