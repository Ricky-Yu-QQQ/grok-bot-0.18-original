// ../packages/proto/dist/generated/aiserver/v1/cpp_pb.js
var CppFate, CppSource, CppIntentInfo, LspSuggestion, LspSuggestedItems, ShouldTurnOnCppOnboardingRequest, ShouldTurnOnCppOnboardingResponse, StreamCppRequest, StreamCppRequest_ControlToken, StreamCppResponse, StreamCppResponse_CursorPredictionTarget, StreamCppResponse_ModelInfo, CppConfigRequest, CppConfigResponse, CppConfigResponse_Heuristic, CppConfigResponse_ImportPredictionConfig, CppConfigResponse_MergeBehavior, CppConfigResponse_RecentlyRejectedEditThresholds, CppConfigResponse_SuggestionHintConfig, SuggestedEdit, GetCppEditClassificationRequest, GetCppEditClassificationResponse, GetCppEditClassificationResponse_LogProbs, GetCppEditClassificationResponse_ScoredEdit, AdditionalFile, RecordCppFateRequest, RecordCppFateResponse, AvailableCppModelsRequest, AvailableCppModelsResponse, StreamHoldCppRequest, StreamHoldCppResponse, CppFileDiffHistory, RefreshTabContextRequest, RefreshTabContextResponse, EditPatch, CptFileDiffHistory, CppContextItem, AddTabRequestToEvalRequest, AddTabRequestToEvalResponse, MarkCppRequest, MarkCppRequest_CppResponseTypes, MarkCppRequest_RangeTransformation, CppParameterHint, MarkCppResponse, IRange, OneIndexedPosition, CursorSelection, ModelChange, CurrentlyShownCppSuggestion, CppAcceptEventNew, RecoverableCppData, CppSuggestEvent, CppTriggerEvent, FinishedCppGenerationEvent, CppRejectEventNew, Edit, CppPartialAcceptEvent, CursorPrediction, CursorPrediction_CursorPredictionSource, SuggestCursorPredictionEvent, AcceptCursorPredictionEvent, RejectCursorPredictionEvent, MaybeDefinedPointInTimeModel, PointInTimeModel, CppManualTriggerEventNew, CppStoppedTrackingModelEvent, CppStoppedTrackingModelEvent_StoppedTrackingModelReason, CppLinterErrorEvent, CppDebouncedCursorMovementEvent, CppEditorChangedEvent, CppCopyEvent, CppQuickActionCommand, CppQuickAction, CppQuickAction_Edit, CppChangeQuickActionEvent, CppQuickActionFireEvent, CmdKEvent, CmdKEvent_SubmitPrompt, CmdKEvent_EndOfGeneration, CmdKEvent_InterruptGeneration, CmdKEvent_AcceptDiffs, CmdKEvent_RejectDiffs, CmdKEvent_AcceptPartialDiff, CmdKEvent_RejectPartialDiff, CmdKEvent_AfterReject, ChatEvent, ChatEvent_SubmitPrompt, ChatEvent_EndOfAnyGeneration, ChatEvent_EndOfUninterruptedGeneration, BugBotLinterEvent, BugBotLinterEvent_Started, BugBotLinterEvent_LintGenerated, BugBotLinterEvent_LintDismissed, BugBotLinterEvent_UserFeedback, BugBotLinterEvent_ViewedReport, BugBotLinterEvent_UnviewedReport, BugBotLinterEvent_NotShownBecauseHeuristic, BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic, BugBotEvent, BugBotEvent_BackgroundIntervalInterruptedReason, BugBotEvent_Started, BugBotEvent_ReportsGenerated, BugBotEvent_PressedFixInComposer, BugBotEvent_PressedAddToChat, BugBotEvent_PressedOpenInEditor, BugBotEvent_ViewedReport, BugBotEvent_ViewedReport_ReportView, BugBotEvent_UserFeedback, BugBotEvent_BackgroundIntervalStarted, BugBotEvent_BackgroundIntervalEnded, BugBotEvent_BackgroundIntervalInterrupted, BugBotEvent_BackgroundIntervalErrored, AiRequestEvent, AiRequestEvent_RequestType, AiRequestEvent_Source, ModelOpenedEvent, BackgroundFilesEvent, BackgroundFilesEvent_BackgroundFile, ScrollEvent, EditorCloseEvent, TabCloseEvent, ModelAddedEvent, AnythingQuickAccessItem, AnythingQuickAccessItem_Resource, AnythingQuickAccessSelectionEvent, LspSuggestionEvent, CppSessionEvent, BeforeAiEditEvent, CppAppendRequest, CppAppendResponse, EditHistoryAppendChangesRequest, EditHistoryAppendChangesRequest_PrivacyModeStatus, EditHistoryAppendChangesResponse, CppEditHistoryStatusRequest, CppEditHistoryStatusResponse, StartingModel, BlockDiffPatch, BlockDiffPatch_Change, BlockDiffPatch_ModelWindow, CppHistoryAppendEvent, CppManualTriggerEvent, CppAcceptEvent, CppRejectEvent, CppSuggestion, ModelWithHistory, CppTimelineEvent, CppTimelineEvent_Change, CppTimelineEvent_Change_Status, TerminalEvent, TerminalEvent_Create, TerminalEvent_Exit, TerminalEvent_CommandStart, TerminalEvent_CommandFinish, BrowserEvent, BrowserEvent_TabCreated, BrowserEvent_TabClosed, BrowserEvent_Navigation, BrowserEvent_ToolAction, BrowserEvent_ToolAction_Source, NtpEvent, RepoEvent, RepoEvent_Type, GitEvent, GitEvent_OperationType, WorktreeEvent, WorktreeEvent_EventType, WorktreeEvent_WorktreeComposerMapping, WorktreeEvent_BackgroundAgentComposerMapping, ReviewChangesOpenedEvent, ToolCallEvent, SearchMatch, SearchResultFile, SearchEvent;
var init_cpp_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/cpp_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    init_lsp_subgraph_pb();
    init_filesyncserver_pb();
    init_repository_pb();
    init_bugbot_pb();
    (function(CppFate2) {
      CppFate2[CppFate2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CppFate2[CppFate2["ACCEPT"] = 1] = "ACCEPT";
      CppFate2[CppFate2["REJECT"] = 2] = "REJECT";
      CppFate2[CppFate2["PARTIAL_ACCEPT"] = 3] = "PARTIAL_ACCEPT";
    })(CppFate || (CppFate = {}));
    proto3.util.setEnumType(CppFate, "aiserver.v1.CppFate", [
      { no: 0, name: "CPP_FATE_UNSPECIFIED" },
      { no: 1, name: "CPP_FATE_ACCEPT" },
      { no: 2, name: "CPP_FATE_REJECT" },
      { no: 3, name: "CPP_FATE_PARTIAL_ACCEPT" }
    ]);
    (function(CppSource2) {
      CppSource2[CppSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CppSource2[CppSource2["LINE_CHANGE"] = 1] = "LINE_CHANGE";
      CppSource2[CppSource2["TYPING"] = 2] = "TYPING";
      CppSource2[CppSource2["OPTION_HOLD"] = 3] = "OPTION_HOLD";
      CppSource2[CppSource2["LINTER_ERRORS"] = 4] = "LINTER_ERRORS";
      CppSource2[CppSource2["PARAMETER_HINTS"] = 5] = "PARAMETER_HINTS";
      CppSource2[CppSource2["CURSOR_PREDICTION"] = 6] = "CURSOR_PREDICTION";
      CppSource2[CppSource2["MANUAL_TRIGGER"] = 7] = "MANUAL_TRIGGER";
      CppSource2[CppSource2["EDITOR_CHANGE"] = 8] = "EDITOR_CHANGE";
      CppSource2[CppSource2["LSP_SUGGESTIONS"] = 9] = "LSP_SUGGESTIONS";
    })(CppSource || (CppSource = {}));
    proto3.util.setEnumType(CppSource, "aiserver.v1.CppSource", [
      { no: 0, name: "CPP_SOURCE_UNSPECIFIED" },
      { no: 1, name: "CPP_SOURCE_LINE_CHANGE" },
      { no: 2, name: "CPP_SOURCE_TYPING" },
      { no: 3, name: "CPP_SOURCE_OPTION_HOLD" },
      { no: 4, name: "CPP_SOURCE_LINTER_ERRORS" },
      { no: 5, name: "CPP_SOURCE_PARAMETER_HINTS" },
      { no: 6, name: "CPP_SOURCE_CURSOR_PREDICTION" },
      { no: 7, name: "CPP_SOURCE_MANUAL_TRIGGER" },
      { no: 8, name: "CPP_SOURCE_EDITOR_CHANGE" },
      { no: 9, name: "CPP_SOURCE_LSP_SUGGESTIONS" }
    ]);
    CppIntentInfo = class _CppIntentInfo extends Message {
      constructor(data) {
        super();
        this.source = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppIntentInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppIntentInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppIntentInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppIntentInfo, a, b2);
      }
    };
    CppIntentInfo.runtime = proto3;
    CppIntentInfo.typeName = "aiserver.v1.CppIntentInfo";
    CppIntentInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LspSuggestion = class _LspSuggestion extends Message {
      constructor(data) {
        super();
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSuggestion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSuggestion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSuggestion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSuggestion, a, b2);
      }
    };
    LspSuggestion.runtime = proto3;
    LspSuggestion.typeName = "aiserver.v1.LspSuggestion";
    LspSuggestion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LspSuggestedItems = class _LspSuggestedItems extends Message {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSuggestedItems().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSuggestedItems().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSuggestedItems().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSuggestedItems, a, b2);
      }
    };
    LspSuggestedItems.runtime = proto3;
    LspSuggestedItems.typeName = "aiserver.v1.LspSuggestedItems";
    LspSuggestedItems.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestions", kind: "message", T: LspSuggestion, repeated: true }
    ]);
    ShouldTurnOnCppOnboardingRequest = class _ShouldTurnOnCppOnboardingRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShouldTurnOnCppOnboardingRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShouldTurnOnCppOnboardingRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShouldTurnOnCppOnboardingRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShouldTurnOnCppOnboardingRequest, a, b2);
      }
    };
    ShouldTurnOnCppOnboardingRequest.runtime = proto3;
    ShouldTurnOnCppOnboardingRequest.typeName = "aiserver.v1.ShouldTurnOnCppOnboardingRequest";
    ShouldTurnOnCppOnboardingRequest.fields = proto3.util.newFieldList(() => []);
    ShouldTurnOnCppOnboardingResponse = class _ShouldTurnOnCppOnboardingResponse extends Message {
      constructor(data) {
        super();
        this.shouldTurnOnCppOnboarding = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShouldTurnOnCppOnboardingResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShouldTurnOnCppOnboardingResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShouldTurnOnCppOnboardingResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShouldTurnOnCppOnboardingResponse, a, b2);
      }
    };
    ShouldTurnOnCppOnboardingResponse.runtime = proto3;
    ShouldTurnOnCppOnboardingResponse.typeName = "aiserver.v1.ShouldTurnOnCppOnboardingResponse";
    ShouldTurnOnCppOnboardingResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "should_turn_on_cpp_onboarding",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamCppRequest = class _StreamCppRequest extends Message {
      constructor(data) {
        super();
        this.diffHistory = [];
        this.contextItems = [];
        this.diffHistoryKeys = [];
        this.fileDiffHistories = [];
        this.mergedDiffHistories = [];
        this.blockDiffPatches = [];
        this.parameterHints = [];
        this.lspContexts = [];
        this.additionalFiles = [];
        this.filesyncUpdates = [];
        this.timeSinceRequestStart = 0;
        this.timeAtRequestSend = 0;
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCppRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCppRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCppRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppRequest, a, b2);
      }
    };
    StreamCppRequest.runtime = proto3;
    StreamCppRequest.typeName = "aiserver.v1.StreamCppRequest";
    StreamCppRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "diff_history", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "linter_errors", kind: "message", T: LinterErrors, opt: true },
      { no: 13, name: "context_items", kind: "message", T: CppContextItem, repeated: true },
      { no: 5, name: "diff_history_keys", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "give_debug_output", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "file_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 8, name: "merged_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 9, name: "block_diff_patches", kind: "message", T: BlockDiffPatch, repeated: true },
      { no: 10, name: "is_nightly", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "is_debug", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "immediately_ack", kind: "scalar", T: 8, opt: true },
      { no: 17, name: "enable_more_context", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "parameter_hints", kind: "message", T: CppParameterHint, repeated: true },
      { no: 15, name: "lsp_contexts", kind: "message", T: LspSubgraphFullContext, repeated: true },
      { no: 16, name: "cpp_intent_info", kind: "message", T: CppIntentInfo, opt: true },
      { no: 18, name: "workspace_id", kind: "scalar", T: 9, opt: true },
      { no: 19, name: "additional_files", kind: "message", T: AdditionalFile, repeated: true },
      { no: 20, name: "control_token", kind: "enum", T: proto3.getEnumType(StreamCppRequest_ControlToken), opt: true },
      { no: 21, name: "client_time", kind: "scalar", T: 1, opt: true },
      { no: 22, name: "filesync_updates", kind: "message", T: FilesyncUpdateWithModelVersion, repeated: true },
      {
        no: 23,
        name: "time_since_request_start",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 24,
        name: "time_at_request_send",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 25, name: "client_timezone_offset", kind: "scalar", T: 1, opt: true },
      { no: 26, name: "lsp_suggested_items", kind: "message", T: LspSuggestedItems, opt: true },
      { no: 27, name: "supports_cpt", kind: "scalar", T: 8, opt: true },
      { no: 28, name: "supports_crlf_cpt", kind: "scalar", T: 8, opt: true },
      { no: 29, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    (function(StreamCppRequest_ControlToken2) {
      StreamCppRequest_ControlToken2[StreamCppRequest_ControlToken2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StreamCppRequest_ControlToken2[StreamCppRequest_ControlToken2["QUIET"] = 1] = "QUIET";
      StreamCppRequest_ControlToken2[StreamCppRequest_ControlToken2["LOUD"] = 2] = "LOUD";
      StreamCppRequest_ControlToken2[StreamCppRequest_ControlToken2["OP"] = 3] = "OP";
    })(StreamCppRequest_ControlToken || (StreamCppRequest_ControlToken = {}));
    proto3.util.setEnumType(StreamCppRequest_ControlToken, "aiserver.v1.StreamCppRequest.ControlToken", [
      { no: 0, name: "CONTROL_TOKEN_UNSPECIFIED" },
      { no: 1, name: "CONTROL_TOKEN_QUIET" },
      { no: 2, name: "CONTROL_TOKEN_LOUD" },
      { no: 3, name: "CONTROL_TOKEN_OP" }
    ]);
    StreamCppResponse = class _StreamCppResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCppResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCppResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCppResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppResponse, a, b2);
      }
    };
    StreamCppResponse.runtime = proto3;
    StreamCppResponse.typeName = "aiserver.v1.StreamCppResponse";
    StreamCppResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "suggestion_start_line", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "suggestion_confidence", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "done_stream", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "debug_model_output", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "debug_model_input", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "debug_stream_time", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "debug_total_time", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "debug_ttft_time", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "debug_server_timing", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "range_to_replace", kind: "message", T: LineRange, opt: true },
      { no: 12, name: "cursor_prediction_target", kind: "message", T: StreamCppResponse_CursorPredictionTarget, opt: true },
      { no: 13, name: "done_edit", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "model_info", kind: "message", T: StreamCppResponse_ModelInfo, opt: true },
      { no: 15, name: "begin_edit", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "should_remove_leading_eol", kind: "scalar", T: 8, opt: true },
      { no: 17, name: "binding_id", kind: "scalar", T: 9, opt: true }
    ]);
    StreamCppResponse_CursorPredictionTarget = class _StreamCppResponse_CursorPredictionTarget extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.lineNumberOneIndexed = 0;
        this.expectedContent = "";
        this.shouldRetriggerCpp = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCppResponse_CursorPredictionTarget().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCppResponse_CursorPredictionTarget().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCppResponse_CursorPredictionTarget().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppResponse_CursorPredictionTarget, a, b2);
      }
    };
    StreamCppResponse_CursorPredictionTarget.runtime = proto3;
    StreamCppResponse_CursorPredictionTarget.typeName = "aiserver.v1.StreamCppResponse.CursorPredictionTarget";
    StreamCppResponse_CursorPredictionTarget.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "expected_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "should_retrigger_cpp",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamCppResponse_ModelInfo = class _StreamCppResponse_ModelInfo extends Message {
      constructor(data) {
        super();
        this.isFusedCursorPredictionModel = false;
        this.isMultidiffModel = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCppResponse_ModelInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCppResponse_ModelInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCppResponse_ModelInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCppResponse_ModelInfo, a, b2);
      }
    };
    StreamCppResponse_ModelInfo.runtime = proto3;
    StreamCppResponse_ModelInfo.typeName = "aiserver.v1.StreamCppResponse.ModelInfo";
    StreamCppResponse_ModelInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_fused_cursor_prediction_model",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "is_multidiff_model",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CppConfigRequest = class _CppConfigRequest extends Message {
      constructor(data) {
        super();
        this.model = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppConfigRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppConfigRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppConfigRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigRequest, a, b2);
      }
    };
    CppConfigRequest.runtime = proto3;
    CppConfigRequest.typeName = "aiserver.v1.CppConfigRequest";
    CppConfigRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "is_nightly", kind: "scalar", T: 8, opt: true },
      {
        no: 2,
        name: "model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "supports_cpt", kind: "scalar", T: 8, opt: true }
    ]);
    CppConfigResponse = class _CppConfigResponse extends Message {
      constructor(data) {
        super();
        this.heuristics = [];
        this.excludeRecentlyViewedFilesPatterns = [];
        this.enableRvfTracking = false;
        this.globalDebounceDurationMillis = 0;
        this.clientDebounceDurationMillis = 0;
        this.cppUrl = "";
        this.useWhitespaceDiffHistory = false;
        this.enableFilesyncDebounceSkipping = false;
        this.checkFilesyncHashPercent = 0;
        this.geoCppBackendUrl = "";
        this.isFusedCursorPredictionModel = false;
        this.includeUnchangedLines = false;
        this.shouldFetchRvfText = false;
        this.allowsTabChunks = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppConfigResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppConfigResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppConfigResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse, a, b2);
      }
    };
    CppConfigResponse.runtime = proto3;
    CppConfigResponse.typeName = "aiserver.v1.CppConfigResponse";
    CppConfigResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "above_radius", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "below_radius", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "merge_behavior", kind: "message", T: CppConfigResponse_MergeBehavior, opt: true },
      { no: 5, name: "is_on", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "is_ghost_text", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "should_let_user_enable_cpp_even_if_not_pro", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "heuristics", kind: "enum", T: proto3.getEnumType(CppConfigResponse_Heuristic), repeated: true },
      { no: 9, name: "exclude_recently_viewed_files_patterns", kind: "scalar", T: 9, repeated: true },
      {
        no: 10,
        name: "enable_rvf_tracking",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 11,
        name: "global_debounce_duration_millis",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 12,
        name: "client_debounce_duration_millis",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 13,
        name: "cpp_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 14,
        name: "use_whitespace_diff_history",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 15, name: "import_prediction_config", kind: "message", T: CppConfigResponse_ImportPredictionConfig },
      {
        no: 16,
        name: "enable_filesync_debounce_skipping",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 17,
        name: "check_filesync_hash_percent",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 18,
        name: "geo_cpp_backend_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 19, name: "recently_rejected_edit_thresholds", kind: "message", T: CppConfigResponse_RecentlyRejectedEditThresholds, opt: true },
      {
        no: 20,
        name: "is_fused_cursor_prediction_model",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 21,
        name: "include_unchanged_lines",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 22,
        name: "should_fetch_rvf_text",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 23, name: "max_number_of_cleared_suggestions_since_last_accept", kind: "scalar", T: 5, opt: true },
      { no: 24, name: "suggestion_hint_config", kind: "message", T: CppConfigResponse_SuggestionHintConfig, opt: true },
      {
        no: 25,
        name: "allows_tab_chunks",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 26, name: "tab_context_refresh_debounce_ms", kind: "scalar", T: 5, opt: true },
      { no: 27, name: "tab_context_refresh_editor_change_debounce_ms", kind: "scalar", T: 5, opt: true }
    ]);
    (function(CppConfigResponse_Heuristic2) {
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["LOTS_OF_ADDED_TEXT"] = 1] = "LOTS_OF_ADDED_TEXT";
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["DUPLICATING_LINE_AFTER_SUGGESTION"] = 2] = "DUPLICATING_LINE_AFTER_SUGGESTION";
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION"] = 3] = "DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION";
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["REVERTING_USER_CHANGE"] = 4] = "REVERTING_USER_CHANGE";
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED"] = 5] = "OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED";
      CppConfigResponse_Heuristic2[CppConfigResponse_Heuristic2["SUGGESTING_RECENTLY_REJECTED_EDIT"] = 6] = "SUGGESTING_RECENTLY_REJECTED_EDIT";
    })(CppConfigResponse_Heuristic || (CppConfigResponse_Heuristic = {}));
    proto3.util.setEnumType(CppConfigResponse_Heuristic, "aiserver.v1.CppConfigResponse.Heuristic", [
      { no: 0, name: "HEURISTIC_UNSPECIFIED" },
      { no: 1, name: "HEURISTIC_LOTS_OF_ADDED_TEXT" },
      { no: 2, name: "HEURISTIC_DUPLICATING_LINE_AFTER_SUGGESTION" },
      { no: 3, name: "HEURISTIC_DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION" },
      { no: 4, name: "HEURISTIC_REVERTING_USER_CHANGE" },
      { no: 5, name: "HEURISTIC_OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED" },
      { no: 6, name: "HEURISTIC_SUGGESTING_RECENTLY_REJECTED_EDIT" }
    ]);
    CppConfigResponse_ImportPredictionConfig = class _CppConfigResponse_ImportPredictionConfig extends Message {
      constructor(data) {
        super();
        this.isDisabledByBackend = false;
        this.shouldTurnOnAutomatically = false;
        this.pythonEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppConfigResponse_ImportPredictionConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppConfigResponse_ImportPredictionConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppConfigResponse_ImportPredictionConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_ImportPredictionConfig, a, b2);
      }
    };
    CppConfigResponse_ImportPredictionConfig.runtime = proto3;
    CppConfigResponse_ImportPredictionConfig.typeName = "aiserver.v1.CppConfigResponse.ImportPredictionConfig";
    CppConfigResponse_ImportPredictionConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_disabled_by_backend",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "should_turn_on_automatically",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "python_enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CppConfigResponse_MergeBehavior = class _CppConfigResponse_MergeBehavior extends Message {
      constructor(data) {
        super();
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppConfigResponse_MergeBehavior().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppConfigResponse_MergeBehavior().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppConfigResponse_MergeBehavior().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_MergeBehavior, a, b2);
      }
    };
    CppConfigResponse_MergeBehavior.runtime = proto3;
    CppConfigResponse_MergeBehavior.typeName = "aiserver.v1.CppConfigResponse.MergeBehavior";
    CppConfigResponse_MergeBehavior.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "limit", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "radius", kind: "scalar", T: 5, opt: true }
    ]);
    CppConfigResponse_RecentlyRejectedEditThresholds = class _CppConfigResponse_RecentlyRejectedEditThresholds extends Message {
      constructor(data) {
        super();
        this.hardRejectThreshold = 0;
        this.softRejectThreshold = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppConfigResponse_RecentlyRejectedEditThresholds().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppConfigResponse_RecentlyRejectedEditThresholds().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppConfigResponse_RecentlyRejectedEditThresholds().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_RecentlyRejectedEditThresholds, a, b2);
      }
    };
    CppConfigResponse_RecentlyRejectedEditThresholds.runtime = proto3;
    CppConfigResponse_RecentlyRejectedEditThresholds.typeName = "aiserver.v1.CppConfigResponse.RecentlyRejectedEditThresholds";
    CppConfigResponse_RecentlyRejectedEditThresholds.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "hard_reject_threshold",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "soft_reject_threshold",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CppConfigResponse_SuggestionHintConfig = class _CppConfigResponse_SuggestionHintConfig extends Message {
      constructor(data) {
        super();
        this.importantLspExtensions = [];
        this.enabledForPathExtensions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppConfigResponse_SuggestionHintConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppConfigResponse_SuggestionHintConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppConfigResponse_SuggestionHintConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppConfigResponse_SuggestionHintConfig, a, b2);
      }
    };
    CppConfigResponse_SuggestionHintConfig.runtime = proto3;
    CppConfigResponse_SuggestionHintConfig.typeName = "aiserver.v1.CppConfigResponse.SuggestionHintConfig";
    CppConfigResponse_SuggestionHintConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "important_lsp_extensions", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "enabled_for_path_extensions", kind: "scalar", T: 9, repeated: true }
    ]);
    SuggestedEdit = class _SuggestedEdit extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SuggestedEdit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SuggestedEdit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SuggestedEdit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestedEdit, a, b2);
      }
    };
    SuggestedEdit.runtime = proto3;
    SuggestedEdit.typeName = "aiserver.v1.SuggestedEdit";
    SuggestedEdit.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "edit_range", kind: "message", T: SimpleRange },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetCppEditClassificationRequest = class _GetCppEditClassificationRequest extends Message {
      constructor(data) {
        super();
        this.suggestedEdits = [];
        this.markerTouchesGreen = false;
        this.currentFileContentsForLinterErrors = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCppEditClassificationRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCppEditClassificationRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCppEditClassificationRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationRequest, a, b2);
      }
    };
    GetCppEditClassificationRequest.runtime = proto3;
    GetCppEditClassificationRequest.typeName = "aiserver.v1.GetCppEditClassificationRequest";
    GetCppEditClassificationRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_request", kind: "message", T: StreamCppRequest },
      { no: 25, name: "suggested_edits", kind: "message", T: SuggestedEdit, repeated: true },
      {
        no: 26,
        name: "marker_touches_green",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 27,
        name: "current_file_contents_for_linter_errors",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetCppEditClassificationResponse = class _GetCppEditClassificationResponse extends Message {
      constructor(data) {
        super();
        this.scoredEdits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCppEditClassificationResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCppEditClassificationResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCppEditClassificationResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationResponse, a, b2);
      }
    };
    GetCppEditClassificationResponse.runtime = proto3;
    GetCppEditClassificationResponse.typeName = "aiserver.v1.GetCppEditClassificationResponse";
    GetCppEditClassificationResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "scored_edits", kind: "message", T: GetCppEditClassificationResponse_ScoredEdit, repeated: true },
      { no: 2, name: "noop_edit", kind: "message", T: GetCppEditClassificationResponse_ScoredEdit },
      { no: 3, name: "should_noop", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "generation_edit", kind: "message", T: GetCppEditClassificationResponse_ScoredEdit }
    ]);
    GetCppEditClassificationResponse_LogProbs = class _GetCppEditClassificationResponse_LogProbs extends Message {
      constructor(data) {
        super();
        this.tokens = [];
        this.tokenLogprobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCppEditClassificationResponse_LogProbs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCppEditClassificationResponse_LogProbs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCppEditClassificationResponse_LogProbs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationResponse_LogProbs, a, b2);
      }
    };
    GetCppEditClassificationResponse_LogProbs.runtime = proto3;
    GetCppEditClassificationResponse_LogProbs.typeName = "aiserver.v1.GetCppEditClassificationResponse.LogProbs";
    GetCppEditClassificationResponse_LogProbs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tokens", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "token_logprobs", kind: "scalar", T: 1, repeated: true }
    ]);
    GetCppEditClassificationResponse_ScoredEdit = class _GetCppEditClassificationResponse_ScoredEdit extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCppEditClassificationResponse_ScoredEdit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCppEditClassificationResponse_ScoredEdit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCppEditClassificationResponse_ScoredEdit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCppEditClassificationResponse_ScoredEdit, a, b2);
      }
    };
    GetCppEditClassificationResponse_ScoredEdit.runtime = proto3;
    GetCppEditClassificationResponse_ScoredEdit.typeName = "aiserver.v1.GetCppEditClassificationResponse.ScoredEdit";
    GetCppEditClassificationResponse_ScoredEdit.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "edit", kind: "message", T: SuggestedEdit },
      { no: 2, name: "log_probs", kind: "message", T: GetCppEditClassificationResponse_LogProbs }
    ]);
    AdditionalFile = class _AdditionalFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.isOpen = false;
        this.visibleRangeContent = [];
        this.startLineNumberOneIndexed = [];
        this.visibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdditionalFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdditionalFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdditionalFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdditionalFile, a, b2);
      }
    };
    AdditionalFile.runtime = proto3;
    AdditionalFile.typeName = "aiserver.v1.AdditionalFile";
    AdditionalFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_open",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "visible_range_content", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "last_viewed_at", kind: "scalar", T: 1, opt: true },
      { no: 5, name: "start_line_number_one_indexed", kind: "scalar", T: 5, repeated: true },
      { no: 6, name: "visible_ranges", kind: "message", T: LineRange, repeated: true }
    ]);
    RecordCppFateRequest = class _RecordCppFateRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.performanceNowTime = 0;
        this.fate = CppFate.UNSPECIFIED;
        this.extension = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecordCppFateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecordCppFateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecordCppFateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCppFateRequest, a, b2);
      }
    };
    RecordCppFateRequest.runtime = proto3;
    RecordCppFateRequest.typeName = "aiserver.v1.RecordCppFateRequest";
    RecordCppFateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "performance_now_time",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 3, name: "fate", kind: "enum", T: proto3.getEnumType(CppFate) },
      {
        no: 4,
        name: "extension",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordCppFateResponse = class _RecordCppFateResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecordCppFateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecordCppFateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecordCppFateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCppFateResponse, a, b2);
      }
    };
    RecordCppFateResponse.runtime = proto3;
    RecordCppFateResponse.typeName = "aiserver.v1.RecordCppFateResponse";
    RecordCppFateResponse.fields = proto3.util.newFieldList(() => []);
    AvailableCppModelsRequest = class _AvailableCppModelsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableCppModelsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableCppModelsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableCppModelsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableCppModelsRequest, a, b2);
      }
    };
    AvailableCppModelsRequest.runtime = proto3;
    AvailableCppModelsRequest.typeName = "aiserver.v1.AvailableCppModelsRequest";
    AvailableCppModelsRequest.fields = proto3.util.newFieldList(() => []);
    AvailableCppModelsResponse = class _AvailableCppModelsResponse extends Message {
      constructor(data) {
        super();
        this.models = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableCppModelsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableCppModelsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableCppModelsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableCppModelsResponse, a, b2);
      }
    };
    AvailableCppModelsResponse.runtime = proto3;
    AvailableCppModelsResponse.typeName = "aiserver.v1.AvailableCppModelsResponse";
    AvailableCppModelsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "models", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "default_model", kind: "scalar", T: 9, opt: true }
    ]);
    StreamHoldCppRequest = class _StreamHoldCppRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        this.fileDiffHistories = [];
        this.mergedDiffHistories = [];
        this.blockDiffPatches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamHoldCppRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamHoldCppRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamHoldCppRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamHoldCppRequest, a, b2);
      }
    };
    StreamHoldCppRequest.runtime = proto3;
    StreamHoldCppRequest.typeName = "aiserver.v1.StreamHoldCppRequest";
    StreamHoldCppRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 4, name: "linter_errors", kind: "message", T: LinterErrors, opt: true },
      { no: 13, name: "context_items", kind: "message", T: CppContextItem, repeated: true },
      { no: 7, name: "file_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 8, name: "merged_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 9, name: "block_diff_patches", kind: "message", T: BlockDiffPatch, repeated: true },
      { no: 10, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    StreamHoldCppResponse = class _StreamHoldCppResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamHoldCppResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamHoldCppResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamHoldCppResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamHoldCppResponse, a, b2);
      }
    };
    StreamHoldCppResponse.runtime = proto3;
    StreamHoldCppResponse.typeName = "aiserver.v1.StreamHoldCppResponse";
    StreamHoldCppResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CppFileDiffHistory = class _CppFileDiffHistory extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.diffHistory = [];
        this.diffHistoryTimestamps = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppFileDiffHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppFileDiffHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppFileDiffHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppFileDiffHistory, a, b2);
      }
    };
    CppFileDiffHistory.runtime = proto3;
    CppFileDiffHistory.typeName = "aiserver.v1.CppFileDiffHistory";
    CppFileDiffHistory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diff_history", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "diff_history_timestamps", kind: "scalar", T: 1, repeated: true }
    ]);
    RefreshTabContextRequest = class _RefreshTabContextRequest extends Message {
      constructor(data) {
        super();
        this.fileDiffHistories = [];
        this.additionalFiles = [];
        this.timeSinceRequestStart = 0;
        this.timeAtRequestSend = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RefreshTabContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RefreshTabContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RefreshTabContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshTabContextRequest, a, b2);
      }
    };
    RefreshTabContextRequest.runtime = proto3;
    RefreshTabContextRequest.typeName = "aiserver.v1.RefreshTabContextRequest";
    RefreshTabContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "linter_errors", kind: "message", T: LinterErrors, opt: true },
      { no: 4, name: "file_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 5, name: "additional_files", kind: "message", T: AdditionalFile, repeated: true },
      { no: 6, name: "client_time", kind: "scalar", T: 1, opt: true },
      {
        no: 7,
        name: "time_since_request_start",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 8,
        name: "time_at_request_send",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 9, name: "is_debug", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "workspace_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "supports_cpt", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "supports_crlf_cpt", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "repository_info", kind: "message", T: RepositoryInfo }
    ]);
    RefreshTabContextResponse = class _RefreshTabContextResponse extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RefreshTabContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RefreshTabContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RefreshTabContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshTabContextResponse, a, b2);
      }
    };
    RefreshTabContextResponse.runtime = proto3;
    RefreshTabContextResponse.typeName = "aiserver.v1.RefreshTabContextResponse";
    RefreshTabContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    EditPatch = class _EditPatch extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.lineNumber = 0;
        this.deletedLines = [];
        this.insertedLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EditPatch().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EditPatch().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EditPatch().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditPatch, a, b2);
      }
    };
    EditPatch.runtime = proto3;
    EditPatch.typeName = "aiserver.v1.EditPatch";
    EditPatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 3, name: "deleted_lines", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "inserted_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    CptFileDiffHistory = class _CptFileDiffHistory extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.editPatches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CptFileDiffHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CptFileDiffHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CptFileDiffHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CptFileDiffHistory, a, b2);
      }
    };
    CptFileDiffHistory.runtime = proto3;
    CptFileDiffHistory.typeName = "aiserver.v1.CptFileDiffHistory";
    CptFileDiffHistory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "edit_patches", kind: "message", T: EditPatch, repeated: true }
    ]);
    CppContextItem = class _CppContextItem extends Message {
      constructor(data) {
        super();
        this.contents = "";
        this.relativeWorkspacePath = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppContextItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppContextItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppContextItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppContextItem, a, b2);
      }
    };
    CppContextItem.runtime = proto3;
    CppContextItem.typeName = "aiserver.v1.CppContextItem";
    CppContextItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "symbol", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    AddTabRequestToEvalRequest = class _AddTabRequestToEvalRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.expectedBehavior = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddTabRequestToEvalRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddTabRequestToEvalRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddTabRequestToEvalRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTabRequestToEvalRequest, a, b2);
      }
    };
    AddTabRequestToEvalRequest.runtime = proto3;
    AddTabRequestToEvalRequest.typeName = "aiserver.v1.AddTabRequestToEvalRequest";
    AddTabRequestToEvalRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "expected_behavior",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AddTabRequestToEvalResponse = class _AddTabRequestToEvalResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddTabRequestToEvalResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddTabRequestToEvalResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddTabRequestToEvalResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTabRequestToEvalResponse, a, b2);
      }
    };
    AddTabRequestToEvalResponse.runtime = proto3;
    AddTabRequestToEvalResponse.typeName = "aiserver.v1.AddTabRequestToEvalResponse";
    AddTabRequestToEvalResponse.fields = proto3.util.newFieldList(() => []);
    MarkCppRequest = class _MarkCppRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.sessionId = "";
        this.responseType = MarkCppRequest_CppResponseTypes.UNSPECIFIED;
        this.modelCodeName = "";
        this.modelOpenaiName = "";
        this.currentPerformanceNowTime = 0;
        this.sessionPerformanceOriginTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkCppRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkCppRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkCppRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkCppRequest, a, b2);
      }
    };
    MarkCppRequest.runtime = proto3;
    MarkCppRequest.typeName = "aiserver.v1.MarkCppRequest";
    MarkCppRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "response_type", kind: "enum", T: proto3.getEnumType(MarkCppRequest_CppResponseTypes) },
      { no: 4, name: "desired_completion", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "range_transformation", kind: "message", T: MarkCppRequest_RangeTransformation },
      {
        no: 10,
        name: "model_code_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 11,
        name: "model_openai_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 12,
        name: "current_performance_now_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 13,
        name: "session_performance_origin_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    (function(MarkCppRequest_CppResponseTypes2) {
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["GOOD"] = 1] = "GOOD";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD"] = 2] = "BAD";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_CONTEXT"] = 3] = "BAD_CONTEXT";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_REASONING"] = 4] = "BAD_REASONING";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_STUPID_MISTAKE"] = 5] = "BAD_STUPID_MISTAKE";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_FORMATTING"] = 6] = "BAD_FORMATTING";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_RANGE"] = 7] = "BAD_RANGE";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["GOOD_PREDICTION"] = 8] = "GOOD_PREDICTION";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_FALSE_POSITIVE_TRIGGER"] = 9] = "BAD_FALSE_POSITIVE_TRIGGER";
      MarkCppRequest_CppResponseTypes2[MarkCppRequest_CppResponseTypes2["BAD_FALSE_NEGATIVE_TRIGGER"] = 10] = "BAD_FALSE_NEGATIVE_TRIGGER";
    })(MarkCppRequest_CppResponseTypes || (MarkCppRequest_CppResponseTypes = {}));
    proto3.util.setEnumType(MarkCppRequest_CppResponseTypes, "aiserver.v1.MarkCppRequest.CppResponseTypes", [
      { no: 0, name: "CPP_RESPONSE_TYPES_UNSPECIFIED" },
      { no: 1, name: "CPP_RESPONSE_TYPES_GOOD" },
      { no: 2, name: "CPP_RESPONSE_TYPES_BAD" },
      { no: 3, name: "CPP_RESPONSE_TYPES_BAD_CONTEXT" },
      { no: 4, name: "CPP_RESPONSE_TYPES_BAD_REASONING" },
      { no: 5, name: "CPP_RESPONSE_TYPES_BAD_STUPID_MISTAKE" },
      { no: 6, name: "CPP_RESPONSE_TYPES_BAD_FORMATTING" },
      { no: 7, name: "CPP_RESPONSE_TYPES_BAD_RANGE" },
      { no: 8, name: "CPP_RESPONSE_TYPES_GOOD_PREDICTION" },
      { no: 9, name: "CPP_RESPONSE_TYPES_BAD_FALSE_POSITIVE_TRIGGER" },
      { no: 10, name: "CPP_RESPONSE_TYPES_BAD_FALSE_NEGATIVE_TRIGGER" }
    ]);
    MarkCppRequest_RangeTransformation = class _MarkCppRequest_RangeTransformation extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkCppRequest_RangeTransformation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkCppRequest_RangeTransformation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkCppRequest_RangeTransformation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkCppRequest_RangeTransformation, a, b2);
      }
    };
    MarkCppRequest_RangeTransformation.runtime = proto3;
    MarkCppRequest_RangeTransformation.typeName = "aiserver.v1.MarkCppRequest.RangeTransformation";
    MarkCppRequest_RangeTransformation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CppParameterHint = class _CppParameterHint extends Message {
      constructor(data) {
        super();
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppParameterHint().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppParameterHint().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppParameterHint().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppParameterHint, a, b2);
      }
    };
    CppParameterHint.runtime = proto3;
    CppParameterHint.typeName = "aiserver.v1.CppParameterHint";
    CppParameterHint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "documentation", kind: "scalar", T: 9, opt: true }
    ]);
    MarkCppResponse = class _MarkCppResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkCppResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkCppResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkCppResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkCppResponse, a, b2);
      }
    };
    MarkCppResponse.runtime = proto3;
    MarkCppResponse.typeName = "aiserver.v1.MarkCppResponse";
    MarkCppResponse.fields = proto3.util.newFieldList(() => []);
    IRange = class _IRange extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumber = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IRange, a, b2);
      }
    };
    IRange.runtime = proto3;
    IRange.typeName = "aiserver.v1.IRange";
    IRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "start_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "end_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    OneIndexedPosition = class _OneIndexedPosition extends Message {
      constructor(data) {
        super();
        this.lineNumberOneIndexed = 0;
        this.columnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OneIndexedPosition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OneIndexedPosition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OneIndexedPosition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OneIndexedPosition, a, b2);
      }
    };
    OneIndexedPosition.runtime = proto3;
    OneIndexedPosition.typeName = "aiserver.v1.OneIndexedPosition";
    OneIndexedPosition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CursorSelection = class _CursorSelection extends Message {
      constructor(data) {
        super();
        this.selectionStartLineNumber = 0;
        this.selectionStartColumn = 0;
        this.positionLineNumber = 0;
        this.positionColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CursorSelection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CursorSelection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CursorSelection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorSelection, a, b2);
      }
    };
    CursorSelection.runtime = proto3;
    CursorSelection.typeName = "aiserver.v1.CursorSelection";
    CursorSelection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "selection_start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "selection_start_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "position_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "position_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ModelChange = class _ModelChange extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.modelIsAttachedToEditor = false;
        this.modelIsAttachedToTheActiveEditor = false;
        this.cursorSelections = [];
        this.modelVersionAtMetadataRetrievalTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelChange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelChange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelChange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelChange, a, b2);
      }
    };
    ModelChange.runtime = proto3;
    ModelChange.typeName = "aiserver.v1.ModelChange";
    ModelChange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: IRange },
      { no: 3, name: "final_model_hash", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "model_version_immediately_after_this_change", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "performance_now_timestamp", kind: "scalar", T: 1, opt: true },
      { no: 7, name: "is_undoing", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "is_redoing", kind: "scalar", T: 8, opt: true },
      {
        no: 9,
        name: "model_is_attached_to_editor",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "model_is_attached_to_the_active_editor",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 11, name: "cursor_selections", kind: "message", T: CursorSelection, repeated: true },
      {
        no: 12,
        name: "model_version_at_metadata_retrieval_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 13, name: "global_index", kind: "scalar", T: 3, opt: true },
      { no: 14, name: "performance_now_flush_time", kind: "scalar", T: 1, opt: true },
      { no: 15, name: "change_index", kind: "scalar", T: 5, opt: true },
      { no: 16, name: "flush_index", kind: "scalar", T: 5, opt: true },
      { no: 17, name: "global_index_v2", kind: "scalar", T: 5, opt: true }
    ]);
    CurrentlyShownCppSuggestion = class _CurrentlyShownCppSuggestion extends Message {
      constructor(data) {
        super();
        this.suggestionId = 0;
        this.suggestionText = "";
        this.modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel = 0;
        this.originalText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CurrentlyShownCppSuggestion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CurrentlyShownCppSuggestion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CurrentlyShownCppSuggestion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentlyShownCppSuggestion, a, b2);
      }
    };
    CurrentlyShownCppSuggestion.runtime = proto3;
    CurrentlyShownCppSuggestion.typeName = "aiserver.v1.CurrentlyShownCppSuggestion";
    CurrentlyShownCppSuggestion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "suggestion_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "suggestion_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "range_of_suggestion_in_current_model", kind: "message", T: IRange, opt: true },
      {
        no: 5,
        name: "original_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "binding_id", kind: "scalar", T: 9, opt: true }
    ]);
    CppAcceptEventNew = class _CppAcceptEventNew extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppAcceptEventNew().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppAcceptEventNew().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppAcceptEventNew().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAcceptEventNew, a, b2);
      }
    };
    CppAcceptEventNew.runtime = proto3;
    CppAcceptEventNew.typeName = "aiserver.v1.CppAcceptEventNew";
    CppAcceptEventNew.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_suggestion", kind: "message", T: CurrentlyShownCppSuggestion },
      { no: 7, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    RecoverableCppData = class _RecoverableCppData extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.suggestionText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecoverableCppData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecoverableCppData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecoverableCppData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecoverableCppData, a, b2);
      }
    };
    RecoverableCppData.runtime = proto3;
    RecoverableCppData.typeName = "aiserver.v1.RecoverableCppData";
    RecoverableCppData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "suggestion_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "suggestion_range", kind: "message", T: IRange },
      { no: 4, name: "position", kind: "message", T: OneIndexedPosition }
    ]);
    CppSuggestEvent = class _CppSuggestEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppSuggestEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppSuggestEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppSuggestEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppSuggestEvent, a, b2);
      }
    };
    CppSuggestEvent.runtime = proto3;
    CppSuggestEvent.typeName = "aiserver.v1.CppSuggestEvent";
    CppSuggestEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_suggestion", kind: "message", T: CurrentlyShownCppSuggestion },
      { no: 2, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 3, name: "recoverable_cpp_data", kind: "message", T: RecoverableCppData }
    ]);
    CppTriggerEvent = class _CppTriggerEvent extends Message {
      constructor(data) {
        super();
        this.generationUuid = "";
        this.modelVersion = 0;
        this.source = CppSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppTriggerEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppTriggerEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppTriggerEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppTriggerEvent, a, b2);
      }
    };
    CppTriggerEvent.runtime = proto3;
    CppTriggerEvent.typeName = "aiserver.v1.CppTriggerEvent";
    CppTriggerEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "generation_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "cursor_position", kind: "message", T: OneIndexedPosition },
      { no: 4, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 5, name: "source", kind: "enum", T: proto3.getEnumType(CppSource) }
    ]);
    FinishedCppGenerationEvent = class _FinishedCppGenerationEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FinishedCppGenerationEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FinishedCppGenerationEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FinishedCppGenerationEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FinishedCppGenerationEvent, a, b2);
      }
    };
    FinishedCppGenerationEvent.runtime = proto3;
    FinishedCppGenerationEvent.typeName = "aiserver.v1.FinishedCppGenerationEvent";
    FinishedCppGenerationEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "recoverable_cpp_data", kind: "message", T: RecoverableCppData }
    ]);
    CppRejectEventNew = class _CppRejectEventNew extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppRejectEventNew().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppRejectEventNew().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppRejectEventNew().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppRejectEventNew, a, b2);
      }
    };
    CppRejectEventNew.runtime = proto3;
    CppRejectEventNew.typeName = "aiserver.v1.CppRejectEventNew";
    CppRejectEventNew.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_suggestion", kind: "message", T: CurrentlyShownCppSuggestion },
      { no: 7, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    Edit = class _Edit extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Edit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Edit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Edit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Edit, a, b2);
      }
    };
    Edit.runtime = proto3;
    Edit.typeName = "aiserver.v1.Edit";
    Edit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: IRange }
    ]);
    CppPartialAcceptEvent = class _CppPartialAcceptEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppPartialAcceptEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppPartialAcceptEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppPartialAcceptEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppPartialAcceptEvent, a, b2);
      }
    };
    CppPartialAcceptEvent.runtime = proto3;
    CppPartialAcceptEvent.typeName = "aiserver.v1.CppPartialAcceptEvent";
    CppPartialAcceptEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_suggestion", kind: "message", T: CurrentlyShownCppSuggestion },
      { no: 2, name: "edit", kind: "message", T: Edit },
      { no: 3, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    CursorPrediction = class _CursorPrediction extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.predictionId = 0;
        this.lineNumber = 0;
        this.source = CursorPrediction_CursorPredictionSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CursorPrediction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CursorPrediction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CursorPrediction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorPrediction, a, b2);
      }
    };
    CursorPrediction.runtime = proto3;
    CursorPrediction.typeName = "aiserver.v1.CursorPrediction";
    CursorPrediction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "prediction_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "source", kind: "enum", T: proto3.getEnumType(CursorPrediction_CursorPredictionSource) },
      { no: 5, name: "binding_id", kind: "scalar", T: 9, opt: true }
    ]);
    (function(CursorPrediction_CursorPredictionSource2) {
      CursorPrediction_CursorPredictionSource2[CursorPrediction_CursorPredictionSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CursorPrediction_CursorPredictionSource2[CursorPrediction_CursorPredictionSource2["ALWAYS_ON"] = 1] = "ALWAYS_ON";
      CursorPrediction_CursorPredictionSource2[CursorPrediction_CursorPredictionSource2["ACCEPT"] = 2] = "ACCEPT";
      CursorPrediction_CursorPredictionSource2[CursorPrediction_CursorPredictionSource2["UNDO"] = 3] = "UNDO";
      CursorPrediction_CursorPredictionSource2[CursorPrediction_CursorPredictionSource2["EDITOR_CHANGE"] = 4] = "EDITOR_CHANGE";
    })(CursorPrediction_CursorPredictionSource || (CursorPrediction_CursorPredictionSource = {}));
    proto3.util.setEnumType(CursorPrediction_CursorPredictionSource, "aiserver.v1.CursorPrediction.CursorPredictionSource", [
      { no: 0, name: "CURSOR_PREDICTION_SOURCE_UNSPECIFIED" },
      { no: 1, name: "CURSOR_PREDICTION_SOURCE_ALWAYS_ON" },
      { no: 2, name: "CURSOR_PREDICTION_SOURCE_ACCEPT" },
      { no: 3, name: "CURSOR_PREDICTION_SOURCE_UNDO" },
      { no: 4, name: "CURSOR_PREDICTION_SOURCE_EDITOR_CHANGE" }
    ]);
    SuggestCursorPredictionEvent = class _SuggestCursorPredictionEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SuggestCursorPredictionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SuggestCursorPredictionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SuggestCursorPredictionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestCursorPredictionEvent, a, b2);
      }
    };
    SuggestCursorPredictionEvent.runtime = proto3;
    SuggestCursorPredictionEvent.typeName = "aiserver.v1.SuggestCursorPredictionEvent";
    SuggestCursorPredictionEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cursor_prediction", kind: "message", T: CursorPrediction },
      { no: 2, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    AcceptCursorPredictionEvent = class _AcceptCursorPredictionEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AcceptCursorPredictionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AcceptCursorPredictionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AcceptCursorPredictionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcceptCursorPredictionEvent, a, b2);
      }
    };
    AcceptCursorPredictionEvent.runtime = proto3;
    AcceptCursorPredictionEvent.typeName = "aiserver.v1.AcceptCursorPredictionEvent";
    AcceptCursorPredictionEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cursor_prediction", kind: "message", T: CursorPrediction },
      { no: 2, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    RejectCursorPredictionEvent = class _RejectCursorPredictionEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RejectCursorPredictionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RejectCursorPredictionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RejectCursorPredictionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RejectCursorPredictionEvent, a, b2);
      }
    };
    RejectCursorPredictionEvent.runtime = proto3;
    RejectCursorPredictionEvent.typeName = "aiserver.v1.RejectCursorPredictionEvent";
    RejectCursorPredictionEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cursor_prediction", kind: "message", T: CursorPrediction },
      { no: 2, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    MaybeDefinedPointInTimeModel = class _MaybeDefinedPointInTimeModel extends Message {
      constructor(data) {
        super();
        this.modelVersion = 0;
        this.relativePath = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MaybeDefinedPointInTimeModel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MaybeDefinedPointInTimeModel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MaybeDefinedPointInTimeModel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MaybeDefinedPointInTimeModel, a, b2);
      }
    };
    MaybeDefinedPointInTimeModel.runtime = proto3;
    MaybeDefinedPointInTimeModel.typeName = "aiserver.v1.MaybeDefinedPointInTimeModel";
    MaybeDefinedPointInTimeModel.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_uuid", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PointInTimeModel = class _PointInTimeModel extends Message {
      constructor(data) {
        super();
        this.modelUuid = "";
        this.modelVersion = 0;
        this.relativePath = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PointInTimeModel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PointInTimeModel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PointInTimeModel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PointInTimeModel, a, b2);
      }
    };
    PointInTimeModel.runtime = proto3;
    PointInTimeModel.typeName = "aiserver.v1.PointInTimeModel";
    PointInTimeModel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CppManualTriggerEventNew = class _CppManualTriggerEventNew extends Message {
      constructor(data) {
        super();
        this.lineNumberOneIndexed = 0;
        this.columnNumberOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppManualTriggerEventNew().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppManualTriggerEventNew().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppManualTriggerEventNew().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppManualTriggerEventNew, a, b2);
      }
    };
    CppManualTriggerEventNew.runtime = proto3;
    CppManualTriggerEventNew.typeName = "aiserver.v1.CppManualTriggerEventNew";
    CppManualTriggerEventNew.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "column_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 7, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    CppStoppedTrackingModelEvent = class _CppStoppedTrackingModelEvent extends Message {
      constructor(data) {
        super();
        this.modelUuid = "";
        this.relativePath = "";
        this.reason = CppStoppedTrackingModelEvent_StoppedTrackingModelReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppStoppedTrackingModelEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppStoppedTrackingModelEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppStoppedTrackingModelEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppStoppedTrackingModelEvent, a, b2);
      }
    };
    CppStoppedTrackingModelEvent.runtime = proto3;
    CppStoppedTrackingModelEvent.typeName = "aiserver.v1.CppStoppedTrackingModelEvent";
    CppStoppedTrackingModelEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "reason", kind: "enum", T: proto3.getEnumType(CppStoppedTrackingModelEvent_StoppedTrackingModelReason) }
    ]);
    (function(CppStoppedTrackingModelEvent_StoppedTrackingModelReason2) {
      CppStoppedTrackingModelEvent_StoppedTrackingModelReason2[CppStoppedTrackingModelEvent_StoppedTrackingModelReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CppStoppedTrackingModelEvent_StoppedTrackingModelReason2[CppStoppedTrackingModelEvent_StoppedTrackingModelReason2["FILE_TOO_BIG"] = 1] = "FILE_TOO_BIG";
      CppStoppedTrackingModelEvent_StoppedTrackingModelReason2[CppStoppedTrackingModelEvent_StoppedTrackingModelReason2["FILE_DISPOSED"] = 2] = "FILE_DISPOSED";
      CppStoppedTrackingModelEvent_StoppedTrackingModelReason2[CppStoppedTrackingModelEvent_StoppedTrackingModelReason2["CHANGE_TOO_BIG"] = 3] = "CHANGE_TOO_BIG";
    })(CppStoppedTrackingModelEvent_StoppedTrackingModelReason || (CppStoppedTrackingModelEvent_StoppedTrackingModelReason = {}));
    proto3.util.setEnumType(CppStoppedTrackingModelEvent_StoppedTrackingModelReason, "aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [
      { no: 0, name: "STOPPED_TRACKING_MODEL_REASON_UNSPECIFIED" },
      { no: 1, name: "STOPPED_TRACKING_MODEL_REASON_FILE_TOO_BIG" },
      { no: 2, name: "STOPPED_TRACKING_MODEL_REASON_FILE_DISPOSED" },
      { no: 3, name: "STOPPED_TRACKING_MODEL_REASON_CHANGE_TOO_BIG" }
    ]);
    CppLinterErrorEvent = class _CppLinterErrorEvent extends Message {
      constructor(data) {
        super();
        this.addedErrors = [];
        this.removedErrors = [];
        this.errors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppLinterErrorEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppLinterErrorEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppLinterErrorEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppLinterErrorEvent, a, b2);
      }
    };
    CppLinterErrorEvent.runtime = proto3;
    CppLinterErrorEvent.typeName = "aiserver.v1.CppLinterErrorEvent";
    CppLinterErrorEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "added_errors", kind: "message", T: LinterError, repeated: true },
      { no: 3, name: "removed_errors", kind: "message", T: LinterError, repeated: true },
      { no: 4, name: "errors", kind: "message", T: LinterError, repeated: true }
    ]);
    CppDebouncedCursorMovementEvent = class _CppDebouncedCursorMovementEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppDebouncedCursorMovementEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppDebouncedCursorMovementEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppDebouncedCursorMovementEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppDebouncedCursorMovementEvent, a, b2);
      }
    };
    CppDebouncedCursorMovementEvent.runtime = proto3;
    CppDebouncedCursorMovementEvent.typeName = "aiserver.v1.CppDebouncedCursorMovementEvent";
    CppDebouncedCursorMovementEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "cursor_position", kind: "message", T: OneIndexedPosition }
    ]);
    CppEditorChangedEvent = class _CppEditorChangedEvent extends Message {
      constructor(data) {
        super();
        this.visibleRanges = [];
        this.editorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppEditorChangedEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppEditorChangedEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppEditorChangedEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppEditorChangedEvent, a, b2);
      }
    };
    CppEditorChangedEvent.runtime = proto3;
    CppEditorChangedEvent.typeName = "aiserver.v1.CppEditorChangedEvent";
    CppEditorChangedEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "cursor_position", kind: "message", T: OneIndexedPosition },
      { no: 3, name: "visible_ranges", kind: "message", T: IRange, repeated: true },
      {
        no: 4,
        name: "editor_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CppCopyEvent = class _CppCopyEvent extends Message {
      constructor(data) {
        super();
        this.clipboardContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppCopyEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppCopyEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppCopyEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppCopyEvent, a, b2);
      }
    };
    CppCopyEvent.runtime = proto3;
    CppCopyEvent.typeName = "aiserver.v1.CppCopyEvent";
    CppCopyEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "clipboard_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CppQuickActionCommand = class _CppQuickActionCommand extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.id = "";
        this.arguments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppQuickActionCommand().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppQuickActionCommand().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppQuickActionCommand().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickActionCommand, a, b2);
      }
    };
    CppQuickActionCommand.runtime = proto3;
    CppQuickActionCommand.typeName = "aiserver.v1.CppQuickActionCommand";
    CppQuickActionCommand.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "arguments", kind: "scalar", T: 9, repeated: true }
    ]);
    CppQuickAction = class _CppQuickAction extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppQuickAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppQuickAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppQuickAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickAction, a, b2);
      }
    };
    CppQuickAction.runtime = proto3;
    CppQuickAction.typeName = "aiserver.v1.CppQuickAction";
    CppQuickAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "edits", kind: "message", T: CppQuickAction_Edit, repeated: true },
      { no: 3, name: "is_preferred", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "command", kind: "message", T: CppQuickActionCommand }
    ]);
    CppQuickAction_Edit = class _CppQuickAction_Edit extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppQuickAction_Edit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppQuickAction_Edit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppQuickAction_Edit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickAction_Edit, a, b2);
      }
    };
    CppQuickAction_Edit.runtime = proto3;
    CppQuickAction_Edit.typeName = "aiserver.v1.CppQuickAction.Edit";
    CppQuickAction_Edit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: IRange }
    ]);
    CppChangeQuickActionEvent = class _CppChangeQuickActionEvent extends Message {
      constructor(data) {
        super();
        this.added = [];
        this.removed = [];
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppChangeQuickActionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppChangeQuickActionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppChangeQuickActionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppChangeQuickActionEvent, a, b2);
      }
    };
    CppChangeQuickActionEvent.runtime = proto3;
    CppChangeQuickActionEvent.typeName = "aiserver.v1.CppChangeQuickActionEvent";
    CppChangeQuickActionEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "added", kind: "message", T: CppQuickAction, repeated: true },
      { no: 3, name: "removed", kind: "message", T: CppQuickAction, repeated: true },
      { no: 4, name: "actions", kind: "message", T: CppQuickAction, repeated: true }
    ]);
    CppQuickActionFireEvent = class _CppQuickActionFireEvent extends Message {
      constructor(data) {
        super();
        this.actionIdentifier = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppQuickActionFireEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppQuickActionFireEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppQuickActionFireEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppQuickActionFireEvent, a, b2);
      }
    };
    CppQuickActionFireEvent.runtime = proto3;
    CppQuickActionFireEvent.typeName = "aiserver.v1.CppQuickActionFireEvent";
    CppQuickActionFireEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "quick_action_command", kind: "message", T: CppQuickActionCommand, oneof: "action_identifier" },
      { no: 3, name: "quick_action_event", kind: "message", T: CppQuickAction, oneof: "action_identifier" }
    ]);
    CmdKEvent = class _CmdKEvent extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent, a, b2);
      }
    };
    CmdKEvent.runtime = proto3;
    CmdKEvent.typeName = "aiserver.v1.CmdKEvent";
    CmdKEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 20, name: "prompt_bar_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "submit_prompt", kind: "message", T: CmdKEvent_SubmitPrompt, oneof: "event_type" },
      { no: 4, name: "end_of_generation", kind: "message", T: CmdKEvent_EndOfGeneration, oneof: "event_type" },
      { no: 5, name: "interrupt_generation", kind: "message", T: CmdKEvent_InterruptGeneration, oneof: "event_type" },
      { no: 6, name: "accept_all", kind: "message", T: CmdKEvent_AcceptDiffs, oneof: "event_type" },
      { no: 7, name: "reject_all", kind: "message", T: CmdKEvent_RejectDiffs, oneof: "event_type" },
      { no: 8, name: "reject_partial_diff", kind: "message", T: CmdKEvent_RejectPartialDiff, oneof: "event_type" },
      { no: 9, name: "accept_partial_diff", kind: "message", T: CmdKEvent_AcceptPartialDiff, oneof: "event_type" },
      { no: 10, name: "after_reject", kind: "message", T: CmdKEvent_AfterReject, oneof: "event_type" }
    ]);
    CmdKEvent_SubmitPrompt = class _CmdKEvent_SubmitPrompt extends Message {
      constructor(data) {
        super();
        this.originalText = "";
        this.prompt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_SubmitPrompt().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_SubmitPrompt().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_SubmitPrompt().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_SubmitPrompt, a, b2);
      }
    };
    CmdKEvent_SubmitPrompt.runtime = proto3;
    CmdKEvent_SubmitPrompt.typeName = "aiserver.v1.CmdKEvent.SubmitPrompt";
    CmdKEvent_SubmitPrompt.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "original_range", kind: "message", T: IRange },
      {
        no: 2,
        name: "original_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CmdKEvent_EndOfGeneration = class _CmdKEvent_EndOfGeneration extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_EndOfGeneration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_EndOfGeneration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_EndOfGeneration().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_EndOfGeneration, a, b2);
      }
    };
    CmdKEvent_EndOfGeneration.runtime = proto3;
    CmdKEvent_EndOfGeneration.typeName = "aiserver.v1.CmdKEvent.EndOfGeneration";
    CmdKEvent_EndOfGeneration.fields = proto3.util.newFieldList(() => []);
    CmdKEvent_InterruptGeneration = class _CmdKEvent_InterruptGeneration extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_InterruptGeneration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_InterruptGeneration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_InterruptGeneration().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_InterruptGeneration, a, b2);
      }
    };
    CmdKEvent_InterruptGeneration.runtime = proto3;
    CmdKEvent_InterruptGeneration.typeName = "aiserver.v1.CmdKEvent.InterruptGeneration";
    CmdKEvent_InterruptGeneration.fields = proto3.util.newFieldList(() => []);
    CmdKEvent_AcceptDiffs = class _CmdKEvent_AcceptDiffs extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_AcceptDiffs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_AcceptDiffs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_AcceptDiffs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_AcceptDiffs, a, b2);
      }
    };
    CmdKEvent_AcceptDiffs.runtime = proto3;
    CmdKEvent_AcceptDiffs.typeName = "aiserver.v1.CmdKEvent.AcceptDiffs";
    CmdKEvent_AcceptDiffs.fields = proto3.util.newFieldList(() => []);
    CmdKEvent_RejectDiffs = class _CmdKEvent_RejectDiffs extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_RejectDiffs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_RejectDiffs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_RejectDiffs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_RejectDiffs, a, b2);
      }
    };
    CmdKEvent_RejectDiffs.runtime = proto3;
    CmdKEvent_RejectDiffs.typeName = "aiserver.v1.CmdKEvent.RejectDiffs";
    CmdKEvent_RejectDiffs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "actor_request_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "silent", kind: "scalar", T: 8, opt: true }
    ]);
    CmdKEvent_AcceptPartialDiff = class _CmdKEvent_AcceptPartialDiff extends Message {
      constructor(data) {
        super();
        this.greenLines = [];
        this.redLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_AcceptPartialDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_AcceptPartialDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_AcceptPartialDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_AcceptPartialDiff, a, b2);
      }
    };
    CmdKEvent_AcceptPartialDiff.runtime = proto3;
    CmdKEvent_AcceptPartialDiff.typeName = "aiserver.v1.CmdKEvent.AcceptPartialDiff";
    CmdKEvent_AcceptPartialDiff.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "green_range", kind: "message", T: IRange },
      { no: 2, name: "green_lines", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "red_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    CmdKEvent_RejectPartialDiff = class _CmdKEvent_RejectPartialDiff extends Message {
      constructor(data) {
        super();
        this.greenLines = [];
        this.redLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_RejectPartialDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_RejectPartialDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_RejectPartialDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_RejectPartialDiff, a, b2);
      }
    };
    CmdKEvent_RejectPartialDiff.runtime = proto3;
    CmdKEvent_RejectPartialDiff.typeName = "aiserver.v1.CmdKEvent.RejectPartialDiff";
    CmdKEvent_RejectPartialDiff.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "green_range", kind: "message", T: IRange },
      { no: 2, name: "green_lines", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "red_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    CmdKEvent_AfterReject = class _CmdKEvent_AfterReject extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKEvent_AfterReject().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKEvent_AfterReject().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKEvent_AfterReject().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKEvent_AfterReject, a, b2);
      }
    };
    CmdKEvent_AfterReject.runtime = proto3;
    CmdKEvent_AfterReject.typeName = "aiserver.v1.CmdKEvent.AfterReject";
    CmdKEvent_AfterReject.fields = proto3.util.newFieldList(() => []);
    ChatEvent = class _ChatEvent extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChatEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChatEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChatEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent, a, b2);
      }
    };
    ChatEvent.runtime = proto3;
    ChatEvent.typeName = "aiserver.v1.ChatEvent";
    ChatEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "submit_prompt", kind: "message", T: ChatEvent_SubmitPrompt, oneof: "event_type" },
      { no: 3, name: "end_of_any_generation", kind: "message", T: ChatEvent_EndOfAnyGeneration, oneof: "event_type" },
      { no: 4, name: "end_of_uninterrupted_generation", kind: "message", T: ChatEvent_EndOfUninterruptedGeneration, oneof: "event_type" }
    ]);
    ChatEvent_SubmitPrompt = class _ChatEvent_SubmitPrompt extends Message {
      constructor(data) {
        super();
        this.prompt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChatEvent_SubmitPrompt().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChatEvent_SubmitPrompt().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChatEvent_SubmitPrompt().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent_SubmitPrompt, a, b2);
      }
    };
    ChatEvent_SubmitPrompt.runtime = proto3;
    ChatEvent_SubmitPrompt.typeName = "aiserver.v1.ChatEvent.SubmitPrompt";
    ChatEvent_SubmitPrompt.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ChatEvent_EndOfAnyGeneration = class _ChatEvent_EndOfAnyGeneration extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChatEvent_EndOfAnyGeneration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChatEvent_EndOfAnyGeneration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChatEvent_EndOfAnyGeneration().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent_EndOfAnyGeneration, a, b2);
      }
    };
    ChatEvent_EndOfAnyGeneration.runtime = proto3;
    ChatEvent_EndOfAnyGeneration.typeName = "aiserver.v1.ChatEvent.EndOfAnyGeneration";
    ChatEvent_EndOfAnyGeneration.fields = proto3.util.newFieldList(() => []);
    ChatEvent_EndOfUninterruptedGeneration = class _ChatEvent_EndOfUninterruptedGeneration extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChatEvent_EndOfUninterruptedGeneration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChatEvent_EndOfUninterruptedGeneration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChatEvent_EndOfUninterruptedGeneration().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatEvent_EndOfUninterruptedGeneration, a, b2);
      }
    };
    ChatEvent_EndOfUninterruptedGeneration.runtime = proto3;
    ChatEvent_EndOfUninterruptedGeneration.typeName = "aiserver.v1.ChatEvent.EndOfUninterruptedGeneration";
    ChatEvent_EndOfUninterruptedGeneration.fields = proto3.util.newFieldList(() => []);
    BugBotLinterEvent = class _BugBotLinterEvent extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent, a, b2);
      }
    };
    BugBotLinterEvent.runtime = proto3;
    BugBotLinterEvent.typeName = "aiserver.v1.BugBotLinterEvent";
    BugBotLinterEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 3, name: "lint_generated", kind: "message", T: BugBotLinterEvent_LintGenerated, oneof: "event_type" },
      { no: 4, name: "lint_dismissed", kind: "message", T: BugBotLinterEvent_LintDismissed, oneof: "event_type" },
      { no: 5, name: "user_feedback", kind: "message", T: BugBotLinterEvent_UserFeedback, oneof: "event_type" },
      { no: 6, name: "viewed_report", kind: "message", T: BugBotLinterEvent_ViewedReport, oneof: "event_type" },
      { no: 7, name: "unviewed_report", kind: "message", T: BugBotLinterEvent_UnviewedReport, oneof: "event_type" },
      { no: 8, name: "started", kind: "message", T: BugBotLinterEvent_Started, oneof: "event_type" },
      { no: 9, name: "not_shown_because_heuristic", kind: "message", T: BugBotLinterEvent_NotShownBecauseHeuristic, oneof: "event_type" }
    ]);
    BugBotLinterEvent_Started = class _BugBotLinterEvent_Started extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_Started().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_Started().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_Started().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_Started, a, b2);
      }
    };
    BugBotLinterEvent_Started.runtime = proto3;
    BugBotLinterEvent_Started.typeName = "aiserver.v1.BugBotLinterEvent.Started";
    BugBotLinterEvent_Started.fields = proto3.util.newFieldList(() => []);
    BugBotLinterEvent_LintGenerated = class _BugBotLinterEvent_LintGenerated extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_LintGenerated().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_LintGenerated().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_LintGenerated().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_LintGenerated, a, b2);
      }
    };
    BugBotLinterEvent_LintGenerated.runtime = proto3;
    BugBotLinterEvent_LintGenerated.typeName = "aiserver.v1.BugBotLinterEvent.LintGenerated";
    BugBotLinterEvent_LintGenerated.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_report", kind: "message", T: BugReport }
    ]);
    BugBotLinterEvent_LintDismissed = class _BugBotLinterEvent_LintDismissed extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_LintDismissed().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_LintDismissed().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_LintDismissed().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_LintDismissed, a, b2);
      }
    };
    BugBotLinterEvent_LintDismissed.runtime = proto3;
    BugBotLinterEvent_LintDismissed.typeName = "aiserver.v1.BugBotLinterEvent.LintDismissed";
    BugBotLinterEvent_LintDismissed.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotLinterEvent_UserFeedback = class _BugBotLinterEvent_UserFeedback extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        this.feedback = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_UserFeedback().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_UserFeedback().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_UserFeedback().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_UserFeedback, a, b2);
      }
    };
    BugBotLinterEvent_UserFeedback.runtime = proto3;
    BugBotLinterEvent_UserFeedback.typeName = "aiserver.v1.BugBotLinterEvent.UserFeedback";
    BugBotLinterEvent_UserFeedback.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "feedback",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotLinterEvent_ViewedReport = class _BugBotLinterEvent_ViewedReport extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_ViewedReport().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_ViewedReport().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_ViewedReport().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_ViewedReport, a, b2);
      }
    };
    BugBotLinterEvent_ViewedReport.runtime = proto3;
    BugBotLinterEvent_ViewedReport.typeName = "aiserver.v1.BugBotLinterEvent.ViewedReport";
    BugBotLinterEvent_ViewedReport.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotLinterEvent_UnviewedReport = class _BugBotLinterEvent_UnviewedReport extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_UnviewedReport().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_UnviewedReport().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_UnviewedReport().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_UnviewedReport, a, b2);
      }
    };
    BugBotLinterEvent_UnviewedReport.runtime = proto3;
    BugBotLinterEvent_UnviewedReport.typeName = "aiserver.v1.BugBotLinterEvent.UnviewedReport";
    BugBotLinterEvent_UnviewedReport.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotLinterEvent_NotShownBecauseHeuristic = class _BugBotLinterEvent_NotShownBecauseHeuristic extends Message {
      constructor(data) {
        super();
        this.heuristic = BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotLinterEvent_NotShownBecauseHeuristic().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotLinterEvent_NotShownBecauseHeuristic().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotLinterEvent_NotShownBecauseHeuristic().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotLinterEvent_NotShownBecauseHeuristic, a, b2);
      }
    };
    BugBotLinterEvent_NotShownBecauseHeuristic.runtime = proto3;
    BugBotLinterEvent_NotShownBecauseHeuristic.typeName = "aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic";
    BugBotLinterEvent_NotShownBecauseHeuristic.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "heuristic", kind: "enum", T: proto3.getEnumType(BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic) }
    ]);
    (function(BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2) {
      BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2[BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2[BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2["LINT_OVERLAP"] = 1] = "LINT_OVERLAP";
      BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2[BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic2["LINES_MISMATCH"] = 2] = "LINES_MISMATCH";
    })(BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic || (BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic = {}));
    proto3.util.setEnumType(BugBotLinterEvent_NotShownBecauseHeuristic_Heuristic, "aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [
      { no: 0, name: "HEURISTIC_UNSPECIFIED" },
      { no: 1, name: "HEURISTIC_LINT_OVERLAP" },
      { no: 2, name: "HEURISTIC_LINES_MISMATCH" }
    ]);
    BugBotEvent = class _BugBotEvent extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.eventType = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent, a, b2);
      }
    };
    BugBotEvent.runtime = proto3;
    BugBotEvent.typeName = "aiserver.v1.BugBotEvent";
    BugBotEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "started", kind: "message", T: BugBotEvent_Started, oneof: "event_type" },
      { no: 3, name: "reports_generated", kind: "message", T: BugBotEvent_ReportsGenerated, oneof: "event_type" },
      { no: 4, name: "pressed_fix_in_composer", kind: "message", T: BugBotEvent_PressedFixInComposer, oneof: "event_type" },
      { no: 5, name: "pressed_open_in_editor", kind: "message", T: BugBotEvent_PressedOpenInEditor, oneof: "event_type" },
      { no: 6, name: "viewed_report", kind: "message", T: BugBotEvent_ViewedReport, oneof: "event_type" },
      { no: 7, name: "user_feedback", kind: "message", T: BugBotEvent_UserFeedback, oneof: "event_type" },
      { no: 8, name: "pressed_add_to_chat", kind: "message", T: BugBotEvent_PressedAddToChat, oneof: "event_type" },
      { no: 9, name: "background_interval_started", kind: "message", T: BugBotEvent_BackgroundIntervalStarted, oneof: "event_type" },
      { no: 10, name: "background_interval_ended", kind: "message", T: BugBotEvent_BackgroundIntervalEnded, oneof: "event_type" },
      { no: 11, name: "background_interval_interrupted", kind: "message", T: BugBotEvent_BackgroundIntervalInterrupted, oneof: "event_type" },
      { no: 12, name: "background_interval_errored", kind: "message", T: BugBotEvent_BackgroundIntervalErrored, oneof: "event_type" }
    ]);
    (function(BugBotEvent_BackgroundIntervalInterruptedReason2) {
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["DISABLED"] = 1] = "DISABLED";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["TOO_RECENT"] = 2] = "TOO_RECENT";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["UNVIEWED_BUG_REPORTS"] = 3] = "UNVIEWED_BUG_REPORTS";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["NOT_IN_GIT_REPO"] = 4] = "NOT_IN_GIT_REPO";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH"] = 5] = "DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["NO_GIT_USER"] = 6] = "NO_GIT_USER";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["NO_LAST_COMMIT"] = 7] = "NO_LAST_COMMIT";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["LAST_COMMIT_NOT_MADE_BY_USER"] = 8] = "LAST_COMMIT_NOT_MADE_BY_USER";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["LAST_COMMIT_TOO_OLD"] = 9] = "LAST_COMMIT_TOO_OLD";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["DIFF_TOO_LONG"] = 10] = "DIFF_TOO_LONG";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["DIFF_TOO_SHORT"] = 11] = "DIFF_TOO_SHORT";
      BugBotEvent_BackgroundIntervalInterruptedReason2[BugBotEvent_BackgroundIntervalInterruptedReason2["TELEMETRY_UNHEALTHY"] = 12] = "TELEMETRY_UNHEALTHY";
    })(BugBotEvent_BackgroundIntervalInterruptedReason || (BugBotEvent_BackgroundIntervalInterruptedReason = {}));
    proto3.util.setEnumType(BugBotEvent_BackgroundIntervalInterruptedReason, "aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [
      { no: 0, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_UNSPECIFIED" },
      { no: 1, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DISABLED" },
      { no: 2, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_TOO_RECENT" },
      { no: 3, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_UNVIEWED_BUG_REPORTS" },
      { no: 4, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NOT_IN_GIT_REPO" },
      { no: 5, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH" },
      { no: 6, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NO_GIT_USER" },
      { no: 7, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NO_LAST_COMMIT" },
      { no: 8, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_LAST_COMMIT_NOT_MADE_BY_USER" },
      { no: 9, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_LAST_COMMIT_TOO_OLD" },
      { no: 10, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DIFF_TOO_LONG" },
      { no: 11, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DIFF_TOO_SHORT" },
      { no: 12, name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_TELEMETRY_UNHEALTHY" }
    ]);
    BugBotEvent_Started = class _BugBotEvent_Started extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_Started().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_Started().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_Started().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_Started, a, b2);
      }
    };
    BugBotEvent_Started.runtime = proto3;
    BugBotEvent_Started.typeName = "aiserver.v1.BugBotEvent.Started";
    BugBotEvent_Started.fields = proto3.util.newFieldList(() => []);
    BugBotEvent_ReportsGenerated = class _BugBotEvent_ReportsGenerated extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_ReportsGenerated().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_ReportsGenerated().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_ReportsGenerated().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_ReportsGenerated, a, b2);
      }
    };
    BugBotEvent_ReportsGenerated.runtime = proto3;
    BugBotEvent_ReportsGenerated.typeName = "aiserver.v1.BugBotEvent.ReportsGenerated";
    BugBotEvent_ReportsGenerated.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_reports", kind: "message", T: BugReports }
    ]);
    BugBotEvent_PressedFixInComposer = class _BugBotEvent_PressedFixInComposer extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_PressedFixInComposer().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_PressedFixInComposer().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_PressedFixInComposer().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_PressedFixInComposer, a, b2);
      }
    };
    BugBotEvent_PressedFixInComposer.runtime = proto3;
    BugBotEvent_PressedFixInComposer.typeName = "aiserver.v1.BugBotEvent.PressedFixInComposer";
    BugBotEvent_PressedFixInComposer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotEvent_PressedAddToChat = class _BugBotEvent_PressedAddToChat extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_PressedAddToChat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_PressedAddToChat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_PressedAddToChat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_PressedAddToChat, a, b2);
      }
    };
    BugBotEvent_PressedAddToChat.runtime = proto3;
    BugBotEvent_PressedAddToChat.typeName = "aiserver.v1.BugBotEvent.PressedAddToChat";
    BugBotEvent_PressedAddToChat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotEvent_PressedOpenInEditor = class _BugBotEvent_PressedOpenInEditor extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_PressedOpenInEditor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_PressedOpenInEditor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_PressedOpenInEditor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_PressedOpenInEditor, a, b2);
      }
    };
    BugBotEvent_PressedOpenInEditor.runtime = proto3;
    BugBotEvent_PressedOpenInEditor.typeName = "aiserver.v1.BugBotEvent.PressedOpenInEditor";
    BugBotEvent_PressedOpenInEditor.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_location", kind: "message", T: BugLocation },
      {
        no: 2,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotEvent_ViewedReport = class _BugBotEvent_ViewedReport extends Message {
      constructor(data) {
        super();
        this.secondsViewed = 0;
        this.reportViews = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_ViewedReport().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_ViewedReport().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_ViewedReport().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_ViewedReport, a, b2);
      }
    };
    BugBotEvent_ViewedReport.runtime = proto3;
    BugBotEvent_ViewedReport.typeName = "aiserver.v1.BugBotEvent.ViewedReport";
    BugBotEvent_ViewedReport.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "seconds_viewed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "report_views", kind: "message", T: BugBotEvent_ViewedReport_ReportView, repeated: true }
    ]);
    BugBotEvent_ViewedReport_ReportView = class _BugBotEvent_ViewedReport_ReportView extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        this.viewPercentage = 0;
        this.textPercentage = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_ViewedReport_ReportView().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_ViewedReport_ReportView().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_ViewedReport_ReportView().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_ViewedReport_ReportView, a, b2);
      }
    };
    BugBotEvent_ViewedReport_ReportView.runtime = proto3;
    BugBotEvent_ViewedReport_ReportView.typeName = "aiserver.v1.BugBotEvent.ViewedReport.ReportView";
    BugBotEvent_ViewedReport_ReportView.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "view_percentage",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 3,
        name: "text_percentage",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    BugBotEvent_UserFeedback = class _BugBotEvent_UserFeedback extends Message {
      constructor(data) {
        super();
        this.bugReportId = "";
        this.feedback = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_UserFeedback().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_UserFeedback().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_UserFeedback().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_UserFeedback, a, b2);
      }
    };
    BugBotEvent_UserFeedback.runtime = proto3;
    BugBotEvent_UserFeedback.typeName = "aiserver.v1.BugBotEvent.UserFeedback";
    BugBotEvent_UserFeedback.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_report_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "feedback",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugBotEvent_BackgroundIntervalStarted = class _BugBotEvent_BackgroundIntervalStarted extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_BackgroundIntervalStarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_BackgroundIntervalStarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_BackgroundIntervalStarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalStarted, a, b2);
      }
    };
    BugBotEvent_BackgroundIntervalStarted.runtime = proto3;
    BugBotEvent_BackgroundIntervalStarted.typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalStarted";
    BugBotEvent_BackgroundIntervalStarted.fields = proto3.util.newFieldList(() => []);
    BugBotEvent_BackgroundIntervalEnded = class _BugBotEvent_BackgroundIntervalEnded extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_BackgroundIntervalEnded().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_BackgroundIntervalEnded().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_BackgroundIntervalEnded().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalEnded, a, b2);
      }
    };
    BugBotEvent_BackgroundIntervalEnded.runtime = proto3;
    BugBotEvent_BackgroundIntervalEnded.typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalEnded";
    BugBotEvent_BackgroundIntervalEnded.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BugBotEvent_BackgroundIntervalInterrupted = class _BugBotEvent_BackgroundIntervalInterrupted extends Message {
      constructor(data) {
        super();
        this.reason = BugBotEvent_BackgroundIntervalInterruptedReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_BackgroundIntervalInterrupted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_BackgroundIntervalInterrupted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_BackgroundIntervalInterrupted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalInterrupted, a, b2);
      }
    };
    BugBotEvent_BackgroundIntervalInterrupted.runtime = proto3;
    BugBotEvent_BackgroundIntervalInterrupted.typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted";
    BugBotEvent_BackgroundIntervalInterrupted.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "reason", kind: "enum", T: proto3.getEnumType(BugBotEvent_BackgroundIntervalInterruptedReason) }
    ]);
    BugBotEvent_BackgroundIntervalErrored = class _BugBotEvent_BackgroundIntervalErrored extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotEvent_BackgroundIntervalErrored().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotEvent_BackgroundIntervalErrored().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotEvent_BackgroundIntervalErrored().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotEvent_BackgroundIntervalErrored, a, b2);
      }
    };
    BugBotEvent_BackgroundIntervalErrored.runtime = proto3;
    BugBotEvent_BackgroundIntervalErrored.typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalErrored";
    BugBotEvent_BackgroundIntervalErrored.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AiRequestEvent = class _AiRequestEvent extends Message {
      constructor(data) {
        super();
        this.requestType = AiRequestEvent_RequestType.UNSPECIFIED;
        this.requestId = "";
        this.source = AiRequestEvent_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiRequestEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiRequestEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiRequestEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiRequestEvent, a, b2);
      }
    };
    AiRequestEvent.runtime = proto3;
    AiRequestEvent.typeName = "aiserver.v1.AiRequestEvent";
    AiRequestEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "request_type", kind: "enum", T: proto3.getEnumType(AiRequestEvent_RequestType) },
      {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(AiRequestEvent_Source) }
    ]);
    (function(AiRequestEvent_RequestType2) {
      AiRequestEvent_RequestType2[AiRequestEvent_RequestType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AiRequestEvent_RequestType2[AiRequestEvent_RequestType2["START"] = 1] = "START";
      AiRequestEvent_RequestType2[AiRequestEvent_RequestType2["END"] = 2] = "END";
    })(AiRequestEvent_RequestType || (AiRequestEvent_RequestType = {}));
    proto3.util.setEnumType(AiRequestEvent_RequestType, "aiserver.v1.AiRequestEvent.RequestType", [
      { no: 0, name: "REQUEST_TYPE_UNSPECIFIED" },
      { no: 1, name: "REQUEST_TYPE_START" },
      { no: 2, name: "REQUEST_TYPE_END" }
    ]);
    (function(AiRequestEvent_Source2) {
      AiRequestEvent_Source2[AiRequestEvent_Source2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AiRequestEvent_Source2[AiRequestEvent_Source2["CHAT"] = 1] = "CHAT";
      AiRequestEvent_Source2[AiRequestEvent_Source2["CMDK"] = 2] = "CMDK";
      AiRequestEvent_Source2[AiRequestEvent_Source2["APPLY"] = 3] = "APPLY";
      AiRequestEvent_Source2[AiRequestEvent_Source2["COMPOSER"] = 4] = "COMPOSER";
      AiRequestEvent_Source2[AiRequestEvent_Source2["TASK"] = 5] = "TASK";
      AiRequestEvent_Source2[AiRequestEvent_Source2["CODE_INTERPRETER"] = 6] = "CODE_INTERPRETER";
      AiRequestEvent_Source2[AiRequestEvent_Source2["INTERPRETER_EXECUTION"] = 7] = "INTERPRETER_EXECUTION";
      AiRequestEvent_Source2[AiRequestEvent_Source2["BUGBOT"] = 8] = "BUGBOT";
    })(AiRequestEvent_Source || (AiRequestEvent_Source = {}));
    proto3.util.setEnumType(AiRequestEvent_Source, "aiserver.v1.AiRequestEvent.Source", [
      { no: 0, name: "SOURCE_UNSPECIFIED" },
      { no: 1, name: "SOURCE_CHAT" },
      { no: 2, name: "SOURCE_CMDK" },
      { no: 3, name: "SOURCE_APPLY" },
      { no: 4, name: "SOURCE_COMPOSER" },
      { no: 5, name: "SOURCE_TASK" },
      { no: 6, name: "SOURCE_CODE_INTERPRETER" },
      { no: 7, name: "SOURCE_INTERPRETER_EXECUTION" },
      { no: 8, name: "SOURCE_BUGBOT" }
    ]);
    ModelOpenedEvent = class _ModelOpenedEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelOpenedEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelOpenedEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelOpenedEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelOpenedEvent, a, b2);
      }
    };
    ModelOpenedEvent.runtime = proto3;
    ModelOpenedEvent.typeName = "aiserver.v1.ModelOpenedEvent";
    ModelOpenedEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "maybe_defined_point_in_time_model", kind: "message", T: MaybeDefinedPointInTimeModel }
    ]);
    BackgroundFilesEvent = class _BackgroundFilesEvent extends Message {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundFilesEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundFilesEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundFilesEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundFilesEvent, a, b2);
      }
    };
    BackgroundFilesEvent.runtime = proto3;
    BackgroundFilesEvent.typeName = "aiserver.v1.BackgroundFilesEvent";
    BackgroundFilesEvent.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "files", kind: "message", T: BackgroundFilesEvent_BackgroundFile, repeated: true }
    ]);
    BackgroundFilesEvent_BackgroundFile = class _BackgroundFilesEvent_BackgroundFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.hash = "";
        this.fullPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundFilesEvent_BackgroundFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundFilesEvent_BackgroundFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundFilesEvent_BackgroundFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundFilesEvent_BackgroundFile, a, b2);
      }
    };
    BackgroundFilesEvent_BackgroundFile.runtime = proto3;
    BackgroundFilesEvent_BackgroundFile.typeName = "aiserver.v1.BackgroundFilesEvent.BackgroundFile";
    BackgroundFilesEvent_BackgroundFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "full_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ScrollEvent = class _ScrollEvent extends Message {
      constructor(data) {
        super();
        this.visibleRanges = [];
        this.editorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ScrollEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ScrollEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ScrollEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScrollEvent, a, b2);
      }
    };
    ScrollEvent.runtime = proto3;
    ScrollEvent.typeName = "aiserver.v1.ScrollEvent";
    ScrollEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "visible_ranges", kind: "message", T: IRange, repeated: true },
      {
        no: 3,
        name: "editor_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditorCloseEvent = class _EditorCloseEvent extends Message {
      constructor(data) {
        super();
        this.editorId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EditorCloseEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EditorCloseEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EditorCloseEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditorCloseEvent, a, b2);
      }
    };
    EditorCloseEvent.runtime = proto3;
    EditorCloseEvent.typeName = "aiserver.v1.EditorCloseEvent";
    EditorCloseEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "editor_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TabCloseEvent = class _TabCloseEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TabCloseEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TabCloseEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TabCloseEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TabCloseEvent, a, b2);
      }
    };
    TabCloseEvent.runtime = proto3;
    TabCloseEvent.typeName = "aiserver.v1.TabCloseEvent";
    TabCloseEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: MaybeDefinedPointInTimeModel }
    ]);
    ModelAddedEvent = class _ModelAddedEvent extends Message {
      constructor(data) {
        super();
        this.fullUri = "";
        this.modelId = "";
        this.uriScheme = "";
        this.isTooLargeForSyncing = false;
        this.isTooLargeForTokenization = false;
        this.isTooLargeForHeapOperation = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelAddedEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelAddedEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelAddedEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelAddedEvent, a, b2);
      }
    };
    ModelAddedEvent.runtime = proto3;
    ModelAddedEvent.typeName = "aiserver.v1.ModelAddedEvent";
    ModelAddedEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: MaybeDefinedPointInTimeModel },
      {
        no: 2,
        name: "full_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "uri_scheme",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "is_too_large_for_syncing",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "is_too_large_for_tokenization",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "is_too_large_for_heap_operation",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AnythingQuickAccessItem = class _AnythingQuickAccessItem extends Message {
      constructor(data) {
        super();
        this.item = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnythingQuickAccessItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnythingQuickAccessItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnythingQuickAccessItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnythingQuickAccessItem, a, b2);
      }
    };
    AnythingQuickAccessItem.runtime = proto3;
    AnythingQuickAccessItem.typeName = "aiserver.v1.AnythingQuickAccessItem";
    AnythingQuickAccessItem.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "resource", kind: "message", T: AnythingQuickAccessItem_Resource, oneof: "item" },
      { no: 2, name: "separator", kind: "scalar", T: 9, oneof: "item" },
      { no: 3, name: "section", kind: "scalar", T: 9, oneof: "item" }
    ]);
    AnythingQuickAccessItem_Resource = class _AnythingQuickAccessItem_Resource extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnythingQuickAccessItem_Resource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnythingQuickAccessItem_Resource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnythingQuickAccessItem_Resource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnythingQuickAccessItem_Resource, a, b2);
      }
    };
    AnythingQuickAccessItem_Resource.runtime = proto3;
    AnythingQuickAccessItem_Resource.typeName = "aiserver.v1.AnythingQuickAccessItem.Resource";
    AnythingQuickAccessItem_Resource.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model", kind: "message", T: PointInTimeModel, opt: true },
      { no: 2, name: "range", kind: "message", T: IRange, opt: true },
      { no: 3, name: "uri", kind: "scalar", T: 9, opt: true }
    ]);
    AnythingQuickAccessSelectionEvent = class _AnythingQuickAccessSelectionEvent extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.items = [];
        this.selectedIndices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnythingQuickAccessSelectionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnythingQuickAccessSelectionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnythingQuickAccessSelectionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnythingQuickAccessSelectionEvent, a, b2);
      }
    };
    AnythingQuickAccessSelectionEvent.runtime = proto3;
    AnythingQuickAccessSelectionEvent.typeName = "aiserver.v1.AnythingQuickAccessSelectionEvent";
    AnythingQuickAccessSelectionEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "items", kind: "message", T: AnythingQuickAccessItem, repeated: true },
      { no: 3, name: "selected_indices", kind: "scalar", T: 5, repeated: true }
    ]);
    LspSuggestionEvent = class _LspSuggestionEvent extends Message {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSuggestionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSuggestionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSuggestionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSuggestionEvent, a, b2);
      }
    };
    LspSuggestionEvent.runtime = proto3;
    LspSuggestionEvent.typeName = "aiserver.v1.LspSuggestionEvent";
    LspSuggestionEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestions", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "request_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "editor_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "point_in_time_model", kind: "message", T: PointInTimeModel }
    ]);
    CppSessionEvent = class _CppSessionEvent extends Message {
      constructor(data) {
        super();
        this.event = { case: void 0 };
        this.performanceNowTimestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppSessionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppSessionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppSessionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppSessionEvent, a, b2);
      }
    };
    CppSessionEvent.runtime = proto3;
    CppSessionEvent.typeName = "aiserver.v1.CppSessionEvent";
    CppSessionEvent.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "accept_event", kind: "message", T: CppAcceptEventNew, oneof: "event" },
      { no: 3, name: "reject_event", kind: "message", T: CppRejectEventNew, oneof: "event" },
      { no: 4, name: "manual_trigger_event", kind: "message", T: CppManualTriggerEventNew, oneof: "event" },
      { no: 6, name: "stopped_tracking_model_event", kind: "message", T: CppStoppedTrackingModelEvent, oneof: "event" },
      { no: 7, name: "suggest_event", kind: "message", T: CppSuggestEvent, oneof: "event" },
      { no: 8, name: "linter_error_event", kind: "message", T: CppLinterErrorEvent, oneof: "event" },
      { no: 9, name: "debounced_cursor_movement_event", kind: "message", T: CppDebouncedCursorMovementEvent, oneof: "event" },
      { no: 10, name: "editor_changed_event", kind: "message", T: CppEditorChangedEvent, oneof: "event" },
      { no: 11, name: "copy_event", kind: "message", T: CppCopyEvent, oneof: "event" },
      { no: 13, name: "quick_action_event", kind: "message", T: CppChangeQuickActionEvent, oneof: "event" },
      { no: 14, name: "quick_action_fire_event", kind: "message", T: CppQuickActionFireEvent, oneof: "event" },
      { no: 15, name: "model_opened_event", kind: "message", T: ModelOpenedEvent, oneof: "event" },
      { no: 17, name: "cmd_k_event", kind: "message", T: CmdKEvent, oneof: "event" },
      { no: 18, name: "chat_event", kind: "message", T: ChatEvent, oneof: "event" },
      { no: 19, name: "ai_event", kind: "message", T: AiRequestEvent, oneof: "event" },
      { no: 21, name: "scroll_event", kind: "message", T: ScrollEvent, oneof: "event" },
      { no: 22, name: "editor_close_event", kind: "message", T: EditorCloseEvent, oneof: "event" },
      { no: 23, name: "tab_close_event", kind: "message", T: TabCloseEvent, oneof: "event" },
      { no: 33, name: "model_added_event", kind: "message", T: ModelAddedEvent, oneof: "event" },
      { no: 26, name: "partial_accept_event", kind: "message", T: CppPartialAcceptEvent, oneof: "event" },
      { no: 27, name: "accept_cursor_prediction_event", kind: "message", T: AcceptCursorPredictionEvent, oneof: "event" },
      { no: 28, name: "reject_cursor_prediction_event", kind: "message", T: RejectCursorPredictionEvent, oneof: "event" },
      { no: 29, name: "suggest_cursor_prediction_event", kind: "message", T: SuggestCursorPredictionEvent, oneof: "event" },
      { no: 30, name: "cpp_trigger_event", kind: "message", T: CppTriggerEvent, oneof: "event" },
      { no: 31, name: "finished_cpp_generation_event", kind: "message", T: FinishedCppGenerationEvent, oneof: "event" },
      { no: 32, name: "bug_bot_event", kind: "message", T: BugBotEvent, oneof: "event" },
      { no: 34, name: "bug_bot_linter_event", kind: "message", T: BugBotLinterEvent, oneof: "event" },
      { no: 35, name: "anything_quick_access_selection_event", kind: "message", T: AnythingQuickAccessSelectionEvent, oneof: "event" },
      { no: 36, name: "lsp_suggestion_event", kind: "message", T: LspSuggestionEvent, oneof: "event" },
      { no: 37, name: "ntp_event", kind: "message", T: NtpEvent, oneof: "event" },
      { no: 38, name: "repo_event", kind: "message", T: RepoEvent, oneof: "event" },
      { no: 39, name: "git_event", kind: "message", T: GitEvent, oneof: "event" },
      { no: 40, name: "tool_call_event", kind: "message", T: ToolCallEvent, oneof: "event" },
      { no: 46, name: "before_ai_edit_event", kind: "message", T: BeforeAiEditEvent, oneof: "event" },
      { no: 47, name: "search_event", kind: "message", T: SearchEvent, oneof: "event" },
      { no: 48, name: "terminal_event", kind: "message", T: TerminalEvent, oneof: "event" },
      { no: 49, name: "worktree_event", kind: "message", T: WorktreeEvent, oneof: "event" },
      { no: 50, name: "review_changes_opened_event", kind: "message", T: ReviewChangesOpenedEvent, oneof: "event" },
      { no: 51, name: "browser_event", kind: "message", T: BrowserEvent, oneof: "event" },
      { no: 16, name: "background_files_event", kind: "message", T: BackgroundFilesEvent, oneof: "event" },
      {
        no: 5,
        name: "performance_now_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 25, name: "performance_time_origin", kind: "scalar", T: 1, opt: true },
      { no: 41, name: "global_index", kind: "scalar", T: 3, opt: true },
      { no: 42, name: "performance_now_flush_time", kind: "scalar", T: 1, opt: true },
      { no: 43, name: "event_index", kind: "scalar", T: 5, opt: true },
      { no: 44, name: "flush_index", kind: "scalar", T: 5, opt: true },
      { no: 45, name: "global_index_v2", kind: "scalar", T: 5, opt: true }
    ]);
    BeforeAiEditEvent = class _BeforeAiEditEvent extends Message {
      constructor(data) {
        super();
        this.model = { case: void 0 };
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BeforeAiEditEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BeforeAiEditEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BeforeAiEditEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BeforeAiEditEvent, a, b2);
      }
    };
    BeforeAiEditEvent.runtime = proto3;
    BeforeAiEditEvent.typeName = "aiserver.v1.BeforeAiEditEvent";
    BeforeAiEditEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel, oneof: "model" },
      { no: 5, name: "relative_workspace_path", kind: "scalar", T: 9, oneof: "model" },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "request_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "tool_name", kind: "scalar", T: 9, opt: true }
    ]);
    CppAppendRequest = class _CppAppendRequest extends Message {
      constructor(data) {
        super();
        this.changes = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppAppendRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppAppendRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppAppendRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAppendRequest, a, b2);
      }
    };
    CppAppendRequest.runtime = proto3;
    CppAppendRequest.typeName = "aiserver.v1.CppAppendRequest";
    CppAppendRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "changes",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    CppAppendResponse = class _CppAppendResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppAppendResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppAppendResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppAppendResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAppendResponse, a, b2);
      }
    };
    CppAppendResponse.runtime = proto3;
    CppAppendResponse.typeName = "aiserver.v1.CppAppendResponse";
    CppAppendResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    EditHistoryAppendChangesRequest = class _EditHistoryAppendChangesRequest extends Message {
      constructor(data) {
        super();
        this.sessionId = "";
        this.modelUuid = "";
        this.relativePath = "";
        this.uri = "";
        this.clientVersion = "";
        this.changes = [];
        this.sessionEvents = [];
        this.modelChangesMayBeOutOfOrder = false;
        this.privacyModeStatus = EditHistoryAppendChangesRequest_PrivacyModeStatus.UNSPECIFIED;
        this.events = [];
        this.timeOrigin = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EditHistoryAppendChangesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EditHistoryAppendChangesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EditHistoryAppendChangesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditHistoryAppendChangesRequest, a, b2);
      }
    };
    EditHistoryAppendChangesRequest.runtime = proto3;
    EditHistoryAppendChangesRequest.typeName = "aiserver.v1.EditHistoryAppendChangesRequest";
    EditHistoryAppendChangesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "starting_model_value", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "starting_model_version", kind: "scalar", T: 5, opt: true },
      {
        no: 5,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 14,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "client_version",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "client_commit", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "changes", kind: "message", T: ModelChange, repeated: true },
      { no: 9, name: "session_events", kind: "message", T: CppSessionEvent, repeated: true },
      {
        no: 11,
        name: "model_changes_may_be_out_of_order",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "privacy_mode_status", kind: "enum", T: proto3.getEnumType(EditHistoryAppendChangesRequest_PrivacyModeStatus) },
      { no: 7, name: "events", kind: "message", T: CppHistoryAppendEvent, repeated: true },
      {
        no: 13,
        name: "time_origin",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    (function(EditHistoryAppendChangesRequest_PrivacyModeStatus2) {
      EditHistoryAppendChangesRequest_PrivacyModeStatus2[EditHistoryAppendChangesRequest_PrivacyModeStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EditHistoryAppendChangesRequest_PrivacyModeStatus2[EditHistoryAppendChangesRequest_PrivacyModeStatus2["PRIVACY_ENABLED"] = 1] = "PRIVACY_ENABLED";
      EditHistoryAppendChangesRequest_PrivacyModeStatus2[EditHistoryAppendChangesRequest_PrivacyModeStatus2["IMPLICIT_NO_PRIVACY"] = 2] = "IMPLICIT_NO_PRIVACY";
      EditHistoryAppendChangesRequest_PrivacyModeStatus2[EditHistoryAppendChangesRequest_PrivacyModeStatus2["EXPLICIT_NO_PRIVACY"] = 3] = "EXPLICIT_NO_PRIVACY";
    })(EditHistoryAppendChangesRequest_PrivacyModeStatus || (EditHistoryAppendChangesRequest_PrivacyModeStatus = {}));
    proto3.util.setEnumType(EditHistoryAppendChangesRequest_PrivacyModeStatus, "aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus", [
      { no: 0, name: "PRIVACY_MODE_STATUS_UNSPECIFIED" },
      { no: 1, name: "PRIVACY_MODE_STATUS_PRIVACY_ENABLED" },
      { no: 2, name: "PRIVACY_MODE_STATUS_IMPLICIT_NO_PRIVACY" },
      { no: 3, name: "PRIVACY_MODE_STATUS_EXPLICIT_NO_PRIVACY" }
    ]);
    EditHistoryAppendChangesResponse = class _EditHistoryAppendChangesResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EditHistoryAppendChangesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EditHistoryAppendChangesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EditHistoryAppendChangesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditHistoryAppendChangesResponse, a, b2);
      }
    };
    EditHistoryAppendChangesResponse.runtime = proto3;
    EditHistoryAppendChangesResponse.typeName = "aiserver.v1.EditHistoryAppendChangesResponse";
    EditHistoryAppendChangesResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CppEditHistoryStatusRequest = class _CppEditHistoryStatusRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppEditHistoryStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppEditHistoryStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppEditHistoryStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppEditHistoryStatusRequest, a, b2);
      }
    };
    CppEditHistoryStatusRequest.runtime = proto3;
    CppEditHistoryStatusRequest.typeName = "aiserver.v1.CppEditHistoryStatusRequest";
    CppEditHistoryStatusRequest.fields = proto3.util.newFieldList(() => []);
    CppEditHistoryStatusResponse = class _CppEditHistoryStatusResponse extends Message {
      constructor(data) {
        super();
        this.on = false;
        this.onlyIfExplicit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppEditHistoryStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppEditHistoryStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppEditHistoryStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppEditHistoryStatusResponse, a, b2);
      }
    };
    CppEditHistoryStatusResponse.runtime = proto3;
    CppEditHistoryStatusResponse.typeName = "aiserver.v1.CppEditHistoryStatusResponse";
    CppEditHistoryStatusResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "on",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "only_if_explicit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StartingModel = class _StartingModel extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.startingContents = "";
        this.beforeStartModelChanges = [];
        this.clientVersion = "";
        this.modelUuid = "";
        this.sessionId = "";
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartingModel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartingModel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartingModel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartingModel, a, b2);
      }
    };
    StartingModel.runtime = proto3;
    StartingModel.typeName = "aiserver.v1.StartingModel";
    StartingModel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "starting_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "starting_model_version", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "before_start_model_changes", kind: "message", T: ModelChange, repeated: true },
      {
        no: 5,
        name: "client_version",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "client_commit", kind: "scalar", T: 9, opt: true },
      {
        no: 7,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BlockDiffPatch = class _BlockDiffPatch extends Message {
      constructor(data) {
        super();
        this.changes = [];
        this.relativePath = "";
        this.modelUuid = "";
        this.startFromChangeIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BlockDiffPatch().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BlockDiffPatch().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BlockDiffPatch().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlockDiffPatch, a, b2);
      }
    };
    BlockDiffPatch.runtime = proto3;
    BlockDiffPatch.typeName = "aiserver.v1.BlockDiffPatch";
    BlockDiffPatch.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "start_model_window", kind: "message", T: BlockDiffPatch_ModelWindow },
      { no: 3, name: "changes", kind: "message", T: BlockDiffPatch_Change, repeated: true },
      {
        no: 4,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "start_from_change_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    BlockDiffPatch_Change = class _BlockDiffPatch_Change extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BlockDiffPatch_Change().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BlockDiffPatch_Change().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BlockDiffPatch_Change().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlockDiffPatch_Change, a, b2);
      }
    };
    BlockDiffPatch_Change.runtime = proto3;
    BlockDiffPatch_Change.typeName = "aiserver.v1.BlockDiffPatch.Change";
    BlockDiffPatch_Change.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: IRange }
    ]);
    BlockDiffPatch_ModelWindow = class _BlockDiffPatch_ModelWindow extends Message {
      constructor(data) {
        super();
        this.lines = [];
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BlockDiffPatch_ModelWindow().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BlockDiffPatch_ModelWindow().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BlockDiffPatch_ModelWindow().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlockDiffPatch_ModelWindow, a, b2);
      }
    };
    BlockDiffPatch_ModelWindow.runtime = proto3;
    BlockDiffPatch_ModelWindow.typeName = "aiserver.v1.BlockDiffPatch.ModelWindow";
    BlockDiffPatch_ModelWindow.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "end_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CppHistoryAppendEvent = class _CppHistoryAppendEvent extends Message {
      constructor(data) {
        super();
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppHistoryAppendEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppHistoryAppendEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppHistoryAppendEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppHistoryAppendEvent, a, b2);
      }
    };
    CppHistoryAppendEvent.runtime = proto3;
    CppHistoryAppendEvent.typeName = "aiserver.v1.CppHistoryAppendEvent";
    CppHistoryAppendEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_change", kind: "message", T: ModelChange, oneof: "event" },
      { no: 2, name: "accept_event", kind: "message", T: CppAcceptEvent, oneof: "event" },
      { no: 3, name: "reject_event", kind: "message", T: CppRejectEvent, oneof: "event" },
      { no: 4, name: "manual_trigger_event", kind: "message", T: CppManualTriggerEvent, oneof: "event" },
      { no: 10, name: "final_model_hash", kind: "scalar", T: 9, opt: true }
    ]);
    CppManualTriggerEvent = class _CppManualTriggerEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppManualTriggerEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppManualTriggerEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppManualTriggerEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppManualTriggerEvent, a, b2);
      }
    };
    CppManualTriggerEvent.runtime = proto3;
    CppManualTriggerEvent.typeName = "aiserver.v1.CppManualTriggerEvent";
    CppManualTriggerEvent.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "position", kind: "message", T: CursorPosition }
    ]);
    CppAcceptEvent = class _CppAcceptEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppAcceptEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppAcceptEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppAcceptEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppAcceptEvent, a, b2);
      }
    };
    CppAcceptEvent.runtime = proto3;
    CppAcceptEvent.typeName = "aiserver.v1.CppAcceptEvent";
    CppAcceptEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_suggestion", kind: "message", T: CppSuggestion }
    ]);
    CppRejectEvent = class _CppRejectEvent extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppRejectEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppRejectEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppRejectEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppRejectEvent, a, b2);
      }
    };
    CppRejectEvent.runtime = proto3;
    CppRejectEvent.typeName = "aiserver.v1.CppRejectEvent";
    CppRejectEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_suggestion", kind: "message", T: CppSuggestion }
    ]);
    CppSuggestion = class _CppSuggestion extends Message {
      constructor(data) {
        super();
        this.suggestionText = "";
        this.seen = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppSuggestion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppSuggestion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppSuggestion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppSuggestion, a, b2);
      }
    };
    CppSuggestion.runtime = proto3;
    CppSuggestion.typeName = "aiserver.v1.CppSuggestion";
    CppSuggestion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "suggestion_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: IRange },
      {
        no: 5,
        name: "seen",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "editor_selection_before_peek", kind: "message", T: SelectionWithOrientation },
      { no: 7, name: "binding_id", kind: "scalar", T: 9, opt: true }
    ]);
    ModelWithHistory = class _ModelWithHistory extends Message {
      constructor(data) {
        super();
        this.changes = [];
        this.modelUuid = "";
        this.numCorrectChanges = 0;
        this.numUnvalidatedChanges = 0;
        this.numIncorrectChanges = 0;
        this.beforeStartModelChanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelWithHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelWithHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelWithHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelWithHistory, a, b2);
      }
    };
    ModelWithHistory.runtime = proto3;
    ModelWithHistory.typeName = "aiserver.v1.ModelWithHistory";
    ModelWithHistory.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "changes", kind: "message", T: ModelChange, repeated: true },
      {
        no: 2,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "starting_model", kind: "message", T: StartingModel },
      {
        no: 4,
        name: "num_correct_changes",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "num_unvalidated_changes",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "num_incorrect_changes",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 7, name: "before_start_model_changes", kind: "message", T: ModelChange, repeated: true },
      { no: 8, name: "starting_performance_now_timestamp", kind: "scalar", T: 1, opt: true }
    ]);
    CppTimelineEvent = class _CppTimelineEvent extends Message {
      constructor(data) {
        super();
        this.timestamp = 0;
        this.v = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppTimelineEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppTimelineEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppTimelineEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppTimelineEvent, a, b2);
      }
    };
    CppTimelineEvent.runtime = proto3;
    CppTimelineEvent.typeName = "aiserver.v1.CppTimelineEvent";
    CppTimelineEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 2, name: "event", kind: "message", T: CppSessionEvent, oneof: "v" },
      { no: 3, name: "change", kind: "message", T: CppTimelineEvent_Change, oneof: "v" }
    ]);
    CppTimelineEvent_Change = class _CppTimelineEvent_Change extends Message {
      constructor(data) {
        super();
        this.modelUuid = "";
        this.changeIndex = 0;
        this.status = CppTimelineEvent_Change_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CppTimelineEvent_Change().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CppTimelineEvent_Change().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CppTimelineEvent_Change().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CppTimelineEvent_Change, a, b2);
      }
    };
    CppTimelineEvent_Change.runtime = proto3;
    CppTimelineEvent_Change.typeName = "aiserver.v1.CppTimelineEvent.Change";
    CppTimelineEvent_Change.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "change_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "change", kind: "message", T: ModelChange },
      { no: 4, name: "status", kind: "enum", T: proto3.getEnumType(CppTimelineEvent_Change_Status) }
    ]);
    (function(CppTimelineEvent_Change_Status2) {
      CppTimelineEvent_Change_Status2[CppTimelineEvent_Change_Status2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CppTimelineEvent_Change_Status2[CppTimelineEvent_Change_Status2["CORRECT"] = 1] = "CORRECT";
      CppTimelineEvent_Change_Status2[CppTimelineEvent_Change_Status2["UNVALIDATED"] = 2] = "UNVALIDATED";
      CppTimelineEvent_Change_Status2[CppTimelineEvent_Change_Status2["INCORRECT"] = 3] = "INCORRECT";
    })(CppTimelineEvent_Change_Status || (CppTimelineEvent_Change_Status = {}));
    proto3.util.setEnumType(CppTimelineEvent_Change_Status, "aiserver.v1.CppTimelineEvent.Change.Status", [
      { no: 0, name: "STATUS_UNSPECIFIED" },
      { no: 1, name: "STATUS_CORRECT" },
      { no: 2, name: "STATUS_UNVALIDATED" },
      { no: 3, name: "STATUS_INCORRECT" }
    ]);
    TerminalEvent = class _TerminalEvent extends Message {
      constructor(data) {
        super();
        this.uri = "";
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TerminalEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TerminalEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TerminalEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent, a, b2);
      }
    };
    TerminalEvent.runtime = proto3;
    TerminalEvent.typeName = "aiserver.v1.TerminalEvent";
    TerminalEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "create", kind: "message", T: TerminalEvent_Create, oneof: "event" },
      { no: 3, name: "exit", kind: "message", T: TerminalEvent_Exit, oneof: "event" },
      { no: 4, name: "command_start", kind: "message", T: TerminalEvent_CommandStart, oneof: "event" },
      { no: 5, name: "command_finish", kind: "message", T: TerminalEvent_CommandFinish, oneof: "event" }
    ]);
    TerminalEvent_Create = class _TerminalEvent_Create extends Message {
      constructor(data) {
        super();
        this.isRemote = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TerminalEvent_Create().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TerminalEvent_Create().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TerminalEvent_Create().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_Create, a, b2);
      }
    };
    TerminalEvent_Create.runtime = proto3;
    TerminalEvent_Create.typeName = "aiserver.v1.TerminalEvent.Create";
    TerminalEvent_Create.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_remote",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TerminalEvent_Exit = class _TerminalEvent_Exit extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TerminalEvent_Exit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TerminalEvent_Exit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TerminalEvent_Exit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_Exit, a, b2);
      }
    };
    TerminalEvent_Exit.runtime = proto3;
    TerminalEvent_Exit.typeName = "aiserver.v1.TerminalEvent.Exit";
    TerminalEvent_Exit.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "exit_code", kind: "scalar", T: 5, opt: true }
    ]);
    TerminalEvent_CommandStart = class _TerminalEvent_CommandStart extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TerminalEvent_CommandStart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TerminalEvent_CommandStart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TerminalEvent_CommandStart().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_CommandStart, a, b2);
      }
    };
    TerminalEvent_CommandStart.runtime = proto3;
    TerminalEvent_CommandStart.typeName = "aiserver.v1.TerminalEvent.CommandStart";
    TerminalEvent_CommandStart.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "cwd", kind: "scalar", T: 9, opt: true }
    ]);
    TerminalEvent_CommandFinish = class _TerminalEvent_CommandFinish extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TerminalEvent_CommandFinish().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TerminalEvent_CommandFinish().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TerminalEvent_CommandFinish().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalEvent_CommandFinish, a, b2);
      }
    };
    TerminalEvent_CommandFinish.runtime = proto3;
    TerminalEvent_CommandFinish.typeName = "aiserver.v1.TerminalEvent.CommandFinish";
    TerminalEvent_CommandFinish.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "point_in_time_model", kind: "message", T: PointInTimeModel },
      { no: 2, name: "exit_code", kind: "scalar", T: 5, opt: true }
    ]);
    BrowserEvent = class _BrowserEvent extends Message {
      constructor(data) {
        super();
        this.viewId = "";
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BrowserEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BrowserEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BrowserEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent, a, b2);
      }
    };
    BrowserEvent.runtime = proto3;
    BrowserEvent.typeName = "aiserver.v1.BrowserEvent";
    BrowserEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "view_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "tab_created", kind: "message", T: BrowserEvent_TabCreated, oneof: "event" },
      { no: 3, name: "tab_closed", kind: "message", T: BrowserEvent_TabClosed, oneof: "event" },
      { no: 4, name: "navigation", kind: "message", T: BrowserEvent_Navigation, oneof: "event" },
      { no: 5, name: "tool_action", kind: "message", T: BrowserEvent_ToolAction, oneof: "event" }
    ]);
    BrowserEvent_TabCreated = class _BrowserEvent_TabCreated extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BrowserEvent_TabCreated().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BrowserEvent_TabCreated().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BrowserEvent_TabCreated().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_TabCreated, a, b2);
      }
    };
    BrowserEvent_TabCreated.runtime = proto3;
    BrowserEvent_TabCreated.typeName = "aiserver.v1.BrowserEvent.TabCreated";
    BrowserEvent_TabCreated.fields = proto3.util.newFieldList(() => []);
    BrowserEvent_TabClosed = class _BrowserEvent_TabClosed extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BrowserEvent_TabClosed().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BrowserEvent_TabClosed().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BrowserEvent_TabClosed().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_TabClosed, a, b2);
      }
    };
    BrowserEvent_TabClosed.runtime = proto3;
    BrowserEvent_TabClosed.typeName = "aiserver.v1.BrowserEvent.TabClosed";
    BrowserEvent_TabClosed.fields = proto3.util.newFieldList(() => []);
    BrowserEvent_Navigation = class _BrowserEvent_Navigation extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BrowserEvent_Navigation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BrowserEvent_Navigation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BrowserEvent_Navigation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_Navigation, a, b2);
      }
    };
    BrowserEvent_Navigation.runtime = proto3;
    BrowserEvent_Navigation.typeName = "aiserver.v1.BrowserEvent.Navigation";
    BrowserEvent_Navigation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "title", kind: "scalar", T: 9, opt: true }
    ]);
    BrowserEvent_ToolAction = class _BrowserEvent_ToolAction extends Message {
      constructor(data) {
        super();
        this.toolName = "";
        this.argsJson = "";
        this.source = BrowserEvent_ToolAction_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BrowserEvent_ToolAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BrowserEvent_ToolAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BrowserEvent_ToolAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BrowserEvent_ToolAction, a, b2);
      }
    };
    BrowserEvent_ToolAction.runtime = proto3;
    BrowserEvent_ToolAction.typeName = "aiserver.v1.BrowserEvent.ToolAction";
    BrowserEvent_ToolAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "args_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "success", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "post_snapshot_yaml", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "post_url", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "post_title", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "source", kind: "enum", T: proto3.getEnumType(BrowserEvent_ToolAction_Source) }
    ]);
    (function(BrowserEvent_ToolAction_Source2) {
      BrowserEvent_ToolAction_Source2[BrowserEvent_ToolAction_Source2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BrowserEvent_ToolAction_Source2[BrowserEvent_ToolAction_Source2["MCP_TOOL"] = 1] = "MCP_TOOL";
      BrowserEvent_ToolAction_Source2[BrowserEvent_ToolAction_Source2["MANUAL_USER"] = 2] = "MANUAL_USER";
    })(BrowserEvent_ToolAction_Source || (BrowserEvent_ToolAction_Source = {}));
    proto3.util.setEnumType(BrowserEvent_ToolAction_Source, "aiserver.v1.BrowserEvent.ToolAction.Source", [
      { no: 0, name: "SOURCE_UNSPECIFIED" },
      { no: 1, name: "SOURCE_MCP_TOOL" },
      { no: 2, name: "SOURCE_MANUAL_USER" }
    ]);
    NtpEvent = class _NtpEvent extends Message {
      constructor(data) {
        super();
        this.originateTimestamp = 0;
        this.receiveTimestamp = 0;
        this.transmitTimestamp = 0;
        this.destinationTimestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NtpEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NtpEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NtpEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NtpEvent, a, b2);
      }
    };
    NtpEvent.runtime = proto3;
    NtpEvent.typeName = "aiserver.v1.NtpEvent";
    NtpEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "originate_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 2,
        name: "receive_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 3,
        name: "transmit_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 4,
        name: "destination_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    RepoEvent = class _RepoEvent extends Message {
      constructor(data) {
        super();
        this.repoOwner = "";
        this.repoName = "";
        this.eventType = RepoEvent_Type.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RepoEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RepoEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RepoEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoEvent, a, b2);
      }
    };
    RepoEvent.runtime = proto3;
    RepoEvent.typeName = "aiserver.v1.RepoEvent";
    RepoEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "event_type", kind: "enum", T: proto3.getEnumType(RepoEvent_Type) }
    ]);
    (function(RepoEvent_Type2) {
      RepoEvent_Type2[RepoEvent_Type2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RepoEvent_Type2[RepoEvent_Type2["SYNCED"] = 1] = "SYNCED";
      RepoEvent_Type2[RepoEvent_Type2["LOADING"] = 2] = "LOADING";
      RepoEvent_Type2[RepoEvent_Type2["INDEXING_SETUP"] = 3] = "INDEXING_SETUP";
      RepoEvent_Type2[RepoEvent_Type2["INDEXING_INIT_FROM_SIMILAR_CODEBASE"] = 4] = "INDEXING_INIT_FROM_SIMILAR_CODEBASE";
      RepoEvent_Type2[RepoEvent_Type2["PAUSED"] = 5] = "PAUSED";
      RepoEvent_Type2[RepoEvent_Type2["INDEXING"] = 6] = "INDEXING";
      RepoEvent_Type2[RepoEvent_Type2["ERROR"] = 7] = "ERROR";
      RepoEvent_Type2[RepoEvent_Type2["NOT_AUTO_INDEXING"] = 8] = "NOT_AUTO_INDEXING";
      RepoEvent_Type2[RepoEvent_Type2["NOT_INDEXED"] = 9] = "NOT_INDEXED";
    })(RepoEvent_Type || (RepoEvent_Type = {}));
    proto3.util.setEnumType(RepoEvent_Type, "aiserver.v1.RepoEvent.Type", [
      { no: 0, name: "TYPE_UNSPECIFIED" },
      { no: 1, name: "TYPE_SYNCED" },
      { no: 2, name: "TYPE_LOADING" },
      { no: 3, name: "TYPE_INDEXING_SETUP" },
      { no: 4, name: "TYPE_INDEXING_INIT_FROM_SIMILAR_CODEBASE" },
      { no: 5, name: "TYPE_PAUSED" },
      { no: 6, name: "TYPE_INDEXING" },
      { no: 7, name: "TYPE_ERROR" },
      { no: 8, name: "TYPE_NOT_AUTO_INDEXING" },
      { no: 9, name: "TYPE_NOT_INDEXED" }
    ]);
    GitEvent = class _GitEvent extends Message {
      constructor(data) {
        super();
        this.operationType = GitEvent_OperationType.UNSPECIFIED;
        this.repositoryPath = "";
        this.operationSuccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitEvent, a, b2);
      }
    };
    GitEvent.runtime = proto3;
    GitEvent.typeName = "aiserver.v1.GitEvent";
    GitEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "operation_type", kind: "enum", T: proto3.getEnumType(GitEvent_OperationType) },
      {
        no: 2,
        name: "repository_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "operation_success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "error_message", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "is_default_branch", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "default_branch_name", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "commit_hash", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "previous_commit_hash", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "remote_url", kind: "scalar", T: 9, opt: true }
    ]);
    (function(GitEvent_OperationType2) {
      GitEvent_OperationType2[GitEvent_OperationType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GitEvent_OperationType2[GitEvent_OperationType2["COMMIT"] = 1] = "COMMIT";
      GitEvent_OperationType2[GitEvent_OperationType2["CHECKOUT"] = 2] = "CHECKOUT";
      GitEvent_OperationType2[GitEvent_OperationType2["PULL"] = 3] = "PULL";
      GitEvent_OperationType2[GitEvent_OperationType2["FETCH"] = 4] = "FETCH";
      GitEvent_OperationType2[GitEvent_OperationType2["MERGE"] = 5] = "MERGE";
      GitEvent_OperationType2[GitEvent_OperationType2["REBASE"] = 6] = "REBASE";
      GitEvent_OperationType2[GitEvent_OperationType2["STASH"] = 7] = "STASH";
      GitEvent_OperationType2[GitEvent_OperationType2["BRANCH"] = 8] = "BRANCH";
      GitEvent_OperationType2[GitEvent_OperationType2["TAG"] = 9] = "TAG";
    })(GitEvent_OperationType || (GitEvent_OperationType = {}));
    proto3.util.setEnumType(GitEvent_OperationType, "aiserver.v1.GitEvent.OperationType", [
      { no: 0, name: "OPERATION_TYPE_UNSPECIFIED" },
      { no: 1, name: "OPERATION_TYPE_COMMIT" },
      { no: 2, name: "OPERATION_TYPE_CHECKOUT" },
      { no: 3, name: "OPERATION_TYPE_PULL" },
      { no: 4, name: "OPERATION_TYPE_FETCH" },
      { no: 5, name: "OPERATION_TYPE_MERGE" },
      { no: 6, name: "OPERATION_TYPE_REBASE" },
      { no: 7, name: "OPERATION_TYPE_STASH" },
      { no: 8, name: "OPERATION_TYPE_BRANCH" },
      { no: 9, name: "OPERATION_TYPE_TAG" }
    ]);
    WorktreeEvent = class _WorktreeEvent extends Message {
      constructor(data) {
        super();
        this.eventType = WorktreeEvent_EventType.UNSPECIFIED;
        this.allWorktreePaths = [];
        this.worktreeComposerMappings = [];
        this.backgroundAgentComposerMappings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorktreeEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorktreeEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorktreeEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorktreeEvent, a, b2);
      }
    };
    WorktreeEvent.runtime = proto3;
    WorktreeEvent.typeName = "aiserver.v1.WorktreeEvent";
    WorktreeEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "event_type", kind: "enum", T: proto3.getEnumType(WorktreeEvent_EventType) },
      { no: 2, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "best_of_n_group_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "all_worktree_paths", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "applied_worktree_path", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "worktree_composer_mappings", kind: "message", T: WorktreeEvent_WorktreeComposerMapping, repeated: true },
      { no: 7, name: "background_agent_composer_mappings", kind: "message", T: WorktreeEvent_BackgroundAgentComposerMapping, repeated: true },
      { no: 8, name: "applied_composer_id", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "viewed_composer_id", kind: "scalar", T: 9, opt: true }
    ]);
    (function(WorktreeEvent_EventType2) {
      WorktreeEvent_EventType2[WorktreeEvent_EventType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WorktreeEvent_EventType2[WorktreeEvent_EventType2["APPLY_TO_MAIN"] = 1] = "APPLY_TO_MAIN";
      WorktreeEvent_EventType2[WorktreeEvent_EventType2["UNDO_APPLY"] = 2] = "UNDO_APPLY";
      WorktreeEvent_EventType2[WorktreeEvent_EventType2["VIEW_SUBCOMPOSER"] = 3] = "VIEW_SUBCOMPOSER";
    })(WorktreeEvent_EventType || (WorktreeEvent_EventType = {}));
    proto3.util.setEnumType(WorktreeEvent_EventType, "aiserver.v1.WorktreeEvent.EventType", [
      { no: 0, name: "EVENT_TYPE_UNSPECIFIED" },
      { no: 1, name: "EVENT_TYPE_APPLY_TO_MAIN" },
      { no: 2, name: "EVENT_TYPE_UNDO_APPLY" },
      { no: 3, name: "EVENT_TYPE_VIEW_SUBCOMPOSER" }
    ]);
    WorktreeEvent_WorktreeComposerMapping = class _WorktreeEvent_WorktreeComposerMapping extends Message {
      constructor(data) {
        super();
        this.worktreePath = "";
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorktreeEvent_WorktreeComposerMapping().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorktreeEvent_WorktreeComposerMapping().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorktreeEvent_WorktreeComposerMapping().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorktreeEvent_WorktreeComposerMapping, a, b2);
      }
    };
    WorktreeEvent_WorktreeComposerMapping.runtime = proto3;
    WorktreeEvent_WorktreeComposerMapping.typeName = "aiserver.v1.WorktreeEvent.WorktreeComposerMapping";
    WorktreeEvent_WorktreeComposerMapping.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worktree_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WorktreeEvent_BackgroundAgentComposerMapping = class _WorktreeEvent_BackgroundAgentComposerMapping extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorktreeEvent_BackgroundAgentComposerMapping().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorktreeEvent_BackgroundAgentComposerMapping().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorktreeEvent_BackgroundAgentComposerMapping().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorktreeEvent_BackgroundAgentComposerMapping, a, b2);
      }
    };
    WorktreeEvent_BackgroundAgentComposerMapping.runtime = proto3;
    WorktreeEvent_BackgroundAgentComposerMapping.typeName = "aiserver.v1.WorktreeEvent.BackgroundAgentComposerMapping";
    WorktreeEvent_BackgroundAgentComposerMapping.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReviewChangesOpenedEvent = class _ReviewChangesOpenedEvent extends Message {
      constructor(data) {
        super();
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewChangesOpenedEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewChangesOpenedEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewChangesOpenedEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChangesOpenedEvent, a, b2);
      }
    };
    ReviewChangesOpenedEvent.runtime = proto3;
    ReviewChangesOpenedEvent.typeName = "aiserver.v1.ReviewChangesOpenedEvent";
    ReviewChangesOpenedEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "best_of_n_group_id", kind: "scalar", T: 9, opt: true }
    ]);
    ToolCallEvent = class _ToolCallEvent extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.requestId = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ToolCallEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ToolCallEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ToolCallEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallEvent, a, b2);
      }
    };
    ToolCallEvent.runtime = proto3;
    ToolCallEvent.typeName = "aiserver.v1.ToolCallEvent";
    ToolCallEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SearchMatch = class _SearchMatch extends Message {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.column = 0;
        this.matchText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SearchMatch().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SearchMatch().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SearchMatch().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchMatch, a, b2);
      }
    };
    SearchMatch.runtime = proto3;
    SearchMatch.typeName = "aiserver.v1.SearchMatch";
    SearchMatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "match_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SearchResultFile = class _SearchResultFile extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        this.matchCount = 0;
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SearchResultFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SearchResultFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SearchResultFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchResultFile, a, b2);
      }
    };
    SearchResultFile.runtime = proto3;
    SearchResultFile.typeName = "aiserver.v1.SearchResultFile";
    SearchResultFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "match_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "matches", kind: "message", T: SearchMatch, repeated: true }
    ]);
    SearchEvent = class _SearchEvent extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.resultCount = 0;
        this.fileCount = 0;
        this.isRegex = false;
        this.isCaseSensitive = false;
        this.isWholeWord = false;
        this.durationMs = 0;
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SearchEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SearchEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SearchEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchEvent, a, b2);
      }
    };
    SearchEvent.runtime = proto3;
    SearchEvent.typeName = "aiserver.v1.SearchEvent";
    SearchEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "result_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "file_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "is_regex",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "is_case_sensitive",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "is_whole_word",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "files_to_include", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "files_to_exclude", kind: "scalar", T: 9, opt: true },
      {
        no: 9,
        name: "duration_ms",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 10, name: "results", kind: "message", T: SearchResultFile, repeated: true }
    ]);
  }
});

