// ../packages/proto/dist/generated/aiserver/v1/aiserver_pb.js
var AvailableModelsScope, CloudAgentEffortMode, TaskStatus, GetComposerAutocompleteRequest, GetComposerAutocompleteResponse, ComposerAutocompleteContext, CurrentFileContext, CachedFileContext, ChatSuggestionItem, RecentChat, RecentChatMessage, GetChatSuggestionsRequest, GetChatSuggestionsResponse, GetUserInstructionsRequest, GetUserInstructionsResponse, IsTerminalFinishedRequest, IsTerminalFinishedResponseV2, TestBidiRequest, TestBidiResponse, AutoContextFile, AutoContextRequest, AutoContextRankedFile, AutoContextResponse, CheckBugBotPriceRequest, CheckBugBotPriceResponse, AcknowledgeGracePeriodDisclaimerRequest, AcknowledgeGracePeriodDisclaimerResponse, CheckBugBotTelemetryHealthyRequest, CheckBugBotTelemetryHealthyResponse, RecordIdeBugReactionRequest, RecordIdeBugReactionResponse, GetSuggestedBugBotIterationsRequest, GetSuggestedBugBotIterationsResponse, GetEditorBugbotAutoRunStatusRequest, GetEditorBugbotAutoRunStatusResponse, BugBotStatus, BugBotStatus_Status, BugbotTrialNotification, StreamBugBotResponse, StreamBugBotAgenticClientMessage, StreamBugBotAgenticServerMessage, UiBestOfNJudgeCandidate, StreamUiBestOfNJudgeStartRequest, UiBestOfNJudgeFinalResult, StreamUiBestOfNJudgeClientMessage, StreamUiBestOfNJudgeServerMessage, ContextRerankingRequest, ContextRerankingResponse, NameTabRequest, NameTabResponse, TestModelStatusRequest, TestModelStatusResponse, EvaluatePromptHookRequest, EvaluatePromptHookResponse, TryParseTypeScriptTreeSitterRequest, TryParseTypeScriptTreeSitterResponse, DevOnlyGetPastRequestIdsRequest, DevOnlyPastRequest, DevOnlyGetPastRequestIdsResponse, GetCodebaseQuestionsResponse, AtSymbolOption, AtSymbolDependencyInformation, GetAtSymbolSuggestionsRequest, GetAtSymbolSuggestionsResponse, CurrentFolderFileOrFolder, GetTerminalCompletionRequest, GetTerminalCompletionResponse, HeuristicsSelection, HeuristicsSelection_HeuristicsSelectionType, CalculateAutoSelectionRequest, AutoSelectionInstructions, AutoSelectionResult, CalculateAutoSelectionResponse, BackgroundCmdKRequest, BackgroundCmdKRequest_Type, BackgroundCmdKRequest_Lint, BackgroundCmdKRequest_Lint_QuickFix, BackgroundCmdKRequest_Lint_QuickFix_Edit, BackgroundCmdKRequest_ProposedChange, BackgroundCmdKRequest_UsefulType, BackgroundCmdKRequest_RecentlyViewedFile, BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange, BackgroundCmdKRequest_Diff, BackgroundCmdKResponse, BackgroundCmdKEvalRequest, BackgroundCmdKEvalRequest_Experiment, BackgroundCmdKEvalRequest_Lint, BackgroundCmdKEvalRequest_Lint_QuickFix, BackgroundCmdKEvalRequest_Lint_QuickFix_Edit, BackgroundCmdKEvalRequest_ProposedChange, BackgroundCmdKEvalResponse, GetThoughtAnnotationRequest, UpdateVscodeProfileRequest, UpdateVscodeProfileResponse, GetThoughtAnnotationResponse, AiThoughtAnnotation, BulkEmbedRequest, BulkEmbedResponse, EmbeddingResponse, TakeNotesOnCommitDiffRequest, TakeNotesOnCommitDiffResponse, SimpleCommitWithDiff, IsCursorPredictionEnabledRequest, IsCursorPredictionEnabledResponse, StreamNextCursorPredictionRequest, StreamNextCursorPredictionRequest_VisibleRange, StreamNextCursorPredictionRequest_FileVisibleRange, StreamNextCursorPredictionResponse, StreamWebCmdKV1Request, StreamWebCmdKV1Response, ContextScoresRequest, ContextScoresResponse, ReportGenerationFeedbackRequest, ReportGenerationFeedbackRequest_FeedbackType, ReportGenerationFeedbackRequest_Source, ReportGenerationFeedbackResponse, ReportAgentFeedbackRequest, ReportAgentFeedbackRequest_Sentiment, ReportAgentFeedbackRequest_Source, ReportAgentFeedbackRequest_Variant, ReportAgentFeedbackResponse, ReportAgentMessageFeedbackRequest, ReportAgentMessageFeedbackResponse, ReportAutoRoutingResultFeedbackRequest, ReportAutoRoutingResultFeedbackResponse, ShowWelcomeScreenRequest, ShowWelcomeScreenResponse, AiProjectRequest, AiProjectResponse, ToCamelCaseRequest, ToCamelCaseResponse, StreamPriomptPromptRequest, StreamPriomptPromptResponse, CheckFeatureStatusRequest, CheckFeaturesStatusRequest, CheckFeaturesStatusResponse, CheckFeaturesStatusResponse_FeatureStatus, GetEffectiveTokenLimitRequest, GetEffectiveTokenLimitResponse, CheckFeatureStatusResponse, CheckNumberConfigRequest, CheckNumberConfigResponse, CheckNumberConfigsRequest, CheckNumberConfigsResponse, CheckNumberConfigsResponse_Config, IntentPredictionRequest, IntentPredictionResponse, IntentPredictionResponse_ChosenDocumentation, IntentPredictionResponse_ChosenFileContents, IntentPredictionResponse_ChosenLinterDiagnostics, ContextOptions, ContextOptions_AllDocumentation, ContextOptions_AllDocumentation_Documentation, ContextOptions_CurrentFileContents, ContextOptions_LinterDiagnostics, ContextOptions_LinterDiagnostics_Diagnostic, ContextOptions_GlobalContext, StreamCursorTutorRequest, StreamCursorTutorResponse, ModelQueryRequest, ModelQueryRequest_QueryType, ModelQueryResponse, ModelQueryResponse_Query, ModelQueryResponseV2, ModelQueryResponseV2_QueryItem, ApiDetails, FullFileSearchResult, CodeSearchResult, RerankerRequest, RerankerResponse, GenerateTldrRequest, GenerateTldrResponse, TaskStreamChatContextRequest, AdvancedCodebaseContextOptions, TaskStreamChatContextResponse, TaskStreamChatContextResponse_Output, TaskStreamChatContextResponse_GatheringFile, TaskStreamChatContextResponse_GatheringStep, TaskStreamChatContextResponse_RerankingStep, TaskStreamChatContextResponse_RerankingFile, TaskStreamChatContextResponse_ReasoningStep, TaskStreamChatContextResponse_ReasoningSubstep, TaskStreamChatContextResponseWrapped, StreamChatContextRequest, StreamChatContextRequest_CodeContext, StreamChatContextResponse, StreamChatContextResponse_UsedCode, StreamChatContextResponse_CodeLink, StreamChatContextResponse_ChunkIdentity, StreamChatDeepContextRequest, StreamChatDeepContextResponse, DocumentationInfo, AvailableDocsRequest, AvailableDocsResponse, RunWebSearchRequest, WebSearchDocument, RunWebSearchResponse, RunWebFetchRequest, RunWebFetchSuccess, RunWebFetchError, RunWebFetchResponse, GenerateImageReferenceImage, RunGenerateImageRequest, RunGenerateImageSuccess, RunGenerateImageError, RunGenerateImageResponse, ThrowErrorCheckRequest, ThrowErrorCheckResponse, AvailableModelsRequest, AvailableModelsResponse, AvailableModelsResponse_DegradationStatus, AvailableModelsResponse_ModelVendorId, AvailableModelsResponse_TooltipData, AvailableModelsResponse_ModelVendor, AvailableModelsResponse_ModelPickerBadge, AvailableModelsResponse_ModelPickerBadge_Variant, AvailableModelsResponse_AvailableModel, AvailableModelsResponse_ModelVariantConfig, AvailableModelsResponse_ConfirmationDialogue, AvailableModelsResponse_ConfirmationDialogue_Presentation, AvailableModelsResponse_FeatureModelConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle, AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton, AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton, ModelParameterDefinition, ModelParameterDefinition_ModelParameterType, ModelParameterDefinition_BooleanParameterDefinition, ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue, ModelParameterDefinition_EnumParameterDefinition, ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue, ServerTimeRequest, ServerTimeResponse, HealthCheckRequest, HealthCheckResponse, HealthCheckResponse_Status, PrivacyCheckRequest, PrivacyCheckResponse, TimeLeftHealthCheckResponse, StreamGenerateRequest, ReviewRequest, ReviewChatMessage, ReviewChatMessage_ReviewChatMessageType, ReviewChatRequest, ReviewChatResponse, ReviewBug, ReviewResponse, SlashEditRequest, SlashEditRequest_FastApplyModelType, SlashEditResponse, SlashEditPreviousEdit, SlashEditFollowUpWithPreviousEditsRequest, StreamSlashEditFollowUpWithPreviousEditsResponse, StreamSlashEditFollowUpWithPreviousEditsResponse_Chat, StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate, StreamFastEditRequest, StreamFastEditResponse, StreamEditRequest, PreloadEditRequest, PreloadEditResponse, StreamAiLintBugRequest, StreamAiLintBugRequest_CodeChunk, StreamAiLintBugRequest_CodeChunkList, StreamAiLintBugRequest_DiscriminatorOptions, StreamAiLintBugResponse, LogUserLintReplyRequest, LogUserLintReplyResponse, LogLinterExplicitUserFeedbackRequest, LogLinterExplicitUserFeedbackRequest_LinterUserFeedback, LogLinterExplicitUserFeedbackResponse, StreamNewRuleRequest, CursorHelpConversationMessage, StreamAiCursorHelpRequest, StreamAiCursorHelpResponse, StreamTerminalAutocompleteRequest, PseudocodeTarget, StreamPseudocodeGeneratorRequest, StreamPseudocodeGeneratorResponse, StreamPseudocodeMapperRequest, StreamPseudocodeMapperResponse, StreamTerminalAutocompleteResponse, DebugInfo, DebugInfo_Variable, DebugInfo_Scope, DebugInfo_CallStackFrame, DebugInfo_Breakpoint, GetChatRequest, PotentialLocsInitialQueriesRequest, PotentialLocsInitialQueriesResponse, PotentialLocsUnderneathRequest, PotentialLocsUnderneathResponse, PotentialLocsRequest, PotentialLocsResponse, GetComposerChatRequest, GetComposerChatRequest_RedDiff, GetComposerChatRequest_RecentEdits, GetComposerChatRequest_RecentEdits_CodeBlockInfo, GetComposerChatRequest_RecentEdits_FileInfo, StreamComposerContextRequest, StreamComposerContextRequest_CodeContext, CheckUsageBasedPriceRequest, CheckUsageBasedPriceResponse, CheckQueuePositionRequest, CheckQueuePositionResponse, CheckQueuePositionResponse_CustomLink, CheckQueuePositionResponse_ModelForSlowPoolNudgeData, IsolatedTreesitterRequest, IsolatedTreesitterResponse, IsolatedTreesitterResponse_TreeSitterPosition, IsolatedTreesitterResponse_TreesitterSymbolNameItem, GetSimplePromptRequest, GetSimplePromptResponse, SuggestQuickActionsRequest, QuickActionCandidate, SuggestQuickActionsResponse, SuggestedQuickAction, GetPassthroughPromptRequest, GetPassthroughPromptResponse, CheckLongFilesFitResponse, GetEvaluationPromptRequest, GetEvaluationPromptRequest_EvaluationPromptType, GetEvaluationPromptRequest_RerankingStrategy, GetEvaluationPromptResponse, GetChatTitleRequest, GetChatTitleResponse, GetChatPromptResponse, ServerTimingInfo, StreamChatResponse, StreamChatResponse_UsedCode, StreamChatResponse_ChunkIdentity, WarmComposerCacheResponse, WarmChatCacheRequest, WarmChatCacheResponse, SurroundingLines, GetCompletionRequest, GetCompletionResponse, UniqueFileIdentifier, GetUserInfoRequest, UsageData, GetUserInfoResponse, DoThisForMeCheckRequest, DoThisForMeCheckResponse, DoThisForMeCheckResponse_SkipAction, DoThisForMeCheckResponse_EditAction, DoThisForMeCheckResponse_CreateAction, DoThisForMeCheckResponse_RunAction, DoThisForMeRequest, DoThisForMeResponse, DoThisForMeResponse_UpdateStatus, DoThisForMeResponseWrapped, StreamChatToolformerContinueRequest, StreamChatToolformerResponse, StreamChatToolformerResponse_Output, StreamChatToolformerResponse_Thought, StreamChatToolformerResponse_ToolAction, TaskInstruction, TaskInstruction_CodeChunk, TaskUserMessage, TaskUserMessage_CodeChunk, PushAiThoughtRequest, PushAiThoughtRequest_Metadata, PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent, PushAiThoughtResponse, CheckDoableAsTaskRequest, CheckDoableAsTaskResponse, InterfaceAgentInitRequest, InterfaceAgentInitResponse, StreamInterfaceAgentStatusRequest, StreamInterfaceAgentStatusResponse, TaskGetInterfaceAgentStatusRequest, TaskGetInterfaceAgentStatusResponse, TaskGetInterfaceAgentStatusResponseWrapped, TaskInitRequest, TaskInitResponse, TaskStreamLogRequest, TaskLogOutput, TaskLogToolAction, TaskLogThought, TaskLogToolResult, TaskLogItem, TaskInfoRequest, TaskPauseRequest, TaskPauseResponse, TaskInfoResponse, TaskStreamLogResponse, TaskStreamLogResponse_InfoUpdate, TaskProvideResultRequest, TaskProvideResultResponse, TaskSendMessageRequest, TaskSendMessageResponse, ReportFeedbackRequest, ReportFeedbackRequest_FeedbackType, ReportFeedbackResponse, LogFile, BugReportScreenshot, BugContext, ReportBugRequest, ReportBugRequest_BugType, ReportBugResponse, FixMarkersRequest, FixMarkersRequest_Marker, FixMarkersRequest_Marker_RelatedInformation, FixMarkersRequest_Marker_ContextRange, FixMarkersRequest_Marker_AncestorTypeDefinition, FixMarkersRequest_Marker_InsertedSymbolType, FixMarkersRequest_Marker_QuickFix, FixMarkersRequest_Marker_QuickFix_Edit, FixMarkersRequest_Marker_ClassInformation, FixMarkersRequest_Marker_ClassInformation_Constructor, FixMarkersRequest_Marker_FunctionSignature, FixMarkersRequest_Marker_FunctionSignature_FunctionParameter, FixMarkersResponse, FixMarkersResponse_Change, StreamLintRequest, ReportGroundTruthCandidateRequest, ReportGroundTruthCandidateResponse, ReportCmdKFateRequest, ReportCmdKFateRequest_Fate, ReportCmdKFateResponse, SshConfigPromptProps, GetFilesForComposerRequest, GetFilesForComposerResponse, ComposerEnhancerClientMessage, ComposerEnhancerServerMessage, ComposerEnhancerRequest, ComposerEnhancerResponse, ComposerEnhancerToolCall, ComposerEnhancerToolResult, FindBugsRequest, FindBugsResponse, FindBugsResponse_Bug, WriteGitCommitMessageRequest, WriteGitCommitMessageResponse, WriteGitBranchNameRequest, WriteGitBranchNameResponse, KeepComposerCacheWarmRequest, KeepComposerCacheWarmResponse, GetDiffReviewRequest, GetDiffReviewRequest_SimpleFileDiff, GetDiffReviewRequest_SimpleFileDiff_Chunk, StreamDiffReviewResponse, SemanticDiffGroups, SemanticDiffGroup, SemanticDiffReference, StreamDiffReviewByFileResponse, SemanticFileGroups, SemanticFileGroup, CountTokensRequest, ContextItemTokenDetail, CountTokensResponse, GetModelLabelsRequest, GetModelLabelsResponse, GetModelLabelsResponse_ModelLabel, GetLastDefaultModelNudgeRequest, GetLastDefaultModelNudgeResponse, GetDefaultModelNudgeDataRequest, GetDefaultModelNudgeDataRequest_StartupOpportunity, GetDefaultModelNudgeDataResponse, GetDefaultModelNudgeDataResponse_InitialModel, GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch, GetDefaultModelRequest, GetDefaultModelResponse, CloudSetupBlockerAction, CloudSetupBlocker, GetCloudSetupBlockersRequest, GetCloudSetupBlockersResponse, TestBedrockCredentialsRequest, TestBedrockCredentialsResponse, GetBedrockModelsRequest, GetBedrockModelsResponse, CommitLineRange, RangeGroup, FileRangeAnnotations, ReportCommitAiAnalyticsRequest, ReportCommitAiAnalyticsResponse, ReportAiCodeChangeMetricsRequest, AiCodeChange, ReportAiCodeChangeMetricsResponse, ReportProcessMetricsRequest, ProcessMetricsRowRequest, ReportProcessMetricsResponse, ReportProcessMetricsV2Request, ProcessMetricsV2RowRequest, ReportProcessMetricsV2Response, ReportSandProcessMetricsRequest, SandProcessMetricsRowRequest, ReportSandProcessMetricsResponse, ReportClientNumericMetricsRequest, ClientNumericMetric, ReportClientNumericMetricsResponse, PotentiallyGenerateMemoryRequest, PotentiallyGenerateMemoryResponse, KnowledgeBaseAddRequest, KnowledgeBaseAddResponse, KnowledgeBaseRemoveRequest, KnowledgeBaseRemoveResponse, KnowledgeBaseUpdateRequest, KnowledgeBaseUpdateResponse, KnowledgeBaseListRequest, KnowledgeBaseListResponse, KnowledgeBaseListResponse_Item, KnowledgeBaseGetRequest, KnowledgeBaseGetResponse, KnowledgeBaseGetResponse_Item, FetchRelevantKnowledgeForConversationRequest, FetchRelevantKnowledgeForConversationResponse, InferBackgroundComposerScriptsRequest, InferBackgroundComposerScriptsRequest_Command, InferBackgroundComposerScriptsResponse, InferBackgroundComposerScriptsResponse_Terminal, GetBackgroundComposerFeedbackLinkRequest, GetBackgroundComposerFeedbackLinkResponse, PullRequestResult, ScoredAiCodeMetadata, IterativeSftInferenceConfig, SttConfig, SttAudioChunk, SttControl, SttControl_Type, SttClientMessage, SttServerMessage, TranscribeAudioRequest, TranscribeAudioResponse;
var init_aiserver_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/aiserver_pb.js"() {
    "use strict";
    init_esm();
    init_chat_pb();
    init_tools_pb();
    init_utils_pb2();
    init_bugbot_pb();
    init_exec_pb();
    init_agent_service_pb();
    init_cpp_pb();
    init_agent_pb();
    init_lsp_subgraph_pb();
    init_filesyncserver_pb();
    init_cmdk_pb();
    init_repository_pb();
    init_docs_pb();
    init_fastapply_pb();
    init_lint_pb();
    init_context_ast_pb();
    init_usage_pb();
    init_interface_agent_pb();
    init_context_pb();
    (function(AvailableModelsScope2) {
      AvailableModelsScope2[AvailableModelsScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AvailableModelsScope2[AvailableModelsScope2["USER_AVAILABLE"] = 1] = "USER_AVAILABLE";
      AvailableModelsScope2[AvailableModelsScope2["AUTOMATIONS"] = 2] = "AUTOMATIONS";
      AvailableModelsScope2[AvailableModelsScope2["ADMIN_SETTINGS_ALL_APPLICATION_MODELS"] = 3] = "ADMIN_SETTINGS_ALL_APPLICATION_MODELS";
    })(AvailableModelsScope || (AvailableModelsScope = {}));
    proto3.util.setEnumType(AvailableModelsScope, "aiserver.v1.AvailableModelsScope", [
      { no: 0, name: "AVAILABLE_MODELS_SCOPE_UNSPECIFIED" },
      { no: 1, name: "AVAILABLE_MODELS_SCOPE_USER_AVAILABLE" },
      { no: 2, name: "AVAILABLE_MODELS_SCOPE_AUTOMATIONS" },
      { no: 3, name: "AVAILABLE_MODELS_SCOPE_ADMIN_SETTINGS_ALL_APPLICATION_MODELS" }
    ]);
    (function(CloudAgentEffortMode2) {
      CloudAgentEffortMode2[CloudAgentEffortMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentEffortMode2[CloudAgentEffortMode2["STANDARD"] = 1] = "STANDARD";
      CloudAgentEffortMode2[CloudAgentEffortMode2["GRIND"] = 2] = "GRIND";
    })(CloudAgentEffortMode || (CloudAgentEffortMode = {}));
    proto3.util.setEnumType(CloudAgentEffortMode, "aiserver.v1.CloudAgentEffortMode", [
      { no: 0, name: "CLOUD_AGENT_EFFORT_MODE_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_EFFORT_MODE_STANDARD" },
      { no: 2, name: "CLOUD_AGENT_EFFORT_MODE_GRIND" }
    ]);
    (function(TaskStatus2) {
      TaskStatus2[TaskStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      TaskStatus2[TaskStatus2["RUNNING"] = 1] = "RUNNING";
      TaskStatus2[TaskStatus2["PAUSED"] = 2] = "PAUSED";
      TaskStatus2[TaskStatus2["DONE"] = 3] = "DONE";
      TaskStatus2[TaskStatus2["NOT_STARTED"] = 4] = "NOT_STARTED";
    })(TaskStatus || (TaskStatus = {}));
    proto3.util.setEnumType(TaskStatus, "aiserver.v1.TaskStatus", [
      { no: 0, name: "TASK_STATUS_UNSPECIFIED" },
      { no: 1, name: "TASK_STATUS_RUNNING" },
      { no: 2, name: "TASK_STATUS_PAUSED" },
      { no: 3, name: "TASK_STATUS_DONE" },
      { no: 4, name: "TASK_STATUS_NOT_STARTED" }
    ]);
    GetComposerAutocompleteRequest = class _GetComposerAutocompleteRequest extends Message {
      constructor(data) {
        super();
        this.inputText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerAutocompleteRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerAutocompleteRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerAutocompleteRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerAutocompleteRequest, a, b2);
      }
    };
    GetComposerAutocompleteRequest.runtime = proto3;
    GetComposerAutocompleteRequest.typeName = "aiserver.v1.GetComposerAutocompleteRequest";
    GetComposerAutocompleteRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "input_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "composer_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "context", kind: "message", T: ComposerAutocompleteContext, opt: true }
    ]);
    GetComposerAutocompleteResponse = class _GetComposerAutocompleteResponse extends Message {
      constructor(data) {
        super();
        this.suggestion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerAutocompleteResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerAutocompleteResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerAutocompleteResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerAutocompleteResponse, a, b2);
      }
    };
    GetComposerAutocompleteResponse.runtime = proto3;
    GetComposerAutocompleteResponse.typeName = "aiserver.v1.GetComposerAutocompleteResponse";
    GetComposerAutocompleteResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "suggestion",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ComposerAutocompleteContext = class _ComposerAutocompleteContext extends Message {
      constructor(data) {
        super();
        this.cachedFiles = [];
        this.conversationMessages = [];
        this.firstUserMessages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerAutocompleteContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerAutocompleteContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerAutocompleteContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerAutocompleteContext, a, b2);
      }
    };
    ComposerAutocompleteContext.runtime = proto3;
    ComposerAutocompleteContext.typeName = "aiserver.v1.ComposerAutocompleteContext";
    ComposerAutocompleteContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileContext, opt: true },
      { no: 2, name: "cached_files", kind: "message", T: CachedFileContext, repeated: true },
      { no: 3, name: "conversation_messages", kind: "message", T: ConversationMessage, repeated: true },
      { no: 4, name: "visible_viewport_text", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "first_user_messages", kind: "scalar", T: 9, repeated: true }
    ]);
    CurrentFileContext = class _CurrentFileContext extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.language = "";
        this.cursorLine = 0;
        this.fullContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CurrentFileContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CurrentFileContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CurrentFileContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFileContext, a, b2);
      }
    };
    CurrentFileContext.runtime = proto3;
    CurrentFileContext.typeName = "aiserver.v1.CurrentFileContext";
    CurrentFileContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "language",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "cursor_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "full_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CachedFileContext = class _CachedFileContext extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.language = "";
        this.fullContent = "";
        this.lastViewedTimestamp = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CachedFileContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CachedFileContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CachedFileContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CachedFileContext, a, b2);
      }
    };
    CachedFileContext.runtime = proto3;
    CachedFileContext.typeName = "aiserver.v1.CachedFileContext";
    CachedFileContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "language",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "full_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "last_viewed_timestamp",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ChatSuggestionItem = class _ChatSuggestionItem extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.reason = "";
        this.type = "";
        this.category = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChatSuggestionItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChatSuggestionItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChatSuggestionItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChatSuggestionItem, a, b2);
      }
    };
    ChatSuggestionItem.runtime = proto3;
    ChatSuggestionItem.typeName = "aiserver.v1.ChatSuggestionItem";
    ChatSuggestionItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "category",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecentChat = class _RecentChat extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecentChat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecentChat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecentChat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecentChat, a, b2);
      }
    };
    RecentChat.runtime = proto3;
    RecentChat.typeName = "aiserver.v1.RecentChat";
    RecentChat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "timestamp", kind: "scalar", T: 3, opt: true },
      { no: 3, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "messages", kind: "message", T: RecentChatMessage, repeated: true },
      { no: 5, name: "todos", kind: "scalar", T: 9, opt: true }
    ]);
    RecentChatMessage = class _RecentChatMessage extends Message {
      constructor(data) {
        super();
        this.role = "";
        this.text = "";
        this.context = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecentChatMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecentChatMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecentChatMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecentChatMessage, a, b2);
      }
    };
    RecentChatMessage.runtime = proto3;
    RecentChatMessage.typeName = "aiserver.v1.RecentChatMessage";
    RecentChatMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "role",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetChatSuggestionsRequest = class _GetChatSuggestionsRequest extends Message {
      constructor(data) {
        super();
        this.recentChats = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetChatSuggestionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetChatSuggestionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetChatSuggestionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatSuggestionsRequest, a, b2);
      }
    };
    GetChatSuggestionsRequest.runtime = proto3;
    GetChatSuggestionsRequest.typeName = "aiserver.v1.GetChatSuggestionsRequest";
    GetChatSuggestionsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "recent_chats", kind: "message", T: RecentChat, repeated: true }
    ]);
    GetChatSuggestionsResponse = class _GetChatSuggestionsResponse extends Message {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetChatSuggestionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetChatSuggestionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetChatSuggestionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatSuggestionsResponse, a, b2);
      }
    };
    GetChatSuggestionsResponse.runtime = proto3;
    GetChatSuggestionsResponse.typeName = "aiserver.v1.GetChatSuggestionsResponse";
    GetChatSuggestionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestions", kind: "message", T: ChatSuggestionItem, repeated: true }
    ]);
    GetUserInstructionsRequest = class _GetUserInstructionsRequest extends Message {
      constructor(data) {
        super();
        this.chats = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetUserInstructionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetUserInstructionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetUserInstructionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInstructionsRequest, a, b2);
      }
    };
    GetUserInstructionsRequest.runtime = proto3;
    GetUserInstructionsRequest.typeName = "aiserver.v1.GetUserInstructionsRequest";
    GetUserInstructionsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chats", kind: "message", T: RecentChatMessage, repeated: true },
      { no: 2, name: "existing_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    GetUserInstructionsResponse = class _GetUserInstructionsResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetUserInstructionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetUserInstructionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetUserInstructionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInstructionsResponse, a, b2);
      }
    };
    GetUserInstructionsResponse.runtime = proto3;
    GetUserInstructionsResponse.typeName = "aiserver.v1.GetUserInstructionsResponse";
    GetUserInstructionsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IsTerminalFinishedRequest = class _IsTerminalFinishedRequest extends Message {
      constructor(data) {
        super();
        this.terminalContent = "";
        this.checkForHangs = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsTerminalFinishedRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsTerminalFinishedRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsTerminalFinishedRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsTerminalFinishedRequest, a, b2);
      }
    };
    IsTerminalFinishedRequest.runtime = proto3;
    IsTerminalFinishedRequest.typeName = "aiserver.v1.IsTerminalFinishedRequest";
    IsTerminalFinishedRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "terminal_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "check_for_hangs",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "chat_request_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "command", kind: "scalar", T: 9, opt: true }
    ]);
    IsTerminalFinishedResponseV2 = class _IsTerminalFinishedResponseV2 extends Message {
      constructor(data) {
        super();
        this.isFinished = false;
        this.isHanging = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsTerminalFinishedResponseV2().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsTerminalFinishedResponseV2().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsTerminalFinishedResponseV2().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsTerminalFinishedResponseV2, a, b2);
      }
    };
    IsTerminalFinishedResponseV2.runtime = proto3;
    IsTerminalFinishedResponseV2.typeName = "aiserver.v1.IsTerminalFinishedResponseV2";
    IsTerminalFinishedResponseV2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_finished",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "ended_reason", kind: "enum", T: proto3.getEnumType(RunTerminalCommandEndedReason), opt: true },
      { no: 3, name: "exit_code", kind: "scalar", T: 5, opt: true },
      {
        no: 4,
        name: "is_hanging",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TestBidiRequest = class _TestBidiRequest extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TestBidiRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TestBidiRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TestBidiRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBidiRequest, a, b2);
      }
    };
    TestBidiRequest.runtime = proto3;
    TestBidiRequest.typeName = "aiserver.v1.TestBidiRequest";
    TestBidiRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TestBidiResponse = class _TestBidiResponse extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TestBidiResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TestBidiResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TestBidiResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBidiResponse, a, b2);
      }
    };
    TestBidiResponse.runtime = proto3;
    TestBidiResponse.typeName = "aiserver.v1.TestBidiResponse";
    TestBidiResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AutoContextFile = class _AutoContextFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.fileContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AutoContextFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AutoContextFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AutoContextFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextFile, a, b2);
      }
    };
    AutoContextFile.runtime = proto3;
    AutoContextFile.typeName = "aiserver.v1.AutoContextFile";
    AutoContextFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AutoContextRequest = class _AutoContextRequest extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.candidateFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AutoContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AutoContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AutoContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextRequest, a, b2);
      }
    };
    AutoContextRequest.runtime = proto3;
    AutoContextRequest.typeName = "aiserver.v1.AutoContextRequest";
    AutoContextRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "candidate_files", kind: "message", T: AutoContextFile, repeated: true },
      { no: 3, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    AutoContextRankedFile = class _AutoContextRankedFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.rerankingScore = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AutoContextRankedFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AutoContextRankedFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AutoContextRankedFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextRankedFile, a, b2);
      }
    };
    AutoContextRankedFile.runtime = proto3;
    AutoContextRankedFile.typeName = "aiserver.v1.AutoContextRankedFile";
    AutoContextRankedFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "reranking_score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    AutoContextResponse = class _AutoContextResponse extends Message {
      constructor(data) {
        super();
        this.rankedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AutoContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AutoContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AutoContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoContextResponse, a, b2);
      }
    };
    AutoContextResponse.runtime = proto3;
    AutoContextResponse.typeName = "aiserver.v1.AutoContextResponse";
    AutoContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "ranked_files", kind: "message", T: AutoContextRankedFile, repeated: true }
    ]);
    CheckBugBotPriceRequest = class _CheckBugBotPriceRequest extends Message {
      constructor(data) {
        super();
        this.diffCharLen = 0;
        this.iterations = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckBugBotPriceRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckBugBotPriceRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckBugBotPriceRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotPriceRequest, a, b2);
      }
    };
    CheckBugBotPriceRequest.runtime = proto3;
    CheckBugBotPriceRequest.typeName = "aiserver.v1.CheckBugBotPriceRequest";
    CheckBugBotPriceRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "diff_char_len",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "iterations",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "model_details", kind: "message", T: ModelDetails },
      { no: 4, name: "session_id", kind: "scalar", T: 9, opt: true }
    ]);
    CheckBugBotPriceResponse = class _CheckBugBotPriceResponse extends Message {
      constructor(data) {
        super();
        this.cost = 0;
        this.priceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckBugBotPriceResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckBugBotPriceResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckBugBotPriceResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotPriceResponse, a, b2);
      }
    };
    CheckBugBotPriceResponse.runtime = proto3;
    CheckBugBotPriceResponse.typeName = "aiserver.v1.CheckBugBotPriceResponse";
    CheckBugBotPriceResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cost",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 2,
        name: "price_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AcknowledgeGracePeriodDisclaimerRequest = class _AcknowledgeGracePeriodDisclaimerRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AcknowledgeGracePeriodDisclaimerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AcknowledgeGracePeriodDisclaimerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AcknowledgeGracePeriodDisclaimerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcknowledgeGracePeriodDisclaimerRequest, a, b2);
      }
    };
    AcknowledgeGracePeriodDisclaimerRequest.runtime = proto3;
    AcknowledgeGracePeriodDisclaimerRequest.typeName = "aiserver.v1.AcknowledgeGracePeriodDisclaimerRequest";
    AcknowledgeGracePeriodDisclaimerRequest.fields = proto3.util.newFieldList(() => []);
    AcknowledgeGracePeriodDisclaimerResponse = class _AcknowledgeGracePeriodDisclaimerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AcknowledgeGracePeriodDisclaimerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AcknowledgeGracePeriodDisclaimerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AcknowledgeGracePeriodDisclaimerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcknowledgeGracePeriodDisclaimerResponse, a, b2);
      }
    };
    AcknowledgeGracePeriodDisclaimerResponse.runtime = proto3;
    AcknowledgeGracePeriodDisclaimerResponse.typeName = "aiserver.v1.AcknowledgeGracePeriodDisclaimerResponse";
    AcknowledgeGracePeriodDisclaimerResponse.fields = proto3.util.newFieldList(() => []);
    CheckBugBotTelemetryHealthyRequest = class _CheckBugBotTelemetryHealthyRequest extends Message {
      constructor(data) {
        super();
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckBugBotTelemetryHealthyRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckBugBotTelemetryHealthyRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckBugBotTelemetryHealthyRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotTelemetryHealthyRequest, a, b2);
      }
    };
    CheckBugBotTelemetryHealthyRequest.runtime = proto3;
    CheckBugBotTelemetryHealthyRequest.typeName = "aiserver.v1.CheckBugBotTelemetryHealthyRequest";
    CheckBugBotTelemetryHealthyRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckBugBotTelemetryHealthyResponse = class _CheckBugBotTelemetryHealthyResponse extends Message {
      constructor(data) {
        super();
        this.isHealthy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckBugBotTelemetryHealthyResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckBugBotTelemetryHealthyResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckBugBotTelemetryHealthyResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckBugBotTelemetryHealthyResponse, a, b2);
      }
    };
    CheckBugBotTelemetryHealthyResponse.runtime = proto3;
    CheckBugBotTelemetryHealthyResponse.typeName = "aiserver.v1.CheckBugBotTelemetryHealthyResponse";
    CheckBugBotTelemetryHealthyResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_healthy",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RecordIdeBugReactionRequest = class _RecordIdeBugReactionRequest extends Message {
      constructor(data) {
        super();
        this.bugId = "";
        this.reaction = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecordIdeBugReactionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecordIdeBugReactionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecordIdeBugReactionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordIdeBugReactionRequest, a, b2);
      }
    };
    RecordIdeBugReactionRequest.runtime = proto3;
    RecordIdeBugReactionRequest.typeName = "aiserver.v1.RecordIdeBugReactionRequest";
    RecordIdeBugReactionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "reaction",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordIdeBugReactionResponse = class _RecordIdeBugReactionResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RecordIdeBugReactionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RecordIdeBugReactionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RecordIdeBugReactionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordIdeBugReactionResponse, a, b2);
      }
    };
    RecordIdeBugReactionResponse.runtime = proto3;
    RecordIdeBugReactionResponse.typeName = "aiserver.v1.RecordIdeBugReactionResponse";
    RecordIdeBugReactionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetSuggestedBugBotIterationsRequest = class _GetSuggestedBugBotIterationsRequest extends Message {
      constructor(data) {
        super();
        this.diffCharLen = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSuggestedBugBotIterationsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSuggestedBugBotIterationsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSuggestedBugBotIterationsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSuggestedBugBotIterationsRequest, a, b2);
      }
    };
    GetSuggestedBugBotIterationsRequest.runtime = proto3;
    GetSuggestedBugBotIterationsRequest.typeName = "aiserver.v1.GetSuggestedBugBotIterationsRequest";
    GetSuggestedBugBotIterationsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "diff_char_len",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    GetSuggestedBugBotIterationsResponse = class _GetSuggestedBugBotIterationsResponse extends Message {
      constructor(data) {
        super();
        this.iterations = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSuggestedBugBotIterationsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSuggestedBugBotIterationsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSuggestedBugBotIterationsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSuggestedBugBotIterationsResponse, a, b2);
      }
    };
    GetSuggestedBugBotIterationsResponse.runtime = proto3;
    GetSuggestedBugBotIterationsResponse.typeName = "aiserver.v1.GetSuggestedBugBotIterationsResponse";
    GetSuggestedBugBotIterationsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "iterations",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetEditorBugbotAutoRunStatusRequest = class _GetEditorBugbotAutoRunStatusRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEditorBugbotAutoRunStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEditorBugbotAutoRunStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEditorBugbotAutoRunStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEditorBugbotAutoRunStatusRequest, a, b2);
      }
    };
    GetEditorBugbotAutoRunStatusRequest.runtime = proto3;
    GetEditorBugbotAutoRunStatusRequest.typeName = "aiserver.v1.GetEditorBugbotAutoRunStatusRequest";
    GetEditorBugbotAutoRunStatusRequest.fields = proto3.util.newFieldList(() => []);
    GetEditorBugbotAutoRunStatusResponse = class _GetEditorBugbotAutoRunStatusResponse extends Message {
      constructor(data) {
        super();
        this.shouldAutoRun = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEditorBugbotAutoRunStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEditorBugbotAutoRunStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEditorBugbotAutoRunStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEditorBugbotAutoRunStatusResponse, a, b2);
      }
    };
    GetEditorBugbotAutoRunStatusResponse.runtime = proto3;
    GetEditorBugbotAutoRunStatusResponse.typeName = "aiserver.v1.GetEditorBugbotAutoRunStatusResponse";
    GetEditorBugbotAutoRunStatusResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "should_auto_run",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BugBotStatus = class _BugBotStatus extends Message {
      constructor(data) {
        super();
        this.status = BugBotStatus_Status.UNSPECIFIED;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugBotStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugBotStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugBotStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugBotStatus, a, b2);
      }
    };
    BugBotStatus.runtime = proto3;
    BugBotStatus.typeName = "aiserver.v1.BugBotStatus";
    BugBotStatus.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(BugBotStatus_Status) },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "iterations_completed", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "total_iterations", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "total_tokens", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "processed_tokens", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "processed_cost", kind: "scalar", T: 2, opt: true },
      { no: 8, name: "thinking_tokens", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "thinking_cost", kind: "scalar", T: 2, opt: true }
    ]);
    (function(BugBotStatus_Status2) {
      BugBotStatus_Status2[BugBotStatus_Status2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugBotStatus_Status2[BugBotStatus_Status2["IN_PROGRESS"] = 1] = "IN_PROGRESS";
      BugBotStatus_Status2[BugBotStatus_Status2["IN_PROGRESS_ITERATIONS"] = 2] = "IN_PROGRESS_ITERATIONS";
      BugBotStatus_Status2[BugBotStatus_Status2["DONE"] = 3] = "DONE";
      BugBotStatus_Status2[BugBotStatus_Status2["ERROR"] = 4] = "ERROR";
    })(BugBotStatus_Status || (BugBotStatus_Status = {}));
    proto3.util.setEnumType(BugBotStatus_Status, "aiserver.v1.BugBotStatus.Status", [
      { no: 0, name: "STATUS_UNSPECIFIED" },
      { no: 1, name: "STATUS_IN_PROGRESS" },
      { no: 2, name: "STATUS_IN_PROGRESS_ITERATIONS" },
      { no: 3, name: "STATUS_DONE" },
      { no: 4, name: "STATUS_ERROR" }
    ]);
    BugbotTrialNotification = class _BugbotTrialNotification extends Message {
      constructor(data) {
        super();
        this.show = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugbotTrialNotification().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugbotTrialNotification().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugbotTrialNotification().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugbotTrialNotification, a, b2);
      }
    };
    BugbotTrialNotification.runtime = proto3;
    BugbotTrialNotification.typeName = "aiserver.v1.BugbotTrialNotification";
    BugbotTrialNotification.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "show",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "message", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "learn_more_url", kind: "scalar", T: 9, opt: true }
    ]);
    StreamBugBotResponse = class _StreamBugBotResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBugBotResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBugBotResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBugBotResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotResponse, a, b2);
      }
    };
    StreamBugBotResponse.runtime = proto3;
    StreamBugBotResponse.typeName = "aiserver.v1.StreamBugBotResponse";
    StreamBugBotResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug_reports", kind: "message", T: BugReports, opt: true },
      { no: 2, name: "status", kind: "message", T: BugBotStatus },
      { no: 3, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "trial_notification", kind: "message", T: BugbotTrialNotification, opt: true },
      { no: 5, name: "num_turns", kind: "scalar", T: 5, opt: true }
    ]);
    StreamBugBotAgenticClientMessage = class _StreamBugBotAgenticClientMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBugBotAgenticClientMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBugBotAgenticClientMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBugBotAgenticClientMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotAgenticClientMessage, a, b2);
      }
    };
    StreamBugBotAgenticClientMessage.runtime = proto3;
    StreamBugBotAgenticClientMessage.typeName = "aiserver.v1.StreamBugBotAgenticClientMessage";
    StreamBugBotAgenticClientMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "start", kind: "message", T: StreamBugBotRequest, oneof: "message" },
      { no: 2, name: "exec_client_message", kind: "message", T: ExecClientMessage, oneof: "message" },
      { no: 3, name: "exec_client_control_message", kind: "message", T: ExecClientControlMessage, oneof: "message" }
    ]);
    StreamBugBotAgenticServerMessage = class _StreamBugBotAgenticServerMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBugBotAgenticServerMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBugBotAgenticServerMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBugBotAgenticServerMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBugBotAgenticServerMessage, a, b2);
      }
    };
    StreamBugBotAgenticServerMessage.runtime = proto3;
    StreamBugBotAgenticServerMessage.typeName = "aiserver.v1.StreamBugBotAgenticServerMessage";
    StreamBugBotAgenticServerMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bugbot_response", kind: "message", T: StreamBugBotResponse, oneof: "message" },
      { no: 2, name: "exec_server_message", kind: "message", T: ExecServerMessage, oneof: "message" },
      { no: 3, name: "exec_server_control_message", kind: "message", T: ExecServerControlMessage, oneof: "message" }
    ]);
    UiBestOfNJudgeCandidate = class _UiBestOfNJudgeCandidate extends Message {
      constructor(data) {
        super();
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UiBestOfNJudgeCandidate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UiBestOfNJudgeCandidate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UiBestOfNJudgeCandidate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UiBestOfNJudgeCandidate, a, b2);
      }
    };
    UiBestOfNJudgeCandidate.runtime = proto3;
    UiBestOfNJudgeCandidate.typeName = "aiserver.v1.UiBestOfNJudgeCandidate";
    UiBestOfNJudgeCandidate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diff", kind: "message", T: GitDiff }
    ]);
    StreamUiBestOfNJudgeStartRequest = class _StreamUiBestOfNJudgeStartRequest extends Message {
      constructor(data) {
        super();
        this.task = "";
        this.candidates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamUiBestOfNJudgeStartRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamUiBestOfNJudgeStartRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamUiBestOfNJudgeStartRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUiBestOfNJudgeStartRequest, a, b2);
      }
    };
    StreamUiBestOfNJudgeStartRequest.runtime = proto3;
    StreamUiBestOfNJudgeStartRequest.typeName = "aiserver.v1.StreamUiBestOfNJudgeStartRequest";
    StreamUiBestOfNJudgeStartRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "candidates", kind: "message", T: UiBestOfNJudgeCandidate, repeated: true }
    ]);
    UiBestOfNJudgeFinalResult = class _UiBestOfNJudgeFinalResult extends Message {
      constructor(data) {
        super();
        this.winnerComposerId = "";
        this.reasoning = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UiBestOfNJudgeFinalResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UiBestOfNJudgeFinalResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UiBestOfNJudgeFinalResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UiBestOfNJudgeFinalResult, a, b2);
      }
    };
    UiBestOfNJudgeFinalResult.runtime = proto3;
    UiBestOfNJudgeFinalResult.typeName = "aiserver.v1.UiBestOfNJudgeFinalResult";
    UiBestOfNJudgeFinalResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "winner_composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "reasoning",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamUiBestOfNJudgeClientMessage = class _StreamUiBestOfNJudgeClientMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamUiBestOfNJudgeClientMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamUiBestOfNJudgeClientMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamUiBestOfNJudgeClientMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUiBestOfNJudgeClientMessage, a, b2);
      }
    };
    StreamUiBestOfNJudgeClientMessage.runtime = proto3;
    StreamUiBestOfNJudgeClientMessage.typeName = "aiserver.v1.StreamUiBestOfNJudgeClientMessage";
    StreamUiBestOfNJudgeClientMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "start", kind: "message", T: StreamUiBestOfNJudgeStartRequest, oneof: "message" },
      { no: 2, name: "exec_client_message", kind: "message", T: ExecClientMessage, oneof: "message" },
      { no: 3, name: "exec_client_control_message", kind: "message", T: ExecClientControlMessage, oneof: "message" }
    ]);
    StreamUiBestOfNJudgeServerMessage = class _StreamUiBestOfNJudgeServerMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamUiBestOfNJudgeServerMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamUiBestOfNJudgeServerMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamUiBestOfNJudgeServerMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUiBestOfNJudgeServerMessage, a, b2);
      }
    };
    StreamUiBestOfNJudgeServerMessage.runtime = proto3;
    StreamUiBestOfNJudgeServerMessage.typeName = "aiserver.v1.StreamUiBestOfNJudgeServerMessage";
    StreamUiBestOfNJudgeServerMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "final_result", kind: "message", T: UiBestOfNJudgeFinalResult, oneof: "message" },
      { no: 2, name: "exec_server_message", kind: "message", T: ExecServerMessage, oneof: "message" },
      { no: 3, name: "exec_server_control_message", kind: "message", T: ExecServerControlMessage, oneof: "message" }
    ]);
    ContextRerankingRequest = class _ContextRerankingRequest extends Message {
      constructor(data) {
        super();
        this.chatConversationHistory = [];
        this.cppDiffTrajectories = [];
        this.candidateFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextRerankingRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextRerankingRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextRerankingRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextRerankingRequest, a, b2);
      }
    };
    ContextRerankingRequest.runtime = proto3;
    ContextRerankingRequest.typeName = "aiserver.v1.ContextRerankingRequest";
    ContextRerankingRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo, opt: true },
      { no: 2, name: "chat_conversation_history", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "cpp_diff_trajectories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 4, name: "candidate_files", kind: "message", T: ContextRerankingCandidateFile, repeated: true }
    ]);
    ContextRerankingResponse = class _ContextRerankingResponse extends Message {
      constructor(data) {
        super();
        this.rerankingScores = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextRerankingResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextRerankingResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextRerankingResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextRerankingResponse, a, b2);
      }
    };
    ContextRerankingResponse.runtime = proto3;
    ContextRerankingResponse.typeName = "aiserver.v1.ContextRerankingResponse";
    ContextRerankingResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "reranking_scores", kind: "scalar", T: 2, repeated: true }
    ]);
    NameTabRequest = class _NameTabRequest extends Message {
      constructor(data) {
        super();
        this.messages = [];
        this.isProject = false;
        this.credentials = { case: void 0 };
        this.conversationId = "";
        this.isSideChat = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NameTabRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NameTabRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NameTabRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NameTabRequest, a, b2);
      }
    };
    NameTabRequest.runtime = proto3;
    NameTabRequest.typeName = "aiserver.v1.NameTabRequest";
    NameTabRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "messages", kind: "message", T: ConversationMessage, repeated: true },
      {
        no: 2,
        name: "is_project",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "api_key_credentials", kind: "message", T: ApiKeyCredentials, oneof: "credentials" },
      { no: 4, name: "azure_credentials", kind: "message", T: AzureCredentials, oneof: "credentials" },
      { no: 5, name: "bedrock_credentials", kind: "message", T: BedrockCredentials, oneof: "credentials" },
      {
        no: 6,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "is_side_chat",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    NameTabResponse = class _NameTabResponse extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.reason = "";
        this.icon = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NameTabResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NameTabResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NameTabResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NameTabResponse, a, b2);
      }
    };
    NameTabResponse.runtime = proto3;
    NameTabResponse.typeName = "aiserver.v1.NameTabResponse";
    NameTabResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "icon",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TestModelStatusRequest = class _TestModelStatusRequest extends Message {
      constructor(data) {
        super();
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TestModelStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TestModelStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TestModelStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestModelStatusRequest, a, b2);
      }
    };
    TestModelStatusRequest.runtime = proto3;
    TestModelStatusRequest.typeName = "aiserver.v1.TestModelStatusRequest";
    TestModelStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TestModelStatusResponse = class _TestModelStatusResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.latency = 0;
        this.ttft = 0;
        this.maxTimeBetweenChunks = 0;
        this.serverTiming = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TestModelStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TestModelStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TestModelStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestModelStatusResponse, a, b2);
      }
    };
    TestModelStatusResponse.runtime = proto3;
    TestModelStatusResponse.typeName = "aiserver.v1.TestModelStatusResponse";
    TestModelStatusResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "latency",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 3,
        name: "ttft",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 4,
        name: "max_time_between_chunks",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 5,
        name: "server_timing",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EvaluatePromptHookRequest = class _EvaluatePromptHookRequest extends Message {
      constructor(data) {
        super();
        this.prompt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EvaluatePromptHookRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EvaluatePromptHookRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EvaluatePromptHookRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EvaluatePromptHookRequest, a, b2);
      }
    };
    EvaluatePromptHookRequest.runtime = proto3;
    EvaluatePromptHookRequest.typeName = "aiserver.v1.EvaluatePromptHookRequest";
    EvaluatePromptHookRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "hook_input_json", kind: "message", T: Value },
      { no: 3, name: "model_name", kind: "scalar", T: 9, opt: true }
    ]);
    EvaluatePromptHookResponse = class _EvaluatePromptHookResponse extends Message {
      constructor(data) {
        super();
        this.ok = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EvaluatePromptHookResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EvaluatePromptHookResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EvaluatePromptHookResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EvaluatePromptHookResponse, a, b2);
      }
    };
    EvaluatePromptHookResponse.runtime = proto3;
    EvaluatePromptHookResponse.typeName = "aiserver.v1.EvaluatePromptHookResponse";
    EvaluatePromptHookResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "ok",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "reason", kind: "scalar", T: 9, opt: true }
    ]);
    TryParseTypeScriptTreeSitterRequest = class _TryParseTypeScriptTreeSitterRequest extends Message {
      constructor(data) {
        super();
        this.workspaceRelativePath = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TryParseTypeScriptTreeSitterRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TryParseTypeScriptTreeSitterRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TryParseTypeScriptTreeSitterRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TryParseTypeScriptTreeSitterRequest, a, b2);
      }
    };
    TryParseTypeScriptTreeSitterRequest.runtime = proto3;
    TryParseTypeScriptTreeSitterRequest.typeName = "aiserver.v1.TryParseTypeScriptTreeSitterRequest";
    TryParseTypeScriptTreeSitterRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "workspace_relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TryParseTypeScriptTreeSitterResponse = class _TryParseTypeScriptTreeSitterResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TryParseTypeScriptTreeSitterResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TryParseTypeScriptTreeSitterResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TryParseTypeScriptTreeSitterResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TryParseTypeScriptTreeSitterResponse, a, b2);
      }
    };
    TryParseTypeScriptTreeSitterResponse.runtime = proto3;
    TryParseTypeScriptTreeSitterResponse.typeName = "aiserver.v1.TryParseTypeScriptTreeSitterResponse";
    TryParseTypeScriptTreeSitterResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DevOnlyGetPastRequestIdsRequest = class _DevOnlyGetPastRequestIdsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevOnlyGetPastRequestIdsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevOnlyGetPastRequestIdsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevOnlyGetPastRequestIdsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevOnlyGetPastRequestIdsRequest, a, b2);
      }
    };
    DevOnlyGetPastRequestIdsRequest.runtime = proto3;
    DevOnlyGetPastRequestIdsRequest.typeName = "aiserver.v1.DevOnlyGetPastRequestIdsRequest";
    DevOnlyGetPastRequestIdsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "count", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "page", kind: "scalar", T: 5, opt: true }
    ]);
    DevOnlyPastRequest = class _DevOnlyPastRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.dateTime = "";
        this.modelName = "";
        this.featureName = "";
        this.s3Uri = "";
        this.status = "";
        this.numPromptTokens = 0;
        this.numCompletionTokens = 0;
        this.apiCallMethod = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevOnlyPastRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevOnlyPastRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevOnlyPastRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevOnlyPastRequest, a, b2);
      }
    };
    DevOnlyPastRequest.runtime = proto3;
    DevOnlyPastRequest.typeName = "aiserver.v1.DevOnlyPastRequest";
    DevOnlyPastRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "date_time",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "model_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "feature_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "s3_uri",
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
        name: "num_prompt_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 8,
        name: "num_completion_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 9,
        name: "api_call_method",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DevOnlyGetPastRequestIdsResponse = class _DevOnlyGetPastRequestIdsResponse extends Message {
      constructor(data) {
        super();
        this.pastRequests = [];
        this.totalCount = 0;
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevOnlyGetPastRequestIdsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevOnlyGetPastRequestIdsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevOnlyGetPastRequestIdsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevOnlyGetPastRequestIdsResponse, a, b2);
      }
    };
    DevOnlyGetPastRequestIdsResponse.runtime = proto3;
    DevOnlyGetPastRequestIdsResponse.typeName = "aiserver.v1.DevOnlyGetPastRequestIdsResponse";
    DevOnlyGetPastRequestIdsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "past_requests", kind: "message", T: DevOnlyPastRequest, repeated: true },
      {
        no: 10,
        name: "total_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 11,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetCodebaseQuestionsResponse = class _GetCodebaseQuestionsResponse extends Message {
      constructor(data) {
        super();
        this.questions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCodebaseQuestionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCodebaseQuestionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCodebaseQuestionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCodebaseQuestionsResponse, a, b2);
      }
    };
    GetCodebaseQuestionsResponse.runtime = proto3;
    GetCodebaseQuestionsResponse.typeName = "aiserver.v1.GetCodebaseQuestionsResponse";
    GetCodebaseQuestionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "questions", kind: "scalar", T: 9, repeated: true }
    ]);
    AtSymbolOption = class _AtSymbolOption extends Message {
      constructor(data) {
        super();
        this.index = 0;
        this.text = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AtSymbolOption().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AtSymbolOption().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AtSymbolOption().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AtSymbolOption, a, b2);
      }
    };
    AtSymbolOption.runtime = proto3;
    AtSymbolOption.typeName = "aiserver.v1.AtSymbolOption";
    AtSymbolOption.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AtSymbolDependencyInformation = class _AtSymbolDependencyInformation extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.fromFile = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AtSymbolDependencyInformation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AtSymbolDependencyInformation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AtSymbolDependencyInformation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AtSymbolDependencyInformation, a, b2);
      }
    };
    AtSymbolDependencyInformation.runtime = proto3;
    AtSymbolDependencyInformation.typeName = "aiserver.v1.AtSymbolDependencyInformation";
    AtSymbolDependencyInformation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "from_file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetAtSymbolSuggestionsRequest = class _GetAtSymbolSuggestionsRequest extends Message {
      constructor(data) {
        super();
        this.atSymbolDependencies = [];
        this.atSymbolOptions = [];
        this.userQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetAtSymbolSuggestionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetAtSymbolSuggestionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetAtSymbolSuggestionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAtSymbolSuggestionsRequest, a, b2);
      }
    };
    GetAtSymbolSuggestionsRequest.runtime = proto3;
    GetAtSymbolSuggestionsRequest.typeName = "aiserver.v1.GetAtSymbolSuggestionsRequest";
    GetAtSymbolSuggestionsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file_info", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "at_symbol_dependencies", kind: "message", T: AtSymbolDependencyInformation, repeated: true },
      { no: 3, name: "at_symbol_options", kind: "message", T: AtSymbolOption, repeated: true },
      {
        no: 4,
        name: "user_query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    GetAtSymbolSuggestionsResponse = class _GetAtSymbolSuggestionsResponse extends Message {
      constructor(data) {
        super();
        this.indices = [];
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetAtSymbolSuggestionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetAtSymbolSuggestionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetAtSymbolSuggestionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAtSymbolSuggestionsResponse, a, b2);
      }
    };
    GetAtSymbolSuggestionsResponse.runtime = proto3;
    GetAtSymbolSuggestionsResponse.typeName = "aiserver.v1.GetAtSymbolSuggestionsResponse";
    GetAtSymbolSuggestionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "indices", kind: "scalar", T: 5, repeated: true },
      {
        no: 2,
        name: "explanation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CurrentFolderFileOrFolder = class _CurrentFolderFileOrFolder extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.isFolder = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CurrentFolderFileOrFolder().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CurrentFolderFileOrFolder().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CurrentFolderFileOrFolder().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFolderFileOrFolder, a, b2);
      }
    };
    CurrentFolderFileOrFolder.runtime = proto3;
    CurrentFolderFileOrFolder.typeName = "aiserver.v1.CurrentFolderFileOrFolder";
    CurrentFolderFileOrFolder.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_folder",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetTerminalCompletionRequest = class _GetTerminalCompletionRequest extends Message {
      constructor(data) {
        super();
        this.currentCommand = "";
        this.commandHistory = [];
        this.fileDiffHistories = [];
        this.commitHistory = [];
        this.pastResults = [];
        this.userPlatform = "";
        this.currentFolder = "";
        this.currentFolderStructure = [];
        this.relevantFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetTerminalCompletionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetTerminalCompletionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetTerminalCompletionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTerminalCompletionRequest, a, b2);
      }
    };
    GetTerminalCompletionRequest.runtime = proto3;
    GetTerminalCompletionRequest.typeName = "aiserver.v1.GetTerminalCompletionRequest";
    GetTerminalCompletionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "current_command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "command_history", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "file_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 5, name: "git_diff", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "commit_history", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "past_results", kind: "scalar", T: 9, repeated: true },
      { no: 8, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 9,
        name: "user_platform",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "current_folder",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 11, name: "current_folder_structure", kind: "message", T: CurrentFolderFileOrFolder, repeated: true },
      { no: 12, name: "relevant_files", kind: "message", T: File2, repeated: true }
    ]);
    GetTerminalCompletionResponse = class _GetTerminalCompletionResponse extends Message {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetTerminalCompletionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetTerminalCompletionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetTerminalCompletionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTerminalCompletionResponse, a, b2);
      }
    };
    GetTerminalCompletionResponse.runtime = proto3;
    GetTerminalCompletionResponse.typeName = "aiserver.v1.GetTerminalCompletionResponse";
    GetTerminalCompletionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    HeuristicsSelection = class _HeuristicsSelection extends Message {
      constructor(data) {
        super();
        this.type = HeuristicsSelection_HeuristicsSelectionType.UNSPECIFIED;
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeuristicsSelection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeuristicsSelection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeuristicsSelection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeuristicsSelection, a, b2);
      }
    };
    HeuristicsSelection.runtime = proto3;
    HeuristicsSelection.typeName = "aiserver.v1.HeuristicsSelection";
    HeuristicsSelection.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(HeuristicsSelection_HeuristicsSelectionType) },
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
      }
    ]);
    (function(HeuristicsSelection_HeuristicsSelectionType2) {
      HeuristicsSelection_HeuristicsSelectionType2[HeuristicsSelection_HeuristicsSelectionType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      HeuristicsSelection_HeuristicsSelectionType2[HeuristicsSelection_HeuristicsSelectionType2["GROUP"] = 1] = "GROUP";
      HeuristicsSelection_HeuristicsSelectionType2[HeuristicsSelection_HeuristicsSelectionType2["LINE"] = 2] = "LINE";
      HeuristicsSelection_HeuristicsSelectionType2[HeuristicsSelection_HeuristicsSelectionType2["FOLDING"] = 3] = "FOLDING";
    })(HeuristicsSelection_HeuristicsSelectionType || (HeuristicsSelection_HeuristicsSelectionType = {}));
    proto3.util.setEnumType(HeuristicsSelection_HeuristicsSelectionType, "aiserver.v1.HeuristicsSelection.HeuristicsSelectionType", [
      { no: 0, name: "HEURISTICS_SELECTION_TYPE_UNSPECIFIED" },
      { no: 1, name: "HEURISTICS_SELECTION_TYPE_GROUP" },
      { no: 2, name: "HEURISTICS_SELECTION_TYPE_LINE" },
      { no: 3, name: "HEURISTICS_SELECTION_TYPE_FOLDING" }
    ]);
    CalculateAutoSelectionRequest = class _CalculateAutoSelectionRequest extends Message {
      constructor(data) {
        super();
        this.heuristicsSelections = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CalculateAutoSelectionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CalculateAutoSelectionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CalculateAutoSelectionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CalculateAutoSelectionRequest, a, b2);
      }
    };
    CalculateAutoSelectionRequest.runtime = proto3;
    CalculateAutoSelectionRequest.typeName = "aiserver.v1.CalculateAutoSelectionRequest";
    CalculateAutoSelectionRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file_info", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "cursor_position", kind: "message", T: CursorPosition },
      { no: 3, name: "selection_range", kind: "message", T: SimpleRange },
      { no: 4, name: "model_details", kind: "message", T: ModelDetails },
      { no: 5, name: "heuristics_selections", kind: "message", T: HeuristicsSelection, repeated: true }
    ]);
    AutoSelectionInstructions = class _AutoSelectionInstructions extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AutoSelectionInstructions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AutoSelectionInstructions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AutoSelectionInstructions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoSelectionInstructions, a, b2);
      }
    };
    AutoSelectionInstructions.runtime = proto3;
    AutoSelectionInstructions.typeName = "aiserver.v1.AutoSelectionInstructions";
    AutoSelectionInstructions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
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
      }
    ]);
    AutoSelectionResult = class _AutoSelectionResult extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLine = 0;
        this.instructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AutoSelectionResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AutoSelectionResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AutoSelectionResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AutoSelectionResult, a, b2);
      }
    };
    AutoSelectionResult.runtime = proto3;
    AutoSelectionResult.typeName = "aiserver.v1.AutoSelectionResult";
    AutoSelectionResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "instructions", kind: "message", T: AutoSelectionInstructions, repeated: true }
    ]);
    CalculateAutoSelectionResponse = class _CalculateAutoSelectionResponse extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CalculateAutoSelectionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CalculateAutoSelectionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CalculateAutoSelectionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CalculateAutoSelectionResponse, a, b2);
      }
    };
    CalculateAutoSelectionResponse.runtime = proto3;
    CalculateAutoSelectionResponse.typeName = "aiserver.v1.CalculateAutoSelectionResponse";
    CalculateAutoSelectionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: AutoSelectionResult, repeated: true }
    ]);
    BackgroundCmdKRequest = class _BackgroundCmdKRequest extends Message {
      constructor(data) {
        super();
        this.instruction = "";
        this.type = BackgroundCmdKRequest_Type.UNSPECIFIED;
        this.proposedChangeHistory = [];
        this.relatedCodeBlocks = [];
        this.diffHistory = [];
        this.linterErrors = [];
        this.usefulTypes = [];
        this.recentlyViewedFiles = [];
        this.recentDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest, a, b2);
      }
    };
    BackgroundCmdKRequest.runtime = proto3;
    BackgroundCmdKRequest.typeName = "aiserver.v1.BackgroundCmdKRequest";
    BackgroundCmdKRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "instruction",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 3, name: "selection_range", kind: "message", T: SimpleRange },
      { no: 4, name: "type", kind: "enum", T: proto3.getEnumType(BackgroundCmdKRequest_Type) },
      { no: 5, name: "proposed_change_history", kind: "message", T: BackgroundCmdKRequest_ProposedChange, repeated: true },
      { no: 6, name: "related_code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 7, name: "diff_history", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 8, name: "linter_errors", kind: "message", T: BackgroundCmdKRequest_Lint, repeated: true },
      { no: 9, name: "useful_types", kind: "message", T: BackgroundCmdKRequest_UsefulType, repeated: true },
      { no: 10, name: "recently_viewed_files", kind: "message", T: BackgroundCmdKRequest_RecentlyViewedFile, repeated: true },
      { no: 11, name: "recent_diffs", kind: "message", T: BackgroundCmdKRequest_Diff, repeated: true },
      { no: 12, name: "multiple_completions", kind: "scalar", T: 8, opt: true }
    ]);
    (function(BackgroundCmdKRequest_Type2) {
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["REFLECT"] = 1] = "REFLECT";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["LOOP_ON_LINTS"] = 2] = "LOOP_ON_LINTS";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["CHAT_AND_APPLY"] = 3] = "CHAT_AND_APPLY";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["COALESCE_GENERATIONS"] = 4] = "COALESCE_GENERATIONS";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["CODEBASE_CHUNKS"] = 5] = "CODEBASE_CHUNKS";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["SPEC_AND_APPLY"] = 6] = "SPEC_AND_APPLY";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["ASK_CODEBASE"] = 7] = "ASK_CODEBASE";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["FINETUNED_INSTRUCTIONS"] = 8] = "FINETUNED_INSTRUCTIONS";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["USEFUL_TYPES"] = 9] = "USEFUL_TYPES";
      BackgroundCmdKRequest_Type2[BackgroundCmdKRequest_Type2["CHAT_AND_APPLY_UNDERSPECIFIED"] = 10] = "CHAT_AND_APPLY_UNDERSPECIFIED";
    })(BackgroundCmdKRequest_Type || (BackgroundCmdKRequest_Type = {}));
    proto3.util.setEnumType(BackgroundCmdKRequest_Type, "aiserver.v1.BackgroundCmdKRequest.Type", [
      { no: 0, name: "TYPE_UNSPECIFIED" },
      { no: 1, name: "TYPE_REFLECT" },
      { no: 2, name: "TYPE_LOOP_ON_LINTS" },
      { no: 3, name: "TYPE_CHAT_AND_APPLY" },
      { no: 4, name: "TYPE_COALESCE_GENERATIONS" },
      { no: 5, name: "TYPE_CODEBASE_CHUNKS" },
      { no: 6, name: "TYPE_SPEC_AND_APPLY" },
      { no: 7, name: "TYPE_ASK_CODEBASE" },
      { no: 8, name: "TYPE_FINETUNED_INSTRUCTIONS" },
      { no: 9, name: "TYPE_USEFUL_TYPES" },
      { no: 10, name: "TYPE_CHAT_AND_APPLY_UNDERSPECIFIED" }
    ]);
    BackgroundCmdKRequest_Lint = class _BackgroundCmdKRequest_Lint extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.relativeWorkspacePath = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        this.quickFixes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_Lint().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_Lint().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_Lint().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Lint, a, b2);
      }
    };
    BackgroundCmdKRequest_Lint.runtime = proto3;
    BackgroundCmdKRequest_Lint.typeName = "aiserver.v1.BackgroundCmdKRequest.Lint";
    BackgroundCmdKRequest_Lint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "severity",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 9, name: "quick_fixes", kind: "message", T: BackgroundCmdKRequest_Lint_QuickFix, repeated: true }
    ]);
    BackgroundCmdKRequest_Lint_QuickFix = class _BackgroundCmdKRequest_Lint_QuickFix extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_Lint_QuickFix().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_Lint_QuickFix().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_Lint_QuickFix().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Lint_QuickFix, a, b2);
      }
    };
    BackgroundCmdKRequest_Lint_QuickFix.runtime = proto3;
    BackgroundCmdKRequest_Lint_QuickFix.typeName = "aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix";
    BackgroundCmdKRequest_Lint_QuickFix.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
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
        name: "is_preferred",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "edits", kind: "message", T: BackgroundCmdKRequest_Lint_QuickFix_Edit, repeated: true }
    ]);
    BackgroundCmdKRequest_Lint_QuickFix_Edit = class _BackgroundCmdKRequest_Lint_QuickFix_Edit extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_Lint_QuickFix_Edit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_Lint_QuickFix_Edit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_Lint_QuickFix_Edit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Lint_QuickFix_Edit, a, b2);
      }
    };
    BackgroundCmdKRequest_Lint_QuickFix_Edit.runtime = proto3;
    BackgroundCmdKRequest_Lint_QuickFix_Edit.typeName = "aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix.Edit";
    BackgroundCmdKRequest_Lint_QuickFix_Edit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    BackgroundCmdKRequest_ProposedChange = class _BackgroundCmdKRequest_ProposedChange extends Message {
      constructor(data) {
        super();
        this.change = "";
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_ProposedChange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_ProposedChange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_ProposedChange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_ProposedChange, a, b2);
      }
    };
    BackgroundCmdKRequest_ProposedChange.runtime = proto3;
    BackgroundCmdKRequest_ProposedChange.typeName = "aiserver.v1.BackgroundCmdKRequest.ProposedChange";
    BackgroundCmdKRequest_ProposedChange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "change",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "linter_errors", kind: "message", T: BackgroundCmdKRequest_Lint, repeated: true }
    ]);
    BackgroundCmdKRequest_UsefulType = class _BackgroundCmdKRequest_UsefulType extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_UsefulType().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_UsefulType().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_UsefulType().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_UsefulType, a, b2);
      }
    };
    BackgroundCmdKRequest_UsefulType.runtime = proto3;
    BackgroundCmdKRequest_UsefulType.typeName = "aiserver.v1.BackgroundCmdKRequest.UsefulType";
    BackgroundCmdKRequest_UsefulType.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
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
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "score", kind: "scalar", T: 1, opt: true }
    ]);
    BackgroundCmdKRequest_RecentlyViewedFile = class _BackgroundCmdKRequest_RecentlyViewedFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.visibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_RecentlyViewedFile, a, b2);
      }
    };
    BackgroundCmdKRequest_RecentlyViewedFile.runtime = proto3;
    BackgroundCmdKRequest_RecentlyViewedFile.typeName = "aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile";
    BackgroundCmdKRequest_RecentlyViewedFile.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "visible_ranges", kind: "message", T: BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange, repeated: true }
    ]);
    BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange = class _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange extends Message {
      constructor(data) {
        super();
        this.startLineNumberInclusive = 0;
        this.endLineNumberExclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange, a, b2);
      }
    };
    BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange.runtime = proto3;
    BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange.typeName = "aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange";
    BackgroundCmdKRequest_RecentlyViewedFile_VisibleRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "viewed_at", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "global_order_descending", kind: "scalar", T: 5, opt: true }
    ]);
    BackgroundCmdKRequest_Diff = class _BackgroundCmdKRequest_Diff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.diff = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKRequest_Diff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKRequest_Diff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKRequest_Diff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKRequest_Diff, a, b2);
      }
    };
    BackgroundCmdKRequest_Diff.runtime = proto3;
    BackgroundCmdKRequest_Diff.typeName = "aiserver.v1.BackgroundCmdKRequest.Diff";
    BackgroundCmdKRequest_Diff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "diff",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BackgroundCmdKResponse = class _BackgroundCmdKResponse extends Message {
      constructor(data) {
        super();
        this.proposedChange = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKResponse, a, b2);
      }
    };
    BackgroundCmdKResponse.runtime = proto3;
    BackgroundCmdKResponse.typeName = "aiserver.v1.BackgroundCmdKResponse";
    BackgroundCmdKResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "proposed_change",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BackgroundCmdKEvalRequest = class _BackgroundCmdKEvalRequest extends Message {
      constructor(data) {
        super();
        this.instruction = "";
        this.groundTruth = "";
        this.experiment = BackgroundCmdKEvalRequest_Experiment.UNSPECIFIED;
        this.runAutomatedEval = false;
        this.proposedChangeHistory = [];
        this.commitNotes = [];
        this.relatedCodeBlocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKEvalRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKEvalRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKEvalRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest, a, b2);
      }
    };
    BackgroundCmdKEvalRequest.runtime = proto3;
    BackgroundCmdKEvalRequest.typeName = "aiserver.v1.BackgroundCmdKEvalRequest";
    BackgroundCmdKEvalRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "instruction",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 3, name: "selection_range", kind: "message", T: SimpleRange },
      {
        no: 4,
        name: "ground_truth",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "experiment", kind: "enum", T: proto3.getEnumType(BackgroundCmdKEvalRequest_Experiment) },
      {
        no: 6,
        name: "run_automated_eval",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "proposed_change_history", kind: "message", T: BackgroundCmdKEvalRequest_ProposedChange, repeated: true },
      { no: 8, name: "commit_notes", kind: "message", T: CommitNote, repeated: true },
      { no: 9, name: "related_code_blocks", kind: "message", T: CodeBlock, repeated: true }
    ]);
    (function(BackgroundCmdKEvalRequest_Experiment2) {
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["REFLECT"] = 1] = "REFLECT";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["CMD_K_ORIGINAL_RADIUS"] = 2] = "CMD_K_ORIGINAL_RADIUS";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["LOOP_ON_LINTS"] = 3] = "LOOP_ON_LINTS";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["CHAT_AND_APPLY"] = 4] = "CHAT_AND_APPLY";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["COMMIT_NOTES"] = 5] = "COMMIT_NOTES";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["COALESCE_GENERATIONS"] = 6] = "COALESCE_GENERATIONS";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["REWORD_INSTRUCTIONS"] = 7] = "REWORD_INSTRUCTIONS";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["CODEBASE_CHUNKS"] = 8] = "CODEBASE_CHUNKS";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["SPEC_AND_APPLY"] = 9] = "SPEC_AND_APPLY";
      BackgroundCmdKEvalRequest_Experiment2[BackgroundCmdKEvalRequest_Experiment2["ASK_CODEBASE"] = 10] = "ASK_CODEBASE";
    })(BackgroundCmdKEvalRequest_Experiment || (BackgroundCmdKEvalRequest_Experiment = {}));
    proto3.util.setEnumType(BackgroundCmdKEvalRequest_Experiment, "aiserver.v1.BackgroundCmdKEvalRequest.Experiment", [
      { no: 0, name: "EXPERIMENT_UNSPECIFIED" },
      { no: 1, name: "EXPERIMENT_REFLECT" },
      { no: 2, name: "EXPERIMENT_CMD_K_ORIGINAL_RADIUS" },
      { no: 3, name: "EXPERIMENT_LOOP_ON_LINTS" },
      { no: 4, name: "EXPERIMENT_CHAT_AND_APPLY" },
      { no: 5, name: "EXPERIMENT_COMMIT_NOTES" },
      { no: 6, name: "EXPERIMENT_COALESCE_GENERATIONS" },
      { no: 7, name: "EXPERIMENT_REWORD_INSTRUCTIONS" },
      { no: 8, name: "EXPERIMENT_CODEBASE_CHUNKS" },
      { no: 9, name: "EXPERIMENT_SPEC_AND_APPLY" },
      { no: 10, name: "EXPERIMENT_ASK_CODEBASE" }
    ]);
    BackgroundCmdKEvalRequest_Lint = class _BackgroundCmdKEvalRequest_Lint extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.relativeWorkspacePath = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        this.quickFixes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKEvalRequest_Lint().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKEvalRequest_Lint().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKEvalRequest_Lint().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_Lint, a, b2);
      }
    };
    BackgroundCmdKEvalRequest_Lint.runtime = proto3;
    BackgroundCmdKEvalRequest_Lint.typeName = "aiserver.v1.BackgroundCmdKEvalRequest.Lint";
    BackgroundCmdKEvalRequest_Lint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "severity",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 9, name: "quick_fixes", kind: "message", T: BackgroundCmdKEvalRequest_Lint_QuickFix, repeated: true }
    ]);
    BackgroundCmdKEvalRequest_Lint_QuickFix = class _BackgroundCmdKEvalRequest_Lint_QuickFix extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_Lint_QuickFix, a, b2);
      }
    };
    BackgroundCmdKEvalRequest_Lint_QuickFix.runtime = proto3;
    BackgroundCmdKEvalRequest_Lint_QuickFix.typeName = "aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix";
    BackgroundCmdKEvalRequest_Lint_QuickFix.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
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
        name: "is_preferred",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "edits", kind: "message", T: BackgroundCmdKEvalRequest_Lint_QuickFix_Edit, repeated: true }
    ]);
    BackgroundCmdKEvalRequest_Lint_QuickFix_Edit = class _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKEvalRequest_Lint_QuickFix_Edit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_Lint_QuickFix_Edit, a, b2);
      }
    };
    BackgroundCmdKEvalRequest_Lint_QuickFix_Edit.runtime = proto3;
    BackgroundCmdKEvalRequest_Lint_QuickFix_Edit.typeName = "aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix.Edit";
    BackgroundCmdKEvalRequest_Lint_QuickFix_Edit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    BackgroundCmdKEvalRequest_ProposedChange = class _BackgroundCmdKEvalRequest_ProposedChange extends Message {
      constructor(data) {
        super();
        this.change = "";
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKEvalRequest_ProposedChange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKEvalRequest_ProposedChange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKEvalRequest_ProposedChange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalRequest_ProposedChange, a, b2);
      }
    };
    BackgroundCmdKEvalRequest_ProposedChange.runtime = proto3;
    BackgroundCmdKEvalRequest_ProposedChange.typeName = "aiserver.v1.BackgroundCmdKEvalRequest.ProposedChange";
    BackgroundCmdKEvalRequest_ProposedChange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "change",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "linter_errors", kind: "message", T: BackgroundCmdKEvalRequest_Lint, repeated: true }
    ]);
    BackgroundCmdKEvalResponse = class _BackgroundCmdKEvalResponse extends Message {
      constructor(data) {
        super();
        this.proposedChange = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundCmdKEvalResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundCmdKEvalResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundCmdKEvalResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundCmdKEvalResponse, a, b2);
      }
    };
    BackgroundCmdKEvalResponse.runtime = proto3;
    BackgroundCmdKEvalResponse.typeName = "aiserver.v1.BackgroundCmdKEvalResponse";
    BackgroundCmdKEvalResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "proposed_change",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetThoughtAnnotationRequest = class _GetThoughtAnnotationRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetThoughtAnnotationRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetThoughtAnnotationRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetThoughtAnnotationRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetThoughtAnnotationRequest, a, b2);
      }
    };
    GetThoughtAnnotationRequest.runtime = proto3;
    GetThoughtAnnotationRequest.typeName = "aiserver.v1.GetThoughtAnnotationRequest";
    GetThoughtAnnotationRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdateVscodeProfileRequest = class _UpdateVscodeProfileRequest extends Message {
      constructor(data) {
        super();
        this.machineId = "";
        this.workspaceExtensions = [];
        this.extensions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateVscodeProfileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateVscodeProfileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateVscodeProfileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateVscodeProfileRequest, a, b2);
      }
    };
    UpdateVscodeProfileRequest.runtime = proto3;
    UpdateVscodeProfileRequest.typeName = "aiserver.v1.UpdateVscodeProfileRequest";
    UpdateVscodeProfileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "machine_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "workspace_extensions", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "extensions", kind: "scalar", T: 9, repeated: true }
    ]);
    UpdateVscodeProfileResponse = class _UpdateVscodeProfileResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateVscodeProfileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateVscodeProfileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateVscodeProfileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateVscodeProfileResponse, a, b2);
      }
    };
    UpdateVscodeProfileResponse.runtime = proto3;
    UpdateVscodeProfileResponse.typeName = "aiserver.v1.UpdateVscodeProfileResponse";
    UpdateVscodeProfileResponse.fields = proto3.util.newFieldList(() => []);
    GetThoughtAnnotationResponse = class _GetThoughtAnnotationResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetThoughtAnnotationResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetThoughtAnnotationResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetThoughtAnnotationResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetThoughtAnnotationResponse, a, b2);
      }
    };
    GetThoughtAnnotationResponse.runtime = proto3;
    GetThoughtAnnotationResponse.typeName = "aiserver.v1.GetThoughtAnnotationResponse";
    GetThoughtAnnotationResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "thought_annotation", kind: "message", T: AiThoughtAnnotation }
    ]);
    AiThoughtAnnotation = class _AiThoughtAnnotation extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.authId = "";
        this.thought = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiThoughtAnnotation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiThoughtAnnotation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiThoughtAnnotation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiThoughtAnnotation, a, b2);
      }
    };
    AiThoughtAnnotation.runtime = proto3;
    AiThoughtAnnotation.typeName = "aiserver.v1.AiThoughtAnnotation";
    AiThoughtAnnotation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "auth_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "debug_info", kind: "message", T: CmdKDebugInfo },
      {
        no: 4,
        name: "thought",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BulkEmbedRequest = class _BulkEmbedRequest extends Message {
      constructor(data) {
        super();
        this.texts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BulkEmbedRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BulkEmbedRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BulkEmbedRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkEmbedRequest, a, b2);
      }
    };
    BulkEmbedRequest.runtime = proto3;
    BulkEmbedRequest.typeName = "aiserver.v1.BulkEmbedRequest";
    BulkEmbedRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "texts", kind: "scalar", T: 9, repeated: true }
    ]);
    BulkEmbedResponse = class _BulkEmbedResponse extends Message {
      constructor(data) {
        super();
        this.embeddings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BulkEmbedResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BulkEmbedResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BulkEmbedResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BulkEmbedResponse, a, b2);
      }
    };
    BulkEmbedResponse.runtime = proto3;
    BulkEmbedResponse.typeName = "aiserver.v1.BulkEmbedResponse";
    BulkEmbedResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "embeddings", kind: "message", T: EmbeddingResponse, repeated: true }
    ]);
    EmbeddingResponse = class _EmbeddingResponse extends Message {
      constructor(data) {
        super();
        this.embedding = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EmbeddingResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EmbeddingResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EmbeddingResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EmbeddingResponse, a, b2);
      }
    };
    EmbeddingResponse.runtime = proto3;
    EmbeddingResponse.typeName = "aiserver.v1.EmbeddingResponse";
    EmbeddingResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "embedding", kind: "scalar", T: 1, repeated: true }
    ]);
    TakeNotesOnCommitDiffRequest = class _TakeNotesOnCommitDiffRequest extends Message {
      constructor(data) {
        super();
        this.commitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TakeNotesOnCommitDiffRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TakeNotesOnCommitDiffRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TakeNotesOnCommitDiffRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TakeNotesOnCommitDiffRequest, a, b2);
      }
    };
    TakeNotesOnCommitDiffRequest.runtime = proto3;
    TakeNotesOnCommitDiffRequest.typeName = "aiserver.v1.TakeNotesOnCommitDiffRequest";
    TakeNotesOnCommitDiffRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diff", kind: "message", T: CommitDiffString },
      {
        no: 2,
        name: "commit_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TakeNotesOnCommitDiffResponse = class _TakeNotesOnCommitDiffResponse extends Message {
      constructor(data) {
        super();
        this.notes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TakeNotesOnCommitDiffResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TakeNotesOnCommitDiffResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TakeNotesOnCommitDiffResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TakeNotesOnCommitDiffResponse, a, b2);
      }
    };
    TakeNotesOnCommitDiffResponse.runtime = proto3;
    TakeNotesOnCommitDiffResponse.typeName = "aiserver.v1.TakeNotesOnCommitDiffResponse";
    TakeNotesOnCommitDiffResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "notes", kind: "message", T: CommitNoteWithEmbeddings, repeated: true }
    ]);
    SimpleCommitWithDiff = class _SimpleCommitWithDiff extends Message {
      constructor(data) {
        super();
        this.commitHash = "";
        this.diff = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SimpleCommitWithDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SimpleCommitWithDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SimpleCommitWithDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimpleCommitWithDiff, a, b2);
      }
    };
    SimpleCommitWithDiff.runtime = proto3;
    SimpleCommitWithDiff.typeName = "aiserver.v1.SimpleCommitWithDiff";
    SimpleCommitWithDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "commit_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "diff",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IsCursorPredictionEnabledRequest = class _IsCursorPredictionEnabledRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsCursorPredictionEnabledRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsCursorPredictionEnabledRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsCursorPredictionEnabledRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsCursorPredictionEnabledRequest, a, b2);
      }
    };
    IsCursorPredictionEnabledRequest.runtime = proto3;
    IsCursorPredictionEnabledRequest.typeName = "aiserver.v1.IsCursorPredictionEnabledRequest";
    IsCursorPredictionEnabledRequest.fields = proto3.util.newFieldList(() => []);
    IsCursorPredictionEnabledResponse = class _IsCursorPredictionEnabledResponse extends Message {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsCursorPredictionEnabledResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsCursorPredictionEnabledResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsCursorPredictionEnabledResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsCursorPredictionEnabledResponse, a, b2);
      }
    };
    IsCursorPredictionEnabledResponse.runtime = proto3;
    IsCursorPredictionEnabledResponse.typeName = "aiserver.v1.IsCursorPredictionEnabledResponse";
    IsCursorPredictionEnabledResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamNextCursorPredictionRequest = class _StreamNextCursorPredictionRequest extends Message {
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
        this.fileSyncUpdates = [];
        this.fileVisibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamNextCursorPredictionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamNextCursorPredictionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamNextCursorPredictionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionRequest, a, b2);
      }
    };
    StreamNextCursorPredictionRequest.runtime = proto3;
    StreamNextCursorPredictionRequest.typeName = "aiserver.v1.StreamNextCursorPredictionRequest";
    StreamNextCursorPredictionRequest.fields = proto3.util.newFieldList(() => [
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
      { no: 19, name: "file_sync_updates", kind: "message", T: FilesyncUpdateWithModelVersion, repeated: true },
      { no: 20, name: "file_visible_ranges", kind: "message", T: StreamNextCursorPredictionRequest_FileVisibleRange, repeated: true }
    ]);
    StreamNextCursorPredictionRequest_VisibleRange = class _StreamNextCursorPredictionRequest_VisibleRange extends Message {
      constructor(data) {
        super();
        this.startLineNumberInclusive = 0;
        this.endLineNumberExclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamNextCursorPredictionRequest_VisibleRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamNextCursorPredictionRequest_VisibleRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamNextCursorPredictionRequest_VisibleRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionRequest_VisibleRange, a, b2);
      }
    };
    StreamNextCursorPredictionRequest_VisibleRange.runtime = proto3;
    StreamNextCursorPredictionRequest_VisibleRange.typeName = "aiserver.v1.StreamNextCursorPredictionRequest.VisibleRange";
    StreamNextCursorPredictionRequest_VisibleRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    StreamNextCursorPredictionRequest_FileVisibleRange = class _StreamNextCursorPredictionRequest_FileVisibleRange extends Message {
      constructor(data) {
        super();
        this.filename = "";
        this.visibleRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamNextCursorPredictionRequest_FileVisibleRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamNextCursorPredictionRequest_FileVisibleRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamNextCursorPredictionRequest_FileVisibleRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionRequest_FileVisibleRange, a, b2);
      }
    };
    StreamNextCursorPredictionRequest_FileVisibleRange.runtime = proto3;
    StreamNextCursorPredictionRequest_FileVisibleRange.typeName = "aiserver.v1.StreamNextCursorPredictionRequest.FileVisibleRange";
    StreamNextCursorPredictionRequest_FileVisibleRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "filename",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "visible_ranges", kind: "message", T: StreamNextCursorPredictionRequest_VisibleRange, repeated: true }
    ]);
    StreamNextCursorPredictionResponse = class _StreamNextCursorPredictionResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamNextCursorPredictionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamNextCursorPredictionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamNextCursorPredictionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNextCursorPredictionResponse, a, b2);
      }
    };
    StreamNextCursorPredictionResponse.runtime = proto3;
    StreamNextCursorPredictionResponse.typeName = "aiserver.v1.StreamNextCursorPredictionResponse";
    StreamNextCursorPredictionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text", kind: "scalar", T: 9, oneof: "response" },
      { no: 2, name: "line_number", kind: "scalar", T: 5, oneof: "response" },
      { no: 3, name: "is_not_in_range", kind: "scalar", T: 8, oneof: "response" },
      { no: 4, name: "file_name", kind: "scalar", T: 9, oneof: "response" }
    ]);
    StreamWebCmdKV1Request = class _StreamWebCmdKV1Request extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.fileContents = "";
        this.prompt = "";
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamWebCmdKV1Request().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamWebCmdKV1Request().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamWebCmdKV1Request().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamWebCmdKV1Request, a, b2);
      }
    };
    StreamWebCmdKV1Request.runtime = proto3;
    StreamWebCmdKV1Request.typeName = "aiserver.v1.StreamWebCmdKV1Request";
    StreamWebCmdKV1Request.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_contents",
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
      },
      { no: 4, name: "selection_range", kind: "message", T: LineRange },
      { no: 5, name: "model_details", kind: "message", T: ModelDetails },
      { no: 10, name: "images", kind: "message", T: ImageProto2, repeated: true }
    ]);
    StreamWebCmdKV1Response = class _StreamWebCmdKV1Response extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamWebCmdKV1Response().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamWebCmdKV1Response().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamWebCmdKV1Response().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamWebCmdKV1Response, a, b2);
      }
    };
    StreamWebCmdKV1Response.runtime = proto3;
    StreamWebCmdKV1Response.typeName = "aiserver.v1.StreamWebCmdKV1Response";
    StreamWebCmdKV1Response.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cmd_k_response", kind: "message", T: StreamCmdKResponse }
    ]);
    ContextScoresRequest = class _ContextScoresRequest extends Message {
      constructor(data) {
        super();
        this.sourceRange = "";
        this.methodSignatures = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextScoresRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextScoresRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextScoresRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextScoresRequest, a, b2);
      }
    };
    ContextScoresRequest.runtime = proto3;
    ContextScoresRequest.typeName = "aiserver.v1.ContextScoresRequest";
    ContextScoresRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "source_range",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "method_signatures", kind: "scalar", T: 9, repeated: true }
    ]);
    ContextScoresResponse = class _ContextScoresResponse extends Message {
      constructor(data) {
        super();
        this.scores = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextScoresResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextScoresResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextScoresResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextScoresResponse, a, b2);
      }
    };
    ContextScoresResponse.runtime = proto3;
    ContextScoresResponse.typeName = "aiserver.v1.ContextScoresResponse";
    ContextScoresResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "scores", kind: "scalar", T: 2, repeated: true }
    ]);
    ReportGenerationFeedbackRequest = class _ReportGenerationFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.feedbackType = ReportGenerationFeedbackRequest_FeedbackType.UNSPECIFIED;
        this.requestId = "";
        this.source = ReportGenerationFeedbackRequest_Source.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportGenerationFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportGenerationFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportGenerationFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGenerationFeedbackRequest, a, b2);
      }
    };
    ReportGenerationFeedbackRequest.runtime = proto3;
    ReportGenerationFeedbackRequest.typeName = "aiserver.v1.ReportGenerationFeedbackRequest";
    ReportGenerationFeedbackRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "feedback_type", kind: "enum", T: proto3.getEnumType(ReportGenerationFeedbackRequest_FeedbackType) },
      {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "comment", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "stars_overall", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "stars_speed", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "stars_accuracy", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "stars_style_taste", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "never_ask_again", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "did_popup", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "source", kind: "enum", T: proto3.getEnumType(ReportGenerationFeedbackRequest_Source) }
    ]);
    (function(ReportGenerationFeedbackRequest_FeedbackType2) {
      ReportGenerationFeedbackRequest_FeedbackType2[ReportGenerationFeedbackRequest_FeedbackType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportGenerationFeedbackRequest_FeedbackType2[ReportGenerationFeedbackRequest_FeedbackType2["THUMBS_UP"] = 1] = "THUMBS_UP";
      ReportGenerationFeedbackRequest_FeedbackType2[ReportGenerationFeedbackRequest_FeedbackType2["THUMBS_DOWN"] = 2] = "THUMBS_DOWN";
      ReportGenerationFeedbackRequest_FeedbackType2[ReportGenerationFeedbackRequest_FeedbackType2["NEUTRAL"] = 3] = "NEUTRAL";
      ReportGenerationFeedbackRequest_FeedbackType2[ReportGenerationFeedbackRequest_FeedbackType2["STARS"] = 4] = "STARS";
    })(ReportGenerationFeedbackRequest_FeedbackType || (ReportGenerationFeedbackRequest_FeedbackType = {}));
    proto3.util.setEnumType(ReportGenerationFeedbackRequest_FeedbackType, "aiserver.v1.ReportGenerationFeedbackRequest.FeedbackType", [
      { no: 0, name: "FEEDBACK_TYPE_UNSPECIFIED" },
      { no: 1, name: "FEEDBACK_TYPE_THUMBS_UP" },
      { no: 2, name: "FEEDBACK_TYPE_THUMBS_DOWN" },
      { no: 3, name: "FEEDBACK_TYPE_NEUTRAL" },
      { no: 4, name: "FEEDBACK_TYPE_STARS" }
    ]);
    (function(ReportGenerationFeedbackRequest_Source2) {
      ReportGenerationFeedbackRequest_Source2[ReportGenerationFeedbackRequest_Source2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportGenerationFeedbackRequest_Source2[ReportGenerationFeedbackRequest_Source2["INLINE"] = 1] = "INLINE";
      ReportGenerationFeedbackRequest_Source2[ReportGenerationFeedbackRequest_Source2["VIBEOMETER"] = 2] = "VIBEOMETER";
    })(ReportGenerationFeedbackRequest_Source || (ReportGenerationFeedbackRequest_Source = {}));
    proto3.util.setEnumType(ReportGenerationFeedbackRequest_Source, "aiserver.v1.ReportGenerationFeedbackRequest.Source", [
      { no: 0, name: "SOURCE_UNSPECIFIED" },
      { no: 1, name: "SOURCE_INLINE" },
      { no: 2, name: "SOURCE_VIBEOMETER" }
    ]);
    ReportGenerationFeedbackResponse = class _ReportGenerationFeedbackResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportGenerationFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportGenerationFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportGenerationFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGenerationFeedbackResponse, a, b2);
      }
    };
    ReportGenerationFeedbackResponse.runtime = proto3;
    ReportGenerationFeedbackResponse.typeName = "aiserver.v1.ReportGenerationFeedbackResponse";
    ReportGenerationFeedbackResponse.fields = proto3.util.newFieldList(() => []);
    ReportAgentFeedbackRequest = class _ReportAgentFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.sentiment = ReportAgentFeedbackRequest_Sentiment.UNSPECIFIED;
        this.categories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAgentFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAgentFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAgentFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentFeedbackRequest, a, b2);
      }
    };
    ReportAgentFeedbackRequest.runtime = proto3;
    ReportAgentFeedbackRequest.typeName = "aiserver.v1.ReportAgentFeedbackRequest";
    ReportAgentFeedbackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "sentiment", kind: "enum", T: proto3.getEnumType(ReportAgentFeedbackRequest_Sentiment) },
      { no: 3, name: "categories", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "comment", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "canonical_model_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "source", kind: "enum", T: proto3.getEnumType(ReportAgentFeedbackRequest_Source), opt: true },
      { no: 7, name: "variant", kind: "enum", T: proto3.getEnumType(ReportAgentFeedbackRequest_Variant), opt: true }
    ]);
    (function(ReportAgentFeedbackRequest_Sentiment2) {
      ReportAgentFeedbackRequest_Sentiment2[ReportAgentFeedbackRequest_Sentiment2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportAgentFeedbackRequest_Sentiment2[ReportAgentFeedbackRequest_Sentiment2["UP"] = 1] = "UP";
      ReportAgentFeedbackRequest_Sentiment2[ReportAgentFeedbackRequest_Sentiment2["DOWN"] = 2] = "DOWN";
      ReportAgentFeedbackRequest_Sentiment2[ReportAgentFeedbackRequest_Sentiment2["RETRACTED"] = 3] = "RETRACTED";
    })(ReportAgentFeedbackRequest_Sentiment || (ReportAgentFeedbackRequest_Sentiment = {}));
    proto3.util.setEnumType(ReportAgentFeedbackRequest_Sentiment, "aiserver.v1.ReportAgentFeedbackRequest.Sentiment", [
      { no: 0, name: "SENTIMENT_UNSPECIFIED" },
      { no: 1, name: "SENTIMENT_UP" },
      { no: 2, name: "SENTIMENT_DOWN" },
      { no: 3, name: "SENTIMENT_RETRACTED" }
    ]);
    (function(ReportAgentFeedbackRequest_Source2) {
      ReportAgentFeedbackRequest_Source2[ReportAgentFeedbackRequest_Source2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportAgentFeedbackRequest_Source2[ReportAgentFeedbackRequest_Source2["IDE"] = 1] = "IDE";
      ReportAgentFeedbackRequest_Source2[ReportAgentFeedbackRequest_Source2["GLASS"] = 2] = "GLASS";
    })(ReportAgentFeedbackRequest_Source || (ReportAgentFeedbackRequest_Source = {}));
    proto3.util.setEnumType(ReportAgentFeedbackRequest_Source, "aiserver.v1.ReportAgentFeedbackRequest.Source", [
      { no: 0, name: "SOURCE_UNSPECIFIED" },
      { no: 1, name: "SOURCE_IDE" },
      { no: 2, name: "SOURCE_GLASS" }
    ]);
    (function(ReportAgentFeedbackRequest_Variant2) {
      ReportAgentFeedbackRequest_Variant2[ReportAgentFeedbackRequest_Variant2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportAgentFeedbackRequest_Variant2[ReportAgentFeedbackRequest_Variant2["PROMINENT"] = 1] = "PROMINENT";
      ReportAgentFeedbackRequest_Variant2[ReportAgentFeedbackRequest_Variant2["INLINE"] = 2] = "INLINE";
    })(ReportAgentFeedbackRequest_Variant || (ReportAgentFeedbackRequest_Variant = {}));
    proto3.util.setEnumType(ReportAgentFeedbackRequest_Variant, "aiserver.v1.ReportAgentFeedbackRequest.Variant", [
      { no: 0, name: "VARIANT_UNSPECIFIED" },
      { no: 1, name: "VARIANT_PROMINENT" },
      { no: 2, name: "VARIANT_INLINE" }
    ]);
    ReportAgentFeedbackResponse = class _ReportAgentFeedbackResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAgentFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAgentFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAgentFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentFeedbackResponse, a, b2);
      }
    };
    ReportAgentFeedbackResponse.runtime = proto3;
    ReportAgentFeedbackResponse.typeName = "aiserver.v1.ReportAgentFeedbackResponse";
    ReportAgentFeedbackResponse.fields = proto3.util.newFieldList(() => []);
    ReportAgentMessageFeedbackRequest = class _ReportAgentMessageFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.bubbleId = "";
        this.selectedText = "";
        this.comment = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAgentMessageFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAgentMessageFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAgentMessageFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentMessageFeedbackRequest, a, b2);
      }
    };
    ReportAgentMessageFeedbackRequest.runtime = proto3;
    ReportAgentMessageFeedbackRequest.typeName = "aiserver.v1.ReportAgentMessageFeedbackRequest";
    ReportAgentMessageFeedbackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "composer_id", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "selected_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "selection_start", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "selection_end", kind: "scalar", T: 5, opt: true },
      {
        no: 7,
        name: "comment",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "canonical_model_name", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "category", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "sentiment", kind: "scalar", T: 9, opt: true }
    ]);
    ReportAgentMessageFeedbackResponse = class _ReportAgentMessageFeedbackResponse extends Message {
      constructor(data) {
        super();
        this.s3Uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAgentMessageFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAgentMessageFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAgentMessageFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAgentMessageFeedbackResponse, a, b2);
      }
    };
    ReportAgentMessageFeedbackResponse.runtime = proto3;
    ReportAgentMessageFeedbackResponse.typeName = "aiserver.v1.ReportAgentMessageFeedbackResponse";
    ReportAgentMessageFeedbackResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "s3_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportAutoRoutingResultFeedbackRequest = class _ReportAutoRoutingResultFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.rating = "";
        this.source = "";
        this.displayedModelLabel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAutoRoutingResultFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAutoRoutingResultFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAutoRoutingResultFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAutoRoutingResultFeedbackRequest, a, b2);
      }
    };
    ReportAutoRoutingResultFeedbackRequest.runtime = proto3;
    ReportAutoRoutingResultFeedbackRequest.typeName = "aiserver.v1.ReportAutoRoutingResultFeedbackRequest";
    ReportAutoRoutingResultFeedbackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rating",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "displayed_model_label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportAutoRoutingResultFeedbackResponse = class _ReportAutoRoutingResultFeedbackResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAutoRoutingResultFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAutoRoutingResultFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAutoRoutingResultFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAutoRoutingResultFeedbackResponse, a, b2);
      }
    };
    ReportAutoRoutingResultFeedbackResponse.runtime = proto3;
    ReportAutoRoutingResultFeedbackResponse.typeName = "aiserver.v1.ReportAutoRoutingResultFeedbackResponse";
    ReportAutoRoutingResultFeedbackResponse.fields = proto3.util.newFieldList(() => []);
    ShowWelcomeScreenRequest = class _ShowWelcomeScreenRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShowWelcomeScreenRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShowWelcomeScreenRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShowWelcomeScreenRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShowWelcomeScreenRequest, a, b2);
      }
    };
    ShowWelcomeScreenRequest.runtime = proto3;
    ShowWelcomeScreenRequest.typeName = "aiserver.v1.ShowWelcomeScreenRequest";
    ShowWelcomeScreenRequest.fields = proto3.util.newFieldList(() => []);
    ShowWelcomeScreenResponse = class _ShowWelcomeScreenResponse extends Message {
      constructor(data) {
        super();
        this.enableCards = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShowWelcomeScreenResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShowWelcomeScreenResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShowWelcomeScreenResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShowWelcomeScreenResponse, a, b2);
      }
    };
    ShowWelcomeScreenResponse.runtime = proto3;
    ShowWelcomeScreenResponse.typeName = "aiserver.v1.ShowWelcomeScreenResponse";
    ShowWelcomeScreenResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "enable_cards", kind: "scalar", T: 9, repeated: true }
    ]);
    AiProjectRequest = class _AiProjectRequest extends Message {
      constructor(data) {
        super();
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiProjectRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiProjectRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiProjectRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiProjectRequest, a, b2);
      }
    };
    AiProjectRequest.runtime = proto3;
    AiProjectRequest.typeName = "aiserver.v1.AiProjectRequest";
    AiProjectRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    AiProjectResponse = class _AiProjectResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiProjectResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiProjectResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiProjectResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiProjectResponse, a, b2);
      }
    };
    AiProjectResponse.runtime = proto3;
    AiProjectResponse.typeName = "aiserver.v1.AiProjectResponse";
    AiProjectResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ToCamelCaseRequest = class _ToCamelCaseRequest extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ToCamelCaseRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ToCamelCaseRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ToCamelCaseRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToCamelCaseRequest, a, b2);
      }
    };
    ToCamelCaseRequest.runtime = proto3;
    ToCamelCaseRequest.typeName = "aiserver.v1.ToCamelCaseRequest";
    ToCamelCaseRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ToCamelCaseResponse = class _ToCamelCaseResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ToCamelCaseResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ToCamelCaseResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ToCamelCaseResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToCamelCaseResponse, a, b2);
      }
    };
    ToCamelCaseResponse.runtime = proto3;
    ToCamelCaseResponse.typeName = "aiserver.v1.ToCamelCaseResponse";
    ToCamelCaseResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamPriomptPromptRequest = class _StreamPriomptPromptRequest extends Message {
      constructor(data) {
        super();
        this.promptProps = "";
        this.promptPropsTypeName = "";
        this.skipLoginCheck = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPriomptPromptRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPriomptPromptRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPriomptPromptRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPriomptPromptRequest, a, b2);
      }
    };
    StreamPriomptPromptRequest.runtime = proto3;
    StreamPriomptPromptRequest.typeName = "aiserver.v1.StreamPriomptPromptRequest";
    StreamPriomptPromptRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "prompt_props",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "prompt_props_type_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "skip_login_check",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    StreamPriomptPromptResponse = class _StreamPriomptPromptResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPriomptPromptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPriomptPromptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPriomptPromptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPriomptPromptResponse, a, b2);
      }
    };
    StreamPriomptPromptResponse.runtime = proto3;
    StreamPriomptPromptResponse.typeName = "aiserver.v1.StreamPriomptPromptResponse";
    StreamPriomptPromptResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckFeatureStatusRequest = class _CheckFeatureStatusRequest extends Message {
      constructor(data) {
        super();
        this.featureName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckFeatureStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckFeatureStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckFeatureStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeatureStatusRequest, a, b2);
      }
    };
    CheckFeatureStatusRequest.runtime = proto3;
    CheckFeatureStatusRequest.typeName = "aiserver.v1.CheckFeatureStatusRequest";
    CheckFeatureStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "feature_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckFeaturesStatusRequest = class _CheckFeaturesStatusRequest extends Message {
      constructor(data) {
        super();
        this.featureNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckFeaturesStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckFeaturesStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckFeaturesStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeaturesStatusRequest, a, b2);
      }
    };
    CheckFeaturesStatusRequest.runtime = proto3;
    CheckFeaturesStatusRequest.typeName = "aiserver.v1.CheckFeaturesStatusRequest";
    CheckFeaturesStatusRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "feature_names", kind: "scalar", T: 9, repeated: true }
    ]);
    CheckFeaturesStatusResponse = class _CheckFeaturesStatusResponse extends Message {
      constructor(data) {
        super();
        this.featureStatuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckFeaturesStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckFeaturesStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckFeaturesStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeaturesStatusResponse, a, b2);
      }
    };
    CheckFeaturesStatusResponse.runtime = proto3;
    CheckFeaturesStatusResponse.typeName = "aiserver.v1.CheckFeaturesStatusResponse";
    CheckFeaturesStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "feature_statuses", kind: "message", T: CheckFeaturesStatusResponse_FeatureStatus, repeated: true }
    ]);
    CheckFeaturesStatusResponse_FeatureStatus = class _CheckFeaturesStatusResponse_FeatureStatus extends Message {
      constructor(data) {
        super();
        this.featureName = "";
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckFeaturesStatusResponse_FeatureStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckFeaturesStatusResponse_FeatureStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckFeaturesStatusResponse_FeatureStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeaturesStatusResponse_FeatureStatus, a, b2);
      }
    };
    CheckFeaturesStatusResponse_FeatureStatus.runtime = proto3;
    CheckFeaturesStatusResponse_FeatureStatus.typeName = "aiserver.v1.CheckFeaturesStatusResponse.FeatureStatus";
    CheckFeaturesStatusResponse_FeatureStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "feature_name",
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
      }
    ]);
    GetEffectiveTokenLimitRequest = class _GetEffectiveTokenLimitRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEffectiveTokenLimitRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEffectiveTokenLimitRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEffectiveTokenLimitRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveTokenLimitRequest, a, b2);
      }
    };
    GetEffectiveTokenLimitRequest.runtime = proto3;
    GetEffectiveTokenLimitRequest.typeName = "aiserver.v1.GetEffectiveTokenLimitRequest";
    GetEffectiveTokenLimitRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    GetEffectiveTokenLimitResponse = class _GetEffectiveTokenLimitResponse extends Message {
      constructor(data) {
        super();
        this.tokenLimit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEffectiveTokenLimitResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEffectiveTokenLimitResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEffectiveTokenLimitResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEffectiveTokenLimitResponse, a, b2);
      }
    };
    GetEffectiveTokenLimitResponse.runtime = proto3;
    GetEffectiveTokenLimitResponse.typeName = "aiserver.v1.GetEffectiveTokenLimitResponse";
    GetEffectiveTokenLimitResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "token_limit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CheckFeatureStatusResponse = class _CheckFeatureStatusResponse extends Message {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckFeatureStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckFeatureStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckFeatureStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckFeatureStatusResponse, a, b2);
      }
    };
    CheckFeatureStatusResponse.runtime = proto3;
    CheckFeatureStatusResponse.typeName = "aiserver.v1.CheckFeatureStatusResponse";
    CheckFeatureStatusResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CheckNumberConfigRequest = class _CheckNumberConfigRequest extends Message {
      constructor(data) {
        super();
        this.key = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckNumberConfigRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckNumberConfigRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckNumberConfigRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigRequest, a, b2);
      }
    };
    CheckNumberConfigRequest.runtime = proto3;
    CheckNumberConfigRequest.typeName = "aiserver.v1.CheckNumberConfigRequest";
    CheckNumberConfigRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckNumberConfigResponse = class _CheckNumberConfigResponse extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckNumberConfigResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckNumberConfigResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckNumberConfigResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigResponse, a, b2);
      }
    };
    CheckNumberConfigResponse.runtime = proto3;
    CheckNumberConfigResponse.typeName = "aiserver.v1.CheckNumberConfigResponse";
    CheckNumberConfigResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CheckNumberConfigsRequest = class _CheckNumberConfigsRequest extends Message {
      constructor(data) {
        super();
        this.configNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckNumberConfigsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckNumberConfigsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckNumberConfigsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigsRequest, a, b2);
      }
    };
    CheckNumberConfigsRequest.runtime = proto3;
    CheckNumberConfigsRequest.typeName = "aiserver.v1.CheckNumberConfigsRequest";
    CheckNumberConfigsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "config_names", kind: "scalar", T: 9, repeated: true }
    ]);
    CheckNumberConfigsResponse = class _CheckNumberConfigsResponse extends Message {
      constructor(data) {
        super();
        this.configs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckNumberConfigsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckNumberConfigsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckNumberConfigsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigsResponse, a, b2);
      }
    };
    CheckNumberConfigsResponse.runtime = proto3;
    CheckNumberConfigsResponse.typeName = "aiserver.v1.CheckNumberConfigsResponse";
    CheckNumberConfigsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "configs", kind: "message", T: CheckNumberConfigsResponse_Config, repeated: true }
    ]);
    CheckNumberConfigsResponse_Config = class _CheckNumberConfigsResponse_Config extends Message {
      constructor(data) {
        super();
        this.configName = "";
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckNumberConfigsResponse_Config().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckNumberConfigsResponse_Config().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckNumberConfigsResponse_Config().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckNumberConfigsResponse_Config, a, b2);
      }
    };
    CheckNumberConfigsResponse_Config.runtime = proto3;
    CheckNumberConfigsResponse_Config.typeName = "aiserver.v1.CheckNumberConfigsResponse.Config";
    CheckNumberConfigsResponse_Config.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "config_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    IntentPredictionRequest = class _IntentPredictionRequest extends Message {
      constructor(data) {
        super();
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IntentPredictionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IntentPredictionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IntentPredictionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionRequest, a, b2);
      }
    };
    IntentPredictionRequest.runtime = proto3;
    IntentPredictionRequest.typeName = "aiserver.v1.IntentPredictionRequest";
    IntentPredictionRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "messages", kind: "message", T: ConversationMessage, repeated: true },
      { no: 2, name: "context_options", kind: "message", T: ContextOptions },
      { no: 3, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    IntentPredictionResponse = class _IntentPredictionResponse extends Message {
      constructor(data) {
        super();
        this.useGlobalContext = false;
        this.useWithFolderContext = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IntentPredictionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IntentPredictionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IntentPredictionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse, a, b2);
      }
    };
    IntentPredictionResponse.runtime = proto3;
    IntentPredictionResponse.typeName = "aiserver.v1.IntentPredictionResponse";
    IntentPredictionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chosen_documentation", kind: "message", T: IntentPredictionResponse_ChosenDocumentation },
      { no: 2, name: "chosen_file_contents", kind: "message", T: IntentPredictionResponse_ChosenFileContents },
      { no: 3, name: "chosen_linter_diagnostics", kind: "message", T: IntentPredictionResponse_ChosenLinterDiagnostics },
      {
        no: 4,
        name: "use_global_context",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "use_with_folder_context",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    IntentPredictionResponse_ChosenDocumentation = class _IntentPredictionResponse_ChosenDocumentation extends Message {
      constructor(data) {
        super();
        this.docIndices = [];
        this.docIdentifiers = [];
        this.docNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IntentPredictionResponse_ChosenDocumentation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IntentPredictionResponse_ChosenDocumentation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IntentPredictionResponse_ChosenDocumentation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse_ChosenDocumentation, a, b2);
      }
    };
    IntentPredictionResponse_ChosenDocumentation.runtime = proto3;
    IntentPredictionResponse_ChosenDocumentation.typeName = "aiserver.v1.IntentPredictionResponse.ChosenDocumentation";
    IntentPredictionResponse_ChosenDocumentation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "doc_indices", kind: "scalar", T: 5, repeated: true },
      { no: 2, name: "doc_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "doc_names", kind: "scalar", T: 9, repeated: true }
    ]);
    IntentPredictionResponse_ChosenFileContents = class _IntentPredictionResponse_ChosenFileContents extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IntentPredictionResponse_ChosenFileContents().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IntentPredictionResponse_ChosenFileContents().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IntentPredictionResponse_ChosenFileContents().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse_ChosenFileContents, a, b2);
      }
    };
    IntentPredictionResponse_ChosenFileContents.runtime = proto3;
    IntentPredictionResponse_ChosenFileContents.typeName = "aiserver.v1.IntentPredictionResponse.ChosenFileContents";
    IntentPredictionResponse_ChosenFileContents.fields = proto3.util.newFieldList(() => []);
    IntentPredictionResponse_ChosenLinterDiagnostics = class _IntentPredictionResponse_ChosenLinterDiagnostics extends Message {
      constructor(data) {
        super();
        this.diagnosticIndices = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IntentPredictionResponse_ChosenLinterDiagnostics().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IntentPredictionResponse_ChosenLinterDiagnostics().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IntentPredictionResponse_ChosenLinterDiagnostics().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IntentPredictionResponse_ChosenLinterDiagnostics, a, b2);
      }
    };
    IntentPredictionResponse_ChosenLinterDiagnostics.runtime = proto3;
    IntentPredictionResponse_ChosenLinterDiagnostics.typeName = "aiserver.v1.IntentPredictionResponse.ChosenLinterDiagnostics";
    IntentPredictionResponse_ChosenLinterDiagnostics.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diagnostic_indices", kind: "scalar", T: 5, repeated: true }
    ]);
    ContextOptions = class _ContextOptions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions, a, b2);
      }
    };
    ContextOptions.runtime = proto3;
    ContextOptions.typeName = "aiserver.v1.ContextOptions";
    ContextOptions.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "all_documentation", kind: "message", T: ContextOptions_AllDocumentation },
      { no: 2, name: "current_file_contents", kind: "message", T: ContextOptions_CurrentFileContents },
      { no: 3, name: "linter_diagnostics", kind: "message", T: ContextOptions_LinterDiagnostics },
      { no: 4, name: "global_context", kind: "message", T: ContextOptions_GlobalContext }
    ]);
    ContextOptions_AllDocumentation = class _ContextOptions_AllDocumentation extends Message {
      constructor(data) {
        super();
        this.availableDocs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions_AllDocumentation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions_AllDocumentation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions_AllDocumentation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_AllDocumentation, a, b2);
      }
    };
    ContextOptions_AllDocumentation.runtime = proto3;
    ContextOptions_AllDocumentation.typeName = "aiserver.v1.ContextOptions.AllDocumentation";
    ContextOptions_AllDocumentation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "available_docs", kind: "message", T: ContextOptions_AllDocumentation_Documentation, repeated: true }
    ]);
    ContextOptions_AllDocumentation_Documentation = class _ContextOptions_AllDocumentation_Documentation extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.url = "";
        this.identifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions_AllDocumentation_Documentation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions_AllDocumentation_Documentation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions_AllDocumentation_Documentation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_AllDocumentation_Documentation, a, b2);
      }
    };
    ContextOptions_AllDocumentation_Documentation.runtime = proto3;
    ContextOptions_AllDocumentation_Documentation.typeName = "aiserver.v1.ContextOptions.AllDocumentation.Documentation";
    ContextOptions_AllDocumentation_Documentation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextOptions_CurrentFileContents = class _ContextOptions_CurrentFileContents extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.dataframes = [];
        this.languageId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions_CurrentFileContents().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions_CurrentFileContents().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions_CurrentFileContents().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_CurrentFileContents, a, b2);
      }
    };
    ContextOptions_CurrentFileContents.runtime = proto3;
    ContextOptions_CurrentFileContents.typeName = "aiserver.v1.ContextOptions.CurrentFileContents";
    ContextOptions_CurrentFileContents.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "cursor_position", kind: "message", T: CursorPosition },
      { no: 4, name: "dataframes", kind: "message", T: DataframeInfo, repeated: true },
      {
        no: 5,
        name: "language_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "selection", kind: "message", T: CursorRange }
    ]);
    ContextOptions_LinterDiagnostics = class _ContextOptions_LinterDiagnostics extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions_LinterDiagnostics().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions_LinterDiagnostics().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions_LinterDiagnostics().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_LinterDiagnostics, a, b2);
      }
    };
    ContextOptions_LinterDiagnostics.runtime = proto3;
    ContextOptions_LinterDiagnostics.typeName = "aiserver.v1.ContextOptions.LinterDiagnostics";
    ContextOptions_LinterDiagnostics.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "diagnostics", kind: "message", T: ContextOptions_LinterDiagnostics_Diagnostic, repeated: true }
    ]);
    ContextOptions_LinterDiagnostics_Diagnostic = class _ContextOptions_LinterDiagnostics_Diagnostic extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.source = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions_LinterDiagnostics_Diagnostic().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions_LinterDiagnostics_Diagnostic().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions_LinterDiagnostics_Diagnostic().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_LinterDiagnostics_Diagnostic, a, b2);
      }
    };
    ContextOptions_LinterDiagnostics_Diagnostic.runtime = proto3;
    ContextOptions_LinterDiagnostics_Diagnostic.typeName = "aiserver.v1.ContextOptions.LinterDiagnostics.Diagnostic";
    ContextOptions_LinterDiagnostics_Diagnostic.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "range", kind: "message", T: CursorRange },
      {
        no: 4,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextOptions_GlobalContext = class _ContextOptions_GlobalContext extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextOptions_GlobalContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextOptions_GlobalContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextOptions_GlobalContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextOptions_GlobalContext, a, b2);
      }
    };
    ContextOptions_GlobalContext.runtime = proto3;
    ContextOptions_GlobalContext.typeName = "aiserver.v1.ContextOptions.GlobalContext";
    ContextOptions_GlobalContext.fields = proto3.util.newFieldList(() => []);
    StreamCursorTutorRequest = class _StreamCursorTutorRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCursorTutorRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCursorTutorRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCursorTutorRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCursorTutorRequest, a, b2);
      }
    };
    StreamCursorTutorRequest.runtime = proto3;
    StreamCursorTutorRequest.typeName = "aiserver.v1.StreamCursorTutorRequest";
    StreamCursorTutorRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    StreamCursorTutorResponse = class _StreamCursorTutorResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCursorTutorResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCursorTutorResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCursorTutorResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCursorTutorResponse, a, b2);
      }
    };
    StreamCursorTutorResponse.runtime = proto3;
    StreamCursorTutorResponse.typeName = "aiserver.v1.StreamCursorTutorResponse";
    StreamCursorTutorResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ModelQueryRequest = class _ModelQueryRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.queryType = ModelQueryRequest_QueryType.UNSPECIFIED;
        this.fasterAndStupider = false;
        this.useGlobs = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelQueryRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelQueryRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelQueryRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryRequest, a, b2);
      }
    };
    ModelQueryRequest.runtime = proto3;
    ModelQueryRequest.typeName = "aiserver.v1.ModelQueryRequest";
    ModelQueryRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 7, name: "model_details", kind: "message", T: ModelDetails },
      { no: 8, name: "query_type", kind: "enum", T: proto3.getEnumType(ModelQueryRequest_QueryType) },
      { no: 9, name: "repository_info", kind: "message", T: RepositoryInfo },
      {
        no: 10,
        name: "faster_and_stupider",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 11,
        name: "use_globs",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    (function(ModelQueryRequest_QueryType2) {
      ModelQueryRequest_QueryType2[ModelQueryRequest_QueryType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ModelQueryRequest_QueryType2[ModelQueryRequest_QueryType2["KEYWORDS"] = 1] = "KEYWORDS";
      ModelQueryRequest_QueryType2[ModelQueryRequest_QueryType2["EMBEDDINGS"] = 2] = "EMBEDDINGS";
    })(ModelQueryRequest_QueryType || (ModelQueryRequest_QueryType = {}));
    proto3.util.setEnumType(ModelQueryRequest_QueryType, "aiserver.v1.ModelQueryRequest.QueryType", [
      { no: 0, name: "QUERY_TYPE_UNSPECIFIED" },
      { no: 1, name: "QUERY_TYPE_KEYWORDS" },
      { no: 2, name: "QUERY_TYPE_EMBEDDINGS" }
    ]);
    ModelQueryResponse = class _ModelQueryResponse extends Message {
      constructor(data) {
        super();
        this.queries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelQueryResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelQueryResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelQueryResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponse, a, b2);
      }
    };
    ModelQueryResponse.runtime = proto3;
    ModelQueryResponse.typeName = "aiserver.v1.ModelQueryResponse";
    ModelQueryResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "queries", kind: "message", T: ModelQueryResponse_Query, repeated: true }
    ]);
    ModelQueryResponse_Query = class _ModelQueryResponse_Query extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.successfulParse = false;
        this.goodFileExtensions = [];
        this.badFileExtensions = [];
        this.goodPaths = [];
        this.badPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelQueryResponse_Query().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelQueryResponse_Query().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelQueryResponse_Query().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponse_Query, a, b2);
      }
    };
    ModelQueryResponse_Query.runtime = proto3;
    ModelQueryResponse_Query.typeName = "aiserver.v1.ModelQueryResponse.Query";
    ModelQueryResponse_Query.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "successful_parse",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "good_file_extensions", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "bad_file_extensions", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "good_paths", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "bad_paths", kind: "scalar", T: 9, repeated: true }
    ]);
    ModelQueryResponseV2 = class _ModelQueryResponseV2 extends Message {
      constructor(data) {
        super();
        this.queryOrReasoning = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelQueryResponseV2().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelQueryResponseV2().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelQueryResponseV2().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponseV2, a, b2);
      }
    };
    ModelQueryResponseV2.runtime = proto3;
    ModelQueryResponseV2.typeName = "aiserver.v1.ModelQueryResponseV2";
    ModelQueryResponseV2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "query", kind: "message", T: ModelQueryResponseV2_QueryItem, oneof: "query_or_reasoning" },
      { no: 2, name: "reasoning", kind: "scalar", T: 9, oneof: "query_or_reasoning" }
    ]);
    ModelQueryResponseV2_QueryItem = class _ModelQueryResponseV2_QueryItem extends Message {
      constructor(data) {
        super();
        this.partialQuery = { case: void 0 };
        this.index = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelQueryResponseV2_QueryItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelQueryResponseV2_QueryItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelQueryResponseV2_QueryItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelQueryResponseV2_QueryItem, a, b2);
      }
    };
    ModelQueryResponseV2_QueryItem.runtime = proto3;
    ModelQueryResponseV2_QueryItem.typeName = "aiserver.v1.ModelQueryResponseV2.QueryItem";
    ModelQueryResponseV2_QueryItem.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text", kind: "scalar", T: 9, oneof: "partial_query" },
      { no: 2, name: "glob", kind: "scalar", T: 9, oneof: "partial_query" },
      {
        no: 3,
        name: "index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ApiDetails = class _ApiDetails extends Message {
      constructor(data) {
        super();
        this.apiKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ApiDetails().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ApiDetails().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ApiDetails().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApiDetails, a, b2);
      }
    };
    ApiDetails.runtime = proto3;
    ApiDetails.typeName = "aiserver.v1.ApiDetails";
    ApiDetails.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "api_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "enable_ghost_mode", kind: "scalar", T: 8, opt: true }
    ]);
    FullFileSearchResult = class _FullFileSearchResult extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FullFileSearchResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FullFileSearchResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FullFileSearchResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FullFileSearchResult, a, b2);
      }
    };
    FullFileSearchResult.runtime = proto3;
    FullFileSearchResult.typeName = "aiserver.v1.FullFileSearchResult";
    FullFileSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: FileResult, repeated: true }
    ]);
    CodeSearchResult = class _CodeSearchResult extends Message {
      constructor(data) {
        super();
        this.results = [];
        this.allFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CodeSearchResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CodeSearchResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CodeSearchResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeSearchResult, a, b2);
      }
    };
    CodeSearchResult.runtime = proto3;
    CodeSearchResult.typeName = "aiserver.v1.CodeSearchResult";
    CodeSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: CodeResult, repeated: true },
      { no: 2, name: "all_files", kind: "message", T: File2, repeated: true }
    ]);
    RerankerRequest = class _RerankerRequest extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        this.query = "";
        this.numBlocks = 0;
        this.conversation = [];
        this.contextResults = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RerankerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RerankerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RerankerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankerRequest, a, b2);
      }
    };
    RerankerRequest.runtime = proto3;
    RerankerRequest.typeName = "aiserver.v1.RerankerRequest";
    RerankerRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true },
      {
        no: 2,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "num_blocks",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 5, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 6, name: "api_details", kind: "message", T: ApiDetails },
      { no: 7, name: "file_search_results", kind: "message", T: FullFileSearchResult, oneof: "context_results" },
      { no: 8, name: "code_search_results", kind: "message", T: CodeSearchResult, oneof: "context_results" }
    ]);
    RerankerResponse = class _RerankerResponse extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RerankerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RerankerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RerankerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankerResponse, a, b2);
      }
    };
    RerankerResponse.runtime = proto3;
    RerankerResponse.typeName = "aiserver.v1.RerankerResponse";
    RerankerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: CodeResult, repeated: true }
    ]);
    GenerateTldrRequest = class _GenerateTldrRequest extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GenerateTldrRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GenerateTldrRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GenerateTldrRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateTldrRequest, a, b2);
      }
    };
    GenerateTldrRequest.runtime = proto3;
    GenerateTldrRequest.typeName = "aiserver.v1.GenerateTldrRequest";
    GenerateTldrRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GenerateTldrResponse = class _GenerateTldrResponse extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.all = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GenerateTldrResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GenerateTldrResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GenerateTldrResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateTldrResponse, a, b2);
      }
    };
    GenerateTldrResponse.runtime = proto3;
    GenerateTldrResponse.typeName = "aiserver.v1.GenerateTldrResponse";
    GenerateTldrResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "all",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskStreamChatContextRequest = class _TaskStreamChatContextRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextRequest, a, b2);
      }
    };
    TaskStreamChatContextRequest.runtime = proto3;
    TaskStreamChatContextRequest.typeName = "aiserver.v1.TaskStreamChatContextRequest";
    TaskStreamChatContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 7, name: "model_details", kind: "message", T: ModelDetails },
      { no: 8, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 14, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 15, name: "advanced_codebase_context", kind: "message", T: AdvancedCodebaseContextOptions },
      { no: 16, name: "is_eval", kind: "scalar", T: 8, opt: true },
      {
        no: 17,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 18, name: "desired_token_limit", kind: "scalar", T: 5, opt: true }
    ]);
    AdvancedCodebaseContextOptions = class _AdvancedCodebaseContextOptions extends Message {
      constructor(data) {
        super();
        this.numResultsPerSearch = 0;
        this.reranker = RerankerAlgorithm.UNSPECIFIED;
        this.reasoningStep = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdvancedCodebaseContextOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdvancedCodebaseContextOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdvancedCodebaseContextOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdvancedCodebaseContextOptions, a, b2);
      }
    };
    AdvancedCodebaseContextOptions.runtime = proto3;
    AdvancedCodebaseContextOptions.typeName = "aiserver.v1.AdvancedCodebaseContextOptions";
    AdvancedCodebaseContextOptions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "num_results_per_search",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "include_pattern", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "exclude_pattern", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "reranker", kind: "enum", T: proto3.getEnumType(RerankerAlgorithm) },
      { no: 5, name: "index_id", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "reasoning_step",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "rechunker", kind: "enum", T: proto3.getEnumType(RechunkerChoice), opt: true }
    ]);
    TaskStreamChatContextResponse = class _TaskStreamChatContextResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse, a, b2);
      }
    };
    TaskStreamChatContextResponse.runtime = proto3;
    TaskStreamChatContextResponse.typeName = "aiserver.v1.TaskStreamChatContextResponse";
    TaskStreamChatContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "output", kind: "message", T: TaskStreamChatContextResponse_Output, oneof: "response" },
      { no: 2, name: "gathering_step", kind: "message", T: TaskStreamChatContextResponse_GatheringStep, oneof: "response" },
      { no: 3, name: "gathering_file", kind: "message", T: TaskStreamChatContextResponse_GatheringFile, oneof: "response" },
      { no: 4, name: "reranking_step", kind: "message", T: TaskStreamChatContextResponse_RerankingStep, oneof: "response" },
      { no: 5, name: "reranking_file", kind: "message", T: TaskStreamChatContextResponse_RerankingFile, oneof: "response" },
      { no: 6, name: "reasoning_step", kind: "message", T: TaskStreamChatContextResponse_ReasoningStep, oneof: "response" },
      { no: 7, name: "reasoning_substep", kind: "message", T: TaskStreamChatContextResponse_ReasoningSubstep, oneof: "response" }
    ]);
    TaskStreamChatContextResponse_Output = class _TaskStreamChatContextResponse_Output extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_Output().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_Output().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_Output().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_Output, a, b2);
      }
    };
    TaskStreamChatContextResponse_Output.runtime = proto3;
    TaskStreamChatContextResponse_Output.typeName = "aiserver.v1.TaskStreamChatContextResponse.Output";
    TaskStreamChatContextResponse_Output.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskStreamChatContextResponse_GatheringFile = class _TaskStreamChatContextResponse_GatheringFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.stepIndex = 0;
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_GatheringFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_GatheringFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_GatheringFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_GatheringFile, a, b2);
      }
    };
    TaskStreamChatContextResponse_GatheringFile.runtime = proto3;
    TaskStreamChatContextResponse_GatheringFile.typeName = "aiserver.v1.TaskStreamChatContextResponse.GatheringFile";
    TaskStreamChatContextResponse_GatheringFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: SimpleRange },
      {
        no: 3,
        name: "step_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    TaskStreamChatContextResponse_GatheringStep = class _TaskStreamChatContextResponse_GatheringStep extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.index = 0;
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_GatheringStep().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_GatheringStep().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_GatheringStep().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_GatheringStep, a, b2);
      }
    };
    TaskStreamChatContextResponse_GatheringStep.runtime = proto3;
    TaskStreamChatContextResponse_GatheringStep.typeName = "aiserver.v1.TaskStreamChatContextResponse.GatheringStep";
    TaskStreamChatContextResponse_GatheringStep.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskStreamChatContextResponse_RerankingStep = class _TaskStreamChatContextResponse_RerankingStep extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.index = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_RerankingStep().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_RerankingStep().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_RerankingStep().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_RerankingStep, a, b2);
      }
    };
    TaskStreamChatContextResponse_RerankingStep.runtime = proto3;
    TaskStreamChatContextResponse_RerankingStep.typeName = "aiserver.v1.TaskStreamChatContextResponse.RerankingStep";
    TaskStreamChatContextResponse_RerankingStep.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskStreamChatContextResponse_RerankingFile = class _TaskStreamChatContextResponse_RerankingFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.reason = "";
        this.failed = false;
        this.score = 0;
        this.stepIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_RerankingFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_RerankingFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_RerankingFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_RerankingFile, a, b2);
      }
    };
    TaskStreamChatContextResponse_RerankingFile.runtime = proto3;
    TaskStreamChatContextResponse_RerankingFile.typeName = "aiserver.v1.TaskStreamChatContextResponse.RerankingFile";
    TaskStreamChatContextResponse_RerankingFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "range", kind: "message", T: SimpleRange },
      {
        no: 3,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "failed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 6,
        name: "step_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskStreamChatContextResponse_ReasoningStep = class _TaskStreamChatContextResponse_ReasoningStep extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.index = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_ReasoningStep().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_ReasoningStep().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_ReasoningStep().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_ReasoningStep, a, b2);
      }
    };
    TaskStreamChatContextResponse_ReasoningStep.runtime = proto3;
    TaskStreamChatContextResponse_ReasoningStep.typeName = "aiserver.v1.TaskStreamChatContextResponse.ReasoningStep";
    TaskStreamChatContextResponse_ReasoningStep.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskStreamChatContextResponse_ReasoningSubstep = class _TaskStreamChatContextResponse_ReasoningSubstep extends Message {
      constructor(data) {
        super();
        this.markdownExplanation = "";
        this.stepIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponse_ReasoningSubstep().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponse_ReasoningSubstep().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponse_ReasoningSubstep().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponse_ReasoningSubstep, a, b2);
      }
    };
    TaskStreamChatContextResponse_ReasoningSubstep.runtime = proto3;
    TaskStreamChatContextResponse_ReasoningSubstep.typeName = "aiserver.v1.TaskStreamChatContextResponse.ReasoningSubstep";
    TaskStreamChatContextResponse_ReasoningSubstep.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "markdown_explanation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "step_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskStreamChatContextResponseWrapped = class _TaskStreamChatContextResponseWrapped extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamChatContextResponseWrapped().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamChatContextResponseWrapped().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamChatContextResponseWrapped().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamChatContextResponseWrapped, a, b2);
      }
    };
    TaskStreamChatContextResponseWrapped.runtime = proto3;
    TaskStreamChatContextResponseWrapped.typeName = "aiserver.v1.TaskStreamChatContextResponseWrapped";
    TaskStreamChatContextResponseWrapped.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "real_response", kind: "message", T: TaskStreamChatContextResponse, oneof: "response" },
      { no: 2, name: "background_task_uuid", kind: "scalar", T: 9, oneof: "response" }
    ]);
    StreamChatContextRequest = class _StreamChatContextRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.query = "";
        this.rerankResults = false;
        this.contextResults = { case: void 0 };
        this.rerankResultsV2 = false;
        this.conversationId = "";
        this.canHandleFilenamesAfterLanguageIds = false;
        this.longContextMode = false;
        this.isEval = false;
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextRequest, a, b2);
      }
    };
    StreamChatContextRequest.runtime = proto3;
    StreamChatContextRequest.typeName = "aiserver.v1.StreamChatContextRequest";
    StreamChatContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 7, name: "model_details", kind: "message", T: ModelDetails },
      { no: 8, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      {
        no: 9,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "code_context", kind: "message", T: StreamChatContextRequest_CodeContext },
      {
        no: 11,
        name: "rerank_results",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "file_search_results", kind: "message", T: FullFileSearchResult, oneof: "context_results" },
      { no: 13, name: "code_search_results", kind: "message", T: CodeSearchResult, oneof: "context_results" },
      { no: 14, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 15, name: "is_bash", kind: "scalar", T: 8, opt: true },
      {
        no: 16,
        name: "rerank_results_v2",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 17,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 18,
        name: "can_handle_filenames_after_language_ids",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 19,
        name: "long_context_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 20,
        name: "is_eval",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 21,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 22, name: "desired_max_tokens", kind: "scalar", T: 5, opt: true },
      { no: 23, name: "runnable_code_blocks", kind: "scalar", T: 8, opt: true }
    ]);
    StreamChatContextRequest_CodeContext = class _StreamChatContextRequest_CodeContext extends Message {
      constructor(data) {
        super();
        this.chunks = [];
        this.scoredChunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatContextRequest_CodeContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatContextRequest_CodeContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatContextRequest_CodeContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextRequest_CodeContext, a, b2);
      }
    };
    StreamChatContextRequest_CodeContext.runtime = proto3;
    StreamChatContextRequest_CodeContext.typeName = "aiserver.v1.StreamChatContextRequest.CodeContext";
    StreamChatContextRequest_CodeContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunks", kind: "message", T: CodeBlock, repeated: true },
      { no: 2, name: "scored_chunks", kind: "message", T: CodeResult, repeated: true }
    ]);
    StreamChatContextResponse = class _StreamChatContextResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse, a, b2);
      }
    };
    StreamChatContextResponse.runtime = proto3;
    StreamChatContextResponse.typeName = "aiserver.v1.StreamChatContextResponse";
    StreamChatContextResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "debugging_only_chat_prompt", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "debugging_only_token_count", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "document_citation", kind: "message", T: DocumentationCitation },
      { no: 5, name: "filled_prompt", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "used_code", kind: "message", T: StreamChatContextResponse_UsedCode },
      { no: 7, name: "code_link", kind: "message", T: StreamChatContextResponse_CodeLink },
      { no: 8, name: "chunk_identity", kind: "message", T: StreamChatContextResponse_ChunkIdentity, opt: true },
      { no: 9, name: "docs_reference", kind: "message", T: DocsReference, opt: true },
      { no: 10, name: "symbol_link", kind: "message", T: SymbolLink, opt: true },
      { no: 11, name: "file_link", kind: "message", T: FileLink, opt: true }
    ]);
    StreamChatContextResponse_UsedCode = class _StreamChatContextResponse_UsedCode extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatContextResponse_UsedCode().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatContextResponse_UsedCode().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatContextResponse_UsedCode().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse_UsedCode, a, b2);
      }
    };
    StreamChatContextResponse_UsedCode.runtime = proto3;
    StreamChatContextResponse_UsedCode.typeName = "aiserver.v1.StreamChatContextResponse.UsedCode";
    StreamChatContextResponse_UsedCode.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    StreamChatContextResponse_CodeLink = class _StreamChatContextResponse_CodeLink extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatContextResponse_CodeLink().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatContextResponse_CodeLink().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatContextResponse_CodeLink().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse_CodeLink, a, b2);
      }
    };
    StreamChatContextResponse_CodeLink.runtime = proto3;
    StreamChatContextResponse_CodeLink.typeName = "aiserver.v1.StreamChatContextResponse.CodeLink";
    StreamChatContextResponse_CodeLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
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
    StreamChatContextResponse_ChunkIdentity = class _StreamChatContextResponse_ChunkIdentity extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.startLine = 0;
        this.endLine = 0;
        this.text = "";
        this.chunkType = ChunkType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatContextResponse_ChunkIdentity().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatContextResponse_ChunkIdentity().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatContextResponse_ChunkIdentity().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatContextResponse_ChunkIdentity, a, b2);
      }
    };
    StreamChatContextResponse_ChunkIdentity.runtime = proto3;
    StreamChatContextResponse_ChunkIdentity.typeName = "aiserver.v1.StreamChatContextResponse.ChunkIdentity";
    StreamChatContextResponse_ChunkIdentity.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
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
      {
        no: 4,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "chunk_type", kind: "enum", T: proto3.getEnumType(ChunkType) }
    ]);
    StreamChatDeepContextRequest = class _StreamChatDeepContextRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.rerankResults = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatDeepContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatDeepContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatDeepContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatDeepContextRequest, a, b2);
      }
    };
    StreamChatDeepContextRequest.runtime = proto3;
    StreamChatDeepContextRequest.typeName = "aiserver.v1.StreamChatDeepContextRequest";
    StreamChatDeepContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 2, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 3, name: "model_details", kind: "message", T: ModelDetails },
      { no: 4, name: "context_results", kind: "message", T: SearchRepositoryDeepContextResponse },
      {
        no: 5,
        name: "rerank_results",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamChatDeepContextResponse = class _StreamChatDeepContextResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatDeepContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatDeepContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatDeepContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatDeepContextResponse, a, b2);
      }
    };
    StreamChatDeepContextResponse.runtime = proto3;
    StreamChatDeepContextResponse.typeName = "aiserver.v1.StreamChatDeepContextResponse";
    StreamChatDeepContextResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DocumentationInfo = class _DocumentationInfo extends Message {
      constructor(data) {
        super();
        this.docIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DocumentationInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DocumentationInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DocumentationInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationInfo, a, b2);
      }
    };
    DocumentationInfo.runtime = proto3;
    DocumentationInfo.typeName = "aiserver.v1.DocumentationInfo";
    DocumentationInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "metadata", kind: "message", T: DocumentationMetadata }
    ]);
    AvailableDocsRequest = class _AvailableDocsRequest extends Message {
      constructor(data) {
        super();
        this.partialDoc = { case: void 0 };
        this.additionalDocIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableDocsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableDocsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableDocsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableDocsRequest, a, b2);
      }
    };
    AvailableDocsRequest.runtime = proto3;
    AvailableDocsRequest.typeName = "aiserver.v1.AvailableDocsRequest";
    AvailableDocsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "partial_url", kind: "scalar", T: 9, oneof: "partial_doc" },
      { no: 2, name: "partial_doc_name", kind: "scalar", T: 9, oneof: "partial_doc" },
      { no: 3, name: "get_all", kind: "scalar", T: 8, oneof: "partial_doc" },
      { no: 4, name: "additional_doc_identifiers", kind: "scalar", T: 9, repeated: true }
    ]);
    AvailableDocsResponse = class _AvailableDocsResponse extends Message {
      constructor(data) {
        super();
        this.docs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableDocsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableDocsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableDocsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableDocsResponse, a, b2);
      }
    };
    AvailableDocsResponse.runtime = proto3;
    AvailableDocsResponse.typeName = "aiserver.v1.AvailableDocsResponse";
    AvailableDocsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "docs", kind: "message", T: DocumentationInfo, repeated: true }
    ]);
    RunWebSearchRequest = class _RunWebSearchRequest extends Message {
      constructor(data) {
        super();
        this.searchTerm = "";
        this.modelId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunWebSearchRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunWebSearchRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunWebSearchRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebSearchRequest, a, b2);
      }
    };
    RunWebSearchRequest.runtime = proto3;
    RunWebSearchRequest.typeName = "aiserver.v1.RunWebSearchRequest";
    RunWebSearchRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "explanation", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebSearchDocument = class _WebSearchDocument extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.title = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WebSearchDocument().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WebSearchDocument().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WebSearchDocument().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchDocument, a, b2);
      }
    };
    WebSearchDocument.runtime = proto3;
    WebSearchDocument.typeName = "aiserver.v1.WebSearchDocument";
    WebSearchDocument.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunWebSearchResponse = class _RunWebSearchResponse extends Message {
      constructor(data) {
        super();
        this.documents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunWebSearchResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunWebSearchResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunWebSearchResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebSearchResponse, a, b2);
      }
    };
    RunWebSearchResponse.runtime = proto3;
    RunWebSearchResponse.typeName = "aiserver.v1.RunWebSearchResponse";
    RunWebSearchResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "answer", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "documents", kind: "message", T: WebSearchDocument, repeated: true }
    ]);
    RunWebFetchRequest = class _RunWebFetchRequest extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunWebFetchRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunWebFetchRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunWebFetchRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchRequest, a, b2);
      }
    };
    RunWebFetchRequest.runtime = proto3;
    RunWebFetchRequest.typeName = "aiserver.v1.RunWebFetchRequest";
    RunWebFetchRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunWebFetchSuccess = class _RunWebFetchSuccess extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunWebFetchSuccess().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunWebFetchSuccess().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunWebFetchSuccess().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchSuccess, a, b2);
      }
    };
    RunWebFetchSuccess.runtime = proto3;
    RunWebFetchSuccess.typeName = "aiserver.v1.RunWebFetchSuccess";
    RunWebFetchSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunWebFetchError = class _RunWebFetchError extends Message {
      constructor(data) {
        super();
        this.error = "";
        this.isTimeout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunWebFetchError().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunWebFetchError().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunWebFetchError().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchError, a, b2);
      }
    };
    RunWebFetchError.runtime = proto3;
    RunWebFetchError.typeName = "aiserver.v1.RunWebFetchError";
    RunWebFetchError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_timeout",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RunWebFetchResponse = class _RunWebFetchResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunWebFetchResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunWebFetchResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunWebFetchResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunWebFetchResponse, a, b2);
      }
    };
    RunWebFetchResponse.runtime = proto3;
    RunWebFetchResponse.typeName = "aiserver.v1.RunWebFetchResponse";
    RunWebFetchResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: RunWebFetchSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: RunWebFetchError, oneof: "result" }
    ]);
    GenerateImageReferenceImage = class _GenerateImageReferenceImage extends Message {
      constructor(data) {
        super();
        this.data = "";
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GenerateImageReferenceImage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GenerateImageReferenceImage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GenerateImageReferenceImage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageReferenceImage, a, b2);
      }
    };
    GenerateImageReferenceImage.runtime = proto3;
    GenerateImageReferenceImage.typeName = "aiserver.v1.GenerateImageReferenceImage";
    GenerateImageReferenceImage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunGenerateImageRequest = class _RunGenerateImageRequest extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.referenceImages = [];
        this.modelId = "";
        this.maxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunGenerateImageRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunGenerateImageRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunGenerateImageRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageRequest, a, b2);
      }
    };
    RunGenerateImageRequest.runtime = proto3;
    RunGenerateImageRequest.typeName = "aiserver.v1.RunGenerateImageRequest";
    RunGenerateImageRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "reference_images", kind: "message", T: GenerateImageReferenceImage, repeated: true },
      {
        no: 3,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RunGenerateImageSuccess = class _RunGenerateImageSuccess extends Message {
      constructor(data) {
        super();
        this.imageData = "";
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunGenerateImageSuccess().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunGenerateImageSuccess().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunGenerateImageSuccess().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageSuccess, a, b2);
      }
    };
    RunGenerateImageSuccess.runtime = proto3;
    RunGenerateImageSuccess.typeName = "aiserver.v1.RunGenerateImageSuccess";
    RunGenerateImageSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "image_data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunGenerateImageError = class _RunGenerateImageError extends Message {
      constructor(data) {
        super();
        this.error = "";
        this.modelRestricted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunGenerateImageError().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunGenerateImageError().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunGenerateImageError().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageError, a, b2);
      }
    };
    RunGenerateImageError.runtime = proto3;
    RunGenerateImageError.typeName = "aiserver.v1.RunGenerateImageError";
    RunGenerateImageError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model_restricted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RunGenerateImageResponse = class _RunGenerateImageResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RunGenerateImageResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RunGenerateImageResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RunGenerateImageResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunGenerateImageResponse, a, b2);
      }
    };
    RunGenerateImageResponse.runtime = proto3;
    RunGenerateImageResponse.typeName = "aiserver.v1.RunGenerateImageResponse";
    RunGenerateImageResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: RunGenerateImageSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: RunGenerateImageError, oneof: "result" }
    ]);
    ThrowErrorCheckRequest = class _ThrowErrorCheckRequest extends Message {
      constructor(data) {
        super();
        this.error = ErrorDetails_Error.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ThrowErrorCheckRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ThrowErrorCheckRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ThrowErrorCheckRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThrowErrorCheckRequest, a, b2);
      }
    };
    ThrowErrorCheckRequest.runtime = proto3;
    ThrowErrorCheckRequest.typeName = "aiserver.v1.ThrowErrorCheckRequest";
    ThrowErrorCheckRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "error", kind: "enum", T: proto3.getEnumType(ErrorDetails_Error) }
    ]);
    ThrowErrorCheckResponse = class _ThrowErrorCheckResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ThrowErrorCheckResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ThrowErrorCheckResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ThrowErrorCheckResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ThrowErrorCheckResponse, a, b2);
      }
    };
    ThrowErrorCheckResponse.runtime = proto3;
    ThrowErrorCheckResponse.typeName = "aiserver.v1.ThrowErrorCheckResponse";
    ThrowErrorCheckResponse.fields = proto3.util.newFieldList(() => []);
    AvailableModelsRequest = class _AvailableModelsRequest extends Message {
      constructor(data) {
        super();
        this.isNightly = false;
        this.includeLongContextModels = false;
        this.excludeMaxNamedModels = false;
        this.additionalModelNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsRequest, a, b2);
      }
    };
    AvailableModelsRequest.runtime = proto3;
    AvailableModelsRequest.typeName = "aiserver.v1.AvailableModelsRequest";
    AvailableModelsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_nightly",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "include_long_context_models",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "exclude_max_named_models",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "additional_model_names", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "use_model_parameters", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "include_hidden_models", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "do_not_use_markdown", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "variants_will_be_shown_in_exploded_list", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "for_automations", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "scope", kind: "enum", T: proto3.getEnumType(AvailableModelsScope), opt: true },
      { no: 14, name: "byok_enabled", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "use_react_model_picker", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "use_cloud_agent_effort_modes", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "admin_settings_group_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    AvailableModelsResponse = class _AvailableModelsResponse extends Message {
      constructor(data) {
        super();
        this.models = [];
        this.modelNames = [];
        this.subagentModelConfigs = {};
        this.useModelParameters = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse, a, b2);
      }
    };
    AvailableModelsResponse.runtime = proto3;
    AvailableModelsResponse.typeName = "aiserver.v1.AvailableModelsResponse";
    AvailableModelsResponse.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "models", kind: "message", T: AvailableModelsResponse_AvailableModel, repeated: true },
      { no: 1, name: "model_names", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "composer_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 5, name: "cmd_k_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 6, name: "background_composer_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 7, name: "plan_execution_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 8, name: "spec_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 9, name: "deep_search_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 10, name: "quick_agent_model_config", kind: "message", T: AvailableModelsResponse_FeatureModelConfig, opt: true },
      { no: 16, name: "subagent_model_configs", kind: "map", K: 9, V: { kind: "message", T: AvailableModelsResponse_FeatureModelConfig } },
      {
        no: 11,
        name: "use_model_parameters",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "disable_unused_models_after_n_hours", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "upgrade_unchanged_models_after_n_hours", kind: "scalar", T: 5, opt: true },
      { no: 15, name: "display_configuration", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration },
      { no: 19, name: "experimental_model_id", kind: "scalar", T: 9, opt: true },
      { no: 20, name: "experimental_model_display_name", kind: "scalar", T: 9, opt: true },
      { no: 21, name: "nudge_new_chats_to_auto_optimize_for", kind: "scalar", T: 9, opt: true }
    ]);
    (function(AvailableModelsResponse_DegradationStatus2) {
      AvailableModelsResponse_DegradationStatus2[AvailableModelsResponse_DegradationStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AvailableModelsResponse_DegradationStatus2[AvailableModelsResponse_DegradationStatus2["DEGRADED"] = 1] = "DEGRADED";
      AvailableModelsResponse_DegradationStatus2[AvailableModelsResponse_DegradationStatus2["DISABLED"] = 2] = "DISABLED";
    })(AvailableModelsResponse_DegradationStatus || (AvailableModelsResponse_DegradationStatus = {}));
    proto3.util.setEnumType(AvailableModelsResponse_DegradationStatus, "aiserver.v1.AvailableModelsResponse.DegradationStatus", [
      { no: 0, name: "DEGRADATION_STATUS_UNSPECIFIED" },
      { no: 1, name: "DEGRADATION_STATUS_DEGRADED" },
      { no: 2, name: "DEGRADATION_STATUS_DISABLED" }
    ]);
    (function(AvailableModelsResponse_ModelVendorId2) {
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["ANTHROPIC"] = 1] = "ANTHROPIC";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["OPENAI"] = 2] = "OPENAI";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["GOOGLE"] = 3] = "GOOGLE";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["XAI"] = 4] = "XAI";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["MOONSHOT"] = 5] = "MOONSHOT";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["CURSOR"] = 6] = "CURSOR";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["NVIDIA"] = 7] = "NVIDIA";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["ZAI"] = 8] = "ZAI";
      AvailableModelsResponse_ModelVendorId2[AvailableModelsResponse_ModelVendorId2["META"] = 9] = "META";
    })(AvailableModelsResponse_ModelVendorId || (AvailableModelsResponse_ModelVendorId = {}));
    proto3.util.setEnumType(AvailableModelsResponse_ModelVendorId, "aiserver.v1.AvailableModelsResponse.ModelVendorId", [
      { no: 0, name: "MODEL_VENDOR_ID_UNSPECIFIED" },
      { no: 1, name: "MODEL_VENDOR_ID_ANTHROPIC" },
      { no: 2, name: "MODEL_VENDOR_ID_OPENAI" },
      { no: 3, name: "MODEL_VENDOR_ID_GOOGLE" },
      { no: 4, name: "MODEL_VENDOR_ID_XAI" },
      { no: 5, name: "MODEL_VENDOR_ID_MOONSHOT" },
      { no: 6, name: "MODEL_VENDOR_ID_CURSOR" },
      { no: 7, name: "MODEL_VENDOR_ID_NVIDIA" },
      { no: 8, name: "MODEL_VENDOR_ID_ZAI" },
      { no: 9, name: "MODEL_VENDOR_ID_META" }
    ]);
    AvailableModelsResponse_TooltipData = class _AvailableModelsResponse_TooltipData extends Message {
      constructor(data) {
        super();
        this.primaryText = "";
        this.secondaryText = "";
        this.secondaryWarningText = false;
        this.icon = "";
        this.tertiaryText = "";
        this.tertiaryTextUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_TooltipData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_TooltipData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_TooltipData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_TooltipData, a, b2);
      }
    };
    AvailableModelsResponse_TooltipData.runtime = proto3;
    AvailableModelsResponse_TooltipData.typeName = "aiserver.v1.AvailableModelsResponse.TooltipData";
    AvailableModelsResponse_TooltipData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "primary_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "secondary_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "secondary_warning_text",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "icon",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "tertiary_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "tertiary_text_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "markdown_content", kind: "scalar", T: 9, opt: true }
    ]);
    AvailableModelsResponse_ModelVendor = class _AvailableModelsResponse_ModelVendor extends Message {
      constructor(data) {
        super();
        this.id = AvailableModelsResponse_ModelVendorId.UNSPECIFIED;
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelVendor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelVendor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelVendor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelVendor, a, b2);
      }
    };
    AvailableModelsResponse_ModelVendor.runtime = proto3;
    AvailableModelsResponse_ModelVendor.typeName = "aiserver.v1.AvailableModelsResponse.ModelVendor";
    AvailableModelsResponse_ModelVendor.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "id", kind: "enum", T: proto3.getEnumType(AvailableModelsResponse_ModelVendorId) },
      {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AvailableModelsResponse_ModelPickerBadge = class _AvailableModelsResponse_ModelPickerBadge extends Message {
      constructor(data) {
        super();
        this.label = "";
        this.variant = AvailableModelsResponse_ModelPickerBadge_Variant.UNSPECIFIED;
        this.dismissOnSelection = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerBadge().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerBadge().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerBadge().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerBadge, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerBadge.runtime = proto3;
    AvailableModelsResponse_ModelPickerBadge.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerBadge";
    AvailableModelsResponse_ModelPickerBadge.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "variant", kind: "enum", T: proto3.getEnumType(AvailableModelsResponse_ModelPickerBadge_Variant) },
      {
        no: 3,
        name: "dismiss_on_selection",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    (function(AvailableModelsResponse_ModelPickerBadge_Variant2) {
      AvailableModelsResponse_ModelPickerBadge_Variant2[AvailableModelsResponse_ModelPickerBadge_Variant2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AvailableModelsResponse_ModelPickerBadge_Variant2[AvailableModelsResponse_ModelPickerBadge_Variant2["ACCENT"] = 1] = "ACCENT";
      AvailableModelsResponse_ModelPickerBadge_Variant2[AvailableModelsResponse_ModelPickerBadge_Variant2["NEUTRAL"] = 2] = "NEUTRAL";
      AvailableModelsResponse_ModelPickerBadge_Variant2[AvailableModelsResponse_ModelPickerBadge_Variant2["SUCCESS"] = 3] = "SUCCESS";
      AvailableModelsResponse_ModelPickerBadge_Variant2[AvailableModelsResponse_ModelPickerBadge_Variant2["WARN"] = 4] = "WARN";
      AvailableModelsResponse_ModelPickerBadge_Variant2[AvailableModelsResponse_ModelPickerBadge_Variant2["DANGER"] = 5] = "DANGER";
    })(AvailableModelsResponse_ModelPickerBadge_Variant || (AvailableModelsResponse_ModelPickerBadge_Variant = {}));
    proto3.util.setEnumType(AvailableModelsResponse_ModelPickerBadge_Variant, "aiserver.v1.AvailableModelsResponse.ModelPickerBadge.Variant", [
      { no: 0, name: "VARIANT_UNSPECIFIED" },
      { no: 1, name: "VARIANT_ACCENT" },
      { no: 2, name: "VARIANT_NEUTRAL" },
      { no: 3, name: "VARIANT_SUCCESS" },
      { no: 4, name: "VARIANT_WARN" },
      { no: 5, name: "VARIANT_DANGER" }
    ]);
    AvailableModelsResponse_AvailableModel = class _AvailableModelsResponse_AvailableModel extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.defaultOn = false;
        this.parameterDefinitions = [];
        this.variants = [];
        this.legacySlugs = [];
        this.idAliases = [];
        this.cloudAgentEffortModes = [];
        this.modelPickerBadges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_AvailableModel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_AvailableModel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_AvailableModel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_AvailableModel, a, b2);
      }
    };
    AvailableModelsResponse_AvailableModel.runtime = proto3;
    AvailableModelsResponse_AvailableModel.typeName = "aiserver.v1.AvailableModelsResponse.AvailableModel";
    AvailableModelsResponse_AvailableModel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "default_on",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "is_long_context_only", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_chat_only", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "supports_agent", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "degradation_status", kind: "enum", T: proto3.getEnumType(AvailableModelsResponse_DegradationStatus), opt: true },
      { no: 7, name: "price", kind: "scalar", T: 1, opt: true },
      { no: 8, name: "tooltip_data", kind: "message", T: AvailableModelsResponse_TooltipData, opt: true },
      { no: 20, name: "tooltip_data_for_max_mode", kind: "message", T: AvailableModelsResponse_TooltipData, opt: true },
      { no: 9, name: "supports_thinking", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "supports_images", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "supports_auto_context", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "auto_context_max_tokens", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "auto_context_extended_max_tokens", kind: "scalar", T: 5, opt: true },
      { no: 14, name: "supports_max_mode", kind: "scalar", T: 8, opt: true },
      { no: 19, name: "supports_non_max_mode", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "context_token_limit", kind: "scalar", T: 5, opt: true },
      { no: 16, name: "context_token_limit_for_max_mode", kind: "scalar", T: 5, opt: true },
      { no: 17, name: "client_display_name", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "server_model_name", kind: "scalar", T: 9, opt: true },
      { no: 21, name: "is_recommended_for_background_composer", kind: "scalar", T: 8, opt: true },
      { no: 22, name: "supports_plan_mode", kind: "scalar", T: 8, opt: true },
      { no: 25, name: "supports_sandboxing", kind: "scalar", T: 8, opt: true },
      { no: 23, name: "is_user_added", kind: "scalar", T: 8, opt: true },
      { no: 24, name: "inputbox_short_model_name", kind: "scalar", T: 9, opt: true },
      { no: 26, name: "supports_cmd_k", kind: "scalar", T: 8, opt: true },
      { no: 27, name: "only_supports_cmd_k", kind: "scalar", T: 8, opt: true },
      { no: 28, name: "background_composer_sort_order", kind: "scalar", T: 5, opt: true },
      { no: 29, name: "parameter_definitions", kind: "message", T: ModelParameterDefinition, repeated: true },
      { no: 30, name: "variants", kind: "message", T: AvailableModelsResponse_ModelVariantConfig, repeated: true },
      { no: 32, name: "cloud_agent_effort_mode", kind: "enum", T: proto3.getEnumType(CloudAgentEffortMode), opt: true },
      { no: 33, name: "cloud_migrate_to_model", kind: "scalar", T: 9, opt: true },
      { no: 34, name: "upgrade_model_id", kind: "scalar", T: 9, opt: true },
      { no: 35, name: "is_hidden", kind: "scalar", T: 8, opt: true },
      { no: 36, name: "legacy_slugs", kind: "scalar", T: 9, repeated: true },
      { no: 37, name: "id_aliases", kind: "scalar", T: 9, repeated: true },
      { no: 38, name: "named_model_section_index", kind: "scalar", T: 5, opt: true },
      { no: 39, name: "tagline", kind: "scalar", T: 9, opt: true },
      { no: 40, name: "visible_in_routed_model_view", kind: "scalar", T: 8, opt: true },
      { no: 41, name: "vendor_name", kind: "scalar", T: 9, opt: true },
      { no: 42, name: "vendor", kind: "message", T: AvailableModelsResponse_ModelVendor, opt: true },
      { no: 43, name: "default_disabled_in_admin_allowlist", kind: "scalar", T: 8, opt: true },
      { no: 44, name: "cloud_agent_effort_modes", kind: "enum", T: proto3.getEnumType(CloudAgentEffortMode), repeated: true },
      { no: 45, name: "supports_smart_mode_classifier", kind: "scalar", T: 8, opt: true },
      { no: 46, name: "requires_data_retention", kind: "scalar", T: 8, opt: true },
      { no: 47, name: "reason_for_zdr_consent_block", kind: "scalar", T: 9, opt: true },
      { no: 48, name: "model_picker_badges", kind: "message", T: AvailableModelsResponse_ModelPickerBadge, repeated: true }
    ]);
    AvailableModelsResponse_ModelVariantConfig = class _AvailableModelsResponse_ModelVariantConfig extends Message {
      constructor(data) {
        super();
        this.parameterValues = [];
        this.displayName = "";
        this.isMaxMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelVariantConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelVariantConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelVariantConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelVariantConfig, a, b2);
      }
    };
    AvailableModelsResponse_ModelVariantConfig.runtime = proto3;
    AvailableModelsResponse_ModelVariantConfig.typeName = "aiserver.v1.AvailableModelsResponse.ModelVariantConfig";
    AvailableModelsResponse_ModelVariantConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "parameter_values", kind: "message", T: RequestedModel_ModelParameterValue, repeated: true },
      {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "display_name_outside_picker", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "is_max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "is_default_max_config", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "is_default_non_max_config", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "tooltip_data", kind: "message", T: AvailableModelsResponse_TooltipData, opt: true },
      { no: 7, name: "tagline", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "variant_string_representation", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "confirmation_dialogue", kind: "message", T: AvailableModelsResponse_ConfirmationDialogue, opt: true },
      { no: 11, name: "legacy_slug", kind: "scalar", T: 9, opt: true }
    ]);
    AvailableModelsResponse_ConfirmationDialogue = class _AvailableModelsResponse_ConfirmationDialogue extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.key = "";
        this.blocksSubmission = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ConfirmationDialogue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ConfirmationDialogue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ConfirmationDialogue().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ConfirmationDialogue, a, b2);
      }
    };
    AvailableModelsResponse_ConfirmationDialogue.runtime = proto3;
    AvailableModelsResponse_ConfirmationDialogue.typeName = "aiserver.v1.AvailableModelsResponse.ConfirmationDialogue";
    AvailableModelsResponse_ConfirmationDialogue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "blocks_submission",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "presentation", kind: "enum", T: proto3.getEnumType(AvailableModelsResponse_ConfirmationDialogue_Presentation), opt: true }
    ]);
    (function(AvailableModelsResponse_ConfirmationDialogue_Presentation2) {
      AvailableModelsResponse_ConfirmationDialogue_Presentation2[AvailableModelsResponse_ConfirmationDialogue_Presentation2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AvailableModelsResponse_ConfirmationDialogue_Presentation2[AvailableModelsResponse_ConfirmationDialogue_Presentation2["POST_PICKER_WARNING"] = 1] = "POST_PICKER_WARNING";
    })(AvailableModelsResponse_ConfirmationDialogue_Presentation || (AvailableModelsResponse_ConfirmationDialogue_Presentation = {}));
    proto3.util.setEnumType(AvailableModelsResponse_ConfirmationDialogue_Presentation, "aiserver.v1.AvailableModelsResponse.ConfirmationDialogue.Presentation", [
      { no: 0, name: "PRESENTATION_UNSPECIFIED" },
      { no: 1, name: "PRESENTATION_POST_PICKER_WARNING" }
    ]);
    AvailableModelsResponse_FeatureModelConfig = class _AvailableModelsResponse_FeatureModelConfig extends Message {
      constructor(data) {
        super();
        this.defaultModel = "";
        this.fallbackModels = [];
        this.bestOfNDefaultModels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_FeatureModelConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_FeatureModelConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_FeatureModelConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_FeatureModelConfig, a, b2);
      }
    };
    AvailableModelsResponse_FeatureModelConfig.runtime = proto3;
    AvailableModelsResponse_FeatureModelConfig.typeName = "aiserver.v1.AvailableModelsResponse.FeatureModelConfig";
    AvailableModelsResponse_FeatureModelConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "default_model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "fallback_models", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "best_of_n_default_models", kind: "scalar", T: 9, repeated: true }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration = class _AvailableModelsResponse_ModelPickerDisplayConfiguration extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration";
    AvailableModelsResponse_ModelPickerDisplayConfiguration.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "routed_model_view_config", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig },
      { no: 2, name: "named_models_view_config", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig },
      { no: 3, name: "hide_search_bar", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "hide_add_models", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "model_selection_restriction_message", kind: "scalar", T: 9, opt: true }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "routed_model_view_to_named_view_toggle", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle, opt: true },
      { no: 3, name: "routed_model_view_to_named_view_button", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton, opt: true },
      { no: 4, name: "hide_search_bar", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "hide_routed_model_view", kind: "scalar", T: 8, opt: true }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle extends Message {
      constructor(data) {
        super();
        this.titleMarkdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewToggle";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewToggle.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title_markdown",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "subtitle", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "set_to_last_named_model", kind: "scalar", T: 8, opt: true }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton extends Message {
      constructor(data) {
        super();
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.RoutedModelViewConfig.RoutedModelViewToNamedViewButton";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_RoutedModelViewConfig_RoutedModelViewToNamedViewButton.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "markdown",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "named_view_to_routed_model_view_toggle", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle, opt: true },
      { no: 3, name: "named_view_to_routed_model_view_no_button", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton, opt: true },
      { no: 4, name: "named_view_to_routed_model_view_button", kind: "message", T: AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton, opt: true }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle extends Message {
      constructor(data) {
        super();
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewToggle";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewToggle.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "markdown",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewNoButton";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewNoButton.fields = proto3.util.newFieldList(() => []);
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton = class _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton extends Message {
      constructor(data) {
        super();
        this.markdown = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton, a, b2);
      }
    };
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton.runtime = proto3;
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton.typeName = "aiserver.v1.AvailableModelsResponse.ModelPickerDisplayConfiguration.NamedModelsViewConfig.NamedViewToRoutedModelViewButton";
    AvailableModelsResponse_ModelPickerDisplayConfiguration_NamedModelsViewConfig_NamedViewToRoutedModelViewButton.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "markdown",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ModelParameterDefinition = class _ModelParameterDefinition extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelParameterDefinition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelParameterDefinition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelParameterDefinition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition, a, b2);
      }
    };
    ModelParameterDefinition.runtime = proto3;
    ModelParameterDefinition.typeName = "aiserver.v1.ModelParameterDefinition";
    ModelParameterDefinition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "markdown_tooltip", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "parameter_type", kind: "message", T: ModelParameterDefinition_ModelParameterType },
      { no: 5, name: "is_cycleable_by_hotkey", kind: "scalar", T: 8, opt: true }
    ]);
    ModelParameterDefinition_ModelParameterType = class _ModelParameterDefinition_ModelParameterType extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelParameterDefinition_ModelParameterType().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelParameterDefinition_ModelParameterType().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelParameterDefinition_ModelParameterType().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_ModelParameterType, a, b2);
      }
    };
    ModelParameterDefinition_ModelParameterType.runtime = proto3;
    ModelParameterDefinition_ModelParameterType.typeName = "aiserver.v1.ModelParameterDefinition.ModelParameterType";
    ModelParameterDefinition_ModelParameterType.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "boolean_parameter", kind: "message", T: ModelParameterDefinition_BooleanParameterDefinition, opt: true },
      { no: 2, name: "enum_parameter", kind: "message", T: ModelParameterDefinition_EnumParameterDefinition, opt: true }
    ]);
    ModelParameterDefinition_BooleanParameterDefinition = class _ModelParameterDefinition_BooleanParameterDefinition extends Message {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelParameterDefinition_BooleanParameterDefinition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelParameterDefinition_BooleanParameterDefinition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelParameterDefinition_BooleanParameterDefinition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_BooleanParameterDefinition, a, b2);
      }
    };
    ModelParameterDefinition_BooleanParameterDefinition.runtime = proto3;
    ModelParameterDefinition_BooleanParameterDefinition.typeName = "aiserver.v1.ModelParameterDefinition.BooleanParameterDefinition";
    ModelParameterDefinition_BooleanParameterDefinition.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "values", kind: "message", T: ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue, repeated: true }
    ]);
    ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue = class _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue extends Message {
      constructor(data) {
        super();
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue, a, b2);
      }
    };
    ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue.runtime = proto3;
    ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue.typeName = "aiserver.v1.ModelParameterDefinition.BooleanParameterDefinition.BooleanParameterValue";
    ModelParameterDefinition_BooleanParameterDefinition_BooleanParameterValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "display_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "increases_model_cost", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "default_blocked_in_admin_allowlist", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "hide_from_user_picker_when_admin_blocked", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "blocked_by_admin_allowlist", kind: "scalar", T: 8, opt: true }
    ]);
    ModelParameterDefinition_EnumParameterDefinition = class _ModelParameterDefinition_EnumParameterDefinition extends Message {
      constructor(data) {
        super();
        this.values = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelParameterDefinition_EnumParameterDefinition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelParameterDefinition_EnumParameterDefinition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelParameterDefinition_EnumParameterDefinition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_EnumParameterDefinition, a, b2);
      }
    };
    ModelParameterDefinition_EnumParameterDefinition.runtime = proto3;
    ModelParameterDefinition_EnumParameterDefinition.typeName = "aiserver.v1.ModelParameterDefinition.EnumParameterDefinition";
    ModelParameterDefinition_EnumParameterDefinition.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "values", kind: "message", T: ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue, repeated: true }
    ]);
    ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue = class _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue extends Message {
      constructor(data) {
        super();
        this.value = "";
        this.modelPickerBadges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue, a, b2);
      }
    };
    ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue.runtime = proto3;
    ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue.typeName = "aiserver.v1.ModelParameterDefinition.EnumParameterDefinition.EnumParameterValue";
    ModelParameterDefinition_EnumParameterDefinition_EnumParameterValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "display_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "increases_model_cost", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "blocked_by_admin_allowlist", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "markdown_tooltip", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "model_picker_badges", kind: "message", T: AvailableModelsResponse_ModelPickerBadge, repeated: true }
    ]);
    ServerTimeRequest = class _ServerTimeRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ServerTimeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ServerTimeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ServerTimeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerTimeRequest, a, b2);
      }
    };
    ServerTimeRequest.runtime = proto3;
    ServerTimeRequest.typeName = "aiserver.v1.ServerTimeRequest";
    ServerTimeRequest.fields = proto3.util.newFieldList(() => []);
    ServerTimeResponse = class _ServerTimeResponse extends Message {
      constructor(data) {
        super();
        this.receiveTimestamp = 0;
        this.transmitTimestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ServerTimeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ServerTimeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ServerTimeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerTimeResponse, a, b2);
      }
    };
    ServerTimeResponse.runtime = proto3;
    ServerTimeResponse.typeName = "aiserver.v1.ServerTimeResponse";
    ServerTimeResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "receive_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 2,
        name: "transmit_timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    HealthCheckRequest = class _HealthCheckRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HealthCheckRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HealthCheckRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HealthCheckRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthCheckRequest, a, b2);
      }
    };
    HealthCheckRequest.runtime = proto3;
    HealthCheckRequest.typeName = "aiserver.v1.HealthCheckRequest";
    HealthCheckRequest.fields = proto3.util.newFieldList(() => []);
    HealthCheckResponse = class _HealthCheckResponse extends Message {
      constructor(data) {
        super();
        this.status = HealthCheckResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HealthCheckResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HealthCheckResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HealthCheckResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HealthCheckResponse, a, b2);
      }
    };
    HealthCheckResponse.runtime = proto3;
    HealthCheckResponse.typeName = "aiserver.v1.HealthCheckResponse";
    HealthCheckResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(HealthCheckResponse_Status) }
    ]);
    (function(HealthCheckResponse_Status2) {
      HealthCheckResponse_Status2[HealthCheckResponse_Status2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      HealthCheckResponse_Status2[HealthCheckResponse_Status2["HEALTHY"] = 1] = "HEALTHY";
    })(HealthCheckResponse_Status || (HealthCheckResponse_Status = {}));
    proto3.util.setEnumType(HealthCheckResponse_Status, "aiserver.v1.HealthCheckResponse.Status", [
      { no: 0, name: "STATUS_UNSPECIFIED" },
      { no: 1, name: "STATUS_HEALTHY" }
    ]);
    PrivacyCheckRequest = class _PrivacyCheckRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivacyCheckRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivacyCheckRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivacyCheckRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivacyCheckRequest, a, b2);
      }
    };
    PrivacyCheckRequest.runtime = proto3;
    PrivacyCheckRequest.typeName = "aiserver.v1.PrivacyCheckRequest";
    PrivacyCheckRequest.fields = proto3.util.newFieldList(() => []);
    PrivacyCheckResponse = class _PrivacyCheckResponse extends Message {
      constructor(data) {
        super();
        this.isOnPrivacyPod = false;
        this.isGhostModeOn = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivacyCheckResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivacyCheckResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivacyCheckResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivacyCheckResponse, a, b2);
      }
    };
    PrivacyCheckResponse.runtime = proto3;
    PrivacyCheckResponse.typeName = "aiserver.v1.PrivacyCheckResponse";
    PrivacyCheckResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_on_privacy_pod",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "is_ghost_mode_on",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TimeLeftHealthCheckResponse = class _TimeLeftHealthCheckResponse extends Message {
      constructor(data) {
        super();
        this.timeLeft = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TimeLeftHealthCheckResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TimeLeftHealthCheckResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TimeLeftHealthCheckResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TimeLeftHealthCheckResponse, a, b2);
      }
    };
    TimeLeftHealthCheckResponse.runtime = proto3;
    TimeLeftHealthCheckResponse.typeName = "aiserver.v1.TimeLeftHealthCheckResponse";
    TimeLeftHealthCheckResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "time_left",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamGenerateRequest = class _StreamGenerateRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.promptCodeBlocks = [];
        this.sessionId = "";
        this.fastMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamGenerateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamGenerateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamGenerateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamGenerateRequest, a, b2);
      }
    };
    StreamGenerateRequest.runtime = proto3;
    StreamGenerateRequest.typeName = "aiserver.v1.StreamGenerateRequest";
    StreamGenerateRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 9, name: "model_details", kind: "message", T: ModelDetails },
      { no: 10, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 11, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 12, name: "prompt_code_blocks", kind: "message", T: CodeBlock, repeated: true },
      {
        no: 14,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 13, name: "cmd_k_debug_info", kind: "message", T: CmdKDebugInfo },
      {
        no: 15,
        name: "fast_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 16, name: "original_request", kind: "message", T: StreamGenerateRequest }
    ]);
    ReviewRequest = class _ReviewRequest extends Message {
      constructor(data) {
        super();
        this.chunk = "";
        this.fileContext = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewRequest, a, b2);
      }
    };
    ReviewRequest.runtime = proto3;
    ReviewRequest.typeName = "aiserver.v1.ReviewRequest";
    ReviewRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "chunk_range", kind: "message", T: LineRange },
      { no: 4, name: "diff_string", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ReviewChatMessage = class _ReviewChatMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.type = ReviewChatMessage_ReviewChatMessageType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewChatMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewChatMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewChatMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChatMessage, a, b2);
      }
    };
    ReviewChatMessage.runtime = proto3;
    ReviewChatMessage.typeName = "aiserver.v1.ReviewChatMessage";
    ReviewChatMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "type", kind: "enum", T: proto3.getEnumType(ReviewChatMessage_ReviewChatMessageType) }
    ]);
    (function(ReviewChatMessage_ReviewChatMessageType2) {
      ReviewChatMessage_ReviewChatMessageType2[ReviewChatMessage_ReviewChatMessageType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReviewChatMessage_ReviewChatMessageType2[ReviewChatMessage_ReviewChatMessageType2["HUMAN"] = 1] = "HUMAN";
      ReviewChatMessage_ReviewChatMessageType2[ReviewChatMessage_ReviewChatMessageType2["AI"] = 2] = "AI";
    })(ReviewChatMessage_ReviewChatMessageType || (ReviewChatMessage_ReviewChatMessageType = {}));
    proto3.util.setEnumType(ReviewChatMessage_ReviewChatMessageType, "aiserver.v1.ReviewChatMessage.ReviewChatMessageType", [
      { no: 0, name: "REVIEW_CHAT_MESSAGE_TYPE_UNSPECIFIED" },
      { no: 1, name: "REVIEW_CHAT_MESSAGE_TYPE_HUMAN" },
      { no: 2, name: "REVIEW_CHAT_MESSAGE_TYPE_AI" }
    ]);
    ReviewChatRequest = class _ReviewChatRequest extends Message {
      constructor(data) {
        super();
        this.chunk = "";
        this.fileContext = "";
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewChatRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewChatRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewChatRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChatRequest, a, b2);
      }
    };
    ReviewChatRequest.runtime = proto3;
    ReviewChatRequest.typeName = "aiserver.v1.ReviewChatRequest";
    ReviewChatRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "chunk_range", kind: "message", T: LineRange },
      { no: 4, name: "messages", kind: "message", T: ReviewChatMessage, repeated: true }
    ]);
    ReviewChatResponse = class _ReviewChatResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewChatResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewChatResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewChatResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewChatResponse, a, b2);
      }
    };
    ReviewChatResponse.runtime = proto3;
    ReviewChatResponse.typeName = "aiserver.v1.ReviewChatResponse";
    ReviewChatResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "should_resolve", kind: "scalar", T: 8, opt: true }
    ]);
    ReviewBug = class _ReviewBug extends Message {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewBug().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewBug().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewBug().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewBug, a, b2);
      }
    };
    ReviewBug.runtime = proto3;
    ReviewBug.typeName = "aiserver.v1.ReviewBug";
    ReviewBug.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "start_line", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "end_line", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "description", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "severity", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "tldr", kind: "scalar", T: 9, opt: true }
    ]);
    ReviewResponse = class _ReviewResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.bugs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReviewResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReviewResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReviewResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReviewResponse, a, b2);
      }
    };
    ReviewResponse.runtime = proto3;
    ReviewResponse.typeName = "aiserver.v1.ReviewResponse";
    ReviewResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "prompt", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "tldr", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "is_bug", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "bugs", kind: "message", T: ReviewBug, repeated: true }
    ]);
    SlashEditRequest = class _SlashEditRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.isCmdI = false;
        this.files = [];
        this.useFastApply = false;
        this.fastApplyModelType = SlashEditRequest_FastApplyModelType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SlashEditRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SlashEditRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SlashEditRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditRequest, a, b2);
      }
    };
    SlashEditRequest.runtime = proto3;
    SlashEditRequest.typeName = "aiserver.v1.SlashEditRequest";
    SlashEditRequest.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 3, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 7, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 8,
        name: "is_cmd_i",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 11, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "summary_up_until_index", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "should_use_turbo_debug_prompt", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "edit_selection", kind: "message", T: LineRange, opt: true },
      { no: 15, name: "files", kind: "message", T: CurrentFileInfo, repeated: true },
      { no: 16, name: "clicked_code_block_contents", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "is_an_optimistic_request_for_caching_and_linting", kind: "scalar", T: 8, opt: true },
      { no: 18, name: "specific_instructions", kind: "scalar", T: 9, opt: true },
      {
        no: 19,
        name: "use_fast_apply",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 20, name: "fast_apply_model_type", kind: "enum", T: proto3.getEnumType(SlashEditRequest_FastApplyModelType) },
      { no: 25, name: "use_chunk_speculation_for_long_files", kind: "scalar", T: 8, opt: true },
      { no: 26, name: "parent_request_id", kind: "scalar", T: 9, opt: true },
      { no: 27, name: "source", kind: "enum", T: proto3.getEnumType(FastApplySource), opt: true },
      { no: 28, name: "is_reapply", kind: "scalar", T: 8, opt: true },
      { no: 29, name: "willing_to_pay_extra_for_speed", kind: "scalar", T: 8, opt: true },
      { no: 30, name: "attempt_number", kind: "scalar", T: 5, opt: true },
      { no: 31, name: "should_throw_timeout_error", kind: "scalar", T: 8, opt: true }
    ]);
    (function(SlashEditRequest_FastApplyModelType2) {
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["DEFAULT"] = 1] = "DEFAULT";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["DEEPSEEK"] = 2] = "DEEPSEEK";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["SONNET"] = 3] = "SONNET";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["OPUS_DIFF"] = 4] = "OPUS_DIFF";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["SMART_REWRITE"] = 5] = "SMART_REWRITE";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["GPT4"] = 6] = "GPT4";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["GPT4_NOSPEC"] = 7] = "GPT4_NOSPEC";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["SMART_REWRITE_NOSPEC"] = 8] = "SMART_REWRITE_NOSPEC";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["OPUS"] = 9] = "OPUS";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["HAIKU"] = 10] = "HAIKU";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["GPT4O_NOSPEC"] = 11] = "GPT4O_NOSPEC";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["GPT4O_DIFF"] = 12] = "GPT4O_DIFF";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_REWRITE"] = 13] = "CODESTRAL_REWRITE";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["DEEPSEEK_33B"] = 14] = "DEEPSEEK_33B";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["SONNET_35_DIFF"] = 15] = "SONNET_35_DIFF";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["SONNET_35_REWRITE"] = 16] = "SONNET_35_REWRITE";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["PROMPTED_DEEPSEEK_V2"] = 17] = "PROMPTED_DEEPSEEK_V2";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_REWRITE_OLD"] = 18] = "CODESTRAL_REWRITE_OLD";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_REWRITE_FP16"] = 19] = "CODESTRAL_REWRITE_FP16";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["DEEPSEEK_33B_V2"] = 20] = "DEEPSEEK_33B_V2";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_V4"] = 21] = "CODESTRAL_V4";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_V5"] = 22] = "CODESTRAL_V5";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_V6"] = 23] = "CODESTRAL_V6";
      SlashEditRequest_FastApplyModelType2[SlashEditRequest_FastApplyModelType2["CODESTRAL_V7"] = 24] = "CODESTRAL_V7";
    })(SlashEditRequest_FastApplyModelType || (SlashEditRequest_FastApplyModelType = {}));
    proto3.util.setEnumType(SlashEditRequest_FastApplyModelType, "aiserver.v1.SlashEditRequest.FastApplyModelType", [
      { no: 0, name: "FAST_APPLY_MODEL_TYPE_UNSPECIFIED" },
      { no: 1, name: "FAST_APPLY_MODEL_TYPE_DEFAULT" },
      { no: 2, name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK" },
      { no: 3, name: "FAST_APPLY_MODEL_TYPE_SONNET" },
      { no: 4, name: "FAST_APPLY_MODEL_TYPE_OPUS_DIFF" },
      { no: 5, name: "FAST_APPLY_MODEL_TYPE_SMART_REWRITE" },
      { no: 6, name: "FAST_APPLY_MODEL_TYPE_GPT4" },
      { no: 7, name: "FAST_APPLY_MODEL_TYPE_GPT4_NOSPEC" },
      { no: 8, name: "FAST_APPLY_MODEL_TYPE_SMART_REWRITE_NOSPEC" },
      { no: 9, name: "FAST_APPLY_MODEL_TYPE_OPUS" },
      { no: 10, name: "FAST_APPLY_MODEL_TYPE_HAIKU" },
      { no: 11, name: "FAST_APPLY_MODEL_TYPE_GPT4O_NOSPEC" },
      { no: 12, name: "FAST_APPLY_MODEL_TYPE_GPT4O_DIFF" },
      { no: 13, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE" },
      { no: 14, name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK_33B" },
      { no: 15, name: "FAST_APPLY_MODEL_TYPE_SONNET_35_DIFF" },
      { no: 16, name: "FAST_APPLY_MODEL_TYPE_SONNET_35_REWRITE" },
      { no: 17, name: "FAST_APPLY_MODEL_TYPE_PROMPTED_DEEPSEEK_V2" },
      { no: 18, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE_OLD" },
      { no: 19, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE_FP16" },
      { no: 20, name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK_33B_V2" },
      { no: 21, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V4" },
      { no: 22, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V5" },
      { no: 23, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V6" },
      { no: 24, name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V7" }
    ]);
    SlashEditResponse = class _SlashEditResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SlashEditResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SlashEditResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SlashEditResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditResponse, a, b2);
      }
    };
    SlashEditResponse.runtime = proto3;
    SlashEditResponse.typeName = "aiserver.v1.SlashEditResponse";
    SlashEditResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cmd_k_response", kind: "message", T: StreamCmdKResponse }
    ]);
    SlashEditPreviousEdit = class _SlashEditPreviousEdit extends Message {
      constructor(data) {
        super();
        this.originalLines = [];
        this.newLines = [];
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SlashEditPreviousEdit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SlashEditPreviousEdit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SlashEditPreviousEdit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditPreviousEdit, a, b2);
      }
    };
    SlashEditPreviousEdit.runtime = proto3;
    SlashEditPreviousEdit.typeName = "aiserver.v1.SlashEditPreviousEdit";
    SlashEditPreviousEdit.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "original_lines", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "new_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "range", kind: "message", T: LineRange }
    ]);
    SlashEditFollowUpWithPreviousEditsRequest = class _SlashEditFollowUpWithPreviousEditsRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.previousEdits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SlashEditFollowUpWithPreviousEditsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SlashEditFollowUpWithPreviousEditsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SlashEditFollowUpWithPreviousEditsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlashEditFollowUpWithPreviousEditsRequest, a, b2);
      }
    };
    SlashEditFollowUpWithPreviousEditsRequest.runtime = proto3;
    SlashEditFollowUpWithPreviousEditsRequest.typeName = "aiserver.v1.SlashEditFollowUpWithPreviousEditsRequest";
    SlashEditFollowUpWithPreviousEditsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails },
      { no: 3, name: "previous_edits", kind: "message", T: SlashEditPreviousEdit, repeated: true }
    ]);
    StreamSlashEditFollowUpWithPreviousEditsResponse = class _StreamSlashEditFollowUpWithPreviousEditsResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamSlashEditFollowUpWithPreviousEditsResponse, a, b2);
      }
    };
    StreamSlashEditFollowUpWithPreviousEditsResponse.runtime = proto3;
    StreamSlashEditFollowUpWithPreviousEditsResponse.typeName = "aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse";
    StreamSlashEditFollowUpWithPreviousEditsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chat", kind: "message", T: StreamSlashEditFollowUpWithPreviousEditsResponse_Chat, oneof: "response" },
      { no: 2, name: "edits_to_update", kind: "message", T: StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate, oneof: "response" }
    ]);
    StreamSlashEditFollowUpWithPreviousEditsResponse_Chat = class _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_Chat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamSlashEditFollowUpWithPreviousEditsResponse_Chat, a, b2);
      }
    };
    StreamSlashEditFollowUpWithPreviousEditsResponse_Chat.runtime = proto3;
    StreamSlashEditFollowUpWithPreviousEditsResponse_Chat.typeName = "aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.Chat";
    StreamSlashEditFollowUpWithPreviousEditsResponse_Chat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate = class _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate extends Message {
      constructor(data) {
        super();
        this.previousEdits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate, a, b2);
      }
    };
    StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate.runtime = proto3;
    StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate.typeName = "aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate";
    StreamSlashEditFollowUpWithPreviousEditsResponse_EditsToUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "previous_edits", kind: "message", T: SlashEditPreviousEdit, repeated: true }
    ]);
    StreamFastEditRequest = class _StreamFastEditRequest extends Message {
      constructor(data) {
        super();
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamFastEditRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamFastEditRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamFastEditRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamFastEditRequest, a, b2);
      }
    };
    StreamFastEditRequest.runtime = proto3;
    StreamFastEditRequest.typeName = "aiserver.v1.StreamFastEditRequest";
    StreamFastEditRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 9, name: "model_details", kind: "message", T: ModelDetails },
      { no: 10, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 11, name: "linter_errors", kind: "message", T: LinterErrors }
    ]);
    StreamFastEditResponse = class _StreamFastEditResponse extends Message {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.replaceNumLines = 0;
        this.editUuid = "";
        this.resetNewLines = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamFastEditResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamFastEditResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamFastEditResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamFastEditResponse, a, b2);
      }
    };
    StreamFastEditResponse.runtime = proto3;
    StreamFastEditResponse.typeName = "aiserver.v1.StreamFastEditResponse";
    StreamFastEditResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "replace_num_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "edit_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "done", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "new_line", kind: "scalar", T: 9, opt: true },
      {
        no: 7,
        name: "reset_new_lines",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamEditRequest = class _StreamEditRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.promptCodeBlocks = [];
        this.sessionId = "";
        this.fastMode = false;
        this.images = [];
        this.links = [];
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamEditRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamEditRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamEditRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamEditRequest, a, b2);
      }
    };
    StreamEditRequest.runtime = proto3;
    StreamEditRequest.typeName = "aiserver.v1.StreamEditRequest";
    StreamEditRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 9, name: "model_details", kind: "message", T: ModelDetails },
      { no: 10, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 11, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 12, name: "prompt_code_blocks", kind: "message", T: CodeBlock, repeated: true },
      {
        no: 14,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 13, name: "cmd_k_debug_info", kind: "message", T: CmdKDebugInfo },
      {
        no: 15,
        name: "fast_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 16, name: "original_request", kind: "message", T: StreamEditRequest },
      { no: 17, name: "images", kind: "message", T: ImageProto2, repeated: true },
      { no: 18, name: "links", kind: "message", T: CmdKExternalLink, repeated: true },
      { no: 19, name: "rules", kind: "message", T: CursorRule2, repeated: true }
    ]);
    PreloadEditRequest = class _PreloadEditRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PreloadEditRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PreloadEditRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PreloadEditRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreloadEditRequest, a, b2);
      }
    };
    PreloadEditRequest.runtime = proto3;
    PreloadEditRequest.typeName = "aiserver.v1.PreloadEditRequest";
    PreloadEditRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "req", kind: "message", T: StreamEditRequest }
    ]);
    PreloadEditResponse = class _PreloadEditResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PreloadEditResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PreloadEditResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PreloadEditResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreloadEditResponse, a, b2);
      }
    };
    PreloadEditResponse.runtime = proto3;
    PreloadEditResponse.typeName = "aiserver.v1.PreloadEditResponse";
    PreloadEditResponse.fields = proto3.util.newFieldList(() => []);
    StreamAiLintBugRequest = class _StreamAiLintBugRequest extends Message {
      constructor(data) {
        super();
        this.chunksToAnalyze = [];
        this.dismissedBugs = [];
        this.activeBugs = [];
        this.lintRules = [];
        this.clients = [];
        this.forceEnableDiscriminators = [];
        this.forceDisableDiscriminators = [];
        this.forceEnableGenerators = [];
        this.forceDisableGenerators = [];
        this.version = 0;
        this.debugMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiLintBugRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiLintBugRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiLintBugRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest, a, b2);
      }
    };
    StreamAiLintBugRequest.runtime = proto3;
    StreamAiLintBugRequest.typeName = "aiserver.v1.StreamAiLintBugRequest";
    StreamAiLintBugRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunks_to_analyze", kind: "message", T: StreamAiLintBugRequest_CodeChunk, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "model_details", kind: "message", T: ModelDetails },
      { no: 10, name: "dismissed_bugs", kind: "message", T: AiLintBug, repeated: true },
      { no: 11, name: "active_bugs", kind: "message", T: AiLintBug, repeated: true },
      { no: 12, name: "lint_rules", kind: "message", T: AiLintRule, repeated: true },
      { no: 14, name: "clients", kind: "message", T: StreamAiLintBugRequest_CodeChunkList, repeated: true },
      { no: 17, name: "force_enable_discriminators", kind: "enum", T: proto3.getEnumType(LintDiscriminator), repeated: true },
      { no: 18, name: "force_disable_discriminators", kind: "enum", T: proto3.getEnumType(LintDiscriminator), repeated: true },
      { no: 19, name: "force_enable_generators", kind: "enum", T: proto3.getEnumType(LintGenerator), repeated: true },
      { no: 20, name: "force_disable_generators", kind: "enum", T: proto3.getEnumType(LintGenerator), repeated: true },
      {
        no: 21,
        name: "version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 15, name: "discriminator_options", kind: "message", T: StreamAiLintBugRequest_DiscriminatorOptions, opt: true },
      {
        no: 16,
        name: "debug_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamAiLintBugRequest_CodeChunk = class _StreamAiLintBugRequest_CodeChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.contextLinesBefore = [];
        this.contextLinesAfter = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiLintBugRequest_CodeChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiLintBugRequest_CodeChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiLintBugRequest_CodeChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest_CodeChunk, a, b2);
      }
    };
    StreamAiLintBugRequest_CodeChunk.runtime = proto3;
    StreamAiLintBugRequest_CodeChunk.typeName = "aiserver.v1.StreamAiLintBugRequest.CodeChunk";
    StreamAiLintBugRequest_CodeChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "lines", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "context_lines_before", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "context_lines_after", kind: "scalar", T: 9, repeated: true }
    ]);
    StreamAiLintBugRequest_CodeChunkList = class _StreamAiLintBugRequest_CodeChunkList extends Message {
      constructor(data) {
        super();
        this.chunks = [];
        this.referredStartLines = [];
        this.referredEndLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiLintBugRequest_CodeChunkList().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiLintBugRequest_CodeChunkList().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiLintBugRequest_CodeChunkList().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest_CodeChunkList, a, b2);
      }
    };
    StreamAiLintBugRequest_CodeChunkList.runtime = proto3;
    StreamAiLintBugRequest_CodeChunkList.typeName = "aiserver.v1.StreamAiLintBugRequest.CodeChunkList";
    StreamAiLintBugRequest_CodeChunkList.fields = proto3.util.newFieldList(() => [
      { no: 13, name: "chunks", kind: "message", T: StreamAiLintBugRequest_CodeChunk, repeated: true },
      { no: 14, name: "referred_start_lines", kind: "scalar", T: 5, repeated: true },
      { no: 15, name: "referred_end_lines", kind: "scalar", T: 5, repeated: true }
    ]);
    StreamAiLintBugRequest_DiscriminatorOptions = class _StreamAiLintBugRequest_DiscriminatorOptions extends Message {
      constructor(data) {
        super();
        this.specificRules = false;
        this.compileErrors = false;
        this.changeBehavior = false;
        this.matchCode = false;
        this.relevance = false;
        this.userAwareness = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiLintBugRequest_DiscriminatorOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiLintBugRequest_DiscriminatorOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiLintBugRequest_DiscriminatorOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugRequest_DiscriminatorOptions, a, b2);
      }
    };
    StreamAiLintBugRequest_DiscriminatorOptions.runtime = proto3;
    StreamAiLintBugRequest_DiscriminatorOptions.typeName = "aiserver.v1.StreamAiLintBugRequest.DiscriminatorOptions";
    StreamAiLintBugRequest_DiscriminatorOptions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "specific_rules",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "compile_errors",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "change_behavior",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "match_code",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "relevance",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "user_awareness",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamAiLintBugResponse = class _StreamAiLintBugResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiLintBugResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiLintBugResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiLintBugResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiLintBugResponse, a, b2);
      }
    };
    StreamAiLintBugResponse.runtime = proto3;
    StreamAiLintBugResponse.typeName = "aiserver.v1.StreamAiLintBugResponse";
    StreamAiLintBugResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug", kind: "message", T: AiLintBug, oneof: "response" },
      { no: 2, name: "background_task_uuid", kind: "scalar", T: 9, oneof: "response" }
    ]);
    LogUserLintReplyRequest = class _LogUserLintReplyRequest extends Message {
      constructor(data) {
        super();
        this.uuid = "";
        this.userAction = "";
        this.debugMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogUserLintReplyRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogUserLintReplyRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogUserLintReplyRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogUserLintReplyRequest, a, b2);
      }
    };
    LogUserLintReplyRequest.runtime = proto3;
    LogUserLintReplyRequest.typeName = "aiserver.v1.LogUserLintReplyRequest";
    LogUserLintReplyRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "user_action",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "debug_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    LogUserLintReplyResponse = class _LogUserLintReplyResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogUserLintReplyResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogUserLintReplyResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogUserLintReplyResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogUserLintReplyResponse, a, b2);
      }
    };
    LogUserLintReplyResponse.runtime = proto3;
    LogUserLintReplyResponse.typeName = "aiserver.v1.LogUserLintReplyResponse";
    LogUserLintReplyResponse.fields = proto3.util.newFieldList(() => []);
    LogLinterExplicitUserFeedbackRequest = class _LogLinterExplicitUserFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.userFeedback = LogLinterExplicitUserFeedbackRequest_LinterUserFeedback.UNSPECIFIED;
        this.userFeedbackDetails = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogLinterExplicitUserFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogLinterExplicitUserFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogLinterExplicitUserFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogLinterExplicitUserFeedbackRequest, a, b2);
      }
    };
    LogLinterExplicitUserFeedbackRequest.runtime = proto3;
    LogLinterExplicitUserFeedbackRequest.typeName = "aiserver.v1.LogLinterExplicitUserFeedbackRequest";
    LogLinterExplicitUserFeedbackRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug", kind: "message", T: AiLintBug },
      { no: 3, name: "user_feedback", kind: "enum", T: proto3.getEnumType(LogLinterExplicitUserFeedbackRequest_LinterUserFeedback) },
      {
        no: 4,
        name: "user_feedback_details",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    (function(LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2) {
      LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2[LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2[LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2["CORRECT"] = 1] = "CORRECT";
      LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2[LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2["INCORRECT"] = 2] = "INCORRECT";
      LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2[LogLinterExplicitUserFeedbackRequest_LinterUserFeedback2["OTHER"] = 3] = "OTHER";
    })(LogLinterExplicitUserFeedbackRequest_LinterUserFeedback || (LogLinterExplicitUserFeedbackRequest_LinterUserFeedback = {}));
    proto3.util.setEnumType(LogLinterExplicitUserFeedbackRequest_LinterUserFeedback, "aiserver.v1.LogLinterExplicitUserFeedbackRequest.LinterUserFeedback", [
      { no: 0, name: "LINTER_USER_FEEDBACK_UNSPECIFIED" },
      { no: 1, name: "LINTER_USER_FEEDBACK_CORRECT" },
      { no: 2, name: "LINTER_USER_FEEDBACK_INCORRECT" },
      { no: 3, name: "LINTER_USER_FEEDBACK_OTHER" }
    ]);
    LogLinterExplicitUserFeedbackResponse = class _LogLinterExplicitUserFeedbackResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogLinterExplicitUserFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogLinterExplicitUserFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogLinterExplicitUserFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogLinterExplicitUserFeedbackResponse, a, b2);
      }
    };
    LogLinterExplicitUserFeedbackResponse.runtime = proto3;
    LogLinterExplicitUserFeedbackResponse.typeName = "aiserver.v1.LogLinterExplicitUserFeedbackResponse";
    LogLinterExplicitUserFeedbackResponse.fields = proto3.util.newFieldList(() => []);
    StreamNewRuleRequest = class _StreamNewRuleRequest extends Message {
      constructor(data) {
        super();
        this.currentRules = "";
        this.dismissedBug = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamNewRuleRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamNewRuleRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamNewRuleRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamNewRuleRequest, a, b2);
      }
    };
    StreamNewRuleRequest.runtime = proto3;
    StreamNewRuleRequest.typeName = "aiserver.v1.StreamNewRuleRequest";
    StreamNewRuleRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "current_rules",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "dismissed_bug",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CursorHelpConversationMessage = class _CursorHelpConversationMessage extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.role = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CursorHelpConversationMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CursorHelpConversationMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CursorHelpConversationMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorHelpConversationMessage, a, b2);
      }
    };
    CursorHelpConversationMessage.runtime = proto3;
    CursorHelpConversationMessage.typeName = "aiserver.v1.CursorHelpConversationMessage";
    CursorHelpConversationMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "role",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamAiCursorHelpRequest = class _StreamAiCursorHelpRequest extends Message {
      constructor(data) {
        super();
        this.messages = [];
        this.userOs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiCursorHelpRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiCursorHelpRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiCursorHelpRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiCursorHelpRequest, a, b2);
      }
    };
    StreamAiCursorHelpRequest.runtime = proto3;
    StreamAiCursorHelpRequest.typeName = "aiserver.v1.StreamAiCursorHelpRequest";
    StreamAiCursorHelpRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "messages", kind: "message", T: CursorHelpConversationMessage, repeated: true },
      {
        no: 2,
        name: "user_os",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    StreamAiCursorHelpResponse = class _StreamAiCursorHelpResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamAiCursorHelpResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamAiCursorHelpResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamAiCursorHelpResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamAiCursorHelpResponse, a, b2);
      }
    };
    StreamAiCursorHelpResponse.runtime = proto3;
    StreamAiCursorHelpResponse.typeName = "aiserver.v1.StreamAiCursorHelpResponse";
    StreamAiCursorHelpResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "actions", kind: "scalar", T: 9, repeated: true }
    ]);
    StreamTerminalAutocompleteRequest = class _StreamTerminalAutocompleteRequest extends Message {
      constructor(data) {
        super();
        this.currentCommand = "";
        this.commandHistory = [];
        this.fileDiffHistories = [];
        this.commitHistory = [];
        this.pastResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalAutocompleteRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalAutocompleteRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalAutocompleteRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalAutocompleteRequest, a, b2);
      }
    };
    StreamTerminalAutocompleteRequest.runtime = proto3;
    StreamTerminalAutocompleteRequest.typeName = "aiserver.v1.StreamTerminalAutocompleteRequest";
    StreamTerminalAutocompleteRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "current_command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "command_history", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "file_diff_histories", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 5, name: "git_diff", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "commit_history", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "past_results", kind: "scalar", T: 9, repeated: true }
    ]);
    PseudocodeTarget = class _PseudocodeTarget extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PseudocodeTarget().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PseudocodeTarget().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PseudocodeTarget().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PseudocodeTarget, a, b2);
      }
    };
    PseudocodeTarget.runtime = proto3;
    PseudocodeTarget.typeName = "aiserver.v1.PseudocodeTarget";
    PseudocodeTarget.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "range", kind: "message", T: SimpleRange },
      {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamPseudocodeGeneratorRequest = class _StreamPseudocodeGeneratorRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPseudocodeGeneratorRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPseudocodeGeneratorRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPseudocodeGeneratorRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeGeneratorRequest, a, b2);
      }
    };
    StreamPseudocodeGeneratorRequest.runtime = proto3;
    StreamPseudocodeGeneratorRequest.typeName = "aiserver.v1.StreamPseudocodeGeneratorRequest";
    StreamPseudocodeGeneratorRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "target", kind: "message", T: PseudocodeTarget }
    ]);
    StreamPseudocodeGeneratorResponse = class _StreamPseudocodeGeneratorResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPseudocodeGeneratorResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPseudocodeGeneratorResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPseudocodeGeneratorResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeGeneratorResponse, a, b2);
      }
    };
    StreamPseudocodeGeneratorResponse.runtime = proto3;
    StreamPseudocodeGeneratorResponse.typeName = "aiserver.v1.StreamPseudocodeGeneratorResponse";
    StreamPseudocodeGeneratorResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamPseudocodeMapperRequest = class _StreamPseudocodeMapperRequest extends Message {
      constructor(data) {
        super();
        this.pseudocode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPseudocodeMapperRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPseudocodeMapperRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPseudocodeMapperRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeMapperRequest, a, b2);
      }
    };
    StreamPseudocodeMapperRequest.runtime = proto3;
    StreamPseudocodeMapperRequest.typeName = "aiserver.v1.StreamPseudocodeMapperRequest";
    StreamPseudocodeMapperRequest.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "target", kind: "message", T: PseudocodeTarget },
      {
        no: 1,
        name: "pseudocode",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamPseudocodeMapperResponse = class _StreamPseudocodeMapperResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPseudocodeMapperResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPseudocodeMapperResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPseudocodeMapperResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPseudocodeMapperResponse, a, b2);
      }
    };
    StreamPseudocodeMapperResponse.runtime = proto3;
    StreamPseudocodeMapperResponse.typeName = "aiserver.v1.StreamPseudocodeMapperResponse";
    StreamPseudocodeMapperResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamTerminalAutocompleteResponse = class _StreamTerminalAutocompleteResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalAutocompleteResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalAutocompleteResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalAutocompleteResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalAutocompleteResponse, a, b2);
      }
    };
    StreamTerminalAutocompleteResponse.runtime = proto3;
    StreamTerminalAutocompleteResponse.typeName = "aiserver.v1.StreamTerminalAutocompleteResponse";
    StreamTerminalAutocompleteResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "done_stream", kind: "scalar", T: 8, opt: true }
    ]);
    DebugInfo = class _DebugInfo extends Message {
      constructor(data) {
        super();
        this.callStack = [];
        this.history = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DebugInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DebugInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DebugInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo, a, b2);
      }
    };
    DebugInfo.runtime = proto3;
    DebugInfo.typeName = "aiserver.v1.DebugInfo";
    DebugInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "breakpoint", kind: "message", T: DebugInfo_Breakpoint },
      { no: 2, name: "call_stack", kind: "message", T: DebugInfo_CallStackFrame, repeated: true },
      { no: 3, name: "history", kind: "message", T: CodeBlock, repeated: true }
    ]);
    DebugInfo_Variable = class _DebugInfo_Variable extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DebugInfo_Variable().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DebugInfo_Variable().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DebugInfo_Variable().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_Variable, a, b2);
      }
    };
    DebugInfo_Variable.runtime = proto3;
    DebugInfo_Variable.typeName = "aiserver.v1.DebugInfo.Variable";
    DebugInfo_Variable.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "type", kind: "scalar", T: 9, opt: true }
    ]);
    DebugInfo_Scope = class _DebugInfo_Scope extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.variables = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DebugInfo_Scope().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DebugInfo_Scope().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DebugInfo_Scope().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_Scope, a, b2);
      }
    };
    DebugInfo_Scope.runtime = proto3;
    DebugInfo_Scope.typeName = "aiserver.v1.DebugInfo.Scope";
    DebugInfo_Scope.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "variables", kind: "message", T: DebugInfo_Variable, repeated: true }
    ]);
    DebugInfo_CallStackFrame = class _DebugInfo_CallStackFrame extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        this.functionName = "";
        this.scopes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DebugInfo_CallStackFrame().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DebugInfo_CallStackFrame().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DebugInfo_CallStackFrame().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_CallStackFrame, a, b2);
      }
    };
    DebugInfo_CallStackFrame.runtime = proto3;
    DebugInfo_CallStackFrame.typeName = "aiserver.v1.DebugInfo.CallStackFrame";
    DebugInfo_CallStackFrame.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "function_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "scopes", kind: "message", T: DebugInfo_Scope, repeated: true }
    ]);
    DebugInfo_Breakpoint = class _DebugInfo_Breakpoint extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        this.linesBeforeBreakpoint = [];
        this.linesAfterBreakpoint = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DebugInfo_Breakpoint().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DebugInfo_Breakpoint().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DebugInfo_Breakpoint().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DebugInfo_Breakpoint, a, b2);
      }
    };
    DebugInfo_Breakpoint.runtime = proto3;
    DebugInfo_Breakpoint.typeName = "aiserver.v1.DebugInfo.Breakpoint";
    DebugInfo_Breakpoint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "lines_before_breakpoint", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "lines_after_breakpoint", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "exception_info", kind: "scalar", T: 9, opt: true }
    ]);
    GetChatRequest = class _GetChatRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.requestId = "";
        this.conversationId = "";
        this.quotes = [];
        this.externalLinks = [];
        this.commitNotes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetChatRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetChatRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetChatRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatRequest, a, b2);
      }
    };
    GetChatRequest.runtime = proto3;
    GetChatRequest.typeName = "aiserver.v1.GetChatRequest";
    GetChatRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 7, name: "model_details", kind: "message", T: ModelDetails },
      { no: 8, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      {
        no: 9,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 11, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "summary_up_until_index", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "allow_long_file_scan", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "is_bash", kind: "scalar", T: 8, opt: true },
      {
        no: 15,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 16, name: "can_handle_filenames_after_language_ids", kind: "scalar", T: 8, opt: true },
      { no: 17, name: "use_web", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "quotes", kind: "message", T: ChatQuote, repeated: true },
      { no: 19, name: "debug_info", kind: "message", T: DebugInfo, opt: true },
      { no: 20, name: "workspace_id", kind: "scalar", T: 9, opt: true },
      { no: 21, name: "external_links", kind: "message", T: ChatExternalLink, repeated: true },
      { no: 23, name: "commit_notes", kind: "message", T: CommitNote, repeated: true },
      { no: 22, name: "long_context_mode", kind: "scalar", T: 8, opt: true },
      { no: 24, name: "is_eval", kind: "scalar", T: 8, opt: true },
      { no: 26, name: "desired_max_tokens", kind: "scalar", T: 5, opt: true },
      { no: 25, name: "context_ast", kind: "message", T: ContextAST },
      { no: 27, name: "is_composer", kind: "scalar", T: 8, opt: true },
      { no: 28, name: "runnable_code_blocks", kind: "scalar", T: 8, opt: true },
      { no: 29, name: "should_cache", kind: "scalar", T: 8, opt: true },
      { no: 30, name: "allow_model_fallbacks", kind: "scalar", T: 8, opt: true },
      { no: 31, name: "number_of_times_shown_fallback_model_warning", kind: "scalar", T: 5, opt: true }
    ]);
    PotentialLocsInitialQueriesRequest = class _PotentialLocsInitialQueriesRequest extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentialLocsInitialQueriesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentialLocsInitialQueriesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentialLocsInitialQueriesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsInitialQueriesRequest, a, b2);
      }
    };
    PotentialLocsInitialQueriesRequest.runtime = proto3;
    PotentialLocsInitialQueriesRequest.typeName = "aiserver.v1.PotentialLocsInitialQueriesRequest";
    PotentialLocsInitialQueriesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PotentialLocsInitialQueriesResponse = class _PotentialLocsInitialQueriesResponse extends Message {
      constructor(data) {
        super();
        this.hydeQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentialLocsInitialQueriesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentialLocsInitialQueriesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentialLocsInitialQueriesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsInitialQueriesResponse, a, b2);
      }
    };
    PotentialLocsInitialQueriesResponse.runtime = proto3;
    PotentialLocsInitialQueriesResponse.typeName = "aiserver.v1.PotentialLocsInitialQueriesResponse";
    PotentialLocsInitialQueriesResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "hyde_query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PotentialLocsUnderneathRequest = class _PotentialLocsUnderneathRequest extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.ranges = [];
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentialLocsUnderneathRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentialLocsUnderneathRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentialLocsUnderneathRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsUnderneathRequest, a, b2);
      }
    };
    PotentialLocsUnderneathRequest.runtime = proto3;
    PotentialLocsUnderneathRequest.typeName = "aiserver.v1.PotentialLocsUnderneathRequest";
    PotentialLocsUnderneathRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "ranges", kind: "message", T: SimplestRange, repeated: true },
      {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PotentialLocsUnderneathResponse = class _PotentialLocsUnderneathResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentialLocsUnderneathResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentialLocsUnderneathResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentialLocsUnderneathResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsUnderneathResponse, a, b2);
      }
    };
    PotentialLocsUnderneathResponse.runtime = proto3;
    PotentialLocsUnderneathResponse.typeName = "aiserver.v1.PotentialLocsUnderneathResponse";
    PotentialLocsUnderneathResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PotentialLocsRequest = class _PotentialLocsRequest extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentialLocsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentialLocsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentialLocsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsRequest, a, b2);
      }
    };
    PotentialLocsRequest.runtime = proto3;
    PotentialLocsRequest.typeName = "aiserver.v1.PotentialLocsRequest";
    PotentialLocsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PotentialLocsResponse = class _PotentialLocsResponse extends Message {
      constructor(data) {
        super();
        this.potentialLoc = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentialLocsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentialLocsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentialLocsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentialLocsResponse, a, b2);
      }
    };
    PotentialLocsResponse.runtime = proto3;
    PotentialLocsResponse.typeName = "aiserver.v1.PotentialLocsResponse";
    PotentialLocsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "potential_loc",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetComposerChatRequest = class _GetComposerChatRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.diffsForCompressingFiles = [];
        this.multiFileLinterErrors = [];
        this.fileDiffHistories = [];
        this.additionalRankedContext = [];
        this.quotes = [];
        this.conversationId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerChatRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerChatRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerChatRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest, a, b2);
      }
    };
    GetComposerChatRequest.runtime = proto3;
    GetComposerChatRequest.typeName = "aiserver.v1.GetComposerChatRequest";
    GetComposerChatRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 2, name: "allow_long_file_scan", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 4, name: "can_handle_filenames_after_language_ids", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "model_details", kind: "message", T: ModelDetails },
      { no: 6, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 7, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 8, name: "use_web", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "external_links", kind: "message", T: ComposerExternalLink, repeated: true },
      { no: 10, name: "project_context", kind: "message", T: ConversationMessage, opt: true },
      { no: 11, name: "diffs_for_compressing_files", kind: "message", T: GetComposerChatRequest_RedDiff, repeated: true },
      { no: 12, name: "compress_edits", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "should_cache", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "multi_file_linter_errors", kind: "message", T: LinterErrors, repeated: true },
      { no: 15, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 16, name: "recent_edits", kind: "message", T: GetComposerChatRequest_RecentEdits, opt: true },
      { no: 17, name: "use_reference_composer_diff_prompt", kind: "scalar", T: 8, opt: true },
      { no: 18, name: "file_diff_histories", kind: "message", T: ComposerFileDiffHistory, repeated: true },
      { no: 19, name: "use_new_compression_scheme", kind: "scalar", T: 8, opt: true },
      { no: 20, name: "additional_ranked_context", kind: "message", T: RankedContext, repeated: true },
      { no: 21, name: "quotes", kind: "message", T: ChatQuote, repeated: true },
      { no: 22, name: "willing_to_pay_extra_for_speed", kind: "scalar", T: 8, opt: true },
      {
        no: 23,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 24, name: "use_unified_chat_prompt", kind: "scalar", T: 8, opt: true },
      { no: 25, name: "use_full_inputs_context", kind: "scalar", T: 8, opt: true },
      { no: 26, name: "is_resume", kind: "scalar", T: 8, opt: true },
      { no: 27, name: "context_bank_session_id", kind: "scalar", T: 9, opt: true },
      { no: 28, name: "context_bank_version", kind: "scalar", T: 5, opt: true },
      { no: 31, name: "context_bank_encryption_key", kind: "scalar", T: 12, opt: true },
      { no: 29, name: "uses_codebase_results", kind: "message", T: CodeSearchResult }
    ]);
    GetComposerChatRequest_RedDiff = class _GetComposerChatRequest_RedDiff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.redRanges = [];
        this.redRangesReversed = [];
        this.startHash = "";
        this.endHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerChatRequest_RedDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerChatRequest_RedDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerChatRequest_RedDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RedDiff, a, b2);
      }
    };
    GetComposerChatRequest_RedDiff.runtime = proto3;
    GetComposerChatRequest_RedDiff.typeName = "aiserver.v1.GetComposerChatRequest.RedDiff";
    GetComposerChatRequest_RedDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "red_ranges", kind: "message", T: SimplestRange, repeated: true },
      { no: 3, name: "red_ranges_reversed", kind: "message", T: SimplestRange, repeated: true },
      {
        no: 4,
        name: "start_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "end_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetComposerChatRequest_RecentEdits = class _GetComposerChatRequest_RecentEdits extends Message {
      constructor(data) {
        super();
        this.codeBlockInfo = [];
        this.finalFileValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerChatRequest_RecentEdits().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerChatRequest_RecentEdits().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerChatRequest_RecentEdits().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RecentEdits, a, b2);
      }
    };
    GetComposerChatRequest_RecentEdits.runtime = proto3;
    GetComposerChatRequest_RecentEdits.typeName = "aiserver.v1.GetComposerChatRequest.RecentEdits";
    GetComposerChatRequest_RecentEdits.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_block_info", kind: "message", T: GetComposerChatRequest_RecentEdits_CodeBlockInfo, repeated: true },
      { no: 2, name: "final_file_values", kind: "message", T: GetComposerChatRequest_RecentEdits_FileInfo, repeated: true },
      { no: 3, name: "edits_belong_to_composer_generation_uuid", kind: "scalar", T: 9, opt: true }
    ]);
    GetComposerChatRequest_RecentEdits_CodeBlockInfo = class _GetComposerChatRequest_RecentEdits_CodeBlockInfo extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerChatRequest_RecentEdits_CodeBlockInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerChatRequest_RecentEdits_CodeBlockInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerChatRequest_RecentEdits_CodeBlockInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RecentEdits_CodeBlockInfo, a, b2);
      }
    };
    GetComposerChatRequest_RecentEdits_CodeBlockInfo.runtime = proto3;
    GetComposerChatRequest_RecentEdits_CodeBlockInfo.typeName = "aiserver.v1.GetComposerChatRequest.RecentEdits.CodeBlockInfo";
    GetComposerChatRequest_RecentEdits_CodeBlockInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "content_before", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "content_after", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "generation_uuid", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "version", kind: "scalar", T: 5, opt: true }
    ]);
    GetComposerChatRequest_RecentEdits_FileInfo = class _GetComposerChatRequest_RecentEdits_FileInfo extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetComposerChatRequest_RecentEdits_FileInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetComposerChatRequest_RecentEdits_FileInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetComposerChatRequest_RecentEdits_FileInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetComposerChatRequest_RecentEdits_FileInfo, a, b2);
      }
    };
    GetComposerChatRequest_RecentEdits_FileInfo.runtime = proto3;
    GetComposerChatRequest_RecentEdits_FileInfo.typeName = "aiserver.v1.GetComposerChatRequest.RecentEdits.FileInfo";
    GetComposerChatRequest_RecentEdits_FileInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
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
    StreamComposerContextRequest = class _StreamComposerContextRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.query = "";
        this.rerankResults = false;
        this.contextResults = { case: void 0 };
        this.rerankResultsV2 = false;
        this.conversationId = "";
        this.canHandleFilenamesAfterLanguageIds = false;
        this.longContextMode = false;
        this.isEval = false;
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamComposerContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamComposerContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamComposerContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamComposerContextRequest, a, b2);
      }
    };
    StreamComposerContextRequest.runtime = proto3;
    StreamComposerContextRequest.typeName = "aiserver.v1.StreamComposerContextRequest";
    StreamComposerContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 7, name: "model_details", kind: "message", T: ModelDetails },
      { no: 8, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      {
        no: 9,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "code_context", kind: "message", T: StreamComposerContextRequest_CodeContext },
      {
        no: 11,
        name: "rerank_results",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "file_search_results", kind: "message", T: FullFileSearchResult, oneof: "context_results" },
      { no: 13, name: "code_search_results", kind: "message", T: CodeSearchResult, oneof: "context_results" },
      { no: 14, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 15, name: "is_bash", kind: "scalar", T: 8, opt: true },
      {
        no: 16,
        name: "rerank_results_v2",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 17,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 18,
        name: "can_handle_filenames_after_language_ids",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 19,
        name: "long_context_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 20,
        name: "is_eval",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 21,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 22, name: "desired_max_tokens", kind: "scalar", T: 5, opt: true },
      { no: 23, name: "runnable_code_blocks", kind: "scalar", T: 8, opt: true }
    ]);
    StreamComposerContextRequest_CodeContext = class _StreamComposerContextRequest_CodeContext extends Message {
      constructor(data) {
        super();
        this.chunks = [];
        this.scoredChunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamComposerContextRequest_CodeContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamComposerContextRequest_CodeContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamComposerContextRequest_CodeContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamComposerContextRequest_CodeContext, a, b2);
      }
    };
    StreamComposerContextRequest_CodeContext.runtime = proto3;
    StreamComposerContextRequest_CodeContext.typeName = "aiserver.v1.StreamComposerContextRequest.CodeContext";
    StreamComposerContextRequest_CodeContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunks", kind: "message", T: CodeBlock, repeated: true },
      { no: 2, name: "scored_chunks", kind: "message", T: CodeResult, repeated: true }
    ]);
    CheckUsageBasedPriceRequest = class _CheckUsageBasedPriceRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckUsageBasedPriceRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckUsageBasedPriceRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckUsageBasedPriceRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckUsageBasedPriceRequest, a, b2);
      }
    };
    CheckUsageBasedPriceRequest.runtime = proto3;
    CheckUsageBasedPriceRequest.typeName = "aiserver.v1.CheckUsageBasedPriceRequest";
    CheckUsageBasedPriceRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "usage_event_details", kind: "message", T: UsageEventDetails }
    ]);
    CheckUsageBasedPriceResponse = class _CheckUsageBasedPriceResponse extends Message {
      constructor(data) {
        super();
        this.markdownResponse = "";
        this.cents = 0;
        this.priceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckUsageBasedPriceResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckUsageBasedPriceResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckUsageBasedPriceResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckUsageBasedPriceResponse, a, b2);
      }
    };
    CheckUsageBasedPriceResponse.runtime = proto3;
    CheckUsageBasedPriceResponse.typeName = "aiserver.v1.CheckUsageBasedPriceResponse";
    CheckUsageBasedPriceResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "markdown_response",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "cents",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "price_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckQueuePositionRequest = class _CheckQueuePositionRequest extends Message {
      constructor(data) {
        super();
        this.origRequestId = "";
        this.usageUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckQueuePositionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckQueuePositionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckQueuePositionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionRequest, a, b2);
      }
    };
    CheckQueuePositionRequest.runtime = proto3;
    CheckQueuePositionRequest.typeName = "aiserver.v1.CheckQueuePositionRequest";
    CheckQueuePositionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "orig_request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 3,
        name: "usage_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckQueuePositionResponse = class _CheckQueuePositionResponse extends Message {
      constructor(data) {
        super();
        this.position = 0;
        this.hitHardLimit = false;
        this.couldEnableUsageBasedPricingToSkip = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckQueuePositionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckQueuePositionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckQueuePositionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionResponse, a, b2);
      }
    };
    CheckQueuePositionResponse.runtime = proto3;
    CheckQueuePositionResponse.typeName = "aiserver.v1.CheckQueuePositionResponse";
    CheckQueuePositionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "position",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "seconds_left_to_wait", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "new_queue_position", kind: "scalar", T: 5, opt: true },
      {
        no: 3,
        name: "hit_hard_limit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "could_enable_usage_based_pricing_to_skip",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "usage_event_details", kind: "message", T: UsageEventDetails },
      { no: 6, name: "custom_link", kind: "message", T: CheckQueuePositionResponse_CustomLink },
      { no: 8, name: "model_for_slow_pool_nudge_data", kind: "message", T: CheckQueuePositionResponse_ModelForSlowPoolNudgeData, opt: true }
    ]);
    CheckQueuePositionResponse_CustomLink = class _CheckQueuePositionResponse_CustomLink extends Message {
      constructor(data) {
        super();
        this.address = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckQueuePositionResponse_CustomLink().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckQueuePositionResponse_CustomLink().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckQueuePositionResponse_CustomLink().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionResponse_CustomLink, a, b2);
      }
    };
    CheckQueuePositionResponse_CustomLink.runtime = proto3;
    CheckQueuePositionResponse_CustomLink.typeName = "aiserver.v1.CheckQueuePositionResponse.CustomLink";
    CheckQueuePositionResponse_CustomLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "address",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckQueuePositionResponse_ModelForSlowPoolNudgeData = class _CheckQueuePositionResponse_ModelForSlowPoolNudgeData extends Message {
      constructor(data) {
        super();
        this.model = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckQueuePositionResponse_ModelForSlowPoolNudgeData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckQueuePositionResponse_ModelForSlowPoolNudgeData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckQueuePositionResponse_ModelForSlowPoolNudgeData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckQueuePositionResponse_ModelForSlowPoolNudgeData, a, b2);
      }
    };
    CheckQueuePositionResponse_ModelForSlowPoolNudgeData.runtime = proto3;
    CheckQueuePositionResponse_ModelForSlowPoolNudgeData.typeName = "aiserver.v1.CheckQueuePositionResponse.ModelForSlowPoolNudgeData";
    CheckQueuePositionResponse_ModelForSlowPoolNudgeData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IsolatedTreesitterRequest = class _IsolatedTreesitterRequest extends Message {
      constructor(data) {
        super();
        this.fileContent = "";
        this.languageId = "";
        this.commandId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsolatedTreesitterRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsolatedTreesitterRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsolatedTreesitterRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterRequest, a, b2);
      }
    };
    IsolatedTreesitterRequest.runtime = proto3;
    IsolatedTreesitterRequest.typeName = "aiserver.v1.IsolatedTreesitterRequest";
    IsolatedTreesitterRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "language_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "command_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IsolatedTreesitterResponse = class _IsolatedTreesitterResponse extends Message {
      constructor(data) {
        super();
        this.items = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsolatedTreesitterResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsolatedTreesitterResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsolatedTreesitterResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterResponse, a, b2);
      }
    };
    IsolatedTreesitterResponse.runtime = proto3;
    IsolatedTreesitterResponse.typeName = "aiserver.v1.IsolatedTreesitterResponse";
    IsolatedTreesitterResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "items", kind: "message", T: IsolatedTreesitterResponse_TreesitterSymbolNameItem, repeated: true }
    ]);
    IsolatedTreesitterResponse_TreeSitterPosition = class _IsolatedTreesitterResponse_TreeSitterPosition extends Message {
      constructor(data) {
        super();
        this.row = 0;
        this.column = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsolatedTreesitterResponse_TreeSitterPosition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsolatedTreesitterResponse_TreeSitterPosition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsolatedTreesitterResponse_TreeSitterPosition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterResponse_TreeSitterPosition, a, b2);
      }
    };
    IsolatedTreesitterResponse_TreeSitterPosition.runtime = proto3;
    IsolatedTreesitterResponse_TreeSitterPosition.typeName = "aiserver.v1.IsolatedTreesitterResponse.TreeSitterPosition";
    IsolatedTreesitterResponse_TreeSitterPosition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "row",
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
      }
    ]);
    IsolatedTreesitterResponse_TreesitterSymbolNameItem = class _IsolatedTreesitterResponse_TreesitterSymbolNameItem extends Message {
      constructor(data) {
        super();
        this.symbolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsolatedTreesitterResponse_TreesitterSymbolNameItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsolatedTreesitterResponse_TreesitterSymbolNameItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsolatedTreesitterResponse_TreesitterSymbolNameItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsolatedTreesitterResponse_TreesitterSymbolNameItem, a, b2);
      }
    };
    IsolatedTreesitterResponse_TreesitterSymbolNameItem.runtime = proto3;
    IsolatedTreesitterResponse_TreesitterSymbolNameItem.typeName = "aiserver.v1.IsolatedTreesitterResponse.TreesitterSymbolNameItem";
    IsolatedTreesitterResponse_TreesitterSymbolNameItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "symbol_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "start_position", kind: "message", T: IsolatedTreesitterResponse_TreeSitterPosition, opt: true },
      { no: 3, name: "end_position", kind: "message", T: IsolatedTreesitterResponse_TreeSitterPosition, opt: true }
    ]);
    GetSimplePromptRequest = class _GetSimplePromptRequest extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.answerPlaceholder = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSimplePromptRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSimplePromptRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSimplePromptRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSimplePromptRequest, a, b2);
      }
    };
    GetSimplePromptRequest.runtime = proto3;
    GetSimplePromptRequest.typeName = "aiserver.v1.GetSimplePromptRequest";
    GetSimplePromptRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "answer_placeholder",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetSimplePromptResponse = class _GetSimplePromptResponse extends Message {
      constructor(data) {
        super();
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSimplePromptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSimplePromptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSimplePromptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSimplePromptResponse, a, b2);
      }
    };
    GetSimplePromptResponse.runtime = proto3;
    GetSimplePromptResponse.typeName = "aiserver.v1.GetSimplePromptResponse";
    GetSimplePromptResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "result",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SuggestQuickActionsRequest = class _SuggestQuickActionsRequest extends Message {
      constructor(data) {
        super();
        this.candidates = [];
        this.lastUserMessage = "";
        this.lastAssistantMessage = "";
        this.recentlyUsedSkillIds = [];
        this.includeSkills = false;
        this.includeText = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SuggestQuickActionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SuggestQuickActionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SuggestQuickActionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestQuickActionsRequest, a, b2);
      }
    };
    SuggestQuickActionsRequest.runtime = proto3;
    SuggestQuickActionsRequest.typeName = "aiserver.v1.SuggestQuickActionsRequest";
    SuggestQuickActionsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "candidates", kind: "message", T: QuickActionCandidate, repeated: true },
      {
        no: 2,
        name: "last_user_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "last_assistant_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "max_suggestions", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "recently_used_skill_ids", kind: "scalar", T: 9, repeated: true },
      {
        no: 6,
        name: "include_skills",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "include_text",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    QuickActionCandidate = class _QuickActionCandidate extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _QuickActionCandidate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _QuickActionCandidate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _QuickActionCandidate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QuickActionCandidate, a, b2);
      }
    };
    QuickActionCandidate.runtime = proto3;
    QuickActionCandidate.typeName = "aiserver.v1.QuickActionCandidate";
    QuickActionCandidate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SuggestQuickActionsResponse = class _SuggestQuickActionsResponse extends Message {
      constructor(data) {
        super();
        this.suggestions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SuggestQuickActionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SuggestQuickActionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SuggestQuickActionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestQuickActionsResponse, a, b2);
      }
    };
    SuggestQuickActionsResponse.runtime = proto3;
    SuggestQuickActionsResponse.typeName = "aiserver.v1.SuggestQuickActionsResponse";
    SuggestQuickActionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "suggestions", kind: "message", T: SuggestedQuickAction, repeated: true }
    ]);
    SuggestedQuickAction = class _SuggestedQuickAction extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SuggestedQuickAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SuggestedQuickAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SuggestedQuickAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestedQuickAction, a, b2);
      }
    };
    SuggestedQuickAction.runtime = proto3;
    SuggestedQuickAction.typeName = "aiserver.v1.SuggestedQuickAction";
    SuggestedQuickAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPassthroughPromptRequest = class _GetPassthroughPromptRequest extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPassthroughPromptRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPassthroughPromptRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPassthroughPromptRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPassthroughPromptRequest, a, b2);
      }
    };
    GetPassthroughPromptRequest.runtime = proto3;
    GetPassthroughPromptRequest.typeName = "aiserver.v1.GetPassthroughPromptRequest";
    GetPassthroughPromptRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPassthroughPromptResponse = class _GetPassthroughPromptResponse extends Message {
      constructor(data) {
        super();
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPassthroughPromptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPassthroughPromptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPassthroughPromptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPassthroughPromptResponse, a, b2);
      }
    };
    GetPassthroughPromptResponse.runtime = proto3;
    GetPassthroughPromptResponse.typeName = "aiserver.v1.GetPassthroughPromptResponse";
    GetPassthroughPromptResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "result",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckLongFilesFitResponse = class _CheckLongFilesFitResponse extends Message {
      constructor(data) {
        super();
        this.didFit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckLongFilesFitResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckLongFilesFitResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckLongFilesFitResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckLongFilesFitResponse, a, b2);
      }
    };
    CheckLongFilesFitResponse.runtime = proto3;
    CheckLongFilesFitResponse.typeName = "aiserver.v1.CheckLongFilesFitResponse";
    CheckLongFilesFitResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "did_fit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetEvaluationPromptRequest = class _GetEvaluationPromptRequest extends Message {
      constructor(data) {
        super();
        this.promptType = GetEvaluationPromptRequest_EvaluationPromptType.UNSPECIFIED;
        this.query = "";
        this.bucketId = "";
        this.queryStrategy = "";
        this.tokenLimit = 0;
        this.rerankingStrategy = GetEvaluationPromptRequest_RerankingStrategy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEvaluationPromptRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEvaluationPromptRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEvaluationPromptRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEvaluationPromptRequest, a, b2);
      }
    };
    GetEvaluationPromptRequest.runtime = proto3;
    GetEvaluationPromptRequest.typeName = "aiserver.v1.GetEvaluationPromptRequest";
    GetEvaluationPromptRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "prompt_type", kind: "enum", T: proto3.getEnumType(GetEvaluationPromptRequest_EvaluationPromptType) },
      { no: 2, name: "current_file", kind: "message", T: CurrentFileInfo },
      {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "bucket_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "query_strategy",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "token_limit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 7, name: "reranking_strategy", kind: "enum", T: proto3.getEnumType(GetEvaluationPromptRequest_RerankingStrategy) }
    ]);
    (function(GetEvaluationPromptRequest_EvaluationPromptType2) {
      GetEvaluationPromptRequest_EvaluationPromptType2[GetEvaluationPromptRequest_EvaluationPromptType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GetEvaluationPromptRequest_EvaluationPromptType2[GetEvaluationPromptRequest_EvaluationPromptType2["GENERATE"] = 1] = "GENERATE";
      GetEvaluationPromptRequest_EvaluationPromptType2[GetEvaluationPromptRequest_EvaluationPromptType2["CHAT"] = 2] = "CHAT";
    })(GetEvaluationPromptRequest_EvaluationPromptType || (GetEvaluationPromptRequest_EvaluationPromptType = {}));
    proto3.util.setEnumType(GetEvaluationPromptRequest_EvaluationPromptType, "aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType", [
      { no: 0, name: "EVALUATION_PROMPT_TYPE_UNSPECIFIED" },
      { no: 1, name: "EVALUATION_PROMPT_TYPE_GENERATE" },
      { no: 2, name: "EVALUATION_PROMPT_TYPE_CHAT" }
    ]);
    (function(GetEvaluationPromptRequest_RerankingStrategy2) {
      GetEvaluationPromptRequest_RerankingStrategy2[GetEvaluationPromptRequest_RerankingStrategy2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GetEvaluationPromptRequest_RerankingStrategy2[GetEvaluationPromptRequest_RerankingStrategy2["DISTANCE_ONLY"] = 1] = "DISTANCE_ONLY";
      GetEvaluationPromptRequest_RerankingStrategy2[GetEvaluationPromptRequest_RerankingStrategy2["GPT4_RELEVANCE"] = 2] = "GPT4_RELEVANCE";
    })(GetEvaluationPromptRequest_RerankingStrategy || (GetEvaluationPromptRequest_RerankingStrategy = {}));
    proto3.util.setEnumType(GetEvaluationPromptRequest_RerankingStrategy, "aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy", [
      { no: 0, name: "RERANKING_STRATEGY_UNSPECIFIED" },
      { no: 1, name: "RERANKING_STRATEGY_DISTANCE_ONLY" },
      { no: 2, name: "RERANKING_STRATEGY_GPT4_RELEVANCE" }
    ]);
    GetEvaluationPromptResponse = class _GetEvaluationPromptResponse extends Message {
      constructor(data) {
        super();
        this.prompt = "";
        this.tokenCount = 0;
        this.estimatedTokenCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEvaluationPromptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEvaluationPromptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEvaluationPromptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEvaluationPromptResponse, a, b2);
      }
    };
    GetEvaluationPromptResponse.runtime = proto3;
    GetEvaluationPromptResponse.typeName = "aiserver.v1.GetEvaluationPromptResponse";
    GetEvaluationPromptResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "token_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "estimated_token_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetChatTitleRequest = class _GetChatTitleRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetChatTitleRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetChatTitleRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetChatTitleRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatTitleRequest, a, b2);
      }
    };
    GetChatTitleRequest.runtime = proto3;
    GetChatTitleRequest.typeName = "aiserver.v1.GetChatTitleRequest";
    GetChatTitleRequest.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true }
    ]);
    GetChatTitleResponse = class _GetChatTitleResponse extends Message {
      constructor(data) {
        super();
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetChatTitleResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetChatTitleResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetChatTitleResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatTitleResponse, a, b2);
      }
    };
    GetChatTitleResponse.runtime = proto3;
    GetChatTitleResponse.typeName = "aiserver.v1.GetChatTitleResponse";
    GetChatTitleResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetChatPromptResponse = class _GetChatPromptResponse extends Message {
      constructor(data) {
        super();
        this.prompt = "";
        this.tokenCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetChatPromptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetChatPromptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetChatPromptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetChatPromptResponse, a, b2);
      }
    };
    GetChatPromptResponse.runtime = proto3;
    GetChatPromptResponse.typeName = "aiserver.v1.GetChatPromptResponse";
    GetChatPromptResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "token_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ServerTimingInfo = class _ServerTimingInfo extends Message {
      constructor(data) {
        super();
        this.serverStartTime = 0;
        this.serverFirstTokenTime = 0;
        this.serverRequestSentTime = 0;
        this.serverEndTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ServerTimingInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ServerTimingInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ServerTimingInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerTimingInfo, a, b2);
      }
    };
    ServerTimingInfo.runtime = proto3;
    ServerTimingInfo.typeName = "aiserver.v1.ServerTimingInfo";
    ServerTimingInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server_start_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 2,
        name: "server_first_token_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 3,
        name: "server_request_sent_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 4,
        name: "server_end_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    StreamChatResponse = class _StreamChatResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatResponse, a, b2);
      }
    };
    StreamChatResponse.runtime = proto3;
    StreamChatResponse.typeName = "aiserver.v1.StreamChatResponse";
    StreamChatResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 22, name: "server_bubble_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "debugging_only_chat_prompt", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "debugging_only_token_count", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "document_citation", kind: "message", T: DocumentationCitation },
      { no: 5, name: "filled_prompt", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "is_big_file", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "intermediate_text", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "is_using_slow_request", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "chunk_identity", kind: "message", T: StreamChatResponse_ChunkIdentity, opt: true },
      { no: 9, name: "docs_reference", kind: "message", T: DocsReference, opt: true },
      { no: 11, name: "web_citation", kind: "message", T: WebCitation, opt: true },
      { no: 12, name: "status_updates", kind: "message", T: StatusUpdates, opt: true },
      { no: 13, name: "timing_info", kind: "message", T: ServerTimingInfo, opt: true },
      { no: 14, name: "symbol_link", kind: "message", T: SymbolLink, opt: true },
      { no: 15, name: "file_link", kind: "message", T: FileLink, opt: true },
      { no: 16, name: "conversation_summary", kind: "message", T: ConversationSummary2, opt: true },
      { no: 17, name: "service_status_update", kind: "message", T: ServiceStatusUpdate, opt: true },
      { no: 18, name: "used_code", kind: "message", T: StreamChatResponse_UsedCode, opt: true },
      { no: 26, name: "stop_using_dsv3_agentic_model", kind: "scalar", T: 8, opt: true },
      { no: 27, name: "usage_uuid", kind: "scalar", T: 9, opt: true }
    ]);
    StreamChatResponse_UsedCode = class _StreamChatResponse_UsedCode extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatResponse_UsedCode().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatResponse_UsedCode().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatResponse_UsedCode().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatResponse_UsedCode, a, b2);
      }
    };
    StreamChatResponse_UsedCode.runtime = proto3;
    StreamChatResponse_UsedCode.typeName = "aiserver.v1.StreamChatResponse.UsedCode";
    StreamChatResponse_UsedCode.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    StreamChatResponse_ChunkIdentity = class _StreamChatResponse_ChunkIdentity extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.startLine = 0;
        this.endLine = 0;
        this.text = "";
        this.chunkType = ChunkType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatResponse_ChunkIdentity().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatResponse_ChunkIdentity().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatResponse_ChunkIdentity().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatResponse_ChunkIdentity, a, b2);
      }
    };
    StreamChatResponse_ChunkIdentity.runtime = proto3;
    StreamChatResponse_ChunkIdentity.typeName = "aiserver.v1.StreamChatResponse.ChunkIdentity";
    StreamChatResponse_ChunkIdentity.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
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
      {
        no: 4,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "chunk_type", kind: "enum", T: proto3.getEnumType(ChunkType) }
    ]);
    WarmComposerCacheResponse = class _WarmComposerCacheResponse extends Message {
      constructor(data) {
        super();
        this.didWarmCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmComposerCacheResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmComposerCacheResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmComposerCacheResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmComposerCacheResponse, a, b2);
      }
    };
    WarmComposerCacheResponse.runtime = proto3;
    WarmComposerCacheResponse.typeName = "aiserver.v1.WarmComposerCacheResponse";
    WarmComposerCacheResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "did_warm_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    WarmChatCacheRequest = class _WarmChatCacheRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmChatCacheRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmChatCacheRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmChatCacheRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmChatCacheRequest, a, b2);
      }
    };
    WarmChatCacheRequest.runtime = proto3;
    WarmChatCacheRequest.typeName = "aiserver.v1.WarmChatCacheRequest";
    WarmChatCacheRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "request", kind: "message", T: GetChatRequest }
    ]);
    WarmChatCacheResponse = class _WarmChatCacheResponse extends Message {
      constructor(data) {
        super();
        this.didWarmCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmChatCacheResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmChatCacheResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmChatCacheResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmChatCacheResponse, a, b2);
      }
    };
    WarmChatCacheResponse.runtime = proto3;
    WarmChatCacheResponse.typeName = "aiserver.v1.WarmChatCacheResponse";
    WarmChatCacheResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "did_warm_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    SurroundingLines = class _SurroundingLines extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SurroundingLines().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SurroundingLines().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SurroundingLines().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SurroundingLines, a, b2);
      }
    };
    SurroundingLines.runtime = proto3;
    SurroundingLines.typeName = "aiserver.v1.SurroundingLines";
    SurroundingLines.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "lines", kind: "scalar", T: 9, repeated: true }
    ]);
    GetCompletionRequest = class _GetCompletionRequest extends Message {
      constructor(data) {
        super();
        this.suggestionsFromEditor = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCompletionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCompletionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCompletionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCompletionRequest, a, b2);
      }
    };
    GetCompletionRequest.runtime = proto3;
    GetCompletionRequest.typeName = "aiserver.v1.GetCompletionRequest";
    GetCompletionRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file_identifier", kind: "message", T: UniqueFileIdentifier },
      { no: 2, name: "cursor_position", kind: "message", T: CursorPosition },
      { no: 3, name: "surrounding_lines", kind: "message", T: SurroundingLines },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "suggestions_from_editor", kind: "scalar", T: 9, repeated: true }
    ]);
    GetCompletionResponse = class _GetCompletionResponse extends Message {
      constructor(data) {
        super();
        this.completion = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCompletionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCompletionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCompletionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCompletionResponse, a, b2);
      }
    };
    GetCompletionResponse.runtime = proto3;
    GetCompletionResponse.typeName = "aiserver.v1.GetCompletionResponse";
    GetCompletionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "completion",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 3, name: "debugging_only_completion_prompt", kind: "scalar", T: 9, opt: true }
    ]);
    UniqueFileIdentifier = class _UniqueFileIdentifier extends Message {
      constructor(data) {
        super();
        this.projectUuid = "";
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UniqueFileIdentifier().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UniqueFileIdentifier().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UniqueFileIdentifier().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UniqueFileIdentifier, a, b2);
      }
    };
    UniqueFileIdentifier.runtime = proto3;
    UniqueFileIdentifier.typeName = "aiserver.v1.UniqueFileIdentifier";
    UniqueFileIdentifier.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "project_uuid",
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
      { no: 3, name: "language_id", kind: "scalar", T: 9, opt: true }
    ]);
    GetUserInfoRequest = class _GetUserInfoRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetUserInfoRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetUserInfoRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetUserInfoRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInfoRequest, a, b2);
      }
    };
    GetUserInfoRequest.runtime = proto3;
    GetUserInfoRequest.typeName = "aiserver.v1.GetUserInfoRequest";
    GetUserInfoRequest.fields = proto3.util.newFieldList(() => []);
    UsageData = class _UsageData extends Message {
      constructor(data) {
        super();
        this.gpt4Requests = 0;
        this.gpt4MaxRequests = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UsageData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UsageData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UsageData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageData, a, b2);
      }
    };
    UsageData.runtime = proto3;
    UsageData.typeName = "aiserver.v1.UsageData";
    UsageData.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "gpt4_requests",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "gpt4_max_requests",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetUserInfoResponse = class _GetUserInfoResponse extends Message {
      constructor(data) {
        super();
        this.userId = "";
        this.jupyterToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetUserInfoResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetUserInfoResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetUserInfoResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetUserInfoResponse, a, b2);
      }
    };
    GetUserInfoResponse.runtime = proto3;
    GetUserInfoResponse.typeName = "aiserver.v1.GetUserInfoResponse";
    GetUserInfoResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "jupyter_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "usage", kind: "message", T: UsageData }
    ]);
    DoThisForMeCheckRequest = class _DoThisForMeCheckRequest extends Message {
      constructor(data) {
        super();
        this.generationUuid = "";
        this.completion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeCheckRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeCheckRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeCheckRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckRequest, a, b2);
      }
    };
    DoThisForMeCheckRequest.runtime = proto3;
    DoThisForMeCheckRequest.typeName = "aiserver.v1.DoThisForMeCheckRequest";
    DoThisForMeCheckRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "generation_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "completion",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DoThisForMeCheckResponse = class _DoThisForMeCheckResponse extends Message {
      constructor(data) {
        super();
        this.action = { case: void 0 };
        this.reasoning = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeCheckResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeCheckResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeCheckResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse, a, b2);
      }
    };
    DoThisForMeCheckResponse.runtime = proto3;
    DoThisForMeCheckResponse.typeName = "aiserver.v1.DoThisForMeCheckResponse";
    DoThisForMeCheckResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "skip_action", kind: "message", T: DoThisForMeCheckResponse_SkipAction, oneof: "action" },
      { no: 2, name: "edit_action", kind: "message", T: DoThisForMeCheckResponse_EditAction, oneof: "action" },
      { no: 3, name: "create_action", kind: "message", T: DoThisForMeCheckResponse_CreateAction, oneof: "action" },
      { no: 4, name: "run_action", kind: "message", T: DoThisForMeCheckResponse_RunAction, oneof: "action" },
      {
        no: 5,
        name: "reasoning",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DoThisForMeCheckResponse_SkipAction = class _DoThisForMeCheckResponse_SkipAction extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeCheckResponse_SkipAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeCheckResponse_SkipAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeCheckResponse_SkipAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_SkipAction, a, b2);
      }
    };
    DoThisForMeCheckResponse_SkipAction.runtime = proto3;
    DoThisForMeCheckResponse_SkipAction.typeName = "aiserver.v1.DoThisForMeCheckResponse.SkipAction";
    DoThisForMeCheckResponse_SkipAction.fields = proto3.util.newFieldList(() => []);
    DoThisForMeCheckResponse_EditAction = class _DoThisForMeCheckResponse_EditAction extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeCheckResponse_EditAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeCheckResponse_EditAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeCheckResponse_EditAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_EditAction, a, b2);
      }
    };
    DoThisForMeCheckResponse_EditAction.runtime = proto3;
    DoThisForMeCheckResponse_EditAction.typeName = "aiserver.v1.DoThisForMeCheckResponse.EditAction";
    DoThisForMeCheckResponse_EditAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DoThisForMeCheckResponse_CreateAction = class _DoThisForMeCheckResponse_CreateAction extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeCheckResponse_CreateAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeCheckResponse_CreateAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeCheckResponse_CreateAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_CreateAction, a, b2);
      }
    };
    DoThisForMeCheckResponse_CreateAction.runtime = proto3;
    DoThisForMeCheckResponse_CreateAction.typeName = "aiserver.v1.DoThisForMeCheckResponse.CreateAction";
    DoThisForMeCheckResponse_CreateAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DoThisForMeCheckResponse_RunAction = class _DoThisForMeCheckResponse_RunAction extends Message {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeCheckResponse_RunAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeCheckResponse_RunAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeCheckResponse_RunAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeCheckResponse_RunAction, a, b2);
      }
    };
    DoThisForMeCheckResponse_RunAction.runtime = proto3;
    DoThisForMeCheckResponse_RunAction.typeName = "aiserver.v1.DoThisForMeCheckResponse.RunAction";
    DoThisForMeCheckResponse_RunAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DoThisForMeRequest = class _DoThisForMeRequest extends Message {
      constructor(data) {
        super();
        this.generationUuid = "";
        this.completion = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeRequest, a, b2);
      }
    };
    DoThisForMeRequest.runtime = proto3;
    DoThisForMeRequest.typeName = "aiserver.v1.DoThisForMeRequest";
    DoThisForMeRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "generation_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "completion",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "action", kind: "message", T: DoThisForMeCheckResponse }
    ]);
    DoThisForMeResponse = class _DoThisForMeResponse extends Message {
      constructor(data) {
        super();
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeResponse, a, b2);
      }
    };
    DoThisForMeResponse.runtime = proto3;
    DoThisForMeResponse.typeName = "aiserver.v1.DoThisForMeResponse";
    DoThisForMeResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "update_status", kind: "message", T: DoThisForMeResponse_UpdateStatus, oneof: "event" }
    ]);
    DoThisForMeResponse_UpdateStatus = class _DoThisForMeResponse_UpdateStatus extends Message {
      constructor(data) {
        super();
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeResponse_UpdateStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeResponse_UpdateStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeResponse_UpdateStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeResponse_UpdateStatus, a, b2);
      }
    };
    DoThisForMeResponse_UpdateStatus.runtime = proto3;
    DoThisForMeResponse_UpdateStatus.typeName = "aiserver.v1.DoThisForMeResponse.UpdateStatus";
    DoThisForMeResponse_UpdateStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DoThisForMeResponseWrapped = class _DoThisForMeResponseWrapped extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DoThisForMeResponseWrapped().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DoThisForMeResponseWrapped().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DoThisForMeResponseWrapped().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoThisForMeResponseWrapped, a, b2);
      }
    };
    DoThisForMeResponseWrapped.runtime = proto3;
    DoThisForMeResponseWrapped.typeName = "aiserver.v1.DoThisForMeResponseWrapped";
    DoThisForMeResponseWrapped.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "real_response", kind: "message", T: DoThisForMeResponse, oneof: "response" },
      { no: 2, name: "background_task_uuid", kind: "scalar", T: 9, oneof: "response" }
    ]);
    StreamChatToolformerContinueRequest = class _StreamChatToolformerContinueRequest extends Message {
      constructor(data) {
        super();
        this.toolformerSessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatToolformerContinueRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatToolformerContinueRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatToolformerContinueRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerContinueRequest, a, b2);
      }
    };
    StreamChatToolformerContinueRequest.runtime = proto3;
    StreamChatToolformerContinueRequest.typeName = "aiserver.v1.StreamChatToolformerContinueRequest";
    StreamChatToolformerContinueRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "toolformer_session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "tool_result", kind: "message", T: ToolResult }
    ]);
    StreamChatToolformerResponse = class _StreamChatToolformerResponse extends Message {
      constructor(data) {
        super();
        this.responseType = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatToolformerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatToolformerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatToolformerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse, a, b2);
      }
    };
    StreamChatToolformerResponse.runtime = proto3;
    StreamChatToolformerResponse.typeName = "aiserver.v1.StreamChatToolformerResponse";
    StreamChatToolformerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "toolformer_session_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "output", kind: "message", T: StreamChatToolformerResponse_Output, oneof: "response_type" },
      { no: 3, name: "tool_action", kind: "message", T: StreamChatToolformerResponse_ToolAction, oneof: "response_type" },
      { no: 4, name: "thought", kind: "message", T: StreamChatToolformerResponse_Thought, oneof: "response_type" }
    ]);
    StreamChatToolformerResponse_Output = class _StreamChatToolformerResponse_Output extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatToolformerResponse_Output().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatToolformerResponse_Output().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatToolformerResponse_Output().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse_Output, a, b2);
      }
    };
    StreamChatToolformerResponse_Output.runtime = proto3;
    StreamChatToolformerResponse_Output.typeName = "aiserver.v1.StreamChatToolformerResponse.Output";
    StreamChatToolformerResponse_Output.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamChatToolformerResponse_Thought = class _StreamChatToolformerResponse_Thought extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatToolformerResponse_Thought().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatToolformerResponse_Thought().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatToolformerResponse_Thought().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse_Thought, a, b2);
      }
    };
    StreamChatToolformerResponse_Thought.runtime = proto3;
    StreamChatToolformerResponse_Thought.typeName = "aiserver.v1.StreamChatToolformerResponse.Thought";
    StreamChatToolformerResponse_Thought.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamChatToolformerResponse_ToolAction = class _StreamChatToolformerResponse_ToolAction extends Message {
      constructor(data) {
        super();
        this.userFacingText = "";
        this.rawModelOutput = "";
        this.moreToCome = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamChatToolformerResponse_ToolAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamChatToolformerResponse_ToolAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamChatToolformerResponse_ToolAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamChatToolformerResponse_ToolAction, a, b2);
      }
    };
    StreamChatToolformerResponse_ToolAction.runtime = proto3;
    StreamChatToolformerResponse_ToolAction.typeName = "aiserver.v1.StreamChatToolformerResponse.ToolAction";
    StreamChatToolformerResponse_ToolAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_facing_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "raw_model_output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "tool_call", kind: "message", T: ToolCall2 },
      {
        no: 4,
        name: "more_to_come",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TaskInstruction = class _TaskInstruction extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.attachedCodeChunks = [];
        this.repositories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskInstruction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskInstruction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskInstruction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInstruction, a, b2);
      }
    };
    TaskInstruction.runtime = proto3;
    TaskInstruction.typeName = "aiserver.v1.TaskInstruction";
    TaskInstruction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "attached_code_chunks", kind: "message", T: TaskInstruction_CodeChunk, repeated: true },
      { no: 3, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 4, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 5, name: "explicit_context", kind: "message", T: ExplicitContext }
    ]);
    TaskInstruction_CodeChunk = class _TaskInstruction_CodeChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskInstruction_CodeChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskInstruction_CodeChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskInstruction_CodeChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInstruction_CodeChunk, a, b2);
      }
    };
    TaskInstruction_CodeChunk.runtime = proto3;
    TaskInstruction_CodeChunk.typeName = "aiserver.v1.TaskInstruction.CodeChunk";
    TaskInstruction_CodeChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "lines", kind: "scalar", T: 9, repeated: true }
    ]);
    TaskUserMessage = class _TaskUserMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.attachedCodeChunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskUserMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskUserMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskUserMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskUserMessage, a, b2);
      }
    };
    TaskUserMessage.runtime = proto3;
    TaskUserMessage.typeName = "aiserver.v1.TaskUserMessage";
    TaskUserMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "attached_code_chunks", kind: "message", T: TaskUserMessage_CodeChunk, repeated: true }
    ]);
    TaskUserMessage_CodeChunk = class _TaskUserMessage_CodeChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskUserMessage_CodeChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskUserMessage_CodeChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskUserMessage_CodeChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskUserMessage_CodeChunk, a, b2);
      }
    };
    TaskUserMessage_CodeChunk.runtime = proto3;
    TaskUserMessage_CodeChunk.typeName = "aiserver.v1.TaskUserMessage.CodeChunk";
    TaskUserMessage_CodeChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "lines", kind: "scalar", T: 9, repeated: true }
    ]);
    PushAiThoughtRequest = class _PushAiThoughtRequest extends Message {
      constructor(data) {
        super();
        this.thought = "";
        this.automated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PushAiThoughtRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PushAiThoughtRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PushAiThoughtRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtRequest, a, b2);
      }
    };
    PushAiThoughtRequest.runtime = proto3;
    PushAiThoughtRequest.typeName = "aiserver.v1.PushAiThoughtRequest";
    PushAiThoughtRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "thought",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "cmd_k_debug_info", kind: "message", T: CmdKDebugInfo },
      {
        no: 3,
        name: "automated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "metadata", kind: "message", T: PushAiThoughtRequest_Metadata, opt: true }
    ]);
    PushAiThoughtRequest_Metadata = class _PushAiThoughtRequest_Metadata extends Message {
      constructor(data) {
        super();
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PushAiThoughtRequest_Metadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PushAiThoughtRequest_Metadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PushAiThoughtRequest_Metadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtRequest_Metadata, a, b2);
      }
    };
    PushAiThoughtRequest_Metadata.runtime = proto3;
    PushAiThoughtRequest_Metadata.typeName = "aiserver.v1.PushAiThoughtRequest.Metadata";
    PushAiThoughtRequest_Metadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "accepted_hallucinated_function_event", kind: "message", T: PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent, oneof: "event" }
    ]);
    PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent = class _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent extends Message {
      constructor(data) {
        super();
        this.implementationUuid = "";
        this.hallucinatedFunctionUuid = "";
        this.implementation = "";
        this.source = "";
        this.implementationReqid = "";
        this.planReqid = "";
        this.reflectionReqid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent, a, b2);
      }
    };
    PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent.runtime = proto3;
    PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent.typeName = "aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent";
    PushAiThoughtRequest_Metadata_AcceptedHallucinatedFunctionEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "implementation_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "hallucinated_function_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "implementation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "implementation_reqid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "plan_reqid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "reflection_reqid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PushAiThoughtResponse = class _PushAiThoughtResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PushAiThoughtResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PushAiThoughtResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PushAiThoughtResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PushAiThoughtResponse, a, b2);
      }
    };
    PushAiThoughtResponse.runtime = proto3;
    PushAiThoughtResponse.typeName = "aiserver.v1.PushAiThoughtResponse";
    PushAiThoughtResponse.fields = proto3.util.newFieldList(() => []);
    CheckDoableAsTaskRequest = class _CheckDoableAsTaskRequest extends Message {
      constructor(data) {
        super();
        this.modelOutput = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckDoableAsTaskRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckDoableAsTaskRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckDoableAsTaskRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckDoableAsTaskRequest, a, b2);
      }
    };
    CheckDoableAsTaskRequest.runtime = proto3;
    CheckDoableAsTaskRequest.typeName = "aiserver.v1.CheckDoableAsTaskRequest";
    CheckDoableAsTaskRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    CheckDoableAsTaskResponse = class _CheckDoableAsTaskResponse extends Message {
      constructor(data) {
        super();
        this.doableAsTask = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckDoableAsTaskResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckDoableAsTaskResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckDoableAsTaskResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckDoableAsTaskResponse, a, b2);
      }
    };
    CheckDoableAsTaskResponse.runtime = proto3;
    CheckDoableAsTaskResponse.typeName = "aiserver.v1.CheckDoableAsTaskResponse";
    CheckDoableAsTaskResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doable_as_task",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    InterfaceAgentInitRequest = class _InterfaceAgentInitRequest extends Message {
      constructor(data) {
        super();
        this.debuggingOnlyLiveMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InterfaceAgentInitRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InterfaceAgentInitRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InterfaceAgentInitRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentInitRequest, a, b2);
      }
    };
    InterfaceAgentInitRequest.runtime = proto3;
    InterfaceAgentInitRequest.typeName = "aiserver.v1.InterfaceAgentInitRequest";
    InterfaceAgentInitRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 2,
        name: "debugging_only_live_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "interface_agent_client_state", kind: "message", T: InterfaceAgentClientState }
    ]);
    InterfaceAgentInitResponse = class _InterfaceAgentInitResponse extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.humanReadableTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InterfaceAgentInitResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InterfaceAgentInitResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InterfaceAgentInitResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentInitResponse, a, b2);
      }
    };
    InterfaceAgentInitResponse.runtime = proto3;
    InterfaceAgentInitResponse.typeName = "aiserver.v1.InterfaceAgentInitResponse";
    InterfaceAgentInitResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "human_readable_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamInterfaceAgentStatusRequest = class _StreamInterfaceAgentStatusRequest extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamInterfaceAgentStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamInterfaceAgentStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamInterfaceAgentStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInterfaceAgentStatusRequest, a, b2);
      }
    };
    StreamInterfaceAgentStatusRequest.runtime = proto3;
    StreamInterfaceAgentStatusRequest.typeName = "aiserver.v1.StreamInterfaceAgentStatusRequest";
    StreamInterfaceAgentStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamInterfaceAgentStatusResponse = class _StreamInterfaceAgentStatusResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamInterfaceAgentStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamInterfaceAgentStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamInterfaceAgentStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamInterfaceAgentStatusResponse, a, b2);
      }
    };
    StreamInterfaceAgentStatusResponse.runtime = proto3;
    StreamInterfaceAgentStatusResponse.typeName = "aiserver.v1.StreamInterfaceAgentStatusResponse";
    StreamInterfaceAgentStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "message", T: InterfaceAgentStatus }
    ]);
    TaskGetInterfaceAgentStatusRequest = class _TaskGetInterfaceAgentStatusRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskGetInterfaceAgentStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskGetInterfaceAgentStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskGetInterfaceAgentStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskGetInterfaceAgentStatusRequest, a, b2);
      }
    };
    TaskGetInterfaceAgentStatusRequest.runtime = proto3;
    TaskGetInterfaceAgentStatusRequest.typeName = "aiserver.v1.TaskGetInterfaceAgentStatusRequest";
    TaskGetInterfaceAgentStatusRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "interface_agent_client_state", kind: "message", T: InterfaceAgentClientState }
    ]);
    TaskGetInterfaceAgentStatusResponse = class _TaskGetInterfaceAgentStatusResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskGetInterfaceAgentStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskGetInterfaceAgentStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskGetInterfaceAgentStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskGetInterfaceAgentStatusResponse, a, b2);
      }
    };
    TaskGetInterfaceAgentStatusResponse.runtime = proto3;
    TaskGetInterfaceAgentStatusResponse.typeName = "aiserver.v1.TaskGetInterfaceAgentStatusResponse";
    TaskGetInterfaceAgentStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "message", T: InterfaceAgentStatus }
    ]);
    TaskGetInterfaceAgentStatusResponseWrapped = class _TaskGetInterfaceAgentStatusResponseWrapped extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskGetInterfaceAgentStatusResponseWrapped().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskGetInterfaceAgentStatusResponseWrapped().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskGetInterfaceAgentStatusResponseWrapped().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskGetInterfaceAgentStatusResponseWrapped, a, b2);
      }
    };
    TaskGetInterfaceAgentStatusResponseWrapped.runtime = proto3;
    TaskGetInterfaceAgentStatusResponseWrapped.typeName = "aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped";
    TaskGetInterfaceAgentStatusResponseWrapped.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "real_response", kind: "message", T: TaskGetInterfaceAgentStatusResponse, oneof: "response" },
      { no: 2, name: "background_task_uuid", kind: "scalar", T: 9, oneof: "response" }
    ]);
    TaskInitRequest = class _TaskInitRequest extends Message {
      constructor(data) {
        super();
        this.debuggingOnlyLiveMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskInitRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskInitRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskInitRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInitRequest, a, b2);
      }
    };
    TaskInitRequest.runtime = proto3;
    TaskInitRequest.typeName = "aiserver.v1.TaskInitRequest";
    TaskInitRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "instruction", kind: "message", T: TaskInstruction },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 3,
        name: "debugging_only_live_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "engine_id", kind: "scalar", T: 9, opt: true }
    ]);
    TaskInitResponse = class _TaskInitResponse extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.humanReadableTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskInitResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskInitResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskInitResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInitResponse, a, b2);
      }
    };
    TaskInitResponse.runtime = proto3;
    TaskInitResponse.typeName = "aiserver.v1.TaskInitResponse";
    TaskInitResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "human_readable_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskStreamLogRequest = class _TaskStreamLogRequest extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.startSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamLogRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamLogRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamLogRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamLogRequest, a, b2);
      }
    };
    TaskStreamLogRequest.runtime = proto3;
    TaskStreamLogRequest.typeName = "aiserver.v1.TaskStreamLogRequest";
    TaskStreamLogRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_sequence_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskLogOutput = class _TaskLogOutput extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskLogOutput().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskLogOutput().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskLogOutput().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogOutput, a, b2);
      }
    };
    TaskLogOutput.runtime = proto3;
    TaskLogOutput.typeName = "aiserver.v1.TaskLogOutput";
    TaskLogOutput.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskLogToolAction = class _TaskLogToolAction extends Message {
      constructor(data) {
        super();
        this.userFacingText = "";
        this.rawModelOutput = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskLogToolAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskLogToolAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskLogToolAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogToolAction, a, b2);
      }
    };
    TaskLogToolAction.runtime = proto3;
    TaskLogToolAction.typeName = "aiserver.v1.TaskLogToolAction";
    TaskLogToolAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_facing_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "raw_model_output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "tool_call", kind: "message", T: ToolCall2 }
    ]);
    TaskLogThought = class _TaskLogThought extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskLogThought().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskLogThought().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskLogThought().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogThought, a, b2);
      }
    };
    TaskLogThought.runtime = proto3;
    TaskLogThought.typeName = "aiserver.v1.TaskLogThought";
    TaskLogThought.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskLogToolResult = class _TaskLogToolResult extends Message {
      constructor(data) {
        super();
        this.actionSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskLogToolResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskLogToolResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskLogToolResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogToolResult, a, b2);
      }
    };
    TaskLogToolResult.runtime = proto3;
    TaskLogToolResult.typeName = "aiserver.v1.TaskLogToolResult";
    TaskLogToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool_result", kind: "message", T: ToolResult },
      {
        no: 2,
        name: "action_sequence_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskLogItem = class _TaskLogItem extends Message {
      constructor(data) {
        super();
        this.sequenceNumber = 0;
        this.isNotDone = false;
        this.logItem = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskLogItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskLogItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskLogItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskLogItem, a, b2);
      }
    };
    TaskLogItem.runtime = proto3;
    TaskLogItem.typeName = "aiserver.v1.TaskLogItem";
    TaskLogItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sequence_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "is_not_done",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "output", kind: "message", T: TaskLogOutput, oneof: "log_item" },
      { no: 4, name: "tool_action", kind: "message", T: TaskLogToolAction, oneof: "log_item" },
      { no: 5, name: "thought", kind: "message", T: TaskLogThought, oneof: "log_item" },
      { no: 6, name: "user_message", kind: "message", T: TaskUserMessage, oneof: "log_item" },
      { no: 7, name: "instruction", kind: "message", T: TaskInstruction, oneof: "log_item" },
      { no: 8, name: "tool_result", kind: "message", T: TaskLogToolResult, oneof: "log_item" }
    ]);
    TaskInfoRequest = class _TaskInfoRequest extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskInfoRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskInfoRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskInfoRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInfoRequest, a, b2);
      }
    };
    TaskInfoRequest.runtime = proto3;
    TaskInfoRequest.typeName = "aiserver.v1.TaskInfoRequest";
    TaskInfoRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskPauseRequest = class _TaskPauseRequest extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskPauseRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskPauseRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskPauseRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskPauseRequest, a, b2);
      }
    };
    TaskPauseRequest.runtime = proto3;
    TaskPauseRequest.typeName = "aiserver.v1.TaskPauseRequest";
    TaskPauseRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TaskPauseResponse = class _TaskPauseResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskPauseResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskPauseResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskPauseResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskPauseResponse, a, b2);
      }
    };
    TaskPauseResponse.runtime = proto3;
    TaskPauseResponse.typeName = "aiserver.v1.TaskPauseResponse";
    TaskPauseResponse.fields = proto3.util.newFieldList(() => []);
    TaskInfoResponse = class _TaskInfoResponse extends Message {
      constructor(data) {
        super();
        this.humanReadableTitle = "";
        this.taskStatus = TaskStatus.UNSPECIFIED;
        this.lastLogSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskInfoResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskInfoResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskInfoResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskInfoResponse, a, b2);
      }
    };
    TaskInfoResponse.runtime = proto3;
    TaskInfoResponse.typeName = "aiserver.v1.TaskInfoResponse";
    TaskInfoResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "human_readable_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "task_status", kind: "enum", T: proto3.getEnumType(TaskStatus) },
      {
        no: 3,
        name: "last_log_sequence_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TaskStreamLogResponse = class _TaskStreamLogResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamLogResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamLogResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamLogResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamLogResponse, a, b2);
      }
    };
    TaskStreamLogResponse.runtime = proto3;
    TaskStreamLogResponse.typeName = "aiserver.v1.TaskStreamLogResponse";
    TaskStreamLogResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "streamed_log_item", kind: "message", T: TaskLogItem, oneof: "response" },
      { no: 2, name: "info_update", kind: "message", T: TaskStreamLogResponse_InfoUpdate, oneof: "response" },
      { no: 3, name: "initial_task_info", kind: "message", T: TaskInfoResponse, oneof: "response" }
    ]);
    TaskStreamLogResponse_InfoUpdate = class _TaskStreamLogResponse_InfoUpdate extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskStreamLogResponse_InfoUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskStreamLogResponse_InfoUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskStreamLogResponse_InfoUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStreamLogResponse_InfoUpdate, a, b2);
      }
    };
    TaskStreamLogResponse_InfoUpdate.runtime = proto3;
    TaskStreamLogResponse_InfoUpdate.typeName = "aiserver.v1.TaskStreamLogResponse.InfoUpdate";
    TaskStreamLogResponse_InfoUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "human_readable_title", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "task_status", kind: "enum", T: proto3.getEnumType(TaskStatus), opt: true }
    ]);
    TaskProvideResultRequest = class _TaskProvideResultRequest extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.actionSequenceNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskProvideResultRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskProvideResultRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskProvideResultRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskProvideResultRequest, a, b2);
      }
    };
    TaskProvideResultRequest.runtime = proto3;
    TaskProvideResultRequest.typeName = "aiserver.v1.TaskProvideResultRequest";
    TaskProvideResultRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "action_sequence_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "tool_result", kind: "message", T: ToolResult }
    ]);
    TaskProvideResultResponse = class _TaskProvideResultResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskProvideResultResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskProvideResultResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskProvideResultResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskProvideResultResponse, a, b2);
      }
    };
    TaskProvideResultResponse.runtime = proto3;
    TaskProvideResultResponse.typeName = "aiserver.v1.TaskProvideResultResponse";
    TaskProvideResultResponse.fields = proto3.util.newFieldList(() => []);
    TaskSendMessageRequest = class _TaskSendMessageRequest extends Message {
      constructor(data) {
        super();
        this.taskUuid = "";
        this.wantsAttentionRightNow = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskSendMessageRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskSendMessageRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskSendMessageRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSendMessageRequest, a, b2);
      }
    };
    TaskSendMessageRequest.runtime = proto3;
    TaskSendMessageRequest.typeName = "aiserver.v1.TaskSendMessageRequest";
    TaskSendMessageRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "user_message", kind: "message", T: TaskUserMessage },
      {
        no: 3,
        name: "wants_attention_right_now",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TaskSendMessageResponse = class _TaskSendMessageResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TaskSendMessageResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TaskSendMessageResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TaskSendMessageResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSendMessageResponse, a, b2);
      }
    };
    TaskSendMessageResponse.runtime = proto3;
    TaskSendMessageResponse.typeName = "aiserver.v1.TaskSendMessageResponse";
    TaskSendMessageResponse.fields = proto3.util.newFieldList(() => []);
    ReportFeedbackRequest = class _ReportFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.feedback = "";
        this.feedbackType = ReportFeedbackRequest_FeedbackType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportFeedbackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportFeedbackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportFeedbackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportFeedbackRequest, a, b2);
      }
    };
    ReportFeedbackRequest.runtime = proto3;
    ReportFeedbackRequest.typeName = "aiserver.v1.ReportFeedbackRequest";
    ReportFeedbackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "feedback",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "feedback_type", kind: "enum", T: proto3.getEnumType(ReportFeedbackRequest_FeedbackType) }
    ]);
    (function(ReportFeedbackRequest_FeedbackType2) {
      ReportFeedbackRequest_FeedbackType2[ReportFeedbackRequest_FeedbackType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportFeedbackRequest_FeedbackType2[ReportFeedbackRequest_FeedbackType2["LOW_PRIORITY"] = 1] = "LOW_PRIORITY";
      ReportFeedbackRequest_FeedbackType2[ReportFeedbackRequest_FeedbackType2["HIGH_PRIORITY"] = 2] = "HIGH_PRIORITY";
    })(ReportFeedbackRequest_FeedbackType || (ReportFeedbackRequest_FeedbackType = {}));
    proto3.util.setEnumType(ReportFeedbackRequest_FeedbackType, "aiserver.v1.ReportFeedbackRequest.FeedbackType", [
      { no: 0, name: "FEEDBACK_TYPE_UNSPECIFIED" },
      { no: 1, name: "FEEDBACK_TYPE_LOW_PRIORITY" },
      { no: 2, name: "FEEDBACK_TYPE_HIGH_PRIORITY" }
    ]);
    ReportFeedbackResponse = class _ReportFeedbackResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportFeedbackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportFeedbackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportFeedbackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportFeedbackResponse, a, b2);
      }
    };
    ReportFeedbackResponse.runtime = proto3;
    ReportFeedbackResponse.typeName = "aiserver.v1.ReportFeedbackResponse";
    ReportFeedbackResponse.fields = proto3.util.newFieldList(() => []);
    LogFile = class _LogFile extends Message {
      constructor(data) {
        super();
        this.relativePathToCursorFolder = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogFile, a, b2);
      }
    };
    LogFile.runtime = proto3;
    LogFile.typeName = "aiserver.v1.LogFile";
    LogFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path_to_cursor_folder",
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
      }
    ]);
    BugReportScreenshot = class _BugReportScreenshot extends Message {
      constructor(data) {
        super();
        this.data = new Uint8Array(0);
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugReportScreenshot().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugReportScreenshot().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugReportScreenshot().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugReportScreenshot, a, b2);
      }
    };
    BugReportScreenshot.runtime = proto3;
    BugReportScreenshot.typeName = "aiserver.v1.BugReportScreenshot";
    BugReportScreenshot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BugContext = class _BugContext extends Message {
      constructor(data) {
        super();
        this.screenshots = [];
        this.conversation = [];
        this.logs = [];
        this.consoleLogs = "";
        this.cursorVersion = "";
        this.os = "";
        this.protoUrl = "";
        this.failingRequstId = "";
        this.connectionErrorRaw = "";
        this.binaryScreenshots = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BugContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BugContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BugContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugContext, a, b2);
      }
    };
    BugContext.runtime = proto3;
    BugContext.typeName = "aiserver.v1.BugContext";
    BugContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "screenshots", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 3, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 4, name: "logs", kind: "message", T: LogFile, repeated: true },
      {
        no: 5,
        name: "console_logs",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "cursor_version",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "os",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "proto_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "failing_requst_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "connection_error_raw",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 12, name: "debug_info", kind: "message", T: CmdKDebugInfo },
      { no: 13, name: "connect_error_code", kind: "scalar", T: 5, opt: true },
      { no: 14, name: "error_detail_code", kind: "enum", T: proto3.getEnumType(ErrorDetails_Error), opt: true },
      { no: 15, name: "error_detail_title", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "error_detail_detail", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "binary_screenshots", kind: "message", T: BugReportScreenshot, repeated: true }
    ]);
    ReportBugRequest = class _ReportBugRequest extends Message {
      constructor(data) {
        super();
        this.bug = "";
        this.bugType = ReportBugRequest_BugType.UNSPECIFIED;
        this.contactEmail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportBugRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportBugRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportBugRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugRequest, a, b2);
      }
    };
    ReportBugRequest.runtime = proto3;
    ReportBugRequest.typeName = "aiserver.v1.ReportBugRequest";
    ReportBugRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "bug_type", kind: "enum", T: proto3.getEnumType(ReportBugRequest_BugType) },
      { no: 3, name: "context", kind: "message", T: BugContext },
      {
        no: 4,
        name: "contact_email",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    (function(ReportBugRequest_BugType2) {
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["LOW"] = 1] = "LOW";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["MEDIUM"] = 2] = "MEDIUM";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["URGENT"] = 3] = "URGENT";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["CRASH"] = 4] = "CRASH";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["CONNECTION_ERROR"] = 5] = "CONNECTION_ERROR";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["IDEA"] = 6] = "IDEA";
      ReportBugRequest_BugType2[ReportBugRequest_BugType2["MISC_AUTOMATIC_ERROR"] = 7] = "MISC_AUTOMATIC_ERROR";
    })(ReportBugRequest_BugType || (ReportBugRequest_BugType = {}));
    proto3.util.setEnumType(ReportBugRequest_BugType, "aiserver.v1.ReportBugRequest.BugType", [
      { no: 0, name: "BUG_TYPE_UNSPECIFIED" },
      { no: 1, name: "BUG_TYPE_LOW" },
      { no: 2, name: "BUG_TYPE_MEDIUM" },
      { no: 3, name: "BUG_TYPE_URGENT" },
      { no: 4, name: "BUG_TYPE_CRASH" },
      { no: 5, name: "BUG_TYPE_CONNECTION_ERROR" },
      { no: 6, name: "BUG_TYPE_IDEA" },
      { no: 7, name: "BUG_TYPE_MISC_AUTOMATIC_ERROR" }
    ]);
    ReportBugResponse = class _ReportBugResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportBugResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportBugResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportBugResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugResponse, a, b2);
      }
    };
    ReportBugResponse.runtime = proto3;
    ReportBugResponse.typeName = "aiserver.v1.ReportBugResponse";
    ReportBugResponse.fields = proto3.util.newFieldList(() => []);
    FixMarkersRequest = class _FixMarkersRequest extends Message {
      constructor(data) {
        super();
        this.markers = [];
        this.iterationNumber = 0;
        this.sequenceId = "";
        this.userInstruction = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest, a, b2);
      }
    };
    FixMarkersRequest.runtime = proto3;
    FixMarkersRequest.typeName = "aiserver.v1.FixMarkersRequest";
    FixMarkersRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "markers", kind: "message", T: FixMarkersRequest_Marker, repeated: true },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 3,
        name: "iteration_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "sequence_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "user_instruction",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FixMarkersRequest_Marker = class _FixMarkersRequest_Marker extends Message {
      constructor(data) {
        super();
        this.lines = [];
        this.startLine = 0;
        this.endLineInclusive = 0;
        this.message = "";
        this.relativeWorkspacePath = "";
        this.relatedInformation = [];
        this.contextRanges = [];
        this.ancestorTypeDefinitions = [];
        this.insertedSymbolTypes = [];
        this.quickFixes = [];
        this.startColumn = 0;
        this.endColumnInclusive = 0;
        this.classInformation = [];
        this.functionSignatures = [];
        this.snapshot = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker, a, b2);
      }
    };
    FixMarkersRequest_Marker.runtime = proto3;
    FixMarkersRequest_Marker.typeName = "aiserver.v1.FixMarkersRequest.Marker";
    FixMarkersRequest_Marker.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "end_line_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "related_information", kind: "message", T: FixMarkersRequest_Marker_RelatedInformation, repeated: true },
      { no: 7, name: "context_ranges", kind: "message", T: FixMarkersRequest_Marker_ContextRange, repeated: true },
      { no: 8, name: "ancestor_type_definitions", kind: "message", T: FixMarkersRequest_Marker_AncestorTypeDefinition, repeated: true },
      { no: 9, name: "inserted_symbol_types", kind: "message", T: FixMarkersRequest_Marker_InsertedSymbolType, repeated: true },
      { no: 10, name: "quick_fixes", kind: "message", T: FixMarkersRequest_Marker_QuickFix, repeated: true },
      {
        no: 11,
        name: "start_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 12,
        name: "end_column_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 13, name: "class_information", kind: "message", T: FixMarkersRequest_Marker_ClassInformation, repeated: true },
      { no: 14, name: "function_signatures", kind: "message", T: FixMarkersRequest_Marker_FunctionSignature, repeated: true },
      {
        no: 15,
        name: "snapshot",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FixMarkersRequest_Marker_RelatedInformation = class _FixMarkersRequest_Marker_RelatedInformation extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.relativeWorkspacePath = "";
        this.relevantLines = [];
        this.startLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_RelatedInformation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_RelatedInformation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_RelatedInformation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_RelatedInformation, a, b2);
      }
    };
    FixMarkersRequest_Marker_RelatedInformation.runtime = proto3;
    FixMarkersRequest_Marker_RelatedInformation.typeName = "aiserver.v1.FixMarkersRequest.Marker.RelatedInformation";
    FixMarkersRequest_Marker_RelatedInformation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "relevant_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 4,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FixMarkersRequest_Marker_ContextRange = class _FixMarkersRequest_Marker_ContextRange extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_ContextRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_ContextRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_ContextRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_ContextRange, a, b2);
      }
    };
    FixMarkersRequest_Marker_ContextRange.runtime = proto3;
    FixMarkersRequest_Marker_ContextRange.typeName = "aiserver.v1.FixMarkersRequest.Marker.ContextRange";
    FixMarkersRequest_Marker_ContextRange.fields = proto3.util.newFieldList(() => [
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
    FixMarkersRequest_Marker_AncestorTypeDefinition = class _FixMarkersRequest_Marker_AncestorTypeDefinition extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_AncestorTypeDefinition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_AncestorTypeDefinition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_AncestorTypeDefinition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_AncestorTypeDefinition, a, b2);
      }
    };
    FixMarkersRequest_Marker_AncestorTypeDefinition.runtime = proto3;
    FixMarkersRequest_Marker_AncestorTypeDefinition.typeName = "aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition";
    FixMarkersRequest_Marker_AncestorTypeDefinition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "lines", kind: "scalar", T: 9, repeated: true }
    ]);
    FixMarkersRequest_Marker_InsertedSymbolType = class _FixMarkersRequest_Marker_InsertedSymbolType extends Message {
      constructor(data) {
        super();
        this.symbolName = "";
        this.symbolType = "";
        this.relativeWorkspacePath = "";
        this.symbolLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_InsertedSymbolType().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_InsertedSymbolType().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_InsertedSymbolType().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_InsertedSymbolType, a, b2);
      }
    };
    FixMarkersRequest_Marker_InsertedSymbolType.runtime = proto3;
    FixMarkersRequest_Marker_InsertedSymbolType.typeName = "aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType";
    FixMarkersRequest_Marker_InsertedSymbolType.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "symbol_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "symbol_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "symbol_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FixMarkersRequest_Marker_QuickFix = class _FixMarkersRequest_Marker_QuickFix extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_QuickFix().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_QuickFix().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_QuickFix().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_QuickFix, a, b2);
      }
    };
    FixMarkersRequest_Marker_QuickFix.runtime = proto3;
    FixMarkersRequest_Marker_QuickFix.typeName = "aiserver.v1.FixMarkersRequest.Marker.QuickFix";
    FixMarkersRequest_Marker_QuickFix.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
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
        name: "is_preferred",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "edits", kind: "message", T: FixMarkersRequest_Marker_QuickFix_Edit, repeated: true }
    ]);
    FixMarkersRequest_Marker_QuickFix_Edit = class _FixMarkersRequest_Marker_QuickFix_Edit extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.endLineInclusive = 0;
        this.deletedLines = [];
        this.addLines = [];
        this.snapshot = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_QuickFix_Edit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_QuickFix_Edit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_QuickFix_Edit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_QuickFix_Edit, a, b2);
      }
    };
    FixMarkersRequest_Marker_QuickFix_Edit.runtime = proto3;
    FixMarkersRequest_Marker_QuickFix_Edit.typeName = "aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit";
    FixMarkersRequest_Marker_QuickFix_Edit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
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
        name: "end_line_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "deleted_lines", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "add_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 6,
        name: "snapshot",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FixMarkersRequest_Marker_ClassInformation = class _FixMarkersRequest_Marker_ClassInformation extends Message {
      constructor(data) {
        super();
        this.className = "";
        this.startLine = 0;
        this.topLevelLines = [];
        this.lines = [];
        this.constructors = [];
        this.detail = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_ClassInformation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_ClassInformation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_ClassInformation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_ClassInformation, a, b2);
      }
    };
    FixMarkersRequest_Marker_ClassInformation.runtime = proto3;
    FixMarkersRequest_Marker_ClassInformation.typeName = "aiserver.v1.FixMarkersRequest.Marker.ClassInformation";
    FixMarkersRequest_Marker_ClassInformation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "class_name",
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
      { no: 3, name: "top_level_lines", kind: "scalar", T: 5, repeated: true },
      { no: 4, name: "lines", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "constructors", kind: "message", T: FixMarkersRequest_Marker_ClassInformation_Constructor, repeated: true },
      {
        no: 6,
        name: "detail",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FixMarkersRequest_Marker_ClassInformation_Constructor = class _FixMarkersRequest_Marker_ClassInformation_Constructor extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_ClassInformation_Constructor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_ClassInformation_Constructor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_ClassInformation_Constructor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_ClassInformation_Constructor, a, b2);
      }
    };
    FixMarkersRequest_Marker_ClassInformation_Constructor.runtime = proto3;
    FixMarkersRequest_Marker_ClassInformation_Constructor.typeName = "aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor";
    FixMarkersRequest_Marker_ClassInformation_Constructor.fields = proto3.util.newFieldList(() => [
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
    FixMarkersRequest_Marker_FunctionSignature = class _FixMarkersRequest_Marker_FunctionSignature extends Message {
      constructor(data) {
        super();
        this.label = "";
        this.documentation = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_FunctionSignature().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_FunctionSignature().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_FunctionSignature().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_FunctionSignature, a, b2);
      }
    };
    FixMarkersRequest_Marker_FunctionSignature.runtime = proto3;
    FixMarkersRequest_Marker_FunctionSignature.typeName = "aiserver.v1.FixMarkersRequest.Marker.FunctionSignature";
    FixMarkersRequest_Marker_FunctionSignature.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "documentation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "parameters", kind: "message", T: FixMarkersRequest_Marker_FunctionSignature_FunctionParameter, repeated: true }
    ]);
    FixMarkersRequest_Marker_FunctionSignature_FunctionParameter = class _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter extends Message {
      constructor(data) {
        super();
        this.label = "";
        this.documentation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersRequest_Marker_FunctionSignature_FunctionParameter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersRequest_Marker_FunctionSignature_FunctionParameter, a, b2);
      }
    };
    FixMarkersRequest_Marker_FunctionSignature_FunctionParameter.runtime = proto3;
    FixMarkersRequest_Marker_FunctionSignature_FunctionParameter.typeName = "aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter";
    FixMarkersRequest_Marker_FunctionSignature_FunctionParameter.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "documentation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FixMarkersResponse = class _FixMarkersResponse extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.changes = [];
        this.success = false;
        this.iterationNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersResponse, a, b2);
      }
    };
    FixMarkersResponse.runtime = proto3;
    FixMarkersResponse.typeName = "aiserver.v1.FixMarkersResponse";
    FixMarkersResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "changes", kind: "message", T: FixMarkersResponse_Change, repeated: true },
      {
        no: 3,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "iteration_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FixMarkersResponse_Change = class _FixMarkersResponse_Change extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLineExclusive = 0;
        this.deletedLines = [];
        this.addLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FixMarkersResponse_Change().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FixMarkersResponse_Change().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FixMarkersResponse_Change().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixMarkersResponse_Change, a, b2);
      }
    };
    FixMarkersResponse_Change.runtime = proto3;
    FixMarkersResponse_Change.typeName = "aiserver.v1.FixMarkersResponse.Change";
    FixMarkersResponse_Change.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line_exclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "deleted_lines", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "add_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    StreamLintRequest = class _StreamLintRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.repositories = [];
        this.query = "";
        this.codeBlocks = [];
        this.documentationIdentifiers = [];
        this.badNotifications = [];
        this.lintRules = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamLintRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamLintRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamLintRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamLintRequest, a, b2);
      }
    };
    StreamLintRequest.runtime = proto3;
    StreamLintRequest.typeName = "aiserver.v1.StreamLintRequest";
    StreamLintRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "repositories", kind: "message", T: RepositoryInfo, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "workspace_root_path", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 9, name: "model_details", kind: "message", T: ModelDetails },
      { no: 10, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 11, name: "bad_notifications", kind: "scalar", T: 9, repeated: true },
      {
        no: 12,
        name: "lint_rules",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportGroundTruthCandidateRequest = class _ReportGroundTruthCandidateRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.timeSinceCompletedActionMs = 0;
        this.featureType = FeatureType.UNSPECIFIED;
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.linesAboveAndBelow = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportGroundTruthCandidateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportGroundTruthCandidateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportGroundTruthCandidateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGroundTruthCandidateRequest, a, b2);
      }
    };
    ReportGroundTruthCandidateRequest.runtime = proto3;
    ReportGroundTruthCandidateRequest.typeName = "aiserver.v1.ReportGroundTruthCandidateRequest";
    ReportGroundTruthCandidateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "time_since_completed_action_ms",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "feature_type", kind: "enum", T: proto3.getEnumType(FeatureType) },
      {
        no: 4,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "selection_in_question", kind: "message", T: LineRange },
      {
        no: 7,
        name: "lines_above_and_below",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ReportGroundTruthCandidateResponse = class _ReportGroundTruthCandidateResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportGroundTruthCandidateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportGroundTruthCandidateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportGroundTruthCandidateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportGroundTruthCandidateResponse, a, b2);
      }
    };
    ReportGroundTruthCandidateResponse.runtime = proto3;
    ReportGroundTruthCandidateResponse.typeName = "aiserver.v1.ReportGroundTruthCandidateResponse";
    ReportGroundTruthCandidateResponse.fields = proto3.util.newFieldList(() => []);
    ReportCmdKFateRequest = class _ReportCmdKFateRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.fate = ReportCmdKFateRequest_Fate.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportCmdKFateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportCmdKFateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportCmdKFateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCmdKFateRequest, a, b2);
      }
    };
    ReportCmdKFateRequest.runtime = proto3;
    ReportCmdKFateRequest.typeName = "aiserver.v1.ReportCmdKFateRequest";
    ReportCmdKFateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "fate", kind: "enum", T: proto3.getEnumType(ReportCmdKFateRequest_Fate) }
    ]);
    (function(ReportCmdKFateRequest_Fate2) {
      ReportCmdKFateRequest_Fate2[ReportCmdKFateRequest_Fate2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReportCmdKFateRequest_Fate2[ReportCmdKFateRequest_Fate2["CANCELLED"] = 1] = "CANCELLED";
      ReportCmdKFateRequest_Fate2[ReportCmdKFateRequest_Fate2["ACCEPTED"] = 2] = "ACCEPTED";
      ReportCmdKFateRequest_Fate2[ReportCmdKFateRequest_Fate2["REJECTED"] = 3] = "REJECTED";
      ReportCmdKFateRequest_Fate2[ReportCmdKFateRequest_Fate2["FOLLOWED_UP"] = 4] = "FOLLOWED_UP";
      ReportCmdKFateRequest_Fate2[ReportCmdKFateRequest_Fate2["REPROMPTED"] = 5] = "REPROMPTED";
    })(ReportCmdKFateRequest_Fate || (ReportCmdKFateRequest_Fate = {}));
    proto3.util.setEnumType(ReportCmdKFateRequest_Fate, "aiserver.v1.ReportCmdKFateRequest.Fate", [
      { no: 0, name: "FATE_UNSPECIFIED" },
      { no: 1, name: "FATE_CANCELLED" },
      { no: 2, name: "FATE_ACCEPTED" },
      { no: 3, name: "FATE_REJECTED" },
      { no: 4, name: "FATE_FOLLOWED_UP" },
      { no: 5, name: "FATE_REPROMPTED" }
    ]);
    ReportCmdKFateResponse = class _ReportCmdKFateResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportCmdKFateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportCmdKFateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportCmdKFateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCmdKFateResponse, a, b2);
      }
    };
    ReportCmdKFateResponse.runtime = proto3;
    ReportCmdKFateResponse.typeName = "aiserver.v1.ReportCmdKFateResponse";
    ReportCmdKFateResponse.fields = proto3.util.newFieldList(() => []);
    SshConfigPromptProps = class _SshConfigPromptProps extends Message {
      constructor(data) {
        super();
        this.sshString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SshConfigPromptProps().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SshConfigPromptProps().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SshConfigPromptProps().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SshConfigPromptProps, a, b2);
      }
    };
    SshConfigPromptProps.runtime = proto3;
    SshConfigPromptProps.typeName = "aiserver.v1.SshConfigPromptProps";
    SshConfigPromptProps.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "ssh_string",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetFilesForComposerRequest = class _GetFilesForComposerRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.files = [];
        this.contextResults = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetFilesForComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetFilesForComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetFilesForComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFilesForComposerRequest, a, b2);
      }
    };
    GetFilesForComposerRequest.runtime = proto3;
    GetFilesForComposerRequest.typeName = "aiserver.v1.GetFilesForComposerRequest";
    GetFilesForComposerRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 2, name: "files", kind: "message", T: CurrentFileInfo, repeated: true },
      { no: 3, name: "rerank_results", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "file_search_results", kind: "message", T: FullFileSearchResult, oneof: "context_results" },
      { no: 5, name: "code_search_results", kind: "message", T: CodeSearchResult, oneof: "context_results" },
      { no: 6, name: "rerank_results_v2", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "long_context_mode", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "is_eval", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "request_id", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    GetFilesForComposerResponse = class _GetFilesForComposerResponse extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetFilesForComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetFilesForComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetFilesForComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetFilesForComposerResponse, a, b2);
      }
    };
    GetFilesForComposerResponse.runtime = proto3;
    GetFilesForComposerResponse.typeName = "aiserver.v1.GetFilesForComposerResponse";
    GetFilesForComposerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "relative_workspace_paths", kind: "scalar", T: 9, repeated: true }
    ]);
    ComposerEnhancerClientMessage = class _ComposerEnhancerClientMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerEnhancerClientMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerEnhancerClientMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerEnhancerClientMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerClientMessage, a, b2);
      }
    };
    ComposerEnhancerClientMessage.runtime = proto3;
    ComposerEnhancerClientMessage.typeName = "aiserver.v1.ComposerEnhancerClientMessage";
    ComposerEnhancerClientMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "request", kind: "message", T: ComposerEnhancerRequest, oneof: "message" },
      { no: 2, name: "tool_result", kind: "message", T: ComposerEnhancerToolResult, oneof: "message" }
    ]);
    ComposerEnhancerServerMessage = class _ComposerEnhancerServerMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerEnhancerServerMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerEnhancerServerMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerEnhancerServerMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerServerMessage, a, b2);
      }
    };
    ComposerEnhancerServerMessage.runtime = proto3;
    ComposerEnhancerServerMessage.typeName = "aiserver.v1.ComposerEnhancerServerMessage";
    ComposerEnhancerServerMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "response", kind: "message", T: ComposerEnhancerResponse, oneof: "message" },
      { no: 2, name: "tool_call", kind: "message", T: ComposerEnhancerToolCall, oneof: "message" }
    ]);
    ComposerEnhancerRequest = class _ComposerEnhancerRequest extends Message {
      constructor(data) {
        super();
        this.inputText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerEnhancerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerEnhancerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerEnhancerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerRequest, a, b2);
      }
    };
    ComposerEnhancerRequest.runtime = proto3;
    ComposerEnhancerRequest.typeName = "aiserver.v1.ComposerEnhancerRequest";
    ComposerEnhancerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "input_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "composer_id", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerEnhancerResponse = class _ComposerEnhancerResponse extends Message {
      constructor(data) {
        super();
        this.improvedText = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerEnhancerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerEnhancerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerEnhancerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerResponse, a, b2);
      }
    };
    ComposerEnhancerResponse.runtime = proto3;
    ComposerEnhancerResponse.typeName = "aiserver.v1.ComposerEnhancerResponse";
    ComposerEnhancerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "improved_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_final",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ComposerEnhancerToolCall = class _ComposerEnhancerToolCall extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.toolArgs = "";
        this.toolIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerEnhancerToolCall().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerEnhancerToolCall().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerEnhancerToolCall().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerToolCall, a, b2);
      }
    };
    ComposerEnhancerToolCall.runtime = proto3;
    ComposerEnhancerToolCall.typeName = "aiserver.v1.ComposerEnhancerToolCall";
    ComposerEnhancerToolCall.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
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
      {
        no: 3,
        name: "tool_args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "tool_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ComposerEnhancerToolResult = class _ComposerEnhancerToolResult extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.result = "";
        this.isError = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ComposerEnhancerToolResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ComposerEnhancerToolResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ComposerEnhancerToolResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerEnhancerToolResult, a, b2);
      }
    };
    ComposerEnhancerToolResult.runtime = proto3;
    ComposerEnhancerToolResult.typeName = "aiserver.v1.ComposerEnhancerToolResult";
    ComposerEnhancerToolResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "result",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_error",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    FindBugsRequest = class _FindBugsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FindBugsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FindBugsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FindBugsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FindBugsRequest, a, b2);
      }
    };
    FindBugsRequest.runtime = proto3;
    FindBugsRequest.typeName = "aiserver.v1.FindBugsRequest";
    FindBugsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 2, name: "model_details", kind: "message", T: ModelDetails }
    ]);
    FindBugsResponse = class _FindBugsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FindBugsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FindBugsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FindBugsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FindBugsResponse, a, b2);
      }
    };
    FindBugsResponse.runtime = proto3;
    FindBugsResponse.typeName = "aiserver.v1.FindBugsResponse";
    FindBugsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bug", kind: "message", T: FindBugsResponse_Bug, opt: true }
    ]);
    FindBugsResponse_Bug = class _FindBugsResponse_Bug extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.lineNumber = 0;
        this.confidence = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FindBugsResponse_Bug().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FindBugsResponse_Bug().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FindBugsResponse_Bug().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FindBugsResponse_Bug, a, b2);
      }
    };
    FindBugsResponse_Bug.runtime = proto3;
    FindBugsResponse_Bug.typeName = "aiserver.v1.FindBugsResponse.Bug";
    FindBugsResponse_Bug.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "confidence",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    WriteGitCommitMessageRequest = class _WriteGitCommitMessageRequest extends Message {
      constructor(data) {
        super();
        this.diffs = [];
        this.previousCommitMessages = [];
        this.credentials = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteGitCommitMessageRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteGitCommitMessageRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteGitCommitMessageRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitCommitMessageRequest, a, b2);
      }
    };
    WriteGitCommitMessageRequest.runtime = proto3;
    WriteGitCommitMessageRequest.typeName = "aiserver.v1.WriteGitCommitMessageRequest";
    WriteGitCommitMessageRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diffs", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "previous_commit_messages", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 4, name: "api_key_credentials", kind: "message", T: ApiKeyCredentials, oneof: "credentials" },
      { no: 5, name: "azure_credentials", kind: "message", T: AzureCredentials, oneof: "credentials" },
      { no: 6, name: "bedrock_credentials", kind: "message", T: BedrockCredentials, oneof: "credentials" }
    ]);
    WriteGitCommitMessageResponse = class _WriteGitCommitMessageResponse extends Message {
      constructor(data) {
        super();
        this.commitMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteGitCommitMessageResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteGitCommitMessageResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteGitCommitMessageResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitCommitMessageResponse, a, b2);
      }
    };
    WriteGitCommitMessageResponse.runtime = proto3;
    WriteGitCommitMessageResponse.typeName = "aiserver.v1.WriteGitCommitMessageResponse";
    WriteGitCommitMessageResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "commit_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WriteGitBranchNameRequest = class _WriteGitBranchNameRequest extends Message {
      constructor(data) {
        super();
        this.diffs = "";
        this.credentials = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteGitBranchNameRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteGitBranchNameRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteGitBranchNameRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitBranchNameRequest, a, b2);
      }
    };
    WriteGitBranchNameRequest.runtime = proto3;
    WriteGitBranchNameRequest.typeName = "aiserver.v1.WriteGitBranchNameRequest";
    WriteGitBranchNameRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "diffs",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "context", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "api_key_credentials", kind: "message", T: ApiKeyCredentials, oneof: "credentials" },
      { no: 5, name: "azure_credentials", kind: "message", T: AzureCredentials, oneof: "credentials" },
      { no: 6, name: "bedrock_credentials", kind: "message", T: BedrockCredentials, oneof: "credentials" }
    ]);
    WriteGitBranchNameResponse = class _WriteGitBranchNameResponse extends Message {
      constructor(data) {
        super();
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteGitBranchNameResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteGitBranchNameResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteGitBranchNameResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteGitBranchNameResponse, a, b2);
      }
    };
    WriteGitBranchNameResponse.runtime = proto3;
    WriteGitBranchNameResponse.typeName = "aiserver.v1.WriteGitBranchNameResponse";
    WriteGitBranchNameResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    KeepComposerCacheWarmRequest = class _KeepComposerCacheWarmRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.isComposerVisible = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KeepComposerCacheWarmRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KeepComposerCacheWarmRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KeepComposerCacheWarmRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeepComposerCacheWarmRequest, a, b2);
      }
    };
    KeepComposerCacheWarmRequest.runtime = proto3;
    KeepComposerCacheWarmRequest.typeName = "aiserver.v1.KeepComposerCacheWarmRequest";
    KeepComposerCacheWarmRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "request", kind: "message", T: GetComposerChatRequest },
      {
        no: 2,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_composer_visible",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    KeepComposerCacheWarmResponse = class _KeepComposerCacheWarmResponse extends Message {
      constructor(data) {
        super();
        this.didKeepWarm = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KeepComposerCacheWarmResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KeepComposerCacheWarmResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KeepComposerCacheWarmResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeepComposerCacheWarmResponse, a, b2);
      }
    };
    KeepComposerCacheWarmResponse.runtime = proto3;
    KeepComposerCacheWarmResponse.typeName = "aiserver.v1.KeepComposerCacheWarmResponse";
    KeepComposerCacheWarmResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "did_keep_warm",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetDiffReviewRequest = class _GetDiffReviewRequest extends Message {
      constructor(data) {
        super();
        this.diffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDiffReviewRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDiffReviewRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDiffReviewRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffReviewRequest, a, b2);
      }
    };
    GetDiffReviewRequest.runtime = proto3;
    GetDiffReviewRequest.typeName = "aiserver.v1.GetDiffReviewRequest";
    GetDiffReviewRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diffs", kind: "message", T: GetDiffReviewRequest_SimpleFileDiff, repeated: true },
      { no: 2, name: "model", kind: "scalar", T: 9, opt: true }
    ]);
    GetDiffReviewRequest_SimpleFileDiff = class _GetDiffReviewRequest_SimpleFileDiff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDiffReviewRequest_SimpleFileDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDiffReviewRequest_SimpleFileDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDiffReviewRequest_SimpleFileDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffReviewRequest_SimpleFileDiff, a, b2);
      }
    };
    GetDiffReviewRequest_SimpleFileDiff.runtime = proto3;
    GetDiffReviewRequest_SimpleFileDiff.typeName = "aiserver.v1.GetDiffReviewRequest.SimpleFileDiff";
    GetDiffReviewRequest_SimpleFileDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "chunks", kind: "message", T: GetDiffReviewRequest_SimpleFileDiff_Chunk, repeated: true }
    ]);
    GetDiffReviewRequest_SimpleFileDiff_Chunk = class _GetDiffReviewRequest_SimpleFileDiff_Chunk extends Message {
      constructor(data) {
        super();
        this.oldLines = [];
        this.newLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDiffReviewRequest_SimpleFileDiff_Chunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDiffReviewRequest_SimpleFileDiff_Chunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDiffReviewRequest_SimpleFileDiff_Chunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDiffReviewRequest_SimpleFileDiff_Chunk, a, b2);
      }
    };
    GetDiffReviewRequest_SimpleFileDiff_Chunk.runtime = proto3;
    GetDiffReviewRequest_SimpleFileDiff_Chunk.typeName = "aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk";
    GetDiffReviewRequest_SimpleFileDiff_Chunk.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "old_lines", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "new_lines", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "old_range", kind: "message", T: LineRange },
      { no: 4, name: "new_range", kind: "message", T: LineRange }
    ]);
    StreamDiffReviewResponse = class _StreamDiffReviewResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamDiffReviewResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamDiffReviewResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamDiffReviewResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamDiffReviewResponse, a, b2);
      }
    };
    StreamDiffReviewResponse.runtime = proto3;
    StreamDiffReviewResponse.typeName = "aiserver.v1.StreamDiffReviewResponse";
    StreamDiffReviewResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text", kind: "scalar", T: 9, oneof: "response" },
      { no: 2, name: "groups", kind: "message", T: SemanticDiffGroups, oneof: "response" }
    ]);
    SemanticDiffGroups = class _SemanticDiffGroups extends Message {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SemanticDiffGroups().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SemanticDiffGroups().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SemanticDiffGroups().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticDiffGroups, a, b2);
      }
    };
    SemanticDiffGroups.runtime = proto3;
    SemanticDiffGroups.typeName = "aiserver.v1.SemanticDiffGroups";
    SemanticDiffGroups.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "groups", kind: "message", T: SemanticDiffGroup, repeated: true },
      { no: 2, name: "summary", kind: "scalar", T: 9, opt: true }
    ]);
    SemanticDiffGroup = class _SemanticDiffGroup extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.diffs = [];
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SemanticDiffGroup().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SemanticDiffGroup().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SemanticDiffGroup().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticDiffGroup, a, b2);
      }
    };
    SemanticDiffGroup.runtime = proto3;
    SemanticDiffGroup.typeName = "aiserver.v1.SemanticDiffGroup";
    SemanticDiffGroup.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diffs", kind: "message", T: SemanticDiffReference, repeated: true },
      {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SemanticDiffReference = class _SemanticDiffReference extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunkIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SemanticDiffReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SemanticDiffReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SemanticDiffReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticDiffReference, a, b2);
      }
    };
    SemanticDiffReference.runtime = proto3;
    SemanticDiffReference.typeName = "aiserver.v1.SemanticDiffReference";
    SemanticDiffReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "chunk_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    StreamDiffReviewByFileResponse = class _StreamDiffReviewByFileResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamDiffReviewByFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamDiffReviewByFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamDiffReviewByFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamDiffReviewByFileResponse, a, b2);
      }
    };
    StreamDiffReviewByFileResponse.runtime = proto3;
    StreamDiffReviewByFileResponse.typeName = "aiserver.v1.StreamDiffReviewByFileResponse";
    StreamDiffReviewByFileResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "text", kind: "scalar", T: 9, oneof: "response" },
      { no: 2, name: "groups", kind: "message", T: SemanticFileGroups, oneof: "response" }
    ]);
    SemanticFileGroups = class _SemanticFileGroups extends Message {
      constructor(data) {
        super();
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SemanticFileGroups().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SemanticFileGroups().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SemanticFileGroups().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticFileGroups, a, b2);
      }
    };
    SemanticFileGroups.runtime = proto3;
    SemanticFileGroups.typeName = "aiserver.v1.SemanticFileGroups";
    SemanticFileGroups.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "groups", kind: "message", T: SemanticFileGroup, repeated: true },
      { no: 2, name: "summary", kind: "scalar", T: 9, opt: true }
    ]);
    SemanticFileGroup = class _SemanticFileGroup extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.description = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SemanticFileGroup().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SemanticFileGroup().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SemanticFileGroup().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticFileGroup, a, b2);
      }
    };
    SemanticFileGroup.runtime = proto3;
    SemanticFileGroup.typeName = "aiserver.v1.SemanticFileGroup";
    SemanticFileGroup.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "files", kind: "scalar", T: 9, repeated: true }
    ]);
    CountTokensRequest = class _CountTokensRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CountTokensRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CountTokensRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CountTokensRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CountTokensRequest, a, b2);
      }
    };
    CountTokensRequest.runtime = proto3;
    CountTokensRequest.typeName = "aiserver.v1.CountTokensRequest";
    CountTokensRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: ContextItem, repeated: true },
      {
        no: 2,
        name: "model_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextItemTokenDetail = class _ContextItemTokenDetail extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.count = 0;
        this.lineCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItemTokenDetail().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItemTokenDetail().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItemTokenDetail().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItemTokenDetail, a, b2);
      }
    };
    ContextItemTokenDetail.runtime = proto3;
    ContextItemTokenDetail.typeName = "aiserver.v1.ContextItemTokenDetail";
    ContextItemTokenDetail.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "line_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CountTokensResponse = class _CountTokensResponse extends Message {
      constructor(data) {
        super();
        this.count = 0;
        this.tokenDetails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CountTokensResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CountTokensResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CountTokensResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CountTokensResponse, a, b2);
      }
    };
    CountTokensResponse.runtime = proto3;
    CountTokensResponse.typeName = "aiserver.v1.CountTokensResponse";
    CountTokensResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "token_details", kind: "message", T: ContextItemTokenDetail, repeated: true }
    ]);
    GetModelLabelsRequest = class _GetModelLabelsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetModelLabelsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetModelLabelsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetModelLabelsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetModelLabelsRequest, a, b2);
      }
    };
    GetModelLabelsRequest.runtime = proto3;
    GetModelLabelsRequest.typeName = "aiserver.v1.GetModelLabelsRequest";
    GetModelLabelsRequest.fields = proto3.util.newFieldList(() => []);
    GetModelLabelsResponse = class _GetModelLabelsResponse extends Message {
      constructor(data) {
        super();
        this.modelLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetModelLabelsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetModelLabelsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetModelLabelsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetModelLabelsResponse, a, b2);
      }
    };
    GetModelLabelsResponse.runtime = proto3;
    GetModelLabelsResponse.typeName = "aiserver.v1.GetModelLabelsResponse";
    GetModelLabelsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_labels", kind: "message", T: GetModelLabelsResponse_ModelLabel, repeated: true }
    ]);
    GetModelLabelsResponse_ModelLabel = class _GetModelLabelsResponse_ModelLabel extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetModelLabelsResponse_ModelLabel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetModelLabelsResponse_ModelLabel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetModelLabelsResponse_ModelLabel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetModelLabelsResponse_ModelLabel, a, b2);
      }
    };
    GetModelLabelsResponse_ModelLabel.runtime = proto3;
    GetModelLabelsResponse_ModelLabel.typeName = "aiserver.v1.GetModelLabelsResponse.ModelLabel";
    GetModelLabelsResponse_ModelLabel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "short_label", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "supports_agent", kind: "scalar", T: 8, opt: true }
    ]);
    GetLastDefaultModelNudgeRequest = class _GetLastDefaultModelNudgeRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetLastDefaultModelNudgeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetLastDefaultModelNudgeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetLastDefaultModelNudgeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLastDefaultModelNudgeRequest, a, b2);
      }
    };
    GetLastDefaultModelNudgeRequest.runtime = proto3;
    GetLastDefaultModelNudgeRequest.typeName = "aiserver.v1.GetLastDefaultModelNudgeRequest";
    GetLastDefaultModelNudgeRequest.fields = proto3.util.newFieldList(() => []);
    GetLastDefaultModelNudgeResponse = class _GetLastDefaultModelNudgeResponse extends Message {
      constructor(data) {
        super();
        this.nudgeDate = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetLastDefaultModelNudgeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetLastDefaultModelNudgeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetLastDefaultModelNudgeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLastDefaultModelNudgeResponse, a, b2);
      }
    };
    GetLastDefaultModelNudgeResponse.runtime = proto3;
    GetLastDefaultModelNudgeResponse.typeName = "aiserver.v1.GetLastDefaultModelNudgeResponse";
    GetLastDefaultModelNudgeResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "nudge_date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetDefaultModelNudgeDataRequest = class _GetDefaultModelNudgeDataRequest extends Message {
      constructor(data) {
        super();
        this.startupOpportunity = GetDefaultModelNudgeDataRequest_StartupOpportunity.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDefaultModelNudgeDataRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDefaultModelNudgeDataRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDefaultModelNudgeDataRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataRequest, a, b2);
      }
    };
    GetDefaultModelNudgeDataRequest.runtime = proto3;
    GetDefaultModelNudgeDataRequest.typeName = "aiserver.v1.GetDefaultModelNudgeDataRequest";
    GetDefaultModelNudgeDataRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "startup_opportunity", kind: "enum", T: proto3.getEnumType(GetDefaultModelNudgeDataRequest_StartupOpportunity) },
      { no: 2, name: "current_model", kind: "message", T: RequestedModel }
    ]);
    (function(GetDefaultModelNudgeDataRequest_StartupOpportunity2) {
      GetDefaultModelNudgeDataRequest_StartupOpportunity2[GetDefaultModelNudgeDataRequest_StartupOpportunity2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GetDefaultModelNudgeDataRequest_StartupOpportunity2[GetDefaultModelNudgeDataRequest_StartupOpportunity2["FIRST_OPEN"] = 1] = "FIRST_OPEN";
      GetDefaultModelNudgeDataRequest_StartupOpportunity2[GetDefaultModelNudgeDataRequest_StartupOpportunity2["REOPEN"] = 2] = "REOPEN";
    })(GetDefaultModelNudgeDataRequest_StartupOpportunity || (GetDefaultModelNudgeDataRequest_StartupOpportunity = {}));
    proto3.util.setEnumType(GetDefaultModelNudgeDataRequest_StartupOpportunity, "aiserver.v1.GetDefaultModelNudgeDataRequest.StartupOpportunity", [
      { no: 0, name: "STARTUP_OPPORTUNITY_UNSPECIFIED" },
      { no: 1, name: "STARTUP_OPPORTUNITY_FIRST_OPEN" },
      { no: 2, name: "STARTUP_OPPORTUNITY_REOPEN" }
    ]);
    GetDefaultModelNudgeDataResponse = class _GetDefaultModelNudgeDataResponse extends Message {
      constructor(data) {
        super();
        this.nudgeDate = "";
        this.shouldDefaultSwitchOnNewChat = false;
        this.modelsWithNoDefaultSwitch = [];
        this.conversionModelOverride = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDefaultModelNudgeDataResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDefaultModelNudgeDataResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDefaultModelNudgeDataResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataResponse, a, b2);
      }
    };
    GetDefaultModelNudgeDataResponse.runtime = proto3;
    GetDefaultModelNudgeDataResponse.typeName = "aiserver.v1.GetDefaultModelNudgeDataResponse";
    GetDefaultModelNudgeDataResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "nudge_date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "should_default_switch_on_new_chat",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "models_with_no_default_switch", kind: "scalar", T: 9, repeated: true },
      {
        no: 4,
        name: "conversion_model_override",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "initial_model", kind: "message", T: GetDefaultModelNudgeDataResponse_InitialModel },
      { no: 6, name: "application_open_model_switch", kind: "message", T: GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch }
    ]);
    GetDefaultModelNudgeDataResponse_InitialModel = class _GetDefaultModelNudgeDataResponse_InitialModel extends Message {
      constructor(data) {
        super();
        this.modelId = "";
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDefaultModelNudgeDataResponse_InitialModel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDefaultModelNudgeDataResponse_InitialModel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDefaultModelNudgeDataResponse_InitialModel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataResponse_InitialModel, a, b2);
      }
    };
    GetDefaultModelNudgeDataResponse_InitialModel.runtime = proto3;
    GetDefaultModelNudgeDataResponse_InitialModel.typeName = "aiserver.v1.GetDefaultModelNudgeDataResponse.InitialModel";
    GetDefaultModelNudgeDataResponse_InitialModel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "parameters", kind: "message", T: RequestedModel_ModelParameterValue, repeated: true }
    ]);
    GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch = class _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch extends Message {
      constructor(data) {
        super();
        this.nudgeId = "";
        this.experimentName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch, a, b2);
      }
    };
    GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch.runtime = proto3;
    GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch.typeName = "aiserver.v1.GetDefaultModelNudgeDataResponse.ApplicationOpenModelSwitch";
    GetDefaultModelNudgeDataResponse_ApplicationOpenModelSwitch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "nudge_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "experiment_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "target_model", kind: "message", T: GetDefaultModelNudgeDataResponse_InitialModel }
    ]);
    GetDefaultModelRequest = class _GetDefaultModelRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDefaultModelRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDefaultModelRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDefaultModelRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelRequest, a, b2);
      }
    };
    GetDefaultModelRequest.runtime = proto3;
    GetDefaultModelRequest.typeName = "aiserver.v1.GetDefaultModelRequest";
    GetDefaultModelRequest.fields = proto3.util.newFieldList(() => []);
    GetDefaultModelResponse = class _GetDefaultModelResponse extends Message {
      constructor(data) {
        super();
        this.model = "";
        this.thinkingModel = "";
        this.maxMode = false;
        this.nextDefaultSetDate = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDefaultModelResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDefaultModelResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDefaultModelResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDefaultModelResponse, a, b2);
      }
    };
    GetDefaultModelResponse.runtime = proto3;
    GetDefaultModelResponse.typeName = "aiserver.v1.GetDefaultModelResponse";
    GetDefaultModelResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "thinking_model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "next_default_set_date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloudSetupBlockerAction = class _CloudSetupBlockerAction extends Message {
      constructor(data) {
        super();
        this.action = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudSetupBlockerAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudSetupBlockerAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudSetupBlockerAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSetupBlockerAction, a, b2);
      }
    };
    CloudSetupBlockerAction.runtime = proto3;
    CloudSetupBlockerAction.typeName = "aiserver.v1.CloudSetupBlockerAction";
    CloudSetupBlockerAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "url", kind: "scalar", T: 9, oneof: "action" },
      { no: 2, name: "open_privacy_settings", kind: "message", T: Empty, oneof: "action" },
      { no: 3, name: "open_github_connect", kind: "message", T: Empty, oneof: "action" },
      { no: 4, name: "open_repo_picker", kind: "message", T: Empty, oneof: "action" }
    ]);
    CloudSetupBlocker = class _CloudSetupBlocker extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.icon = "";
        this.ctaLabel = "";
        this.checklistTitle = "";
        this.checklistDescription = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudSetupBlocker().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudSetupBlocker().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudSetupBlocker().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSetupBlocker, a, b2);
      }
    };
    CloudSetupBlocker.runtime = proto3;
    CloudSetupBlocker.typeName = "aiserver.v1.CloudSetupBlocker";
    CloudSetupBlocker.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "icon",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "action", kind: "message", T: CloudSetupBlockerAction },
      {
        no: 4,
        name: "cta_label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "checklist_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "checklist_description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetCloudSetupBlockersRequest = class _GetCloudSetupBlockersRequest extends Message {
      constructor(data) {
        super();
        this.selectedTargetRepoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudSetupBlockersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudSetupBlockersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudSetupBlockersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudSetupBlockersRequest, a, b2);
      }
    };
    GetCloudSetupBlockersRequest.runtime = proto3;
    GetCloudSetupBlockersRequest.typeName = "aiserver.v1.GetCloudSetupBlockersRequest";
    GetCloudSetupBlockersRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "selected_target_repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetCloudSetupBlockersResponse = class _GetCloudSetupBlockersResponse extends Message {
      constructor(data) {
        super();
        this.pending = [];
        this.completed = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudSetupBlockersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudSetupBlockersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudSetupBlockersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudSetupBlockersResponse, a, b2);
      }
    };
    GetCloudSetupBlockersResponse.runtime = proto3;
    GetCloudSetupBlockersResponse.typeName = "aiserver.v1.GetCloudSetupBlockersResponse";
    GetCloudSetupBlockersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pending", kind: "message", T: CloudSetupBlocker, repeated: true },
      { no: 2, name: "completed", kind: "message", T: CloudSetupBlocker, repeated: true }
    ]);
    TestBedrockCredentialsRequest = class _TestBedrockCredentialsRequest extends Message {
      constructor(data) {
        super();
        this.accessKey = "";
        this.secretKey = "";
        this.region = "";
        this.modelName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TestBedrockCredentialsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TestBedrockCredentialsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TestBedrockCredentialsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBedrockCredentialsRequest, a, b2);
      }
    };
    TestBedrockCredentialsRequest.runtime = proto3;
    TestBedrockCredentialsRequest.typeName = "aiserver.v1.TestBedrockCredentialsRequest";
    TestBedrockCredentialsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "access_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "secret_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "region",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "model_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TestBedrockCredentialsResponse = class _TestBedrockCredentialsResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TestBedrockCredentialsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TestBedrockCredentialsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TestBedrockCredentialsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TestBedrockCredentialsResponse, a, b2);
      }
    };
    TestBedrockCredentialsResponse.runtime = proto3;
    TestBedrockCredentialsResponse.typeName = "aiserver.v1.TestBedrockCredentialsResponse";
    TestBedrockCredentialsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    GetBedrockModelsRequest = class _GetBedrockModelsRequest extends Message {
      constructor(data) {
        super();
        this.accessKey = "";
        this.secretKey = "";
        this.region = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBedrockModelsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBedrockModelsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBedrockModelsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBedrockModelsRequest, a, b2);
      }
    };
    GetBedrockModelsRequest.runtime = proto3;
    GetBedrockModelsRequest.typeName = "aiserver.v1.GetBedrockModelsRequest";
    GetBedrockModelsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "access_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "secret_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "region",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBedrockModelsResponse = class _GetBedrockModelsResponse extends Message {
      constructor(data) {
        super();
        this.models = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBedrockModelsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBedrockModelsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBedrockModelsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBedrockModelsResponse, a, b2);
      }
    };
    GetBedrockModelsResponse.runtime = proto3;
    GetBedrockModelsResponse.typeName = "aiserver.v1.GetBedrockModelsResponse";
    GetBedrockModelsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "models", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    CommitLineRange = class _CommitLineRange extends Message {
      constructor(data) {
        super();
        this.start = 0;
        this.end = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CommitLineRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CommitLineRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CommitLineRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitLineRange, a, b2);
      }
    };
    CommitLineRange.runtime = proto3;
    CommitLineRange.typeName = "aiserver.v1.CommitLineRange";
    CommitLineRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "absolute_start", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "absolute_end", kind: "scalar", T: 5, opt: true }
    ]);
    RangeGroup = class _RangeGroup extends Message {
      constructor(data) {
        super();
        this.operationType = "";
        this.ranges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RangeGroup().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RangeGroup().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RangeGroup().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RangeGroup, a, b2);
      }
    };
    RangeGroup.runtime = proto3;
    RangeGroup.typeName = "aiserver.v1.RangeGroup";
    RangeGroup.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "model", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "operation_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "ranges", kind: "message", T: CommitLineRange, repeated: true },
      { no: 5, name: "request_id", kind: "scalar", T: 9, opt: true }
    ]);
    FileRangeAnnotations = class _FileRangeAnnotations extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        this.groups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileRangeAnnotations().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileRangeAnnotations().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileRangeAnnotations().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileRangeAnnotations, a, b2);
      }
    };
    FileRangeAnnotations.runtime = proto3;
    FileRangeAnnotations.typeName = "aiserver.v1.FileRangeAnnotations";
    FileRangeAnnotations.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "groups", kind: "message", T: RangeGroup, repeated: true }
    ]);
    ReportCommitAiAnalyticsRequest = class _ReportCommitAiAnalyticsRequest extends Message {
      constructor(data) {
        super();
        this.commitHash = "";
        this.totalLinesAdded = 0;
        this.totalLinesDeleted = 0;
        this.tabLinesAdded = 0;
        this.tabLinesDeleted = 0;
        this.composerLinesAdded = 0;
        this.composerLinesDeleted = 0;
        this.nonAiLinesAdded = 0;
        this.nonAiLinesDeleted = 0;
        this.changeIds = [];
        this.rangeAnnotations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportCommitAiAnalyticsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportCommitAiAnalyticsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportCommitAiAnalyticsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCommitAiAnalyticsRequest, a, b2);
      }
    };
    ReportCommitAiAnalyticsRequest.runtime = proto3;
    ReportCommitAiAnalyticsRequest.typeName = "aiserver.v1.ReportCommitAiAnalyticsRequest";
    ReportCommitAiAnalyticsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "commit_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "total_lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "total_lines_deleted",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "tab_lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "tab_lines_deleted",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "composer_lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "composer_lines_deleted",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 8, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "is_primary_branch", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "repo_name", kind: "scalar", T: 9, opt: true },
      {
        no: 11,
        name: "non_ai_lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 12,
        name: "non_ai_lines_deleted",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 13, name: "change_ids", kind: "scalar", T: 9, repeated: true },
      { no: 14, name: "message", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "commit_ts", kind: "scalar", T: 3, opt: true },
      { no: 16, name: "range_annotations", kind: "message", T: FileRangeAnnotations, repeated: true },
      { no: 17, name: "commit_source", kind: "scalar", T: 9, opt: true }
    ]);
    ReportCommitAiAnalyticsResponse = class _ReportCommitAiAnalyticsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportCommitAiAnalyticsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportCommitAiAnalyticsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportCommitAiAnalyticsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportCommitAiAnalyticsResponse, a, b2);
      }
    };
    ReportCommitAiAnalyticsResponse.runtime = proto3;
    ReportCommitAiAnalyticsResponse.typeName = "aiserver.v1.ReportCommitAiAnalyticsResponse";
    ReportCommitAiAnalyticsResponse.fields = proto3.util.newFieldList(() => []);
    ReportAiCodeChangeMetricsRequest = class _ReportAiCodeChangeMetricsRequest extends Message {
      constructor(data) {
        super();
        this.changes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAiCodeChangeMetricsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAiCodeChangeMetricsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAiCodeChangeMetricsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAiCodeChangeMetricsRequest, a, b2);
      }
    };
    ReportAiCodeChangeMetricsRequest.runtime = proto3;
    ReportAiCodeChangeMetricsRequest.typeName = "aiserver.v1.ReportAiCodeChangeMetricsRequest";
    ReportAiCodeChangeMetricsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "changes", kind: "message", T: AiCodeChange, repeated: true }
    ]);
    AiCodeChange = class _AiCodeChange extends Message {
      constructor(data) {
        super();
        this.changeId = "";
        this.source = "";
        this.metadata = [];
        this.totalLinesAdded = 0;
        this.totalLinesDeleted = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiCodeChange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiCodeChange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiCodeChange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiCodeChange, a, b2);
      }
    };
    AiCodeChange.runtime = proto3;
    AiCodeChange.typeName = "aiserver.v1.AiCodeChange";
    AiCodeChange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "change_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "metadata", kind: "message", T: ScoredAiCodeMetadata, repeated: true },
      { no: 4, name: "model", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "total_lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "total_lines_deleted",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ReportAiCodeChangeMetricsResponse = class _ReportAiCodeChangeMetricsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportAiCodeChangeMetricsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportAiCodeChangeMetricsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportAiCodeChangeMetricsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportAiCodeChangeMetricsResponse, a, b2);
      }
    };
    ReportAiCodeChangeMetricsResponse.runtime = proto3;
    ReportAiCodeChangeMetricsResponse.typeName = "aiserver.v1.ReportAiCodeChangeMetricsResponse";
    ReportAiCodeChangeMetricsResponse.fields = proto3.util.newFieldList(() => []);
    ReportProcessMetricsRequest = class _ReportProcessMetricsRequest extends Message {
      constructor(data) {
        super();
        this.sampleStart = protoInt64.zero;
        this.sampleEnd = protoInt64.zero;
        this.numSubsamples = 0;
        this.windowSeq = protoInt64.zero;
        this.sessionId = "";
        this.rows = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportProcessMetricsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportProcessMetricsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportProcessMetricsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsRequest, a, b2);
      }
    };
    ReportProcessMetricsRequest.runtime = proto3;
    ReportProcessMetricsRequest.typeName = "aiserver.v1.ReportProcessMetricsRequest";
    ReportProcessMetricsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sample_start",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "sample_end",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "num_subsamples",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "window_seq",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "rows", kind: "message", T: ProcessMetricsRowRequest, repeated: true },
      { no: 7, name: "os", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "os_version", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "arch", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "client_version", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "client_id", kind: "scalar", T: 9, opt: true }
    ]);
    ProcessMetricsRowRequest = class _ProcessMetricsRowRequest extends Message {
      constructor(data) {
        super();
        this.pid = 0;
        this.ppid = 0;
        this.name = "";
        this.extensionId = "";
        this.cpuTimeMsSample = protoInt64.zero;
        this.sampleAvgMemMb = 0;
        this.samplePeakMemMb = 0;
        this.sessionPeakMemMb = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProcessMetricsRowRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProcessMetricsRowRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProcessMetricsRowRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessMetricsRowRequest, a, b2);
      }
    };
    ProcessMetricsRowRequest.runtime = proto3;
    ProcessMetricsRowRequest.typeName = "aiserver.v1.ProcessMetricsRowRequest";
    ProcessMetricsRowRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "extension_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "cpu_time_ms_sample",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 6,
        name: "sample_avg_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 7,
        name: "sample_peak_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 8,
        name: "session_peak_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 9, name: "process_name_hash", kind: "scalar", T: 9, opt: true }
    ]);
    ReportProcessMetricsResponse = class _ReportProcessMetricsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportProcessMetricsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportProcessMetricsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportProcessMetricsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsResponse, a, b2);
      }
    };
    ReportProcessMetricsResponse.runtime = proto3;
    ReportProcessMetricsResponse.typeName = "aiserver.v1.ReportProcessMetricsResponse";
    ReportProcessMetricsResponse.fields = proto3.util.newFieldList(() => []);
    ReportProcessMetricsV2Request = class _ReportProcessMetricsV2Request extends Message {
      constructor(data) {
        super();
        this.sampleStart = protoInt64.zero;
        this.sampleEnd = protoInt64.zero;
        this.numSubsamples = 0;
        this.sessionId = "";
        this.rows = [];
        this.os = "";
        this.arch = "";
        this.clientVersion = "";
        this.origin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportProcessMetricsV2Request().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportProcessMetricsV2Request().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportProcessMetricsV2Request().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsV2Request, a, b2);
      }
    };
    ReportProcessMetricsV2Request.runtime = proto3;
    ReportProcessMetricsV2Request.typeName = "aiserver.v1.ReportProcessMetricsV2Request";
    ReportProcessMetricsV2Request.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sample_start",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "sample_end",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "num_subsamples",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "rows", kind: "message", T: ProcessMetricsV2RowRequest, repeated: true },
      {
        no: 6,
        name: "os",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "arch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "client_version",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "origin",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ProcessMetricsV2RowRequest = class _ProcessMetricsV2RowRequest extends Message {
      constructor(data) {
        super();
        this.pid = 0;
        this.ppid = 0;
        this.processName = "";
        this.extensionId = "";
        this.processNameHash = "";
        this.sampleCpuTimeMs = protoInt64.zero;
        this.sampleAvgMemMb = 0;
        this.samplePeakMemMb = 0;
        this.sessionPeakMemMb = 0;
        this.memoryDuringSamplePeakMb = 0;
        this.cpuDuringSamplePeakPct = 0;
        this.argv = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProcessMetricsV2RowRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProcessMetricsV2RowRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProcessMetricsV2RowRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessMetricsV2RowRequest, a, b2);
      }
    };
    ProcessMetricsV2RowRequest.runtime = proto3;
    ProcessMetricsV2RowRequest.typeName = "aiserver.v1.ProcessMetricsV2RowRequest";
    ProcessMetricsV2RowRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "process_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "extension_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "process_name_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "sample_cpu_time_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 7,
        name: "sample_avg_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 8,
        name: "sample_peak_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 9,
        name: "session_peak_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 10,
        name: "memory_during_sample_peak_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 11,
        name: "cpu_during_sample_peak_pct",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 12, name: "argv", kind: "scalar", T: 9, repeated: true }
    ]);
    ReportProcessMetricsV2Response = class _ReportProcessMetricsV2Response extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportProcessMetricsV2Response().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportProcessMetricsV2Response().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportProcessMetricsV2Response().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportProcessMetricsV2Response, a, b2);
      }
    };
    ReportProcessMetricsV2Response.runtime = proto3;
    ReportProcessMetricsV2Response.typeName = "aiserver.v1.ReportProcessMetricsV2Response";
    ReportProcessMetricsV2Response.fields = proto3.util.newFieldList(() => []);
    ReportSandProcessMetricsRequest = class _ReportSandProcessMetricsRequest extends Message {
      constructor(data) {
        super();
        this.sampleStart = protoInt64.zero;
        this.sampleEnd = protoInt64.zero;
        this.numSubsamples = 0;
        this.sampleSeqno = protoInt64.zero;
        this.sessionId = "";
        this.rows = [];
        this.os = "";
        this.osVersion = "";
        this.arch = "";
        this.clientVersion = "";
        this.clientId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportSandProcessMetricsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportSandProcessMetricsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportSandProcessMetricsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportSandProcessMetricsRequest, a, b2);
      }
    };
    ReportSandProcessMetricsRequest.runtime = proto3;
    ReportSandProcessMetricsRequest.typeName = "aiserver.v1.ReportSandProcessMetricsRequest";
    ReportSandProcessMetricsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sample_start",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "sample_end",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "num_subsamples",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "sample_seqno",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "rows", kind: "message", T: SandProcessMetricsRowRequest, repeated: true },
      {
        no: 7,
        name: "os",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "os_version",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "arch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "client_version",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 11,
        name: "client_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SandProcessMetricsRowRequest = class _SandProcessMetricsRowRequest extends Message {
      constructor(data) {
        super();
        this.pid = 0;
        this.ppid = 0;
        this.processName = "";
        this.processNameHash = "";
        this.sampleCpuTimeMs = protoInt64.zero;
        this.sampleAvgMemMb = 0;
        this.samplePeakMemMb = 0;
        this.sessionPeakMemMb = 0;
        this.memoryDuringSamplePeakMb = 0;
        this.cpuDuringSamplePeakPct = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SandProcessMetricsRowRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SandProcessMetricsRowRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SandProcessMetricsRowRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SandProcessMetricsRowRequest, a, b2);
      }
    };
    SandProcessMetricsRowRequest.runtime = proto3;
    SandProcessMetricsRowRequest.typeName = "aiserver.v1.SandProcessMetricsRowRequest";
    SandProcessMetricsRowRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "process_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "process_name_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "sample_cpu_time_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 6,
        name: "sample_avg_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 7,
        name: "sample_peak_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 8,
        name: "session_peak_mem_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 9,
        name: "memory_during_sample_peak_mb",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 10,
        name: "cpu_during_sample_peak_pct",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ReportSandProcessMetricsResponse = class _ReportSandProcessMetricsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportSandProcessMetricsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportSandProcessMetricsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportSandProcessMetricsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportSandProcessMetricsResponse, a, b2);
      }
    };
    ReportSandProcessMetricsResponse.runtime = proto3;
    ReportSandProcessMetricsResponse.typeName = "aiserver.v1.ReportSandProcessMetricsResponse";
    ReportSandProcessMetricsResponse.fields = proto3.util.newFieldList(() => []);
    ReportClientNumericMetricsRequest = class _ReportClientNumericMetricsRequest extends Message {
      constructor(data) {
        super();
        this.metrics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportClientNumericMetricsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportClientNumericMetricsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportClientNumericMetricsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportClientNumericMetricsRequest, a, b2);
      }
    };
    ReportClientNumericMetricsRequest.runtime = proto3;
    ReportClientNumericMetricsRequest.typeName = "aiserver.v1.ReportClientNumericMetricsRequest";
    ReportClientNumericMetricsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "metrics", kind: "message", T: ClientNumericMetric, repeated: true }
    ]);
    ClientNumericMetric = class _ClientNumericMetric extends Message {
      constructor(data) {
        super();
        this.metric = "";
        this.value = 0;
        this.timestampMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ClientNumericMetric().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ClientNumericMetric().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ClientNumericMetric().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientNumericMetric, a, b2);
      }
    };
    ClientNumericMetric.runtime = proto3;
    ClientNumericMetric.typeName = "aiserver.v1.ClientNumericMetric";
    ClientNumericMetric.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "metric",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 3, name: "session_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "ff_hash", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "timestamp_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 6, name: "client_version", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "os", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "enabled_extensions_hash", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "ff_resolved", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "extensions_resolved", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "window_type", kind: "scalar", T: 9, opt: true }
    ]);
    ReportClientNumericMetricsResponse = class _ReportClientNumericMetricsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportClientNumericMetricsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportClientNumericMetricsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportClientNumericMetricsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportClientNumericMetricsResponse, a, b2);
      }
    };
    ReportClientNumericMetricsResponse.runtime = proto3;
    ReportClientNumericMetricsResponse.typeName = "aiserver.v1.ReportClientNumericMetricsResponse";
    ReportClientNumericMetricsResponse.fields = proto3.util.newFieldList(() => []);
    PotentiallyGenerateMemoryRequest = class _PotentiallyGenerateMemoryRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.conversation = [];
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentiallyGenerateMemoryRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentiallyGenerateMemoryRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentiallyGenerateMemoryRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentiallyGenerateMemoryRequest, a, b2);
      }
    };
    PotentiallyGenerateMemoryRequest.runtime = proto3;
    PotentiallyGenerateMemoryRequest.typeName = "aiserver.v1.PotentiallyGenerateMemoryRequest";
    PotentiallyGenerateMemoryRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "git_upstream_url", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PotentiallyGenerateMemoryResponse = class _PotentiallyGenerateMemoryResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentiallyGenerateMemoryResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentiallyGenerateMemoryResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentiallyGenerateMemoryResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentiallyGenerateMemoryResponse, a, b2);
      }
    };
    PotentiallyGenerateMemoryResponse.runtime = proto3;
    PotentiallyGenerateMemoryResponse.typeName = "aiserver.v1.PotentiallyGenerateMemoryResponse";
    PotentiallyGenerateMemoryResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "saved_memory", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "knowledge_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "title", kind: "scalar", T: 9, opt: true }
    ]);
    KnowledgeBaseAddRequest = class _KnowledgeBaseAddRequest extends Message {
      constructor(data) {
        super();
        this.knowledge = "";
        this.title = "";
        this.gitOrigin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseAddRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseAddRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseAddRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseAddRequest, a, b2);
      }
    };
    KnowledgeBaseAddRequest.runtime = proto3;
    KnowledgeBaseAddRequest.typeName = "aiserver.v1.KnowledgeBaseAddRequest";
    KnowledgeBaseAddRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "knowledge",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "git_origin",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "composer_id", kind: "scalar", T: 9, opt: true }
    ]);
    KnowledgeBaseAddResponse = class _KnowledgeBaseAddResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseAddResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseAddResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseAddResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseAddResponse, a, b2);
      }
    };
    KnowledgeBaseAddResponse.runtime = proto3;
    KnowledgeBaseAddResponse.typeName = "aiserver.v1.KnowledgeBaseAddResponse";
    KnowledgeBaseAddResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    KnowledgeBaseRemoveRequest = class _KnowledgeBaseRemoveRequest extends Message {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseRemoveRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseRemoveRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseRemoveRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseRemoveRequest, a, b2);
      }
    };
    KnowledgeBaseRemoveRequest.runtime = proto3;
    KnowledgeBaseRemoveRequest.typeName = "aiserver.v1.KnowledgeBaseRemoveRequest";
    KnowledgeBaseRemoveRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    KnowledgeBaseRemoveResponse = class _KnowledgeBaseRemoveResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseRemoveResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseRemoveResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseRemoveResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseRemoveResponse, a, b2);
      }
    };
    KnowledgeBaseRemoveResponse.runtime = proto3;
    KnowledgeBaseRemoveResponse.typeName = "aiserver.v1.KnowledgeBaseRemoveResponse";
    KnowledgeBaseRemoveResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    KnowledgeBaseUpdateRequest = class _KnowledgeBaseUpdateRequest extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.knowledge = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseUpdateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseUpdateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseUpdateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseUpdateRequest, a, b2);
      }
    };
    KnowledgeBaseUpdateRequest.runtime = proto3;
    KnowledgeBaseUpdateRequest.typeName = "aiserver.v1.KnowledgeBaseUpdateRequest";
    KnowledgeBaseUpdateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "knowledge",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    KnowledgeBaseUpdateResponse = class _KnowledgeBaseUpdateResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseUpdateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseUpdateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseUpdateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseUpdateResponse, a, b2);
      }
    };
    KnowledgeBaseUpdateResponse.runtime = proto3;
    KnowledgeBaseUpdateResponse.typeName = "aiserver.v1.KnowledgeBaseUpdateResponse";
    KnowledgeBaseUpdateResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    KnowledgeBaseListRequest = class _KnowledgeBaseListRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseListRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseListRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseListRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseListRequest, a, b2);
      }
    };
    KnowledgeBaseListRequest.runtime = proto3;
    KnowledgeBaseListRequest.typeName = "aiserver.v1.KnowledgeBaseListRequest";
    KnowledgeBaseListRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "limit", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "git_origin", kind: "scalar", T: 9, opt: true }
    ]);
    KnowledgeBaseListResponse = class _KnowledgeBaseListResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.allResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseListResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseListResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseListResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseListResponse, a, b2);
      }
    };
    KnowledgeBaseListResponse.runtime = proto3;
    KnowledgeBaseListResponse.typeName = "aiserver.v1.KnowledgeBaseListResponse";
    KnowledgeBaseListResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "all_results", kind: "message", T: KnowledgeBaseListResponse_Item, repeated: true }
    ]);
    KnowledgeBaseListResponse_Item = class _KnowledgeBaseListResponse_Item extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.knowledge = "";
        this.title = "";
        this.createdAt = "";
        this.isGenerated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseListResponse_Item().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseListResponse_Item().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseListResponse_Item().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseListResponse_Item, a, b2);
      }
    };
    KnowledgeBaseListResponse_Item.runtime = proto3;
    KnowledgeBaseListResponse_Item.typeName = "aiserver.v1.KnowledgeBaseListResponse.Item";
    KnowledgeBaseListResponse_Item.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "knowledge",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "is_generated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    KnowledgeBaseGetRequest = class _KnowledgeBaseGetRequest extends Message {
      constructor(data) {
        super();
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseGetRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseGetRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseGetRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseGetRequest, a, b2);
      }
    };
    KnowledgeBaseGetRequest.runtime = proto3;
    KnowledgeBaseGetRequest.typeName = "aiserver.v1.KnowledgeBaseGetRequest";
    KnowledgeBaseGetRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    KnowledgeBaseGetResponse = class _KnowledgeBaseGetResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseGetResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseGetResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseGetResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseGetResponse, a, b2);
      }
    };
    KnowledgeBaseGetResponse.runtime = proto3;
    KnowledgeBaseGetResponse.typeName = "aiserver.v1.KnowledgeBaseGetResponse";
    KnowledgeBaseGetResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "result", kind: "message", T: KnowledgeBaseGetResponse_Item }
    ]);
    KnowledgeBaseGetResponse_Item = class _KnowledgeBaseGetResponse_Item extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.knowledge = "";
        this.title = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _KnowledgeBaseGetResponse_Item().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _KnowledgeBaseGetResponse_Item().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _KnowledgeBaseGetResponse_Item().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseGetResponse_Item, a, b2);
      }
    };
    KnowledgeBaseGetResponse_Item.runtime = proto3;
    KnowledgeBaseGetResponse_Item.typeName = "aiserver.v1.KnowledgeBaseGetResponse.Item";
    KnowledgeBaseGetResponse_Item.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "knowledge",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FetchRelevantKnowledgeForConversationRequest = class _FetchRelevantKnowledgeForConversationRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.conversation = [];
        this.taggedFilenames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FetchRelevantKnowledgeForConversationRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FetchRelevantKnowledgeForConversationRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FetchRelevantKnowledgeForConversationRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRelevantKnowledgeForConversationRequest, a, b2);
      }
    };
    FetchRelevantKnowledgeForConversationRequest.runtime = proto3;
    FetchRelevantKnowledgeForConversationRequest.typeName = "aiserver.v1.FetchRelevantKnowledgeForConversationRequest";
    FetchRelevantKnowledgeForConversationRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 3, name: "git_origin", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "limit", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "tagged_filenames", kind: "scalar", T: 9, repeated: true }
    ]);
    FetchRelevantKnowledgeForConversationResponse = class _FetchRelevantKnowledgeForConversationResponse extends Message {
      constructor(data) {
        super();
        this.knowledgeItems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FetchRelevantKnowledgeForConversationResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FetchRelevantKnowledgeForConversationResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FetchRelevantKnowledgeForConversationResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRelevantKnowledgeForConversationResponse, a, b2);
      }
    };
    FetchRelevantKnowledgeForConversationResponse.runtime = proto3;
    FetchRelevantKnowledgeForConversationResponse.typeName = "aiserver.v1.FetchRelevantKnowledgeForConversationResponse";
    FetchRelevantKnowledgeForConversationResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "knowledge_items", kind: "message", T: ConversationMessage_KnowledgeItem, repeated: true }
    ]);
    InferBackgroundComposerScriptsRequest = class _InferBackgroundComposerScriptsRequest extends Message {
      constructor(data) {
        super();
        this.commands = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InferBackgroundComposerScriptsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InferBackgroundComposerScriptsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InferBackgroundComposerScriptsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsRequest, a, b2);
      }
    };
    InferBackgroundComposerScriptsRequest.runtime = proto3;
    InferBackgroundComposerScriptsRequest.typeName = "aiserver.v1.InferBackgroundComposerScriptsRequest";
    InferBackgroundComposerScriptsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "commands", kind: "message", T: InferBackgroundComposerScriptsRequest_Command, repeated: true }
    ]);
    InferBackgroundComposerScriptsRequest_Command = class _InferBackgroundComposerScriptsRequest_Command extends Message {
      constructor(data) {
        super();
        this.command = "";
        this.timestamp = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InferBackgroundComposerScriptsRequest_Command().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InferBackgroundComposerScriptsRequest_Command().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InferBackgroundComposerScriptsRequest_Command().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsRequest_Command, a, b2);
      }
    };
    InferBackgroundComposerScriptsRequest_Command.runtime = proto3;
    InferBackgroundComposerScriptsRequest_Command.typeName = "aiserver.v1.InferBackgroundComposerScriptsRequest.Command";
    InferBackgroundComposerScriptsRequest_Command.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 3, name: "cwd", kind: "scalar", T: 9, opt: true }
    ]);
    InferBackgroundComposerScriptsResponse = class _InferBackgroundComposerScriptsResponse extends Message {
      constructor(data) {
        super();
        this.installScript = "";
        this.startScript = "";
        this.terminals = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InferBackgroundComposerScriptsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InferBackgroundComposerScriptsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InferBackgroundComposerScriptsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsResponse, a, b2);
      }
    };
    InferBackgroundComposerScriptsResponse.runtime = proto3;
    InferBackgroundComposerScriptsResponse.typeName = "aiserver.v1.InferBackgroundComposerScriptsResponse";
    InferBackgroundComposerScriptsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "install_script",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_script",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "terminals", kind: "message", T: InferBackgroundComposerScriptsResponse_Terminal, repeated: true }
    ]);
    InferBackgroundComposerScriptsResponse_Terminal = class _InferBackgroundComposerScriptsResponse_Terminal extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InferBackgroundComposerScriptsResponse_Terminal().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InferBackgroundComposerScriptsResponse_Terminal().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InferBackgroundComposerScriptsResponse_Terminal().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InferBackgroundComposerScriptsResponse_Terminal, a, b2);
      }
    };
    InferBackgroundComposerScriptsResponse_Terminal.runtime = proto3;
    InferBackgroundComposerScriptsResponse_Terminal.typeName = "aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal";
    InferBackgroundComposerScriptsResponse_Terminal.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerFeedbackLinkRequest = class _GetBackgroundComposerFeedbackLinkRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerFeedbackLinkRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerFeedbackLinkRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerFeedbackLinkRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerFeedbackLinkRequest, a, b2);
      }
    };
    GetBackgroundComposerFeedbackLinkRequest.runtime = proto3;
    GetBackgroundComposerFeedbackLinkRequest.typeName = "aiserver.v1.GetBackgroundComposerFeedbackLinkRequest";
    GetBackgroundComposerFeedbackLinkRequest.fields = proto3.util.newFieldList(() => []);
    GetBackgroundComposerFeedbackLinkResponse = class _GetBackgroundComposerFeedbackLinkResponse extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerFeedbackLinkResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerFeedbackLinkResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerFeedbackLinkResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerFeedbackLinkResponse, a, b2);
      }
    };
    GetBackgroundComposerFeedbackLinkResponse.runtime = proto3;
    GetBackgroundComposerFeedbackLinkResponse.typeName = "aiserver.v1.GetBackgroundComposerFeedbackLinkResponse";
    GetBackgroundComposerFeedbackLinkResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PullRequestResult = class _PullRequestResult extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.fullPrContents = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PullRequestResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PullRequestResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PullRequestResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestResult, a, b2);
      }
    };
    PullRequestResult.runtime = proto3;
    PullRequestResult.typeName = "aiserver.v1.PullRequestResult";
    PullRequestResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "full_pr_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    ScoredAiCodeMetadata = class _ScoredAiCodeMetadata extends Message {
      constructor(data) {
        super();
        this.fileExtension = "";
        this.linesAdded = 0;
        this.linesDeleted = 0;
        this.changeHashes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ScoredAiCodeMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ScoredAiCodeMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ScoredAiCodeMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScoredAiCodeMetadata, a, b2);
      }
    };
    ScoredAiCodeMetadata.runtime = proto3;
    ScoredAiCodeMetadata.typeName = "aiserver.v1.ScoredAiCodeMetadata";
    ScoredAiCodeMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_extension",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "lines_deleted",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "change_hashes", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "file_name", kind: "scalar", T: 9, opt: true }
    ]);
    IterativeSftInferenceConfig = class _IterativeSftInferenceConfig extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IterativeSftInferenceConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IterativeSftInferenceConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IterativeSftInferenceConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IterativeSftInferenceConfig, a, b2);
      }
    };
    IterativeSftInferenceConfig.runtime = proto3;
    IterativeSftInferenceConfig.typeName = "aiserver.v1.IterativeSftInferenceConfig";
    IterativeSftInferenceConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "temperature", kind: "scalar", T: 1, opt: true },
      { no: 2, name: "top_p", kind: "scalar", T: 1, opt: true }
    ]);
    SttConfig = class _SttConfig extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SttConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SttConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SttConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttConfig, a, b2);
      }
    };
    SttConfig.runtime = proto3;
    SttConfig.typeName = "aiserver.v1.SttConfig";
    SttConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "language", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "punctuate", kind: "scalar", T: 8, opt: true }
    ]);
    SttAudioChunk = class _SttAudioChunk extends Message {
      constructor(data) {
        super();
        this.pcm16 = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SttAudioChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SttAudioChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SttAudioChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttAudioChunk, a, b2);
      }
    };
    SttAudioChunk.runtime = proto3;
    SttAudioChunk.typeName = "aiserver.v1.SttAudioChunk";
    SttAudioChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pcm16",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    SttControl = class _SttControl extends Message {
      constructor(data) {
        super();
        this.type = SttControl_Type.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SttControl().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SttControl().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SttControl().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttControl, a, b2);
      }
    };
    SttControl.runtime = proto3;
    SttControl.typeName = "aiserver.v1.SttControl";
    SttControl.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(SttControl_Type) }
    ]);
    (function(SttControl_Type2) {
      SttControl_Type2[SttControl_Type2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SttControl_Type2[SttControl_Type2["STOP"] = 1] = "STOP";
      SttControl_Type2[SttControl_Type2["CANCEL"] = 2] = "CANCEL";
    })(SttControl_Type || (SttControl_Type = {}));
    proto3.util.setEnumType(SttControl_Type, "aiserver.v1.SttControl.Type", [
      { no: 0, name: "TYPE_UNSPECIFIED" },
      { no: 1, name: "TYPE_STOP" },
      { no: 2, name: "TYPE_CANCEL" }
    ]);
    SttClientMessage = class _SttClientMessage extends Message {
      constructor(data) {
        super();
        this.payload = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SttClientMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SttClientMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SttClientMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttClientMessage, a, b2);
      }
    };
    SttClientMessage.runtime = proto3;
    SttClientMessage.typeName = "aiserver.v1.SttClientMessage";
    SttClientMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "config", kind: "message", T: SttConfig, oneof: "payload" },
      { no: 2, name: "audio", kind: "message", T: SttAudioChunk, oneof: "payload" },
      { no: 3, name: "control", kind: "message", T: SttControl, oneof: "payload" }
    ]);
    SttServerMessage = class _SttServerMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.isFinal = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SttServerMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SttServerMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SttServerMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SttServerMessage, a, b2);
      }
    };
    SttServerMessage.runtime = proto3;
    SttServerMessage.typeName = "aiserver.v1.SttServerMessage";
    SttServerMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_final",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TranscribeAudioRequest = class _TranscribeAudioRequest extends Message {
      constructor(data) {
        super();
        this.audio = new Uint8Array(0);
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TranscribeAudioRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TranscribeAudioRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TranscribeAudioRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TranscribeAudioRequest, a, b2);
      }
    };
    TranscribeAudioRequest.runtime = proto3;
    TranscribeAudioRequest.typeName = "aiserver.v1.TranscribeAudioRequest";
    TranscribeAudioRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "audio",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "language", kind: "scalar", T: 9, opt: true }
    ]);
    TranscribeAudioResponse = class _TranscribeAudioResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.transcriptionTimeMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TranscribeAudioResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TranscribeAudioResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TranscribeAudioResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TranscribeAudioResponse, a, b2);
      }
    };
    TranscribeAudioResponse.runtime = proto3;
    TranscribeAudioResponse.typeName = "aiserver.v1.TranscribeAudioResponse";
    TranscribeAudioResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "transcription_time_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
  }
});

