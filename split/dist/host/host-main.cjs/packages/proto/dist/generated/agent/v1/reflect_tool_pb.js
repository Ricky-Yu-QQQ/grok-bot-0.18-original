// ../packages/proto/dist/generated/agent/v1/reflect_tool_pb.js
var ReflectArgs, ReflectResult, ReflectSuccess, ReflectError, ReflectToolCall;
var init_reflect_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/reflect_tool_pb.js"() {
    "use strict";
    init_esm();
    ReflectArgs = class _ReflectArgs extends Message {
      constructor(data) {
        super();
        this.unexpectedActionOutcomes = "";
        this.relevantInstructions = "";
        this.scenarioAnalysis = "";
        this.criticalSynthesis = "";
        this.nextSteps = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectArgs, a, b2);
      }
    };
    ReflectArgs.runtime = proto3;
    ReflectArgs.typeName = "agent.v1.ReflectArgs";
    ReflectArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "unexpected_action_outcomes",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relevant_instructions",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "scenario_analysis",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "critical_synthesis",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "next_steps",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReflectResult = class _ReflectResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectResult, a, b2);
      }
    };
    ReflectResult.runtime = proto3;
    ReflectResult.typeName = "agent.v1.ReflectResult";
    ReflectResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReflectSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReflectError, oneof: "result" }
    ]);
    ReflectSuccess = class _ReflectSuccess extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectSuccess, a, b2);
      }
    };
    ReflectSuccess.runtime = proto3;
    ReflectSuccess.typeName = "agent.v1.ReflectSuccess";
    ReflectSuccess.fields = proto3.util.newFieldList(() => []);
    ReflectError = class _ReflectError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectError, a, b2);
      }
    };
    ReflectError.runtime = proto3;
    ReflectError.typeName = "agent.v1.ReflectError";
    ReflectError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReflectToolCall = class _ReflectToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReflectToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReflectToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReflectToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReflectToolCall, a, b2);
      }
    };
    ReflectToolCall.runtime = proto3;
    ReflectToolCall.typeName = "agent.v1.ReflectToolCall";
    ReflectToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReflectArgs },
      { no: 2, name: "result", kind: "message", T: ReflectResult }
    ]);
  }
});

