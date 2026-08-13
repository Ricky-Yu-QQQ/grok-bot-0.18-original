// ../packages/proto/dist/generated/agent/v1/mcp_resource_tool_pb.js
var ListMcpResourcesToolCall, ReadMcpResourceToolCall;
var init_mcp_resource_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/mcp_resource_tool_pb.js"() {
    "use strict";
    init_esm();
    init_mcp_exec_pb();
    ListMcpResourcesToolCall = class _ListMcpResourcesToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesToolCall, a, b2);
      }
    };
    ListMcpResourcesToolCall.runtime = proto3;
    ListMcpResourcesToolCall.typeName = "agent.v1.ListMcpResourcesToolCall";
    ListMcpResourcesToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ListMcpResourcesExecArgs },
      { no: 2, name: "result", kind: "message", T: ListMcpResourcesExecResult }
    ]);
    ReadMcpResourceToolCall = class _ReadMcpResourceToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceToolCall, a, b2);
      }
    };
    ReadMcpResourceToolCall.runtime = proto3;
    ReadMcpResourceToolCall.typeName = "agent.v1.ReadMcpResourceToolCall";
    ReadMcpResourceToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReadMcpResourceExecArgs },
      { no: 2, name: "result", kind: "message", T: ReadMcpResourceExecResult }
    ]);
  }
});

