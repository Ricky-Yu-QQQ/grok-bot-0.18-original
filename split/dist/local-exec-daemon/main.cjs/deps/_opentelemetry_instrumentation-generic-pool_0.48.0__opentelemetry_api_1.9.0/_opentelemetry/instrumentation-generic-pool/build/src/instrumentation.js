// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-generic-pool@0.48.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-generic-pool/build/src/instrumentation.js
var require_instrumentation20 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-generic-pool@0.48.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-generic-pool/build/src/instrumentation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.GenericPoolInstrumentation = void 0;
    var api = (init_esm(), __toCommonJS(esm_exports));
    var instrumentation_1 = require_src6();
    var version_1 = require_version21();
    var MODULE_NAME2 = "generic-pool";
    var GenericPoolInstrumentation2 = class extends instrumentation_1.InstrumentationBase {
      // only used for v2 - v2.3)
      _isDisabled = false;
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, config5);
      }
      init() {
        return [
          new instrumentation_1.InstrumentationNodeModuleDefinition(MODULE_NAME2, [">=3.0.0 <4"], (moduleExports) => {
            const Pool = moduleExports.Pool;
            if ((0, instrumentation_1.isWrapped)(Pool.prototype.acquire)) {
              this._unwrap(Pool.prototype, "acquire");
            }
            this._wrap(Pool.prototype, "acquire", this._acquirePatcher.bind(this));
            return moduleExports;
          }, (moduleExports) => {
            const Pool = moduleExports.Pool;
            this._unwrap(Pool.prototype, "acquire");
            return moduleExports;
          }),
          new instrumentation_1.InstrumentationNodeModuleDefinition(MODULE_NAME2, [">=2.4.0 <3"], (moduleExports) => {
            const Pool = moduleExports.Pool;
            if ((0, instrumentation_1.isWrapped)(Pool.prototype.acquire)) {
              this._unwrap(Pool.prototype, "acquire");
            }
            this._wrap(Pool.prototype, "acquire", this._acquireWithCallbacksPatcher.bind(this));
            return moduleExports;
          }, (moduleExports) => {
            const Pool = moduleExports.Pool;
            this._unwrap(Pool.prototype, "acquire");
            return moduleExports;
          }),
          new instrumentation_1.InstrumentationNodeModuleDefinition(MODULE_NAME2, [">=2.0.0 <2.4"], (moduleExports) => {
            this._isDisabled = false;
            if ((0, instrumentation_1.isWrapped)(moduleExports.Pool)) {
              this._unwrap(moduleExports, "Pool");
            }
            this._wrap(moduleExports, "Pool", this._poolWrapper.bind(this));
            return moduleExports;
          }, (moduleExports) => {
            this._isDisabled = true;
            return moduleExports;
          })
        ];
      }
      _acquirePatcher(original) {
        const instrumentation = this;
        return function wrapped_acquire(...args) {
          const parent = api.context.active();
          const span = instrumentation.tracer.startSpan("generic-pool.acquire", {}, parent);
          return api.context.with(api.trace.setSpan(parent, span), () => {
            return original.call(this, ...args).then((value) => {
              span.end();
              return value;
            }, (err) => {
              span.recordException(err);
              span.end();
              throw err;
            });
          });
        };
      }
      _poolWrapper(original) {
        const instrumentation = this;
        return function wrapped_pool() {
          const pool = original.apply(this, arguments);
          instrumentation._wrap(pool, "acquire", instrumentation._acquireWithCallbacksPatcher.bind(instrumentation));
          return pool;
        };
      }
      _acquireWithCallbacksPatcher(original) {
        const instrumentation = this;
        return function wrapped_acquire(cb, priority) {
          if (instrumentation._isDisabled) {
            return original.call(this, cb, priority);
          }
          const parent = api.context.active();
          const span = instrumentation.tracer.startSpan("generic-pool.acquire", {}, parent);
          return api.context.with(api.trace.setSpan(parent, span), () => {
            original.call(this, (err, client) => {
              span.end();
              if (cb) {
                return cb(err, client);
              }
            }, priority);
          });
        };
      }
    };
    exports2.GenericPoolInstrumentation = GenericPoolInstrumentation2;
  }
});

