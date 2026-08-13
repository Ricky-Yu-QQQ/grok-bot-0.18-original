// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@ai-sdk+ui-utils@1.2.11_zod@3.25.76/node_modules/@ai-sdk/ui-utils/dist/index.mjs
function fixJson(input) {
  const stack = ["ROOT"];
  let lastValidIndex = -1;
  let literalStart = null;
  function processValueStart(char, i, swapState) {
    {
      switch (char) {
        case '"': {
          lastValidIndex = i;
          stack.pop();
          stack.push(swapState);
          stack.push("INSIDE_STRING");
          break;
        }
        case "f":
        case "t":
        case "n": {
          lastValidIndex = i;
          literalStart = i;
          stack.pop();
          stack.push(swapState);
          stack.push("INSIDE_LITERAL");
          break;
        }
        case "-": {
          stack.pop();
          stack.push(swapState);
          stack.push("INSIDE_NUMBER");
          break;
        }
        case "0":
        case "1":
        case "2":
        case "3":
        case "4":
        case "5":
        case "6":
        case "7":
        case "8":
        case "9": {
          lastValidIndex = i;
          stack.pop();
          stack.push(swapState);
          stack.push("INSIDE_NUMBER");
          break;
        }
        case "{": {
          lastValidIndex = i;
          stack.pop();
          stack.push(swapState);
          stack.push("INSIDE_OBJECT_START");
          break;
        }
        case "[": {
          lastValidIndex = i;
          stack.pop();
          stack.push(swapState);
          stack.push("INSIDE_ARRAY_START");
          break;
        }
      }
    }
  }
  function processAfterObjectValue(char, i) {
    switch (char) {
      case ",": {
        stack.pop();
        stack.push("INSIDE_OBJECT_AFTER_COMMA");
        break;
      }
      case "}": {
        lastValidIndex = i;
        stack.pop();
        break;
      }
    }
  }
  function processAfterArrayValue(char, i) {
    switch (char) {
      case ",": {
        stack.pop();
        stack.push("INSIDE_ARRAY_AFTER_COMMA");
        break;
      }
      case "]": {
        lastValidIndex = i;
        stack.pop();
        break;
      }
    }
  }
  for (let i = 0; i < input.length; i++) {
    const char = input[i];
    const currentState = stack[stack.length - 1];
    switch (currentState) {
      case "ROOT":
        processValueStart(char, i, "FINISH");
        break;
      case "INSIDE_OBJECT_START": {
        switch (char) {
          case '"': {
            stack.pop();
            stack.push("INSIDE_OBJECT_KEY");
            break;
          }
          case "}": {
            lastValidIndex = i;
            stack.pop();
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_AFTER_COMMA": {
        switch (char) {
          case '"': {
            stack.pop();
            stack.push("INSIDE_OBJECT_KEY");
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_KEY": {
        switch (char) {
          case '"': {
            stack.pop();
            stack.push("INSIDE_OBJECT_AFTER_KEY");
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_AFTER_KEY": {
        switch (char) {
          case ":": {
            stack.pop();
            stack.push("INSIDE_OBJECT_BEFORE_VALUE");
            break;
          }
        }
        break;
      }
      case "INSIDE_OBJECT_BEFORE_VALUE": {
        processValueStart(char, i, "INSIDE_OBJECT_AFTER_VALUE");
        break;
      }
      case "INSIDE_OBJECT_AFTER_VALUE": {
        processAfterObjectValue(char, i);
        break;
      }
      case "INSIDE_STRING": {
        switch (char) {
          case '"': {
            stack.pop();
            lastValidIndex = i;
            break;
          }
          case "\\": {
            stack.push("INSIDE_STRING_ESCAPE");
            break;
          }
          default: {
            lastValidIndex = i;
          }
        }
        break;
      }
      case "INSIDE_ARRAY_START": {
        switch (char) {
          case "]": {
            lastValidIndex = i;
            stack.pop();
            break;
          }
          default: {
            lastValidIndex = i;
            processValueStart(char, i, "INSIDE_ARRAY_AFTER_VALUE");
            break;
          }
        }
        break;
      }
      case "INSIDE_ARRAY_AFTER_VALUE": {
        switch (char) {
          case ",": {
            stack.pop();
            stack.push("INSIDE_ARRAY_AFTER_COMMA");
            break;
          }
          case "]": {
            lastValidIndex = i;
            stack.pop();
            break;
          }
          default: {
            lastValidIndex = i;
            break;
          }
        }
        break;
      }
      case "INSIDE_ARRAY_AFTER_COMMA": {
        processValueStart(char, i, "INSIDE_ARRAY_AFTER_VALUE");
        break;
      }
      case "INSIDE_STRING_ESCAPE": {
        stack.pop();
        lastValidIndex = i;
        break;
      }
      case "INSIDE_NUMBER": {
        switch (char) {
          case "0":
          case "1":
          case "2":
          case "3":
          case "4":
          case "5":
          case "6":
          case "7":
          case "8":
          case "9": {
            lastValidIndex = i;
            break;
          }
          case "e":
          case "E":
          case "-":
          case ".": {
            break;
          }
          case ",": {
            stack.pop();
            if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") {
              processAfterArrayValue(char, i);
            }
            if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") {
              processAfterObjectValue(char, i);
            }
            break;
          }
          case "}": {
            stack.pop();
            if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") {
              processAfterObjectValue(char, i);
            }
            break;
          }
          case "]": {
            stack.pop();
            if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") {
              processAfterArrayValue(char, i);
            }
            break;
          }
          default: {
            stack.pop();
            break;
          }
        }
        break;
      }
      case "INSIDE_LITERAL": {
        const partialLiteral = input.substring(literalStart, i + 1);
        if (!"false".startsWith(partialLiteral) && !"true".startsWith(partialLiteral) && !"null".startsWith(partialLiteral)) {
          stack.pop();
          if (stack[stack.length - 1] === "INSIDE_OBJECT_AFTER_VALUE") {
            processAfterObjectValue(char, i);
          } else if (stack[stack.length - 1] === "INSIDE_ARRAY_AFTER_VALUE") {
            processAfterArrayValue(char, i);
          }
        } else {
          lastValidIndex = i;
        }
        break;
      }
    }
  }
  let result = input.slice(0, lastValidIndex + 1);
  for (let i = stack.length - 1; i >= 0; i--) {
    const state = stack[i];
    switch (state) {
      case "INSIDE_STRING": {
        result += '"';
        break;
      }
      case "INSIDE_OBJECT_KEY":
      case "INSIDE_OBJECT_AFTER_KEY":
      case "INSIDE_OBJECT_AFTER_COMMA":
      case "INSIDE_OBJECT_START":
      case "INSIDE_OBJECT_BEFORE_VALUE":
      case "INSIDE_OBJECT_AFTER_VALUE": {
        result += "}";
        break;
      }
      case "INSIDE_ARRAY_START":
      case "INSIDE_ARRAY_AFTER_COMMA":
      case "INSIDE_ARRAY_AFTER_VALUE": {
        result += "]";
        break;
      }
      case "INSIDE_LITERAL": {
        const partialLiteral = input.substring(literalStart, input.length);
        if ("true".startsWith(partialLiteral)) {
          result += "true".slice(partialLiteral.length);
        } else if ("false".startsWith(partialLiteral)) {
          result += "false".slice(partialLiteral.length);
        } else if ("null".startsWith(partialLiteral)) {
          result += "null".slice(partialLiteral.length);
        }
      }
    }
  }
  return result;
}
function parsePartialJson(jsonText) {
  if (jsonText === void 0) {
    return { value: void 0, state: "undefined-input" };
  }
  let result = safeParseJSON({ text: jsonText });
  if (result.success) {
    return { value: result.value, state: "successful-parse" };
  }
  result = safeParseJSON({ text: fixJson(jsonText) });
  if (result.success) {
    return { value: result.value, state: "repaired-parse" };
  }
  return { value: void 0, state: "failed-parse" };
}
function formatDataStreamPart(type2, value) {
  const streamPart = dataStreamParts.find((part) => part.name === type2);
  if (!streamPart) {
    throw new Error(`Invalid stream part type: ${type2}`);
  }
  return `${streamPart.code}:${JSON.stringify(value)}
`;
}
function zodSchema(zodSchema2, options2) {
  var _a21;
  const useReferences = (_a21 = options2 == null ? void 0 : options2.useReferences) != null ? _a21 : false;
  return jsonSchema(
    esm_default(zodSchema2, {
      $refStrategy: useReferences ? "root" : "none",
      target: "jsonSchema7"
      // note: openai mode breaks various gemini conversions
    }),
    {
      validate: (value) => {
        const result = zodSchema2.safeParse(value);
        return result.success ? { success: true, value: result.data } : { success: false, error: result.error };
      }
    }
  );
}
function jsonSchema(jsonSchema2, {
  validate
} = {}) {
  return {
    [schemaSymbol]: true,
    _type: void 0,
    // should never be used directly
    [validatorSymbol]: true,
    jsonSchema: jsonSchema2,
    validate
  };
}
function isSchema(value) {
  return typeof value === "object" && value !== null && schemaSymbol in value && value[schemaSymbol] === true && "jsonSchema" in value && "validate" in value;
}
function asSchema(schema2) {
  return isSchema(schema2) ? schema2 : zodSchema(schema2);
}
var textStreamPart, errorStreamPart, assistantMessageStreamPart, assistantControlDataStreamPart, dataMessageStreamPart, assistantStreamParts, assistantStreamPartsByCode, StreamStringPrefixes, validCodes, textStreamPart2, dataStreamPart, errorStreamPart2, messageAnnotationsStreamPart, toolCallStreamPart, toolResultStreamPart, toolCallStreamingStartStreamPart, toolCallDeltaStreamPart, finishMessageStreamPart, finishStepStreamPart, startStepStreamPart, reasoningStreamPart, sourcePart, redactedReasoningStreamPart, reasoningSignatureStreamPart, fileStreamPart, dataStreamParts, dataStreamPartsByCode, DataStreamStringPrefixes, validCodes2, NEWLINE, NEWLINE2, schemaSymbol;
var init_dist4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@ai-sdk+ui-utils@1.2.11_zod@3.25.76/node_modules/@ai-sdk/ui-utils/dist/index.mjs"() {
    init_dist3();
    init_dist3();
    init_esm3();
    textStreamPart = {
      code: "0",
      name: "text",
      parse: (value) => {
        if (typeof value !== "string") {
          throw new Error('"text" parts expect a string value.');
        }
        return { type: "text", value };
      }
    };
    errorStreamPart = {
      code: "3",
      name: "error",
      parse: (value) => {
        if (typeof value !== "string") {
          throw new Error('"error" parts expect a string value.');
        }
        return { type: "error", value };
      }
    };
    assistantMessageStreamPart = {
      code: "4",
      name: "assistant_message",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("id" in value) || !("role" in value) || !("content" in value) || typeof value.id !== "string" || typeof value.role !== "string" || value.role !== "assistant" || !Array.isArray(value.content) || !value.content.every(
          (item) => item != null && typeof item === "object" && "type" in item && item.type === "text" && "text" in item && item.text != null && typeof item.text === "object" && "value" in item.text && typeof item.text.value === "string"
        )) {
          throw new Error(
            '"assistant_message" parts expect an object with an "id", "role", and "content" property.'
          );
        }
        return {
          type: "assistant_message",
          value
        };
      }
    };
    assistantControlDataStreamPart = {
      code: "5",
      name: "assistant_control_data",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("threadId" in value) || !("messageId" in value) || typeof value.threadId !== "string" || typeof value.messageId !== "string") {
          throw new Error(
            '"assistant_control_data" parts expect an object with a "threadId" and "messageId" property.'
          );
        }
        return {
          type: "assistant_control_data",
          value: {
            threadId: value.threadId,
            messageId: value.messageId
          }
        };
      }
    };
    dataMessageStreamPart = {
      code: "6",
      name: "data_message",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("role" in value) || !("data" in value) || typeof value.role !== "string" || value.role !== "data") {
          throw new Error(
            '"data_message" parts expect an object with a "role" and "data" property.'
          );
        }
        return {
          type: "data_message",
          value
        };
      }
    };
    assistantStreamParts = [
      textStreamPart,
      errorStreamPart,
      assistantMessageStreamPart,
      assistantControlDataStreamPart,
      dataMessageStreamPart
    ];
    assistantStreamPartsByCode = {
      [textStreamPart.code]: textStreamPart,
      [errorStreamPart.code]: errorStreamPart,
      [assistantMessageStreamPart.code]: assistantMessageStreamPart,
      [assistantControlDataStreamPart.code]: assistantControlDataStreamPart,
      [dataMessageStreamPart.code]: dataMessageStreamPart
    };
    StreamStringPrefixes = {
      [textStreamPart.name]: textStreamPart.code,
      [errorStreamPart.name]: errorStreamPart.code,
      [assistantMessageStreamPart.name]: assistantMessageStreamPart.code,
      [assistantControlDataStreamPart.name]: assistantControlDataStreamPart.code,
      [dataMessageStreamPart.name]: dataMessageStreamPart.code
    };
    validCodes = assistantStreamParts.map((part) => part.code);
    textStreamPart2 = {
      code: "0",
      name: "text",
      parse: (value) => {
        if (typeof value !== "string") {
          throw new Error('"text" parts expect a string value.');
        }
        return { type: "text", value };
      }
    };
    dataStreamPart = {
      code: "2",
      name: "data",
      parse: (value) => {
        if (!Array.isArray(value)) {
          throw new Error('"data" parts expect an array value.');
        }
        return { type: "data", value };
      }
    };
    errorStreamPart2 = {
      code: "3",
      name: "error",
      parse: (value) => {
        if (typeof value !== "string") {
          throw new Error('"error" parts expect a string value.');
        }
        return { type: "error", value };
      }
    };
    messageAnnotationsStreamPart = {
      code: "8",
      name: "message_annotations",
      parse: (value) => {
        if (!Array.isArray(value)) {
          throw new Error('"message_annotations" parts expect an array value.');
        }
        return { type: "message_annotations", value };
      }
    };
    toolCallStreamPart = {
      code: "9",
      name: "tool_call",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("toolName" in value) || typeof value.toolName !== "string" || !("args" in value) || typeof value.args !== "object") {
          throw new Error(
            '"tool_call" parts expect an object with a "toolCallId", "toolName", and "args" property.'
          );
        }
        return {
          type: "tool_call",
          value
        };
      }
    };
    toolResultStreamPart = {
      code: "a",
      name: "tool_result",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("result" in value)) {
          throw new Error(
            '"tool_result" parts expect an object with a "toolCallId" and a "result" property.'
          );
        }
        return {
          type: "tool_result",
          value
        };
      }
    };
    toolCallStreamingStartStreamPart = {
      code: "b",
      name: "tool_call_streaming_start",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("toolName" in value) || typeof value.toolName !== "string") {
          throw new Error(
            '"tool_call_streaming_start" parts expect an object with a "toolCallId" and "toolName" property.'
          );
        }
        return {
          type: "tool_call_streaming_start",
          value
        };
      }
    };
    toolCallDeltaStreamPart = {
      code: "c",
      name: "tool_call_delta",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("toolCallId" in value) || typeof value.toolCallId !== "string" || !("argsTextDelta" in value) || typeof value.argsTextDelta !== "string") {
          throw new Error(
            '"tool_call_delta" parts expect an object with a "toolCallId" and "argsTextDelta" property.'
          );
        }
        return {
          type: "tool_call_delta",
          value
        };
      }
    };
    finishMessageStreamPart = {
      code: "d",
      name: "finish_message",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("finishReason" in value) || typeof value.finishReason !== "string") {
          throw new Error(
            '"finish_message" parts expect an object with a "finishReason" property.'
          );
        }
        const result = {
          finishReason: value.finishReason
        };
        if ("usage" in value && value.usage != null && typeof value.usage === "object" && "promptTokens" in value.usage && "completionTokens" in value.usage) {
          result.usage = {
            promptTokens: typeof value.usage.promptTokens === "number" ? value.usage.promptTokens : Number.NaN,
            completionTokens: typeof value.usage.completionTokens === "number" ? value.usage.completionTokens : Number.NaN
          };
        }
        return {
          type: "finish_message",
          value: result
        };
      }
    };
    finishStepStreamPart = {
      code: "e",
      name: "finish_step",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("finishReason" in value) || typeof value.finishReason !== "string") {
          throw new Error(
            '"finish_step" parts expect an object with a "finishReason" property.'
          );
        }
        const result = {
          finishReason: value.finishReason,
          isContinued: false
        };
        if ("usage" in value && value.usage != null && typeof value.usage === "object" && "promptTokens" in value.usage && "completionTokens" in value.usage) {
          result.usage = {
            promptTokens: typeof value.usage.promptTokens === "number" ? value.usage.promptTokens : Number.NaN,
            completionTokens: typeof value.usage.completionTokens === "number" ? value.usage.completionTokens : Number.NaN
          };
        }
        if ("isContinued" in value && typeof value.isContinued === "boolean") {
          result.isContinued = value.isContinued;
        }
        return {
          type: "finish_step",
          value: result
        };
      }
    };
    startStepStreamPart = {
      code: "f",
      name: "start_step",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("messageId" in value) || typeof value.messageId !== "string") {
          throw new Error(
            '"start_step" parts expect an object with an "id" property.'
          );
        }
        return {
          type: "start_step",
          value: {
            messageId: value.messageId
          }
        };
      }
    };
    reasoningStreamPart = {
      code: "g",
      name: "reasoning",
      parse: (value) => {
        if (typeof value !== "string") {
          throw new Error('"reasoning" parts expect a string value.');
        }
        return { type: "reasoning", value };
      }
    };
    sourcePart = {
      code: "h",
      name: "source",
      parse: (value) => {
        if (value == null || typeof value !== "object") {
          throw new Error('"source" parts expect a Source object.');
        }
        return {
          type: "source",
          value
        };
      }
    };
    redactedReasoningStreamPart = {
      code: "i",
      name: "redacted_reasoning",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("data" in value) || typeof value.data !== "string") {
          throw new Error(
            '"redacted_reasoning" parts expect an object with a "data" property.'
          );
        }
        return { type: "redacted_reasoning", value: { data: value.data } };
      }
    };
    reasoningSignatureStreamPart = {
      code: "j",
      name: "reasoning_signature",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("signature" in value) || typeof value.signature !== "string") {
          throw new Error(
            '"reasoning_signature" parts expect an object with a "signature" property.'
          );
        }
        return {
          type: "reasoning_signature",
          value: { signature: value.signature }
        };
      }
    };
    fileStreamPart = {
      code: "k",
      name: "file",
      parse: (value) => {
        if (value == null || typeof value !== "object" || !("data" in value) || typeof value.data !== "string" || !("mimeType" in value) || typeof value.mimeType !== "string") {
          throw new Error(
            '"file" parts expect an object with a "data" and "mimeType" property.'
          );
        }
        return { type: "file", value };
      }
    };
    dataStreamParts = [
      textStreamPart2,
      dataStreamPart,
      errorStreamPart2,
      messageAnnotationsStreamPart,
      toolCallStreamPart,
      toolResultStreamPart,
      toolCallStreamingStartStreamPart,
      toolCallDeltaStreamPart,
      finishMessageStreamPart,
      finishStepStreamPart,
      startStepStreamPart,
      reasoningStreamPart,
      sourcePart,
      redactedReasoningStreamPart,
      reasoningSignatureStreamPart,
      fileStreamPart
    ];
    dataStreamPartsByCode = Object.fromEntries(
      dataStreamParts.map((part) => [part.code, part])
    );
    DataStreamStringPrefixes = Object.fromEntries(
      dataStreamParts.map((part) => [part.name, part.code])
    );
    validCodes2 = dataStreamParts.map((part) => part.code);
    NEWLINE = "\n".charCodeAt(0);
    NEWLINE2 = "\n".charCodeAt(0);
    schemaSymbol = /* @__PURE__ */ Symbol.for("vercel.ai.schema");
  }
});

