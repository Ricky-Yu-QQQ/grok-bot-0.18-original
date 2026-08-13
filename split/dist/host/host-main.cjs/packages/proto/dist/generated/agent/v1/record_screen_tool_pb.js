// ../packages/proto/dist/generated/agent/v1/record_screen_tool_pb.js
var RecordScreenToolCall;
var init_record_screen_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/record_screen_tool_pb.js"() {
    "use strict";
    init_esm();
    init_record_screen_exec_pb();
    RecordScreenToolCall = class _RecordScreenToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordScreenToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordScreenToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordScreenToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordScreenToolCall, a, b2);
      }
    };
    RecordScreenToolCall.runtime = proto3;
    RecordScreenToolCall.typeName = "agent.v1.RecordScreenToolCall";
    RecordScreenToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: RecordScreenArgs },
      { no: 2, name: "result", kind: "message", T: RecordScreenResult }
    ]);
  }
});

