// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/vercel-ai/index.js
function addOriginToSpan(span, origin) {
  span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, origin);
}
function onVercelAiSpanStart(span) {
  const { data: attributes, description: name } = spanToJSON(span);
  if (!name) {
    return;
  }
  if (attributes[AI_TOOL_CALL_NAME_ATTRIBUTE] && attributes[AI_TOOL_CALL_ID_ATTRIBUTE] && name === "ai.toolCall") {
    processToolCallSpan(span, attributes);
    return;
  }
  const aiModelId = attributes[AI_MODEL_ID_ATTRIBUTE];
  const aiModelProvider = attributes[AI_MODEL_PROVIDER_ATTRIBUTE];
  if (typeof aiModelId !== "string" || typeof aiModelProvider !== "string" || !aiModelId || !aiModelProvider) {
    return;
  }
  processGenerateSpan(span, name, attributes);
}
function vercelAiEventProcessor(event) {
  if (event.type === "transaction" && event.spans) {
    const tokenAccumulator = /* @__PURE__ */ new Map();
    for (const span of event.spans) {
      processEndedVercelAiSpan(span);
      accumulateTokensForParent(span, tokenAccumulator);
    }
    for (const span of event.spans) {
      if (span.op !== "gen_ai.invoke_agent") {
        continue;
      }
      applyAccumulatedTokens(span, tokenAccumulator);
    }
    const trace2 = event.contexts?.trace;
    if (trace2 && trace2.op === "gen_ai.invoke_agent") {
      applyAccumulatedTokens(trace2, tokenAccumulator);
    }
  }
  return event;
}
function processEndedVercelAiSpan(span) {
  const { data: attributes, origin } = span;
  if (origin !== "auto.vercelai.otel") {
    return;
  }
  renameAttributeKey(attributes, AI_USAGE_COMPLETION_TOKENS_ATTRIBUTE, GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE2);
  renameAttributeKey(attributes, AI_USAGE_PROMPT_TOKENS_ATTRIBUTE, GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE2);
  if (typeof attributes[GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE2] === "number" && typeof attributes[GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE2] === "number") {
    attributes["gen_ai.usage.total_tokens"] = attributes[GEN_AI_USAGE_OUTPUT_TOKENS_ATTRIBUTE2] + attributes[GEN_AI_USAGE_INPUT_TOKENS_ATTRIBUTE2];
  }
  renameAttributeKey(attributes, AI_PROMPT_MESSAGES_ATTRIBUTE, "gen_ai.request.messages");
  renameAttributeKey(attributes, AI_RESPONSE_TEXT_ATTRIBUTE, "gen_ai.response.text");
  renameAttributeKey(attributes, AI_RESPONSE_TOOL_CALLS_ATTRIBUTE, "gen_ai.response.tool_calls");
  renameAttributeKey(attributes, AI_RESPONSE_OBJECT_ATTRIBUTE, "gen_ai.response.object");
  renameAttributeKey(attributes, AI_PROMPT_TOOLS_ATTRIBUTE, "gen_ai.request.available_tools");
  renameAttributeKey(attributes, AI_TOOL_CALL_ARGS_ATTRIBUTE, "gen_ai.tool.input");
  renameAttributeKey(attributes, AI_TOOL_CALL_RESULT_ATTRIBUTE, "gen_ai.tool.output");
  addProviderMetadataToAttributes(attributes);
  for (const key of Object.keys(attributes)) {
    if (key.startsWith("ai.")) {
      renameAttributeKey(attributes, key, `vercel.${key}`);
    }
  }
}
function renameAttributeKey(attributes, oldKey, newKey) {
  if (attributes[oldKey] != null) {
    attributes[newKey] = attributes[oldKey];
    delete attributes[oldKey];
  }
}
function processToolCallSpan(span, attributes) {
  addOriginToSpan(span, "auto.vercelai.otel");
  span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.execute_tool");
  renameAttributeKey(attributes, AI_TOOL_CALL_NAME_ATTRIBUTE, "gen_ai.tool.name");
  renameAttributeKey(attributes, AI_TOOL_CALL_ID_ATTRIBUTE, "gen_ai.tool.call.id");
  const toolCallId = attributes["gen_ai.tool.call.id"];
  if (typeof toolCallId === "string") {
    toolCallSpanMap.set(toolCallId, span);
  }
  if (!attributes["gen_ai.tool.type"]) {
    span.setAttribute("gen_ai.tool.type", "function");
  }
  const toolName = attributes["gen_ai.tool.name"];
  if (toolName) {
    span.updateName(`execute_tool ${toolName}`);
  }
}
function processGenerateSpan(span, name, attributes) {
  addOriginToSpan(span, "auto.vercelai.otel");
  const nameWthoutAi = name.replace("ai.", "");
  span.setAttribute("ai.pipeline.name", nameWthoutAi);
  span.updateName(nameWthoutAi);
  const functionId = attributes[AI_TELEMETRY_FUNCTION_ID_ATTRIBUTE];
  if (functionId && typeof functionId === "string") {
    span.updateName(`${nameWthoutAi} ${functionId}`);
    span.setAttribute("gen_ai.function_id", functionId);
  }
  if (attributes[AI_PROMPT_ATTRIBUTE]) {
    span.setAttribute("gen_ai.prompt", attributes[AI_PROMPT_ATTRIBUTE]);
  }
  if (attributes[AI_MODEL_ID_ATTRIBUTE] && !attributes[GEN_AI_RESPONSE_MODEL_ATTRIBUTE2]) {
    span.setAttribute(GEN_AI_RESPONSE_MODEL_ATTRIBUTE2, attributes[AI_MODEL_ID_ATTRIBUTE]);
  }
  span.setAttribute("ai.streaming", name.includes("stream"));
  if (name === "ai.generateText") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.invoke_agent");
    return;
  }
  if (name === "ai.generateText.doGenerate") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.generate_text");
    span.updateName(`generate_text ${attributes[AI_MODEL_ID_ATTRIBUTE]}`);
    return;
  }
  if (name === "ai.streamText") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.invoke_agent");
    return;
  }
  if (name === "ai.streamText.doStream") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.stream_text");
    span.updateName(`stream_text ${attributes[AI_MODEL_ID_ATTRIBUTE]}`);
    return;
  }
  if (name === "ai.generateObject") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.invoke_agent");
    return;
  }
  if (name === "ai.generateObject.doGenerate") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.generate_object");
    span.updateName(`generate_object ${attributes[AI_MODEL_ID_ATTRIBUTE]}`);
    return;
  }
  if (name === "ai.streamObject") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.invoke_agent");
    return;
  }
  if (name === "ai.streamObject.doStream") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.stream_object");
    span.updateName(`stream_object ${attributes[AI_MODEL_ID_ATTRIBUTE]}`);
    return;
  }
  if (name === "ai.embed") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.invoke_agent");
    return;
  }
  if (name === "ai.embed.doEmbed") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.embed");
    span.updateName(`embed ${attributes[AI_MODEL_ID_ATTRIBUTE]}`);
    return;
  }
  if (name === "ai.embedMany") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.invoke_agent");
    return;
  }
  if (name === "ai.embedMany.doEmbed") {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "gen_ai.embed_many");
    span.updateName(`embed_many ${attributes[AI_MODEL_ID_ATTRIBUTE]}`);
    return;
  }
  if (name.startsWith("ai.stream")) {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, "ai.run");
    return;
  }
}
function addVercelAiProcessors(client) {
  client.on("spanStart", onVercelAiSpanStart);
  client.addEventProcessor(Object.assign(vercelAiEventProcessor, { id: "VercelAiEventProcessor" }));
}
function addProviderMetadataToAttributes(attributes) {
  const providerMetadata = attributes[AI_RESPONSE_PROVIDER_METADATA_ATTRIBUTE];
  if (providerMetadata) {
    try {
      const providerMetadataObject = JSON.parse(providerMetadata);
      if (providerMetadataObject.openai) {
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cached",
          providerMetadataObject.openai.cachedPromptTokens
        );
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.output_tokens.reasoning",
          providerMetadataObject.openai.reasoningTokens
        );
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.output_tokens.prediction_accepted",
          providerMetadataObject.openai.acceptedPredictionTokens
        );
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.output_tokens.prediction_rejected",
          providerMetadataObject.openai.rejectedPredictionTokens
        );
        setAttributeIfDefined(attributes, "gen_ai.conversation.id", providerMetadataObject.openai.responseId);
      }
      if (providerMetadataObject.anthropic) {
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cached",
          providerMetadataObject.anthropic.cacheReadInputTokens
        );
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cache_write",
          providerMetadataObject.anthropic.cacheCreationInputTokens
        );
      }
      if (providerMetadataObject.bedrock?.usage) {
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cached",
          providerMetadataObject.bedrock.usage.cacheReadInputTokens
        );
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cache_write",
          providerMetadataObject.bedrock.usage.cacheWriteInputTokens
        );
      }
      if (providerMetadataObject.deepseek) {
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cached",
          providerMetadataObject.deepseek.promptCacheHitTokens
        );
        setAttributeIfDefined(
          attributes,
          "gen_ai.usage.input_tokens.cache_miss",
          providerMetadataObject.deepseek.promptCacheMissTokens
        );
      }
    } catch {
    }
  }
}
function setAttributeIfDefined(attributes, key, value) {
  if (value != null) {
    attributes[key] = value;
  }
}

