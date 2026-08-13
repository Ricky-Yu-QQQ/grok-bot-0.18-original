// ../packages/proto/dist/generated/aiserver/v1/inline_gpt4_pb.js
var InlineGPT4PromptProtoV1, StreamInlineLongCompletionRequest, StreamInlineLongCompletionRequest_ContextBlock, StreamInlineLongCompletionRequest_ContextBlock_ContextType;
var init_inline_gpt4_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/inline_gpt4_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    init_repository_pb();
    InlineGPT4PromptProtoV1 = class _InlineGPT4PromptProtoV1 extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InlineGPT4PromptProtoV1().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InlineGPT4PromptProtoV1().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InlineGPT4PromptProtoV1().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InlineGPT4PromptProtoV1, a, b2);
      }
    };
    InlineGPT4PromptProtoV1.runtime = proto3;
    InlineGPT4PromptProtoV1.typeName = "aiserver.v1.InlineGPT4PromptProtoV1";
    InlineGPT4PromptProtoV1.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo }
    ]);
    StreamInlineLongCompletionRequest = class _StreamInlineLongCompletionRequest extends Message {
      constructor(data) {
        super();
        this.repositories = [];
        this.contextBlocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamInlineLongCompletionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamInlineLongCompletionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamInlineLongCompletionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInlineLongCompletionRequest, a, b2);
      }
    };
    StreamInlineLongCompletionRequest.runtime = proto3;
    StreamInlineLongCompletionRequest.typeName = "aiserver.v1.StreamInlineLongCompletionRequest";
    StreamInlineLongCompletionRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 6, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 7, name: "context_blocks", kind: "message", T: StreamInlineLongCompletionRequest_ContextBlock, repeated: true },
      { no: 13, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 14, name: "model_details", kind: "message", T: ModelDetails },
      { no: 15, name: "linter_errors", kind: "message", T: LinterErrors }
    ]);
    StreamInlineLongCompletionRequest_ContextBlock = class _StreamInlineLongCompletionRequest_ContextBlock extends Message {
      constructor(data) {
        super();
        this.contextType = StreamInlineLongCompletionRequest_ContextBlock_ContextType.UNSPECIFIED;
        this.blocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamInlineLongCompletionRequest_ContextBlock().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamInlineLongCompletionRequest_ContextBlock().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamInlineLongCompletionRequest_ContextBlock().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInlineLongCompletionRequest_ContextBlock, a, b2);
      }
    };
    StreamInlineLongCompletionRequest_ContextBlock.runtime = proto3;
    StreamInlineLongCompletionRequest_ContextBlock.typeName = "aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock";
    StreamInlineLongCompletionRequest_ContextBlock.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_type", kind: "enum", T: proto3.getEnumType(StreamInlineLongCompletionRequest_ContextBlock_ContextType) },
      { no: 2, name: "blocks", kind: "message", T: CodeBlock, repeated: true }
    ]);
    (function(StreamInlineLongCompletionRequest_ContextBlock_ContextType2) {
      StreamInlineLongCompletionRequest_ContextBlock_ContextType2[StreamInlineLongCompletionRequest_ContextBlock_ContextType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StreamInlineLongCompletionRequest_ContextBlock_ContextType2[StreamInlineLongCompletionRequest_ContextBlock_ContextType2["RECENT_LOCATIONS"] = 1] = "RECENT_LOCATIONS";
    })(StreamInlineLongCompletionRequest_ContextBlock_ContextType || (StreamInlineLongCompletionRequest_ContextBlock_ContextType = {}));
    proto3.util.setEnumType(StreamInlineLongCompletionRequest_ContextBlock_ContextType, "aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [
      { no: 0, name: "CONTEXT_TYPE_UNSPECIFIED" },
      { no: 1, name: "CONTEXT_TYPE_RECENT_LOCATIONS" }
    ]);
  }
});

