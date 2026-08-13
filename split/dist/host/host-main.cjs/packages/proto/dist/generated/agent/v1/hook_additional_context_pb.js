// ../packages/proto/dist/generated/agent/v1/hook_additional_context_pb.js
var HookAdditionalContext;
var init_hook_additional_context_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/hook_additional_context_pb.js"() {
    "use strict";
    init_esm();
    HookAdditionalContext = class _HookAdditionalContext extends Message {
      constructor(data) {
        super();
        this.hookEventName = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HookAdditionalContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HookAdditionalContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HookAdditionalContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HookAdditionalContext, a, b2);
      }
    };
    HookAdditionalContext.runtime = proto3;
    HookAdditionalContext.typeName = "agent.v1.HookAdditionalContext";
    HookAdditionalContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "hook_event_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

