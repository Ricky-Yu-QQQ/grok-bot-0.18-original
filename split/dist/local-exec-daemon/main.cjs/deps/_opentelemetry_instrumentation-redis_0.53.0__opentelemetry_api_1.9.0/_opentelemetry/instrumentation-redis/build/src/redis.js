// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/redis.js
var require_redis = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/redis.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.RedisInstrumentation = void 0;
    var instrumentation_1 = require_src6();
    var version_1 = require_version15();
    var instrumentation_2 = require_instrumentation11();
    var instrumentation_3 = require_instrumentation12();
    var DEFAULT_CONFIG = {
      requireParentSpan: false
    };
    var RedisInstrumentation2 = class extends instrumentation_1.InstrumentationBase {
      instrumentationV2_V3;
      instrumentationV4_V5;
      // this is used to bypass a flaw in the base class constructor, which is calling
      // member functions before the constructor has a chance to fully initialize the member variables.
      initialized = false;
      constructor(config5 = {}) {
        const resolvedConfig = { ...DEFAULT_CONFIG, ...config5 };
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, resolvedConfig);
        this.instrumentationV2_V3 = new instrumentation_2.RedisInstrumentationV2_V3(this.getConfig());
        this.instrumentationV4_V5 = new instrumentation_3.RedisInstrumentationV4_V5(this.getConfig());
        this.initialized = true;
      }
      setConfig(config5 = {}) {
        const newConfig = { ...DEFAULT_CONFIG, ...config5 };
        super.setConfig(newConfig);
        if (!this.initialized) {
          return;
        }
        this.instrumentationV2_V3.setConfig(newConfig);
        this.instrumentationV4_V5.setConfig(newConfig);
      }
      init() {
      }
      setTracerProvider(tracerProvider) {
        super.setTracerProvider(tracerProvider);
        if (!this.initialized) {
          return;
        }
        this.instrumentationV2_V3.setTracerProvider(tracerProvider);
        this.instrumentationV4_V5.setTracerProvider(tracerProvider);
      }
      enable() {
        super.enable();
        if (!this.initialized) {
          return;
        }
        this.instrumentationV2_V3.enable();
        this.instrumentationV4_V5.enable();
      }
      disable() {
        super.disable();
        if (!this.initialized) {
          return;
        }
        this.instrumentationV2_V3.disable();
        this.instrumentationV4_V5.disable();
      }
    };
    exports2.RedisInstrumentation = RedisInstrumentation2;
  }
});

