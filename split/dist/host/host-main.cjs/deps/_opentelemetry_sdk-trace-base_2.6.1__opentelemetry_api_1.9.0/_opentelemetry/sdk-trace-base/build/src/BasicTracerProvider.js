// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+sdk-trace-base@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/sdk-trace-base/build/src/BasicTracerProvider.js
var require_BasicTracerProvider = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+sdk-trace-base@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/sdk-trace-base/build/src/BasicTracerProvider.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.BasicTracerProvider = exports2.ForceFlushState = void 0;
    var core_1 = require_src4();
    var resources_1 = require_src5();
    var Tracer_1 = require_Tracer();
    var config_1 = require_config();
    var MultiSpanProcessor_1 = require_MultiSpanProcessor();
    var utility_1 = require_utility();
    var ForceFlushState;
    (function(ForceFlushState2) {
      ForceFlushState2[ForceFlushState2["resolved"] = 0] = "resolved";
      ForceFlushState2[ForceFlushState2["timeout"] = 1] = "timeout";
      ForceFlushState2[ForceFlushState2["error"] = 2] = "error";
      ForceFlushState2[ForceFlushState2["unresolved"] = 3] = "unresolved";
    })(ForceFlushState = exports2.ForceFlushState || (exports2.ForceFlushState = {}));
    var BasicTracerProvider = class {
      _config;
      _tracers = /* @__PURE__ */ new Map();
      _resource;
      _activeSpanProcessor;
      constructor(config3 = {}) {
        const mergedConfig = (0, core_1.merge)({}, (0, config_1.loadDefaultConfig)(), (0, utility_1.reconfigureLimits)(config3));
        this._resource = mergedConfig.resource ?? (0, resources_1.defaultResource)();
        this._config = Object.assign({}, mergedConfig, {
          resource: this._resource
        });
        const spanProcessors = [];
        if (config3.spanProcessors?.length) {
          spanProcessors.push(...config3.spanProcessors);
        }
        this._activeSpanProcessor = new MultiSpanProcessor_1.MultiSpanProcessor(spanProcessors);
      }
      getTracer(name17, version4, options2) {
        const key = `${name17}@${version4 || ""}:${options2?.schemaUrl || ""}`;
        if (!this._tracers.has(key)) {
          this._tracers.set(key, new Tracer_1.Tracer({ name: name17, version: version4, schemaUrl: options2?.schemaUrl }, this._config, this._resource, this._activeSpanProcessor));
        }
        return this._tracers.get(key);
      }
      forceFlush() {
        const timeout2 = this._config.forceFlushTimeoutMillis;
        const promises3 = this._activeSpanProcessor["_spanProcessors"].map((spanProcessor) => {
          return new Promise((resolve30) => {
            let state;
            const timeoutInterval = setTimeout(() => {
              resolve30(new Error(`Span processor did not completed within timeout period of ${timeout2} ms`));
              state = ForceFlushState.timeout;
            }, timeout2);
            spanProcessor.forceFlush().then(() => {
              clearTimeout(timeoutInterval);
              if (state !== ForceFlushState.timeout) {
                state = ForceFlushState.resolved;
                resolve30(state);
              }
            }).catch((error4) => {
              clearTimeout(timeoutInterval);
              state = ForceFlushState.error;
              resolve30(error4);
            });
          });
        });
        return new Promise((resolve30, reject2) => {
          Promise.all(promises3).then((results) => {
            const errors = results.filter((result) => result !== ForceFlushState.resolved);
            if (errors.length > 0) {
              reject2(errors);
            } else {
              resolve30();
            }
          }).catch((error4) => reject2([error4]));
        });
      }
      shutdown() {
        return this._activeSpanProcessor.shutdown();
      }
    };
    exports2.BasicTracerProvider = BasicTracerProvider;
  }
});

