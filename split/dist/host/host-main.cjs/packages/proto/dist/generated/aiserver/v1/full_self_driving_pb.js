// ../packages/proto/dist/generated/aiserver/v1/full_self_driving_pb.js
var FullSelfDrivingMode, FullSelfDrivingRunSuggestionState, FullSelfDrivingCloudCommandAction, SetFullSelfDrivingConfigRequest, SetFullSelfDrivingConfigResponse, GetFullSelfDrivingConfigRequest, GetFullSelfDrivingConfigResponse, ListFullSelfDrivingRunsRequest, FullSelfDrivingRunLiveStatus, FullSelfDrivingRun, ListFullSelfDrivingRunsResponse, ListFullSelfDrivingFindingsRequest, FullSelfDrivingFinding, ListFullSelfDrivingFindingsResponse, FullSelfDrivingOutputInput, RecordFullSelfDrivingOutputsRequest, RecordFullSelfDrivingOutputsResponse, UpdateFullSelfDrivingOutputRequest, UpdateFullSelfDrivingOutputResponse, SupersedeFullSelfDrivingOutputRequest, SupersedeFullSelfDrivingOutputResponse, DismissFullSelfDrivingOutputRequest, DismissFullSelfDrivingOutputResponse, UndoFullSelfDrivingOutputRequest, UndoFullSelfDrivingOutputResponse, GetFullSelfDrivingRunSuggestionRequest, GetFullSelfDrivingRunSuggestionResponse, ApplyFullSelfDrivingSuggestionRequest, ApplyFullSelfDrivingSuggestionResponse, UpdateFullSelfDrivingFindingStatusRequest, UpdateFullSelfDrivingFindingStatusResponse, RunFullSelfDrivingWorkflowSuggestionRequest, RunFullSelfDrivingWorkflowSuggestionResponse, BuildFullSelfDrivingTriageContextRequest, BuildFullSelfDrivingTriageContextResponse, PrepareLocalFullSelfDrivingRunRequest, PrepareLocalFullSelfDrivingRunResponse, RunFullSelfDrivingCloudCommandRequest, RunFullSelfDrivingCloudCommandResponse, EnrollExternalFullSelfDrivingRunRequest, EnrollExternalFullSelfDrivingRunResponse, FullSelfDrivingPrScopedSuggestion, RecordFullSelfDrivingPrScopedSuggestionRequest, RecordFullSelfDrivingPrScopedSuggestionResponse, ListFullSelfDrivingPrScopedSuggestionsRequest, ListFullSelfDrivingPrScopedSuggestionsResponse, UpdateFullSelfDrivingPrScopedSuggestionStatusRequest, UpdateFullSelfDrivingPrScopedSuggestionStatusResponse, ApplyFullSelfDrivingPrScopedSuggestionRequest, ApplyFullSelfDrivingPrScopedSuggestionResponse, FullSelfDrivingAutoApplyConfig, RecordFullSelfDrivingAutoApplyConfigRequest, RecordFullSelfDrivingAutoApplyConfigResponse, DeleteFullSelfDrivingAutoApplyConfigRequest, DeleteFullSelfDrivingAutoApplyConfigResponse, ListFullSelfDrivingAutoApplyConfigsRequest, ListFullSelfDrivingAutoApplyConfigsResponse;
var init_full_self_driving_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/full_self_driving_pb.js"() {
    "use strict";
    init_esm();
    init_agent_skills_pb();
    (function(FullSelfDrivingMode2) {
      FullSelfDrivingMode2[FullSelfDrivingMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      FullSelfDrivingMode2[FullSelfDrivingMode2["SUGGEST"] = 1] = "SUGGEST";
      FullSelfDrivingMode2[FullSelfDrivingMode2["APPLY"] = 2] = "APPLY";
    })(FullSelfDrivingMode || (FullSelfDrivingMode = {}));
    proto3.util.setEnumType(FullSelfDrivingMode, "aiserver.v1.FullSelfDrivingMode", [
      { no: 0, name: "FULL_SELF_DRIVING_MODE_UNSPECIFIED" },
      { no: 1, name: "FULL_SELF_DRIVING_MODE_SUGGEST" },
      { no: 2, name: "FULL_SELF_DRIVING_MODE_APPLY" }
    ]);
    (function(FullSelfDrivingRunSuggestionState2) {
      FullSelfDrivingRunSuggestionState2[FullSelfDrivingRunSuggestionState2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      FullSelfDrivingRunSuggestionState2[FullSelfDrivingRunSuggestionState2["RUNNING"] = 1] = "RUNNING";
      FullSelfDrivingRunSuggestionState2[FullSelfDrivingRunSuggestionState2["NO_CHANGES"] = 2] = "NO_CHANGES";
      FullSelfDrivingRunSuggestionState2[FullSelfDrivingRunSuggestionState2["READY"] = 3] = "READY";
      FullSelfDrivingRunSuggestionState2[FullSelfDrivingRunSuggestionState2["NOT_SUGGEST_MODE"] = 4] = "NOT_SUGGEST_MODE";
    })(FullSelfDrivingRunSuggestionState || (FullSelfDrivingRunSuggestionState = {}));
    proto3.util.setEnumType(FullSelfDrivingRunSuggestionState, "aiserver.v1.FullSelfDrivingRunSuggestionState", [
      { no: 0, name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_UNSPECIFIED" },
      { no: 1, name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_RUNNING" },
      { no: 2, name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NO_CHANGES" },
      { no: 3, name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_READY" },
      { no: 4, name: "FULL_SELF_DRIVING_RUN_SUGGESTION_STATE_NOT_SUGGEST_MODE" }
    ]);
    (function(FullSelfDrivingCloudCommandAction2) {
      FullSelfDrivingCloudCommandAction2[FullSelfDrivingCloudCommandAction2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      FullSelfDrivingCloudCommandAction2[FullSelfDrivingCloudCommandAction2["SPAWNED"] = 1] = "SPAWNED";
      FullSelfDrivingCloudCommandAction2[FullSelfDrivingCloudCommandAction2["FOLLOWED_UP"] = 2] = "FOLLOWED_UP";
    })(FullSelfDrivingCloudCommandAction || (FullSelfDrivingCloudCommandAction = {}));
    proto3.util.setEnumType(FullSelfDrivingCloudCommandAction, "aiserver.v1.FullSelfDrivingCloudCommandAction", [
      { no: 0, name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_UNSPECIFIED" },
      { no: 1, name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_SPAWNED" },
      { no: 2, name: "FULL_SELF_DRIVING_CLOUD_COMMAND_ACTION_FOLLOWED_UP" }
    ]);
    SetFullSelfDrivingConfigRequest = class _SetFullSelfDrivingConfigRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.enabled = false;
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetFullSelfDrivingConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetFullSelfDrivingConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetFullSelfDrivingConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetFullSelfDrivingConfigRequest, a, b2);
      }
    };
    SetFullSelfDrivingConfigRequest.runtime = proto3;
    SetFullSelfDrivingConfigRequest.typeName = "aiserver.v1.SetFullSelfDrivingConfigRequest";
    SetFullSelfDrivingConfigRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) }
    ]);
    SetFullSelfDrivingConfigResponse = class _SetFullSelfDrivingConfigResponse extends Message {
      constructor(data) {
        super();
        this.enabled = false;
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        this.spawnedBcId = "";
        this.autoStarted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetFullSelfDrivingConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetFullSelfDrivingConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetFullSelfDrivingConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetFullSelfDrivingConfigResponse, a, b2);
      }
    };
    SetFullSelfDrivingConfigResponse.runtime = proto3;
    SetFullSelfDrivingConfigResponse.typeName = "aiserver.v1.SetFullSelfDrivingConfigResponse";
    SetFullSelfDrivingConfigResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      {
        no: 3,
        name: "spawned_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "auto_started",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetFullSelfDrivingConfigRequest = class _GetFullSelfDrivingConfigRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingConfigRequest, a, b2);
      }
    };
    GetFullSelfDrivingConfigRequest.runtime = proto3;
    GetFullSelfDrivingConfigRequest.typeName = "aiserver.v1.GetFullSelfDrivingConfigRequest";
    GetFullSelfDrivingConfigRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetFullSelfDrivingConfigResponse = class _GetFullSelfDrivingConfigResponse extends Message {
      constructor(data) {
        super();
        this.hasConfig = false;
        this.enabled = false;
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        this.autoStarted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingConfigResponse, a, b2);
      }
    };
    GetFullSelfDrivingConfigResponse.runtime = proto3;
    GetFullSelfDrivingConfigResponse.typeName = "aiserver.v1.GetFullSelfDrivingConfigResponse";
    GetFullSelfDrivingConfigResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "has_config",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      {
        no: 4,
        name: "auto_started",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListFullSelfDrivingRunsRequest = class _ListFullSelfDrivingRunsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingRunsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingRunsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingRunsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingRunsRequest, a, b2);
      }
    };
    ListFullSelfDrivingRunsRequest.runtime = proto3;
    ListFullSelfDrivingRunsRequest.typeName = "aiserver.v1.ListFullSelfDrivingRunsRequest";
    ListFullSelfDrivingRunsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "limit", kind: "scalar", T: 5, opt: true }
    ]);
    FullSelfDrivingRunLiveStatus = class _FullSelfDrivingRunLiveStatus extends Message {
      constructor(data) {
        super();
        this.state = "";
        this.status = "";
        this.loadingMessages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingRunLiveStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingRunLiveStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingRunLiveStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingRunLiveStatus, a, b2);
      }
    };
    FullSelfDrivingRunLiveStatus.runtime = proto3;
    FullSelfDrivingRunLiveStatus.typeName = "aiserver.v1.FullSelfDrivingRunLiveStatus";
    FullSelfDrivingRunLiveStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "state",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "loading_messages", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "updated_at", kind: "message", T: Timestamp }
    ]);
    FullSelfDrivingRun = class _FullSelfDrivingRun extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.status = "";
        this.branchName = "";
        this.autoBranch = false;
        this.filesChanged = 0;
        this.source = "";
        this.activeRunId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingRun().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingRun().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingRun().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingRun, a, b2);
      }
    };
    FullSelfDrivingRun.runtime = proto3;
    FullSelfDrivingRun.typeName = "aiserver.v1.FullSelfDrivingRun";
    FullSelfDrivingRun.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "created_at", kind: "message", T: Timestamp },
      { no: 4, name: "first_finished_at", kind: "message", T: Timestamp },
      {
        no: 5,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "auto_branch",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "files_changed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 8,
        name: "source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "active_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "latest_status_update", kind: "message", T: FullSelfDrivingRunLiveStatus, opt: true }
    ]);
    ListFullSelfDrivingRunsResponse = class _ListFullSelfDrivingRunsResponse extends Message {
      constructor(data) {
        super();
        this.runs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingRunsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingRunsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingRunsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingRunsResponse, a, b2);
      }
    };
    ListFullSelfDrivingRunsResponse.runtime = proto3;
    ListFullSelfDrivingRunsResponse.typeName = "aiserver.v1.ListFullSelfDrivingRunsResponse";
    ListFullSelfDrivingRunsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "runs", kind: "message", T: FullSelfDrivingRun, repeated: true }
    ]);
    ListFullSelfDrivingFindingsRequest = class _ListFullSelfDrivingFindingsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.includeSuperseded = false;
        this.kinds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingFindingsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingFindingsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingFindingsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingFindingsRequest, a, b2);
      }
    };
    ListFullSelfDrivingFindingsRequest.runtime = proto3;
    ListFullSelfDrivingFindingsRequest.typeName = "aiserver.v1.ListFullSelfDrivingFindingsRequest";
    ListFullSelfDrivingFindingsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true },
      {
        no: 4,
        name: "include_superseded",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "kinds", kind: "scalar", T: 9, repeated: true }
    ]);
    FullSelfDrivingFinding = class _FullSelfDrivingFinding extends Message {
      constructor(data) {
        super();
        this.eventId = "";
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        this.status = "";
        this.title = "";
        this.body = "";
        this.severity = "";
        this.supersededByStableKey = "";
        this.supersededReason = "";
        this.dismissedReason = "";
        this.kind = "";
        this.action = "";
        this.dedupeKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingFinding().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingFinding().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingFinding().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingFinding, a, b2);
      }
    };
    FullSelfDrivingFinding.runtime = proto3;
    FullSelfDrivingFinding.typeName = "aiserver.v1.FullSelfDrivingFinding";
    FullSelfDrivingFinding.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "last_updated_at", kind: "message", T: Timestamp },
      {
        no: 3,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "severity",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "payload", kind: "message", T: Struct },
      {
        no: 11,
        name: "superseded_by_stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 12,
        name: "superseded_reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 13,
        name: "dismissed_reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 14,
        name: "kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 15,
        name: "action",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 16,
        name: "dedupe_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListFullSelfDrivingFindingsResponse = class _ListFullSelfDrivingFindingsResponse extends Message {
      constructor(data) {
        super();
        this.findings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingFindingsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingFindingsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingFindingsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingFindingsResponse, a, b2);
      }
    };
    ListFullSelfDrivingFindingsResponse.runtime = proto3;
    ListFullSelfDrivingFindingsResponse.typeName = "aiserver.v1.ListFullSelfDrivingFindingsResponse";
    ListFullSelfDrivingFindingsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "findings", kind: "message", T: FullSelfDrivingFinding, repeated: true }
    ]);
    FullSelfDrivingOutputInput = class _FullSelfDrivingOutputInput extends Message {
      constructor(data) {
        super();
        this.stableKey = "";
        this.kind = "";
        this.status = "";
        this.title = "";
        this.body = "";
        this.severity = "";
        this.action = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingOutputInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingOutputInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingOutputInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingOutputInput, a, b2);
      }
    };
    FullSelfDrivingOutputInput.runtime = proto3;
    FullSelfDrivingOutputInput.typeName = "aiserver.v1.FullSelfDrivingOutputInput";
    FullSelfDrivingOutputInput.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "action",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "payload", kind: "message", T: Struct }
    ]);
    RecordFullSelfDrivingOutputsRequest = class _RecordFullSelfDrivingOutputsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.outputs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordFullSelfDrivingOutputsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordFullSelfDrivingOutputsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordFullSelfDrivingOutputsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordFullSelfDrivingOutputsRequest, a, b2);
      }
    };
    RecordFullSelfDrivingOutputsRequest.runtime = proto3;
    RecordFullSelfDrivingOutputsRequest.typeName = "aiserver.v1.RecordFullSelfDrivingOutputsRequest";
    RecordFullSelfDrivingOutputsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "outputs", kind: "message", T: FullSelfDrivingOutputInput, repeated: true }
    ]);
    RecordFullSelfDrivingOutputsResponse = class _RecordFullSelfDrivingOutputsResponse extends Message {
      constructor(data) {
        super();
        this.findings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordFullSelfDrivingOutputsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordFullSelfDrivingOutputsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordFullSelfDrivingOutputsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordFullSelfDrivingOutputsResponse, a, b2);
      }
    };
    RecordFullSelfDrivingOutputsResponse.runtime = proto3;
    RecordFullSelfDrivingOutputsResponse.typeName = "aiserver.v1.RecordFullSelfDrivingOutputsResponse";
    RecordFullSelfDrivingOutputsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "findings", kind: "message", T: FullSelfDrivingFinding, repeated: true }
    ]);
    UpdateFullSelfDrivingOutputRequest = class _UpdateFullSelfDrivingOutputRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingOutputRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingOutputRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingOutputRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingOutputRequest, a, b2);
      }
    };
    UpdateFullSelfDrivingOutputRequest.runtime = proto3;
    UpdateFullSelfDrivingOutputRequest.typeName = "aiserver.v1.UpdateFullSelfDrivingOutputRequest";
    UpdateFullSelfDrivingOutputRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "body", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "status", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "severity", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "clear_severity", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "action", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "clear_action", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "payload", kind: "message", T: Struct }
    ]);
    UpdateFullSelfDrivingOutputResponse = class _UpdateFullSelfDrivingOutputResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingOutputResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingOutputResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingOutputResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingOutputResponse, a, b2);
      }
    };
    UpdateFullSelfDrivingOutputResponse.runtime = proto3;
    UpdateFullSelfDrivingOutputResponse.typeName = "aiserver.v1.UpdateFullSelfDrivingOutputResponse";
    UpdateFullSelfDrivingOutputResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "finding", kind: "message", T: FullSelfDrivingFinding }
    ]);
    SupersedeFullSelfDrivingOutputRequest = class _SupersedeFullSelfDrivingOutputRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SupersedeFullSelfDrivingOutputRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SupersedeFullSelfDrivingOutputRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SupersedeFullSelfDrivingOutputRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SupersedeFullSelfDrivingOutputRequest, a, b2);
      }
    };
    SupersedeFullSelfDrivingOutputRequest.runtime = proto3;
    SupersedeFullSelfDrivingOutputRequest.typeName = "aiserver.v1.SupersedeFullSelfDrivingOutputRequest";
    SupersedeFullSelfDrivingOutputRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "replacement_stable_key", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "reason", kind: "scalar", T: 9, opt: true }
    ]);
    SupersedeFullSelfDrivingOutputResponse = class _SupersedeFullSelfDrivingOutputResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SupersedeFullSelfDrivingOutputResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SupersedeFullSelfDrivingOutputResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SupersedeFullSelfDrivingOutputResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SupersedeFullSelfDrivingOutputResponse, a, b2);
      }
    };
    SupersedeFullSelfDrivingOutputResponse.runtime = proto3;
    SupersedeFullSelfDrivingOutputResponse.typeName = "aiserver.v1.SupersedeFullSelfDrivingOutputResponse";
    SupersedeFullSelfDrivingOutputResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "finding", kind: "message", T: FullSelfDrivingFinding }
    ]);
    DismissFullSelfDrivingOutputRequest = class _DismissFullSelfDrivingOutputRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DismissFullSelfDrivingOutputRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DismissFullSelfDrivingOutputRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DismissFullSelfDrivingOutputRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DismissFullSelfDrivingOutputRequest, a, b2);
      }
    };
    DismissFullSelfDrivingOutputRequest.runtime = proto3;
    DismissFullSelfDrivingOutputRequest.typeName = "aiserver.v1.DismissFullSelfDrivingOutputRequest";
    DismissFullSelfDrivingOutputRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "reason", kind: "scalar", T: 9, opt: true }
    ]);
    DismissFullSelfDrivingOutputResponse = class _DismissFullSelfDrivingOutputResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DismissFullSelfDrivingOutputResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DismissFullSelfDrivingOutputResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DismissFullSelfDrivingOutputResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DismissFullSelfDrivingOutputResponse, a, b2);
      }
    };
    DismissFullSelfDrivingOutputResponse.runtime = proto3;
    DismissFullSelfDrivingOutputResponse.typeName = "aiserver.v1.DismissFullSelfDrivingOutputResponse";
    DismissFullSelfDrivingOutputResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "finding", kind: "message", T: FullSelfDrivingFinding }
    ]);
    UndoFullSelfDrivingOutputRequest = class _UndoFullSelfDrivingOutputRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndoFullSelfDrivingOutputRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndoFullSelfDrivingOutputRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndoFullSelfDrivingOutputRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndoFullSelfDrivingOutputRequest, a, b2);
      }
    };
    UndoFullSelfDrivingOutputRequest.runtime = proto3;
    UndoFullSelfDrivingOutputRequest.typeName = "aiserver.v1.UndoFullSelfDrivingOutputRequest";
    UndoFullSelfDrivingOutputRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UndoFullSelfDrivingOutputResponse = class _UndoFullSelfDrivingOutputResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndoFullSelfDrivingOutputResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndoFullSelfDrivingOutputResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndoFullSelfDrivingOutputResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndoFullSelfDrivingOutputResponse, a, b2);
      }
    };
    UndoFullSelfDrivingOutputResponse.runtime = proto3;
    UndoFullSelfDrivingOutputResponse.typeName = "aiserver.v1.UndoFullSelfDrivingOutputResponse";
    UndoFullSelfDrivingOutputResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "finding", kind: "message", T: FullSelfDrivingFinding }
    ]);
    GetFullSelfDrivingRunSuggestionRequest = class _GetFullSelfDrivingRunSuggestionRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingRunSuggestionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingRunSuggestionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingRunSuggestionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingRunSuggestionRequest, a, b2);
      }
    };
    GetFullSelfDrivingRunSuggestionRequest.runtime = proto3;
    GetFullSelfDrivingRunSuggestionRequest.typeName = "aiserver.v1.GetFullSelfDrivingRunSuggestionRequest";
    GetFullSelfDrivingRunSuggestionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetFullSelfDrivingRunSuggestionResponse = class _GetFullSelfDrivingRunSuggestionResponse extends Message {
      constructor(data) {
        super();
        this.state = FullSelfDrivingRunSuggestionState.UNSPECIFIED;
        this.sideBranchName = "";
        this.headCommitSha = "";
        this.baseCommitSha = "";
        this.createPrUrl = "";
        this.alreadyApplied = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetFullSelfDrivingRunSuggestionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetFullSelfDrivingRunSuggestionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetFullSelfDrivingRunSuggestionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFullSelfDrivingRunSuggestionResponse, a, b2);
      }
    };
    GetFullSelfDrivingRunSuggestionResponse.runtime = proto3;
    GetFullSelfDrivingRunSuggestionResponse.typeName = "aiserver.v1.GetFullSelfDrivingRunSuggestionResponse";
    GetFullSelfDrivingRunSuggestionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "state", kind: "enum", T: proto3.getEnumType(FullSelfDrivingRunSuggestionState) },
      {
        no: 2,
        name: "side_branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "base_commit_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "create_pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "already_applied",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ApplyFullSelfDrivingSuggestionRequest = class _ApplyFullSelfDrivingSuggestionRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.headCommitSha = "";
        this.stableKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyFullSelfDrivingSuggestionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyFullSelfDrivingSuggestionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyFullSelfDrivingSuggestionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyFullSelfDrivingSuggestionRequest, a, b2);
      }
    };
    ApplyFullSelfDrivingSuggestionRequest.runtime = proto3;
    ApplyFullSelfDrivingSuggestionRequest.typeName = "aiserver.v1.ApplyFullSelfDrivingSuggestionRequest";
    ApplyFullSelfDrivingSuggestionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ApplyFullSelfDrivingSuggestionResponse = class _ApplyFullSelfDrivingSuggestionResponse extends Message {
      constructor(data) {
        super();
        this.newPrHeadSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyFullSelfDrivingSuggestionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyFullSelfDrivingSuggestionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyFullSelfDrivingSuggestionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyFullSelfDrivingSuggestionResponse, a, b2);
      }
    };
    ApplyFullSelfDrivingSuggestionResponse.runtime = proto3;
    ApplyFullSelfDrivingSuggestionResponse.typeName = "aiserver.v1.ApplyFullSelfDrivingSuggestionResponse";
    ApplyFullSelfDrivingSuggestionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "new_pr_head_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdateFullSelfDrivingFindingStatusRequest = class _UpdateFullSelfDrivingFindingStatusRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingFindingStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingFindingStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingFindingStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingFindingStatusRequest, a, b2);
      }
    };
    UpdateFullSelfDrivingFindingStatusRequest.runtime = proto3;
    UpdateFullSelfDrivingFindingStatusRequest.typeName = "aiserver.v1.UpdateFullSelfDrivingFindingStatusRequest";
    UpdateFullSelfDrivingFindingStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdateFullSelfDrivingFindingStatusResponse = class _UpdateFullSelfDrivingFindingStatusResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingFindingStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingFindingStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingFindingStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingFindingStatusResponse, a, b2);
      }
    };
    UpdateFullSelfDrivingFindingStatusResponse.runtime = proto3;
    UpdateFullSelfDrivingFindingStatusResponse.typeName = "aiserver.v1.UpdateFullSelfDrivingFindingStatusResponse";
    UpdateFullSelfDrivingFindingStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "finding", kind: "message", T: FullSelfDrivingFinding }
    ]);
    RunFullSelfDrivingWorkflowSuggestionRequest = class _RunFullSelfDrivingWorkflowSuggestionRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.stableKey = "";
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunFullSelfDrivingWorkflowSuggestionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunFullSelfDrivingWorkflowSuggestionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunFullSelfDrivingWorkflowSuggestionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunFullSelfDrivingWorkflowSuggestionRequest, a, b2);
      }
    };
    RunFullSelfDrivingWorkflowSuggestionRequest.runtime = proto3;
    RunFullSelfDrivingWorkflowSuggestionRequest.typeName = "aiserver.v1.RunFullSelfDrivingWorkflowSuggestionRequest";
    RunFullSelfDrivingWorkflowSuggestionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunFullSelfDrivingWorkflowSuggestionResponse = class _RunFullSelfDrivingWorkflowSuggestionResponse extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.spawnedNewRun = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunFullSelfDrivingWorkflowSuggestionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunFullSelfDrivingWorkflowSuggestionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunFullSelfDrivingWorkflowSuggestionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunFullSelfDrivingWorkflowSuggestionResponse, a, b2);
      }
    };
    RunFullSelfDrivingWorkflowSuggestionResponse.runtime = proto3;
    RunFullSelfDrivingWorkflowSuggestionResponse.typeName = "aiserver.v1.RunFullSelfDrivingWorkflowSuggestionResponse";
    RunFullSelfDrivingWorkflowSuggestionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "spawned_new_run",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BuildFullSelfDrivingTriageContextRequest = class _BuildFullSelfDrivingTriageContextRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.triggerDescription = "";
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        this.fetchCiLogExcerpts = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BuildFullSelfDrivingTriageContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BuildFullSelfDrivingTriageContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BuildFullSelfDrivingTriageContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuildFullSelfDrivingTriageContextRequest, a, b2);
      }
    };
    BuildFullSelfDrivingTriageContextRequest.runtime = proto3;
    BuildFullSelfDrivingTriageContextRequest.typeName = "aiserver.v1.BuildFullSelfDrivingTriageContextRequest";
    BuildFullSelfDrivingTriageContextRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "trigger_description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "event_name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      { no: 5, name: "bc_id", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "fetch_ci_log_excerpts",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BuildFullSelfDrivingTriageContextResponse = class _BuildFullSelfDrivingTriageContextResponse extends Message {
      constructor(data) {
        super();
        this.triageJson = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BuildFullSelfDrivingTriageContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BuildFullSelfDrivingTriageContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BuildFullSelfDrivingTriageContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuildFullSelfDrivingTriageContextResponse, a, b2);
      }
    };
    BuildFullSelfDrivingTriageContextResponse.runtime = proto3;
    BuildFullSelfDrivingTriageContextResponse.typeName = "aiserver.v1.BuildFullSelfDrivingTriageContextResponse";
    BuildFullSelfDrivingTriageContextResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "triage_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrepareLocalFullSelfDrivingRunRequest = class _PrepareLocalFullSelfDrivingRunRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareLocalFullSelfDrivingRunRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareLocalFullSelfDrivingRunRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareLocalFullSelfDrivingRunRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareLocalFullSelfDrivingRunRequest, a, b2);
      }
    };
    PrepareLocalFullSelfDrivingRunRequest.runtime = proto3;
    PrepareLocalFullSelfDrivingRunRequest.typeName = "aiserver.v1.PrepareLocalFullSelfDrivingRunRequest";
    PrepareLocalFullSelfDrivingRunRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      { no: 3, name: "trigger_description", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "model_id", kind: "scalar", T: 9, opt: true }
    ]);
    PrepareLocalFullSelfDrivingRunResponse = class _PrepareLocalFullSelfDrivingRunResponse extends Message {
      constructor(data) {
        super();
        this.localRunId = "";
        this.prompt = "";
        this.triageContextJson = "";
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        this.modelId = "";
        this.skillIds = [];
        this.skills = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrepareLocalFullSelfDrivingRunResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrepareLocalFullSelfDrivingRunResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrepareLocalFullSelfDrivingRunResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrepareLocalFullSelfDrivingRunResponse, a, b2);
      }
    };
    PrepareLocalFullSelfDrivingRunResponse.runtime = proto3;
    PrepareLocalFullSelfDrivingRunResponse.typeName = "aiserver.v1.PrepareLocalFullSelfDrivingRunResponse";
    PrepareLocalFullSelfDrivingRunResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "local_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "triage_context_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      {
        no: 5,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "skill_ids", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "skills", kind: "message", T: AgentSkill, repeated: true }
    ]);
    RunFullSelfDrivingCloudCommandRequest = class _RunFullSelfDrivingCloudCommandRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunFullSelfDrivingCloudCommandRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunFullSelfDrivingCloudCommandRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunFullSelfDrivingCloudCommandRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunFullSelfDrivingCloudCommandRequest, a, b2);
      }
    };
    RunFullSelfDrivingCloudCommandRequest.runtime = proto3;
    RunFullSelfDrivingCloudCommandRequest.typeName = "aiserver.v1.RunFullSelfDrivingCloudCommandRequest";
    RunFullSelfDrivingCloudCommandRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      { no: 3, name: "user_instructions", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "trigger_description", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "model_id", kind: "scalar", T: 9, opt: true }
    ]);
    RunFullSelfDrivingCloudCommandResponse = class _RunFullSelfDrivingCloudCommandResponse extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.action = FullSelfDrivingCloudCommandAction.UNSPECIFIED;
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunFullSelfDrivingCloudCommandResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunFullSelfDrivingCloudCommandResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunFullSelfDrivingCloudCommandResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunFullSelfDrivingCloudCommandResponse, a, b2);
      }
    };
    RunFullSelfDrivingCloudCommandResponse.runtime = proto3;
    RunFullSelfDrivingCloudCommandResponse.typeName = "aiserver.v1.RunFullSelfDrivingCloudCommandResponse";
    RunFullSelfDrivingCloudCommandResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "action", kind: "enum", T: proto3.getEnumType(FullSelfDrivingCloudCommandAction) },
      { no: 3, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) }
    ]);
    EnrollExternalFullSelfDrivingRunRequest = class _EnrollExternalFullSelfDrivingRunRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.bcId = "";
        this.mode = FullSelfDrivingMode.UNSPECIFIED;
        this.enableConfig = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnrollExternalFullSelfDrivingRunRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnrollExternalFullSelfDrivingRunRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnrollExternalFullSelfDrivingRunRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnrollExternalFullSelfDrivingRunRequest, a, b2);
      }
    };
    EnrollExternalFullSelfDrivingRunRequest.runtime = proto3;
    EnrollExternalFullSelfDrivingRunRequest.typeName = "aiserver.v1.EnrollExternalFullSelfDrivingRunRequest";
    EnrollExternalFullSelfDrivingRunRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "mode", kind: "enum", T: proto3.getEnumType(FullSelfDrivingMode) },
      {
        no: 4,
        name: "enable_config",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    EnrollExternalFullSelfDrivingRunResponse = class _EnrollExternalFullSelfDrivingRunResponse extends Message {
      constructor(data) {
        super();
        this.enrolled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EnrollExternalFullSelfDrivingRunResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EnrollExternalFullSelfDrivingRunResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EnrollExternalFullSelfDrivingRunResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnrollExternalFullSelfDrivingRunResponse, a, b2);
      }
    };
    EnrollExternalFullSelfDrivingRunResponse.runtime = proto3;
    EnrollExternalFullSelfDrivingRunResponse.typeName = "aiserver.v1.EnrollExternalFullSelfDrivingRunResponse";
    EnrollExternalFullSelfDrivingRunResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enrolled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    FullSelfDrivingPrScopedSuggestion = class _FullSelfDrivingPrScopedSuggestion extends Message {
      constructor(data) {
        super();
        this.producer = "";
        this.producerRunId = "";
        this.createdByUserId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingPrScopedSuggestion().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingPrScopedSuggestion().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingPrScopedSuggestion().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingPrScopedSuggestion, a, b2);
      }
    };
    FullSelfDrivingPrScopedSuggestion.runtime = proto3;
    FullSelfDrivingPrScopedSuggestion.typeName = "aiserver.v1.FullSelfDrivingPrScopedSuggestion";
    FullSelfDrivingPrScopedSuggestion.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "finding", kind: "message", T: FullSelfDrivingFinding },
      {
        no: 2,
        name: "producer",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "producer_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "created_by_user_id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "created_by_team_id", kind: "scalar", T: 3, opt: true }
    ]);
    RecordFullSelfDrivingPrScopedSuggestionRequest = class _RecordFullSelfDrivingPrScopedSuggestionRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.producer = "";
        this.producerRunId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordFullSelfDrivingPrScopedSuggestionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordFullSelfDrivingPrScopedSuggestionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordFullSelfDrivingPrScopedSuggestionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordFullSelfDrivingPrScopedSuggestionRequest, a, b2);
      }
    };
    RecordFullSelfDrivingPrScopedSuggestionRequest.runtime = proto3;
    RecordFullSelfDrivingPrScopedSuggestionRequest.typeName = "aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionRequest";
    RecordFullSelfDrivingPrScopedSuggestionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "producer",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "producer_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "output", kind: "message", T: FullSelfDrivingOutputInput }
    ]);
    RecordFullSelfDrivingPrScopedSuggestionResponse = class _RecordFullSelfDrivingPrScopedSuggestionResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordFullSelfDrivingPrScopedSuggestionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordFullSelfDrivingPrScopedSuggestionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordFullSelfDrivingPrScopedSuggestionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordFullSelfDrivingPrScopedSuggestionResponse, a, b2);
      }
    };
    RecordFullSelfDrivingPrScopedSuggestionResponse.runtime = proto3;
    RecordFullSelfDrivingPrScopedSuggestionResponse.typeName = "aiserver.v1.RecordFullSelfDrivingPrScopedSuggestionResponse";
    RecordFullSelfDrivingPrScopedSuggestionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestion", kind: "message", T: FullSelfDrivingPrScopedSuggestion }
    ]);
    ListFullSelfDrivingPrScopedSuggestionsRequest = class _ListFullSelfDrivingPrScopedSuggestionsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.includeSuperseded = false;
        this.kinds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingPrScopedSuggestionsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingPrScopedSuggestionsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingPrScopedSuggestionsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingPrScopedSuggestionsRequest, a, b2);
      }
    };
    ListFullSelfDrivingPrScopedSuggestionsRequest.runtime = proto3;
    ListFullSelfDrivingPrScopedSuggestionsRequest.typeName = "aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsRequest";
    ListFullSelfDrivingPrScopedSuggestionsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "limit", kind: "scalar", T: 5, opt: true },
      {
        no: 3,
        name: "include_superseded",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "kinds", kind: "scalar", T: 9, repeated: true }
    ]);
    ListFullSelfDrivingPrScopedSuggestionsResponse = class _ListFullSelfDrivingPrScopedSuggestionsResponse extends Message {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingPrScopedSuggestionsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingPrScopedSuggestionsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingPrScopedSuggestionsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingPrScopedSuggestionsResponse, a, b2);
      }
    };
    ListFullSelfDrivingPrScopedSuggestionsResponse.runtime = proto3;
    ListFullSelfDrivingPrScopedSuggestionsResponse.typeName = "aiserver.v1.ListFullSelfDrivingPrScopedSuggestionsResponse";
    ListFullSelfDrivingPrScopedSuggestionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestions", kind: "message", T: FullSelfDrivingPrScopedSuggestion, repeated: true }
    ]);
    UpdateFullSelfDrivingPrScopedSuggestionStatusRequest = class _UpdateFullSelfDrivingPrScopedSuggestionStatusRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.stableKey = "";
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingPrScopedSuggestionStatusRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingPrScopedSuggestionStatusRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingPrScopedSuggestionStatusRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingPrScopedSuggestionStatusRequest, a, b2);
      }
    };
    UpdateFullSelfDrivingPrScopedSuggestionStatusRequest.runtime = proto3;
    UpdateFullSelfDrivingPrScopedSuggestionStatusRequest.typeName = "aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusRequest";
    UpdateFullSelfDrivingPrScopedSuggestionStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "reason", kind: "scalar", T: 9, opt: true }
    ]);
    UpdateFullSelfDrivingPrScopedSuggestionStatusResponse = class _UpdateFullSelfDrivingPrScopedSuggestionStatusResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateFullSelfDrivingPrScopedSuggestionStatusResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateFullSelfDrivingPrScopedSuggestionStatusResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateFullSelfDrivingPrScopedSuggestionStatusResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateFullSelfDrivingPrScopedSuggestionStatusResponse, a, b2);
      }
    };
    UpdateFullSelfDrivingPrScopedSuggestionStatusResponse.runtime = proto3;
    UpdateFullSelfDrivingPrScopedSuggestionStatusResponse.typeName = "aiserver.v1.UpdateFullSelfDrivingPrScopedSuggestionStatusResponse";
    UpdateFullSelfDrivingPrScopedSuggestionStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestion", kind: "message", T: FullSelfDrivingPrScopedSuggestion }
    ]);
    ApplyFullSelfDrivingPrScopedSuggestionRequest = class _ApplyFullSelfDrivingPrScopedSuggestionRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.stableKey = "";
        this.headCommitSha = "";
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyFullSelfDrivingPrScopedSuggestionRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyFullSelfDrivingPrScopedSuggestionRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyFullSelfDrivingPrScopedSuggestionRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyFullSelfDrivingPrScopedSuggestionRequest, a, b2);
      }
    };
    ApplyFullSelfDrivingPrScopedSuggestionRequest.runtime = proto3;
    ApplyFullSelfDrivingPrScopedSuggestionRequest.typeName = "aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionRequest";
    ApplyFullSelfDrivingPrScopedSuggestionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "stable_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "head_commit_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ApplyFullSelfDrivingPrScopedSuggestionResponse = class _ApplyFullSelfDrivingPrScopedSuggestionResponse extends Message {
      constructor(data) {
        super();
        this.newPrHeadSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyFullSelfDrivingPrScopedSuggestionResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyFullSelfDrivingPrScopedSuggestionResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyFullSelfDrivingPrScopedSuggestionResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyFullSelfDrivingPrScopedSuggestionResponse, a, b2);
      }
    };
    ApplyFullSelfDrivingPrScopedSuggestionResponse.runtime = proto3;
    ApplyFullSelfDrivingPrScopedSuggestionResponse.typeName = "aiserver.v1.ApplyFullSelfDrivingPrScopedSuggestionResponse";
    ApplyFullSelfDrivingPrScopedSuggestionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "new_pr_head_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "suggestion", kind: "message", T: FullSelfDrivingPrScopedSuggestion }
    ]);
    FullSelfDrivingAutoApplyConfig = class _FullSelfDrivingAutoApplyConfig extends Message {
      constructor(data) {
        super();
        this.matchKind = "";
        this.matchKey = "";
        this.scope = "";
        this.repoOwner = "";
        this.repoName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FullSelfDrivingAutoApplyConfig().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FullSelfDrivingAutoApplyConfig().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FullSelfDrivingAutoApplyConfig().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullSelfDrivingAutoApplyConfig, a, b2);
      }
    };
    FullSelfDrivingAutoApplyConfig.runtime = proto3;
    FullSelfDrivingAutoApplyConfig.typeName = "aiserver.v1.FullSelfDrivingAutoApplyConfig";
    FullSelfDrivingAutoApplyConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "match_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "match_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "scope",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "repo_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "repo_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "created_at", kind: "message", T: Timestamp }
    ]);
    RecordFullSelfDrivingAutoApplyConfigRequest = class _RecordFullSelfDrivingAutoApplyConfigRequest extends Message {
      constructor(data) {
        super();
        this.matchKind = "";
        this.matchKey = "";
        this.scope = "";
        this.repoOwner = "";
        this.repoName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordFullSelfDrivingAutoApplyConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordFullSelfDrivingAutoApplyConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordFullSelfDrivingAutoApplyConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordFullSelfDrivingAutoApplyConfigRequest, a, b2);
      }
    };
    RecordFullSelfDrivingAutoApplyConfigRequest.runtime = proto3;
    RecordFullSelfDrivingAutoApplyConfigRequest.typeName = "aiserver.v1.RecordFullSelfDrivingAutoApplyConfigRequest";
    RecordFullSelfDrivingAutoApplyConfigRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "match_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "match_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "scope",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "repo_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "repo_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordFullSelfDrivingAutoApplyConfigResponse = class _RecordFullSelfDrivingAutoApplyConfigResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordFullSelfDrivingAutoApplyConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordFullSelfDrivingAutoApplyConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordFullSelfDrivingAutoApplyConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordFullSelfDrivingAutoApplyConfigResponse, a, b2);
      }
    };
    RecordFullSelfDrivingAutoApplyConfigResponse.runtime = proto3;
    RecordFullSelfDrivingAutoApplyConfigResponse.typeName = "aiserver.v1.RecordFullSelfDrivingAutoApplyConfigResponse";
    RecordFullSelfDrivingAutoApplyConfigResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "config", kind: "message", T: FullSelfDrivingAutoApplyConfig }
    ]);
    DeleteFullSelfDrivingAutoApplyConfigRequest = class _DeleteFullSelfDrivingAutoApplyConfigRequest extends Message {
      constructor(data) {
        super();
        this.matchKind = "";
        this.matchKey = "";
        this.scope = "";
        this.repoOwner = "";
        this.repoName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFullSelfDrivingAutoApplyConfigRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFullSelfDrivingAutoApplyConfigRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFullSelfDrivingAutoApplyConfigRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFullSelfDrivingAutoApplyConfigRequest, a, b2);
      }
    };
    DeleteFullSelfDrivingAutoApplyConfigRequest.runtime = proto3;
    DeleteFullSelfDrivingAutoApplyConfigRequest.typeName = "aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigRequest";
    DeleteFullSelfDrivingAutoApplyConfigRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "match_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "match_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "scope",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "repo_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "repo_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeleteFullSelfDrivingAutoApplyConfigResponse = class _DeleteFullSelfDrivingAutoApplyConfigResponse extends Message {
      constructor(data) {
        super();
        this.deleted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFullSelfDrivingAutoApplyConfigResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFullSelfDrivingAutoApplyConfigResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFullSelfDrivingAutoApplyConfigResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFullSelfDrivingAutoApplyConfigResponse, a, b2);
      }
    };
    DeleteFullSelfDrivingAutoApplyConfigResponse.runtime = proto3;
    DeleteFullSelfDrivingAutoApplyConfigResponse.typeName = "aiserver.v1.DeleteFullSelfDrivingAutoApplyConfigResponse";
    DeleteFullSelfDrivingAutoApplyConfigResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "deleted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListFullSelfDrivingAutoApplyConfigsRequest = class _ListFullSelfDrivingAutoApplyConfigsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingAutoApplyConfigsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingAutoApplyConfigsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingAutoApplyConfigsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingAutoApplyConfigsRequest, a, b2);
      }
    };
    ListFullSelfDrivingAutoApplyConfigsRequest.runtime = proto3;
    ListFullSelfDrivingAutoApplyConfigsRequest.typeName = "aiserver.v1.ListFullSelfDrivingAutoApplyConfigsRequest";
    ListFullSelfDrivingAutoApplyConfigsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repo_owner", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "repo_name", kind: "scalar", T: 9, opt: true }
    ]);
    ListFullSelfDrivingAutoApplyConfigsResponse = class _ListFullSelfDrivingAutoApplyConfigsResponse extends Message {
      constructor(data) {
        super();
        this.configs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListFullSelfDrivingAutoApplyConfigsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListFullSelfDrivingAutoApplyConfigsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListFullSelfDrivingAutoApplyConfigsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListFullSelfDrivingAutoApplyConfigsResponse, a, b2);
      }
    };
    ListFullSelfDrivingAutoApplyConfigsResponse.runtime = proto3;
    ListFullSelfDrivingAutoApplyConfigsResponse.typeName = "aiserver.v1.ListFullSelfDrivingAutoApplyConfigsResponse";
    ListFullSelfDrivingAutoApplyConfigsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "configs", kind: "message", T: FullSelfDrivingAutoApplyConfig, repeated: true }
    ]);
  }
});

