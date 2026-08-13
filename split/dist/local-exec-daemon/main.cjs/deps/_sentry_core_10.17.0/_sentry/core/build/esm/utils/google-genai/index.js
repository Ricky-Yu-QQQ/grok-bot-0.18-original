// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/google-genai/index.js
function extractModel(params, context2) {
  if ("model" in params && typeof params.model === "string") {
    return params.model;
  }
  if (context2 && typeof context2 === "object") {
    const contextObj = context2;
    if ("model" in contextObj && typeof contextObj.model === "string") {
      return contextObj.model;
    }
    if ("modelVersion" in contextObj && typeof contextObj.modelVersion === "string") {
      return contextObj.modelVersion;
    }
  }
  return "unknown";
}
function extractConfigAttributes(config5) {
  const attributes = {};
  if ("temperature" in config5 && typeof config5.temperature === "number") {
    attributes[GEN_AI_REQUEST_TEMPERATURE_ATTRIBUTE] = config5.temperature;
  }
  if ("topP" in config5 && typeof config5.topP === "number") {
    attributes[GEN_AI_REQUEST_TOP_P_ATTRIBUTE] = config5.topP;
  }
  if ("topK" in config5 && typeof config5.topK === "number") {
    attributes[GEN_AI_REQUEST_TOP_K_ATTRIBUTE] = config5.topK;
  }
  if ("maxOutputTokens" in config5 && typeof config5.maxOutputTokens === "number") {
    attributes[GEN_AI_REQUEST_MAX_TOKENS_ATTRIBUTE] = config5.maxOutputTokens;
  }
  if ("frequencyPenalty" in config5 && typeof config5.frequencyPenalty === "number") {
    attributes[GEN_AI_REQUEST_FREQUENCY_PENALTY_ATTRIBUTE] = config5.frequencyPenalty;
  }
  if ("presencePenalty" in config5 && typeof config5.presencePenalty === "number") {
    attributes[GEN_AI_REQUEST_PRESENCE_PENALTY_ATTRIBUTE] = config5.presencePenalty;
  }
  return attributes;
}
function extractRequestAttributes3(args, methodPath, context2) {
  const attributes = {
    [GEN_AI_SYSTEM_ATTRIBUTE]: GOOGLE_GENAI_SYSTEM_NAME,
    [GEN_AI_OPERATION_NAME_ATTRIBUTE]: getFinalOperationName(methodPath),
    [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.ai.google_genai"
  };
  if (args.length > 0 && typeof args[0] === "object" && args[0] !== null) {
    const params = args[0];
    attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = extractModel(params, context2);
    if ("config" in params && typeof params.config === "object" && params.config) {
      Object.assign(attributes, extractConfigAttributes(params.config));
    }
  } else {
    attributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] = extractModel({}, context2);
  }
  return attributes;
}
function addPrivateRequestAttributes2(span, params) {
  if ("contents" in params) {
    span.setAttributes({ [GEN_AI_REQUEST_MESSAGES_ATTRIBUTE]: JSON.stringify(params.contents) });
  }
  if ("message" in params) {
    span.setAttributes({ [GEN_AI_REQUEST_MESSAGES_ATTRIBUTE]: JSON.stringify(params.message) });
  }
  if ("history" in params) {
    span.setAttributes({ [GEN_AI_REQUEST_MESSAGES_ATTRIBUTE]: JSON.stringify(params.history) });
  }
}
function addResponseAttributes3(span, response, recordOutputs) {
  if (!response || typeof response !== "object") return;
  if (response.usageMetadata && typeof response.usageMetadata === "object") {
    const usage = response.usageMetadata;
    if (typeof usage.promptTokenCount === "number") {
      span.setAttributes({
        [GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE]: usage.promptTokenCount
      });
    }
    if (typeof usage.candidatesTokenCount === "number") {
      span.setAttributes({
        [GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE]: usage.candidatesTokenCount
      });
    }
    if (typeof usage.totalTokenCount === "number") {
      span.setAttributes({
        [GEN_AI_USAGE_TOTAL_TOKENS_ATTRIBUTE]: usage.totalTokenCount
      });
    }
  }
  if (recordOutputs && Array.isArray(response.candidates) && response.candidates.length > 0) {
    const responseTexts = response.candidates.map((candidate) => {
      if (candidate.content?.parts && Array.isArray(candidate.content.parts)) {
        return candidate.content.parts.map((part) => typeof part.text === "string" ? part.text : "").filter((text) => text.length > 0).join("");
      }
      return "";
    }).filter((text) => text.length > 0);
    if (responseTexts.length > 0) {
      span.setAttributes({
        [GEN_AI_RESPONSE_TEXT_ATTRIBUTE]: responseTexts.join("")
      });
    }
  }
}
function instrumentMethod3(originalMethod, methodPath, context2, options) {
  const isSyncCreate = methodPath === CHATS_CREATE_METHOD;
  const run = (...args) => {
    const requestAttributes = extractRequestAttributes3(args, methodPath, context2);
    const model = requestAttributes[GEN_AI_REQUEST_MODEL_ATTRIBUTE] ?? "unknown";
    const operationName = getFinalOperationName(methodPath);
    return startSpan(
      {
        name: isSyncCreate ? `${operationName} ${model} create` : `${operationName} ${model}`,
        op: getSpanOperation2(methodPath),
        attributes: requestAttributes
      },
      (span) => {
        if (options.recordInputs && args[0] && typeof args[0] === "object") {
          addPrivateRequestAttributes2(span, args[0]);
        }
        return handleCallbackErrors(
          () => originalMethod.apply(context2, args),
          (error4) => {
            captureException(error4, {
              mechanism: { handled: false, type: "auto.ai.google_genai", data: { function: methodPath } }
            });
          },
          () => {
          },
          (result) => {
            if (!isSyncCreate) {
              addResponseAttributes3(span, result, options.recordOutputs);
            }
          }
        );
      }
    );
  };
  return run;
}
function createDeepProxy3(target, currentPath = "", options) {
  return new Proxy(target, {
    get: (t, prop, receiver) => {
      const value = Reflect.get(t, prop, receiver);
      const methodPath = buildMethodPath2(currentPath, String(prop));
      if (typeof value === "function" && shouldInstrument3(methodPath)) {
        if (methodPath === CHATS_CREATE_METHOD) {
          const instrumentedMethod = instrumentMethod3(value, methodPath, t, options);
          return function instrumentedAndProxiedCreate(...args) {
            const result = instrumentedMethod(...args);
            if (result && typeof result === "object") {
              return createDeepProxy3(result, CHAT_PATH, options);
            }
            return result;
          };
        }
        return instrumentMethod3(value, methodPath, t, options);
      }
      if (typeof value === "function") {
        return value.bind(t);
      }
      if (value && typeof value === "object") {
        return createDeepProxy3(value, methodPath, options);
      }
      return value;
    }
  });
}
function instrumentGoogleGenAIClient(client, options) {
  const sendDefaultPii = Boolean(getClient()?.getOptions().sendDefaultPii);
  const _options = {
    recordInputs: sendDefaultPii,
    recordOutputs: sendDefaultPii,
    ...options
  };
  return createDeepProxy3(client, "", _options);
}

