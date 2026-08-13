// ../packages/proto/dist/generated/agent/v1/send_final_summary_tool_pb.js
var SendFinalSummaryArgs, SendFinalSummarySuccess, SendFinalSummaryError, SendFinalSummaryResult, SendFinalSummaryToolCall;
var init_send_final_summary_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/send_final_summary_tool_pb.js"() {
    "use strict";
    init_esm();
    SendFinalSummaryArgs = class _SendFinalSummaryArgs extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryArgs, a, b2);
      }
    };
    SendFinalSummaryArgs.runtime = proto3;
    SendFinalSummaryArgs.typeName = "agent.v1.SendFinalSummaryArgs";
    SendFinalSummaryArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "final_summary", kind: "scalar", T: 9, opt: true }
    ]);
    SendFinalSummarySuccess = class _SendFinalSummarySuccess extends Message {
      constructor(data) {
        super();
        this.finalSummary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummarySuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummarySuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummarySuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummarySuccess, a, b2);
      }
    };
    SendFinalSummarySuccess.runtime = proto3;
    SendFinalSummarySuccess.typeName = "agent.v1.SendFinalSummarySuccess";
    SendFinalSummarySuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "final_summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendFinalSummaryError = class _SendFinalSummaryError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryError, a, b2);
      }
    };
    SendFinalSummaryError.runtime = proto3;
    SendFinalSummaryError.typeName = "agent.v1.SendFinalSummaryError";
    SendFinalSummaryError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendFinalSummaryResult = class _SendFinalSummaryResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryResult, a, b2);
      }
    };
    SendFinalSummaryResult.runtime = proto3;
    SendFinalSummaryResult.typeName = "agent.v1.SendFinalSummaryResult";
    SendFinalSummaryResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SendFinalSummarySuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: SendFinalSummaryError, oneof: "result" }
    ]);
    SendFinalSummaryToolCall = class _SendFinalSummaryToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendFinalSummaryToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendFinalSummaryToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendFinalSummaryToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendFinalSummaryToolCall, a, b2);
      }
    };
    SendFinalSummaryToolCall.runtime = proto3;
    SendFinalSummaryToolCall.typeName = "agent.v1.SendFinalSummaryToolCall";
    SendFinalSummaryToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SendFinalSummaryArgs },
      { no: 2, name: "result", kind: "message", T: SendFinalSummaryResult }
    ]);
  }
});

