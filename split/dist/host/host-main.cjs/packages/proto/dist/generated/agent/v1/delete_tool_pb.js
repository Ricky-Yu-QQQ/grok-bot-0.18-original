// ../packages/proto/dist/generated/agent/v1/delete_tool_pb.js
var DeleteToolCall;
var init_delete_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/delete_tool_pb.js"() {
    "use strict";
    init_esm();
    init_delete_exec_pb();
    DeleteToolCall = class _DeleteToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteToolCall, a, b2);
      }
    };
    DeleteToolCall.runtime = proto3;
    DeleteToolCall.typeName = "agent.v1.DeleteToolCall";
    DeleteToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: DeleteArgs },
      { no: 2, name: "result", kind: "message", T: DeleteResult }
    ]);
  }
});

