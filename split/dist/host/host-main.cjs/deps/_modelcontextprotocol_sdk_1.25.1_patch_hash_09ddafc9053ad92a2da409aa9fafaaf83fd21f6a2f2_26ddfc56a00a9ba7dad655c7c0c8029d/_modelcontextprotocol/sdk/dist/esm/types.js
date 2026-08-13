// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@modelcontextprotocol+sdk@1.25.1_patch_hash=09ddafc9053ad92a2da409aa9fafaaf83fd21f6a2f2_26ddfc56a00a9ba7dad655c7c0c8029d/node_modules/@modelcontextprotocol/sdk/dist/esm/types.js
var RELATED_TASK_META_KEY2, JSONRPC_VERSION3, AssertObjectSchema2, ProgressTokenSchema2, CursorSchema2, TaskCreationParamsSchema2, TaskMetadataSchema2, RelatedTaskMetadataSchema2, RequestMetaSchema2, BaseRequestParamsSchema2, TaskAugmentedRequestParamsSchema2, RequestSchema3, NotificationsParamsSchema2, NotificationSchema2, ResultSchema3, RequestIdSchema2, JSONRPCRequestSchema3, JSONRPCNotificationSchema3, JSONRPCResultResponseSchema2, ErrorCode2, JSONRPCErrorResponseSchema2, JSONRPCMessageSchema3, JSONRPCResponseSchema3, EmptyResultSchema2, CancelledNotificationParamsSchema2, CancelledNotificationSchema2, IconSchema2, IconsSchema2, BaseMetadataSchema2, ImplementationSchema2, FormElicitationCapabilitySchema2, ElicitationCapabilitySchema2, ClientTasksCapabilitySchema2, ServerTasksCapabilitySchema2, ClientCapabilitiesSchema2, InitializeRequestParamsSchema2, InitializeRequestSchema2, ServerCapabilitiesSchema3, InitializeResultSchema3, InitializedNotificationSchema2, PingRequestSchema2, ProgressSchema2, ProgressNotificationParamsSchema2, ProgressNotificationSchema2, PaginatedRequestParamsSchema2, PaginatedRequestSchema2, PaginatedResultSchema3, TaskStatusSchema2, TaskSchema2, CreateTaskResultSchema2, TaskStatusNotificationParamsSchema2, TaskStatusNotificationSchema2, GetTaskRequestSchema2, GetTaskResultSchema2, GetTaskPayloadRequestSchema2, GetTaskPayloadResultSchema2, ListTasksRequestSchema2, ListTasksResultSchema2, CancelTaskRequestSchema2, CancelTaskResultSchema2, ResourceContentsSchema3, TextResourceContentsSchema3, Base64Schema2, BlobResourceContentsSchema3, RoleSchema2, AnnotationsSchema2, ResourceSchema2, ResourceTemplateSchema2, ListResourcesRequestSchema2, ListResourcesResultSchema2, ListResourceTemplatesRequestSchema2, ListResourceTemplatesResultSchema2, ResourceRequestParamsSchema2, ReadResourceRequestParamsSchema2, ReadResourceRequestSchema2, ReadResourceResultSchema2, ResourceListChangedNotificationSchema2, SubscribeRequestParamsSchema2, SubscribeRequestSchema2, UnsubscribeRequestParamsSchema2, UnsubscribeRequestSchema2, ResourceUpdatedNotificationParamsSchema2, ResourceUpdatedNotificationSchema2, PromptArgumentSchema2, PromptSchema2, ListPromptsRequestSchema2, ListPromptsResultSchema2, GetPromptRequestParamsSchema2, GetPromptRequestSchema2, TextContentSchema3, ImageContentSchema3, AudioContentSchema2, ToolUseContentSchema2, EmbeddedResourceSchema3, ResourceLinkSchema2, ContentBlockSchema2, PromptMessageSchema2, GetPromptResultSchema2, PromptListChangedNotificationSchema2, ToolAnnotationsSchema2, ToolExecutionSchema2, ToolSchema3, ListToolsRequestSchema2, ListToolsResultSchema3, CallToolResultSchema3, CompatibilityCallToolResultSchema2, CallToolRequestParamsSchema2, CallToolRequestSchema2, ToolListChangedNotificationSchema2, ListChangedOptionsBaseSchema2, LoggingLevelSchema2, SetLevelRequestParamsSchema2, SetLevelRequestSchema2, LoggingMessageNotificationParamsSchema2, LoggingMessageNotificationSchema2, ModelHintSchema2, ModelPreferencesSchema2, ToolChoiceSchema2, ToolResultContentSchema2, SamplingContentSchema2, SamplingMessageContentBlockSchema2, SamplingMessageSchema2, CreateMessageRequestParamsSchema2, CreateMessageRequestSchema2, CreateMessageResultSchema2, CreateMessageResultWithToolsSchema2, BooleanSchemaSchema2, StringSchemaSchema2, NumberSchemaSchema2, UntitledSingleSelectEnumSchemaSchema2, TitledSingleSelectEnumSchemaSchema2, LegacyTitledEnumSchemaSchema2, SingleSelectEnumSchemaSchema2, UntitledMultiSelectEnumSchemaSchema2, TitledMultiSelectEnumSchemaSchema2, MultiSelectEnumSchemaSchema2, EnumSchemaSchema2, PrimitiveSchemaDefinitionSchema2, ElicitRequestFormParamsSchema2, ElicitRequestURLParamsSchema2, ElicitRequestParamsSchema2, ElicitRequestSchema2, ElicitationCompleteNotificationParamsSchema2, ElicitationCompleteNotificationSchema2, ElicitResultSchema2, ResourceTemplateReferenceSchema2, PromptReferenceSchema2, CompleteRequestParamsSchema2, CompleteRequestSchema2, CompleteResultSchema2, RootSchema2, ListRootsRequestSchema2, ListRootsResultSchema2, RootsListChangedNotificationSchema2, ClientRequestSchema2, ClientNotificationSchema2, ClientResultSchema2, ServerRequestSchema2, ServerNotificationSchema2, ServerResultSchema2;
var init_types10 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@modelcontextprotocol+sdk@1.25.1_patch_hash=09ddafc9053ad92a2da409aa9fafaaf83fd21f6a2f2_26ddfc56a00a9ba7dad655c7c0c8029d/node_modules/@modelcontextprotocol/sdk/dist/esm/types.js"() {
    init_v42();
    RELATED_TASK_META_KEY2 = "io.modelcontextprotocol/related-task";
    JSONRPC_VERSION3 = "2.0";
    AssertObjectSchema2 = custom3((v2) => v2 !== null && (typeof v2 === "object" || typeof v2 === "function"));
    ProgressTokenSchema2 = union2([string5(), number5().int()]);
    CursorSchema2 = string5();
    TaskCreationParamsSchema2 = looseObject2({
      /**
       * Time in milliseconds to keep task results available after completion.
       * If null, the task has unlimited lifetime until manually cleaned up.
       */
      ttl: union2([number5(), _null7()]).optional(),
      /**
       * Time in milliseconds to wait between task status requests.
       */
      pollInterval: number5().optional()
    });
    TaskMetadataSchema2 = object3({
      ttl: number5().optional()
    });
    RelatedTaskMetadataSchema2 = object3({
      taskId: string5()
    });
    RequestMetaSchema2 = looseObject2({
      /**
       * If specified, the caller is requesting out-of-band progress notifications for this request (as represented by notifications/progress). The value of this parameter is an opaque token that will be attached to any subsequent notifications. The receiver is not obligated to provide these notifications.
       */
      progressToken: ProgressTokenSchema2.optional(),
      /**
       * If specified, this request is related to the provided task.
       */
      [RELATED_TASK_META_KEY2]: RelatedTaskMetadataSchema2.optional()
    });
    BaseRequestParamsSchema2 = object3({
      /**
       * See [General fields: `_meta`](/specification/draft/basic/index#meta) for notes on `_meta` usage.
       */
      _meta: RequestMetaSchema2.optional()
    });
    TaskAugmentedRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      /**
       * If specified, the caller is requesting task-augmented execution for this request.
       * The request will return a CreateTaskResult immediately, and the actual result can be
       * retrieved later via tasks/result.
       *
       * Task augmentation is subject to capability negotiation - receivers MUST declare support
       * for task augmentation of specific request types in their capabilities.
       */
      task: TaskMetadataSchema2.optional()
    });
    RequestSchema3 = object3({
      method: string5(),
      params: BaseRequestParamsSchema2.loose().optional()
    });
    NotificationsParamsSchema2 = object3({
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: RequestMetaSchema2.optional()
    });
    NotificationSchema2 = object3({
      method: string5(),
      params: NotificationsParamsSchema2.loose().optional()
    });
    ResultSchema3 = looseObject2({
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: RequestMetaSchema2.optional()
    });
    RequestIdSchema2 = union2([string5(), number5().int()]);
    JSONRPCRequestSchema3 = object3({
      jsonrpc: literal2(JSONRPC_VERSION3),
      id: RequestIdSchema2,
      ...RequestSchema3.shape
    }).strict();
    JSONRPCNotificationSchema3 = object3({
      jsonrpc: literal2(JSONRPC_VERSION3),
      ...NotificationSchema2.shape
    }).strict();
    JSONRPCResultResponseSchema2 = object3({
      jsonrpc: literal2(JSONRPC_VERSION3),
      id: RequestIdSchema2,
      result: ResultSchema3
    }).strict();
    (function(ErrorCode3) {
      ErrorCode3[ErrorCode3["ConnectionClosed"] = -32e3] = "ConnectionClosed";
      ErrorCode3[ErrorCode3["RequestTimeout"] = -32001] = "RequestTimeout";
      ErrorCode3[ErrorCode3["ParseError"] = -32700] = "ParseError";
      ErrorCode3[ErrorCode3["InvalidRequest"] = -32600] = "InvalidRequest";
      ErrorCode3[ErrorCode3["MethodNotFound"] = -32601] = "MethodNotFound";
      ErrorCode3[ErrorCode3["InvalidParams"] = -32602] = "InvalidParams";
      ErrorCode3[ErrorCode3["InternalError"] = -32603] = "InternalError";
      ErrorCode3[ErrorCode3["UrlElicitationRequired"] = -32042] = "UrlElicitationRequired";
    })(ErrorCode2 || (ErrorCode2 = {}));
    JSONRPCErrorResponseSchema2 = object3({
      jsonrpc: literal2(JSONRPC_VERSION3),
      id: RequestIdSchema2.optional(),
      error: object3({
        /**
         * The error type that occurred.
         */
        code: number5().int(),
        /**
         * A short description of the error. The message SHOULD be limited to a concise single sentence.
         */
        message: string5(),
        /**
         * Additional information about the error. The value of this member is defined by the sender (e.g. detailed error information, nested errors etc.).
         */
        data: unknown2().optional()
      })
    }).strict();
    JSONRPCMessageSchema3 = union2([
      JSONRPCRequestSchema3,
      JSONRPCNotificationSchema3,
      JSONRPCResultResponseSchema2,
      JSONRPCErrorResponseSchema2
    ]);
    JSONRPCResponseSchema3 = union2([JSONRPCResultResponseSchema2, JSONRPCErrorResponseSchema2]);
    EmptyResultSchema2 = ResultSchema3.strict();
    CancelledNotificationParamsSchema2 = NotificationsParamsSchema2.extend({
      /**
       * The ID of the request to cancel.
       *
       * This MUST correspond to the ID of a request previously issued in the same direction.
       */
      requestId: RequestIdSchema2.optional(),
      /**
       * An optional string describing the reason for the cancellation. This MAY be logged or presented to the user.
       */
      reason: string5().optional()
    });
    CancelledNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/cancelled"),
      params: CancelledNotificationParamsSchema2
    });
    IconSchema2 = object3({
      /**
       * URL or data URI for the icon.
       */
      src: string5(),
      /**
       * Optional MIME type for the icon.
       */
      mimeType: string5().optional(),
      /**
       * Optional array of strings that specify sizes at which the icon can be used.
       * Each string should be in WxH format (e.g., `"48x48"`, `"96x96"`) or `"any"` for scalable formats like SVG.
       *
       * If not provided, the client should assume that the icon can be used at any size.
       */
      sizes: array2(string5()).optional(),
      /**
       * Optional specifier for the theme this icon is designed for. `light` indicates
       * the icon is designed to be used with a light background, and `dark` indicates
       * the icon is designed to be used with a dark background.
       *
       * If not provided, the client should assume the icon can be used with any theme.
       */
      theme: _enum2(["light", "dark"]).optional()
    });
    IconsSchema2 = object3({
      /**
       * Optional set of sized icons that the client can display in a user interface.
       *
       * Clients that support rendering icons MUST support at least the following MIME types:
       * - `image/png` - PNG images (safe, universal compatibility)
       * - `image/jpeg` (and `image/jpg`) - JPEG images (safe, universal compatibility)
       *
       * Clients that support rendering icons SHOULD also support:
       * - `image/svg+xml` - SVG images (scalable but requires security precautions)
       * - `image/webp` - WebP images (modern, efficient format)
       */
      icons: array2(IconSchema2).optional()
    });
    BaseMetadataSchema2 = object3({
      /** Intended for programmatic or logical use, but used as a display name in past specs or fallback */
      name: string5(),
      /**
       * Intended for UI and end-user contexts — optimized to be human-readable and easily understood,
       * even by those unfamiliar with domain-specific terminology.
       *
       * If not provided, the name should be used for display (except for Tool,
       * where `annotations.title` should be given precedence over using `name`,
       * if present).
       */
      title: string5().optional()
    });
    ImplementationSchema2 = BaseMetadataSchema2.extend({
      ...BaseMetadataSchema2.shape,
      ...IconsSchema2.shape,
      version: string5(),
      /**
       * An optional URL of the website for this implementation.
       */
      websiteUrl: string5().optional(),
      /**
       * An optional human-readable description of what this implementation does.
       *
       * This can be used by clients or servers to provide context about their purpose
       * and capabilities. For example, a server might describe the types of resources
       * or tools it provides, while a client might describe its intended use case.
       */
      description: string5().optional()
    });
    FormElicitationCapabilitySchema2 = intersection2(object3({
      applyDefaults: boolean5().optional()
    }), record2(string5(), unknown2()));
    ElicitationCapabilitySchema2 = preprocess2((value) => {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        if (Object.keys(value).length === 0) {
          return { form: {} };
        }
      }
      return value;
    }, intersection2(object3({
      form: FormElicitationCapabilitySchema2.optional(),
      url: AssertObjectSchema2.optional()
    }), record2(string5(), unknown2()).optional()));
    ClientTasksCapabilitySchema2 = looseObject2({
      /**
       * Present if the client supports listing tasks.
       */
      list: AssertObjectSchema2.optional(),
      /**
       * Present if the client supports cancelling tasks.
       */
      cancel: AssertObjectSchema2.optional(),
      /**
       * Capabilities for task creation on specific request types.
       */
      requests: looseObject2({
        /**
         * Task support for sampling requests.
         */
        sampling: looseObject2({
          createMessage: AssertObjectSchema2.optional()
        }).optional(),
        /**
         * Task support for elicitation requests.
         */
        elicitation: looseObject2({
          create: AssertObjectSchema2.optional()
        }).optional()
      }).optional()
    });
    ServerTasksCapabilitySchema2 = looseObject2({
      /**
       * Present if the server supports listing tasks.
       */
      list: AssertObjectSchema2.optional(),
      /**
       * Present if the server supports cancelling tasks.
       */
      cancel: AssertObjectSchema2.optional(),
      /**
       * Capabilities for task creation on specific request types.
       */
      requests: looseObject2({
        /**
         * Task support for tool requests.
         */
        tools: looseObject2({
          call: AssertObjectSchema2.optional()
        }).optional()
      }).optional()
    });
    ClientCapabilitiesSchema2 = object3({
      /**
       * Experimental, non-standard capabilities that the client supports.
       */
      experimental: record2(string5(), AssertObjectSchema2).optional(),
      /**
       * Present if the client supports sampling from an LLM.
       */
      sampling: object3({
        /**
         * Present if the client supports context inclusion via includeContext parameter.
         * If not declared, servers SHOULD only use `includeContext: "none"` (or omit it).
         */
        context: AssertObjectSchema2.optional(),
        /**
         * Present if the client supports tool use via tools and toolChoice parameters.
         */
        tools: AssertObjectSchema2.optional()
      }).optional(),
      /**
       * Present if the client supports eliciting user input.
       */
      elicitation: ElicitationCapabilitySchema2.optional(),
      /**
       * Present if the client supports listing roots.
       */
      roots: object3({
        /**
         * Whether the client supports issuing notifications for changes to the roots list.
         */
        listChanged: boolean5().optional()
      }).optional(),
      /**
       * Present if the client supports task creation.
       */
      tasks: ClientTasksCapabilitySchema2.optional()
    });
    InitializeRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      /**
       * The latest version of the Model Context Protocol that the client supports. The client MAY decide to support older versions as well.
       */
      protocolVersion: string5(),
      capabilities: ClientCapabilitiesSchema2,
      clientInfo: ImplementationSchema2
    });
    InitializeRequestSchema2 = RequestSchema3.extend({
      method: literal2("initialize"),
      params: InitializeRequestParamsSchema2
    });
    ServerCapabilitiesSchema3 = object3({
      /**
       * Experimental, non-standard capabilities that the server supports.
       */
      experimental: record2(string5(), AssertObjectSchema2).optional(),
      /**
       * Present if the server supports sending log messages to the client.
       */
      logging: AssertObjectSchema2.optional(),
      /**
       * Present if the server supports sending completions to the client.
       */
      completions: AssertObjectSchema2.optional(),
      /**
       * Present if the server offers any prompt templates.
       */
      prompts: object3({
        /**
         * Whether this server supports issuing notifications for changes to the prompt list.
         */
        listChanged: boolean5().optional()
      }).optional(),
      /**
       * Present if the server offers any resources to read.
       */
      resources: object3({
        /**
         * Whether this server supports clients subscribing to resource updates.
         */
        subscribe: boolean5().optional(),
        /**
         * Whether this server supports issuing notifications for changes to the resource list.
         */
        listChanged: boolean5().optional()
      }).optional(),
      /**
       * Present if the server offers any tools to call.
       */
      tools: object3({
        /**
         * Whether this server supports issuing notifications for changes to the tool list.
         */
        listChanged: boolean5().optional()
      }).optional(),
      /**
       * Present if the server supports task creation.
       */
      tasks: ServerTasksCapabilitySchema2.optional()
    });
    InitializeResultSchema3 = ResultSchema3.extend({
      /**
       * The version of the Model Context Protocol that the server wants to use. This may not match the version that the client requested. If the client cannot support this version, it MUST disconnect.
       */
      protocolVersion: string5(),
      capabilities: ServerCapabilitiesSchema3,
      serverInfo: ImplementationSchema2,
      /**
       * Instructions describing how to use the server and its features.
       *
       * This can be used by clients to improve the LLM's understanding of available tools, resources, etc. It can be thought of like a "hint" to the model. For example, this information MAY be added to the system prompt.
       */
      instructions: string5().optional()
    });
    InitializedNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/initialized"),
      params: NotificationsParamsSchema2.optional()
    });
    PingRequestSchema2 = RequestSchema3.extend({
      method: literal2("ping"),
      params: BaseRequestParamsSchema2.optional()
    });
    ProgressSchema2 = object3({
      /**
       * The progress thus far. This should increase every time progress is made, even if the total is unknown.
       */
      progress: number5(),
      /**
       * Total number of items to process (or total progress required), if known.
       */
      total: optional2(number5()),
      /**
       * An optional message describing the current progress.
       */
      message: optional2(string5())
    });
    ProgressNotificationParamsSchema2 = object3({
      ...NotificationsParamsSchema2.shape,
      ...ProgressSchema2.shape,
      /**
       * The progress token which was given in the initial request, used to associate this notification with the request that is proceeding.
       */
      progressToken: ProgressTokenSchema2
    });
    ProgressNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/progress"),
      params: ProgressNotificationParamsSchema2
    });
    PaginatedRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      /**
       * An opaque token representing the current pagination position.
       * If provided, the server should return results starting after this cursor.
       */
      cursor: CursorSchema2.optional()
    });
    PaginatedRequestSchema2 = RequestSchema3.extend({
      params: PaginatedRequestParamsSchema2.optional()
    });
    PaginatedResultSchema3 = ResultSchema3.extend({
      /**
       * An opaque token representing the pagination position after the last returned result.
       * If present, there may be more results available.
       */
      nextCursor: CursorSchema2.optional()
    });
    TaskStatusSchema2 = _enum2(["working", "input_required", "completed", "failed", "cancelled"]);
    TaskSchema2 = object3({
      taskId: string5(),
      status: TaskStatusSchema2,
      /**
       * Time in milliseconds to keep task results available after completion.
       * If null, the task has unlimited lifetime until manually cleaned up.
       */
      ttl: union2([number5(), _null7()]),
      /**
       * ISO 8601 timestamp when the task was created.
       */
      createdAt: string5(),
      /**
       * ISO 8601 timestamp when the task was last updated.
       */
      lastUpdatedAt: string5(),
      pollInterval: optional2(number5()),
      /**
       * Optional diagnostic message for failed tasks or other status information.
       */
      statusMessage: optional2(string5())
    });
    CreateTaskResultSchema2 = ResultSchema3.extend({
      task: TaskSchema2
    });
    TaskStatusNotificationParamsSchema2 = NotificationsParamsSchema2.merge(TaskSchema2);
    TaskStatusNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/tasks/status"),
      params: TaskStatusNotificationParamsSchema2
    });
    GetTaskRequestSchema2 = RequestSchema3.extend({
      method: literal2("tasks/get"),
      params: BaseRequestParamsSchema2.extend({
        taskId: string5()
      })
    });
    GetTaskResultSchema2 = ResultSchema3.merge(TaskSchema2);
    GetTaskPayloadRequestSchema2 = RequestSchema3.extend({
      method: literal2("tasks/result"),
      params: BaseRequestParamsSchema2.extend({
        taskId: string5()
      })
    });
    GetTaskPayloadResultSchema2 = ResultSchema3.loose();
    ListTasksRequestSchema2 = PaginatedRequestSchema2.extend({
      method: literal2("tasks/list")
    });
    ListTasksResultSchema2 = PaginatedResultSchema3.extend({
      tasks: array2(TaskSchema2)
    });
    CancelTaskRequestSchema2 = RequestSchema3.extend({
      method: literal2("tasks/cancel"),
      params: BaseRequestParamsSchema2.extend({
        taskId: string5()
      })
    });
    CancelTaskResultSchema2 = ResultSchema3.merge(TaskSchema2);
    ResourceContentsSchema3 = object3({
      /**
       * The URI of this resource.
       */
      uri: string5(),
      /**
       * The MIME type of this resource, if known.
       */
      mimeType: optional2(string5()),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    TextResourceContentsSchema3 = ResourceContentsSchema3.extend({
      /**
       * The text of the item. This must only be set if the item can actually be represented as text (not binary data).
       */
      text: string5()
    });
    Base64Schema2 = string5().refine((val) => {
      try {
        atob(val);
        return true;
      } catch {
        return false;
      }
    }, { message: "Invalid Base64 string" });
    BlobResourceContentsSchema3 = ResourceContentsSchema3.extend({
      /**
       * A base64-encoded string representing the binary data of the item.
       */
      blob: Base64Schema2
    });
    RoleSchema2 = _enum2(["user", "assistant"]);
    AnnotationsSchema2 = object3({
      /**
       * Intended audience(s) for the resource.
       */
      audience: array2(RoleSchema2).optional(),
      /**
       * Importance hint for the resource, from 0 (least) to 1 (most).
       */
      priority: number5().min(0).max(1).optional(),
      /**
       * ISO 8601 timestamp for the most recent modification.
       */
      lastModified: iso_exports2.datetime({ offset: true }).optional()
    });
    ResourceSchema2 = object3({
      ...BaseMetadataSchema2.shape,
      ...IconsSchema2.shape,
      /**
       * The URI of this resource.
       */
      uri: string5(),
      /**
       * A description of what this resource represents.
       *
       * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
       */
      description: optional2(string5()),
      /**
       * The MIME type of this resource, if known.
       */
      mimeType: optional2(string5()),
      /**
       * Optional annotations for the client.
       */
      annotations: AnnotationsSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: optional2(looseObject2({}))
    });
    ResourceTemplateSchema2 = object3({
      ...BaseMetadataSchema2.shape,
      ...IconsSchema2.shape,
      /**
       * A URI template (according to RFC 6570) that can be used to construct resource URIs.
       */
      uriTemplate: string5(),
      /**
       * A description of what this template is for.
       *
       * This can be used by clients to improve the LLM's understanding of available resources. It can be thought of like a "hint" to the model.
       */
      description: optional2(string5()),
      /**
       * The MIME type for all resources that match this template. This should only be included if all resources matching this template have the same type.
       */
      mimeType: optional2(string5()),
      /**
       * Optional annotations for the client.
       */
      annotations: AnnotationsSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: optional2(looseObject2({}))
    });
    ListResourcesRequestSchema2 = PaginatedRequestSchema2.extend({
      method: literal2("resources/list")
    });
    ListResourcesResultSchema2 = PaginatedResultSchema3.extend({
      resources: array2(ResourceSchema2)
    });
    ListResourceTemplatesRequestSchema2 = PaginatedRequestSchema2.extend({
      method: literal2("resources/templates/list")
    });
    ListResourceTemplatesResultSchema2 = PaginatedResultSchema3.extend({
      resourceTemplates: array2(ResourceTemplateSchema2)
    });
    ResourceRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      /**
       * The URI of the resource to read. The URI can use any protocol; it is up to the server how to interpret it.
       *
       * @format uri
       */
      uri: string5()
    });
    ReadResourceRequestParamsSchema2 = ResourceRequestParamsSchema2;
    ReadResourceRequestSchema2 = RequestSchema3.extend({
      method: literal2("resources/read"),
      params: ReadResourceRequestParamsSchema2
    });
    ReadResourceResultSchema2 = ResultSchema3.extend({
      contents: array2(union2([TextResourceContentsSchema3, BlobResourceContentsSchema3]))
    });
    ResourceListChangedNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/resources/list_changed"),
      params: NotificationsParamsSchema2.optional()
    });
    SubscribeRequestParamsSchema2 = ResourceRequestParamsSchema2;
    SubscribeRequestSchema2 = RequestSchema3.extend({
      method: literal2("resources/subscribe"),
      params: SubscribeRequestParamsSchema2
    });
    UnsubscribeRequestParamsSchema2 = ResourceRequestParamsSchema2;
    UnsubscribeRequestSchema2 = RequestSchema3.extend({
      method: literal2("resources/unsubscribe"),
      params: UnsubscribeRequestParamsSchema2
    });
    ResourceUpdatedNotificationParamsSchema2 = NotificationsParamsSchema2.extend({
      /**
       * The URI of the resource that has been updated. This might be a sub-resource of the one that the client actually subscribed to.
       */
      uri: string5()
    });
    ResourceUpdatedNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/resources/updated"),
      params: ResourceUpdatedNotificationParamsSchema2
    });
    PromptArgumentSchema2 = object3({
      /**
       * The name of the argument.
       */
      name: string5(),
      /**
       * A human-readable description of the argument.
       */
      description: optional2(string5()),
      /**
       * Whether this argument must be provided.
       */
      required: optional2(boolean5())
    });
    PromptSchema2 = object3({
      ...BaseMetadataSchema2.shape,
      ...IconsSchema2.shape,
      /**
       * An optional description of what this prompt provides
       */
      description: optional2(string5()),
      /**
       * A list of arguments to use for templating the prompt.
       */
      arguments: optional2(array2(PromptArgumentSchema2)),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: optional2(looseObject2({}))
    });
    ListPromptsRequestSchema2 = PaginatedRequestSchema2.extend({
      method: literal2("prompts/list")
    });
    ListPromptsResultSchema2 = PaginatedResultSchema3.extend({
      prompts: array2(PromptSchema2)
    });
    GetPromptRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      /**
       * The name of the prompt or prompt template.
       */
      name: string5(),
      /**
       * Arguments to use for templating the prompt.
       */
      arguments: record2(string5(), string5()).optional()
    });
    GetPromptRequestSchema2 = RequestSchema3.extend({
      method: literal2("prompts/get"),
      params: GetPromptRequestParamsSchema2
    });
    TextContentSchema3 = object3({
      type: literal2("text"),
      /**
       * The text content of the message.
       */
      text: string5(),
      /**
       * Optional annotations for the client.
       */
      annotations: AnnotationsSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    ImageContentSchema3 = object3({
      type: literal2("image"),
      /**
       * The base64-encoded image data.
       */
      data: Base64Schema2,
      /**
       * The MIME type of the image. Different providers may support different image types.
       */
      mimeType: string5(),
      /**
       * Optional annotations for the client.
       */
      annotations: AnnotationsSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    AudioContentSchema2 = object3({
      type: literal2("audio"),
      /**
       * The base64-encoded audio data.
       */
      data: Base64Schema2,
      /**
       * The MIME type of the audio. Different providers may support different audio types.
       */
      mimeType: string5(),
      /**
       * Optional annotations for the client.
       */
      annotations: AnnotationsSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    ToolUseContentSchema2 = object3({
      type: literal2("tool_use"),
      /**
       * The name of the tool to invoke.
       * Must match a tool name from the request's tools array.
       */
      name: string5(),
      /**
       * Unique identifier for this tool call.
       * Used to correlate with ToolResultContent in subsequent messages.
       */
      id: string5(),
      /**
       * Arguments to pass to the tool.
       * Must conform to the tool's inputSchema.
       */
      input: record2(string5(), unknown2()),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    EmbeddedResourceSchema3 = object3({
      type: literal2("resource"),
      resource: union2([TextResourceContentsSchema3, BlobResourceContentsSchema3]),
      /**
       * Optional annotations for the client.
       */
      annotations: AnnotationsSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    ResourceLinkSchema2 = ResourceSchema2.extend({
      type: literal2("resource_link")
    });
    ContentBlockSchema2 = union2([
      TextContentSchema3,
      ImageContentSchema3,
      AudioContentSchema2,
      ResourceLinkSchema2,
      EmbeddedResourceSchema3
    ]);
    PromptMessageSchema2 = object3({
      role: RoleSchema2,
      content: ContentBlockSchema2
    });
    GetPromptResultSchema2 = ResultSchema3.extend({
      /**
       * An optional description for the prompt.
       */
      description: string5().optional(),
      messages: array2(PromptMessageSchema2)
    });
    PromptListChangedNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/prompts/list_changed"),
      params: NotificationsParamsSchema2.optional()
    });
    ToolAnnotationsSchema2 = object3({
      /**
       * A human-readable title for the tool.
       */
      title: string5().optional(),
      /**
       * If true, the tool does not modify its environment.
       *
       * Default: false
       */
      readOnlyHint: boolean5().optional(),
      /**
       * If true, the tool may perform destructive updates to its environment.
       * If false, the tool performs only additive updates.
       *
       * (This property is meaningful only when `readOnlyHint == false`)
       *
       * Default: true
       */
      destructiveHint: boolean5().optional(),
      /**
       * If true, calling the tool repeatedly with the same arguments
       * will have no additional effect on the its environment.
       *
       * (This property is meaningful only when `readOnlyHint == false`)
       *
       * Default: false
       */
      idempotentHint: boolean5().optional(),
      /**
       * If true, this tool may interact with an "open world" of external
       * entities. If false, the tool's domain of interaction is closed.
       * For example, the world of a web search tool is open, whereas that
       * of a memory tool is not.
       *
       * Default: true
       */
      openWorldHint: boolean5().optional()
    });
    ToolExecutionSchema2 = object3({
      /**
       * Indicates the tool's preference for task-augmented execution.
       * - "required": Clients MUST invoke the tool as a task
       * - "optional": Clients MAY invoke the tool as a task or normal request
       * - "forbidden": Clients MUST NOT attempt to invoke the tool as a task
       *
       * If not present, defaults to "forbidden".
       */
      taskSupport: _enum2(["required", "optional", "forbidden"]).optional()
    });
    ToolSchema3 = object3({
      ...BaseMetadataSchema2.shape,
      ...IconsSchema2.shape,
      /**
       * A human-readable description of the tool.
       */
      description: string5().optional(),
      /**
       * A JSON Schema 2020-12 object defining the expected parameters for the tool.
       * Must have type: 'object' at the root level per MCP spec.
       */
      inputSchema: object3({
        type: literal2("object"),
        properties: record2(string5(), AssertObjectSchema2).optional(),
        required: array2(string5()).optional()
      }).catchall(unknown2()),
      /**
       * An optional JSON Schema 2020-12 object defining the structure of the tool's output
       * returned in the structuredContent field of a CallToolResult.
       * Must have type: 'object' at the root level per MCP spec.
       */
      outputSchema: object3({
        type: literal2("object"),
        properties: record2(string5(), AssertObjectSchema2).optional(),
        required: array2(string5()).optional()
      }).catchall(unknown2()).optional(),
      /**
       * Optional additional tool information.
       */
      annotations: ToolAnnotationsSchema2.optional(),
      /**
       * Execution-related properties for this tool.
       */
      execution: ToolExecutionSchema2.optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    ListToolsRequestSchema2 = PaginatedRequestSchema2.extend({
      method: literal2("tools/list")
    });
    ListToolsResultSchema3 = PaginatedResultSchema3.extend({
      tools: array2(ToolSchema3)
    });
    CallToolResultSchema3 = ResultSchema3.extend({
      /**
       * A list of content objects that represent the result of the tool call.
       *
       * If the Tool does not define an outputSchema, this field MUST be present in the result.
       * For backwards compatibility, this field is always present, but it may be empty.
       */
      content: array2(ContentBlockSchema2).default([]),
      /**
       * An object containing structured tool output.
       *
       * If the Tool defines an outputSchema, this field MUST be present in the result, and contain a JSON object that matches the schema.
       */
      structuredContent: record2(string5(), unknown2()).optional(),
      /**
       * Whether the tool call ended in an error.
       *
       * If not set, this is assumed to be false (the call was successful).
       *
       * Any errors that originate from the tool SHOULD be reported inside the result
       * object, with `isError` set to true, _not_ as an MCP protocol-level error
       * response. Otherwise, the LLM would not be able to see that an error occurred
       * and self-correct.
       *
       * However, any errors in _finding_ the tool, an error indicating that the
       * server does not support tool calls, or any other exceptional conditions,
       * should be reported as an MCP error response.
       */
      isError: boolean5().optional()
    });
    CompatibilityCallToolResultSchema2 = CallToolResultSchema3.or(ResultSchema3.extend({
      toolResult: unknown2()
    }));
    CallToolRequestParamsSchema2 = TaskAugmentedRequestParamsSchema2.extend({
      /**
       * The name of the tool to call.
       */
      name: string5(),
      /**
       * Arguments to pass to the tool.
       */
      arguments: record2(string5(), unknown2()).optional()
    });
    CallToolRequestSchema2 = RequestSchema3.extend({
      method: literal2("tools/call"),
      params: CallToolRequestParamsSchema2
    });
    ToolListChangedNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/tools/list_changed"),
      params: NotificationsParamsSchema2.optional()
    });
    ListChangedOptionsBaseSchema2 = object3({
      /**
       * If true, the list will be refreshed automatically when a list changed notification is received.
       * The callback will be called with the updated list.
       *
       * If false, the callback will be called with null items, allowing manual refresh.
       *
       * @default true
       */
      autoRefresh: boolean5().default(true),
      /**
       * Debounce time in milliseconds for list changed notification processing.
       *
       * Multiple notifications received within this timeframe will only trigger one refresh.
       * Set to 0 to disable debouncing.
       *
       * @default 300
       */
      debounceMs: number5().int().nonnegative().default(300)
    });
    LoggingLevelSchema2 = _enum2(["debug", "info", "notice", "warning", "error", "critical", "alert", "emergency"]);
    SetLevelRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      /**
       * The level of logging that the client wants to receive from the server. The server should send all logs at this level and higher (i.e., more severe) to the client as notifications/logging/message.
       */
      level: LoggingLevelSchema2
    });
    SetLevelRequestSchema2 = RequestSchema3.extend({
      method: literal2("logging/setLevel"),
      params: SetLevelRequestParamsSchema2
    });
    LoggingMessageNotificationParamsSchema2 = NotificationsParamsSchema2.extend({
      /**
       * The severity of this log message.
       */
      level: LoggingLevelSchema2,
      /**
       * An optional name of the logger issuing this message.
       */
      logger: string5().optional(),
      /**
       * The data to be logged, such as a string message or an object. Any JSON serializable type is allowed here.
       */
      data: unknown2()
    });
    LoggingMessageNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/message"),
      params: LoggingMessageNotificationParamsSchema2
    });
    ModelHintSchema2 = object3({
      /**
       * A hint for a model name.
       */
      name: string5().optional()
    });
    ModelPreferencesSchema2 = object3({
      /**
       * Optional hints to use for model selection.
       */
      hints: array2(ModelHintSchema2).optional(),
      /**
       * How much to prioritize cost when selecting a model.
       */
      costPriority: number5().min(0).max(1).optional(),
      /**
       * How much to prioritize sampling speed (latency) when selecting a model.
       */
      speedPriority: number5().min(0).max(1).optional(),
      /**
       * How much to prioritize intelligence and capabilities when selecting a model.
       */
      intelligencePriority: number5().min(0).max(1).optional()
    });
    ToolChoiceSchema2 = object3({
      /**
       * Controls when tools are used:
       * - "auto": Model decides whether to use tools (default)
       * - "required": Model MUST use at least one tool before completing
       * - "none": Model MUST NOT use any tools
       */
      mode: _enum2(["auto", "required", "none"]).optional()
    });
    ToolResultContentSchema2 = object3({
      type: literal2("tool_result"),
      toolUseId: string5().describe("The unique identifier for the corresponding tool call."),
      content: array2(ContentBlockSchema2).default([]),
      structuredContent: object3({}).loose().optional(),
      isError: boolean5().optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    SamplingContentSchema2 = discriminatedUnion2("type", [TextContentSchema3, ImageContentSchema3, AudioContentSchema2]);
    SamplingMessageContentBlockSchema2 = discriminatedUnion2("type", [
      TextContentSchema3,
      ImageContentSchema3,
      AudioContentSchema2,
      ToolUseContentSchema2,
      ToolResultContentSchema2
    ]);
    SamplingMessageSchema2 = object3({
      role: RoleSchema2,
      content: union2([SamplingMessageContentBlockSchema2, array2(SamplingMessageContentBlockSchema2)]),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    CreateMessageRequestParamsSchema2 = TaskAugmentedRequestParamsSchema2.extend({
      messages: array2(SamplingMessageSchema2),
      /**
       * The server's preferences for which model to select. The client MAY modify or omit this request.
       */
      modelPreferences: ModelPreferencesSchema2.optional(),
      /**
       * An optional system prompt the server wants to use for sampling. The client MAY modify or omit this prompt.
       */
      systemPrompt: string5().optional(),
      /**
       * A request to include context from one or more MCP servers (including the caller), to be attached to the prompt.
       * The client MAY ignore this request.
       *
       * Default is "none". Values "thisServer" and "allServers" are soft-deprecated. Servers SHOULD only use these values if the client
       * declares ClientCapabilities.sampling.context. These values may be removed in future spec releases.
       */
      includeContext: _enum2(["none", "thisServer", "allServers"]).optional(),
      temperature: number5().optional(),
      /**
       * The requested maximum number of tokens to sample (to prevent runaway completions).
       *
       * The client MAY choose to sample fewer tokens than the requested maximum.
       */
      maxTokens: number5().int(),
      stopSequences: array2(string5()).optional(),
      /**
       * Optional metadata to pass through to the LLM provider. The format of this metadata is provider-specific.
       */
      metadata: AssertObjectSchema2.optional(),
      /**
       * Tools that the model may use during generation.
       * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
       */
      tools: array2(ToolSchema3).optional(),
      /**
       * Controls how the model uses tools.
       * The client MUST return an error if this field is provided but ClientCapabilities.sampling.tools is not declared.
       * Default is `{ mode: "auto" }`.
       */
      toolChoice: ToolChoiceSchema2.optional()
    });
    CreateMessageRequestSchema2 = RequestSchema3.extend({
      method: literal2("sampling/createMessage"),
      params: CreateMessageRequestParamsSchema2
    });
    CreateMessageResultSchema2 = ResultSchema3.extend({
      /**
       * The name of the model that generated the message.
       */
      model: string5(),
      /**
       * The reason why sampling stopped, if known.
       *
       * Standard values:
       * - "endTurn": Natural end of the assistant's turn
       * - "stopSequence": A stop sequence was encountered
       * - "maxTokens": Maximum token limit was reached
       *
       * This field is an open string to allow for provider-specific stop reasons.
       */
      stopReason: optional2(_enum2(["endTurn", "stopSequence", "maxTokens"]).or(string5())),
      role: RoleSchema2,
      /**
       * Response content. Single content block (text, image, or audio).
       */
      content: SamplingContentSchema2
    });
    CreateMessageResultWithToolsSchema2 = ResultSchema3.extend({
      /**
       * The name of the model that generated the message.
       */
      model: string5(),
      /**
       * The reason why sampling stopped, if known.
       *
       * Standard values:
       * - "endTurn": Natural end of the assistant's turn
       * - "stopSequence": A stop sequence was encountered
       * - "maxTokens": Maximum token limit was reached
       * - "toolUse": The model wants to use one or more tools
       *
       * This field is an open string to allow for provider-specific stop reasons.
       */
      stopReason: optional2(_enum2(["endTurn", "stopSequence", "maxTokens", "toolUse"]).or(string5())),
      role: RoleSchema2,
      /**
       * Response content. May be a single block or array. May include ToolUseContent if stopReason is "toolUse".
       */
      content: union2([SamplingMessageContentBlockSchema2, array2(SamplingMessageContentBlockSchema2)])
    });
    BooleanSchemaSchema2 = object3({
      type: literal2("boolean"),
      title: string5().optional(),
      description: string5().optional(),
      default: boolean5().optional()
    });
    StringSchemaSchema2 = object3({
      type: literal2("string"),
      title: string5().optional(),
      description: string5().optional(),
      minLength: number5().optional(),
      maxLength: number5().optional(),
      format: _enum2(["email", "uri", "date", "date-time"]).optional(),
      default: string5().optional()
    });
    NumberSchemaSchema2 = object3({
      type: _enum2(["number", "integer"]),
      title: string5().optional(),
      description: string5().optional(),
      minimum: number5().optional(),
      maximum: number5().optional(),
      default: number5().optional()
    });
    UntitledSingleSelectEnumSchemaSchema2 = object3({
      type: literal2("string"),
      title: string5().optional(),
      description: string5().optional(),
      enum: array2(string5()),
      default: string5().optional()
    });
    TitledSingleSelectEnumSchemaSchema2 = object3({
      type: literal2("string"),
      title: string5().optional(),
      description: string5().optional(),
      oneOf: array2(object3({
        const: string5(),
        title: string5()
      })),
      default: string5().optional()
    });
    LegacyTitledEnumSchemaSchema2 = object3({
      type: literal2("string"),
      title: string5().optional(),
      description: string5().optional(),
      enum: array2(string5()),
      enumNames: array2(string5()).optional(),
      default: string5().optional()
    });
    SingleSelectEnumSchemaSchema2 = union2([UntitledSingleSelectEnumSchemaSchema2, TitledSingleSelectEnumSchemaSchema2]);
    UntitledMultiSelectEnumSchemaSchema2 = object3({
      type: literal2("array"),
      title: string5().optional(),
      description: string5().optional(),
      minItems: number5().optional(),
      maxItems: number5().optional(),
      items: object3({
        type: literal2("string"),
        enum: array2(string5())
      }),
      default: array2(string5()).optional()
    });
    TitledMultiSelectEnumSchemaSchema2 = object3({
      type: literal2("array"),
      title: string5().optional(),
      description: string5().optional(),
      minItems: number5().optional(),
      maxItems: number5().optional(),
      items: object3({
        anyOf: array2(object3({
          const: string5(),
          title: string5()
        }))
      }),
      default: array2(string5()).optional()
    });
    MultiSelectEnumSchemaSchema2 = union2([UntitledMultiSelectEnumSchemaSchema2, TitledMultiSelectEnumSchemaSchema2]);
    EnumSchemaSchema2 = union2([LegacyTitledEnumSchemaSchema2, SingleSelectEnumSchemaSchema2, MultiSelectEnumSchemaSchema2]);
    PrimitiveSchemaDefinitionSchema2 = union2([EnumSchemaSchema2, BooleanSchemaSchema2, StringSchemaSchema2, NumberSchemaSchema2]);
    ElicitRequestFormParamsSchema2 = TaskAugmentedRequestParamsSchema2.extend({
      /**
       * The elicitation mode.
       *
       * Optional for backward compatibility. Clients MUST treat missing mode as "form".
       */
      mode: literal2("form").optional(),
      /**
       * The message to present to the user describing what information is being requested.
       */
      message: string5(),
      /**
       * A restricted subset of JSON Schema.
       * Only top-level properties are allowed, without nesting.
       */
      requestedSchema: object3({
        type: literal2("object"),
        properties: record2(string5(), PrimitiveSchemaDefinitionSchema2),
        required: array2(string5()).optional()
      })
    });
    ElicitRequestURLParamsSchema2 = TaskAugmentedRequestParamsSchema2.extend({
      /**
       * The elicitation mode.
       */
      mode: literal2("url"),
      /**
       * The message to present to the user explaining why the interaction is needed.
       */
      message: string5(),
      /**
       * The ID of the elicitation, which must be unique within the context of the server.
       * The client MUST treat this ID as an opaque value.
       */
      elicitationId: string5(),
      /**
       * The URL that the user should navigate to.
       */
      url: string5().url()
    });
    ElicitRequestParamsSchema2 = union2([ElicitRequestFormParamsSchema2, ElicitRequestURLParamsSchema2]);
    ElicitRequestSchema2 = RequestSchema3.extend({
      method: literal2("elicitation/create"),
      params: ElicitRequestParamsSchema2
    });
    ElicitationCompleteNotificationParamsSchema2 = NotificationsParamsSchema2.extend({
      /**
       * The ID of the elicitation that completed.
       */
      elicitationId: string5()
    });
    ElicitationCompleteNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/elicitation/complete"),
      params: ElicitationCompleteNotificationParamsSchema2
    });
    ElicitResultSchema2 = ResultSchema3.extend({
      /**
       * The user action in response to the elicitation.
       * - "accept": User submitted the form/confirmed the action
       * - "decline": User explicitly decline the action
       * - "cancel": User dismissed without making an explicit choice
       */
      action: _enum2(["accept", "decline", "cancel"]),
      /**
       * The submitted form data, only present when action is "accept".
       * Contains values matching the requested schema.
       * Per MCP spec, content is "typically omitted" for decline/cancel actions.
       * We normalize null to undefined for leniency while maintaining type compatibility.
       */
      content: preprocess2((val) => val === null ? void 0 : val, record2(string5(), union2([string5(), number5(), boolean5(), array2(string5())])).optional())
    });
    ResourceTemplateReferenceSchema2 = object3({
      type: literal2("ref/resource"),
      /**
       * The URI or URI template of the resource.
       */
      uri: string5()
    });
    PromptReferenceSchema2 = object3({
      type: literal2("ref/prompt"),
      /**
       * The name of the prompt or prompt template
       */
      name: string5()
    });
    CompleteRequestParamsSchema2 = BaseRequestParamsSchema2.extend({
      ref: union2([PromptReferenceSchema2, ResourceTemplateReferenceSchema2]),
      /**
       * The argument's information
       */
      argument: object3({
        /**
         * The name of the argument
         */
        name: string5(),
        /**
         * The value of the argument to use for completion matching.
         */
        value: string5()
      }),
      context: object3({
        /**
         * Previously-resolved variables in a URI template or prompt.
         */
        arguments: record2(string5(), string5()).optional()
      }).optional()
    });
    CompleteRequestSchema2 = RequestSchema3.extend({
      method: literal2("completion/complete"),
      params: CompleteRequestParamsSchema2
    });
    CompleteResultSchema2 = ResultSchema3.extend({
      completion: looseObject2({
        /**
         * An array of completion values. Must not exceed 100 items.
         */
        values: array2(string5()).max(100),
        /**
         * The total number of completion options available. This can exceed the number of values actually sent in the response.
         */
        total: optional2(number5().int()),
        /**
         * Indicates whether there are additional completion options beyond those provided in the current response, even if the exact total is unknown.
         */
        hasMore: optional2(boolean5())
      })
    });
    RootSchema2 = object3({
      /**
       * The URI identifying the root. This *must* start with file:// for now.
       */
      uri: string5().startsWith("file://"),
      /**
       * An optional name for the root.
       */
      name: string5().optional(),
      /**
       * See [MCP specification](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/47339c03c143bb4ec01a26e721a1b8fe66634ebe/docs/specification/draft/basic/index.mdx#general-fields)
       * for notes on _meta usage.
       */
      _meta: record2(string5(), unknown2()).optional()
    });
    ListRootsRequestSchema2 = RequestSchema3.extend({
      method: literal2("roots/list"),
      params: BaseRequestParamsSchema2.optional()
    });
    ListRootsResultSchema2 = ResultSchema3.extend({
      roots: array2(RootSchema2)
    });
    RootsListChangedNotificationSchema2 = NotificationSchema2.extend({
      method: literal2("notifications/roots/list_changed"),
      params: NotificationsParamsSchema2.optional()
    });
    ClientRequestSchema2 = union2([
      PingRequestSchema2,
      InitializeRequestSchema2,
      CompleteRequestSchema2,
      SetLevelRequestSchema2,
      GetPromptRequestSchema2,
      ListPromptsRequestSchema2,
      ListResourcesRequestSchema2,
      ListResourceTemplatesRequestSchema2,
      ReadResourceRequestSchema2,
      SubscribeRequestSchema2,
      UnsubscribeRequestSchema2,
      CallToolRequestSchema2,
      ListToolsRequestSchema2,
      GetTaskRequestSchema2,
      GetTaskPayloadRequestSchema2,
      ListTasksRequestSchema2,
      CancelTaskRequestSchema2
    ]);
    ClientNotificationSchema2 = union2([
      CancelledNotificationSchema2,
      ProgressNotificationSchema2,
      InitializedNotificationSchema2,
      RootsListChangedNotificationSchema2,
      TaskStatusNotificationSchema2
    ]);
    ClientResultSchema2 = union2([
      EmptyResultSchema2,
      CreateMessageResultSchema2,
      CreateMessageResultWithToolsSchema2,
      ElicitResultSchema2,
      ListRootsResultSchema2,
      GetTaskResultSchema2,
      ListTasksResultSchema2,
      CreateTaskResultSchema2
    ]);
    ServerRequestSchema2 = union2([
      PingRequestSchema2,
      CreateMessageRequestSchema2,
      ElicitRequestSchema2,
      ListRootsRequestSchema2,
      GetTaskRequestSchema2,
      GetTaskPayloadRequestSchema2,
      ListTasksRequestSchema2,
      CancelTaskRequestSchema2
    ]);
    ServerNotificationSchema2 = union2([
      CancelledNotificationSchema2,
      ProgressNotificationSchema2,
      LoggingMessageNotificationSchema2,
      ResourceUpdatedNotificationSchema2,
      ResourceListChangedNotificationSchema2,
      ToolListChangedNotificationSchema2,
      PromptListChangedNotificationSchema2,
      TaskStatusNotificationSchema2,
      ElicitationCompleteNotificationSchema2
    ]);
    ServerResultSchema2 = union2([
      EmptyResultSchema2,
      InitializeResultSchema3,
      CompleteResultSchema2,
      GetPromptResultSchema2,
      ListPromptsResultSchema2,
      ListResourcesResultSchema2,
      ListResourceTemplatesResultSchema2,
      ReadResourceResultSchema2,
      CallToolResultSchema3,
      ListToolsResultSchema3,
      GetTaskResultSchema2,
      ListTasksResultSchema2,
      CreateTaskResultSchema2
    ]);
  }
});

