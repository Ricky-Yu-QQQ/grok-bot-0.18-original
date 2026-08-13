// ../packages/proto/dist/generated/agent/v1/web_fetch_tool_pb.js
var WebFetchArgs, WebFetchResult, WebFetchSuccess, WebFetchError, WebFetchRejected, WebFetchToolCall, WebFetchRequestQuery, WebFetchRequestResponse, WebFetchRequestResponse_Approved, WebFetchRequestResponse_Rejected;
var init_web_fetch_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/web_fetch_tool_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    WebFetchArgs = class _WebFetchArgs extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchArgs, a, b2);
      }
    };
    WebFetchArgs.runtime = proto3;
    WebFetchArgs.typeName = "agent.v1.WebFetchArgs";
    WebFetchArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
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
    WebFetchResult = class _WebFetchResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchResult, a, b2);
      }
    };
    WebFetchResult.runtime = proto3;
    WebFetchResult.typeName = "agent.v1.WebFetchResult";
    WebFetchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: WebFetchSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: WebFetchError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: WebFetchRejected, oneof: "result" }
    ]);
    WebFetchSuccess = class _WebFetchSuccess extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchSuccess, a, b2);
      }
    };
    WebFetchSuccess.runtime = proto3;
    WebFetchSuccess.typeName = "agent.v1.WebFetchSuccess";
    WebFetchSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "markdown",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "output_location", kind: "message", T: OutputLocation, opt: true }
    ]);
    WebFetchError = class _WebFetchError extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchError, a, b2);
      }
    };
    WebFetchError.runtime = proto3;
    WebFetchError.typeName = "agent.v1.WebFetchError";
    WebFetchError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebFetchRejected = class _WebFetchRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRejected, a, b2);
      }
    };
    WebFetchRejected.runtime = proto3;
    WebFetchRejected.typeName = "agent.v1.WebFetchRejected";
    WebFetchRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebFetchToolCall = class _WebFetchToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchToolCall, a, b2);
      }
    };
    WebFetchToolCall.runtime = proto3;
    WebFetchToolCall.typeName = "agent.v1.WebFetchToolCall";
    WebFetchToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: WebFetchArgs },
      { no: 2, name: "result", kind: "message", T: WebFetchResult }
    ]);
    WebFetchRequestQuery = class _WebFetchRequestQuery extends Message {
      constructor(data) {
        super();
        this.skipApproval = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestQuery, a, b2);
      }
    };
    WebFetchRequestQuery.runtime = proto3;
    WebFetchRequestQuery.typeName = "agent.v1.WebFetchRequestQuery";
    WebFetchRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: WebFetchArgs },
      {
        no: 2,
        name: "skip_approval",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "smart_mode_approval", kind: "message", T: SmartModeApproval }
    ]);
    WebFetchRequestResponse = class _WebFetchRequestResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestResponse, a, b2);
      }
    };
    WebFetchRequestResponse.runtime = proto3;
    WebFetchRequestResponse.typeName = "agent.v1.WebFetchRequestResponse";
    WebFetchRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "approved", kind: "message", T: WebFetchRequestResponse_Approved, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: WebFetchRequestResponse_Rejected, oneof: "result" }
    ]);
    WebFetchRequestResponse_Approved = class _WebFetchRequestResponse_Approved extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestResponse_Approved, a, b2);
      }
    };
    WebFetchRequestResponse_Approved.runtime = proto3;
    WebFetchRequestResponse_Approved.typeName = "agent.v1.WebFetchRequestResponse.Approved";
    WebFetchRequestResponse_Approved.fields = proto3.util.newFieldList(() => []);
    WebFetchRequestResponse_Rejected = class _WebFetchRequestResponse_Rejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchRequestResponse_Rejected, a, b2);
      }
    };
    WebFetchRequestResponse_Rejected.runtime = proto3;
    WebFetchRequestResponse_Rejected.typeName = "agent.v1.WebFetchRequestResponse.Rejected";
    WebFetchRequestResponse_Rejected.fields = proto3.util.newFieldList(() => [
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

