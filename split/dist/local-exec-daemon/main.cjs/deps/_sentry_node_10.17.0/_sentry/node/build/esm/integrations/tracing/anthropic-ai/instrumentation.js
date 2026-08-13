// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/anthropic-ai/instrumentation.js
var import_instrumentation17 = __toESM(require_src6(), 1);
var supportedVersions2 = [">=0.19.2 <1.0.0"];
var SentryAnthropicAiInstrumentation = class extends import_instrumentation17.InstrumentationBase {
  constructor(config5 = {}) {
    super("@sentry/instrumentation-anthropic-ai", SDK_VERSION, config5);
  }
  /**
   * Initializes the instrumentation by defining the modules to be patched.
   */
  init() {
    const module2 = new import_instrumentation17.InstrumentationNodeModuleDefinition(
      "@anthropic-ai/sdk",
      supportedVersions2,
      this._patch.bind(this)
    );
    return module2;
  }
  /**
   * Core patch logic applying instrumentation to the Anthropic AI client constructor.
   */
  _patch(exports2) {
    const Original = exports2.Anthropic;
    const config5 = this.getConfig();
    const WrappedAnthropic = function(...args) {
      const instance = Reflect.construct(Original, args);
      const client = getClient();
      const defaultPii = Boolean(client?.getOptions().sendDefaultPii);
      const recordInputs = config5.recordInputs ?? defaultPii;
      const recordOutputs = config5.recordOutputs ?? defaultPii;
      return instrumentAnthropicAiClient(instance, {
        recordInputs,
        recordOutputs
      });
    };
    Object.setPrototypeOf(WrappedAnthropic, Original);
    Object.setPrototypeOf(WrappedAnthropic.prototype, Original.prototype);
    for (const key of Object.getOwnPropertyNames(Original)) {
      if (!["length", "name", "prototype"].includes(key)) {
        const descriptor = Object.getOwnPropertyDescriptor(Original, key);
        if (descriptor) {
          Object.defineProperty(WrappedAnthropic, key, descriptor);
        }
      }
    }
    try {
      exports2.Anthropic = WrappedAnthropic;
    } catch (error4) {
      Object.defineProperty(exports2, "Anthropic", {
        value: WrappedAnthropic,
        writable: true,
        configurable: true,
        enumerable: true
      });
    }
    if (exports2.default === Original) {
      try {
        exports2.default = WrappedAnthropic;
      } catch (error4) {
        Object.defineProperty(exports2, "default", {
          value: WrappedAnthropic,
          writable: true,
          configurable: true,
          enumerable: true
        });
      }
    }
    return exports2;
  }
};

