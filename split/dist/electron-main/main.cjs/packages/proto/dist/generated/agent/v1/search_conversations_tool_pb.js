// ../packages/proto/dist/generated/agent/v1/search_conversations_tool_pb.js
var SearchConversationsToolCall;
var init_search_conversations_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/search_conversations_tool_pb.js"() {
    "use strict";
    init_esm();
    init_conversation_search_exec_pb();
    SearchConversationsToolCall = class _SearchConversationsToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SearchConversationsToolCall().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SearchConversationsToolCall().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SearchConversationsToolCall().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchConversationsToolCall, a, b2);
      }
    };
    SearchConversationsToolCall.runtime = proto3;
    SearchConversationsToolCall.typeName = "agent.v1.SearchConversationsToolCall";
    SearchConversationsToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ConversationSearchArgs },
      { no: 2, name: "result", kind: "message", T: ConversationSearchResult }
    ]);
  }
});

