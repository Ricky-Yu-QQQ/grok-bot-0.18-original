// ../packages/proto/dist/generated/agent/v1/fetch_cloud_agent_data_tool_pb.js
var FetchCloudAgentDataArgs, FetchCloudAgentDataResult, FetchCloudAgentDataSuccess, FetchCloudAgentDataError, FetchCloudAgentDataToolCall;
var init_fetch_cloud_agent_data_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/fetch_cloud_agent_data_tool_pb.js"() {
    "use strict";
    init_esm();
    FetchCloudAgentDataArgs = class _FetchCloudAgentDataArgs extends Message {
      constructor(data) {
        super();
        this.bcIds = [];
        this.sources = [];
        this.statuses = [];
        this.includeTeamWide = false;
        this.includeArchived = false;
        this.includeTranscript = false;
        this.activeSince = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataArgs, a, b2);
      }
    };
    FetchCloudAgentDataArgs.runtime = proto3;
    FetchCloudAgentDataArgs.typeName = "agent.v1.FetchCloudAgentDataArgs";
    FetchCloudAgentDataArgs.fields = proto3.util.newFieldList(() => [
      { no: 4, name: "bc_ids", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "sources", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "statuses", kind: "scalar", T: 9, repeated: true },
      {
        no: 8,
        name: "include_team_wide",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 9,
        name: "include_archived",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "limit", kind: "scalar", T: 5, opt: true },
      {
        no: 12,
        name: "include_transcript",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 13,
        name: "active_since",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FetchCloudAgentDataResult = class _FetchCloudAgentDataResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataResult, a, b2);
      }
    };
    FetchCloudAgentDataResult.runtime = proto3;
    FetchCloudAgentDataResult.typeName = "agent.v1.FetchCloudAgentDataResult";
    FetchCloudAgentDataResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: FetchCloudAgentDataSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: FetchCloudAgentDataError, oneof: "result" }
    ]);
    FetchCloudAgentDataSuccess = class _FetchCloudAgentDataSuccess extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.agentCount = 0;
        this.writtenPaths = [];
        this.unavailableBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataSuccess, a, b2);
      }
    };
    FetchCloudAgentDataSuccess.runtime = proto3;
    FetchCloudAgentDataSuccess.typeName = "agent.v1.FetchCloudAgentDataSuccess";
    FetchCloudAgentDataSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "agent_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "written_paths", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "unavailable_bc_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    FetchCloudAgentDataError = class _FetchCloudAgentDataError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataError, a, b2);
      }
    };
    FetchCloudAgentDataError.runtime = proto3;
    FetchCloudAgentDataError.typeName = "agent.v1.FetchCloudAgentDataError";
    FetchCloudAgentDataError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FetchCloudAgentDataToolCall = class _FetchCloudAgentDataToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchCloudAgentDataToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchCloudAgentDataToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchCloudAgentDataToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchCloudAgentDataToolCall, a, b2);
      }
    };
    FetchCloudAgentDataToolCall.runtime = proto3;
    FetchCloudAgentDataToolCall.typeName = "agent.v1.FetchCloudAgentDataToolCall";
    FetchCloudAgentDataToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: FetchCloudAgentDataArgs },
      { no: 2, name: "result", kind: "message", T: FetchCloudAgentDataResult }
    ]);
  }
});

