// ../packages/proto/dist/generated/agent/v1/send_message_tool_pb.js
var SendMessageText, SendMessageAttachment, SendMessageArgs, SendMessageSuccess, SendMessageError, SendMessageResult, SendMessageToolCall;
var init_send_message_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/send_message_tool_pb.js"() {
    "use strict";
    init_esm();
    SendMessageText = class _SendMessageText extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageText().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageText().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageText().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageText, a, b2);
      }
    };
    SendMessageText.runtime = proto3;
    SendMessageText.typeName = "agent.v1.SendMessageText";
    SendMessageText.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendMessageAttachment = class _SendMessageAttachment extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageAttachment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageAttachment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageAttachment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageAttachment, a, b2);
      }
    };
    SendMessageAttachment.runtime = proto3;
    SendMessageAttachment.typeName = "agent.v1.SendMessageAttachment";
    SendMessageAttachment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "alt", kind: "scalar", T: 9, opt: true }
    ]);
    SendMessageArgs = class _SendMessageArgs extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageArgs, a, b2);
      }
    };
    SendMessageArgs.runtime = proto3;
    SendMessageArgs.typeName = "agent.v1.SendMessageArgs";
    SendMessageArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text", kind: "message", T: SendMessageText, oneof: "message" },
      { no: 2, name: "attachment", kind: "message", T: SendMessageAttachment, oneof: "message" }
    ]);
    SendMessageSuccess = class _SendMessageSuccess extends Message {
      constructor(data) {
        super();
        this.timestamp = protoInt64.zero;
        this.messageId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageSuccess, a, b2);
      }
    };
    SendMessageSuccess.runtime = proto3;
    SendMessageSuccess.typeName = "agent.v1.SendMessageSuccess";
    SendMessageSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "message_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendMessageError = class _SendMessageError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageError, a, b2);
      }
    };
    SendMessageError.runtime = proto3;
    SendMessageError.typeName = "agent.v1.SendMessageError";
    SendMessageError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendMessageResult = class _SendMessageResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageResult, a, b2);
      }
    };
    SendMessageResult.runtime = proto3;
    SendMessageResult.typeName = "agent.v1.SendMessageResult";
    SendMessageResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SendMessageSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: SendMessageError, oneof: "result" }
    ]);
    SendMessageToolCall = class _SendMessageToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendMessageToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendMessageToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendMessageToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendMessageToolCall, a, b2);
      }
    };
    SendMessageToolCall.runtime = proto3;
    SendMessageToolCall.typeName = "agent.v1.SendMessageToolCall";
    SendMessageToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SendMessageArgs },
      { no: 2, name: "result", kind: "message", T: SendMessageResult }
    ]);
  }
});

