// ../packages/proto/dist/generated/agent/v1/mcp_tool_pb.js
var McpToolError, McpToolResult, McpToolCall;
var init_mcp_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/mcp_tool_pb.js"() {
    "use strict";
    init_esm();
    init_mcp_exec_pb();
    McpToolError = class _McpToolError extends Message {
      constructor(data) {
        super();
        this.error = "";
        this.readToolDefReminder = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolError, a, b2);
      }
    };
    McpToolError.runtime = proto3;
    McpToolError.typeName = "agent.v1.McpToolError";
    McpToolError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "read_tool_def_reminder",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpToolResult = class _McpToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolResult, a, b2);
      }
    };
    McpToolResult.runtime = proto3;
    McpToolResult.typeName = "agent.v1.McpToolResult";
    McpToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: McpSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: McpToolError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: McpRejected, oneof: "result" },
      { no: 4, name: "permission_denied", kind: "message", T: McpPermissionDenied, oneof: "result" }
    ]);
    McpToolCall = class _McpToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolCall, a, b2);
      }
    };
    McpToolCall.runtime = proto3;
    McpToolCall.typeName = "agent.v1.McpToolCall";
    McpToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: McpArgs },
      { no: 2, name: "result", kind: "message", T: McpToolResult },
      { no: 3, name: "description", kind: "scalar", T: 9, opt: true }
    ]);
  }
});

