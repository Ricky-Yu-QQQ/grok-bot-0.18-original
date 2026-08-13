// ../packages/proto/dist/generated/agent/v1/pi_write_tool_pb.js
var PiWriteToolCall, PiWriteToolArgs, PiWriteToolResult, PiWriteToolSuccess, PiWriteToolError, PiWriteToolRejected;
var init_pi_write_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/pi_write_tool_pb.js"() {
    "use strict";
    init_esm();
    PiWriteToolCall = class _PiWriteToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolCall, a, b2);
      }
    };
    PiWriteToolCall.runtime = proto3;
    PiWriteToolCall.typeName = "agent.v1.PiWriteToolCall";
    PiWriteToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: PiWriteToolArgs },
      { no: 2, name: "result", kind: "message", T: PiWriteToolResult }
    ]);
    PiWriteToolArgs = class _PiWriteToolArgs extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolArgs, a, b2);
      }
    };
    PiWriteToolArgs.runtime = proto3;
    PiWriteToolArgs.typeName = "agent.v1.PiWriteToolArgs";
    PiWriteToolArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PiWriteToolResult = class _PiWriteToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolResult, a, b2);
      }
    };
    PiWriteToolResult.runtime = proto3;
    PiWriteToolResult.typeName = "agent.v1.PiWriteToolResult";
    PiWriteToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: PiWriteToolSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: PiWriteToolError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: PiWriteToolRejected, oneof: "result" }
    ]);
    PiWriteToolSuccess = class _PiWriteToolSuccess extends Message {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolSuccess, a, b2);
      }
    };
    PiWriteToolSuccess.runtime = proto3;
    PiWriteToolSuccess.typeName = "agent.v1.PiWriteToolSuccess";
    PiWriteToolSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PiWriteToolError = class _PiWriteToolError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolError, a, b2);
      }
    };
    PiWriteToolError.runtime = proto3;
    PiWriteToolError.typeName = "agent.v1.PiWriteToolError";
    PiWriteToolError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PiWriteToolRejected = class _PiWriteToolRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PiWriteToolRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PiWriteToolRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PiWriteToolRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PiWriteToolRejected, a, b2);
      }
    };
    PiWriteToolRejected.runtime = proto3;
    PiWriteToolRejected.typeName = "agent.v1.PiWriteToolRejected";
    PiWriteToolRejected.fields = proto3.util.newFieldList(() => [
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

