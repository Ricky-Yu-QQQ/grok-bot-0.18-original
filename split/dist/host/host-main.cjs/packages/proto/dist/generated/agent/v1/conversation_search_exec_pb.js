// ../packages/proto/dist/generated/agent/v1/conversation_search_exec_pb.js
var ConversationSearchSource, ConversationSearchArgs, ConversationSearchResult, ConversationSearchSuccess, ConversationSearchHit, ConversationSearchError;
var init_conversation_search_exec_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/conversation_search_exec_pb.js"() {
    "use strict";
    init_esm();
    (function(ConversationSearchSource2) {
      ConversationSearchSource2[ConversationSearchSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ConversationSearchSource2[ConversationSearchSource2["LOCAL"] = 1] = "LOCAL";
      ConversationSearchSource2[ConversationSearchSource2["CLOUD_CACHE"] = 2] = "CLOUD_CACHE";
    })(ConversationSearchSource || (ConversationSearchSource = {}));
    proto3.util.setEnumType(ConversationSearchSource, "agent.v1.ConversationSearchSource", [
      { no: 0, name: "CONVERSATION_SEARCH_SOURCE_UNSPECIFIED" },
      { no: 1, name: "CONVERSATION_SEARCH_SOURCE_LOCAL" },
      { no: 2, name: "CONVERSATION_SEARCH_SOURCE_CLOUD_CACHE" }
    ]);
    ConversationSearchArgs = class _ConversationSearchArgs extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchArgs, a, b2);
      }
    };
    ConversationSearchArgs.runtime = proto3;
    ConversationSearchArgs.typeName = "agent.v1.ConversationSearchArgs";
    ConversationSearchArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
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
      },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true }
    ]);
    ConversationSearchResult = class _ConversationSearchResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchResult, a, b2);
      }
    };
    ConversationSearchResult.runtime = proto3;
    ConversationSearchResult.typeName = "agent.v1.ConversationSearchResult";
    ConversationSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ConversationSearchSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ConversationSearchError, oneof: "result" }
    ]);
    ConversationSearchSuccess = class _ConversationSearchSuccess extends Message {
      constructor(data) {
        super();
        this.hits = [];
        this.truncated = false;
        this.partial = false;
        this.rebuilding = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchSuccess, a, b2);
      }
    };
    ConversationSearchSuccess.runtime = proto3;
    ConversationSearchSuccess.typeName = "agent.v1.ConversationSearchSuccess";
    ConversationSearchSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "hits", kind: "message", T: ConversationSearchHit, repeated: true },
      {
        no: 2,
        name: "truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "partial",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "rebuilding",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ConversationSearchHit = class _ConversationSearchHit extends Message {
      constructor(data) {
        super();
        this.conversationId = "";
        this.title = "";
        this.source = ConversationSearchSource.UNSPECIFIED;
        this.updatedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchHit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchHit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchHit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchHit, a, b2);
      }
    };
    ConversationSearchHit.runtime = proto3;
    ConversationSearchHit.typeName = "agent.v1.ConversationSearchHit";
    ConversationSearchHit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(ConversationSearchSource) },
      {
        no: 4,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "snippet", kind: "scalar", T: 9, opt: true }
    ]);
    ConversationSearchError = class _ConversationSearchError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSearchError, a, b2);
      }
    };
    ConversationSearchError.runtime = proto3;
    ConversationSearchError.typeName = "agent.v1.ConversationSearchError";
    ConversationSearchError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

