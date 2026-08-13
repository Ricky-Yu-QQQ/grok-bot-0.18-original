// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/google-genai/instrumentation.js
var import_instrumentation19 = __toESM(require_src6(), 1);
var supportedVersions3 = [">=0.10.0 <2"];
var SentryGoogleGenAiInstrumentation = class extends import_instrumentation19.InstrumentationBase {
  constructor(config5 = {}) {
    super("@sentry/instrumentation-google-genai", SDK_VERSION, config5);
  }
  /**
   * Initializes the instrumentation by defining the modules to be patched.
   */
  init() {
    const module2 = new import_instrumentation19.InstrumentationNodeModuleDefinition(
      "@google/genai",
      supportedVersions3,
      (exports2) => this._patch(exports2),
      (exports2) => exports2,
      // In CJS, @google/genai re-exports from (dist/node/index.cjs) file.
      // Patching only the root module sometimes misses the real implementation or
      // gets overwritten when that file is loaded. We add a file-level patch so that
      // _patch runs again on the concrete implementation
      [
        new import_instrumentation19.InstrumentationNodeModuleFile(
          "@google/genai/dist/node/index.cjs",
          supportedVersions3,
          (exports2) => this._patch(exports2),
          (exports2) => exports2
        )
      ]
    );
    return module2;
  }
  /**
   * Core patch logic applying instrumentation to the Google GenAI client constructor.
   */
  _patch(exports2) {
    const Original = exports2.GoogleGenAI;
    const config5 = this.getConfig();
    if (typeof Original !== "function") {
      return exports2;
    }
    const WrappedGoogleGenAI = function(...args) {
      const instance = Reflect.construct(Original, args);
      const client = getClient();
      const defaultPii = Boolean(client?.getOptions().sendDefaultPii);
      const typedConfig = config5;
      const recordInputs = typedConfig?.recordInputs ?? defaultPii;
      const recordOutputs = typedConfig?.recordOutputs ?? defaultPii;
      return instrumentGoogleGenAIClient(instance, {
        recordInputs,
        recordOutputs
      });
    };
    Object.setPrototypeOf(WrappedGoogleGenAI, Original);
    Object.setPrototypeOf(WrappedGoogleGenAI.prototype, Original.prototype);
    for (const key of Object.getOwnPropertyNames(Original)) {
      if (!["length", "name", "prototype"].includes(key)) {
        const descriptor = Object.getOwnPropertyDescriptor(Original, key);
        if (descriptor) {
          Object.defineProperty(WrappedGoogleGenAI, key, descriptor);
        }
      }
    }
    replaceExports(exports2, "GoogleGenAI", WrappedGoogleGenAI);
    return exports2;
  }
};

