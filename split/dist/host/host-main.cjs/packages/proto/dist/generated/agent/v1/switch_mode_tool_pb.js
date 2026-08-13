// ../packages/proto/dist/generated/agent/v1/switch_mode_tool_pb.js
var SwitchModeArgs, SwitchModeResult, SwitchModeSuccess, SwitchModeError, SwitchModeRejected, SwitchModeToolCall, SwitchModeRequestQuery, SwitchModeRequestResponse, SwitchModeRequestResponse_Approved, SwitchModeRequestResponse_Rejected;
var init_switch_mode_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/switch_mode_tool_pb.js"() {
    "use strict";
    init_esm();
    SwitchModeArgs = class _SwitchModeArgs extends Message {
      constructor(data) {
        super();
        this.targetModeId = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeArgs, a, b2);
      }
    };
    SwitchModeArgs.runtime = proto3;
    SwitchModeArgs.typeName = "agent.v1.SwitchModeArgs";
    SwitchModeArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "target_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "explanation", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwitchModeResult = class _SwitchModeResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeResult, a, b2);
      }
    };
    SwitchModeResult.runtime = proto3;
    SwitchModeResult.typeName = "agent.v1.SwitchModeResult";
    SwitchModeResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SwitchModeSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: SwitchModeError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: SwitchModeRejected, oneof: "result" }
    ]);
    SwitchModeSuccess = class _SwitchModeSuccess extends Message {
      constructor(data) {
        super();
        this.fromModeId = "";
        this.toModeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeSuccess, a, b2);
      }
    };
    SwitchModeSuccess.runtime = proto3;
    SwitchModeSuccess.typeName = "agent.v1.SwitchModeSuccess";
    SwitchModeSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwitchModeError = class _SwitchModeError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeError, a, b2);
      }
    };
    SwitchModeError.runtime = proto3;
    SwitchModeError.typeName = "agent.v1.SwitchModeError";
    SwitchModeError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwitchModeRejected = class _SwitchModeRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRejected, a, b2);
      }
    };
    SwitchModeRejected.runtime = proto3;
    SwitchModeRejected.typeName = "agent.v1.SwitchModeRejected";
    SwitchModeRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwitchModeToolCall = class _SwitchModeToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeToolCall, a, b2);
      }
    };
    SwitchModeToolCall.runtime = proto3;
    SwitchModeToolCall.typeName = "agent.v1.SwitchModeToolCall";
    SwitchModeToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SwitchModeArgs },
      { no: 2, name: "result", kind: "message", T: SwitchModeResult }
    ]);
    SwitchModeRequestQuery = class _SwitchModeRequestQuery extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestQuery, a, b2);
      }
    };
    SwitchModeRequestQuery.runtime = proto3;
    SwitchModeRequestQuery.typeName = "agent.v1.SwitchModeRequestQuery";
    SwitchModeRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SwitchModeArgs }
    ]);
    SwitchModeRequestResponse = class _SwitchModeRequestResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestResponse, a, b2);
      }
    };
    SwitchModeRequestResponse.runtime = proto3;
    SwitchModeRequestResponse.typeName = "agent.v1.SwitchModeRequestResponse";
    SwitchModeRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "approved", kind: "message", T: SwitchModeRequestResponse_Approved, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: SwitchModeRequestResponse_Rejected, oneof: "result" }
    ]);
    SwitchModeRequestResponse_Approved = class _SwitchModeRequestResponse_Approved extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestResponse_Approved, a, b2);
      }
    };
    SwitchModeRequestResponse_Approved.runtime = proto3;
    SwitchModeRequestResponse_Approved.typeName = "agent.v1.SwitchModeRequestResponse.Approved";
    SwitchModeRequestResponse_Approved.fields = proto3.util.newFieldList(() => []);
    SwitchModeRequestResponse_Rejected = class _SwitchModeRequestResponse_Rejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeRequestResponse_Rejected, a, b2);
      }
    };
    SwitchModeRequestResponse_Rejected.runtime = proto3;
    SwitchModeRequestResponse_Rejected.typeName = "agent.v1.SwitchModeRequestResponse.Rejected";
    SwitchModeRequestResponse_Rejected.fields = proto3.util.newFieldList(() => [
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

