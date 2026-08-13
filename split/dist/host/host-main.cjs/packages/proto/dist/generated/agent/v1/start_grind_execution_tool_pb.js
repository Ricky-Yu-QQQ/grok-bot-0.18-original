// ../packages/proto/dist/generated/agent/v1/start_grind_execution_tool_pb.js
var StartGrindExecutionArgs, StartGrindExecutionResult, StartGrindExecutionSuccess, StartGrindExecutionError, StartGrindExecutionToolCall;
var init_start_grind_execution_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/start_grind_execution_tool_pb.js"() {
    "use strict";
    init_esm();
    StartGrindExecutionArgs = class _StartGrindExecutionArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionArgs, a, b2);
      }
    };
    StartGrindExecutionArgs.runtime = proto3;
    StartGrindExecutionArgs.typeName = "agent.v1.StartGrindExecutionArgs";
    StartGrindExecutionArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "explanation", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartGrindExecutionResult = class _StartGrindExecutionResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionResult, a, b2);
      }
    };
    StartGrindExecutionResult.runtime = proto3;
    StartGrindExecutionResult.typeName = "agent.v1.StartGrindExecutionResult";
    StartGrindExecutionResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: StartGrindExecutionSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: StartGrindExecutionError, oneof: "result" }
    ]);
    StartGrindExecutionSuccess = class _StartGrindExecutionSuccess extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionSuccess, a, b2);
      }
    };
    StartGrindExecutionSuccess.runtime = proto3;
    StartGrindExecutionSuccess.typeName = "agent.v1.StartGrindExecutionSuccess";
    StartGrindExecutionSuccess.fields = proto3.util.newFieldList(() => []);
    StartGrindExecutionError = class _StartGrindExecutionError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionError, a, b2);
      }
    };
    StartGrindExecutionError.runtime = proto3;
    StartGrindExecutionError.typeName = "agent.v1.StartGrindExecutionError";
    StartGrindExecutionError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartGrindExecutionToolCall = class _StartGrindExecutionToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindExecutionToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindExecutionToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindExecutionToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindExecutionToolCall, a, b2);
      }
    };
    StartGrindExecutionToolCall.runtime = proto3;
    StartGrindExecutionToolCall.typeName = "agent.v1.StartGrindExecutionToolCall";
    StartGrindExecutionToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: StartGrindExecutionArgs },
      { no: 2, name: "result", kind: "message", T: StartGrindExecutionResult }
    ]);
  }
});

