// ../packages/proto/dist/generated/agent/v1/pi_bash_tool_pb.js
var PiBashToolCall, PiBashToolArgs, PiBashToolResult, PiBashToolSuccess, PiBashToolError;
var init_pi_bash_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/pi_bash_tool_pb.js"() {
    "use strict";
    init_esm();
    init_pi_common_pb();
    PiBashToolCall = class _PiBashToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolCall, a, b2);
      }
    };
    PiBashToolCall.runtime = proto3;
    PiBashToolCall.typeName = "agent.v1.PiBashToolCall";
    PiBashToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: PiBashToolArgs },
      { no: 2, name: "result", kind: "message", T: PiBashToolResult }
    ]);
    PiBashToolArgs = class _PiBashToolArgs extends Message {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolArgs, a, b2);
      }
    };
    PiBashToolArgs.runtime = proto3;
    PiBashToolArgs.typeName = "agent.v1.PiBashToolArgs";
    PiBashToolArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "timeout", kind: "scalar", T: 1, opt: true }
    ]);
    PiBashToolResult = class _PiBashToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolResult, a, b2);
      }
    };
    PiBashToolResult.runtime = proto3;
    PiBashToolResult.typeName = "agent.v1.PiBashToolResult";
    PiBashToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: PiBashToolSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: PiBashToolError, oneof: "result" }
    ]);
    PiBashToolSuccess = class _PiBashToolSuccess extends Message {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolSuccess, a, b2);
      }
    };
    PiBashToolSuccess.runtime = proto3;
    PiBashToolSuccess.typeName = "agent.v1.PiBashToolSuccess";
    PiBashToolSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "truncation", kind: "message", T: PiTruncation, opt: true },
      { no: 3, name: "full_output_path", kind: "scalar", T: 9, opt: true }
    ]);
    PiBashToolError = class _PiBashToolError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiBashToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiBashToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiBashToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiBashToolError, a, b2);
      }
    };
    PiBashToolError.runtime = proto3;
    PiBashToolError.typeName = "agent.v1.PiBashToolError";
    PiBashToolError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "truncation", kind: "message", T: PiTruncation, opt: true },
      { no: 3, name: "full_output_path", kind: "scalar", T: 9, opt: true }
    ]);
  }
});

