// ../packages/proto/dist/generated/agent/v1/get_mcp_tools_tool_pb.js
var GetMcpToolsArgs, GetMcpToolsAgentResult, GetMcpToolsSuccess, GetMcpToolsError, GetMcpToolsToolCall;
var init_get_mcp_tools_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/get_mcp_tools_tool_pb.js"() {
    "use strict";
    init_esm();
    GetMcpToolsArgs = class _GetMcpToolsArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsArgs, a, b2);
      }
    };
    GetMcpToolsArgs.runtime = proto3;
    GetMcpToolsArgs.typeName = "agent.v1.GetMcpToolsArgs";
    GetMcpToolsArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "server", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "tool_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "pattern", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetMcpToolsAgentResult = class _GetMcpToolsAgentResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsAgentResult, a, b2);
      }
    };
    GetMcpToolsAgentResult.runtime = proto3;
    GetMcpToolsAgentResult.typeName = "agent.v1.GetMcpToolsAgentResult";
    GetMcpToolsAgentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: GetMcpToolsSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: GetMcpToolsError, oneof: "result" }
    ]);
    GetMcpToolsSuccess = class _GetMcpToolsSuccess extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsSuccess, a, b2);
      }
    };
    GetMcpToolsSuccess.runtime = proto3;
    GetMcpToolsSuccess.typeName = "agent.v1.GetMcpToolsSuccess";
    GetMcpToolsSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "output_file_path", kind: "scalar", T: 9, opt: true }
    ]);
    GetMcpToolsError = class _GetMcpToolsError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsError, a, b2);
      }
    };
    GetMcpToolsError.runtime = proto3;
    GetMcpToolsError.typeName = "agent.v1.GetMcpToolsError";
    GetMcpToolsError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetMcpToolsToolCall = class _GetMcpToolsToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsToolCall, a, b2);
      }
    };
    GetMcpToolsToolCall.runtime = proto3;
    GetMcpToolsToolCall.typeName = "agent.v1.GetMcpToolsToolCall";
    GetMcpToolsToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: GetMcpToolsArgs },
      { no: 2, name: "result", kind: "message", T: GetMcpToolsAgentResult }
    ]);
  }
});

