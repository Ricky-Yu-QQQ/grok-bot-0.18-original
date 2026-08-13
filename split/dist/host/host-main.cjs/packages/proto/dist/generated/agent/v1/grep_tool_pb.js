// ../packages/proto/dist/generated/agent/v1/grep_tool_pb.js
var GrepToolCall;
var init_grep_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/grep_tool_pb.js"() {
    "use strict";
    init_esm();
    init_grep_exec_pb();
    GrepToolCall = class _GrepToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepToolCall, a, b2);
      }
    };
    GrepToolCall.runtime = proto3;
    GrepToolCall.typeName = "agent.v1.GrepToolCall";
    GrepToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: GrepArgs },
      { no: 2, name: "result", kind: "message", T: GrepResult }
    ]);
  }
});

