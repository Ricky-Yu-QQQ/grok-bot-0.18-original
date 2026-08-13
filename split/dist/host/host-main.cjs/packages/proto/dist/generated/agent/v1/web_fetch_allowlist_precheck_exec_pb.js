// ../packages/proto/dist/generated/agent/v1/web_fetch_allowlist_precheck_exec_pb.js
var WebFetchAllowlistPrecheckArgs, WebFetchAllowlistPrecheckResult;
var init_web_fetch_allowlist_precheck_exec_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/web_fetch_allowlist_precheck_exec_pb.js"() {
    "use strict";
    init_esm();
    WebFetchAllowlistPrecheckArgs = class _WebFetchAllowlistPrecheckArgs extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchAllowlistPrecheckArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchAllowlistPrecheckArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchAllowlistPrecheckArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchAllowlistPrecheckArgs, a, b2);
      }
    };
    WebFetchAllowlistPrecheckArgs.runtime = proto3;
    WebFetchAllowlistPrecheckArgs.typeName = "agent.v1.WebFetchAllowlistPrecheckArgs";
    WebFetchAllowlistPrecheckArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "tool_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    WebFetchAllowlistPrecheckResult = class _WebFetchAllowlistPrecheckResult extends Message {
      constructor(data) {
        super();
        this.allowlisted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchAllowlistPrecheckResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchAllowlistPrecheckResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchAllowlistPrecheckResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchAllowlistPrecheckResult, a, b2);
      }
    };
    WebFetchAllowlistPrecheckResult.runtime = proto3;
    WebFetchAllowlistPrecheckResult.typeName = "agent.v1.WebFetchAllowlistPrecheckResult";
    WebFetchAllowlistPrecheckResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "allowlisted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
  }
});

