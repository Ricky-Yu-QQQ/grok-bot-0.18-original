// ../packages/proto/dist/generated/agent/v1/ls_tool_pb.js
var LsToolCall;
var init_ls_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/ls_tool_pb.js"() {
    "use strict";
    init_esm();
    init_ls_exec_pb();
    LsToolCall = class _LsToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _LsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _LsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _LsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LsToolCall, a, b2);
      }
    };
    LsToolCall.runtime = proto3;
    LsToolCall.typeName = "agent.v1.LsToolCall";
    LsToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: LsArgs },
      { no: 2, name: "result", kind: "message", T: LsResult }
    ]);
  }
});

