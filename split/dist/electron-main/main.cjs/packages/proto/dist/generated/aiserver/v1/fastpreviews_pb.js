// ../packages/proto/dist/generated/aiserver/v1/fastpreviews_pb.js
var StreamAiPreviewsIntent, StreamAiPreviewsRequest, StreamAiPreviewsResponse;
var init_fastpreviews_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/fastpreviews_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    StreamAiPreviewsIntent = class _StreamAiPreviewsIntent extends Message {
      constructor(data) {
        super();
        this.mainSymbolsToAnalyzeFromGoToDef = [];
        this.relatedSymbols = [];
        this.mainSymbolsToAnalyzeFromImplementations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiPreviewsIntent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiPreviewsIntent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiPreviewsIntent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiPreviewsIntent, a, b2);
      }
    };
    StreamAiPreviewsIntent.runtime = proto3;
    StreamAiPreviewsIntent.typeName = "aiserver.v1.StreamAiPreviewsIntent";
    StreamAiPreviewsIntent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "main_symbols_to_analyze_from_go_to_def", kind: "message", T: DocumentSymbolWithText, repeated: true },
      { no: 4, name: "main_symbol_hover_details", kind: "message", T: HoverDetails },
      { no: 3, name: "related_symbols", kind: "message", T: DocumentSymbolWithText, repeated: true },
      { no: 6, name: "main_symbols_to_analyze_from_implementations", kind: "message", T: DocumentSymbolWithText, repeated: true }
    ]);
    StreamAiPreviewsRequest = class _StreamAiPreviewsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiPreviewsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiPreviewsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiPreviewsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiPreviewsRequest, a, b2);
      }
    };
    StreamAiPreviewsRequest.runtime = proto3;
    StreamAiPreviewsRequest.typeName = "aiserver.v1.StreamAiPreviewsRequest";
    StreamAiPreviewsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "intent", kind: "message", T: StreamAiPreviewsIntent },
      { no: 14, name: "model_details", kind: "message", T: ModelDetails },
      { no: 15, name: "is_detailed", kind: "scalar", T: 8, opt: true }
    ]);
    StreamAiPreviewsResponse = class _StreamAiPreviewsResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiPreviewsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiPreviewsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiPreviewsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiPreviewsResponse, a, b2);
      }
    };
    StreamAiPreviewsResponse.runtime = proto3;
    StreamAiPreviewsResponse.typeName = "aiserver.v1.StreamAiPreviewsResponse";
    StreamAiPreviewsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

