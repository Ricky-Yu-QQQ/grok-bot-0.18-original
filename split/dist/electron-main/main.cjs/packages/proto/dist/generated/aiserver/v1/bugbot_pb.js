// ../packages/proto/dist/generated/aiserver/v1/bugbot_pb.js
var BugbotDeeplinkEventKind, BugbotFeedbackReaction, BugBotRunStatus, BugLocation, BugReport, BugReports, StreamBugBotRequest, StreamBugBotRequest_Range, FileAndOutline, RunBugBotPromptProps, BugBotDiscriminatorPromptProps, BugBotDiscriminatorTrainingPromptProps, LogDeeplinkEventRequest, LogDeeplinkEventResponse, GetEncryptedBugDataRequest, GetEncryptedBugDataResponse, GetEncryptedBugDataMultipleRequest, GetEncryptedBugDataMultipleResponse, AddBugbotFeedbackRequest, AddBugbotFeedbackResponse, GetBugBotRunEtaRequest, GetBugBotRunEtaResponse;
var init_bugbot_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/bugbot_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    (function(BugbotDeeplinkEventKind2) {
      BugbotDeeplinkEventKind2[BugbotDeeplinkEventKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugbotDeeplinkEventKind2[BugbotDeeplinkEventKind2["CLICKED"] = 1] = "CLICKED";
      BugbotDeeplinkEventKind2[BugbotDeeplinkEventKind2["HANDLED_DIALOG_SHOWN"] = 2] = "HANDLED_DIALOG_SHOWN";
      BugbotDeeplinkEventKind2[BugbotDeeplinkEventKind2["HANDLED_CHAT_CREATED"] = 3] = "HANDLED_CHAT_CREATED";
      BugbotDeeplinkEventKind2[BugbotDeeplinkEventKind2["ERROR"] = 4] = "ERROR";
      BugbotDeeplinkEventKind2[BugbotDeeplinkEventKind2["HANDLED_FIX_IN_WEB"] = 5] = "HANDLED_FIX_IN_WEB";
    })(BugbotDeeplinkEventKind || (BugbotDeeplinkEventKind = {}));
    proto3.util.setEnumType(BugbotDeeplinkEventKind, "aiserver.v1.BugbotDeeplinkEventKind", [
      { no: 0, name: "BUGBOT_DEEPLINK_EVENT_KIND_UNSPECIFIED" },
      { no: 1, name: "BUGBOT_DEEPLINK_EVENT_KIND_CLICKED" },
      { no: 2, name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_DIALOG_SHOWN" },
      { no: 3, name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_CHAT_CREATED" },
      { no: 4, name: "BUGBOT_DEEPLINK_EVENT_KIND_ERROR" },
      { no: 5, name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_FIX_IN_WEB" }
    ]);
    (function(BugbotFeedbackReaction2) {
      BugbotFeedbackReaction2[BugbotFeedbackReaction2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugbotFeedbackReaction2[BugbotFeedbackReaction2["THUMBS_UP"] = 1] = "THUMBS_UP";
      BugbotFeedbackReaction2[BugbotFeedbackReaction2["THUMBS_DOWN"] = 2] = "THUMBS_DOWN";
    })(BugbotFeedbackReaction || (BugbotFeedbackReaction = {}));
    proto3.util.setEnumType(BugbotFeedbackReaction, "aiserver.v1.BugbotFeedbackReaction", [
      { no: 0, name: "BUGBOT_FEEDBACK_REACTION_UNSPECIFIED" },
      { no: 1, name: "BUGBOT_FEEDBACK_REACTION_THUMBS_UP" },
      { no: 2, name: "BUGBOT_FEEDBACK_REACTION_THUMBS_DOWN" }
    ]);
    (function(BugBotRunStatus2) {
      BugBotRunStatus2[BugBotRunStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugBotRunStatus2[BugBotRunStatus2["NO_RUN"] = 1] = "NO_RUN";
      BugBotRunStatus2[BugBotRunStatus2["IN_PROGRESS"] = 2] = "IN_PROGRESS";
      BugBotRunStatus2[BugBotRunStatus2["COMPLETED"] = 3] = "COMPLETED";
    })(BugBotRunStatus || (BugBotRunStatus = {}));
    proto3.util.setEnumType(BugBotRunStatus, "aiserver.v1.BugBotRunStatus", [
      { no: 0, name: "BUG_BOT_RUN_STATUS_UNSPECIFIED" },
      { no: 1, name: "BUG_BOT_RUN_STATUS_NO_RUN" },
      { no: 2, name: "BUG_BOT_RUN_STATUS_IN_PROGRESS" },
      { no: 3, name: "BUG_BOT_RUN_STATUS_COMPLETED" }
    ]);
    BugLocation = class _BugLocation extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.startLine = 0;
        this.endLine = 0;
        this.codeLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugLocation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugLocation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugLocation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugLocation, a, b2);
      }
    };
    BugLocation.runtime = proto3;
    BugLocation.typeName = "aiserver.v1.BugLocation";
    BugLocation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "end_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "code_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    BugReport = class _BugReport extends Message {
      constructor(data) {
        super();
        this.locations = [];
        this.id = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugReport().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugReport().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugReport().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReport, a, b2);
      }
    };
    BugReport.runtime = proto3;
    BugReport.typeName = "aiserver.v1.BugReport";
    BugReport.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "locations", kind: "message", T: BugLocation, repeated: true },
      {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "confidence", kind: "scalar", T: 2, opt: true },
      { no: 5, name: "category", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "severity", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "rationale", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "triggered_by_rule_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "model_confidence", kind: "scalar", T: 2, opt: true }
    ]);
    BugReports = class _BugReports extends Message {
      constructor(data) {
        super();
        this.bugReports = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugReports().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugReports().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugReports().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReports, a, b2);
      }
    };
    BugReports.runtime = proto3;
    BugReports.typeName = "aiserver.v1.BugReports";
    BugReports.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_reports", kind: "message", T: BugReport, repeated: true }
    ]);
    StreamBugBotRequest = class _StreamBugBotRequest extends Message {
      constructor(data) {
        super();
        this.contextFiles = [];
        this.inBackgroundSubsidized = false;
        this.hasTelemetry = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBugBotRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBugBotRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBugBotRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotRequest, a, b2);
      }
    };
    StreamBugBotRequest.runtime = proto3;
    StreamBugBotRequest.typeName = "aiserver.v1.StreamBugBotRequest";
    StreamBugBotRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "git_diff", kind: "message", T: GitDiff },
      { no: 13, name: "context_files", kind: "message", T: CodeBlock, repeated: true },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails },
      { no: 3, name: "user_instructions", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "bug_detection_guidelines", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "iterations", kind: "scalar", T: 5, opt: true },
      { no: 12, name: "unified_context_lines", kind: "scalar", T: 5, opt: true },
      {
        no: 6,
        name: "in_background_subsidized",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "session_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "price_id", kind: "scalar", T: 9, opt: true },
      {
        no: 9,
        name: "has_telemetry",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "constrain_to_file", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "constrain_to_range", kind: "message", T: StreamBugBotRequest_Range, opt: true },
      { no: 14, name: "deep_review", kind: "scalar", T: 8, opt: true }
    ]);
    StreamBugBotRequest_Range = class _StreamBugBotRequest_Range extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBugBotRequest_Range().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBugBotRequest_Range().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBugBotRequest_Range().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotRequest_Range, a, b2);
      }
    };
    StreamBugBotRequest_Range.runtime = proto3;
    StreamBugBotRequest_Range.typeName = "aiserver.v1.StreamBugBotRequest.Range";
    StreamBugBotRequest_Range.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FileAndOutline = class _FileAndOutline extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileAndOutline().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileAndOutline().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileAndOutline().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileAndOutline, a, b2);
      }
    };
    FileAndOutline.runtime = proto3;
    FileAndOutline.typeName = "aiserver.v1.FileAndOutline";
    FileAndOutline.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file", kind: "message", T: CodeBlock },
      { no: 2, name: "outline", kind: "scalar", T: 9, opt: true }
    ]);
    RunBugBotPromptProps = class _RunBugBotPromptProps extends Message {
      constructor(data) {
        super();
        this.seed = "";
        this.date = "";
        this.contextFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunBugBotPromptProps().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunBugBotPromptProps().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunBugBotPromptProps().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunBugBotPromptProps, a, b2);
      }
    };
    RunBugBotPromptProps.runtime = proto3;
    RunBugBotPromptProps.typeName = "aiserver.v1.RunBugBotPromptProps";
    RunBugBotPromptProps.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "req", kind: "message", T: StreamBugBotRequest },
      {
        no: 2,
        name: "seed",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "context_files", kind: "message", T: FileAndOutline, repeated: true },
      { no: 5, name: "file_content_source", kind: "scalar", T: 9, opt: true }
    ]);
    BugBotDiscriminatorPromptProps = class _BugBotDiscriminatorPromptProps extends Message {
      constructor(data) {
        super();
        this.date = "";
        this.seed = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotDiscriminatorPromptProps().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotDiscriminatorPromptProps().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotDiscriminatorPromptProps().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotDiscriminatorPromptProps, a, b2);
      }
    };
    BugBotDiscriminatorPromptProps.runtime = proto3;
    BugBotDiscriminatorPromptProps.typeName = "aiserver.v1.BugBotDiscriminatorPromptProps";
    BugBotDiscriminatorPromptProps.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "req", kind: "message", T: StreamBugBotRequest },
      { no: 2, name: "bug", kind: "message", T: BugReport },
      {
        no: 3,
        name: "date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "seed",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotDiscriminatorTrainingPromptProps = class _BugBotDiscriminatorTrainingPromptProps extends Message {
      constructor(data) {
        super();
        this.isRealBug = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotDiscriminatorTrainingPromptProps().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotDiscriminatorTrainingPromptProps().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotDiscriminatorTrainingPromptProps().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotDiscriminatorTrainingPromptProps, a, b2);
      }
    };
    BugBotDiscriminatorTrainingPromptProps.runtime = proto3;
    BugBotDiscriminatorTrainingPromptProps.typeName = "aiserver.v1.BugBotDiscriminatorTrainingPromptProps";
    BugBotDiscriminatorTrainingPromptProps.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "props", kind: "message", T: BugBotDiscriminatorPromptProps },
      {
        no: 2,
        name: "is_real_bug",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    LogDeeplinkEventRequest = class _LogDeeplinkEventRequest extends Message {
      constructor(data) {
        super();
        this.userId = 0;
        this.bugId = "";
        this.event = BugbotDeeplinkEventKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogDeeplinkEventRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogDeeplinkEventRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogDeeplinkEventRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogDeeplinkEventRequest, a, b2);
      }
    };
    LogDeeplinkEventRequest.runtime = proto3;
    LogDeeplinkEventRequest.typeName = "aiserver.v1.LogDeeplinkEventRequest";
    LogDeeplinkEventRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "bug_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "comment_id", kind: "scalar", T: 3, opt: true },
      { no: 4, name: "event", kind: "enum", T: proto3.getEnumType(BugbotDeeplinkEventKind) }
    ]);
    LogDeeplinkEventResponse = class _LogDeeplinkEventResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogDeeplinkEventResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogDeeplinkEventResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogDeeplinkEventResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogDeeplinkEventResponse, a, b2);
      }
    };
    LogDeeplinkEventResponse.runtime = proto3;
    LogDeeplinkEventResponse.typeName = "aiserver.v1.LogDeeplinkEventResponse";
    LogDeeplinkEventResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetEncryptedBugDataRequest = class _GetEncryptedBugDataRequest extends Message {
      constructor(data) {
        super();
        this.redisKey = "";
        this.encryptionKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEncryptedBugDataRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEncryptedBugDataRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEncryptedBugDataRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEncryptedBugDataRequest, a, b2);
      }
    };
    GetEncryptedBugDataRequest.runtime = proto3;
    GetEncryptedBugDataRequest.typeName = "aiserver.v1.GetEncryptedBugDataRequest";
    GetEncryptedBugDataRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEncryptedBugDataResponse = class _GetEncryptedBugDataResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEncryptedBugDataResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEncryptedBugDataResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEncryptedBugDataResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEncryptedBugDataResponse, a, b2);
      }
    };
    GetEncryptedBugDataResponse.runtime = proto3;
    GetEncryptedBugDataResponse.typeName = "aiserver.v1.GetEncryptedBugDataResponse";
    GetEncryptedBugDataResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_report", kind: "message", T: BugReport }
    ]);
    GetEncryptedBugDataMultipleRequest = class _GetEncryptedBugDataMultipleRequest extends Message {
      constructor(data) {
        super();
        this.redisKey = "";
        this.encryptionKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEncryptedBugDataMultipleRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEncryptedBugDataMultipleRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEncryptedBugDataMultipleRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEncryptedBugDataMultipleRequest, a, b2);
      }
    };
    GetEncryptedBugDataMultipleRequest.runtime = proto3;
    GetEncryptedBugDataMultipleRequest.typeName = "aiserver.v1.GetEncryptedBugDataMultipleRequest";
    GetEncryptedBugDataMultipleRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "redis_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "encryption_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEncryptedBugDataMultipleResponse = class _GetEncryptedBugDataMultipleResponse extends Message {
      constructor(data) {
        super();
        this.bugReports = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEncryptedBugDataMultipleResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEncryptedBugDataMultipleResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEncryptedBugDataMultipleResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEncryptedBugDataMultipleResponse, a, b2);
      }
    };
    GetEncryptedBugDataMultipleResponse.runtime = proto3;
    GetEncryptedBugDataMultipleResponse.typeName = "aiserver.v1.GetEncryptedBugDataMultipleResponse";
    GetEncryptedBugDataMultipleResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_reports", kind: "message", T: BugReport, repeated: true }
    ]);
    AddBugbotFeedbackRequest = class _AddBugbotFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.commentId = protoInt64.zero;
        this.reaction = BugbotFeedbackReaction.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddBugbotFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddBugbotFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddBugbotFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddBugbotFeedbackRequest, a, b2);
      }
    };
    AddBugbotFeedbackRequest.runtime = proto3;
    AddBugbotFeedbackRequest.typeName = "aiserver.v1.AddBugbotFeedbackRequest";
    AddBugbotFeedbackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "comment_id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "reaction", kind: "enum", T: proto3.getEnumType(BugbotFeedbackReaction) },
      { no: 3, name: "feedback", kind: "scalar", T: 9, opt: true }
    ]);
    AddBugbotFeedbackResponse = class _AddBugbotFeedbackResponse extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddBugbotFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddBugbotFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddBugbotFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddBugbotFeedbackResponse, a, b2);
      }
    };
    AddBugbotFeedbackResponse.runtime = proto3;
    AddBugbotFeedbackResponse.typeName = "aiserver.v1.AddBugbotFeedbackResponse";
    AddBugbotFeedbackResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    GetBugBotRunEtaRequest = class _GetBugBotRunEtaRequest extends Message {
      constructor(data) {
        super();
        this.repositoryOwner = "";
        this.repositoryName = "";
        this.prNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBugBotRunEtaRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBugBotRunEtaRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBugBotRunEtaRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotRunEtaRequest, a, b2);
      }
    };
    GetBugBotRunEtaRequest.runtime = proto3;
    GetBugBotRunEtaRequest.typeName = "aiserver.v1.GetBugBotRunEtaRequest";
    GetBugBotRunEtaRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repository_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repository_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "pr_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetBugBotRunEtaResponse = class _GetBugBotRunEtaResponse extends Message {
      constructor(data) {
        super();
        this.status = BugBotRunStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBugBotRunEtaResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBugBotRunEtaResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBugBotRunEtaResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBugBotRunEtaResponse, a, b2);
      }
    };
    GetBugBotRunEtaResponse.runtime = proto3;
    GetBugBotRunEtaResponse.typeName = "aiserver.v1.GetBugBotRunEtaResponse";
    GetBugBotRunEtaResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(BugBotRunStatus) },
      { no: 2, name: "estimated_completion_time_ms", kind: "scalar", T: 3, opt: true }
    ]);
  }
});

