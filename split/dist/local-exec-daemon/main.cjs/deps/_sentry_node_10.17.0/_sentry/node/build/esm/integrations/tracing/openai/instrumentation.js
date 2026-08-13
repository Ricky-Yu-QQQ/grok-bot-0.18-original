// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/openai/instrumentation.js
var import_instrumentation15 = __toESM(require_src6(), 1);
var supportedVersions = [">=4.0.0 <6"];
function determineRecordingSettings2(integrationOptions, defaultEnabled) {
  const recordInputs = integrationOptions?.recordInputs ?? defaultEnabled;
  const recordOutputs = integrationOptions?.recordOutputs ?? defaultEnabled;
  return { recordInputs, recordOutputs };
}
var SentryOpenAiInstrumentation = class extends import_instrumentation15.InstrumentationBase {
  constructor(config5 = {}) {
    super("@sentry/instrumentation-openai", SDK_VERSION, config5);
  }
  /**
   * Initializes the instrumentation by defining the modules to be patched.
   */
  init() {
    const module2 = new import_instrumentation15.InstrumentationNodeModuleDefinition("openai", supportedVersions, this._patch.bind(this));
    return module2;
  }
  /**
   * Core patch logic applying instrumentation to the OpenAI client constructor.
   */
  _patch(exports2) {
    const Original = exports2.OpenAI;
    const WrappedOpenAI = function(...args) {
      const instance = Reflect.construct(Original, args);
      const client = getClient();
      const integration = client?.getIntegrationByName(OPENAI_INTEGRATION_NAME);
      const integrationOpts = integration?.options;
      const defaultPii = Boolean(client?.getOptions().sendDefaultPii);
      const { recordInputs, recordOutputs } = determineRecordingSettings2(integrationOpts, defaultPii);
      return instrumentOpenAiClient(instance, {
        recordInputs,
        recordOutputs
      });
    };
    Object.setPrototypeOf(WrappedOpenAI, Original);
    Object.setPrototypeOf(WrappedOpenAI.prototype, Original.prototype);
    for (const key of Object.getOwnPropertyNames(Original)) {
      if (!["length", "name", "prototype"].includes(key)) {
        const descriptor = Object.getOwnPropertyDescriptor(Original, key);
        if (descriptor) {
          Object.defineProperty(WrappedOpenAI, key, descriptor);
        }
      }
    }
    try {
      exports2.OpenAI = WrappedOpenAI;
    } catch (error4) {
      Object.defineProperty(exports2, "OpenAI", {
        value: WrappedOpenAI,
        writable: true,
        configurable: true,
        enumerable: true
      });
    }
    if (exports2.default === Original) {
      try {
        exports2.default = WrappedOpenAI;
      } catch (error4) {
        Object.defineProperty(exports2, "default", {
          value: WrappedOpenAI,
          writable: true,
          configurable: true,
          enumerable: true
        });
      }
    }
    return exports2;
  }
};

