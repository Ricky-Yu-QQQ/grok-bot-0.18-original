// ../packages/proto/dist/generated/agent/v1/mcp_auth_tool_pb.js
var McpAuthArgs, McpAuthResult, McpAuthSuccess, McpAuthError, McpAuthRejected, McpAuthToolCall, McpAuthRequestQuery, McpAuthRequestResponse, McpAuthRequestResponse_Approved, McpAuthRequestResponse_Rejected;
var init_mcp_auth_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/mcp_auth_tool_pb.js"() {
    "use strict";
    init_esm();
    McpAuthArgs = class _McpAuthArgs extends Message {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthArgs, a, b2);
      }
    };
    McpAuthArgs.runtime = proto3;
    McpAuthArgs.typeName = "agent.v1.McpAuthArgs";
    McpAuthArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server_identifier",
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
    McpAuthResult = class _McpAuthResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthResult, a, b2);
      }
    };
    McpAuthResult.runtime = proto3;
    McpAuthResult.typeName = "agent.v1.McpAuthResult";
    McpAuthResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: McpAuthSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: McpAuthError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: McpAuthRejected, oneof: "result" }
    ]);
    McpAuthSuccess = class _McpAuthSuccess extends Message {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthSuccess, a, b2);
      }
    };
    McpAuthSuccess.runtime = proto3;
    McpAuthSuccess.typeName = "agent.v1.McpAuthSuccess";
    McpAuthSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpAuthError = class _McpAuthError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthError, a, b2);
      }
    };
    McpAuthError.runtime = proto3;
    McpAuthError.typeName = "agent.v1.McpAuthError";
    McpAuthError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpAuthRejected = class _McpAuthRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRejected, a, b2);
      }
    };
    McpAuthRejected.runtime = proto3;
    McpAuthRejected.typeName = "agent.v1.McpAuthRejected";
    McpAuthRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpAuthToolCall = class _McpAuthToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthToolCall, a, b2);
      }
    };
    McpAuthToolCall.runtime = proto3;
    McpAuthToolCall.typeName = "agent.v1.McpAuthToolCall";
    McpAuthToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: McpAuthArgs },
      { no: 2, name: "result", kind: "message", T: McpAuthResult }
    ]);
    McpAuthRequestQuery = class _McpAuthRequestQuery extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestQuery, a, b2);
      }
    };
    McpAuthRequestQuery.runtime = proto3;
    McpAuthRequestQuery.typeName = "agent.v1.McpAuthRequestQuery";
    McpAuthRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: McpAuthArgs }
    ]);
    McpAuthRequestResponse = class _McpAuthRequestResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestResponse, a, b2);
      }
    };
    McpAuthRequestResponse.runtime = proto3;
    McpAuthRequestResponse.typeName = "agent.v1.McpAuthRequestResponse";
    McpAuthRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "approved", kind: "message", T: McpAuthRequestResponse_Approved, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: McpAuthRequestResponse_Rejected, oneof: "result" }
    ]);
    McpAuthRequestResponse_Approved = class _McpAuthRequestResponse_Approved extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestResponse_Approved, a, b2);
      }
    };
    McpAuthRequestResponse_Approved.runtime = proto3;
    McpAuthRequestResponse_Approved.typeName = "agent.v1.McpAuthRequestResponse.Approved";
    McpAuthRequestResponse_Approved.fields = proto3.util.newFieldList(() => []);
    McpAuthRequestResponse_Rejected = class _McpAuthRequestResponse_Rejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthRequestResponse_Rejected, a, b2);
      }
    };
    McpAuthRequestResponse_Rejected.runtime = proto3;
    McpAuthRequestResponse_Rejected.typeName = "agent.v1.McpAuthRequestResponse.Rejected";
    McpAuthRequestResponse_Rejected.fields = proto3.util.newFieldList(() => [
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

