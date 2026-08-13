// ../packages/proto/dist/generated/agent/v1/web_search_tool_pb.js
var WebSearchArgs, WebSearchResult, WebSearchSuccess, WebSearchError, WebSearchRejected, WebSearchReference, WebSearchToolCall, WebSearchRequestQuery, WebSearchRequestResponse, WebSearchRequestResponse_Approved, WebSearchRequestResponse_Rejected;
var init_web_search_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/web_search_tool_pb.js"() {
    "use strict";
    init_esm();
    WebSearchArgs = class _WebSearchArgs extends Message {
      constructor(data) {
        super();
        this.searchTerm = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchArgs, a, b2);
      }
    };
    WebSearchArgs.runtime = proto3;
    WebSearchArgs.typeName = "agent.v1.WebSearchArgs";
    WebSearchArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebSearchResult = class _WebSearchResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchResult, a, b2);
      }
    };
    WebSearchResult.runtime = proto3;
    WebSearchResult.typeName = "agent.v1.WebSearchResult";
    WebSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: WebSearchSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: WebSearchError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: WebSearchRejected, oneof: "result" }
    ]);
    WebSearchSuccess = class _WebSearchSuccess extends Message {
      constructor(data) {
        super();
        this.references = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchSuccess, a, b2);
      }
    };
    WebSearchSuccess.runtime = proto3;
    WebSearchSuccess.typeName = "agent.v1.WebSearchSuccess";
    WebSearchSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "references", kind: "message", T: WebSearchReference, repeated: true }
    ]);
    WebSearchError = class _WebSearchError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchError, a, b2);
      }
    };
    WebSearchError.runtime = proto3;
    WebSearchError.typeName = "agent.v1.WebSearchError";
    WebSearchError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebSearchRejected = class _WebSearchRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRejected, a, b2);
      }
    };
    WebSearchRejected.runtime = proto3;
    WebSearchRejected.typeName = "agent.v1.WebSearchRejected";
    WebSearchRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebSearchReference = class _WebSearchReference extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchReference, a, b2);
      }
    };
    WebSearchReference.runtime = proto3;
    WebSearchReference.typeName = "agent.v1.WebSearchReference";
    WebSearchReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebSearchToolCall = class _WebSearchToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchToolCall, a, b2);
      }
    };
    WebSearchToolCall.runtime = proto3;
    WebSearchToolCall.typeName = "agent.v1.WebSearchToolCall";
    WebSearchToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: WebSearchArgs },
      { no: 2, name: "result", kind: "message", T: WebSearchResult }
    ]);
    WebSearchRequestQuery = class _WebSearchRequestQuery extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestQuery, a, b2);
      }
    };
    WebSearchRequestQuery.runtime = proto3;
    WebSearchRequestQuery.typeName = "agent.v1.WebSearchRequestQuery";
    WebSearchRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: WebSearchArgs }
    ]);
    WebSearchRequestResponse = class _WebSearchRequestResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestResponse, a, b2);
      }
    };
    WebSearchRequestResponse.runtime = proto3;
    WebSearchRequestResponse.typeName = "agent.v1.WebSearchRequestResponse";
    WebSearchRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "approved", kind: "message", T: WebSearchRequestResponse_Approved, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: WebSearchRequestResponse_Rejected, oneof: "result" }
    ]);
    WebSearchRequestResponse_Approved = class _WebSearchRequestResponse_Approved extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestResponse_Approved, a, b2);
      }
    };
    WebSearchRequestResponse_Approved.runtime = proto3;
    WebSearchRequestResponse_Approved.typeName = "agent.v1.WebSearchRequestResponse.Approved";
    WebSearchRequestResponse_Approved.fields = proto3.util.newFieldList(() => []);
    WebSearchRequestResponse_Rejected = class _WebSearchRequestResponse_Rejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchRequestResponse_Rejected, a, b2);
      }
    };
    WebSearchRequestResponse_Rejected.runtime = proto3;
    WebSearchRequestResponse_Rejected.typeName = "agent.v1.WebSearchRequestResponse.Rejected";
    WebSearchRequestResponse_Rejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

