// ../packages/proto/dist/generated/agent/v1/start_grind_planning_tool_pb.js
var StartGrindPlanningArgs, StartGrindPlanningResult, StartGrindPlanningSuccess, StartGrindPlanningError, StartGrindPlanningToolCall;
var init_start_grind_planning_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/start_grind_planning_tool_pb.js"() {
    "use strict";
    init_esm();
    StartGrindPlanningArgs = class _StartGrindPlanningArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningArgs, a, b2);
      }
    };
    StartGrindPlanningArgs.runtime = proto3;
    StartGrindPlanningArgs.typeName = "agent.v1.StartGrindPlanningArgs";
    StartGrindPlanningArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "explanation", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartGrindPlanningResult = class _StartGrindPlanningResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningResult, a, b2);
      }
    };
    StartGrindPlanningResult.runtime = proto3;
    StartGrindPlanningResult.typeName = "agent.v1.StartGrindPlanningResult";
    StartGrindPlanningResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: StartGrindPlanningSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: StartGrindPlanningError, oneof: "result" }
    ]);
    StartGrindPlanningSuccess = class _StartGrindPlanningSuccess extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningSuccess, a, b2);
      }
    };
    StartGrindPlanningSuccess.runtime = proto3;
    StartGrindPlanningSuccess.typeName = "agent.v1.StartGrindPlanningSuccess";
    StartGrindPlanningSuccess.fields = proto3.util.newFieldList(() => []);
    StartGrindPlanningError = class _StartGrindPlanningError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningError, a, b2);
      }
    };
    StartGrindPlanningError.runtime = proto3;
    StartGrindPlanningError.typeName = "agent.v1.StartGrindPlanningError";
    StartGrindPlanningError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartGrindPlanningToolCall = class _StartGrindPlanningToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StartGrindPlanningToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StartGrindPlanningToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StartGrindPlanningToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGrindPlanningToolCall, a, b2);
      }
    };
    StartGrindPlanningToolCall.runtime = proto3;
    StartGrindPlanningToolCall.typeName = "agent.v1.StartGrindPlanningToolCall";
    StartGrindPlanningToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: StartGrindPlanningArgs },
      { no: 2, name: "result", kind: "message", T: StartGrindPlanningResult }
    ]);
  }
});

