// ../packages/proto/dist/generated/agent/v1/apply_agent_diff_tool_pb.js
var ApplyAgentDiffToolCall, ApplyAgentDiffArgs, ApplyAgentDiffResult, ApplyAgentDiffSuccess, AppliedAgentChange, AppliedAgentChange_ChangeType, ApplyAgentDiffError;
var init_apply_agent_diff_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/apply_agent_diff_tool_pb.js"() {
    "use strict";
    init_esm();
    ApplyAgentDiffToolCall = class _ApplyAgentDiffToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffToolCall, a, b2);
      }
    };
    ApplyAgentDiffToolCall.runtime = proto3;
    ApplyAgentDiffToolCall.typeName = "agent.v1.ApplyAgentDiffToolCall";
    ApplyAgentDiffToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ApplyAgentDiffArgs },
      { no: 2, name: "result", kind: "message", T: ApplyAgentDiffResult }
    ]);
    ApplyAgentDiffArgs = class _ApplyAgentDiffArgs extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffArgs, a, b2);
      }
    };
    ApplyAgentDiffArgs.runtime = proto3;
    ApplyAgentDiffArgs.typeName = "agent.v1.ApplyAgentDiffArgs";
    ApplyAgentDiffArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ApplyAgentDiffResult = class _ApplyAgentDiffResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffResult, a, b2);
      }
    };
    ApplyAgentDiffResult.runtime = proto3;
    ApplyAgentDiffResult.typeName = "agent.v1.ApplyAgentDiffResult";
    ApplyAgentDiffResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ApplyAgentDiffSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ApplyAgentDiffError, oneof: "result" }
    ]);
    ApplyAgentDiffSuccess = class _ApplyAgentDiffSuccess extends Message {
      constructor(data) {
        super();
        this.appliedChanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffSuccess, a, b2);
      }
    };
    ApplyAgentDiffSuccess.runtime = proto3;
    ApplyAgentDiffSuccess.typeName = "agent.v1.ApplyAgentDiffSuccess";
    ApplyAgentDiffSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "applied_changes", kind: "message", T: AppliedAgentChange, repeated: true }
    ]);
    AppliedAgentChange = class _AppliedAgentChange extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.changeType = AppliedAgentChange_ChangeType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AppliedAgentChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AppliedAgentChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AppliedAgentChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AppliedAgentChange, a, b2);
      }
    };
    AppliedAgentChange.runtime = proto3;
    AppliedAgentChange.typeName = "agent.v1.AppliedAgentChange";
    AppliedAgentChange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "change_type", kind: "enum", T: proto3.getEnumType(AppliedAgentChange_ChangeType) },
      { no: 3, name: "before_content", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "after_content", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "error", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "message_for_model", kind: "scalar", T: 9, opt: true }
    ]);
    (function(AppliedAgentChange_ChangeType2) {
      AppliedAgentChange_ChangeType2[AppliedAgentChange_ChangeType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AppliedAgentChange_ChangeType2[AppliedAgentChange_ChangeType2["CREATED"] = 1] = "CREATED";
      AppliedAgentChange_ChangeType2[AppliedAgentChange_ChangeType2["MODIFIED"] = 2] = "MODIFIED";
      AppliedAgentChange_ChangeType2[AppliedAgentChange_ChangeType2["DELETED"] = 3] = "DELETED";
    })(AppliedAgentChange_ChangeType || (AppliedAgentChange_ChangeType = {}));
    proto3.util.setEnumType(AppliedAgentChange_ChangeType, "agent.v1.AppliedAgentChange.ChangeType", [
      { no: 0, name: "CHANGE_TYPE_UNSPECIFIED" },
      { no: 1, name: "CHANGE_TYPE_CREATED" },
      { no: 2, name: "CHANGE_TYPE_MODIFIED" },
      { no: 3, name: "CHANGE_TYPE_DELETED" }
    ]);
    ApplyAgentDiffError = class _ApplyAgentDiffError extends Message {
      constructor(data) {
        super();
        this.error = "";
        this.appliedChanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffError, a, b2);
      }
    };
    ApplyAgentDiffError.runtime = proto3;
    ApplyAgentDiffError.typeName = "agent.v1.ApplyAgentDiffError";
    ApplyAgentDiffError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "applied_changes", kind: "message", T: AppliedAgentChange, repeated: true }
    ]);
  }
});

