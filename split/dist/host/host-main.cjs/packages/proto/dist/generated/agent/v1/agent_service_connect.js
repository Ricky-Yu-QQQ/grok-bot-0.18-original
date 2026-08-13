// ../packages/proto/dist/generated/agent/v1/agent_service_connect.js
var AgentService;
var init_agent_service_connect = __esm({
  "../packages/proto/dist/generated/agent/v1/agent_service_connect.js"() {
    "use strict";
    init_agent_service_pb();
    init_esm();
    init_bidi_pb();
    AgentService = {
      typeName: "agent.v1.AgentService",
      methods: {
        /**
         * @generated from rpc agent.v1.AgentService.Run
         */
        run: {
          name: "Run",
          I: AgentClientMessage,
          O: AgentServerMessage,
          kind: MethodKind.BiDiStreaming
        },
        /**
         * @generated from rpc agent.v1.AgentService.RunSSE
         */
        runSSE: {
          name: "RunSSE",
          I: BidiRequestId,
          O: AgentServerMessage,
          kind: MethodKind.ServerStreaming
        },
        /**
         * @generated from rpc agent.v1.AgentService.RunPoll
         */
        runPoll: {
          name: "RunPoll",
          I: BidiPollRequest,
          O: BidiPollResponse,
          kind: MethodKind.ServerStreaming
        },
        /**
         * Generate a very short, succinct agent name from the provided user message.
         *
         * @generated from rpc agent.v1.AgentService.NameAgent
         */
        nameAgent: {
          name: "NameAgent",
          I: NameAgentRequest,
          O: NameAgentResponse,
          kind: MethodKind.Unary
        },
        /**
         * Update persisted metadata for a conversation.
         *
         * @generated from rpc agent.v1.AgentService.UpdateConversationMetadata
         */
        updateConversationMetadata: {
          name: "UpdateConversationMetadata",
          I: UpdateConversationMetadataRequest,
          O: UpdateConversationMetadataResponse,
          kind: MethodKind.Unary
        },
        /**
         * Generate a short overview for a formatted transcript conversation.
         *
         * @generated from rpc agent.v1.AgentService.CreateTranscriptOverview
         */
        createTranscriptOverview: {
          name: "CreateTranscriptOverview",
          I: CreateTranscriptOverviewRequest,
          O: CreateTranscriptOverviewResponse,
          kind: MethodKind.Unary
        },
        /**
         * @generated from rpc agent.v1.AgentService.GetUsableModels
         */
        getUsableModels: {
          name: "GetUsableModels",
          I: GetUsableModelsRequest,
          O: GetUsableModelsResponse,
          kind: MethodKind.Unary
        },
        /**
         * @generated from rpc agent.v1.AgentService.GetDefaultModelForCli
         */
        getDefaultModelForCli: {
          name: "GetDefaultModelForCli",
          I: GetDefaultModelForCliRequest,
          O: GetDefaultModelForCliResponse,
          kind: MethodKind.Unary
        },
        /**
         * Internal endpoint: returns all allowed model intents for devs
         *
         * @generated from rpc agent.v1.AgentService.GetAllowedModelIntents
         */
        getAllowedModelIntents: {
          name: "GetAllowedModelIntents",
          I: GetAllowedModelIntentsRequest,
          O: GetAllowedModelIntentsResponse,
          kind: MethodKind.Unary
        },
        /**
         * Upload blobs created during conversation cloning so they reach the
         * Kafka telemetry pipeline.
         *
         * @generated from rpc agent.v1.AgentService.UploadConversationBlobs
         */
        uploadConversationBlobs: {
          name: "UploadConversationBlobs",
          I: UploadConversationBlobsRequest,
          O: UploadConversationBlobsResponse,
          kind: MethodKind.Unary
        },
        /**
         * Explicitly publish a completed same-host local-agent run to internal
         * Prompt Quality. The server derives user identity and the destination.
         *
         * @generated from rpc agent.v1.AgentService.UploadLocalAgentRunToPromptQuality
         */
        uploadLocalAgentRunToPromptQuality: {
          name: "UploadLocalAgentRunToPromptQuality",
          I: UploadLocalAgentRunToPromptQualityRequest,
          O: UploadLocalAgentRunToPromptQualityResponse,
          kind: MethodKind.Unary
        },
        /**
         * Create or renew short-lived URLs for user-attached agent media.
         *
         * @generated from rpc agent.v1.AgentService.GetSignedUrlForAttachedMedia
         */
        getSignedUrlForAttachedMedia: {
          name: "GetSignedUrlForAttachedMedia",
          I: GetSignedUrlForAttachedMediaRequest,
          O: GetSignedUrlForAttachedMediaResponse,
          kind: MethodKind.Unary
        },
        /**
         * Record that a conversation was cloned. Called once per clone, separately
         * from blob uploads which may be chunked into multiple RPCs.
         *
         * @generated from rpc agent.v1.AgentService.NotifyConversationClone
         */
        notifyConversationClone: {
          name: "NotifyConversationClone",
          I: NotifyConversationCloneRequest,
          O: NotifyConversationCloneResponse,
          kind: MethodKind.Unary
        },
        /**
         * Called by the client on every new chat creation. The backend evaluates
         * server-side experiments and returns an optional model switch directive
         * with UI variant and copy, so nudge logic lives entirely server-side.
         *
         * @generated from rpc agent.v1.AgentService.GetNewChatNudgeLegacyModelPicker
         */
        getNewChatNudgeLegacyModelPicker: {
          name: "GetNewChatNudgeLegacyModelPicker",
          I: GetNewChatNudgeLegacyModelPickerRequest,
          O: GetNewChatNudgeLegacyModelPickerResponse,
          kind: MethodKind.Unary
        },
        /**
         * @generated from rpc agent.v1.AgentService.GetNewChatNudgeParameterizedModelPicker
         */
        getNewChatNudgeParameterizedModelPicker: {
          name: "GetNewChatNudgeParameterizedModelPicker",
          I: GetNewChatNudgeParameterizedModelPickerRequest,
          O: GetNewChatNudgeParameterizedModelPickerResponse,
          kind: MethodKind.Unary
        },
        /**
         * Fetch the immutable context-usage snapshot selected by a conversation
         * checkpoint. Called only when the user opens the context usage report.
         *
         * @generated from rpc agent.v1.AgentService.GetPromptContextUsage
         */
        getPromptContextUsage: {
          name: "GetPromptContextUsage",
          I: GetPromptContextUsageRequest,
          O: GetPromptContextUsageResponse,
          kind: MethodKind.Unary
        }
      }
    };
  }
});

// src/shared/agents/agent-model.ts
var SAND_DEFAULT_MODEL_ID, SAND_DEFAULT_MODEL_SELECTION;
var init_agent_model = __esm({
  "src/shared/agents/agent-model.ts"() {
    "use strict";
    SAND_DEFAULT_MODEL_ID = "grok-4.5";
    SAND_DEFAULT_MODEL_SELECTION = {
      modelId: SAND_DEFAULT_MODEL_ID,
      maxMode: true,
      parameters: [
        { id: "effort", value: "high" },
        { id: "fast", value: "true" }
      ]
    };
  }
});

// src/shared/agents/sand-agent-model.ts
function resolveComputerUseModelSelection({
  storedModel,
  overrideModel
}) {
  return overrideModel ?? storedModel;
}
var SAND_SUMMARIZATION_MODEL_ID, SAND_COMPUTER_USE_SUBAGENT_MODEL_ID, sandAgentModelParameterSchema, sandAgentDefaultModelSchema, sandComputerUseModelSchema, sandBrowserUseModelSchema, SAND_COMPUTER_USE_MODEL_SELECTION;
var init_sand_agent_model = __esm({
  "src/shared/agents/sand-agent-model.ts"() {
    "use strict";
    init_zod();
    init_agent_model();
    SAND_SUMMARIZATION_MODEL_ID = "gemini-2.5-flash";
    SAND_COMPUTER_USE_SUBAGENT_MODEL_ID = "claude-opus-4-8";
    sandAgentModelParameterSchema = external_exports.object({
      id: external_exports.string().min(1),
      value: external_exports.string()
    });
    sandAgentDefaultModelSchema = external_exports.object({
      modelId: external_exports.string().min(1),
      maxMode: external_exports.boolean(),
      parameters: external_exports.array(sandAgentModelParameterSchema)
    });
    sandComputerUseModelSchema = sandAgentDefaultModelSchema.refine(
      (model) => model.modelId.trim().length > 0,
      { path: ["modelId"] }
    );
    sandBrowserUseModelSchema = sandAgentDefaultModelSchema.refine(
      (model) => model.modelId.trim().length > 0,
      { path: ["modelId"] }
    );
    SAND_COMPUTER_USE_MODEL_SELECTION = {
      modelId: SAND_COMPUTER_USE_SUBAGENT_MODEL_ID,
      maxMode: false,
      parameters: [
        { id: "thinking", value: "false" },
        { id: "effort", value: "low" }
      ]
    };
  }
});

// src/shared/observability/request-lineage.ts
function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]/g, "");
}
function buildSandRequestLineageHeaders(lineage) {
  if (lineage == null) {
    return {};
  }
  return {
    "x-parent-request-id": sanitizeHeaderValue(lineage.parentRequestId),
    "x-root-parent-request-id": sanitizeHeaderValue(lineage.rootParentRequestId),
    ...lineage.parentAgentToolCallId != null ? {
      "x-parent-agent-tool-call-id": sanitizeHeaderValue(lineage.parentAgentToolCallId)
    } : {}
  };
}
var init_request_lineage = __esm({
  "src/shared/observability/request-lineage.ts"() {
    "use strict";
  }
});

// src/shared/node/cursor-token.ts
function parseJwtPayload(token) {
  const [, payload] = token.split(".");
  if (payload == null || payload.length === 0) return null;
  try {
    const raw = Buffer.from(payload, "base64url").toString("utf8");
    const parsed = jwtPayloadSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
function accountCacheScope(accessToken) {
  const principal = parseJwtPayload(accessToken)?.sub ?? accessToken;
  return (0, import_node_crypto11.createHash)("sha256").update(principal).digest("hex");
}
function getAccessTokenExpiryMs(token) {
  const payload = parseJwtPayload(token);
  return payload?.exp != null ? payload.exp * 1e3 : null;
}
function getConfiguredBackendUrl() {
  return new URL(
    process.env.SAND_BACKEND_URL ?? process.env.CURSOR_API_BASE_URL ?? DEFAULT_CURSOR_BACKEND_URL
  ).toString();
}
var import_node_crypto11, DEFAULT_CURSOR_BACKEND_URL, TOKEN_REFRESH_LEEWAY_MS, jwtPayloadSchema;
var init_cursor_token = __esm({
  "src/shared/node/cursor-token.ts"() {
    "use strict";
    import_node_crypto11 = require("node:crypto");
    init_zod();
    DEFAULT_CURSOR_BACKEND_URL = "https://api2.cursor.sh";
    TOKEN_REFRESH_LEEWAY_MS = 5 * 60 * 1e3;
    jwtPayloadSchema = external_exports.object({
      email: external_exports.string().optional(),
      exp: external_exports.number().optional(),
      sub: external_exports.string().optional()
    }).passthrough();
  }
});

// src/shared/node/sand-variant.ts
function isSandPackaged() {
  return process.env.SAND_PACKAGED === "1";
}
function isSandLabBuild() {
  return process.env.SAND_LAB === "1";
}
function getSandVariant() {
  return !isSandPackaged() ? "sand-dev" : isSandLabBuild() ? "sand-lab" : "sand";
}
var init_sand_variant = __esm({
  "src/shared/node/sand-variant.ts"() {
    "use strict";
  }
});

// src/shared/node/sand-client-metadata.ts
function getSandClientBaseVersion() {
  const stamped = process.env.SAND_CLIENT_APP_VERSION?.trim() ?? "";
  return STAMPED_VERSION_BASE.exec(stamped)?.[1] ?? SAND_CLIENT_FALLBACK_BASE_VERSION;
}
function getSandBoxNamespace() {
  const ownerNamespace = process.env.SAND_BOX_OWNER_NAMESPACE?.trim();
  if (ownerNamespace === "dev" || ownerNamespace === "lab") {
    return ownerNamespace;
  }
  switch (getSandVariant()) {
    case "sand-dev":
      return "dev";
    case "sand-lab":
      return "lab";
    default:
      return "prod";
  }
}
function getSandClientVersion() {
  const baseVersion = getSandClientBaseVersion();
  switch (getSandBoxNamespace()) {
    case "dev":
      return `${baseVersion}${SAND_CLIENT_VERSION_DEV_SUFFIX}`;
    case "lab":
      return `${baseVersion}${SAND_CLIENT_VERSION_LAB_SUFFIX}`;
    case "prod":
      return baseVersion;
  }
}
function getSandBackendClientHeaders() {
  return {
    "x-cursor-client-type": SAND_CLIENT_TYPE,
    "x-cursor-client-version": getSandClientVersion(),
    "x-sand-box-namespace": getSandBoxNamespace()
  };
}
var SAND_CLIENT_TYPE, SAND_CLIENT_FALLBACK_BASE_VERSION, SAND_CLIENT_VERSION_DEV_SUFFIX, SAND_CLIENT_VERSION_LAB_SUFFIX, STAMPED_VERSION_BASE, SAND_BOX_NAMESPACE_HEADER;
var init_sand_client_metadata = __esm({
  "src/shared/node/sand-client-metadata.ts"() {
    "use strict";
    init_sand_variant();
    SAND_CLIENT_TYPE = "sand";
    SAND_CLIENT_FALLBACK_BASE_VERSION = "0.1.0";
    SAND_CLIENT_VERSION_DEV_SUFFIX = "-dev";
    SAND_CLIENT_VERSION_LAB_SUFFIX = "-lab";
    STAMPED_VERSION_BASE = /^(\d+\.\d+\.\d+)(?:-.+)?$/;
    SAND_BOX_NAMESPACE_HEADER = "x-sand-box-namespace";
  }
});

