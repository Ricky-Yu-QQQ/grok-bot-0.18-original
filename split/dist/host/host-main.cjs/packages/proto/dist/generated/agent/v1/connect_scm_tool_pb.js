// ../packages/proto/dist/generated/agent/v1/connect_scm_tool_pb.js
var ConnectScmArgs, ConnectScmGithub, ConnectScmGithubRepository, ConnectScmResult, ConnectScmSuccess, ConnectScmError, ConnectScmRejected, ConnectScmToolCall, ConnectScmRequestQuery, ConnectScmRequestResponse, ConnectScmRequestResponse_Approved, ConnectScmRequestResponse_Rejected, ConnectScmRequestResponse_Failed;
var init_connect_scm_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/connect_scm_tool_pb.js"() {
    "use strict";
    init_esm();
    ConnectScmArgs = class _ConnectScmArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.target = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmArgs, a, b2);
      }
    };
    ConnectScmArgs.runtime = proto3;
    ConnectScmArgs.typeName = "agent.v1.ConnectScmArgs";
    ConnectScmArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "github", kind: "message", T: ConnectScmGithub, oneof: "target" }
    ]);
    ConnectScmGithub = class _ConnectScmGithub extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithub().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithub().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithub().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithub, a, b2);
      }
    };
    ConnectScmGithub.runtime = proto3;
    ConnectScmGithub.typeName = "agent.v1.ConnectScmGithub";
    ConnectScmGithub.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository", kind: "message", T: ConnectScmGithubRepository },
      { no: 2, name: "ghe_application", kind: "scalar", T: 9, opt: true }
    ]);
    ConnectScmGithubRepository = class _ConnectScmGithubRepository extends Message {
      constructor(data) {
        super();
        this.owner = "";
        this.repo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithubRepository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithubRepository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithubRepository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithubRepository, a, b2);
      }
    };
    ConnectScmGithubRepository.runtime = proto3;
    ConnectScmGithubRepository.typeName = "agent.v1.ConnectScmGithubRepository";
    ConnectScmGithubRepository.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConnectScmResult = class _ConnectScmResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmResult, a, b2);
      }
    };
    ConnectScmResult.runtime = proto3;
    ConnectScmResult.typeName = "agent.v1.ConnectScmResult";
    ConnectScmResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ConnectScmSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ConnectScmError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: ConnectScmRejected, oneof: "result" }
    ]);
    ConnectScmSuccess = class _ConnectScmSuccess extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmSuccess, a, b2);
      }
    };
    ConnectScmSuccess.runtime = proto3;
    ConnectScmSuccess.typeName = "agent.v1.ConnectScmSuccess";
    ConnectScmSuccess.fields = proto3.util.newFieldList(() => []);
    ConnectScmError = class _ConnectScmError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmError, a, b2);
      }
    };
    ConnectScmError.runtime = proto3;
    ConnectScmError.typeName = "agent.v1.ConnectScmError";
    ConnectScmError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConnectScmRejected = class _ConnectScmRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRejected, a, b2);
      }
    };
    ConnectScmRejected.runtime = proto3;
    ConnectScmRejected.typeName = "agent.v1.ConnectScmRejected";
    ConnectScmRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConnectScmToolCall = class _ConnectScmToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmToolCall, a, b2);
      }
    };
    ConnectScmToolCall.runtime = proto3;
    ConnectScmToolCall.typeName = "agent.v1.ConnectScmToolCall";
    ConnectScmToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ConnectScmArgs },
      { no: 2, name: "result", kind: "message", T: ConnectScmResult }
    ]);
    ConnectScmRequestQuery = class _ConnectScmRequestQuery extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestQuery, a, b2);
      }
    };
    ConnectScmRequestQuery.runtime = proto3;
    ConnectScmRequestQuery.typeName = "agent.v1.ConnectScmRequestQuery";
    ConnectScmRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ConnectScmArgs }
    ]);
    ConnectScmRequestResponse = class _ConnectScmRequestResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse, a, b2);
      }
    };
    ConnectScmRequestResponse.runtime = proto3;
    ConnectScmRequestResponse.typeName = "agent.v1.ConnectScmRequestResponse";
    ConnectScmRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "approved", kind: "message", T: ConnectScmRequestResponse_Approved, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: ConnectScmRequestResponse_Rejected, oneof: "result" },
      { no: 3, name: "failed", kind: "message", T: ConnectScmRequestResponse_Failed, oneof: "result" }
    ]);
    ConnectScmRequestResponse_Approved = class _ConnectScmRequestResponse_Approved extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse_Approved, a, b2);
      }
    };
    ConnectScmRequestResponse_Approved.runtime = proto3;
    ConnectScmRequestResponse_Approved.typeName = "agent.v1.ConnectScmRequestResponse.Approved";
    ConnectScmRequestResponse_Approved.fields = proto3.util.newFieldList(() => []);
    ConnectScmRequestResponse_Rejected = class _ConnectScmRequestResponse_Rejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse_Rejected, a, b2);
      }
    };
    ConnectScmRequestResponse_Rejected.runtime = proto3;
    ConnectScmRequestResponse_Rejected.typeName = "agent.v1.ConnectScmRequestResponse.Rejected";
    ConnectScmRequestResponse_Rejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConnectScmRequestResponse_Failed = class _ConnectScmRequestResponse_Failed extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmRequestResponse_Failed().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmRequestResponse_Failed().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmRequestResponse_Failed().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmRequestResponse_Failed, a, b2);
      }
    };
    ConnectScmRequestResponse_Failed.runtime = proto3;
    ConnectScmRequestResponse_Failed.typeName = "agent.v1.ConnectScmRequestResponse.Failed";
    ConnectScmRequestResponse_Failed.fields = proto3.util.newFieldList(() => [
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

