// ../packages/proto/dist/generated/agent/v1/send_to_user_tool_pb.js
var SendToUserArgs, SendToUserSuccess, SendToUserError, SendToUserResult, SendToUserToolCall;
var init_send_to_user_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/send_to_user_tool_pb.js"() {
    "use strict";
    init_esm();
    SendToUserArgs = class _SendToUserArgs extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserArgs, a, b2);
      }
    };
    SendToUserArgs.runtime = proto3;
    SendToUserArgs.typeName = "agent.v1.SendToUserArgs";
    SendToUserArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendToUserSuccess = class _SendToUserSuccess extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserSuccess, a, b2);
      }
    };
    SendToUserSuccess.runtime = proto3;
    SendToUserSuccess.typeName = "agent.v1.SendToUserSuccess";
    SendToUserSuccess.fields = proto3.util.newFieldList(() => []);
    SendToUserError = class _SendToUserError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserError, a, b2);
      }
    };
    SendToUserError.runtime = proto3;
    SendToUserError.typeName = "agent.v1.SendToUserError";
    SendToUserError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendToUserResult = class _SendToUserResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserResult, a, b2);
      }
    };
    SendToUserResult.runtime = proto3;
    SendToUserResult.typeName = "agent.v1.SendToUserResult";
    SendToUserResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SendToUserSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: SendToUserError, oneof: "result" }
    ]);
    SendToUserToolCall = class _SendToUserToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToUserToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToUserToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToUserToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToUserToolCall, a, b2);
      }
    };
    SendToUserToolCall.runtime = proto3;
    SendToUserToolCall.typeName = "agent.v1.SendToUserToolCall";
    SendToUserToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SendToUserArgs },
      { no: 2, name: "result", kind: "message", T: SendToUserResult }
    ]);
  }
});

