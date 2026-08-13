// ../packages/proto/dist/generated/aiserver/v1/inference_pb.js
var InferenceReason, InferenceMessageRole, InferenceStreamErrorType, InferenceStreamRequest, InferenceRequestedModel, InferenceModelParameterValue, InferenceCoreMessage, InferenceReasoningPart, InferenceContentParts, InferenceContentPart, InferenceTextPart, InferenceImagePart, InferenceFilePart, InferenceToolCall, InferenceAgentTool, InferenceCustomToolFormat, InferenceNamedProviderDefinedTool, InferenceModelConfig, InferenceStreamResponse, InferenceImageDescriptionsInfo, InferenceImageDescription, InferenceTextStreamPart, InferenceThinkingStreamPart, InferenceToolCallStreamPart, InferenceUsageInfo, InferenceExtendedUsageInfo, InferenceResponseInfo, InferenceResponseMessage, InferenceToolResultContent, InferenceToolResultPart, InferenceExtraData, InferenceTokenLogprobs, InferenceTokenIds, InferenceRoutingRow, InferenceProviderMetadataInfo, InferenceInvocationIdInfo, InferenceStreamError, InferenceProviderOptions, InferenceCursorOptions, InferenceAnthropicOptions, InferenceCacheControl, AgentFollowupCategorizationRequest, AgentPostTurnLabelingRequest;
var init_inference_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/inference_pb.js"() {
    "use strict";
    init_esm();
    (function(InferenceReason2) {
      InferenceReason2[InferenceReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      InferenceReason2[InferenceReason2["GEMINI_VIDEO_SUBAGENT"] = 1] = "GEMINI_VIDEO_SUBAGENT";
    })(InferenceReason || (InferenceReason = {}));
    proto3.util.setEnumType(InferenceReason, "aiserver.v1.InferenceReason", [
      { no: 0, name: "INFERENCE_REASON_UNSPECIFIED" },
      { no: 1, name: "INFERENCE_REASON_GEMINI_VIDEO_SUBAGENT" }
    ]);
    (function(InferenceMessageRole2) {
      InferenceMessageRole2[InferenceMessageRole2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      InferenceMessageRole2[InferenceMessageRole2["USER"] = 1] = "USER";
      InferenceMessageRole2[InferenceMessageRole2["ASSISTANT"] = 2] = "ASSISTANT";
      InferenceMessageRole2[InferenceMessageRole2["TOOL"] = 3] = "TOOL";
      InferenceMessageRole2[InferenceMessageRole2["SYSTEM"] = 4] = "SYSTEM";
    })(InferenceMessageRole || (InferenceMessageRole = {}));
    proto3.util.setEnumType(InferenceMessageRole, "aiserver.v1.InferenceMessageRole", [
      { no: 0, name: "INFERENCE_MESSAGE_ROLE_UNSPECIFIED" },
      { no: 1, name: "INFERENCE_MESSAGE_ROLE_USER" },
      { no: 2, name: "INFERENCE_MESSAGE_ROLE_ASSISTANT" },
      { no: 3, name: "INFERENCE_MESSAGE_ROLE_TOOL" },
      { no: 4, name: "INFERENCE_MESSAGE_ROLE_SYSTEM" }
    ]);
    (function(InferenceStreamErrorType2) {
      InferenceStreamErrorType2[InferenceStreamErrorType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      InferenceStreamErrorType2[InferenceStreamErrorType2["UNKNOWN"] = 1] = "UNKNOWN";
      InferenceStreamErrorType2[InferenceStreamErrorType2["INPUT_TOKEN_LIMIT"] = 2] = "INPUT_TOKEN_LIMIT";
      InferenceStreamErrorType2[InferenceStreamErrorType2["OUTPUT_TOKEN_LIMIT"] = 3] = "OUTPUT_TOKEN_LIMIT";
      InferenceStreamErrorType2[InferenceStreamErrorType2["RATE_LIMIT"] = 4] = "RATE_LIMIT";
      InferenceStreamErrorType2[InferenceStreamErrorType2["AUTHENTICATION"] = 5] = "AUTHENTICATION";
      InferenceStreamErrorType2[InferenceStreamErrorType2["PERMISSION"] = 6] = "PERMISSION";
      InferenceStreamErrorType2[InferenceStreamErrorType2["OVERLOADED"] = 7] = "OVERLOADED";
      InferenceStreamErrorType2[InferenceStreamErrorType2["CONTENT_FILTER"] = 8] = "CONTENT_FILTER";
    })(InferenceStreamErrorType || (InferenceStreamErrorType = {}));
    proto3.util.setEnumType(InferenceStreamErrorType, "aiserver.v1.InferenceStreamErrorType", [
      { no: 0, name: "INFERENCE_STREAM_ERROR_TYPE_UNSPECIFIED" },
      { no: 1, name: "INFERENCE_STREAM_ERROR_TYPE_UNKNOWN" },
      { no: 2, name: "INFERENCE_STREAM_ERROR_TYPE_INPUT_TOKEN_LIMIT" },
      { no: 3, name: "INFERENCE_STREAM_ERROR_TYPE_OUTPUT_TOKEN_LIMIT" },
      { no: 4, name: "INFERENCE_STREAM_ERROR_TYPE_RATE_LIMIT" },
      { no: 5, name: "INFERENCE_STREAM_ERROR_TYPE_AUTHENTICATION" },
      { no: 6, name: "INFERENCE_STREAM_ERROR_TYPE_PERMISSION" },
      { no: 7, name: "INFERENCE_STREAM_ERROR_TYPE_OVERLOADED" },
      { no: 8, name: "INFERENCE_STREAM_ERROR_TYPE_CONTENT_FILTER" }
    ]);
    InferenceStreamRequest = class _InferenceStreamRequest extends Message {
      constructor(data) {
        super();
        this.messages = [];
        this.tools = [];
        this.providerDefinedTools = [];
        this.acceptedUnadvertisedToolNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceStreamRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceStreamRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceStreamRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceStreamRequest, a, b2);
      }
    };
    InferenceStreamRequest.runtime = proto3;
    InferenceStreamRequest.typeName = "aiserver.v1.InferenceStreamRequest";
    InferenceStreamRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "messages", kind: "message", T: InferenceCoreMessage, repeated: true },
      { no: 2, name: "tools", kind: "message", T: InferenceAgentTool, repeated: true },
      { no: 3, name: "provider_defined_tools", kind: "message", T: InferenceNamedProviderDefinedTool, repeated: true },
      { no: 4, name: "model_config", kind: "message", T: InferenceModelConfig, opt: true },
      { no: 5, name: "model_id", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "invocation_id", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "requested_model", kind: "message", T: InferenceRequestedModel, opt: true },
      { no: 8, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "accepted_unadvertised_tool_names", kind: "scalar", T: 9, repeated: true },
      { no: 10, name: "automation_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "inference_reason", kind: "enum", T: proto3.getEnumType(InferenceReason), opt: true }
    ]);
    InferenceRequestedModel = class _InferenceRequestedModel extends Message {
      constructor(data) {
        super();
        this.modelId = "";
        this.maxMode = false;
        this.parameters = [];
        this.builtInModel = false;
        this.isVariantStringRepresentation = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceRequestedModel().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceRequestedModel().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceRequestedModel().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceRequestedModel, a, b2);
      }
    };
    InferenceRequestedModel.runtime = proto3;
    InferenceRequestedModel.typeName = "aiserver.v1.InferenceRequestedModel";
    InferenceRequestedModel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "parameters", kind: "message", T: InferenceModelParameterValue, repeated: true },
      {
        no: 4,
        name: "built_in_model",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "is_variant_string_representation",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    InferenceModelParameterValue = class _InferenceModelParameterValue extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceModelParameterValue, a, b2);
      }
    };
    InferenceModelParameterValue.runtime = proto3;
    InferenceModelParameterValue.typeName = "aiserver.v1.InferenceModelParameterValue";
    InferenceModelParameterValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InferenceCoreMessage = class _InferenceCoreMessage extends Message {
      constructor(data) {
        super();
        this.role = InferenceMessageRole.UNSPECIFIED;
        this.content = { case: void 0 };
        this.toolCalls = [];
        this.reasoningParts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCoreMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCoreMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCoreMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCoreMessage, a, b2);
      }
    };
    InferenceCoreMessage.runtime = proto3;
    InferenceCoreMessage.typeName = "aiserver.v1.InferenceCoreMessage";
    InferenceCoreMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "role", kind: "enum", T: proto3.getEnumType(InferenceMessageRole) },
      { no: 2, name: "text", kind: "scalar", T: 9, oneof: "content" },
      { no: 3, name: "parts", kind: "message", T: InferenceContentParts, oneof: "content" },
      { no: 6, name: "tool_content", kind: "message", T: InferenceToolResultContent, oneof: "content" },
      { no: 4, name: "tool_calls", kind: "message", T: InferenceToolCall, repeated: true },
      { no: 7, name: "reasoning_parts", kind: "message", T: InferenceReasoningPart, repeated: true },
      { no: 8, name: "model_provider_message_id", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "openai_phase", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "openai_phase_null", kind: "scalar", T: 8, opt: true }
    ]);
    InferenceReasoningPart = class _InferenceReasoningPart extends Message {
      constructor(data) {
        super();
        this.isRedacted = false;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceReasoningPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceReasoningPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceReasoningPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceReasoningPart, a, b2);
      }
    };
    InferenceReasoningPart.runtime = proto3;
    InferenceReasoningPart.typeName = "aiserver.v1.InferenceReasoningPart";
    InferenceReasoningPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_redacted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "signature", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "redacted_data", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "model_name", kind: "scalar", T: 9, opt: true }
    ]);
    InferenceContentParts = class _InferenceContentParts extends Message {
      constructor(data) {
        super();
        this.parts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceContentParts().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceContentParts().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceContentParts().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceContentParts, a, b2);
      }
    };
    InferenceContentParts.runtime = proto3;
    InferenceContentParts.typeName = "aiserver.v1.InferenceContentParts";
    InferenceContentParts.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "parts", kind: "message", T: InferenceContentPart, repeated: true }
    ]);
    InferenceContentPart = class _InferenceContentPart extends Message {
      constructor(data) {
        super();
        this.part = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceContentPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceContentPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceContentPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceContentPart, a, b2);
      }
    };
    InferenceContentPart.runtime = proto3;
    InferenceContentPart.typeName = "aiserver.v1.InferenceContentPart";
    InferenceContentPart.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text", kind: "message", T: InferenceTextPart, oneof: "part" },
      { no: 2, name: "image", kind: "message", T: InferenceImagePart, oneof: "part" },
      { no: 3, name: "file", kind: "message", T: InferenceFilePart, oneof: "part" }
    ]);
    InferenceTextPart = class _InferenceTextPart extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTextPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTextPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTextPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTextPart, a, b2);
      }
    };
    InferenceTextPart.runtime = proto3;
    InferenceTextPart.typeName = "aiserver.v1.InferenceTextPart";
    InferenceTextPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "provider_options", kind: "message", T: InferenceProviderOptions, opt: true }
    ]);
    InferenceImagePart = class _InferenceImagePart extends Message {
      constructor(data) {
        super();
        this.data = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceImagePart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceImagePart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceImagePart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceImagePart, a, b2);
      }
    };
    InferenceImagePart.runtime = proto3;
    InferenceImagePart.typeName = "aiserver.v1.InferenceImagePart";
    InferenceImagePart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "mime_type", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "provider_options", kind: "message", T: InferenceProviderOptions, opt: true }
    ]);
    InferenceFilePart = class _InferenceFilePart extends Message {
      constructor(data) {
        super();
        this.data = "";
        this.mediaType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceFilePart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceFilePart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceFilePart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceFilePart, a, b2);
      }
    };
    InferenceFilePart.runtime = proto3;
    InferenceFilePart.typeName = "aiserver.v1.InferenceFilePart";
    InferenceFilePart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "media_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "filename", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "provider_options", kind: "message", T: InferenceProviderOptions, opt: true }
    ]);
    InferenceToolCall = class _InferenceToolCall extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolCall, a, b2);
      }
    };
    InferenceToolCall.runtime = proto3;
    InferenceToolCall.typeName = "aiserver.v1.InferenceToolCall";
    InferenceToolCall.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "args", kind: "message", T: Struct },
      { no: 4, name: "raw_tool_call_args", kind: "scalar", T: 9, opt: true }
    ]);
    InferenceAgentTool = class _InferenceAgentTool extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceAgentTool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceAgentTool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceAgentTool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceAgentTool, a, b2);
      }
    };
    InferenceAgentTool.runtime = proto3;
    InferenceAgentTool.typeName = "aiserver.v1.InferenceAgentTool";
    InferenceAgentTool.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "parameters", kind: "message", T: Struct },
      { no: 4, name: "custom_tool_format", kind: "message", T: InferenceCustomToolFormat, opt: true }
    ]);
    InferenceCustomToolFormat = class _InferenceCustomToolFormat extends Message {
      constructor(data) {
        super();
        this.type = "";
        this.definition = "";
        this.syntax = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCustomToolFormat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCustomToolFormat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCustomToolFormat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCustomToolFormat, a, b2);
      }
    };
    InferenceCustomToolFormat.runtime = proto3;
    InferenceCustomToolFormat.typeName = "aiserver.v1.InferenceCustomToolFormat";
    InferenceCustomToolFormat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "definition",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "syntax",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InferenceNamedProviderDefinedTool = class _InferenceNamedProviderDefinedTool extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.id = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceNamedProviderDefinedTool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceNamedProviderDefinedTool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceNamedProviderDefinedTool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceNamedProviderDefinedTool, a, b2);
      }
    };
    InferenceNamedProviderDefinedTool.runtime = proto3;
    InferenceNamedProviderDefinedTool.typeName = "aiserver.v1.InferenceNamedProviderDefinedTool";
    InferenceNamedProviderDefinedTool.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "options", kind: "message", T: Struct }
    ]);
    InferenceModelConfig = class _InferenceModelConfig extends Message {
      constructor(data) {
        super();
        this.stopSequences = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceModelConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceModelConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceModelConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceModelConfig, a, b2);
      }
    };
    InferenceModelConfig.runtime = proto3;
    InferenceModelConfig.typeName = "aiserver.v1.InferenceModelConfig";
    InferenceModelConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "max_tokens", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "temperature", kind: "scalar", T: 2, opt: true },
      { no: 3, name: "top_p", kind: "scalar", T: 2, opt: true },
      { no: 4, name: "stop_sequences", kind: "scalar", T: 9, repeated: true }
    ]);
    InferenceStreamResponse = class _InferenceStreamResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceStreamResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceStreamResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceStreamResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceStreamResponse, a, b2);
      }
    };
    InferenceStreamResponse.runtime = proto3;
    InferenceStreamResponse.typeName = "aiserver.v1.InferenceStreamResponse";
    InferenceStreamResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text_part", kind: "message", T: InferenceTextStreamPart, oneof: "response" },
      { no: 2, name: "tool_call_part", kind: "message", T: InferenceToolCallStreamPart, oneof: "response" },
      { no: 3, name: "usage", kind: "message", T: InferenceUsageInfo, oneof: "response" },
      { no: 4, name: "response_info", kind: "message", T: InferenceResponseInfo, oneof: "response" },
      { no: 5, name: "extended_usage", kind: "message", T: InferenceExtendedUsageInfo, oneof: "response" },
      { no: 6, name: "provider_metadata", kind: "message", T: InferenceProviderMetadataInfo, oneof: "response" },
      { no: 7, name: "invocation_id", kind: "message", T: InferenceInvocationIdInfo, oneof: "response" },
      { no: 8, name: "error", kind: "message", T: InferenceStreamError, oneof: "response" },
      { no: 9, name: "thinking_part", kind: "message", T: InferenceThinkingStreamPart, oneof: "response" },
      { no: 10, name: "image_descriptions", kind: "message", T: InferenceImageDescriptionsInfo, oneof: "response" }
    ]);
    InferenceImageDescriptionsInfo = class _InferenceImageDescriptionsInfo extends Message {
      constructor(data) {
        super();
        this.descriptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceImageDescriptionsInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceImageDescriptionsInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceImageDescriptionsInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceImageDescriptionsInfo, a, b2);
      }
    };
    InferenceImageDescriptionsInfo.runtime = proto3;
    InferenceImageDescriptionsInfo.typeName = "aiserver.v1.InferenceImageDescriptionsInfo";
    InferenceImageDescriptionsInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "descriptions", kind: "message", T: InferenceImageDescription, repeated: true }
    ]);
    InferenceImageDescription = class _InferenceImageDescription extends Message {
      constructor(data) {
        super();
        this.messageIndex = 0;
        this.partIndex = 0;
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceImageDescription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceImageDescription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceImageDescription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceImageDescription, a, b2);
      }
    };
    InferenceImageDescription.runtime = proto3;
    InferenceImageDescription.typeName = "aiserver.v1.InferenceImageDescription";
    InferenceImageDescription.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "part_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "exp_content_index", kind: "scalar", T: 5, opt: true },
      {
        no: 4,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InferenceTextStreamPart = class _InferenceTextStreamPart extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTextStreamPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTextStreamPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTextStreamPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTextStreamPart, a, b2);
      }
    };
    InferenceTextStreamPart.runtime = proto3;
    InferenceTextStreamPart.typeName = "aiserver.v1.InferenceTextStreamPart";
    InferenceTextStreamPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_final",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    InferenceThinkingStreamPart = class _InferenceThinkingStreamPart extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceThinkingStreamPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceThinkingStreamPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceThinkingStreamPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceThinkingStreamPart, a, b2);
      }
    };
    InferenceThinkingStreamPart.runtime = proto3;
    InferenceThinkingStreamPart.typeName = "aiserver.v1.InferenceThinkingStreamPart";
    InferenceThinkingStreamPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "signature", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "is_final",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    InferenceToolCallStreamPart = class _InferenceToolCallStreamPart extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.args = "";
        this.isComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolCallStreamPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolCallStreamPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolCallStreamPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolCallStreamPart, a, b2);
      }
    };
    InferenceToolCallStreamPart.runtime = proto3;
    InferenceToolCallStreamPart.typeName = "aiserver.v1.InferenceToolCallStreamPart";
    InferenceToolCallStreamPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "is_complete",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "tool_index", kind: "scalar", T: 5, opt: true }
    ]);
    InferenceUsageInfo = class _InferenceUsageInfo extends Message {
      constructor(data) {
        super();
        this.promptTokens = 0;
        this.completionTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceUsageInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceUsageInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceUsageInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceUsageInfo, a, b2);
      }
    };
    InferenceUsageInfo.runtime = proto3;
    InferenceUsageInfo.typeName = "aiserver.v1.InferenceUsageInfo";
    InferenceUsageInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "prompt_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "completion_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "total_tokens", kind: "scalar", T: 5, opt: true }
    ]);
    InferenceExtendedUsageInfo = class _InferenceExtendedUsageInfo extends Message {
      constructor(data) {
        super();
        this.inputTokens = 0;
        this.outputTokens = 0;
        this.cacheReadTokens = 0;
        this.cacheWriteTokens = 0;
        this.maxTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceExtendedUsageInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceExtendedUsageInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceExtendedUsageInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceExtendedUsageInfo, a, b2);
      }
    };
    InferenceExtendedUsageInfo.runtime = proto3;
    InferenceExtendedUsageInfo.typeName = "aiserver.v1.InferenceExtendedUsageInfo";
    InferenceExtendedUsageInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "input_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "output_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "cache_read_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "cache_write_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "max_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    InferenceResponseInfo = class _InferenceResponseInfo extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.model = "";
        this.createdAt = protoInt64.zero;
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceResponseInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceResponseInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceResponseInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceResponseInfo, a, b2);
      }
    };
    InferenceResponseInfo.runtime = proto3;
    InferenceResponseInfo.typeName = "aiserver.v1.InferenceResponseInfo";
    InferenceResponseInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "created_at",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "messages", kind: "message", T: InferenceResponseMessage, repeated: true },
      { no: 5, name: "error_message", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "inference_extra_data", kind: "message", T: InferenceExtraData, opt: true }
    ]);
    InferenceResponseMessage = class _InferenceResponseMessage extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.role = InferenceMessageRole.UNSPECIFIED;
        this.toolCalls = [];
        this.reasoningParts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceResponseMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceResponseMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceResponseMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceResponseMessage, a, b2);
      }
    };
    InferenceResponseMessage.runtime = proto3;
    InferenceResponseMessage.typeName = "aiserver.v1.InferenceResponseMessage";
    InferenceResponseMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "role", kind: "enum", T: proto3.getEnumType(InferenceMessageRole) },
      { no: 3, name: "content", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "tool_calls", kind: "message", T: InferenceToolCall, repeated: true },
      { no: 5, name: "tool_result", kind: "message", T: InferenceToolResultContent, opt: true },
      { no: 6, name: "reasoning_parts", kind: "message", T: InferenceReasoningPart, repeated: true }
    ]);
    InferenceToolResultContent = class _InferenceToolResultContent extends Message {
      constructor(data) {
        super();
        this.parts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolResultContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolResultContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolResultContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolResultContent, a, b2);
      }
    };
    InferenceToolResultContent.runtime = proto3;
    InferenceToolResultContent.typeName = "aiserver.v1.InferenceToolResultContent";
    InferenceToolResultContent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "parts", kind: "message", T: InferenceToolResultPart, repeated: true }
    ]);
    InferenceToolResultPart = class _InferenceToolResultPart extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.isError = false;
        this.experimentalContent = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceToolResultPart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceToolResultPart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceToolResultPart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceToolResultPart, a, b2);
      }
    };
    InferenceToolResultPart.runtime = proto3;
    InferenceToolResultPart.typeName = "aiserver.v1.InferenceToolResultPart";
    InferenceToolResultPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "result", kind: "message", T: Value },
      {
        no: 4,
        name: "is_error",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "experimental_content", kind: "message", T: InferenceContentPart, repeated: true },
      { no: 6, name: "provider_options", kind: "message", T: InferenceProviderOptions, opt: true }
    ]);
    InferenceExtraData = class _InferenceExtraData extends Message {
      constructor(data) {
        super();
        this.tokenLogprobs = [];
        this.tokenIds = [];
        this.promptTokenIds = [];
        this.extraTokens = [];
        this.extraLogprobs = [];
        this.routingMatrix = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceExtraData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceExtraData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceExtraData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceExtraData, a, b2);
      }
    };
    InferenceExtraData.runtime = proto3;
    InferenceExtraData.typeName = "aiserver.v1.InferenceExtraData";
    InferenceExtraData.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "token_logprobs", kind: "message", T: InferenceTokenLogprobs, repeated: true },
      { no: 2, name: "token_ids", kind: "message", T: InferenceTokenIds, repeated: true },
      { no: 3, name: "prompt_token_ids", kind: "message", T: InferenceTokenIds, repeated: true },
      { no: 4, name: "extra_tokens", kind: "message", T: InferenceTokenIds, repeated: true },
      { no: 5, name: "extra_logprobs", kind: "message", T: InferenceTokenLogprobs, repeated: true },
      { no: 6, name: "routing_matrix", kind: "message", T: InferenceRoutingRow, repeated: true }
    ]);
    InferenceTokenLogprobs = class _InferenceTokenLogprobs extends Message {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTokenLogprobs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTokenLogprobs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTokenLogprobs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTokenLogprobs, a, b2);
      }
    };
    InferenceTokenLogprobs.runtime = proto3;
    InferenceTokenLogprobs.typeName = "aiserver.v1.InferenceTokenLogprobs";
    InferenceTokenLogprobs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "values", kind: "scalar", T: 1, repeated: true }
    ]);
    InferenceTokenIds = class _InferenceTokenIds extends Message {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceTokenIds().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceTokenIds().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceTokenIds().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceTokenIds, a, b2);
      }
    };
    InferenceTokenIds.runtime = proto3;
    InferenceTokenIds.typeName = "aiserver.v1.InferenceTokenIds";
    InferenceTokenIds.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "values", kind: "scalar", T: 3, repeated: true }
    ]);
    InferenceRoutingRow = class _InferenceRoutingRow extends Message {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceRoutingRow().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceRoutingRow().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceRoutingRow().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceRoutingRow, a, b2);
      }
    };
    InferenceRoutingRow.runtime = proto3;
    InferenceRoutingRow.typeName = "aiserver.v1.InferenceRoutingRow";
    InferenceRoutingRow.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "values", kind: "scalar", T: 9, repeated: true }
    ]);
    InferenceProviderMetadataInfo = class _InferenceProviderMetadataInfo extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceProviderMetadataInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceProviderMetadataInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceProviderMetadataInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceProviderMetadataInfo, a, b2);
      }
    };
    InferenceProviderMetadataInfo.runtime = proto3;
    InferenceProviderMetadataInfo.typeName = "aiserver.v1.InferenceProviderMetadataInfo";
    InferenceProviderMetadataInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "metadata", kind: "message", T: Struct }
    ]);
    InferenceInvocationIdInfo = class _InferenceInvocationIdInfo extends Message {
      constructor(data) {
        super();
        this.invocationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceInvocationIdInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceInvocationIdInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceInvocationIdInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceInvocationIdInfo, a, b2);
      }
    };
    InferenceInvocationIdInfo.runtime = proto3;
    InferenceInvocationIdInfo.typeName = "aiserver.v1.InferenceInvocationIdInfo";
    InferenceInvocationIdInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "invocation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InferenceStreamError = class _InferenceStreamError extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.code = "";
        this.isInputTokenLimitError = false;
        this.isOutputTokenLimitError = false;
        this.errorType = InferenceStreamErrorType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceStreamError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceStreamError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceStreamError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceStreamError, a, b2);
      }
    };
    InferenceStreamError.runtime = proto3;
    InferenceStreamError.typeName = "aiserver.v1.InferenceStreamError";
    InferenceStreamError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "code",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_input_token_limit_error",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "is_output_token_limit_error",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "error_type", kind: "enum", T: proto3.getEnumType(InferenceStreamErrorType) }
    ]);
    InferenceProviderOptions = class _InferenceProviderOptions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceProviderOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceProviderOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceProviderOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceProviderOptions, a, b2);
      }
    };
    InferenceProviderOptions.runtime = proto3;
    InferenceProviderOptions.typeName = "aiserver.v1.InferenceProviderOptions";
    InferenceProviderOptions.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "anthropic", kind: "message", T: InferenceAnthropicOptions, opt: true },
      { no: 2, name: "cursor", kind: "message", T: InferenceCursorOptions, opt: true }
    ]);
    InferenceCursorOptions = class _InferenceCursorOptions extends Message {
      constructor(data) {
        super();
        this.imageDescriptions = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCursorOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCursorOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCursorOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCursorOptions, a, b2);
      }
    };
    InferenceCursorOptions.runtime = proto3;
    InferenceCursorOptions.typeName = "aiserver.v1.InferenceCursorOptions";
    InferenceCursorOptions.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "image_description", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "image_descriptions", kind: "map", K: 5, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } }
    ]);
    InferenceAnthropicOptions = class _InferenceAnthropicOptions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceAnthropicOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceAnthropicOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceAnthropicOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceAnthropicOptions, a, b2);
      }
    };
    InferenceAnthropicOptions.runtime = proto3;
    InferenceAnthropicOptions.typeName = "aiserver.v1.InferenceAnthropicOptions";
    InferenceAnthropicOptions.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cache_control", kind: "message", T: InferenceCacheControl, opt: true }
    ]);
    InferenceCacheControl = class _InferenceCacheControl extends Message {
      constructor(data) {
        super();
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InferenceCacheControl().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InferenceCacheControl().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InferenceCacheControl().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferenceCacheControl, a, b2);
      }
    };
    InferenceCacheControl.runtime = proto3;
    InferenceCacheControl.typeName = "aiserver.v1.InferenceCacheControl";
    InferenceCacheControl.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentFollowupCategorizationRequest = class _AgentFollowupCategorizationRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.replyingToRequestId = "";
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentFollowupCategorizationRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentFollowupCategorizationRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentFollowupCategorizationRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentFollowupCategorizationRequest, a, b2);
      }
    };
    AgentFollowupCategorizationRequest.runtime = proto3;
    AgentFollowupCategorizationRequest.typeName = "aiserver.v1.AgentFollowupCategorizationRequest";
    AgentFollowupCategorizationRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "replying_to_request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "messages", kind: "message", T: InferenceCoreMessage, repeated: true },
      { no: 4, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "agent_mode", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "model_name", kind: "scalar", T: 9, opt: true }
    ]);
    AgentPostTurnLabelingRequest = class _AgentPostTurnLabelingRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentPostTurnLabelingRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentPostTurnLabelingRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentPostTurnLabelingRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentPostTurnLabelingRequest, a, b2);
      }
    };
    AgentPostTurnLabelingRequest.runtime = proto3;
    AgentPostTurnLabelingRequest.typeName = "aiserver.v1.AgentPostTurnLabelingRequest";
    AgentPostTurnLabelingRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "messages", kind: "message", T: InferenceCoreMessage, repeated: true },
      { no: 3, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "agent_mode", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "model_name", kind: "scalar", T: 9, opt: true }
    ]);
  }
});

