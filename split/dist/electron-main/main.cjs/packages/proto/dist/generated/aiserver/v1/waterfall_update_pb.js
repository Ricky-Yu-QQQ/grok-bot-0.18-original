// ../packages/proto/dist/generated/aiserver/v1/waterfall_update_pb.js
var WaterfallLogLevel, WaterfallSpanStatusType, WaterfallSpanEndStatus, WaterfallPhaseType, WaterfallUpdate, SetupWaterfallSentinel, SpanStart, SpanUpdate, SpanEnd, SpanLog, SpanStatusUpdate, CallToAction, OpenUrlCallToAction, GitReposSetupSpanDetails, GitRepoSetupSpanDetails, GenericLogSpanUpdate;
var init_waterfall_update_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/waterfall_update_pb.js"() {
    "use strict";
    init_esm();
    (function(WaterfallLogLevel2) {
      WaterfallLogLevel2[WaterfallLogLevel2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WaterfallLogLevel2[WaterfallLogLevel2["DEBUG"] = 1] = "DEBUG";
      WaterfallLogLevel2[WaterfallLogLevel2["INFO"] = 2] = "INFO";
      WaterfallLogLevel2[WaterfallLogLevel2["WARN"] = 3] = "WARN";
      WaterfallLogLevel2[WaterfallLogLevel2["ERROR"] = 4] = "ERROR";
    })(WaterfallLogLevel || (WaterfallLogLevel = {}));
    proto3.util.setEnumType(WaterfallLogLevel, "aiserver.v1.WaterfallLogLevel", [
      { no: 0, name: "WATERFALL_LOG_LEVEL_UNSPECIFIED" },
      { no: 1, name: "WATERFALL_LOG_LEVEL_DEBUG" },
      { no: 2, name: "WATERFALL_LOG_LEVEL_INFO" },
      { no: 3, name: "WATERFALL_LOG_LEVEL_WARN" },
      { no: 4, name: "WATERFALL_LOG_LEVEL_ERROR" }
    ]);
    (function(WaterfallSpanStatusType2) {
      WaterfallSpanStatusType2[WaterfallSpanStatusType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WaterfallSpanStatusType2[WaterfallSpanStatusType2["MESSAGE"] = 1] = "MESSAGE";
      WaterfallSpanStatusType2[WaterfallSpanStatusType2["WARN"] = 2] = "WARN";
      WaterfallSpanStatusType2[WaterfallSpanStatusType2["ERROR"] = 3] = "ERROR";
    })(WaterfallSpanStatusType || (WaterfallSpanStatusType = {}));
    proto3.util.setEnumType(WaterfallSpanStatusType, "aiserver.v1.WaterfallSpanStatusType", [
      { no: 0, name: "WATERFALL_SPAN_STATUS_TYPE_UNSPECIFIED" },
      { no: 1, name: "WATERFALL_SPAN_STATUS_TYPE_MESSAGE" },
      { no: 2, name: "WATERFALL_SPAN_STATUS_TYPE_WARN" },
      { no: 3, name: "WATERFALL_SPAN_STATUS_TYPE_ERROR" }
    ]);
    (function(WaterfallSpanEndStatus2) {
      WaterfallSpanEndStatus2[WaterfallSpanEndStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WaterfallSpanEndStatus2[WaterfallSpanEndStatus2["SUCCESS"] = 1] = "SUCCESS";
      WaterfallSpanEndStatus2[WaterfallSpanEndStatus2["FAILURE"] = 2] = "FAILURE";
      WaterfallSpanEndStatus2[WaterfallSpanEndStatus2["SKIPPED"] = 3] = "SKIPPED";
    })(WaterfallSpanEndStatus || (WaterfallSpanEndStatus = {}));
    proto3.util.setEnumType(WaterfallSpanEndStatus, "aiserver.v1.WaterfallSpanEndStatus", [
      { no: 0, name: "WATERFALL_SPAN_END_STATUS_UNSPECIFIED" },
      { no: 1, name: "WATERFALL_SPAN_END_STATUS_SUCCESS" },
      { no: 2, name: "WATERFALL_SPAN_END_STATUS_FAILURE" },
      { no: 3, name: "WATERFALL_SPAN_END_STATUS_SKIPPED" }
    ]);
    (function(WaterfallPhaseType2) {
      WaterfallPhaseType2[WaterfallPhaseType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WaterfallPhaseType2[WaterfallPhaseType2["ENVIRONMENT"] = 1] = "ENVIRONMENT";
      WaterfallPhaseType2[WaterfallPhaseType2["CREATE_CLOUD_WORKSPACE"] = 2] = "CREATE_CLOUD_WORKSPACE";
      WaterfallPhaseType2[WaterfallPhaseType2["PROVISION_SANDBOX"] = 3] = "PROVISION_SANDBOX";
      WaterfallPhaseType2[WaterfallPhaseType2["RESTORE_WORKSPACE_FILES"] = 4] = "RESTORE_WORKSPACE_FILES";
      WaterfallPhaseType2[WaterfallPhaseType2["DOCKER_BUILD"] = 5] = "DOCKER_BUILD";
      WaterfallPhaseType2[WaterfallPhaseType2["SETUP_REPOSITORY"] = 6] = "SETUP_REPOSITORY";
      WaterfallPhaseType2[WaterfallPhaseType2["INSTALL_DEPENDENCIES"] = 7] = "INSTALL_DEPENDENCIES";
      WaterfallPhaseType2[WaterfallPhaseType2["RUN_WORKSPACE_SETUP"] = 8] = "RUN_WORKSPACE_SETUP";
      WaterfallPhaseType2[WaterfallPhaseType2["START_AGENT_SERVICES"] = 9] = "START_AGENT_SERVICES";
      WaterfallPhaseType2[WaterfallPhaseType2["INSTALL_EXTENSIONS"] = 10] = "INSTALL_EXTENSIONS";
      WaterfallPhaseType2[WaterfallPhaseType2["COMPLETE"] = 11] = "COMPLETE";
      WaterfallPhaseType2[WaterfallPhaseType2["ACQUIRE_POD"] = 12] = "ACQUIRE_POD";
      WaterfallPhaseType2[WaterfallPhaseType2["HYDRATE"] = 13] = "HYDRATE";
    })(WaterfallPhaseType || (WaterfallPhaseType = {}));
    proto3.util.setEnumType(WaterfallPhaseType, "aiserver.v1.WaterfallPhaseType", [
      { no: 0, name: "WATERFALL_PHASE_TYPE_UNSPECIFIED" },
      { no: 1, name: "WATERFALL_PHASE_TYPE_ENVIRONMENT" },
      { no: 2, name: "WATERFALL_PHASE_TYPE_CREATE_CLOUD_WORKSPACE" },
      { no: 3, name: "WATERFALL_PHASE_TYPE_PROVISION_SANDBOX" },
      { no: 4, name: "WATERFALL_PHASE_TYPE_RESTORE_WORKSPACE_FILES" },
      { no: 5, name: "WATERFALL_PHASE_TYPE_DOCKER_BUILD" },
      { no: 6, name: "WATERFALL_PHASE_TYPE_SETUP_REPOSITORY" },
      { no: 7, name: "WATERFALL_PHASE_TYPE_INSTALL_DEPENDENCIES" },
      { no: 8, name: "WATERFALL_PHASE_TYPE_RUN_WORKSPACE_SETUP" },
      { no: 9, name: "WATERFALL_PHASE_TYPE_START_AGENT_SERVICES" },
      { no: 10, name: "WATERFALL_PHASE_TYPE_INSTALL_EXTENSIONS" },
      { no: 11, name: "WATERFALL_PHASE_TYPE_COMPLETE" },
      { no: 12, name: "WATERFALL_PHASE_TYPE_ACQUIRE_POD" },
      { no: 13, name: "WATERFALL_PHASE_TYPE_HYDRATE" }
    ]);
    WaterfallUpdate = class _WaterfallUpdate extends Message {
      constructor(data) {
        super();
        this.update = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WaterfallUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WaterfallUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WaterfallUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WaterfallUpdate, a, b2);
      }
    };
    WaterfallUpdate.runtime = proto3;
    WaterfallUpdate.typeName = "aiserver.v1.WaterfallUpdate";
    WaterfallUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "timestamp", kind: "message", T: Timestamp },
      { no: 2, name: "span_start", kind: "message", T: SpanStart, oneof: "update" },
      { no: 3, name: "span_end", kind: "message", T: SpanEnd, oneof: "update" },
      { no: 4, name: "span_log", kind: "message", T: SpanLog, oneof: "update" },
      { no: 5, name: "span_status_update", kind: "message", T: SpanStatusUpdate, oneof: "update" },
      { no: 6, name: "span_update", kind: "message", T: SpanUpdate, oneof: "update" },
      { no: 8, name: "sentinel", kind: "message", T: SetupWaterfallSentinel, oneof: "update" }
    ]);
    SetupWaterfallSentinel = class _SetupWaterfallSentinel extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetupWaterfallSentinel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetupWaterfallSentinel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetupWaterfallSentinel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupWaterfallSentinel, a, b2);
      }
    };
    SetupWaterfallSentinel.runtime = proto3;
    SetupWaterfallSentinel.typeName = "aiserver.v1.SetupWaterfallSentinel";
    SetupWaterfallSentinel.fields = proto3.util.newFieldList(() => []);
    SpanStart = class _SpanStart extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.phaseType = WaterfallPhaseType.UNSPECIFIED;
        this.spanDetails = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanStart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanStart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanStart().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanStart, a, b2);
      }
    };
    SpanStart.runtime = proto3;
    SpanStart.typeName = "aiserver.v1.SpanStart";
    SpanStart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "parent_span_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "phase_type", kind: "enum", T: proto3.getEnumType(WaterfallPhaseType) },
      { no: 6, name: "fallback_phase_label", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "git_repos_setup", kind: "message", T: GitReposSetupSpanDetails, oneof: "span_details" },
      { no: 4, name: "git_repo_setup", kind: "message", T: GitRepoSetupSpanDetails, oneof: "span_details" }
    ]);
    SpanUpdate = class _SpanUpdate extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.spanUpdate = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanUpdate, a, b2);
      }
    };
    SpanUpdate.runtime = proto3;
    SpanUpdate.typeName = "aiserver.v1.SpanUpdate";
    SpanUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "generic_log", kind: "message", T: GenericLogSpanUpdate, oneof: "span_update" }
    ]);
    SpanEnd = class _SpanEnd extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.endStatus = WaterfallSpanEndStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanEnd().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanEnd().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanEnd().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanEnd, a, b2);
      }
    };
    SpanEnd.runtime = proto3;
    SpanEnd.typeName = "aiserver.v1.SpanEnd";
    SpanEnd.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "end_status", kind: "enum", T: proto3.getEnumType(WaterfallSpanEndStatus) }
    ]);
    SpanLog = class _SpanLog extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.message = "";
        this.level = WaterfallLogLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanLog().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanLog().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanLog().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanLog, a, b2);
      }
    };
    SpanLog.runtime = proto3;
    SpanLog.typeName = "aiserver.v1.SpanLog";
    SpanLog.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "timestamp", kind: "message", T: Timestamp },
      {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "level", kind: "enum", T: proto3.getEnumType(WaterfallLogLevel) }
    ]);
    SpanStatusUpdate = class _SpanStatusUpdate extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.statusType = WaterfallSpanStatusType.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanStatusUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanStatusUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanStatusUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanStatusUpdate, a, b2);
      }
    };
    SpanStatusUpdate.runtime = proto3;
    SpanStatusUpdate.typeName = "aiserver.v1.SpanStatusUpdate";
    SpanStatusUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "timestamp", kind: "message", T: Timestamp },
      { no: 3, name: "status_type", kind: "enum", T: proto3.getEnumType(WaterfallSpanStatusType) },
      {
        no: 4,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "call_to_action", kind: "message", T: CallToAction, opt: true }
    ]);
    CallToAction = class _CallToAction extends Message {
      constructor(data) {
        super();
        this.callToAction = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CallToAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CallToAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CallToAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallToAction, a, b2);
      }
    };
    CallToAction.runtime = proto3;
    CallToAction.typeName = "aiserver.v1.CallToAction";
    CallToAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "open_url", kind: "message", T: OpenUrlCallToAction, oneof: "call_to_action" }
    ]);
    OpenUrlCallToAction = class _OpenUrlCallToAction extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.buttonText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OpenUrlCallToAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OpenUrlCallToAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OpenUrlCallToAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OpenUrlCallToAction, a, b2);
      }
    };
    OpenUrlCallToAction.runtime = proto3;
    OpenUrlCallToAction.typeName = "aiserver.v1.OpenUrlCallToAction";
    OpenUrlCallToAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "button_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GitReposSetupSpanDetails = class _GitReposSetupSpanDetails extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitReposSetupSpanDetails().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitReposSetupSpanDetails().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitReposSetupSpanDetails().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitReposSetupSpanDetails, a, b2);
      }
    };
    GitReposSetupSpanDetails.runtime = proto3;
    GitReposSetupSpanDetails.typeName = "aiserver.v1.GitReposSetupSpanDetails";
    GitReposSetupSpanDetails.fields = proto3.util.newFieldList(() => []);
    GitRepoSetupSpanDetails = class _GitRepoSetupSpanDetails extends Message {
      constructor(data) {
        super();
        this.repoDisplayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitRepoSetupSpanDetails().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitRepoSetupSpanDetails().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitRepoSetupSpanDetails().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitRepoSetupSpanDetails, a, b2);
      }
    };
    GitRepoSetupSpanDetails.runtime = proto3;
    GitRepoSetupSpanDetails.typeName = "aiserver.v1.GitRepoSetupSpanDetails";
    GitRepoSetupSpanDetails.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_display_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GenericLogSpanUpdate = class _GenericLogSpanUpdate extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.level = WaterfallLogLevel.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GenericLogSpanUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GenericLogSpanUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GenericLogSpanUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenericLogSpanUpdate, a, b2);
      }
    };
    GenericLogSpanUpdate.runtime = proto3;
    GenericLogSpanUpdate.typeName = "aiserver.v1.GenericLogSpanUpdate";
    GenericLogSpanUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "timestamp", kind: "message", T: Timestamp },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "level", kind: "enum", T: proto3.getEnumType(WaterfallLogLevel) }
    ]);
  }
});

