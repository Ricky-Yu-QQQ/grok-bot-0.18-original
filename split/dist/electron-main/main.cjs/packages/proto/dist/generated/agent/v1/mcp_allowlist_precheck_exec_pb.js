// ../packages/proto/dist/generated/agent/v1/mcp_allowlist_precheck_exec_pb.js
var McpAllowlistPrecheckArgs, McpAllowlistPrecheckResult;
var init_mcp_allowlist_precheck_exec_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/mcp_allowlist_precheck_exec_pb.js"() {
    "use strict";
    init_esm();
    McpAllowlistPrecheckArgs = class _McpAllowlistPrecheckArgs extends Message {
      constructor(data) {
        super();
        this.providerIdentifier = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _McpAllowlistPrecheckArgs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _McpAllowlistPrecheckArgs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _McpAllowlistPrecheckArgs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistPrecheckArgs, a, b2);
      }
    };
    McpAllowlistPrecheckArgs.runtime = proto3;
    McpAllowlistPrecheckArgs.typeName = "agent.v1.McpAllowlistPrecheckArgs";
    McpAllowlistPrecheckArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "provider_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "tool_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    McpAllowlistPrecheckResult = class _McpAllowlistPrecheckResult extends Message {
      constructor(data) {
        super();
        this.allowlisted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _McpAllowlistPrecheckResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _McpAllowlistPrecheckResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _McpAllowlistPrecheckResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAllowlistPrecheckResult, a, b2);
      }
    };
    McpAllowlistPrecheckResult.runtime = proto3;
    McpAllowlistPrecheckResult.typeName = "agent.v1.McpAllowlistPrecheckResult";
    McpAllowlistPrecheckResult.fields = proto3.util.newFieldList(() => [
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

