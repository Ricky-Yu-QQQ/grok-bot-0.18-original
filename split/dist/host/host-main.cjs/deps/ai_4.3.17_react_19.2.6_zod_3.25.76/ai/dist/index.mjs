// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/ai@4.3.17_react@19.2.6_zod@3.25.76/node_modules/ai/dist/index.mjs
function prepareResponseHeaders(headers, {
  contentType,
  dataStreamVersion
}) {
  const responseHeaders = new Headers(headers != null ? headers : {});
  if (!responseHeaders.has("Content-Type")) {
    responseHeaders.set("Content-Type", contentType);
  }
  if (dataStreamVersion !== void 0) {
    responseHeaders.set("X-Vercel-AI-Data-Stream", dataStreamVersion);
  }
  return responseHeaders;
}
function injectJsonInstruction({
  prompt,
  schema: schema2,
  schemaPrefix = schema2 != null ? DEFAULT_SCHEMA_PREFIX : void 0,
  schemaSuffix = schema2 != null ? DEFAULT_SCHEMA_SUFFIX : DEFAULT_GENERIC_SUFFIX
}) {
  return [
    prompt != null && prompt.length > 0 ? prompt : void 0,
    prompt != null && prompt.length > 0 ? "" : void 0,
    // add a newline if prompt is not null
    schemaPrefix,
    schema2 != null ? JSON.stringify(schema2) : void 0,
    schemaSuffix
  ].filter((line) => line != null).join("\n");
}
function mergeStreams(stream1, stream22) {
  const reader1 = stream1.getReader();
  const reader2 = stream22.getReader();
  let lastRead1 = void 0;
  let lastRead2 = void 0;
  let stream1Done = false;
  let stream2Done = false;
  async function readStream1(controller) {
    try {
      if (lastRead1 == null) {
        lastRead1 = reader1.read();
      }
      const result = await lastRead1;
      lastRead1 = void 0;
      if (!result.done) {
        controller.enqueue(result.value);
      } else {
        controller.close();
      }
    } catch (error4) {
      controller.error(error4);
    }
  }
  async function readStream2(controller) {
    try {
      if (lastRead2 == null) {
        lastRead2 = reader2.read();
      }
      const result = await lastRead2;
      lastRead2 = void 0;
      if (!result.done) {
        controller.enqueue(result.value);
      } else {
        controller.close();
      }
    } catch (error4) {
      controller.error(error4);
    }
  }
  return new ReadableStream({
    async pull(controller) {
      try {
        if (stream1Done) {
          await readStream2(controller);
          return;
        }
        if (stream2Done) {
          await readStream1(controller);
          return;
        }
        if (lastRead1 == null) {
          lastRead1 = reader1.read();
        }
        if (lastRead2 == null) {
          lastRead2 = reader2.read();
        }
        const { result, reader } = await Promise.race([
          lastRead1.then((result2) => ({ result: result2, reader: reader1 })),
          lastRead2.then((result2) => ({ result: result2, reader: reader2 }))
        ]);
        if (!result.done) {
          controller.enqueue(result.value);
        }
        if (reader === reader1) {
          lastRead1 = void 0;
          if (result.done) {
            await readStream2(controller);
            stream1Done = true;
          }
        } else {
          lastRead2 = void 0;
          if (result.done) {
            stream2Done = true;
            await readStream1(controller);
          }
        }
      } catch (error4) {
        controller.error(error4);
      }
    },
    cancel() {
      reader1.cancel();
      reader2.cancel();
    }
  });
}
function createCallbacksTransformer(callbacks = {}) {
  const textEncoder2 = new TextEncoder();
  let aggregatedResponse = "";
  return new TransformStream({
    async start() {
      if (callbacks.onStart)
        await callbacks.onStart();
    },
    async transform(message, controller) {
      controller.enqueue(textEncoder2.encode(message));
      aggregatedResponse += message;
      if (callbacks.onToken)
        await callbacks.onToken(message);
      if (callbacks.onText && typeof message === "string") {
        await callbacks.onText(message);
      }
    },
    async flush() {
      if (callbacks.onCompletion) {
        await callbacks.onCompletion(aggregatedResponse);
      }
      if (callbacks.onFinal) {
        await callbacks.onFinal(aggregatedResponse);
      }
    }
  });
}
function toDataStreamInternal(stream3, callbacks) {
  return stream3.pipeThrough(
    new TransformStream({
      transform: async (value, controller) => {
        var _a172;
        if (typeof value === "string") {
          controller.enqueue(value);
          return;
        }
        if ("event" in value) {
          if (value.event === "on_chat_model_stream") {
            forwardAIMessageChunk(
              (_a172 = value.data) == null ? void 0 : _a172.chunk,
              controller
            );
          }
          return;
        }
        forwardAIMessageChunk(value, controller);
      }
    })
  ).pipeThrough(createCallbacksTransformer(callbacks)).pipeThrough(new TextDecoderStream()).pipeThrough(
    new TransformStream({
      transform: async (chunk, controller) => {
        controller.enqueue(formatDataStreamPart("text", chunk));
      }
    })
  );
}
function toDataStream(stream3, callbacks) {
  return toDataStreamInternal(stream3, callbacks).pipeThrough(
    new TextEncoderStream()
  );
}
function toDataStreamResponse(stream3, options2) {
  var _a172;
  const dataStream = toDataStreamInternal(
    stream3,
    options2 == null ? void 0 : options2.callbacks
  ).pipeThrough(new TextEncoderStream());
  const data = options2 == null ? void 0 : options2.data;
  const init = options2 == null ? void 0 : options2.init;
  const responseStream = data ? mergeStreams(data.stream, dataStream) : dataStream;
  return new Response(responseStream, {
    status: (_a172 = init == null ? void 0 : init.status) != null ? _a172 : 200,
    statusText: init == null ? void 0 : init.statusText,
    headers: prepareResponseHeaders(init == null ? void 0 : init.headers, {
      contentType: "text/plain; charset=utf-8",
      dataStreamVersion: "v1"
    })
  });
}
function mergeIntoDataStream(stream3, options2) {
  options2.dataStream.merge(toDataStreamInternal(stream3, options2.callbacks));
}
function forwardAIMessageChunk(chunk, controller) {
  if (typeof chunk.content === "string") {
    controller.enqueue(chunk.content);
  } else {
    const content = chunk.content;
    for (const item of content) {
      if (item.type === "text") {
        controller.enqueue(item.text);
      }
    }
  }
}
function toDataStreamInternal2(stream3, callbacks) {
  const trimStart = trimStartOfStream();
  return convertAsyncIteratorToReadableStream(stream3[Symbol.asyncIterator]()).pipeThrough(
    new TransformStream({
      async transform(message, controller) {
        controller.enqueue(trimStart(message.delta));
      }
    })
  ).pipeThrough(createCallbacksTransformer(callbacks)).pipeThrough(new TextDecoderStream()).pipeThrough(
    new TransformStream({
      transform: async (chunk, controller) => {
        controller.enqueue(formatDataStreamPart("text", chunk));
      }
    })
  );
}
function toDataStream2(stream3, callbacks) {
  return toDataStreamInternal2(stream3, callbacks).pipeThrough(
    new TextEncoderStream()
  );
}
function toDataStreamResponse2(stream3, options2 = {}) {
  var _a172;
  const { init, data, callbacks } = options2;
  const dataStream = toDataStreamInternal2(stream3, callbacks).pipeThrough(
    new TextEncoderStream()
  );
  const responseStream = data ? mergeStreams(data.stream, dataStream) : dataStream;
  return new Response(responseStream, {
    status: (_a172 = init == null ? void 0 : init.status) != null ? _a172 : 200,
    statusText: init == null ? void 0 : init.statusText,
    headers: prepareResponseHeaders(init == null ? void 0 : init.headers, {
      contentType: "text/plain; charset=utf-8",
      dataStreamVersion: "v1"
    })
  });
}
function mergeIntoDataStream2(stream3, options2) {
  options2.dataStream.merge(toDataStreamInternal2(stream3, options2.callbacks));
}
function trimStartOfStream() {
  let isStreamStart = true;
  return (text2) => {
    if (isStreamStart) {
      text2 = text2.trimStart();
      if (text2)
        isStreamStart = false;
    }
    return text2;
  };
}
var __defProp2, __export2, name14, marker15, symbol15, _a15, name22, marker22, symbol22, _a22, name32, marker32, symbol32, _a32, name42, marker42, symbol42, _a42, NoObjectGeneratedError, name52, marker52, symbol52, _a52, name62, marker62, symbol62, _a62, dataContentSchema, name72, marker72, symbol72, _a72, name82, marker82, symbol82, _a82, jsonValueSchema, providerMetadataSchema, toolResultContentSchema, textPartSchema, imagePartSchema, filePartSchema, reasoningPartSchema, redactedReasoningPartSchema, toolCallPartSchema, toolResultPartSchema, coreSystemMessageSchema, coreUserMessageSchema, coreAssistantMessageSchema, coreToolMessageSchema, coreMessageSchema, DEFAULT_SCHEMA_PREFIX, DEFAULT_SCHEMA_SUFFIX, DEFAULT_GENERIC_SUFFIX, originalGenerateId, originalGenerateId2, name92, marker92, symbol92, _a92, name102, marker102, symbol102, _a102, name112, marker112, symbol112, _a112, name122, marker122, symbol122, _a122, name132, marker132, symbol132, _a132, originalGenerateId3, originalGenerateMessageId, output_exports, name142, marker142, symbol142, _a142, name15, marker152, symbol152, _a152, text, object, originalGenerateId4, originalGenerateMessageId2, name16, marker16, symbol16, _a16, ClientOrServerImplementationSchema, BaseParamsSchema, ResultSchema, RequestSchema, ServerCapabilitiesSchema, InitializeResultSchema, PaginatedResultSchema, ToolSchema, ListToolsResultSchema, TextContentSchema, ImageContentSchema, ResourceContentsSchema, TextResourceContentsSchema, BlobResourceContentsSchema, EmbeddedResourceSchema, CallToolResultSchema, JSONRPC_VERSION, JSONRPCRequestSchema, JSONRPCResponseSchema, JSONRPCErrorSchema, JSONRPCNotificationSchema, JSONRPCMessageSchema, langchain_adapter_exports, llamaindex_adapter_exports, HANGING_STREAM_WARNING_TIME_MS;
var init_dist5 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/ai@4.3.17_react@19.2.6_zod@3.25.76/node_modules/ai/dist/index.mjs"() {
    init_dist4();
    init_dist3();
    init_dist2();
    init_zod();
    init_zod();
    init_zod();
    init_zod();
    init_zod();
    init_zod();
    init_dist3();
    init_dist3();
    init_dist3();
    init_dist4();
    init_dist3();
    init_zod();
    init_zod();
    init_dist4();
    init_dist3();
    init_dist4();
    __defProp2 = Object.defineProperty;
    __export2 = (target, all) => {
      for (var name17 in all)
        __defProp2(target, name17, { get: all[name17], enumerable: true });
    };
    name14 = "AI_InvalidArgumentError";
    marker15 = `vercel.ai.error.${name14}`;
    symbol15 = Symbol.for(marker15);
    _a15 = symbol15;
    name22 = "AI_RetryError";
    marker22 = `vercel.ai.error.${name22}`;
    symbol22 = Symbol.for(marker22);
    _a22 = symbol22;
    name32 = "AI_NoImageGeneratedError";
    marker32 = `vercel.ai.error.${name32}`;
    symbol32 = Symbol.for(marker32);
    _a32 = symbol32;
    name42 = "AI_NoObjectGeneratedError";
    marker42 = `vercel.ai.error.${name42}`;
    symbol42 = Symbol.for(marker42);
    NoObjectGeneratedError = class extends AISDKError {
      constructor({
        message = "No object generated.",
        cause,
        text: text2,
        response,
        usage,
        finishReason
      }) {
        super({ name: name42, message, cause });
        this[_a42] = true;
        this.text = text2;
        this.response = response;
        this.usage = usage;
        this.finishReason = finishReason;
      }
      static isInstance(error4) {
        return AISDKError.hasMarker(error4, marker42);
      }
    };
    _a42 = symbol42;
    name52 = "AI_DownloadError";
    marker52 = `vercel.ai.error.${name52}`;
    symbol52 = Symbol.for(marker52);
    _a52 = symbol52;
    name62 = "AI_InvalidDataContentError";
    marker62 = `vercel.ai.error.${name62}`;
    symbol62 = Symbol.for(marker62);
    _a62 = symbol62;
    dataContentSchema = external_exports.union([
      external_exports.string(),
      external_exports.instanceof(Uint8Array),
      external_exports.instanceof(ArrayBuffer),
      external_exports.custom(
        // Buffer might not be available in some environments such as CloudFlare:
        (value) => {
          var _a172, _b2;
          return (_b2 = (_a172 = globalThis.Buffer) == null ? void 0 : _a172.isBuffer(value)) != null ? _b2 : false;
        },
        { message: "Must be a Buffer" }
      )
    ]);
    name72 = "AI_InvalidMessageRoleError";
    marker72 = `vercel.ai.error.${name72}`;
    symbol72 = Symbol.for(marker72);
    _a72 = symbol72;
    name82 = "AI_MessageConversionError";
    marker82 = `vercel.ai.error.${name82}`;
    symbol82 = Symbol.for(marker82);
    _a82 = symbol82;
    jsonValueSchema = external_exports.lazy(
      () => external_exports.union([
        external_exports.null(),
        external_exports.string(),
        external_exports.number(),
        external_exports.boolean(),
        external_exports.record(external_exports.string(), jsonValueSchema),
        external_exports.array(jsonValueSchema)
      ])
    );
    providerMetadataSchema = external_exports.record(
      external_exports.string(),
      external_exports.record(external_exports.string(), jsonValueSchema)
    );
    toolResultContentSchema = external_exports.array(
      external_exports.union([
        external_exports.object({ type: external_exports.literal("text"), text: external_exports.string() }),
        external_exports.object({
          type: external_exports.literal("image"),
          data: external_exports.string(),
          mimeType: external_exports.string().optional()
        })
      ])
    );
    textPartSchema = external_exports.object({
      type: external_exports.literal("text"),
      text: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    imagePartSchema = external_exports.object({
      type: external_exports.literal("image"),
      image: external_exports.union([dataContentSchema, external_exports.instanceof(URL)]),
      mimeType: external_exports.string().optional(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    filePartSchema = external_exports.object({
      type: external_exports.literal("file"),
      data: external_exports.union([dataContentSchema, external_exports.instanceof(URL)]),
      filename: external_exports.string().optional(),
      mimeType: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    reasoningPartSchema = external_exports.object({
      type: external_exports.literal("reasoning"),
      text: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    redactedReasoningPartSchema = external_exports.object({
      type: external_exports.literal("redacted-reasoning"),
      data: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    toolCallPartSchema = external_exports.object({
      type: external_exports.literal("tool-call"),
      toolCallId: external_exports.string(),
      toolName: external_exports.string(),
      args: external_exports.unknown(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    toolResultPartSchema = external_exports.object({
      type: external_exports.literal("tool-result"),
      toolCallId: external_exports.string(),
      toolName: external_exports.string(),
      result: external_exports.unknown(),
      content: toolResultContentSchema.optional(),
      isError: external_exports.boolean().optional(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreSystemMessageSchema = external_exports.object({
      role: external_exports.literal("system"),
      content: external_exports.string(),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreUserMessageSchema = external_exports.object({
      role: external_exports.literal("user"),
      content: external_exports.union([
        external_exports.string(),
        external_exports.array(external_exports.union([textPartSchema, imagePartSchema, filePartSchema]))
      ]),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreAssistantMessageSchema = external_exports.object({
      role: external_exports.literal("assistant"),
      content: external_exports.union([
        external_exports.string(),
        external_exports.array(
          external_exports.union([
            textPartSchema,
            filePartSchema,
            reasoningPartSchema,
            redactedReasoningPartSchema,
            toolCallPartSchema
          ])
        )
      ]),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreToolMessageSchema = external_exports.object({
      role: external_exports.literal("tool"),
      content: external_exports.array(toolResultPartSchema),
      providerOptions: providerMetadataSchema.optional(),
      experimental_providerMetadata: providerMetadataSchema.optional()
    });
    coreMessageSchema = external_exports.union([
      coreSystemMessageSchema,
      coreUserMessageSchema,
      coreAssistantMessageSchema,
      coreToolMessageSchema
    ]);
    DEFAULT_SCHEMA_PREFIX = "JSON schema:";
    DEFAULT_SCHEMA_SUFFIX = "You MUST answer with a JSON object that matches the JSON schema above.";
    DEFAULT_GENERIC_SUFFIX = "You MUST answer with JSON.";
    originalGenerateId = createIdGenerator({ prefix: "aiobj", size: 24 });
    originalGenerateId2 = createIdGenerator({ prefix: "aiobj", size: 24 });
    name92 = "AI_NoOutputSpecifiedError";
    marker92 = `vercel.ai.error.${name92}`;
    symbol92 = Symbol.for(marker92);
    _a92 = symbol92;
    name102 = "AI_ToolExecutionError";
    marker102 = `vercel.ai.error.${name102}`;
    symbol102 = Symbol.for(marker102);
    _a102 = symbol102;
    name112 = "AI_InvalidToolArgumentsError";
    marker112 = `vercel.ai.error.${name112}`;
    symbol112 = Symbol.for(marker112);
    _a112 = symbol112;
    name122 = "AI_NoSuchToolError";
    marker122 = `vercel.ai.error.${name122}`;
    symbol122 = Symbol.for(marker122);
    _a122 = symbol122;
    name132 = "AI_ToolCallRepairError";
    marker132 = `vercel.ai.error.${name132}`;
    symbol132 = Symbol.for(marker132);
    _a132 = symbol132;
    originalGenerateId3 = createIdGenerator({
      prefix: "aitxt",
      size: 24
    });
    originalGenerateMessageId = createIdGenerator({
      prefix: "msg",
      size: 24
    });
    output_exports = {};
    __export2(output_exports, {
      object: () => object,
      text: () => text
    });
    name142 = "AI_InvalidStreamPartError";
    marker142 = `vercel.ai.error.${name142}`;
    symbol142 = Symbol.for(marker142);
    _a142 = symbol142;
    name15 = "AI_MCPClientError";
    marker152 = `vercel.ai.error.${name15}`;
    symbol152 = Symbol.for(marker152);
    _a152 = symbol152;
    text = () => ({
      type: "text",
      responseFormat: () => ({ type: "text" }),
      injectIntoSystemPrompt({ system }) {
        return system;
      },
      parsePartial({ text: text2 }) {
        return { partial: text2 };
      },
      parseOutput({ text: text2 }) {
        return text2;
      }
    });
    object = ({
      schema: inputSchema
    }) => {
      const schema2 = asSchema(inputSchema);
      return {
        type: "object",
        responseFormat: ({ model }) => ({
          type: "json",
          schema: model.supportsStructuredOutputs ? schema2.jsonSchema : void 0
        }),
        injectIntoSystemPrompt({ system, model }) {
          return model.supportsStructuredOutputs ? system : injectJsonInstruction({
            prompt: system,
            schema: schema2.jsonSchema
          });
        },
        parsePartial({ text: text2 }) {
          const result = parsePartialJson(text2);
          switch (result.state) {
            case "failed-parse":
            case "undefined-input":
              return void 0;
            case "repaired-parse":
            case "successful-parse":
              return {
                // Note: currently no validation of partial results:
                partial: result.value
              };
            default: {
              const _exhaustiveCheck = result.state;
              throw new Error(`Unsupported parse state: ${_exhaustiveCheck}`);
            }
          }
        },
        parseOutput({ text: text2 }, context2) {
          const parseResult = safeParseJSON({ text: text2 });
          if (!parseResult.success) {
            throw new NoObjectGeneratedError({
              message: "No object generated: could not parse the response.",
              cause: parseResult.error,
              text: text2,
              response: context2.response,
              usage: context2.usage,
              finishReason: context2.finishReason
            });
          }
          const validationResult = safeValidateTypes({
            value: parseResult.value,
            schema: schema2
          });
          if (!validationResult.success) {
            throw new NoObjectGeneratedError({
              message: "No object generated: response did not match schema.",
              cause: validationResult.error,
              text: text2,
              response: context2.response,
              usage: context2.usage,
              finishReason: context2.finishReason
            });
          }
          return validationResult.value;
        }
      };
    };
    originalGenerateId4 = createIdGenerator({
      prefix: "aitxt",
      size: 24
    });
    originalGenerateMessageId2 = createIdGenerator({
      prefix: "msg",
      size: 24
    });
    name16 = "AI_NoSuchProviderError";
    marker16 = `vercel.ai.error.${name16}`;
    symbol16 = Symbol.for(marker16);
    _a16 = symbol16;
    ClientOrServerImplementationSchema = external_exports.object({
      name: external_exports.string(),
      version: external_exports.string()
    }).passthrough();
    BaseParamsSchema = external_exports.object({
      _meta: external_exports.optional(external_exports.object({}).passthrough())
    }).passthrough();
    ResultSchema = BaseParamsSchema;
    RequestSchema = external_exports.object({
      method: external_exports.string(),
      params: external_exports.optional(BaseParamsSchema)
    });
    ServerCapabilitiesSchema = external_exports.object({
      experimental: external_exports.optional(external_exports.object({}).passthrough()),
      logging: external_exports.optional(external_exports.object({}).passthrough()),
      prompts: external_exports.optional(
        external_exports.object({
          listChanged: external_exports.optional(external_exports.boolean())
        }).passthrough()
      ),
      resources: external_exports.optional(
        external_exports.object({
          subscribe: external_exports.optional(external_exports.boolean()),
          listChanged: external_exports.optional(external_exports.boolean())
        }).passthrough()
      ),
      tools: external_exports.optional(
        external_exports.object({
          listChanged: external_exports.optional(external_exports.boolean())
        }).passthrough()
      )
    }).passthrough();
    InitializeResultSchema = ResultSchema.extend({
      protocolVersion: external_exports.string(),
      capabilities: ServerCapabilitiesSchema,
      serverInfo: ClientOrServerImplementationSchema,
      instructions: external_exports.optional(external_exports.string())
    });
    PaginatedResultSchema = ResultSchema.extend({
      nextCursor: external_exports.optional(external_exports.string())
    });
    ToolSchema = external_exports.object({
      name: external_exports.string(),
      description: external_exports.optional(external_exports.string()),
      inputSchema: external_exports.object({
        type: external_exports.literal("object"),
        properties: external_exports.optional(external_exports.object({}).passthrough())
      }).passthrough()
    }).passthrough();
    ListToolsResultSchema = PaginatedResultSchema.extend({
      tools: external_exports.array(ToolSchema)
    });
    TextContentSchema = external_exports.object({
      type: external_exports.literal("text"),
      text: external_exports.string()
    }).passthrough();
    ImageContentSchema = external_exports.object({
      type: external_exports.literal("image"),
      data: external_exports.string().base64(),
      mimeType: external_exports.string()
    }).passthrough();
    ResourceContentsSchema = external_exports.object({
      /**
       * The URI of this resource.
       */
      uri: external_exports.string(),
      /**
       * The MIME type of this resource, if known.
       */
      mimeType: external_exports.optional(external_exports.string())
    }).passthrough();
    TextResourceContentsSchema = ResourceContentsSchema.extend({
      text: external_exports.string()
    });
    BlobResourceContentsSchema = ResourceContentsSchema.extend({
      blob: external_exports.string().base64()
    });
    EmbeddedResourceSchema = external_exports.object({
      type: external_exports.literal("resource"),
      resource: external_exports.union([TextResourceContentsSchema, BlobResourceContentsSchema])
    }).passthrough();
    CallToolResultSchema = ResultSchema.extend({
      content: external_exports.array(
        external_exports.union([TextContentSchema, ImageContentSchema, EmbeddedResourceSchema])
      ),
      isError: external_exports.boolean().default(false).optional()
    }).or(
      ResultSchema.extend({
        toolResult: external_exports.unknown()
      })
    );
    JSONRPC_VERSION = "2.0";
    JSONRPCRequestSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: external_exports.union([external_exports.string(), external_exports.number().int()])
    }).merge(RequestSchema).strict();
    JSONRPCResponseSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: external_exports.union([external_exports.string(), external_exports.number().int()]),
      result: ResultSchema
    }).strict();
    JSONRPCErrorSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION),
      id: external_exports.union([external_exports.string(), external_exports.number().int()]),
      error: external_exports.object({
        code: external_exports.number().int(),
        message: external_exports.string(),
        data: external_exports.optional(external_exports.unknown())
      })
    }).strict();
    JSONRPCNotificationSchema = external_exports.object({
      jsonrpc: external_exports.literal(JSONRPC_VERSION)
    }).merge(
      external_exports.object({
        method: external_exports.string(),
        params: external_exports.optional(BaseParamsSchema)
      })
    ).strict();
    JSONRPCMessageSchema = external_exports.union([
      JSONRPCRequestSchema,
      JSONRPCNotificationSchema,
      JSONRPCResponseSchema,
      JSONRPCErrorSchema
    ]);
    langchain_adapter_exports = {};
    __export2(langchain_adapter_exports, {
      mergeIntoDataStream: () => mergeIntoDataStream,
      toDataStream: () => toDataStream,
      toDataStreamResponse: () => toDataStreamResponse
    });
    llamaindex_adapter_exports = {};
    __export2(llamaindex_adapter_exports, {
      mergeIntoDataStream: () => mergeIntoDataStream2,
      toDataStream: () => toDataStream2,
      toDataStreamResponse: () => toDataStreamResponse2
    });
    HANGING_STREAM_WARNING_TIME_MS = 15 * 1e3;
  }
});

