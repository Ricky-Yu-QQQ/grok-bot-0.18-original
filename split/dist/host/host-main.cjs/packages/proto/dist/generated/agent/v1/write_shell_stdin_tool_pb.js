// ../packages/proto/dist/generated/agent/v1/write_shell_stdin_tool_pb.js
var WriteShellStdinToolCall;
var init_write_shell_stdin_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/write_shell_stdin_tool_pb.js"() {
    "use strict";
    init_esm();
    init_background_shell_exec_pb();
    WriteShellStdinToolCall = class _WriteShellStdinToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinToolCall, a, b2);
      }
    };
    WriteShellStdinToolCall.runtime = proto3;
    WriteShellStdinToolCall.typeName = "agent.v1.WriteShellStdinToolCall";
    WriteShellStdinToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: WriteShellStdinArgs },
      { no: 2, name: "result", kind: "message", T: WriteShellStdinResult }
    ]);
  }
});

