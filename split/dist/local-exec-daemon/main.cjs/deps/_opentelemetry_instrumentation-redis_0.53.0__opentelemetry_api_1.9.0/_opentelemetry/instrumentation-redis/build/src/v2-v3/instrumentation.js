// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/v2-v3/instrumentation.js
var require_instrumentation11 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/v2-v3/instrumentation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.RedisInstrumentationV2_V3 = void 0;
    var instrumentation_1 = require_src6();
    var utils_1 = require_utils15();
    var version_1 = require_version15();
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var redis_common_1 = require_src22();
    var RedisInstrumentationV2_V3 = class _RedisInstrumentationV2_V3 extends instrumentation_1.InstrumentationBase {
      static COMPONENT = "redis";
      _semconvStability;
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, config5);
        this._semconvStability = config5.semconvStability ? config5.semconvStability : (0, instrumentation_1.semconvStabilityFromStr)("database", process.env.OTEL_SEMCONV_STABILITY_OPT_IN);
      }
      setConfig(config5 = {}) {
        super.setConfig(config5);
        this._semconvStability = config5.semconvStability ? config5.semconvStability : (0, instrumentation_1.semconvStabilityFromStr)("database", process.env.OTEL_SEMCONV_STABILITY_OPT_IN);
      }
      init() {
        return [
          new instrumentation_1.InstrumentationNodeModuleDefinition("redis", [">=2.6.0 <4"], (moduleExports) => {
            if ((0, instrumentation_1.isWrapped)(moduleExports.RedisClient.prototype["internal_send_command"])) {
              this._unwrap(moduleExports.RedisClient.prototype, "internal_send_command");
            }
            this._wrap(moduleExports.RedisClient.prototype, "internal_send_command", this._getPatchInternalSendCommand());
            if ((0, instrumentation_1.isWrapped)(moduleExports.RedisClient.prototype["create_stream"])) {
              this._unwrap(moduleExports.RedisClient.prototype, "create_stream");
            }
            this._wrap(moduleExports.RedisClient.prototype, "create_stream", this._getPatchCreateStream());
            if ((0, instrumentation_1.isWrapped)(moduleExports.createClient)) {
              this._unwrap(moduleExports, "createClient");
            }
            this._wrap(moduleExports, "createClient", this._getPatchCreateClient());
            return moduleExports;
          }, (moduleExports) => {
            if (moduleExports === void 0)
              return;
            this._unwrap(moduleExports.RedisClient.prototype, "internal_send_command");
            this._unwrap(moduleExports.RedisClient.prototype, "create_stream");
            this._unwrap(moduleExports, "createClient");
          })
        ];
      }
      /**
       * Patch internal_send_command(...) to trace requests
       */
      _getPatchInternalSendCommand() {
        const instrumentation = this;
        return function internal_send_command(original) {
          return function internal_send_command_trace(cmd) {
            if (arguments.length !== 1 || typeof cmd !== "object") {
              return original.apply(this, arguments);
            }
            const config5 = instrumentation.getConfig();
            const hasNoParentSpan = api_1.trace.getSpan(api_1.context.active()) === void 0;
            if (config5.requireParentSpan === true && hasNoParentSpan) {
              return original.apply(this, arguments);
            }
            const dbStatementSerializer = config5?.dbStatementSerializer || redis_common_1.defaultDbStatementSerializer;
            const attributes = {};
            if (instrumentation._semconvStability & instrumentation_1.SemconvStability.OLD) {
              Object.assign(attributes, {
                [semantic_conventions_1.SEMATTRS_DB_SYSTEM]: semantic_conventions_1.DBSYSTEMVALUES_REDIS,
                [semantic_conventions_1.SEMATTRS_DB_STATEMENT]: dbStatementSerializer(cmd.command, cmd.args)
              });
            }
            if (instrumentation._semconvStability & instrumentation_1.SemconvStability.STABLE) {
              Object.assign(attributes, {
                [semantic_conventions_1.ATTR_DB_SYSTEM_NAME]: "redis",
                [semantic_conventions_1.ATTR_DB_OPERATION_NAME]: cmd.command,
                [semantic_conventions_1.ATTR_DB_QUERY_TEXT]: dbStatementSerializer(cmd.command, cmd.args)
              });
            }
            const span = instrumentation.tracer.startSpan(`${_RedisInstrumentationV2_V3.COMPONENT}-${cmd.command}`, {
              kind: api_1.SpanKind.CLIENT,
              attributes
            });
            if (this.connection_options) {
              const connectionAttributes = {};
              if (instrumentation._semconvStability & instrumentation_1.SemconvStability.OLD) {
                Object.assign(connectionAttributes, {
                  [semantic_conventions_1.SEMATTRS_NET_PEER_NAME]: this.connection_options.host,
                  [semantic_conventions_1.SEMATTRS_NET_PEER_PORT]: this.connection_options.port
                });
              }
              if (instrumentation._semconvStability & instrumentation_1.SemconvStability.STABLE) {
                Object.assign(connectionAttributes, {
                  [semantic_conventions_1.ATTR_SERVER_ADDRESS]: this.connection_options.host,
                  [semantic_conventions_1.ATTR_SERVER_PORT]: this.connection_options.port
                });
              }
              span.setAttributes(connectionAttributes);
            }
            if (this.address && instrumentation._semconvStability & instrumentation_1.SemconvStability.OLD) {
              span.setAttribute(semantic_conventions_1.SEMATTRS_DB_CONNECTION_STRING, `redis://${this.address}`);
            }
            const originalCallback = arguments[0].callback;
            if (originalCallback) {
              const originalContext = api_1.context.active();
              arguments[0].callback = function callback(err, reply) {
                if (config5?.responseHook) {
                  const responseHook = config5.responseHook;
                  (0, instrumentation_1.safeExecuteInTheMiddle)(() => {
                    responseHook(span, cmd.command, cmd.args, reply);
                  }, (err2) => {
                    if (err2) {
                      instrumentation._diag.error("Error executing responseHook", err2);
                    }
                  }, true);
                }
                (0, utils_1.endSpan)(span, err);
                return api_1.context.with(originalContext, originalCallback, this, ...arguments);
              };
            }
            try {
              return original.apply(this, arguments);
            } catch (rethrow) {
              (0, utils_1.endSpan)(span, rethrow);
              throw rethrow;
            }
          };
        };
      }
      _getPatchCreateClient() {
        return function createClient(original) {
          return (0, utils_1.getTracedCreateClient)(original);
        };
      }
      _getPatchCreateStream() {
        return function createReadStream3(original) {
          return (0, utils_1.getTracedCreateStreamTrace)(original);
        };
      }
    };
    exports2.RedisInstrumentationV2_V3 = RedisInstrumentationV2_V3;
  }
});

