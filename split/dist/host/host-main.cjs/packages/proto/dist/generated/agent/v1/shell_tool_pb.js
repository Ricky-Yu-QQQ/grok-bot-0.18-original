// ../packages/proto/dist/generated/agent/v1/shell_tool_pb.js
var ShellToolCall, ShellToolCallStdoutDelta, ShellToolCallStderrDelta, ShellToolCallDelta;
var init_shell_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/shell_tool_pb.js"() {
    "use strict";
    init_esm();
    init_shell_exec_pb();
    ShellToolCall = class _ShellToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellToolCall, a, b2);
      }
    };
    ShellToolCall.runtime = proto3;
    ShellToolCall.typeName = "agent.v1.ShellToolCall";
    ShellToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ShellArgs },
      { no: 2, name: "result", kind: "message", T: ShellResult },
      { no: 3, name: "description", kind: "scalar", T: 9, opt: true }
    ]);
    ShellToolCallStdoutDelta = class _ShellToolCallStdoutDelta extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellToolCallStdoutDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellToolCallStdoutDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellToolCallStdoutDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellToolCallStdoutDelta, a, b2);
      }
    };
    ShellToolCallStdoutDelta.runtime = proto3;
    ShellToolCallStdoutDelta.typeName = "agent.v1.ShellToolCallStdoutDelta";
    ShellToolCallStdoutDelta.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ShellToolCallStderrDelta = class _ShellToolCallStderrDelta extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellToolCallStderrDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellToolCallStderrDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellToolCallStderrDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellToolCallStderrDelta, a, b2);
      }
    };
    ShellToolCallStderrDelta.runtime = proto3;
    ShellToolCallStderrDelta.typeName = "agent.v1.ShellToolCallStderrDelta";
    ShellToolCallStderrDelta.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ShellToolCallDelta = class _ShellToolCallDelta extends Message {
      constructor(data) {
        super();
        this.delta = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellToolCallDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellToolCallDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellToolCallDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellToolCallDelta, a, b2);
      }
    };
    ShellToolCallDelta.runtime = proto3;
    ShellToolCallDelta.typeName = "agent.v1.ShellToolCallDelta";
    ShellToolCallDelta.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "stdout", kind: "message", T: ShellToolCallStdoutDelta, oneof: "delta" },
      { no: 2, name: "stderr", kind: "message", T: ShellToolCallStderrDelta, oneof: "delta" }
    ]);
  }
});

