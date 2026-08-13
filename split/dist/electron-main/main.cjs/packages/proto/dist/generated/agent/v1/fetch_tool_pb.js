// ../packages/proto/dist/generated/agent/v1/fetch_tool_pb.js
var FetchToolCall;
var init_fetch_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/fetch_tool_pb.js"() {
    "use strict";
    init_esm();
    init_fetch_exec_pb();
    FetchToolCall = class _FetchToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FetchToolCall().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FetchToolCall().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FetchToolCall().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchToolCall, a, b2);
      }
    };
    FetchToolCall.runtime = proto3;
    FetchToolCall.typeName = "agent.v1.FetchToolCall";
    FetchToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: FetchArgs },
      { no: 2, name: "result", kind: "message", T: FetchResult }
    ]);
  }
});

