// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/v2-v3/utils.js
var require_utils15 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/v2-v3/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getTracedCreateStreamTrace = exports2.getTracedCreateClient = exports2.endSpan = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var endSpan3 = (span, err) => {
      if (err) {
        span.setStatus({
          code: api_1.SpanStatusCode.ERROR,
          message: err.message
        });
      }
      span.end();
    };
    exports2.endSpan = endSpan3;
    var getTracedCreateClient = (original) => {
      return function createClientTrace() {
        const client = original.apply(this, arguments);
        return api_1.context.bind(api_1.context.active(), client);
      };
    };
    exports2.getTracedCreateClient = getTracedCreateClient;
    var getTracedCreateStreamTrace = (original) => {
      return function create_stream_trace() {
        if (!Object.prototype.hasOwnProperty.call(this, "stream")) {
          Object.defineProperty(this, "stream", {
            get() {
              return this._patched_redis_stream;
            },
            set(val) {
              api_1.context.bind(api_1.context.active(), val);
              this._patched_redis_stream = val;
            }
          });
        }
        return original.apply(this, arguments);
      };
    };
    exports2.getTracedCreateStreamTrace = getTracedCreateStreamTrace;
  }
});

