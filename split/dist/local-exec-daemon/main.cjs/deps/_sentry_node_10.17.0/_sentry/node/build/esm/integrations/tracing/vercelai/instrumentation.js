// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/vercelai/instrumentation.js
var import_instrumentation13 = __toESM(require_src6(), 1);
var INSTRUMENTED_METHODS2 = [
  "generateText",
  "streamText",
  "generateObject",
  "streamObject",
  "embed",
  "embedMany"
];
function isToolError(obj) {
  if (typeof obj !== "object" || obj === null) {
    return false;
  }
  const candidate = obj;
  return "type" in candidate && "error" in candidate && "toolName" in candidate && "toolCallId" in candidate && candidate.type === "tool-error" && candidate.error instanceof Error;
}
function checkResultForToolErrors(result) {
  if (typeof result !== "object" || result === null || !("content" in result)) {
    return;
  }
  const resultObj = result;
  if (!Array.isArray(resultObj.content)) {
    return;
  }
  for (const item of resultObj.content) {
    if (isToolError(item)) {
      const associatedSpan = _INTERNAL_getSpanForToolCallId(item.toolCallId);
      if (associatedSpan) {
        const spanContext = associatedSpan.spanContext();
        withScope2((scope) => {
          scope.setContext("trace", {
            trace_id: spanContext.traceId,
            span_id: spanContext.spanId
          });
          scope.setTag("vercel.ai.tool.name", item.toolName);
          scope.setTag("vercel.ai.tool.callId", item.toolCallId);
          scope.setLevel("error");
          captureException(item.error, {
            mechanism: {
              type: "auto.vercelai.otel",
              handled: false
            }
          });
        });
        _INTERNAL_cleanupToolCallSpan(item.toolCallId);
      } else {
        withScope2((scope) => {
          scope.setTag("vercel.ai.tool.name", item.toolName);
          scope.setTag("vercel.ai.tool.callId", item.toolCallId);
          scope.setLevel("error");
          captureException(item.error, {
            mechanism: {
              type: "auto.vercelai.otel",
              handled: false
            }
          });
        });
      }
    }
  }
}
function determineRecordingSettings(integrationRecordingOptions, methodTelemetryOptions, telemetryExplicitlyEnabled, defaultRecordingEnabled) {
  const recordInputs = integrationRecordingOptions?.recordInputs !== void 0 ? integrationRecordingOptions.recordInputs : methodTelemetryOptions.recordInputs !== void 0 ? methodTelemetryOptions.recordInputs : telemetryExplicitlyEnabled === true ? true : defaultRecordingEnabled;
  const recordOutputs = integrationRecordingOptions?.recordOutputs !== void 0 ? integrationRecordingOptions.recordOutputs : methodTelemetryOptions.recordOutputs !== void 0 ? methodTelemetryOptions.recordOutputs : telemetryExplicitlyEnabled === true ? true : defaultRecordingEnabled;
  return { recordInputs, recordOutputs };
}
var SentryVercelAiInstrumentation = class _SentryVercelAiInstrumentation extends import_instrumentation13.InstrumentationBase {
  __init() {
    this._isPatched = false;
  }
  __init2() {
    this._callbacks = [];
  }
  constructor(config5 = {}) {
    super("@sentry/instrumentation-vercel-ai", SDK_VERSION, config5);
    _SentryVercelAiInstrumentation.prototype.__init.call(this);
    _SentryVercelAiInstrumentation.prototype.__init2.call(this);
  }
  /**
   * Initializes the instrumentation by defining the modules to be patched.
   */
  init() {
    const module2 = new import_instrumentation13.InstrumentationNodeModuleDefinition("ai", [">=3.0.0 <6"], this._patch.bind(this));
    return module2;
  }
  /**
   * Call the provided callback when the module is patched.
   * If it has already been patched, the callback will be called immediately.
   */
  callWhenPatched(callback) {
    if (this._isPatched) {
      callback();
    } else {
      this._callbacks.push(callback);
    }
  }
  /**
   * Patches module exports to enable Vercel AI telemetry.
   */
  _patch(moduleExports) {
    this._isPatched = true;
    this._callbacks.forEach((callback) => callback());
    this._callbacks = [];
    const generatePatch = (originalMethod) => {
      return new Proxy(originalMethod, {
        apply: (target, thisArg, args) => {
          const existingExperimentalTelemetry = args[0].experimental_telemetry || {};
          const isEnabled3 = existingExperimentalTelemetry.isEnabled;
          const client = getClient();
          const integration = client?.getIntegrationByName(INTEGRATION_NAME43);
          const integrationOptions = integration?.options;
          const shouldRecordInputsAndOutputs = integration ? Boolean(client?.getOptions().sendDefaultPii) : false;
          const { recordInputs, recordOutputs } = determineRecordingSettings(
            integrationOptions,
            existingExperimentalTelemetry,
            isEnabled3,
            shouldRecordInputsAndOutputs
          );
          args[0].experimental_telemetry = {
            ...existingExperimentalTelemetry,
            isEnabled: isEnabled3 !== void 0 ? isEnabled3 : true,
            recordInputs,
            recordOutputs
          };
          return handleCallbackErrors(
            () => Reflect.apply(target, thisArg, args),
            (error4) => {
              if (error4 && typeof error4 === "object") {
                addNonEnumerableProperty(error4, "_sentry_active_span", getActiveSpan2());
              }
            },
            () => {
            },
            (result) => {
              checkResultForToolErrors(result);
            }
          );
        }
      });
    };
    if (Object.prototype.toString.call(moduleExports) === "[object Module]") {
      for (const method of INSTRUMENTED_METHODS2) {
        moduleExports[method] = generatePatch(moduleExports[method]);
      }
      return moduleExports;
    } else {
      const patchedModuleExports = INSTRUMENTED_METHODS2.reduce((acc, curr) => {
        acc[curr] = generatePatch(moduleExports[curr]);
        return acc;
      }, {});
      return { ...moduleExports, ...patchedModuleExports };
    }
  }
};

