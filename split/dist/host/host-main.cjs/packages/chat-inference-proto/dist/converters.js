// ../packages/chat-inference-proto/dist/converters.js
function applyToolCallArgs(tc, args, explicitRawToolCallArgs) {
  const isJsonObject4 = typeof args === "object" && args !== null && !Array.isArray(args);
  if (isJsonObject4) {
    tc.args = Struct.fromJson(args);
    if (explicitRawToolCallArgs !== void 0) {
      tc.rawToolCallArgs = explicitRawToolCallArgs;
    }
    return;
  }
  const rawText = typeof args === "string" ? args : JSON.stringify(args);
  if (rawText === void 0) {
    throw new Error(`cannot represent tool call arguments of type ${typeof args} as a JSON object or raw text`);
  }
  tc.rawToolCallArgs = explicitRawToolCallArgs !== null && explicitRawToolCallArgs !== void 0 ? explicitRawToolCallArgs : rawText;
}
function toolCallArgsFromProto(tc) {
  var _a21;
  var _b2, _c2;
  return (_c2 = (_b2 = (_a21 = tc.args) === null || _a21 === void 0 ? void 0 : _a21.toJson()) !== null && _b2 !== void 0 ? _b2 : tc.rawToolCallArgs) !== null && _c2 !== void 0 ? _c2 : {};
}
function coreMessageToProto(msg) {
  var _a21, _b2;
  const protoMsg = new InferenceCoreMessage();
  protoMsg.role = roleToProto(msg.role);
  if (msg.role === "user") {
    if (typeof msg.content === "string") {
      protoMsg.content = { case: "text", value: msg.content };
    } else if (Array.isArray(msg.content)) {
      const parts = new InferenceContentParts();
      parts.parts = msg.content.map((p2) => userContentPartToProto(p2));
      protoMsg.content = { case: "parts", value: parts };
    }
  } else if (msg.role === "assistant") {
    const responsesMetadata = getResponsesMetadataFromProviderOptions(msg);
    if (responsesMetadata.modelProviderMessageId !== void 0) {
      protoMsg.modelProviderMessageId = responsesMetadata.modelProviderMessageId;
    }
    if (typeof responsesMetadata.openaiPhase === "string") {
      protoMsg.openaiPhase = responsesMetadata.openaiPhase;
    } else if (responsesMetadata.openaiPhase === null) {
      protoMsg.openaiPhaseNull = true;
    }
    if (typeof msg.content === "string") {
      protoMsg.content = { case: "text", value: msg.content };
    } else if (Array.isArray(msg.content)) {
      const textParts = [];
      for (const part of msg.content) {
        if (part.type === "text") {
          textParts.push(part.text);
        } else if (part.type === "tool-call") {
          const toolCallPart = part;
          const tc = new InferenceToolCall();
          tc.toolCallId = part.toolCallId;
          tc.toolName = part.toolName;
          const rawToolCallArgs = (_b2 = (_a21 = toolCallPart.providerOptions) === null || _a21 === void 0 ? void 0 : _a21.cursor) === null || _b2 === void 0 ? void 0 : _b2.rawToolCallArgs;
          applyToolCallArgs(tc, part.args, typeof rawToolCallArgs === "string" ? rawToolCallArgs : void 0);
          protoMsg.toolCalls.push(tc);
        } else if (part.type === "reasoning") {
          const reasoningPart = part;
          protoMsg.reasoningParts.push(new InferenceReasoningPart({
            isRedacted: false,
            text: reasoningPart.text,
            signature: reasoningPart.signature,
            modelName: getCursorModelName(reasoningPart)
          }));
        } else if (part.type === "redacted-reasoning") {
          const reasoningPart = part;
          protoMsg.reasoningParts.push(new InferenceReasoningPart({
            isRedacted: true,
            redactedData: reasoningPart.data,
            modelName: getCursorModelName(reasoningPart)
          }));
        }
      }
      if (textParts.length > 0) {
        protoMsg.content = { case: "text", value: textParts.join("") };
      }
    }
  } else if (msg.role === "tool") {
    if (Array.isArray(msg.content)) {
      const toolResultContent = new InferenceToolResultContent();
      toolResultContent.parts = msg.content.filter((part) => part.type === "tool-result").map((part) => {
        const protoPart = new InferenceToolResultPart();
        protoPart.toolCallId = part.toolCallId;
        protoPart.toolName = part.toolName;
        if (part.result !== void 0) {
          protoPart.result = Value.fromJson(typeof part.result === "string" ? part.result : JSON.parse(JSON.stringify(part.result)));
        }
        if (part.isError) {
          protoPart.isError = true;
        }
        if (part.experimental_content !== void 0 && part.experimental_content.length > 0) {
          protoPart.experimentalContent = toolResultExperimentalContentToProto(part.experimental_content);
        }
        protoPart.providerOptions = providerOptionsToProto(part.providerOptions);
        return protoPart;
      });
      protoMsg.content = { case: "toolContent", value: toolResultContent };
    }
  } else if (msg.role === "system") {
    protoMsg.content = { case: "text", value: msg.content };
  }
  return protoMsg;
}
function getResponsesMetadataFromProviderOptions(msg) {
  var _a21;
  const cursorOptions = (_a21 = msg.providerOptions) === null || _a21 === void 0 ? void 0 : _a21.cursor;
  const modelProviderMessageId = cursorOptions === null || cursorOptions === void 0 ? void 0 : cursorOptions.modelProviderMessageId;
  const openaiPhase = cursorOptions === null || cursorOptions === void 0 ? void 0 : cursorOptions.openaiPhase;
  return {
    modelProviderMessageId: typeof modelProviderMessageId === "string" ? modelProviderMessageId : void 0,
    openaiPhase: typeof openaiPhase === "string" || openaiPhase === null ? openaiPhase : void 0
  };
}
function roleToProto(role) {
  switch (role) {
    case "user":
      return InferenceMessageRole.USER;
    case "assistant":
      return InferenceMessageRole.ASSISTANT;
    case "tool":
      return InferenceMessageRole.TOOL;
    case "system":
      return InferenceMessageRole.SYSTEM;
    default:
      return InferenceMessageRole.UNSPECIFIED;
  }
}
function cursorOptionsToProto(cursor) {
  if (!cursor || typeof cursor !== "object") {
    return void 0;
  }
  const protoCursor = new InferenceCursorOptions();
  let hasOptions = false;
  if (typeof cursor.imageDescription === "string" && cursor.imageDescription.length > 0) {
    protoCursor.imageDescription = cursor.imageDescription;
    hasOptions = true;
  }
  if (cursor.imageDescriptions !== null && typeof cursor.imageDescriptions === "object") {
    for (const [key, value] of Object.entries(cursor.imageDescriptions)) {
      const index = Number(key);
      if (Number.isInteger(index) && index >= 0 && typeof value === "string" && value.length > 0) {
        protoCursor.imageDescriptions[index] = value;
        hasOptions = true;
      }
    }
  }
  return hasOptions ? protoCursor : void 0;
}
function providerOptionsToProto(options2) {
  var _a21;
  if (!options2 || typeof options2 !== "object") {
    return void 0;
  }
  const opts = options2;
  const protoOptions = new InferenceProviderOptions();
  let hasOptions = false;
  if ((_a21 = opts.anthropic) === null || _a21 === void 0 ? void 0 : _a21.cacheControl) {
    const anthropicOptions = new InferenceAnthropicOptions();
    const cacheControl = new InferenceCacheControl();
    cacheControl.type = opts.anthropic.cacheControl.type;
    anthropicOptions.cacheControl = cacheControl;
    protoOptions.anthropic = anthropicOptions;
    hasOptions = true;
  }
  const cursorOptions = cursorOptionsToProto(opts.cursor);
  if (cursorOptions !== void 0) {
    protoOptions.cursor = cursorOptions;
    hasOptions = true;
  }
  return hasOptions ? protoOptions : void 0;
}
function imageBytesToDataUrl(bytes, mimeType) {
  const mime2 = typeof mimeType === "string" && mimeType.trim() !== "" ? mimeType : DEFAULT_IMAGE_MIME_TYPE;
  return `data:${mime2};base64,${Buffer.from(bytes).toString("base64")}`;
}
function userContentPartToProto(part) {
  var _a21;
  const protoPart = new InferenceContentPart();
  if (part.type === "text") {
    const textPart = new InferenceTextPart();
    textPart.text = part.text;
    textPart.providerOptions = providerOptionsToProto(part.providerOptions);
    protoPart.part = { case: "text", value: textPart };
  } else if (part.type === "image") {
    const imagePart = new InferenceImagePart();
    const image2 = part.image;
    if (typeof image2 === "string") {
      imagePart.data = image2;
    } else if (image2 instanceof URL) {
      imagePart.data = image2.toString();
    } else if (image2 instanceof Uint8Array) {
      imagePart.data = imageBytesToDataUrl(image2, part.mimeType);
    } else if (image2 instanceof ArrayBuffer) {
      imagePart.data = imageBytesToDataUrl(new Uint8Array(image2), part.mimeType);
    }
    imagePart.mimeType = part.mimeType;
    imagePart.providerOptions = providerOptionsToProto(part.providerOptions);
    protoPart.part = { case: "image", value: imagePart };
  } else if (part.type === "file") {
    const textPart = new InferenceTextPart();
    textPart.text = `[File: ${(_a21 = part.name) !== null && _a21 !== void 0 ? _a21 : "unnamed"}]`;
    protoPart.part = { case: "text", value: textPart };
  } else {
    const textPart = new InferenceTextPart();
    textPart.text = "";
    protoPart.part = { case: "text", value: textPart };
  }
  return protoPart;
}
function toolResultExperimentalContentToProto(content) {
  return content.map((item) => {
    const protoPart = new InferenceContentPart();
    if (item.type === "image") {
      protoPart.part = {
        case: "image",
        value: new InferenceImagePart({
          data: item.data,
          mimeType: item.mimeType
        })
      };
    } else {
      protoPart.part = {
        case: "text",
        value: new InferenceTextPart({ text: item.text })
      };
    }
    return protoPart;
  });
}
function agentToolToProto(tool) {
  const protoTool = new InferenceAgentTool();
  protoTool.name = tool.name;
  protoTool.description = tool.description;
  protoTool.parameters = Struct.fromJsonString(JSON.stringify(tool.parameters));
  if (tool.customToolFormat) {
    const customFormat = new InferenceCustomToolFormat();
    customFormat.type = tool.customToolFormat.type;
    customFormat.definition = tool.customToolFormat.definition;
    customFormat.syntax = tool.customToolFormat.syntax;
    protoTool.customToolFormat = customFormat;
  }
  return protoTool;
}
function namedProviderDefinedToolToProto(tool) {
  const protoTool = new InferenceNamedProviderDefinedTool();
  protoTool.name = tool.name;
  protoTool.id = tool.id;
  protoTool.type = tool.type;
  if (tool.options) {
    protoTool.options = Struct.fromJson(tool.options);
  }
  return protoTool;
}
function protoStreamErrorToError(protoError) {
  var _a21;
  if (protoError.errorType === InferenceStreamErrorType.INPUT_TOKEN_LIMIT || protoError.isInputTokenLimitError) {
    return new InputTokenLimitError(protoError.message);
  }
  if (protoError.errorType === InferenceStreamErrorType.OUTPUT_TOKEN_LIMIT || protoError.isOutputTokenLimitError) {
    return new OutputTokensLimitExceededError(protoError.message);
  }
  return (_a21 = classifyTokenLimitErrorFromMessage(protoError.message)) !== null && _a21 !== void 0 ? _a21 : new Error(protoError.message);
}
function buildStreamRequest(options2) {
  var _a21;
  const { messages, requestedModel, tools, providerDefinedTools, modelConfig, invocationId, conversationId, automationId, inferenceReason, acceptedUnadvertisedToolNames } = options2;
  const request3 = new InferenceStreamRequest();
  request3.messages = messages.map(coreMessageToProto);
  request3.tools = (tools !== null && tools !== void 0 ? tools : []).map(agentToolToProto);
  request3.providerDefinedTools = (providerDefinedTools !== null && providerDefinedTools !== void 0 ? providerDefinedTools : []).map(namedProviderDefinedToolToProto);
  request3.acceptedUnadvertisedToolNames = [
    ...acceptedUnadvertisedToolNames !== null && acceptedUnadvertisedToolNames !== void 0 ? acceptedUnadvertisedToolNames : []
  ];
  request3.requestedModel = new InferenceRequestedModel({
    modelId: requestedModel.modelId,
    maxMode: requestedModel.maxMode,
    parameters: requestedModel.parameters.map((parameter) => new InferenceModelParameterValue({
      id: parameter.id,
      value: parameter.value
    })),
    builtInModel: requestedModel.builtInModel,
    isVariantStringRepresentation: requestedModel.isVariantStringRepresentation
  });
  if (invocationId) {
    request3.invocationId = invocationId;
  }
  if (conversationId) {
    request3.conversationId = conversationId;
  }
  if (automationId) {
    request3.automationId = automationId;
  }
  if (inferenceReason) {
    request3.inferenceReason = inferenceReason;
  }
  if (modelConfig) {
    const config3 = new InferenceModelConfig();
    config3.maxTokens = modelConfig.maxTokens;
    config3.temperature = modelConfig.temperature;
    config3.topP = modelConfig.topP;
    config3.stopSequences = (_a21 = modelConfig.stopSequences) !== null && _a21 !== void 0 ? _a21 : [];
    request3.modelConfig = config3;
  }
  return request3;
}
var DEFAULT_IMAGE_MIME_TYPE;
var init_converters = __esm({
  "../packages/chat-inference-proto/dist/converters.js"() {
    "use strict";
    init_dist9();
    init_inference_pb();
    init_esm();
    init_cursorModelProviderOptions();
    DEFAULT_IMAGE_MIME_TYPE = "image/png";
  }
});

