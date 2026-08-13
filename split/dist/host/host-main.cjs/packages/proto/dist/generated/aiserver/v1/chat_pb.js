// ../packages/proto/dist/generated/aiserver/v1/chat_pb.js
var ChunkType, SubagentType2, StreamReplayChatRequest, StreamUnifiedChatRequestWithTools, UserRules, StreamStart, SpanContext, StreamUnifiedChatResponseWithTools, StreamUnifiedChatRequestWithToolsIdempotent, WelcomeMessage, StreamUnifiedChatResponseWithToolsIdempotent, ConversationSummaryStrategy, ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation, ConversationSummary2, ContextToRank, RankedContext, DocumentationCitation, WebCitation, WebReference, DocsReference, AiWebSearchResult, AiWebSearchResults, StatusUpdate, StatusUpdates, RerankDocumentsRequest, RerankDocumentsResponse, Document, DocumentIdsWithScores, ComposerFileDiffHistory, WorkspaceFolder, StreamUnifiedChatRequest, StreamUnifiedChatRequest_UnifiedMode, StreamUnifiedChatRequest_ThinkingLevel, StreamUnifiedChatRequest_RedDiff, StreamUnifiedChatRequest_RecentEdits, StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo, StreamUnifiedChatRequest_RecentEdits_FileInfo, StreamUnifiedChatRequest_CodeSearchResult, StreamUnifiedChatRequest_FullFileCmdKOptions, StreamUnifiedChatRequest_CurrentPlan, ContextPiece, ContextPieceUpdate, StreamUnifiedChatResponse, StreamUnifiedChatResponse_UsedCode, StreamUnifiedChatResponse_ChunkIdentity, StreamUnifiedChatResponse_FinalToolResult, StreamUnifiedChatResponse_ImageDescription, ContextWindowStatus, StarsFeedbackRequest, ConversationSummaryStarter, ServiceStatusUpdate, SymbolLink, FileLink, RedDiff, ConversationMessageHeader, DiffFile, ViewableCommitProps, ViewablePRProps, ViewableDiffProps, ViewableGitContext, ConversationMessage, ConversationMessage_MessageType, ConversationMessage_ThinkingStyle, ConversationMessage_CodeChunk, ConversationMessage_CodeChunk_Intent, ConversationMessage_CodeChunk_SummarizationStrategy, ConversationMessage_CodeChunk_CodeChunkGitContext, ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo, ConversationMessage_ToolResult, ConversationMessage_MultiRangeCodeChunk, ConversationMessage_MultiRangeCodeChunk_RangeWithPriority, ConversationMessage_NotepadContext, ConversationMessage_ComposerContext, ConversationMessage_EditLocation, ConversationMessage_EditTrailContext, ConversationMessage_ApproximateLintError, ConversationMessage_Lints, ConversationMessage_RecentLocation, ConversationMessage_RenderedDiff, ConversationMessage_HumanChange, ConversationMessage_Thinking, ConversationMessage_DiffSinceLastApply, ConversationMessage_DeletedFile, ConversationMessage_KnowledgeItem, ConversationMessage_DocumentationSelection, ConversationMessage_IdeEditorsState, ConversationMessage_IdeEditorsState_File, ConversationMessage_PlanUpdate, ConversationMessage_SimulatedMessageMetadata, ConversationMessage_McpDescriptor, ConversationMessage_McpDescriptor_Tool, CurrentFileLocationData, SearchInfo, SearchFileInfo, FolderInfo, FolderFileInfo, InterpreterResult, SimpleFileDiff, SimpleFileDiff_Chunk, Commit, PullRequest, SuggestedCodeBlock, UserResponseToSuggestedCodeBlock, UserResponseToSuggestedCodeBlock_UserResponseType, ContextRerankingCandidateFile, ComposerFileDiff, ComposerFileDiff_Editor, ComposerFileDiff_ChunkDiff, DiffHistoryData, WarmStreamUnifiedChatWithToolsResponse, CodeChunkContextInclusionInfoV2, CodeChunkContextInclusionInfoV2_Intent, CodeChunkContextInclusionInfoV2_InclusionType, GetPromptDryRunResponse, GetPromptDryRunResponse_TokenCount, CodeChunkContextInclusionInfo, CodeChunkContextInclusionInfo_InclusionType, CodeChunkContextInclusionInfo_Intent, CodeChunkContextInclusionInfo_TokenCount, SubagentReturnCall, SubagentInfo, DeepSearchSubagentParams, DeepSearchSubagentReturnValue, DeepSearchSubagentReturnValue_ContextItem, FixLintsSubagentParams, FixLintsSubagentReturnValue, TaskSubagentParams, TaskSubagentReturnValue, SpecSubagentParams, SpecSubagentReturnValue, StringReplacement, ProjectLayout, ProjectLayoutDirectoryContent, ProjectLayoutDirectory, ProjectLayoutFile, ConvertOALToNALRequest, ConvertOALToNALResponse;
var init_chat_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/chat_pb.js"() {
    "use strict";
    init_esm();
    init_tools_pb();
    init_utils_pb();
    init_docs_pb();
    init_repository_pb();
    init_composer_pb();
    init_agent_pb();
    init_request_context_exec_pb();
    init_selected_context_pb();
    init_shadow_workspace_pb();
    (function(ChunkType2) {
      ChunkType2[ChunkType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ChunkType2[ChunkType2["CODEBASE"] = 1] = "CODEBASE";
      ChunkType2[ChunkType2["LONG_FILE"] = 2] = "LONG_FILE";
      ChunkType2[ChunkType2["DOCS"] = 3] = "DOCS";
    })(ChunkType || (ChunkType = {}));
    proto3.util.setEnumType(ChunkType, "aiserver.v1.ChunkType", [
      { no: 0, name: "CHUNK_TYPE_UNSPECIFIED" },
      { no: 1, name: "CHUNK_TYPE_CODEBASE" },
      { no: 2, name: "CHUNK_TYPE_LONG_FILE" },
      { no: 3, name: "CHUNK_TYPE_DOCS" }
    ]);
    (function(SubagentType3) {
      SubagentType3[SubagentType3["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SubagentType3[SubagentType3["DEEP_SEARCH"] = 1] = "DEEP_SEARCH";
      SubagentType3[SubagentType3["FIX_LINTS"] = 2] = "FIX_LINTS";
      SubagentType3[SubagentType3["TASK"] = 3] = "TASK";
      SubagentType3[SubagentType3["SPEC"] = 4] = "SPEC";
    })(SubagentType2 || (SubagentType2 = {}));
    proto3.util.setEnumType(SubagentType2, "aiserver.v1.SubagentType", [
      { no: 0, name: "SUBAGENT_TYPE_UNSPECIFIED" },
      { no: 1, name: "SUBAGENT_TYPE_DEEP_SEARCH" },
      { no: 2, name: "SUBAGENT_TYPE_FIX_LINTS" },
      { no: 3, name: "SUBAGENT_TYPE_TASK" },
      { no: 4, name: "SUBAGENT_TYPE_SPEC" }
    ]);
    StreamReplayChatRequest = class _StreamReplayChatRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamReplayChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamReplayChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamReplayChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamReplayChatRequest, a, b2);
      }
    };
    StreamReplayChatRequest.runtime = proto3;
    StreamReplayChatRequest.typeName = "aiserver.v1.StreamReplayChatRequest";
    StreamReplayChatRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "tokens_per_second", kind: "scalar", T: 1, opt: true }
    ]);
    StreamUnifiedChatRequestWithTools = class _StreamUnifiedChatRequestWithTools extends Message {
      constructor(data) {
        super();
        this.request = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequestWithTools().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequestWithTools().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequestWithTools().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequestWithTools, a, b2);
      }
    };
    StreamUnifiedChatRequestWithTools.runtime = proto3;
    StreamUnifiedChatRequestWithTools.typeName = "aiserver.v1.StreamUnifiedChatRequestWithTools";
    StreamUnifiedChatRequestWithTools.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "stream_unified_chat_request", kind: "message", T: StreamUnifiedChatRequest, oneof: "request" },
      { no: 2, name: "client_side_tool_v2_result", kind: "message", T: ClientSideToolV2Result, oneof: "request" }
    ]);
    UserRules = class _UserRules extends Message {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserRules().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserRules().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserRules().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserRules, a, b2);
      }
    };
    UserRules.runtime = proto3;
    UserRules.typeName = "aiserver.v1.UserRules";
    UserRules.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rules", kind: "message", T: ConversationMessage_KnowledgeItem, repeated: true }
    ]);
    StreamStart = class _StreamStart extends Message {
      constructor(data) {
        super();
        this.padding = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamStart().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamStart().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamStart().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamStart, a, b2);
      }
    };
    StreamStart.runtime = proto3;
    StreamStart.typeName = "aiserver.v1.StreamStart";
    StreamStart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "padding",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SpanContext = class _SpanContext extends Message {
      constructor(data) {
        super();
        this.traceId = "";
        this.spanId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpanContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpanContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpanContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanContext, a, b2);
      }
    };
    SpanContext.runtime = proto3;
    SpanContext.typeName = "aiserver.v1.SpanContext";
    SpanContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "trace_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "trace_flags", kind: "scalar", T: 13, opt: true },
      { no: 4, name: "trace_state", kind: "scalar", T: 9, opt: true }
    ]);
    StreamUnifiedChatResponseWithTools = class _StreamUnifiedChatResponseWithTools extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponseWithTools().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponseWithTools().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponseWithTools().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponseWithTools, a, b2);
      }
    };
    StreamUnifiedChatResponseWithTools.runtime = proto3;
    StreamUnifiedChatResponseWithTools.typeName = "aiserver.v1.StreamUnifiedChatResponseWithTools";
    StreamUnifiedChatResponseWithTools.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "client_side_tool_v2_call", kind: "message", T: ClientSideToolV2Call, oneof: "response" },
      { no: 2, name: "stream_unified_chat_response", kind: "message", T: StreamUnifiedChatResponse, oneof: "response" },
      { no: 3, name: "conversation_summary", kind: "message", T: ConversationSummary2, oneof: "response" },
      { no: 4, name: "user_rules", kind: "message", T: UserRules, oneof: "response" },
      { no: 5, name: "stream_start", kind: "message", T: StreamStart, oneof: "response" },
      { no: 6, name: "tracing_context", kind: "message", T: SpanContext, opt: true },
      {
        no: 7,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamUnifiedChatRequestWithToolsIdempotent = class _StreamUnifiedChatRequestWithToolsIdempotent extends Message {
      constructor(data) {
        super();
        this.request = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequestWithToolsIdempotent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequestWithToolsIdempotent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequestWithToolsIdempotent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequestWithToolsIdempotent, a, b2);
      }
    };
    StreamUnifiedChatRequestWithToolsIdempotent.runtime = proto3;
    StreamUnifiedChatRequestWithToolsIdempotent.typeName = "aiserver.v1.StreamUnifiedChatRequestWithToolsIdempotent";
    StreamUnifiedChatRequestWithToolsIdempotent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "client_chunk", kind: "message", T: StreamUnifiedChatRequestWithTools, oneof: "request" },
      { no: 2, name: "abort", kind: "message", T: Empty, oneof: "request" },
      { no: 3, name: "close", kind: "message", T: Empty, oneof: "request" },
      { no: 4, name: "idempotency_key", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "seqno", kind: "scalar", T: 13, opt: true }
    ]);
    WelcomeMessage = class _WelcomeMessage extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.isDegradedMode = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WelcomeMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WelcomeMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WelcomeMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WelcomeMessage, a, b2);
      }
    };
    WelcomeMessage.runtime = proto3;
    WelcomeMessage.typeName = "aiserver.v1.WelcomeMessage";
    WelcomeMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_degraded_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StreamUnifiedChatResponseWithToolsIdempotent = class _StreamUnifiedChatResponseWithToolsIdempotent extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponseWithToolsIdempotent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponseWithToolsIdempotent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponseWithToolsIdempotent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponseWithToolsIdempotent, a, b2);
      }
    };
    StreamUnifiedChatResponseWithToolsIdempotent.runtime = proto3;
    StreamUnifiedChatResponseWithToolsIdempotent.typeName = "aiserver.v1.StreamUnifiedChatResponseWithToolsIdempotent";
    StreamUnifiedChatResponseWithToolsIdempotent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "server_chunk", kind: "message", T: StreamUnifiedChatResponseWithTools, oneof: "response" },
      { no: 3, name: "welcome_message", kind: "message", T: WelcomeMessage, oneof: "response" },
      { no: 4, name: "seqno_ack", kind: "scalar", T: 13, oneof: "response" }
    ]);
    ConversationSummaryStrategy = class _ConversationSummaryStrategy extends Message {
      constructor(data) {
        super();
        this.strategy = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummaryStrategy().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummaryStrategy().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummaryStrategy().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummaryStrategy, a, b2);
      }
    };
    ConversationSummaryStrategy.runtime = proto3;
    ConversationSummaryStrategy.typeName = "aiserver.v1.ConversationSummaryStrategy";
    ConversationSummaryStrategy.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "plain_text_summary", kind: "scalar", T: 9, oneof: "strategy" },
      { no: 2, name: "arbitrary_summary_plus_tool_result_truncation", kind: "message", T: ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation, oneof: "strategy" }
    ]);
    ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation = class _ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation extends Message {
      constructor(data) {
        super();
        this.toolResultTruncationLength = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation, a, b2);
      }
    };
    ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation.runtime = proto3;
    ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation.typeName = "aiserver.v1.ConversationSummaryStrategy.ArbitrarySummaryPlusToolResultTruncation";
    ConversationSummaryStrategy_ArbitrarySummaryPlusToolResultTruncation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "arbitrary_summary", kind: "message", T: ConversationSummary2 },
      {
        no: 2,
        name: "tool_result_truncation_length",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ConversationSummary2 = class _ConversationSummary extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.truncationLastBubbleIdInclusive = "";
        this.clientShouldStartSendingFromInclusiveBubbleId = "";
        this.previousConversationSummaryBubbleId = "";
        this.includesToolResults = false;
        this.strategy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummary().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummary().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummary().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummary, a, b2);
      }
    };
    ConversationSummary2.runtime = proto3;
    ConversationSummary2.typeName = "aiserver.v1.ConversationSummary";
    ConversationSummary2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "truncation_last_bubble_id_inclusive",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "client_should_start_sending_from_inclusive_bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "previous_conversation_summary_bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "includes_tool_results",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "strategy",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextToRank = class _ContextToRank extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextToRank().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextToRank().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextToRank().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextToRank, a, b2);
      }
    };
    ContextToRank.runtime = proto3;
    ContextToRank.typeName = "aiserver.v1.ContextToRank";
    ContextToRank.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "line_range", kind: "message", T: LineRange, opt: true },
      { no: 4, name: "code_block", kind: "message", T: CodeBlock, opt: true }
    ]);
    RankedContext = class _RankedContext extends Message {
      constructor(data) {
        super();
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RankedContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RankedContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RankedContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RankedContext, a, b2);
      }
    };
    RankedContext.runtime = proto3;
    RankedContext.typeName = "aiserver.v1.RankedContext";
    RankedContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context", kind: "message", T: ContextToRank },
      {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    DocumentationCitation = class _DocumentationCitation extends Message {
      constructor(data) {
        super();
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationCitation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationCitation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationCitation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationCitation, a, b2);
      }
    };
    DocumentationCitation.runtime = proto3;
    DocumentationCitation.typeName = "aiserver.v1.DocumentationCitation";
    DocumentationCitation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunks", kind: "message", T: DocumentationChunk, repeated: true }
    ]);
    WebCitation = class _WebCitation extends Message {
      constructor(data) {
        super();
        this.references = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebCitation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebCitation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebCitation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebCitation, a, b2);
      }
    };
    WebCitation.runtime = proto3;
    WebCitation.typeName = "aiserver.v1.WebCitation";
    WebCitation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "references", kind: "message", T: WebReference, repeated: true }
    ]);
    WebReference = class _WebReference extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebReference, a, b2);
      }
    };
    WebReference.runtime = proto3;
    WebReference.typeName = "aiserver.v1.WebReference";
    WebReference.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DocsReference = class _DocsReference extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocsReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocsReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocsReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocsReference, a, b2);
      }
    };
    DocsReference.runtime = proto3;
    DocsReference.typeName = "aiserver.v1.DocsReference";
    DocsReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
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
        name: "chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AiWebSearchResult = class _AiWebSearchResult extends Message {
      constructor(data) {
        super();
        this.content = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiWebSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiWebSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiWebSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiWebSearchResult, a, b2);
      }
    };
    AiWebSearchResult.runtime = proto3;
    AiWebSearchResult.typeName = "aiserver.v1.AiWebSearchResult";
    AiWebSearchResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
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
      }
    ]);
    AiWebSearchResults = class _AiWebSearchResults extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AiWebSearchResults().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AiWebSearchResults().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AiWebSearchResults().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiWebSearchResults, a, b2);
      }
    };
    AiWebSearchResults.runtime = proto3;
    AiWebSearchResults.typeName = "aiserver.v1.AiWebSearchResults";
    AiWebSearchResults.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: AiWebSearchResult, repeated: true }
    ]);
    StatusUpdate = class _StatusUpdate extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StatusUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StatusUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StatusUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StatusUpdate, a, b2);
      }
    };
    StatusUpdate.runtime = proto3;
    StatusUpdate.typeName = "aiserver.v1.StatusUpdate";
    StatusUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "metadata", kind: "scalar", T: 9, opt: true }
    ]);
    StatusUpdates = class _StatusUpdates extends Message {
      constructor(data) {
        super();
        this.updates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StatusUpdates().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StatusUpdates().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StatusUpdates().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StatusUpdates, a, b2);
      }
    };
    StatusUpdates.runtime = proto3;
    StatusUpdates.typeName = "aiserver.v1.StatusUpdates";
    StatusUpdates.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "updates", kind: "message", T: StatusUpdate, repeated: true }
    ]);
    RerankDocumentsRequest = class _RerankDocumentsRequest extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.documents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RerankDocumentsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RerankDocumentsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RerankDocumentsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankDocumentsRequest, a, b2);
      }
    };
    RerankDocumentsRequest.runtime = proto3;
    RerankDocumentsRequest.typeName = "aiserver.v1.RerankDocumentsRequest";
    RerankDocumentsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "documents", kind: "message", T: Document, repeated: true }
    ]);
    RerankDocumentsResponse = class _RerankDocumentsResponse extends Message {
      constructor(data) {
        super();
        this.documents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RerankDocumentsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RerankDocumentsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RerankDocumentsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankDocumentsResponse, a, b2);
      }
    };
    RerankDocumentsResponse.runtime = proto3;
    RerankDocumentsResponse.typeName = "aiserver.v1.RerankDocumentsResponse";
    RerankDocumentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "documents", kind: "message", T: DocumentIdsWithScores, repeated: true }
    ]);
    Document = class _Document extends Message {
      constructor(data) {
        super();
        this.content = "";
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Document().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Document().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Document().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Document, a, b2);
      }
    };
    Document.runtime = proto3;
    Document.typeName = "aiserver.v1.Document";
    Document.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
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
      }
    ]);
    DocumentIdsWithScores = class _DocumentIdsWithScores extends Message {
      constructor(data) {
        super();
        this.documentId = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentIdsWithScores().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentIdsWithScores().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentIdsWithScores().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentIdsWithScores, a, b2);
      }
    };
    DocumentIdsWithScores.runtime = proto3;
    DocumentIdsWithScores.typeName = "aiserver.v1.DocumentIdsWithScores";
    DocumentIdsWithScores.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "document_id",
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
      }
    ]);
    ComposerFileDiffHistory = class _ComposerFileDiffHistory extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.diffHistory = [];
        this.diffHistoryTimestamps = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerFileDiffHistory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerFileDiffHistory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerFileDiffHistory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerFileDiffHistory, a, b2);
      }
    };
    ComposerFileDiffHistory.runtime = proto3;
    ComposerFileDiffHistory.typeName = "aiserver.v1.ComposerFileDiffHistory";
    ComposerFileDiffHistory.fields = proto3.util.newFieldList(() => [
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
    WorkspaceFolder = class _WorkspaceFolder extends Message {
      constructor(data) {
        super();
        this.uri = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WorkspaceFolder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WorkspaceFolder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WorkspaceFolder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkspaceFolder, a, b2);
      }
    };
    WorkspaceFolder.runtime = proto3;
    WorkspaceFolder.typeName = "aiserver.v1.WorkspaceFolder";
    WorkspaceFolder.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uri",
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
      }
    ]);
    StreamUnifiedChatRequest = class _StreamUnifiedChatRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.fullConversationHeadersOnly = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.diffsForCompressingFiles = [];
        this.multiFileLinterErrors = [];
        this.fileDiffHistories = [];
        this.quotes = [];
        this.additionalRankedContext = [];
        this.isChat = false;
        this.conversationId = "";
        this.replyingToRequestId = "";
        this.repositoryInfoShouldQueryStaging = false;
        this.repositoryInfoShouldQueryProd = false;
        this.repoQueryAuthToken = "";
        this.isAgentic = false;
        this.supportedTools = [];
        this.enableYoloMode = false;
        this.yoloPrompt = "";
        this.useUnifiedChatPrompt = false;
        this.mcpTools = [];
        this.isHeadless = false;
        this.isBackgroundComposer = false;
        this.toolsRequiringAcceptedReturn = [];
        this.projectLayouts = [];
        this.supportsGitIndex = false;
        this.forceIsNotDev = false;
        this.allowServerSideSemanticSearch = false;
        this.workspaceFolders = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest, a, b2);
      }
    };
    StreamUnifiedChatRequest.runtime = proto3;
    StreamUnifiedChatRequest.typeName = "aiserver.v1.StreamUnifiedChatRequest";
    StreamUnifiedChatRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 30, name: "full_conversation_headers_only", kind: "message", T: ConversationMessageHeader, repeated: true },
      { no: 2, name: "allow_long_file_scan", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 4, name: "can_handle_filenames_after_language_ids", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "model_details", kind: "message", T: ModelDetails },
      { no: 6, name: "linter_errors", kind: "message", T: LinterErrors },
      { no: 7, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 8, name: "use_web", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "external_links", kind: "message", T: ComposerExternalLink, repeated: true },
      { no: 10, name: "project_context", kind: "message", T: ConversationMessage, opt: true },
      { no: 11, name: "diffs_for_compressing_files", kind: "message", T: StreamUnifiedChatRequest_RedDiff, repeated: true },
      { no: 12, name: "compress_edits", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "should_cache", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "multi_file_linter_errors", kind: "message", T: LinterErrors, repeated: true },
      { no: 15, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 16, name: "recent_edits", kind: "message", T: StreamUnifiedChatRequest_RecentEdits, opt: true },
      { no: 17, name: "use_reference_composer_diff_prompt", kind: "scalar", T: 8, opt: true },
      { no: 18, name: "file_diff_histories", kind: "message", T: ComposerFileDiffHistory, repeated: true },
      { no: 19, name: "use_new_compression_scheme", kind: "scalar", T: 8, opt: true },
      { no: 21, name: "quotes", kind: "message", T: ChatQuote, repeated: true },
      { no: 20, name: "additional_ranked_context", kind: "message", T: RankedContext, repeated: true },
      {
        no: 22,
        name: "is_chat",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 23,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 72,
        name: "replying_to_request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 24, name: "repository_info", kind: "message", T: RepositoryInfo },
      {
        no: 25,
        name: "repository_info_should_query_staging",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 39,
        name: "repository_info_should_query_prod",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 52, name: "query_only_repo_access", kind: "message", T: QueryOnlyRepoAccess },
      {
        no: 44,
        name: "repo_query_auth_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 26, name: "environment_info", kind: "message", T: EnvironmentInfo },
      {
        no: 27,
        name: "is_agentic",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 28, name: "conversation_summary", kind: "message", T: ConversationSummary2, opt: true },
      { no: 29, name: "supported_tools", kind: "enum", T: proto3.getEnumType(ClientSideToolV2), repeated: true },
      {
        no: 31,
        name: "enable_yolo_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 32,
        name: "yolo_prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 33,
        name: "use_unified_chat_prompt",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 34, name: "mcp_tools", kind: "message", T: MCPParams_Tool, repeated: true },
      { no: 35, name: "use_full_inputs_context", kind: "scalar", T: 8, opt: true },
      { no: 36, name: "is_resume", kind: "scalar", T: 8, opt: true },
      { no: 37, name: "allow_model_fallbacks", kind: "scalar", T: 8, opt: true },
      { no: 38, name: "number_of_times_shown_fallback_model_warning", kind: "scalar", T: 5, opt: true },
      { no: 40, name: "context_bank_session_id", kind: "scalar", T: 9, opt: true },
      { no: 41, name: "context_bank_version", kind: "scalar", T: 5, opt: true },
      { no: 43, name: "context_bank_encryption_key", kind: "scalar", T: 12, opt: true },
      {
        no: 45,
        name: "is_headless",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 68,
        name: "is_background_composer",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 42, name: "uses_codebase_results", kind: "message", T: StreamUnifiedChatRequest_CodeSearchResult, opt: true },
      { no: 46, name: "unified_mode", kind: "enum", T: proto3.getEnumType(StreamUnifiedChatRequest_UnifiedMode), opt: true },
      { no: 47, name: "tools_requiring_accepted_return", kind: "enum", T: proto3.getEnumType(ClientSideToolV2), repeated: true },
      { no: 48, name: "should_disable_tools", kind: "scalar", T: 8, opt: true },
      { no: 49, name: "thinking_level", kind: "enum", T: proto3.getEnumType(StreamUnifiedChatRequest_ThinkingLevel), opt: true },
      { no: 50, name: "should_use_chat_prompt", kind: "scalar", T: 8, opt: true },
      { no: 55, name: "background_composer_id", kind: "scalar", T: 9, opt: true },
      { no: 51, name: "uses_rules", kind: "scalar", T: 8, opt: true },
      { no: 53, name: "mode_uses_auto_apply", kind: "scalar", T: 8, opt: true },
      { no: 54, name: "unified_mode_name", kind: "scalar", T: 9, opt: true },
      { no: 56, name: "use_generate_rules_prompt", kind: "scalar", T: 8, opt: true },
      { no: 57, name: "edit_tool_supports_search_and_replace", kind: "scalar", T: 8, opt: true },
      { no: 58, name: "project_layouts", kind: "message", T: ProjectLayout, repeated: true },
      { no: 59, name: "repository_name_if_unindexed", kind: "scalar", T: 9, opt: true },
      { no: 60, name: "indexing_progress", kind: "scalar", T: 1, opt: true },
      { no: 61, name: "full_file_cmd_k_options", kind: "message", T: StreamUnifiedChatRequest_FullFileCmdKOptions, opt: true },
      { no: 62, name: "indexing_phase_if_unindexed", kind: "scalar", T: 9, opt: true },
      { no: 63, name: "use_knowledge_base_prompt", kind: "scalar", T: 8, opt: true },
      { no: 64, name: "indexing_num_files_if_unindexed", kind: "scalar", T: 5, opt: true },
      { no: 66, name: "subagent_info", kind: "message", T: SubagentInfo, opt: true },
      {
        no: 67,
        name: "supports_git_index",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 69,
        name: "force_is_not_dev",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 70, name: "disable_edit_file_timeout", kind: "scalar", T: 8, opt: true },
      { no: 71, name: "should_attach_linter_errors", kind: "scalar", T: 8, opt: true },
      { no: 73, name: "should_speculatively_route_gpt5", kind: "scalar", T: 8, opt: true },
      { no: 74, name: "force_terminal_hanging_detection", kind: "scalar", T: 8, opt: true },
      { no: 75, name: "force_summarization", kind: "scalar", T: 8, opt: true },
      { no: 76, name: "is_quick_search_query", kind: "scalar", T: 8, opt: true },
      { no: 77, name: "is_spec_mode", kind: "scalar", T: 8, opt: true },
      {
        no: 78,
        name: "allow_server_side_semantic_search",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 79, name: "speculative_summarization_encryption_key", kind: "scalar", T: 12, opt: true },
      { no: 81, name: "workspace_folders", kind: "message", T: WorkspaceFolder, repeated: true },
      { no: 82, name: "does_readfile_support_images", kind: "scalar", T: 8, opt: true },
      { no: 83, name: "sandboxing_support_enabled", kind: "scalar", T: 8, opt: true },
      { no: 84, name: "custom_planning_instructions", kind: "scalar", T: 9, opt: true },
      { no: 85, name: "enable_terminal_file_persistence", kind: "scalar", T: 8, opt: true },
      { no: 86, name: "terminals_folder", kind: "scalar", T: 9, opt: true },
      { no: 93, name: "agent_transcripts_folder", kind: "scalar", T: 9, opt: true },
      { no: 87, name: "agent_notes_folder", kind: "scalar", T: 9, opt: true },
      { no: 88, name: "agent_tools_folder", kind: "scalar", T: 9, opt: true },
      { no: 89, name: "current_plan", kind: "message", T: StreamUnifiedChatRequest_CurrentPlan, opt: true },
      { no: 90, name: "has_mcp_descriptors", kind: "scalar", T: 8, opt: true },
      { no: 91, name: "best_of_n_group_id", kind: "scalar", T: 9, opt: true },
      { no: 92, name: "try_use_best_of_n_promotion", kind: "scalar", T: 8, opt: true }
    ]);
    (function(StreamUnifiedChatRequest_UnifiedMode2) {
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["CHAT"] = 1] = "CHAT";
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["AGENT"] = 2] = "AGENT";
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["EDIT"] = 3] = "EDIT";
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["CUSTOM"] = 4] = "CUSTOM";
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["PLAN"] = 5] = "PLAN";
      StreamUnifiedChatRequest_UnifiedMode2[StreamUnifiedChatRequest_UnifiedMode2["DEBUG"] = 6] = "DEBUG";
    })(StreamUnifiedChatRequest_UnifiedMode || (StreamUnifiedChatRequest_UnifiedMode = {}));
    proto3.util.setEnumType(StreamUnifiedChatRequest_UnifiedMode, "aiserver.v1.StreamUnifiedChatRequest.UnifiedMode", [
      { no: 0, name: "UNIFIED_MODE_UNSPECIFIED" },
      { no: 1, name: "UNIFIED_MODE_CHAT" },
      { no: 2, name: "UNIFIED_MODE_AGENT" },
      { no: 3, name: "UNIFIED_MODE_EDIT" },
      { no: 4, name: "UNIFIED_MODE_CUSTOM" },
      { no: 5, name: "UNIFIED_MODE_PLAN" },
      { no: 6, name: "UNIFIED_MODE_DEBUG" }
    ]);
    (function(StreamUnifiedChatRequest_ThinkingLevel2) {
      StreamUnifiedChatRequest_ThinkingLevel2[StreamUnifiedChatRequest_ThinkingLevel2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StreamUnifiedChatRequest_ThinkingLevel2[StreamUnifiedChatRequest_ThinkingLevel2["MEDIUM"] = 1] = "MEDIUM";
      StreamUnifiedChatRequest_ThinkingLevel2[StreamUnifiedChatRequest_ThinkingLevel2["HIGH"] = 2] = "HIGH";
    })(StreamUnifiedChatRequest_ThinkingLevel || (StreamUnifiedChatRequest_ThinkingLevel = {}));
    proto3.util.setEnumType(StreamUnifiedChatRequest_ThinkingLevel, "aiserver.v1.StreamUnifiedChatRequest.ThinkingLevel", [
      { no: 0, name: "THINKING_LEVEL_UNSPECIFIED" },
      { no: 1, name: "THINKING_LEVEL_MEDIUM" },
      { no: 2, name: "THINKING_LEVEL_HIGH" }
    ]);
    StreamUnifiedChatRequest_RedDiff = class _StreamUnifiedChatRequest_RedDiff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.redRanges = [];
        this.redRangesReversed = [];
        this.startHash = "";
        this.endHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RedDiff, a, b2);
      }
    };
    StreamUnifiedChatRequest_RedDiff.runtime = proto3;
    StreamUnifiedChatRequest_RedDiff.typeName = "aiserver.v1.StreamUnifiedChatRequest.RedDiff";
    StreamUnifiedChatRequest_RedDiff.fields = proto3.util.newFieldList(() => [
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
    StreamUnifiedChatRequest_RecentEdits = class _StreamUnifiedChatRequest_RecentEdits extends Message {
      constructor(data) {
        super();
        this.codeBlockInfo = [];
        this.finalFileValues = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RecentEdits, a, b2);
      }
    };
    StreamUnifiedChatRequest_RecentEdits.runtime = proto3;
    StreamUnifiedChatRequest_RecentEdits.typeName = "aiserver.v1.StreamUnifiedChatRequest.RecentEdits";
    StreamUnifiedChatRequest_RecentEdits.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_block_info", kind: "message", T: StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo, repeated: true },
      { no: 2, name: "final_file_values", kind: "message", T: StreamUnifiedChatRequest_RecentEdits_FileInfo, repeated: true },
      { no: 3, name: "edits_belong_to_composer_generation_uuid", kind: "scalar", T: 9, opt: true }
    ]);
    StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo = class _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo, a, b2);
      }
    };
    StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo.runtime = proto3;
    StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo.typeName = "aiserver.v1.StreamUnifiedChatRequest.RecentEdits.CodeBlockInfo";
    StreamUnifiedChatRequest_RecentEdits_CodeBlockInfo.fields = proto3.util.newFieldList(() => [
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
    StreamUnifiedChatRequest_RecentEdits_FileInfo = class _StreamUnifiedChatRequest_RecentEdits_FileInfo extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_FileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_FileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_RecentEdits_FileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_RecentEdits_FileInfo, a, b2);
      }
    };
    StreamUnifiedChatRequest_RecentEdits_FileInfo.runtime = proto3;
    StreamUnifiedChatRequest_RecentEdits_FileInfo.typeName = "aiserver.v1.StreamUnifiedChatRequest.RecentEdits.FileInfo";
    StreamUnifiedChatRequest_RecentEdits_FileInfo.fields = proto3.util.newFieldList(() => [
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
    StreamUnifiedChatRequest_CodeSearchResult = class _StreamUnifiedChatRequest_CodeSearchResult extends Message {
      constructor(data) {
        super();
        this.results = [];
        this.allFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_CodeSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_CodeSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_CodeSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_CodeSearchResult, a, b2);
      }
    };
    StreamUnifiedChatRequest_CodeSearchResult.runtime = proto3;
    StreamUnifiedChatRequest_CodeSearchResult.typeName = "aiserver.v1.StreamUnifiedChatRequest.CodeSearchResult";
    StreamUnifiedChatRequest_CodeSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: CodeResult, repeated: true },
      { no: 2, name: "all_files", kind: "message", T: File2, repeated: true }
    ]);
    StreamUnifiedChatRequest_FullFileCmdKOptions = class _StreamUnifiedChatRequest_FullFileCmdKOptions extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_FullFileCmdKOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_FullFileCmdKOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_FullFileCmdKOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_FullFileCmdKOptions, a, b2);
      }
    };
    StreamUnifiedChatRequest_FullFileCmdKOptions.runtime = proto3;
    StreamUnifiedChatRequest_FullFileCmdKOptions.typeName = "aiserver.v1.StreamUnifiedChatRequest.FullFileCmdKOptions";
    StreamUnifiedChatRequest_FullFileCmdKOptions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamUnifiedChatRequest_CurrentPlan = class _StreamUnifiedChatRequest_CurrentPlan extends Message {
      constructor(data) {
        super();
        this.content = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatRequest_CurrentPlan().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatRequest_CurrentPlan().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatRequest_CurrentPlan().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatRequest_CurrentPlan, a, b2);
      }
    };
    StreamUnifiedChatRequest_CurrentPlan.runtime = proto3;
    StreamUnifiedChatRequest_CurrentPlan.typeName = "aiserver.v1.StreamUnifiedChatRequest.CurrentPlan";
    StreamUnifiedChatRequest_CurrentPlan.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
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
      }
    ]);
    ContextPiece = class _ContextPiece extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.content = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextPiece().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextPiece().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextPiece().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextPiece, a, b2);
      }
    };
    ContextPiece.runtime = proto3;
    ContextPiece.typeName = "aiserver.v1.ContextPiece";
    ContextPiece.fields = proto3.util.newFieldList(() => [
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
      },
      {
        no: 3,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    ContextPieceUpdate = class _ContextPieceUpdate extends Message {
      constructor(data) {
        super();
        this.pieces = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextPieceUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextPieceUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextPieceUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextPieceUpdate, a, b2);
      }
    };
    ContextPieceUpdate.runtime = proto3;
    ContextPieceUpdate.typeName = "aiserver.v1.ContextPieceUpdate";
    ContextPieceUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pieces", kind: "message", T: ContextPiece, repeated: true }
    ]);
    StreamUnifiedChatResponse = class _StreamUnifiedChatResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse, a, b2);
      }
    };
    StreamUnifiedChatResponse.runtime = proto3;
    StreamUnifiedChatResponse.typeName = "aiserver.v1.StreamUnifiedChatResponse";
    StreamUnifiedChatResponse.fields = proto3.util.newFieldList(() => [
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
      { no: 8, name: "chunk_identity", kind: "message", T: StreamUnifiedChatResponse_ChunkIdentity, opt: true },
      { no: 9, name: "docs_reference", kind: "message", T: DocsReference, opt: true },
      { no: 11, name: "web_citation", kind: "message", T: WebCitation, opt: true },
      { no: 33, name: "ai_web_search_results", kind: "message", T: AiWebSearchResults, opt: true },
      { no: 12, name: "status_updates", kind: "message", T: StatusUpdates, opt: true },
      { no: 13, name: "tool_call", kind: "message", T: StreamedBackToolCall, opt: true },
      { no: 36, name: "tool_call_v2", kind: "message", T: StreamedBackToolCallV2, opt: true },
      { no: 14, name: "should_break_ai_message", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "partial_tool_call", kind: "message", T: StreamedBackPartialToolCall, opt: true },
      { no: 16, name: "final_tool_result", kind: "message", T: StreamUnifiedChatResponse_FinalToolResult, opt: true },
      { no: 17, name: "symbol_link", kind: "message", T: SymbolLink, opt: true },
      { no: 19, name: "file_link", kind: "message", T: FileLink, opt: true },
      { no: 18, name: "conversation_summary", kind: "message", T: ConversationSummary2, opt: true },
      { no: 20, name: "service_status_update", kind: "message", T: ServiceStatusUpdate, opt: true },
      { no: 21, name: "viewable_git_context", kind: "message", T: ViewableGitContext, opt: true },
      { no: 23, name: "context_piece_update", kind: "message", T: ContextPieceUpdate, opt: true },
      { no: 24, name: "used_code", kind: "message", T: StreamUnifiedChatResponse_UsedCode, opt: true },
      { no: 25, name: "thinking", kind: "message", T: ConversationMessage_Thinking, opt: true },
      { no: 37, name: "thinking_style", kind: "enum", T: proto3.getEnumType(ConversationMessage_ThinkingStyle), opt: true },
      { no: 26, name: "stop_using_dsv3_agentic_model", kind: "scalar", T: 8, opt: true },
      { no: 27, name: "usage_uuid", kind: "scalar", T: 9, opt: true },
      { no: 28, name: "conversation_summary_starter", kind: "message", T: ConversationSummaryStarter, opt: true },
      { no: 29, name: "subagent_return", kind: "message", T: SubagentReturnCall, opt: true },
      { no: 30, name: "context_window_status", kind: "message", T: ContextWindowStatus, opt: true },
      { no: 31, name: "image_description", kind: "message", T: StreamUnifiedChatResponse_ImageDescription, opt: true },
      { no: 32, name: "parallel_tool_calls_complete", kind: "scalar", T: 8, opt: true },
      { no: 34, name: "stars_feedback_request", kind: "message", T: StarsFeedbackRequest, opt: true },
      { no: 35, name: "model_provider_request_json", kind: "scalar", T: 9, opt: true }
    ]);
    StreamUnifiedChatResponse_UsedCode = class _StreamUnifiedChatResponse_UsedCode extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_UsedCode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_UsedCode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_UsedCode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_UsedCode, a, b2);
      }
    };
    StreamUnifiedChatResponse_UsedCode.runtime = proto3;
    StreamUnifiedChatResponse_UsedCode.typeName = "aiserver.v1.StreamUnifiedChatResponse.UsedCode";
    StreamUnifiedChatResponse_UsedCode.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    StreamUnifiedChatResponse_ChunkIdentity = class _StreamUnifiedChatResponse_ChunkIdentity extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.startLine = 0;
        this.endLine = 0;
        this.text = "";
        this.chunkType = ChunkType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_ChunkIdentity().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_ChunkIdentity().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_ChunkIdentity().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_ChunkIdentity, a, b2);
      }
    };
    StreamUnifiedChatResponse_ChunkIdentity.runtime = proto3;
    StreamUnifiedChatResponse_ChunkIdentity.typeName = "aiserver.v1.StreamUnifiedChatResponse.ChunkIdentity";
    StreamUnifiedChatResponse_ChunkIdentity.fields = proto3.util.newFieldList(() => [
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
    StreamUnifiedChatResponse_FinalToolResult = class _StreamUnifiedChatResponse_FinalToolResult extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_FinalToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_FinalToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_FinalToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_FinalToolResult, a, b2);
      }
    };
    StreamUnifiedChatResponse_FinalToolResult.runtime = proto3;
    StreamUnifiedChatResponse_FinalToolResult.typeName = "aiserver.v1.StreamUnifiedChatResponse.FinalToolResult";
    StreamUnifiedChatResponse_FinalToolResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "result", kind: "message", T: ClientSideToolV2Result }
    ]);
    StreamUnifiedChatResponse_ImageDescription = class _StreamUnifiedChatResponse_ImageDescription extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.imageUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamUnifiedChatResponse_ImageDescription().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamUnifiedChatResponse_ImageDescription().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamUnifiedChatResponse_ImageDescription().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamUnifiedChatResponse_ImageDescription, a, b2);
      }
    };
    StreamUnifiedChatResponse_ImageDescription.runtime = proto3;
    StreamUnifiedChatResponse_ImageDescription.typeName = "aiserver.v1.StreamUnifiedChatResponse.ImageDescription";
    StreamUnifiedChatResponse_ImageDescription.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "image_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextWindowStatus = class _ContextWindowStatus extends Message {
      constructor(data) {
        super();
        this.percentageRemaining = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextWindowStatus().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextWindowStatus().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextWindowStatus().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextWindowStatus, a, b2);
      }
    };
    ContextWindowStatus.runtime = proto3;
    ContextWindowStatus.typeName = "aiserver.v1.ContextWindowStatus";
    ContextWindowStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "percentage_remaining",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "tokens_used", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "token_limit", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "percentage_remaining_float", kind: "scalar", T: 2, opt: true }
    ]);
    StarsFeedbackRequest = class _StarsFeedbackRequest extends Message {
      constructor(data) {
        super();
        this.bubbleId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StarsFeedbackRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StarsFeedbackRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StarsFeedbackRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StarsFeedbackRequest, a, b2);
      }
    };
    StarsFeedbackRequest.runtime = proto3;
    StarsFeedbackRequest.typeName = "aiserver.v1.StarsFeedbackRequest";
    StarsFeedbackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bubble_id",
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
    ConversationSummaryStarter = class _ConversationSummaryStarter extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationSummaryStarter().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationSummaryStarter().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationSummaryStarter().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationSummaryStarter, a, b2);
      }
    };
    ConversationSummaryStarter.runtime = proto3;
    ConversationSummaryStarter.typeName = "aiserver.v1.ConversationSummaryStarter";
    ConversationSummaryStarter.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ServiceStatusUpdate = class _ServiceStatusUpdate extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.codicon = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServiceStatusUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServiceStatusUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServiceStatusUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServiceStatusUpdate, a, b2);
      }
    };
    ServiceStatusUpdate.runtime = proto3;
    ServiceStatusUpdate.typeName = "aiserver.v1.ServiceStatusUpdate";
    ServiceStatusUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "codicon",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "allow_command_links_potentially_unsafe_please_only_use_for_handwritten_trusted_markdown", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "action_to_run_on_status_update", kind: "scalar", T: 9, opt: true }
    ]);
    SymbolLink = class _SymbolLink extends Message {
      constructor(data) {
        super();
        this.symbolName = "";
        this.symbolSearchString = "";
        this.relativeWorkspacePath = "";
        this.roughLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SymbolLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SymbolLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SymbolLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SymbolLink, a, b2);
      }
    };
    SymbolLink.runtime = proto3;
    SymbolLink.typeName = "aiserver.v1.SymbolLink";
    SymbolLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "symbol_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "symbol_search_string",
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
        name: "rough_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FileLink = class _FileLink extends Message {
      constructor(data) {
        super();
        this.displayName = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileLink().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileLink().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileLink().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileLink, a, b2);
      }
    };
    FileLink.runtime = proto3;
    FileLink.typeName = "aiserver.v1.FileLink";
    FileLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "display_name",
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
      }
    ]);
    RedDiff = class _RedDiff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.redRanges = [];
        this.redRangesReversed = [];
        this.startHash = "";
        this.endHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RedDiff, a, b2);
      }
    };
    RedDiff.runtime = proto3;
    RedDiff.typeName = "aiserver.v1.RedDiff";
    RedDiff.fields = proto3.util.newFieldList(() => [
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
    ConversationMessageHeader = class _ConversationMessageHeader extends Message {
      constructor(data) {
        super();
        this.bubbleId = "";
        this.type = ConversationMessage_MessageType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessageHeader().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessageHeader().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessageHeader().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessageHeader, a, b2);
      }
    };
    ConversationMessageHeader.runtime = proto3;
    ConversationMessageHeader.typeName = "aiserver.v1.ConversationMessageHeader";
    ConversationMessageHeader.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "server_bubble_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "type", kind: "enum", T: proto3.getEnumType(ConversationMessage_MessageType) }
    ]);
    DiffFile = class _DiffFile extends Message {
      constructor(data) {
        super();
        this.fileDetails = "";
        this.fileName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiffFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiffFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiffFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiffFile, a, b2);
      }
    };
    DiffFile.runtime = proto3;
    DiffFile.typeName = "aiserver.v1.DiffFile";
    DiffFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_details",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ViewableCommitProps = class _ViewableCommitProps extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.message = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewableCommitProps().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewableCommitProps().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewableCommitProps().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewableCommitProps, a, b2);
      }
    };
    ViewableCommitProps.runtime = proto3;
    ViewableCommitProps.typeName = "aiserver.v1.ViewableCommitProps";
    ViewableCommitProps.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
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
      },
      { no: 3, name: "files", kind: "message", T: DiffFile, repeated: true }
    ]);
    ViewablePRProps = class _ViewablePRProps extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewablePRProps().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewablePRProps().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewablePRProps().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewablePRProps, a, b2);
      }
    };
    ViewablePRProps.runtime = proto3;
    ViewablePRProps.typeName = "aiserver.v1.ViewablePRProps";
    ViewablePRProps.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "files", kind: "message", T: DiffFile, repeated: true }
    ]);
    ViewableDiffProps = class _ViewableDiffProps extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.diffPreface = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewableDiffProps().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewableDiffProps().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewableDiffProps().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewableDiffProps, a, b2);
      }
    };
    ViewableDiffProps.runtime = proto3;
    ViewableDiffProps.typeName = "aiserver.v1.ViewableDiffProps";
    ViewableDiffProps.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: DiffFile, repeated: true },
      {
        no: 2,
        name: "diff_preface",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ViewableGitContext = class _ViewableGitContext extends Message {
      constructor(data) {
        super();
        this.diffData = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ViewableGitContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ViewableGitContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ViewableGitContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ViewableGitContext, a, b2);
      }
    };
    ViewableGitContext.runtime = proto3;
    ViewableGitContext.typeName = "aiserver.v1.ViewableGitContext";
    ViewableGitContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "commit_data", kind: "message", T: ViewableCommitProps, opt: true },
      { no: 2, name: "pull_request_data", kind: "message", T: ViewablePRProps, opt: true },
      { no: 3, name: "diff_data", kind: "message", T: ViewableDiffProps, repeated: true }
    ]);
    ConversationMessage = class _ConversationMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.type = ConversationMessage_MessageType.UNSPECIFIED;
        this.attachedCodeChunks = [];
        this.codebaseContextChunks = [];
        this.commits = [];
        this.pullRequests = [];
        this.gitDiffs = [];
        this.assistantSuggestedDiffs = [];
        this.interpreterResults = [];
        this.images = [];
        this.attachedFolders = [];
        this.approximateLintErrors = [];
        this.bubbleId = "";
        this.attachedFoldersNew = [];
        this.lints = [];
        this.userResponsesToSuggestedCodeBlocks = [];
        this.relevantFiles = [];
        this.toolResults = [];
        this.notepads = [];
        this.capabilities = [];
        this.editTrailContexts = [];
        this.suggestedCodeBlocks = [];
        this.diffsForCompressingFiles = [];
        this.multiFileLinterErrors = [];
        this.diffHistories = [];
        this.recentlyViewedFiles = [];
        this.recentLocationsHistory = [];
        this.isAgentic = false;
        this.fileDiffTrajectories = [];
        this.existedSubsequentTerminalCommand = false;
        this.existedPreviousTerminalCommand = false;
        this.docsReferences = [];
        this.webReferences = [];
        this.aiWebSearchResults = [];
        this.attachedFoldersListDirResults = [];
        this.humanChanges = [];
        this.attachedHumanChanges = false;
        this.summarizedComposers = [];
        this.cursorRules = [];
        this.contextPieces = [];
        this.allThinkingBlocks = [];
        this.diffsSinceLastApply = [];
        this.deletedFiles = [];
        this.supportedTools = [];
        this.consoleLogs = [];
        this.knowledgeItems = [];
        this.uiElementPicked = [];
        this.documentationSelections = [];
        this.externalLinks = [];
        this.projectLayouts = [];
        this.capabilityContexts = [];
        this.todos = [];
        this.requestId = "";
        this.createdAt = "";
        this.mcpDescriptors = [];
        this.workspaceUris = [];
        this.cursorCommands = [];
        this.cursorCommandsExplicitlySet = false;
        this.pastChats = [];
        this.pastChatsExplicitlySet = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage, a, b2);
      }
    };
    ConversationMessage.runtime = proto3;
    ConversationMessage.typeName = "aiserver.v1.ConversationMessage";
    ConversationMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "type", kind: "enum", T: proto3.getEnumType(ConversationMessage_MessageType) },
      { no: 3, name: "attached_code_chunks", kind: "message", T: ConversationMessage_CodeChunk, repeated: true },
      { no: 4, name: "codebase_context_chunks", kind: "message", T: CodeBlock, repeated: true },
      { no: 5, name: "commits", kind: "message", T: Commit, repeated: true },
      { no: 6, name: "pull_requests", kind: "message", T: PullRequest, repeated: true },
      { no: 7, name: "git_diffs", kind: "message", T: GitDiff, repeated: true },
      { no: 8, name: "assistant_suggested_diffs", kind: "message", T: SimpleFileDiff, repeated: true },
      { no: 9, name: "interpreter_results", kind: "message", T: InterpreterResult, repeated: true },
      { no: 10, name: "images", kind: "message", T: ImageProto, repeated: true },
      { no: 11, name: "attached_folders", kind: "scalar", T: 9, repeated: true },
      { no: 12, name: "approximate_lint_errors", kind: "message", T: ConversationMessage_ApproximateLintError, repeated: true },
      {
        no: 13,
        name: "bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 32, name: "server_bubble_id", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "attached_folders_new", kind: "message", T: FolderInfo, repeated: true },
      { no: 15, name: "lints", kind: "message", T: ConversationMessage_Lints, repeated: true },
      { no: 16, name: "user_responses_to_suggested_code_blocks", kind: "message", T: UserResponseToSuggestedCodeBlock, repeated: true },
      { no: 17, name: "relevant_files", kind: "scalar", T: 9, repeated: true },
      { no: 18, name: "tool_results", kind: "message", T: ConversationMessage_ToolResult, repeated: true },
      { no: 19, name: "notepads", kind: "message", T: ConversationMessage_NotepadContext, repeated: true },
      { no: 20, name: "is_capability_iteration", kind: "scalar", T: 8, opt: true },
      { no: 21, name: "capabilities", kind: "message", T: ComposerCapabilityRequest, repeated: true },
      { no: 22, name: "edit_trail_contexts", kind: "message", T: ConversationMessage_EditTrailContext, repeated: true },
      { no: 23, name: "suggested_code_blocks", kind: "message", T: SuggestedCodeBlock, repeated: true },
      { no: 24, name: "diffs_for_compressing_files", kind: "message", T: RedDiff, repeated: true },
      { no: 25, name: "multi_file_linter_errors", kind: "message", T: LinterErrorsWithoutFileContents, repeated: true },
      { no: 26, name: "diff_histories", kind: "message", T: DiffHistoryData, repeated: true },
      { no: 27, name: "recently_viewed_files", kind: "message", T: ConversationMessage_CodeChunk, repeated: true },
      { no: 28, name: "recent_locations_history", kind: "message", T: ConversationMessage_RecentLocation, repeated: true },
      {
        no: 29,
        name: "is_agentic",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 30, name: "file_diff_trajectories", kind: "message", T: ComposerFileDiffHistory, repeated: true },
      { no: 31, name: "conversation_summary", kind: "message", T: ConversationSummary2, opt: true },
      {
        no: 33,
        name: "existed_subsequent_terminal_command",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 34,
        name: "existed_previous_terminal_command",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 35, name: "docs_references", kind: "message", T: DocsReference, repeated: true },
      { no: 36, name: "web_references", kind: "message", T: WebReference, repeated: true },
      { no: 75, name: "ai_web_search_results", kind: "message", T: AiWebSearchResult, repeated: true },
      { no: 37, name: "git_context", kind: "message", T: ViewableGitContext, opt: true },
      { no: 38, name: "attached_folders_list_dir_results", kind: "message", T: ListDirResult, repeated: true },
      { no: 39, name: "cached_conversation_summary", kind: "message", T: ConversationSummary2, opt: true },
      { no: 40, name: "human_changes", kind: "message", T: ConversationMessage_HumanChange, repeated: true },
      {
        no: 41,
        name: "attached_human_changes",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 42, name: "summarized_composers", kind: "message", T: ConversationMessage_ComposerContext, repeated: true },
      { no: 43, name: "cursor_rules", kind: "message", T: CursorRule, repeated: true },
      { no: 44, name: "context_pieces", kind: "message", T: ContextPiece, repeated: true },
      { no: 45, name: "thinking", kind: "message", T: ConversationMessage_Thinking, opt: true },
      { no: 46, name: "all_thinking_blocks", kind: "message", T: ConversationMessage_Thinking, repeated: true },
      { no: 85, name: "thinking_style", kind: "enum", T: proto3.getEnumType(ConversationMessage_ThinkingStyle), opt: true },
      { no: 47, name: "unified_mode", kind: "enum", T: proto3.getEnumType(StreamUnifiedChatRequest_UnifiedMode), opt: true },
      { no: 98, name: "agent_mode", kind: "enum", T: proto3.getEnumType(AgentMode), opt: true },
      { no: 48, name: "diffs_since_last_apply", kind: "message", T: ConversationMessage_DiffSinceLastApply, repeated: true },
      { no: 49, name: "deleted_files", kind: "message", T: ConversationMessage_DeletedFile, repeated: true },
      { no: 50, name: "usage_uuid", kind: "scalar", T: 9, opt: true },
      { no: 51, name: "supported_tools", kind: "enum", T: proto3.getEnumType(ClientSideToolV2), repeated: true },
      { no: 52, name: "current_file_location_data", kind: "message", T: CurrentFileLocationData, opt: true },
      { no: 53, name: "edit_tool_supports_search_and_replace", kind: "scalar", T: 8, opt: true },
      { no: 54, name: "last_terminal_cwd", kind: "scalar", T: 9, opt: true },
      { no: 55, name: "user_explicitly_asked_to_generate_cursor_rules", kind: "scalar", T: 8, opt: true },
      { no: 56, name: "console_logs", kind: "message", T: RCPLogEntry, repeated: true },
      { no: 57, name: "rich_text", kind: "scalar", T: 9, opt: true },
      { no: 58, name: "knowledge_items", kind: "message", T: ConversationMessage_KnowledgeItem, repeated: true },
      { no: 59, name: "ui_element_picked", kind: "message", T: RCPUIElementPicked, repeated: true },
      { no: 60, name: "user_explicitly_asked_to_add_to_knowledge_base", kind: "scalar", T: 8, opt: true },
      { no: 61, name: "documentation_selections", kind: "message", T: ConversationMessage_DocumentationSelection, repeated: true },
      { no: 62, name: "external_links", kind: "message", T: ComposerExternalLink, repeated: true },
      { no: 63, name: "use_web", kind: "scalar", T: 8, opt: true },
      { no: 64, name: "project_layouts", kind: "message", T: ProjectLayout, repeated: true },
      { no: 65, name: "thinking_duration_ms", kind: "scalar", T: 5, opt: true },
      { no: 88, name: "step_duration_ms", kind: "scalar", T: 5, opt: true },
      { no: 66, name: "subagent_return", kind: "message", T: SubagentReturnCall, opt: true },
      { no: 67, name: "is_simple_looping_message", kind: "scalar", T: 8, opt: true },
      { no: 68, name: "capability_contexts", kind: "message", T: ComposerCapabilityContext, repeated: true },
      { no: 69, name: "checkpoint_commit_hash", kind: "scalar", T: 9, opt: true },
      { no: 70, name: "git_status_raw", kind: "scalar", T: 9, opt: true },
      { no: 71, name: "todos", kind: "message", T: TodoItem2, repeated: true },
      { no: 72, name: "is_review_edits_followup", kind: "scalar", T: 8, opt: true },
      {
        no: 74,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 73, name: "ide_editors_state", kind: "message", T: ConversationMessage_IdeEditorsState, opt: true },
      { no: 76, name: "context_window_status", kind: "message", T: ContextWindowStatus, opt: true },
      { no: 77, name: "is_plan_execution", kind: "scalar", T: 8, opt: true },
      {
        no: 78,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 79, name: "model_info", kind: "message", T: ModelInfo },
      { no: 80, name: "is_quick_search_query", kind: "scalar", T: 8, opt: true },
      { no: 81, name: "plan_update", kind: "message", T: ConversationMessage_PlanUpdate, opt: true },
      { no: 82, name: "is_simulated_msg", kind: "scalar", T: 8, opt: true },
      { no: 95, name: "simulated_msg_reason", kind: "enum", T: proto3.getEnumType(SimulatedMsgReason), opt: true },
      { no: 97, name: "simulated_message_metadata", kind: "message", T: ConversationMessage_SimulatedMessageMetadata, opt: true },
      { no: 83, name: "mcp_descriptors", kind: "message", T: ConversationMessage_McpDescriptor, repeated: true },
      { no: 84, name: "workspace_project_dir", kind: "scalar", T: 9, opt: true },
      { no: 87, name: "workspace_uris", kind: "scalar", T: 9, repeated: true },
      { no: 86, name: "debug_mode_config", kind: "message", T: DebugModeConfig, opt: true },
      { no: 89, name: "text_blob_id", kind: "scalar", T: 12, opt: true },
      { no: 90, name: "rich_text_blob_id", kind: "scalar", T: 12, opt: true },
      { no: 91, name: "cursor_commands", kind: "message", T: SelectedCursorCommand, repeated: true },
      {
        no: 92,
        name: "cursor_commands_explicitly_set",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 93, name: "past_chats", kind: "message", T: SelectedPastChat, repeated: true },
      {
        no: 94,
        name: "past_chats_explicitly_set",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 96, name: "triggering_user_info", kind: "message", T: TriggeringUserInfo, opt: true }
    ]);
    (function(ConversationMessage_MessageType2) {
      ConversationMessage_MessageType2[ConversationMessage_MessageType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ConversationMessage_MessageType2[ConversationMessage_MessageType2["HUMAN"] = 1] = "HUMAN";
      ConversationMessage_MessageType2[ConversationMessage_MessageType2["AI"] = 2] = "AI";
    })(ConversationMessage_MessageType || (ConversationMessage_MessageType = {}));
    proto3.util.setEnumType(ConversationMessage_MessageType, "aiserver.v1.ConversationMessage.MessageType", [
      { no: 0, name: "MESSAGE_TYPE_UNSPECIFIED" },
      { no: 1, name: "MESSAGE_TYPE_HUMAN" },
      { no: 2, name: "MESSAGE_TYPE_AI" }
    ]);
    (function(ConversationMessage_ThinkingStyle2) {
      ConversationMessage_ThinkingStyle2[ConversationMessage_ThinkingStyle2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ConversationMessage_ThinkingStyle2[ConversationMessage_ThinkingStyle2["DEFAULT"] = 1] = "DEFAULT";
      ConversationMessage_ThinkingStyle2[ConversationMessage_ThinkingStyle2["CODEX"] = 2] = "CODEX";
      ConversationMessage_ThinkingStyle2[ConversationMessage_ThinkingStyle2["GPT5"] = 3] = "GPT5";
    })(ConversationMessage_ThinkingStyle || (ConversationMessage_ThinkingStyle = {}));
    proto3.util.setEnumType(ConversationMessage_ThinkingStyle, "aiserver.v1.ConversationMessage.ThinkingStyle", [
      { no: 0, name: "THINKING_STYLE_UNSPECIFIED" },
      { no: 1, name: "THINKING_STYLE_DEFAULT" },
      { no: 2, name: "THINKING_STYLE_CODEX" },
      { no: 3, name: "THINKING_STYLE_GPT5" }
    ]);
    ConversationMessage_CodeChunk = class _ConversationMessage_CodeChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.languageIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_CodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_CodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_CodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_CodeChunk, a, b2);
      }
    };
    ConversationMessage_CodeChunk.runtime = proto3;
    ConversationMessage_CodeChunk.typeName = "aiserver.v1.ConversationMessage.CodeChunk";
    ConversationMessage_CodeChunk.fields = proto3.util.newFieldList(() => [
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
      { no: 4, name: "summarization_strategy", kind: "enum", T: proto3.getEnumType(ConversationMessage_CodeChunk_SummarizationStrategy), opt: true },
      {
        no: 5,
        name: "language_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "intent", kind: "enum", T: proto3.getEnumType(ConversationMessage_CodeChunk_Intent), opt: true },
      { no: 7, name: "is_final_version", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "is_first_version", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "contents_are_missing", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "is_only_included_from_folder", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "code_chunk_git_context", kind: "message", T: ConversationMessage_CodeChunk_CodeChunkGitContext, opt: true }
    ]);
    (function(ConversationMessage_CodeChunk_Intent2) {
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["COMPOSER_FILE"] = 1] = "COMPOSER_FILE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["COMPRESSED_COMPOSER_FILE"] = 2] = "COMPRESSED_COMPOSER_FILE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["RECENTLY_VIEWED_FILE"] = 3] = "RECENTLY_VIEWED_FILE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["OUTLINE"] = 4] = "OUTLINE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["MENTIONED_FILE"] = 5] = "MENTIONED_FILE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["CODE_SELECTION"] = 6] = "CODE_SELECTION";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["AI_EDITED_FILE"] = 7] = "AI_EDITED_FILE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["VISIBLE_FILE"] = 8] = "VISIBLE_FILE";
      ConversationMessage_CodeChunk_Intent2[ConversationMessage_CodeChunk_Intent2["TERMINAL_SELECTION"] = 9] = "TERMINAL_SELECTION";
    })(ConversationMessage_CodeChunk_Intent || (ConversationMessage_CodeChunk_Intent = {}));
    proto3.util.setEnumType(ConversationMessage_CodeChunk_Intent, "aiserver.v1.ConversationMessage.CodeChunk.Intent", [
      { no: 0, name: "INTENT_UNSPECIFIED" },
      { no: 1, name: "INTENT_COMPOSER_FILE" },
      { no: 2, name: "INTENT_COMPRESSED_COMPOSER_FILE" },
      { no: 3, name: "INTENT_RECENTLY_VIEWED_FILE" },
      { no: 4, name: "INTENT_OUTLINE" },
      { no: 5, name: "INTENT_MENTIONED_FILE" },
      { no: 6, name: "INTENT_CODE_SELECTION" },
      { no: 7, name: "INTENT_AI_EDITED_FILE" },
      { no: 8, name: "INTENT_VISIBLE_FILE" },
      { no: 9, name: "INTENT_TERMINAL_SELECTION" }
    ]);
    (function(ConversationMessage_CodeChunk_SummarizationStrategy2) {
      ConversationMessage_CodeChunk_SummarizationStrategy2[ConversationMessage_CodeChunk_SummarizationStrategy2["NONE_UNSPECIFIED"] = 0] = "NONE_UNSPECIFIED";
      ConversationMessage_CodeChunk_SummarizationStrategy2[ConversationMessage_CodeChunk_SummarizationStrategy2["SUMMARIZED"] = 1] = "SUMMARIZED";
      ConversationMessage_CodeChunk_SummarizationStrategy2[ConversationMessage_CodeChunk_SummarizationStrategy2["EMBEDDED"] = 2] = "EMBEDDED";
    })(ConversationMessage_CodeChunk_SummarizationStrategy || (ConversationMessage_CodeChunk_SummarizationStrategy = {}));
    proto3.util.setEnumType(ConversationMessage_CodeChunk_SummarizationStrategy, "aiserver.v1.ConversationMessage.CodeChunk.SummarizationStrategy", [
      { no: 0, name: "SUMMARIZATION_STRATEGY_NONE_UNSPECIFIED" },
      { no: 1, name: "SUMMARIZATION_STRATEGY_SUMMARIZED" },
      { no: 2, name: "SUMMARIZATION_STRATEGY_EMBEDDED" }
    ]);
    ConversationMessage_CodeChunk_CodeChunkGitContext = class _ConversationMessage_CodeChunk_CodeChunkGitContext extends Message {
      constructor(data) {
        super();
        this.gitInfo = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_CodeChunk_CodeChunkGitContext, a, b2);
      }
    };
    ConversationMessage_CodeChunk_CodeChunkGitContext.runtime = proto3;
    ConversationMessage_CodeChunk_CodeChunkGitContext.typeName = "aiserver.v1.ConversationMessage.CodeChunk.CodeChunkGitContext";
    ConversationMessage_CodeChunk_CodeChunkGitContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "git_info", kind: "message", T: ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo, repeated: true }
    ]);
    ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo = class _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo extends Message {
      constructor(data) {
        super();
        this.commit = "";
        this.author = "";
        this.date = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo, a, b2);
      }
    };
    ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo.runtime = proto3;
    ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo.typeName = "aiserver.v1.ConversationMessage.CodeChunk.CodeChunkGitContext.CodeChunkGitInfo";
    ConversationMessage_CodeChunk_CodeChunkGitContext_CodeChunkGitInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "commit",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "author",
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
      {
        no: 4,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConversationMessage_ToolResult = class _ConversationMessage_ToolResult extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.toolName = "";
        this.toolIndex = 0;
        this.args = "";
        this.rawArgs = "";
        this.attachedCodeChunks = [];
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_ToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_ToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_ToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_ToolResult, a, b2);
      }
    };
    ConversationMessage_ToolResult.runtime = proto3;
    ConversationMessage_ToolResult.typeName = "aiserver.v1.ConversationMessage.ToolResult";
    ConversationMessage_ToolResult.fields = proto3.util.newFieldList(() => [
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
        name: "tool_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 12, name: "model_call_id", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "raw_args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "attached_code_chunks", kind: "message", T: ConversationMessage_CodeChunk, repeated: true },
      { no: 7, name: "content", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "result", kind: "message", T: ClientSideToolV2Result },
      { no: 9, name: "error", kind: "message", T: ToolResultError, opt: true },
      { no: 10, name: "images", kind: "message", T: ImageProto, repeated: true },
      { no: 11, name: "tool_call", kind: "message", T: ClientSideToolV2Call, opt: true },
      { no: 13, name: "started_at_ms", kind: "scalar", T: 4, opt: true },
      { no: 14, name: "completed_at_ms", kind: "scalar", T: 4, opt: true }
    ]);
    ConversationMessage_MultiRangeCodeChunk = class _ConversationMessage_MultiRangeCodeChunk extends Message {
      constructor(data) {
        super();
        this.ranges = [];
        this.content = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_MultiRangeCodeChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_MultiRangeCodeChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_MultiRangeCodeChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_MultiRangeCodeChunk, a, b2);
      }
    };
    ConversationMessage_MultiRangeCodeChunk.runtime = proto3;
    ConversationMessage_MultiRangeCodeChunk.typeName = "aiserver.v1.ConversationMessage.MultiRangeCodeChunk";
    ConversationMessage_MultiRangeCodeChunk.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "ranges", kind: "message", T: ConversationMessage_MultiRangeCodeChunk_RangeWithPriority, repeated: true },
      {
        no: 2,
        name: "content",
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
      }
    ]);
    ConversationMessage_MultiRangeCodeChunk_RangeWithPriority = class _ConversationMessage_MultiRangeCodeChunk_RangeWithPriority extends Message {
      constructor(data) {
        super();
        this.priority = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_MultiRangeCodeChunk_RangeWithPriority().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_MultiRangeCodeChunk_RangeWithPriority().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_MultiRangeCodeChunk_RangeWithPriority().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_MultiRangeCodeChunk_RangeWithPriority, a, b2);
      }
    };
    ConversationMessage_MultiRangeCodeChunk_RangeWithPriority.runtime = proto3;
    ConversationMessage_MultiRangeCodeChunk_RangeWithPriority.typeName = "aiserver.v1.ConversationMessage.MultiRangeCodeChunk.RangeWithPriority";
    ConversationMessage_MultiRangeCodeChunk_RangeWithPriority.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "range", kind: "message", T: SimplestRange },
      {
        no: 2,
        name: "priority",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ConversationMessage_NotepadContext = class _ConversationMessage_NotepadContext extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.text = "";
        this.attachedCodeChunks = [];
        this.attachedFolders = [];
        this.commits = [];
        this.pullRequests = [];
        this.gitDiffs = [];
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_NotepadContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_NotepadContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_NotepadContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_NotepadContext, a, b2);
      }
    };
    ConversationMessage_NotepadContext.runtime = proto3;
    ConversationMessage_NotepadContext.typeName = "aiserver.v1.ConversationMessage.NotepadContext";
    ConversationMessage_NotepadContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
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
      { no: 3, name: "attached_code_chunks", kind: "message", T: ConversationMessage_CodeChunk, repeated: true },
      { no: 4, name: "attached_folders", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "commits", kind: "message", T: Commit, repeated: true },
      { no: 6, name: "pull_requests", kind: "message", T: PullRequest, repeated: true },
      { no: 7, name: "git_diffs", kind: "message", T: GitDiff, repeated: true },
      { no: 8, name: "images", kind: "message", T: ImageProto, repeated: true }
    ]);
    ConversationMessage_ComposerContext = class _ConversationMessage_ComposerContext extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_ComposerContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_ComposerContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_ComposerContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_ComposerContext, a, b2);
      }
    };
    ConversationMessage_ComposerContext.runtime = proto3;
    ConversationMessage_ComposerContext.typeName = "aiserver.v1.ConversationMessage.ComposerContext";
    ConversationMessage_ComposerContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "conversation_summary", kind: "message", T: ConversationSummary2 }
    ]);
    ConversationMessage_EditLocation = class _ConversationMessage_EditLocation extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contextLines = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_EditLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_EditLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_EditLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_EditLocation, a, b2);
      }
    };
    ConversationMessage_EditLocation.runtime = proto3;
    ConversationMessage_EditLocation.typeName = "aiserver.v1.ConversationMessage.EditLocation";
    ConversationMessage_EditLocation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "range", kind: "message", T: SimplestRange },
      { no: 4, name: "initial_range", kind: "message", T: SimplestRange },
      {
        no: 5,
        name: "context_lines",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "text_range", kind: "message", T: SimplestRange }
    ]);
    ConversationMessage_EditTrailContext = class _ConversationMessage_EditTrailContext extends Message {
      constructor(data) {
        super();
        this.uniqueId = "";
        this.editTrailSorted = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_EditTrailContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_EditTrailContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_EditTrailContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_EditTrailContext, a, b2);
      }
    };
    ConversationMessage_EditTrailContext.runtime = proto3;
    ConversationMessage_EditTrailContext.typeName = "aiserver.v1.ConversationMessage.EditTrailContext";
    ConversationMessage_EditTrailContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "unique_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "edit_trail_sorted", kind: "message", T: ConversationMessage_EditLocation, repeated: true }
    ]);
    ConversationMessage_ApproximateLintError = class _ConversationMessage_ApproximateLintError extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.value = "";
        this.startLine = 0;
        this.endLine = 0;
        this.startColumn = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_ApproximateLintError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_ApproximateLintError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_ApproximateLintError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_ApproximateLintError, a, b2);
      }
    };
    ConversationMessage_ApproximateLintError.runtime = proto3;
    ConversationMessage_ApproximateLintError.typeName = "aiserver.v1.ConversationMessage.ApproximateLintError";
    ConversationMessage_ApproximateLintError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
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
      {
        no: 3,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "start_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ConversationMessage_Lints = class _ConversationMessage_Lints extends Message {
      constructor(data) {
        super();
        this.chatCodeblockModelValue = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_Lints().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_Lints().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_Lints().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_Lints, a, b2);
      }
    };
    ConversationMessage_Lints.runtime = proto3;
    ConversationMessage_Lints.typeName = "aiserver.v1.ConversationMessage.Lints";
    ConversationMessage_Lints.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "lints", kind: "message", T: GetLintsForChangeResponse },
      {
        no: 2,
        name: "chat_codeblock_model_value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConversationMessage_RecentLocation = class _ConversationMessage_RecentLocation extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_RecentLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_RecentLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_RecentLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_RecentLocation, a, b2);
      }
    };
    ConversationMessage_RecentLocation.runtime = proto3;
    ConversationMessage_RecentLocation.typeName = "aiserver.v1.ConversationMessage.RecentLocation";
    ConversationMessage_RecentLocation.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    ConversationMessage_RenderedDiff = class _ConversationMessage_RenderedDiff extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.endLineNumberExclusive = 0;
        this.beforeContextLines = [];
        this.removedLines = [];
        this.addedLines = [];
        this.afterContextLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_RenderedDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_RenderedDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_RenderedDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_RenderedDiff, a, b2);
      }
    };
    ConversationMessage_RenderedDiff.runtime = proto3;
    ConversationMessage_RenderedDiff.typeName = "aiserver.v1.ConversationMessage.RenderedDiff";
    ConversationMessage_RenderedDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number",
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
      { no: 3, name: "before_context_lines", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "removed_lines", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "added_lines", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "after_context_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    ConversationMessage_HumanChange = class _ConversationMessage_HumanChange extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.renderedDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_HumanChange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_HumanChange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_HumanChange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_HumanChange, a, b2);
      }
    };
    ConversationMessage_HumanChange.runtime = proto3;
    ConversationMessage_HumanChange.typeName = "aiserver.v1.ConversationMessage.HumanChange";
    ConversationMessage_HumanChange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "rendered_diffs", kind: "message", T: ConversationMessage_RenderedDiff, repeated: true }
    ]);
    ConversationMessage_Thinking = class _ConversationMessage_Thinking extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.signature = "";
        this.redactedThinking = "";
        this.isLastThinkingChunk = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_Thinking().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_Thinking().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_Thinking().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_Thinking, a, b2);
      }
    };
    ConversationMessage_Thinking.runtime = proto3;
    ConversationMessage_Thinking.typeName = "aiserver.v1.ConversationMessage.Thinking";
    ConversationMessage_Thinking.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "signature",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "redacted_thinking",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "is_last_thinking_chunk",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ConversationMessage_DiffSinceLastApply = class _ConversationMessage_DiffSinceLastApply extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_DiffSinceLastApply().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_DiffSinceLastApply().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_DiffSinceLastApply().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_DiffSinceLastApply, a, b2);
      }
    };
    ConversationMessage_DiffSinceLastApply.runtime = proto3;
    ConversationMessage_DiffSinceLastApply.typeName = "aiserver.v1.ConversationMessage.DiffSinceLastApply";
    ConversationMessage_DiffSinceLastApply.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diff", kind: "message", T: EditFileResult_FileDiff, opt: true },
      { no: 4, name: "is_accepted", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "is_rejected", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "last_apply_chained_from_n_human_messages_ago", kind: "scalar", T: 5, opt: true }
    ]);
    ConversationMessage_DeletedFile = class _ConversationMessage_DeletedFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_DeletedFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_DeletedFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_DeletedFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_DeletedFile, a, b2);
      }
    };
    ConversationMessage_DeletedFile.runtime = proto3;
    ConversationMessage_DeletedFile.typeName = "aiserver.v1.ConversationMessage.DeletedFile";
    ConversationMessage_DeletedFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConversationMessage_KnowledgeItem = class _ConversationMessage_KnowledgeItem extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.knowledge = "";
        this.knowledgeId = "";
        this.isGenerated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_KnowledgeItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_KnowledgeItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_KnowledgeItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_KnowledgeItem, a, b2);
      }
    };
    ConversationMessage_KnowledgeItem.runtime = proto3;
    ConversationMessage_KnowledgeItem.typeName = "aiserver.v1.ConversationMessage.KnowledgeItem";
    ConversationMessage_KnowledgeItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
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
        name: "knowledge_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "is_generated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ConversationMessage_DocumentationSelection = class _ConversationMessage_DocumentationSelection extends Message {
      constructor(data) {
        super();
        this.docId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_DocumentationSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_DocumentationSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_DocumentationSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_DocumentationSelection, a, b2);
      }
    };
    ConversationMessage_DocumentationSelection.runtime = proto3;
    ConversationMessage_DocumentationSelection.typeName = "aiserver.v1.ConversationMessage.DocumentationSelection";
    ConversationMessage_DocumentationSelection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_id",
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
      }
    ]);
    ConversationMessage_IdeEditorsState = class _ConversationMessage_IdeEditorsState extends Message {
      constructor(data) {
        super();
        this.isPillDisplayed = false;
        this.visibleFilePaths = [];
        this.recentlyViewedFilePaths = [];
        this.visibleFiles = [];
        this.recentlyViewedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_IdeEditorsState().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_IdeEditorsState().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_IdeEditorsState().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_IdeEditorsState, a, b2);
      }
    };
    ConversationMessage_IdeEditorsState.runtime = proto3;
    ConversationMessage_IdeEditorsState.typeName = "aiserver.v1.ConversationMessage.IdeEditorsState";
    ConversationMessage_IdeEditorsState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_pill_displayed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "visible_file_paths", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "recently_viewed_file_paths", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "visible_files", kind: "message", T: ConversationMessage_IdeEditorsState_File, repeated: true },
      { no: 5, name: "recently_viewed_files", kind: "message", T: ConversationMessage_IdeEditorsState_File, repeated: true }
    ]);
    ConversationMessage_IdeEditorsState_File = class _ConversationMessage_IdeEditorsState_File extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_IdeEditorsState_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_IdeEditorsState_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_IdeEditorsState_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_IdeEditorsState_File, a, b2);
      }
    };
    ConversationMessage_IdeEditorsState_File.runtime = proto3;
    ConversationMessage_IdeEditorsState_File.typeName = "aiserver.v1.ConversationMessage.IdeEditorsState.File";
    ConversationMessage_IdeEditorsState_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "is_currently_focused", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "current_line_number", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "current_line_text", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "line_count", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "absolute_path", kind: "scalar", T: 9, opt: true }
    ]);
    ConversationMessage_PlanUpdate = class _ConversationMessage_PlanUpdate extends Message {
      constructor(data) {
        super();
        this.currentPlan = "";
        this.isFirstTimeSeen = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_PlanUpdate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_PlanUpdate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_PlanUpdate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_PlanUpdate, a, b2);
      }
    };
    ConversationMessage_PlanUpdate.runtime = proto3;
    ConversationMessage_PlanUpdate.typeName = "aiserver.v1.ConversationMessage.PlanUpdate";
    ConversationMessage_PlanUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "current_plan",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_first_time_seen",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ConversationMessage_SimulatedMessageMetadata = class _ConversationMessage_SimulatedMessageMetadata extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_SimulatedMessageMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_SimulatedMessageMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_SimulatedMessageMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_SimulatedMessageMetadata, a, b2);
      }
    };
    ConversationMessage_SimulatedMessageMetadata.runtime = proto3;
    ConversationMessage_SimulatedMessageMetadata.typeName = "aiserver.v1.ConversationMessage.SimulatedMessageMetadata";
    ConversationMessage_SimulatedMessageMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "task_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "fsd_finding_action", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "url", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "subscription_source", kind: "enum", T: proto3.getEnumType(SubscriptionSource), opt: true },
      { no: 6, name: "subscription_event_display", kind: "message", T: SubscriptionEventDisplay, opt: true }
    ]);
    ConversationMessage_McpDescriptor = class _ConversationMessage_McpDescriptor extends Message {
      constructor(data) {
        super();
        this.folderPath = "";
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_McpDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_McpDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_McpDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_McpDescriptor, a, b2);
      }
    };
    ConversationMessage_McpDescriptor.runtime = proto3;
    ConversationMessage_McpDescriptor.typeName = "aiserver.v1.ConversationMessage.McpDescriptor";
    ConversationMessage_McpDescriptor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "folder_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "server_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "tools", kind: "message", T: ConversationMessage_McpDescriptor_Tool, repeated: true },
      { no: 4, name: "server_use_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ConversationMessage_McpDescriptor_Tool = class _ConversationMessage_McpDescriptor_Tool extends Message {
      constructor(data) {
        super();
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConversationMessage_McpDescriptor_Tool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConversationMessage_McpDescriptor_Tool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConversationMessage_McpDescriptor_Tool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationMessage_McpDescriptor_Tool, a, b2);
      }
    };
    ConversationMessage_McpDescriptor_Tool.runtime = proto3;
    ConversationMessage_McpDescriptor_Tool.typeName = "aiserver.v1.ConversationMessage.McpDescriptor.Tool";
    ConversationMessage_McpDescriptor_Tool.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "description", kind: "scalar", T: 9, opt: true }
    ]);
    CurrentFileLocationData = class _CurrentFileLocationData extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lineNumber = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CurrentFileLocationData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CurrentFileLocationData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CurrentFileLocationData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CurrentFileLocationData, a, b2);
      }
    };
    CurrentFileLocationData.runtime = proto3;
    CurrentFileLocationData.typeName = "aiserver.v1.CurrentFileLocationData";
    CurrentFileLocationData.fields = proto3.util.newFieldList(() => [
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
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SearchInfo = class _SearchInfo extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchInfo, a, b2);
      }
    };
    SearchInfo.runtime = proto3;
    SearchInfo.typeName = "aiserver.v1.SearchInfo";
    SearchInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "files", kind: "message", T: SearchFileInfo, repeated: true }
    ]);
    SearchFileInfo = class _SearchFileInfo extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchFileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchFileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchFileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchFileInfo, a, b2);
      }
    };
    SearchFileInfo.runtime = proto3;
    SearchFileInfo.typeName = "aiserver.v1.SearchFileInfo";
    SearchFileInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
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
    FolderInfo = class _FolderInfo extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FolderInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FolderInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FolderInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FolderInfo, a, b2);
      }
    };
    FolderInfo.runtime = proto3;
    FolderInfo.typeName = "aiserver.v1.FolderInfo";
    FolderInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "files", kind: "message", T: FolderFileInfo, repeated: true }
    ]);
    FolderFileInfo = class _FolderFileInfo extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.content = "";
        this.truncated = false;
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FolderFileInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FolderFileInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FolderFileInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FolderFileInfo, a, b2);
      }
    };
    FolderFileInfo.runtime = proto3;
    FolderFileInfo.typeName = "aiserver.v1.FolderFileInfo";
    FolderFileInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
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
      },
      {
        no: 3,
        name: "truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    InterpreterResult = class _InterpreterResult extends Message {
      constructor(data) {
        super();
        this.output = "";
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InterpreterResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InterpreterResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InterpreterResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterpreterResult, a, b2);
      }
    };
    InterpreterResult.runtime = proto3;
    InterpreterResult.typeName = "aiserver.v1.InterpreterResult";
    InterpreterResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    SimpleFileDiff = class _SimpleFileDiff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SimpleFileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SimpleFileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SimpleFileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimpleFileDiff, a, b2);
      }
    };
    SimpleFileDiff.runtime = proto3;
    SimpleFileDiff.typeName = "aiserver.v1.SimpleFileDiff";
    SimpleFileDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "chunks", kind: "message", T: SimpleFileDiff_Chunk, repeated: true }
    ]);
    SimpleFileDiff_Chunk = class _SimpleFileDiff_Chunk extends Message {
      constructor(data) {
        super();
        this.oldLines = [];
        this.newLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SimpleFileDiff_Chunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SimpleFileDiff_Chunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SimpleFileDiff_Chunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SimpleFileDiff_Chunk, a, b2);
      }
    };
    SimpleFileDiff_Chunk.runtime = proto3;
    SimpleFileDiff_Chunk.typeName = "aiserver.v1.SimpleFileDiff.Chunk";
    SimpleFileDiff_Chunk.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "old_lines", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "new_lines", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "old_range", kind: "message", T: LineRange },
      { no: 4, name: "new_range", kind: "message", T: LineRange }
    ]);
    Commit = class _Commit extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.description = "";
        this.diff = [];
        this.author = "";
        this.date = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Commit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Commit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Commit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Commit, a, b2);
      }
    };
    Commit.runtime = proto3;
    Commit.typeName = "aiserver.v1.Commit";
    Commit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sha",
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
      },
      {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "diff", kind: "message", T: FileDiff, repeated: true },
      {
        no: 5,
        name: "author",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PullRequest = class _PullRequest extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.diff = [];
        this.id = protoInt64.zero;
        this.number = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequest, a, b2);
      }
    };
    PullRequest.runtime = proto3;
    PullRequest.typeName = "aiserver.v1.PullRequest";
    PullRequest.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "diff", kind: "message", T: FileDiff, repeated: true },
      {
        no: 4,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "number",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    SuggestedCodeBlock = class _SuggestedCodeBlock extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SuggestedCodeBlock().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SuggestedCodeBlock().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SuggestedCodeBlock().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SuggestedCodeBlock, a, b2);
      }
    };
    SuggestedCodeBlock.runtime = proto3;
    SuggestedCodeBlock.typeName = "aiserver.v1.SuggestedCodeBlock";
    SuggestedCodeBlock.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UserResponseToSuggestedCodeBlock = class _UserResponseToSuggestedCodeBlock extends Message {
      constructor(data) {
        super();
        this.userResponseType = UserResponseToSuggestedCodeBlock_UserResponseType.UNSPECIFIED;
        this.filePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UserResponseToSuggestedCodeBlock().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UserResponseToSuggestedCodeBlock().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UserResponseToSuggestedCodeBlock().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserResponseToSuggestedCodeBlock, a, b2);
      }
    };
    UserResponseToSuggestedCodeBlock.runtime = proto3;
    UserResponseToSuggestedCodeBlock.typeName = "aiserver.v1.UserResponseToSuggestedCodeBlock";
    UserResponseToSuggestedCodeBlock.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "user_response_type", kind: "enum", T: proto3.getEnumType(UserResponseToSuggestedCodeBlock_UserResponseType) },
      {
        no: 2,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "user_modifications_to_suggested_code_blocks", kind: "message", T: FileDiff, opt: true }
    ]);
    (function(UserResponseToSuggestedCodeBlock_UserResponseType2) {
      UserResponseToSuggestedCodeBlock_UserResponseType2[UserResponseToSuggestedCodeBlock_UserResponseType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      UserResponseToSuggestedCodeBlock_UserResponseType2[UserResponseToSuggestedCodeBlock_UserResponseType2["ACCEPT"] = 1] = "ACCEPT";
      UserResponseToSuggestedCodeBlock_UserResponseType2[UserResponseToSuggestedCodeBlock_UserResponseType2["REJECT"] = 2] = "REJECT";
      UserResponseToSuggestedCodeBlock_UserResponseType2[UserResponseToSuggestedCodeBlock_UserResponseType2["MODIFY"] = 3] = "MODIFY";
    })(UserResponseToSuggestedCodeBlock_UserResponseType || (UserResponseToSuggestedCodeBlock_UserResponseType = {}));
    proto3.util.setEnumType(UserResponseToSuggestedCodeBlock_UserResponseType, "aiserver.v1.UserResponseToSuggestedCodeBlock.UserResponseType", [
      { no: 0, name: "USER_RESPONSE_TYPE_UNSPECIFIED" },
      { no: 1, name: "USER_RESPONSE_TYPE_ACCEPT" },
      { no: 2, name: "USER_RESPONSE_TYPE_REJECT" },
      { no: 3, name: "USER_RESPONSE_TYPE_MODIFY" }
    ]);
    ContextRerankingCandidateFile = class _ContextRerankingCandidateFile extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.fileContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ContextRerankingCandidateFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ContextRerankingCandidateFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ContextRerankingCandidateFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextRerankingCandidateFile, a, b2);
      }
    };
    ContextRerankingCandidateFile.runtime = proto3;
    ContextRerankingCandidateFile.typeName = "aiserver.v1.ContextRerankingCandidateFile";
    ContextRerankingCandidateFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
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
    ComposerFileDiff = class _ComposerFileDiff extends Message {
      constructor(data) {
        super();
        this.chunks = [];
        this.editor = ComposerFileDiff_Editor.UNSPECIFIED;
        this.hitTimeout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerFileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerFileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerFileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerFileDiff, a, b2);
      }
    };
    ComposerFileDiff.runtime = proto3;
    ComposerFileDiff.typeName = "aiserver.v1.ComposerFileDiff";
    ComposerFileDiff.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunks", kind: "message", T: ComposerFileDiff_ChunkDiff, repeated: true },
      { no: 2, name: "editor", kind: "enum", T: proto3.getEnumType(ComposerFileDiff_Editor) },
      {
        no: 3,
        name: "hit_timeout",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    (function(ComposerFileDiff_Editor2) {
      ComposerFileDiff_Editor2[ComposerFileDiff_Editor2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ComposerFileDiff_Editor2[ComposerFileDiff_Editor2["AI"] = 1] = "AI";
      ComposerFileDiff_Editor2[ComposerFileDiff_Editor2["HUMAN"] = 2] = "HUMAN";
    })(ComposerFileDiff_Editor || (ComposerFileDiff_Editor = {}));
    proto3.util.setEnumType(ComposerFileDiff_Editor, "aiserver.v1.ComposerFileDiff.Editor", [
      { no: 0, name: "EDITOR_UNSPECIFIED" },
      { no: 1, name: "EDITOR_AI" },
      { no: 2, name: "EDITOR_HUMAN" }
    ]);
    ComposerFileDiff_ChunkDiff = class _ComposerFileDiff_ChunkDiff extends Message {
      constructor(data) {
        super();
        this.diffString = "";
        this.oldStart = 0;
        this.newStart = 0;
        this.oldLines = 0;
        this.newLines = 0;
        this.linesRemoved = 0;
        this.linesAdded = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerFileDiff_ChunkDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerFileDiff_ChunkDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerFileDiff_ChunkDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerFileDiff_ChunkDiff, a, b2);
      }
    };
    ComposerFileDiff_ChunkDiff.runtime = proto3;
    ComposerFileDiff_ChunkDiff.typeName = "aiserver.v1.ComposerFileDiff.ChunkDiff";
    ComposerFileDiff_ChunkDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "diff_string",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "old_start",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "new_start",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "old_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "new_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "lines_removed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "lines_added",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    DiffHistoryData = class _DiffHistoryData extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.diffs = [];
        this.timestamp = 0;
        this.uniqueId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiffHistoryData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiffHistoryData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiffHistoryData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiffHistoryData, a, b2);
      }
    };
    DiffHistoryData.runtime = proto3;
    DiffHistoryData.typeName = "aiserver.v1.DiffHistoryData";
    DiffHistoryData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diffs", kind: "message", T: ComposerFileDiff, repeated: true },
      {
        no: 3,
        name: "timestamp",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 4,
        name: "unique_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "start_to_end_diff", kind: "message", T: ComposerFileDiff }
    ]);
    WarmStreamUnifiedChatWithToolsResponse = class _WarmStreamUnifiedChatWithToolsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WarmStreamUnifiedChatWithToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WarmStreamUnifiedChatWithToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WarmStreamUnifiedChatWithToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmStreamUnifiedChatWithToolsResponse, a, b2);
      }
    };
    WarmStreamUnifiedChatWithToolsResponse.runtime = proto3;
    WarmStreamUnifiedChatWithToolsResponse.typeName = "aiserver.v1.WarmStreamUnifiedChatWithToolsResponse";
    WarmStreamUnifiedChatWithToolsResponse.fields = proto3.util.newFieldList(() => []);
    CodeChunkContextInclusionInfoV2 = class _CodeChunkContextInclusionInfoV2 extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        this.intent = CodeChunkContextInclusionInfoV2_Intent.UNSPECIFIED;
        this.inclusionType = CodeChunkContextInclusionInfoV2_InclusionType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunkContextInclusionInfoV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunkContextInclusionInfoV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunkContextInclusionInfoV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunkContextInclusionInfoV2, a, b2);
      }
    };
    CodeChunkContextInclusionInfoV2.runtime = proto3;
    CodeChunkContextInclusionInfoV2.typeName = "aiserver.v1.CodeChunkContextInclusionInfoV2";
    CodeChunkContextInclusionInfoV2.fields = proto3.util.newFieldList(() => [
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
        name: "end_line_number_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "intent", kind: "enum", T: proto3.getEnumType(CodeChunkContextInclusionInfoV2_Intent) },
      { no: 10, name: "inclusion_type", kind: "enum", T: proto3.getEnumType(CodeChunkContextInclusionInfoV2_InclusionType) },
      { no: 6, name: "tooltip_text", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "pill_is_dashed", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "pill_sub_codicon_name", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "detail_text", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "codicon_name", kind: "scalar", T: 9, opt: true }
    ]);
    (function(CodeChunkContextInclusionInfoV2_Intent2) {
      CodeChunkContextInclusionInfoV2_Intent2[CodeChunkContextInclusionInfoV2_Intent2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CodeChunkContextInclusionInfoV2_Intent2[CodeChunkContextInclusionInfoV2_Intent2["FILE"] = 1] = "FILE";
      CodeChunkContextInclusionInfoV2_Intent2[CodeChunkContextInclusionInfoV2_Intent2["SELECTION"] = 2] = "SELECTION";
    })(CodeChunkContextInclusionInfoV2_Intent || (CodeChunkContextInclusionInfoV2_Intent = {}));
    proto3.util.setEnumType(CodeChunkContextInclusionInfoV2_Intent, "aiserver.v1.CodeChunkContextInclusionInfoV2.Intent", [
      { no: 0, name: "INTENT_UNSPECIFIED" },
      { no: 1, name: "INTENT_FILE" },
      { no: 2, name: "INTENT_SELECTION" }
    ]);
    (function(CodeChunkContextInclusionInfoV2_InclusionType2) {
      CodeChunkContextInclusionInfoV2_InclusionType2[CodeChunkContextInclusionInfoV2_InclusionType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CodeChunkContextInclusionInfoV2_InclusionType2[CodeChunkContextInclusionInfoV2_InclusionType2["FULL"] = 1] = "FULL";
      CodeChunkContextInclusionInfoV2_InclusionType2[CodeChunkContextInclusionInfoV2_InclusionType2["OUTLINE"] = 2] = "OUTLINE";
      CodeChunkContextInclusionInfoV2_InclusionType2[CodeChunkContextInclusionInfoV2_InclusionType2["FILENAME"] = 3] = "FILENAME";
    })(CodeChunkContextInclusionInfoV2_InclusionType || (CodeChunkContextInclusionInfoV2_InclusionType = {}));
    proto3.util.setEnumType(CodeChunkContextInclusionInfoV2_InclusionType, "aiserver.v1.CodeChunkContextInclusionInfoV2.InclusionType", [
      { no: 0, name: "INCLUSION_TYPE_UNSPECIFIED" },
      { no: 1, name: "INCLUSION_TYPE_FULL" },
      { no: 2, name: "INCLUSION_TYPE_OUTLINE" },
      { no: 3, name: "INCLUSION_TYPE_FILENAME" }
    ]);
    GetPromptDryRunResponse = class _GetPromptDryRunResponse extends Message {
      constructor(data) {
        super();
        this.codeChunks = [];
        this.userMessageTokenLimit = 0;
        this.codeChunksV2 = [];
        this.folderExclusionTooltip = "";
        this.barFraction = 0;
        this.didBarOverflow = false;
        this.shouldShowNewChatHint = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPromptDryRunResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPromptDryRunResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPromptDryRunResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPromptDryRunResponse, a, b2);
      }
    };
    GetPromptDryRunResponse.runtime = proto3;
    GetPromptDryRunResponse.typeName = "aiserver.v1.GetPromptDryRunResponse";
    GetPromptDryRunResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_chunks", kind: "message", T: CodeChunkContextInclusionInfo, repeated: true },
      {
        no: 3,
        name: "user_message_token_limit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "user_message_token_count", kind: "message", T: GetPromptDryRunResponse_TokenCount },
      { no: 5, name: "full_conversation_token_count", kind: "message", T: GetPromptDryRunResponse_TokenCount },
      { no: 6, name: "code_chunks_v2", kind: "message", T: CodeChunkContextInclusionInfoV2, repeated: true },
      {
        no: 2,
        name: "folder_exclusion_tooltip",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "bar_fraction",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 8,
        name: "did_bar_overflow",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 9,
        name: "should_show_new_chat_hint",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetPromptDryRunResponse_TokenCount = class _GetPromptDryRunResponse_TokenCount extends Message {
      constructor(data) {
        super();
        this.isOverTokenLimit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetPromptDryRunResponse_TokenCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetPromptDryRunResponse_TokenCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetPromptDryRunResponse_TokenCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPromptDryRunResponse_TokenCount, a, b2);
      }
    };
    GetPromptDryRunResponse_TokenCount.runtime = proto3;
    GetPromptDryRunResponse_TokenCount.typeName = "aiserver.v1.GetPromptDryRunResponse.TokenCount";
    GetPromptDryRunResponse_TokenCount.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_over_token_limit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "num_tokens", kind: "scalar", T: 5, opt: true }
    ]);
    CodeChunkContextInclusionInfo = class _CodeChunkContextInclusionInfo extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        this.inclusionType = CodeChunkContextInclusionInfo_InclusionType.UNSPECIFIED;
        this.fullFileTokenCount = 0;
        this.promptTokenCount = 0;
        this.intent = CodeChunkContextInclusionInfo_Intent.UNSPECIFIED;
        this.chunkIsFromLastUserMessage = false;
        this.isCompressed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunkContextInclusionInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunkContextInclusionInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunkContextInclusionInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunkContextInclusionInfo, a, b2);
      }
    };
    CodeChunkContextInclusionInfo.runtime = proto3;
    CodeChunkContextInclusionInfo.typeName = "aiserver.v1.CodeChunkContextInclusionInfo";
    CodeChunkContextInclusionInfo.fields = proto3.util.newFieldList(() => [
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
        name: "end_line_number_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "inclusion_type", kind: "enum", T: proto3.getEnumType(CodeChunkContextInclusionInfo_InclusionType) },
      {
        no: 5,
        name: "full_file_token_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "prompt_token_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 11, name: "full_file_tokens_count", kind: "message", T: CodeChunkContextInclusionInfo_TokenCount },
      { no: 7, name: "exclusion_tooltip", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "intent", kind: "enum", T: proto3.getEnumType(CodeChunkContextInclusionInfo_Intent) },
      {
        no: 9,
        name: "chunk_is_from_last_user_message",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "is_compressed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    (function(CodeChunkContextInclusionInfo_InclusionType2) {
      CodeChunkContextInclusionInfo_InclusionType2[CodeChunkContextInclusionInfo_InclusionType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CodeChunkContextInclusionInfo_InclusionType2[CodeChunkContextInclusionInfo_InclusionType2["FULL"] = 1] = "FULL";
      CodeChunkContextInclusionInfo_InclusionType2[CodeChunkContextInclusionInfo_InclusionType2["OUTLINE"] = 2] = "OUTLINE";
      CodeChunkContextInclusionInfo_InclusionType2[CodeChunkContextInclusionInfo_InclusionType2["FILENAME"] = 3] = "FILENAME";
    })(CodeChunkContextInclusionInfo_InclusionType || (CodeChunkContextInclusionInfo_InclusionType = {}));
    proto3.util.setEnumType(CodeChunkContextInclusionInfo_InclusionType, "aiserver.v1.CodeChunkContextInclusionInfo.InclusionType", [
      { no: 0, name: "INCLUSION_TYPE_UNSPECIFIED" },
      { no: 1, name: "INCLUSION_TYPE_FULL" },
      { no: 2, name: "INCLUSION_TYPE_OUTLINE" },
      { no: 3, name: "INCLUSION_TYPE_FILENAME" }
    ]);
    (function(CodeChunkContextInclusionInfo_Intent2) {
      CodeChunkContextInclusionInfo_Intent2[CodeChunkContextInclusionInfo_Intent2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CodeChunkContextInclusionInfo_Intent2[CodeChunkContextInclusionInfo_Intent2["FILE"] = 1] = "FILE";
      CodeChunkContextInclusionInfo_Intent2[CodeChunkContextInclusionInfo_Intent2["SELECTION"] = 2] = "SELECTION";
    })(CodeChunkContextInclusionInfo_Intent || (CodeChunkContextInclusionInfo_Intent = {}));
    proto3.util.setEnumType(CodeChunkContextInclusionInfo_Intent, "aiserver.v1.CodeChunkContextInclusionInfo.Intent", [
      { no: 0, name: "INTENT_UNSPECIFIED" },
      { no: 1, name: "INTENT_FILE" },
      { no: 2, name: "INTENT_SELECTION" }
    ]);
    CodeChunkContextInclusionInfo_TokenCount = class _CodeChunkContextInclusionInfo_TokenCount extends Message {
      constructor(data) {
        super();
        this.isTooLargeToCount = false;
        this.numTokens = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CodeChunkContextInclusionInfo_TokenCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CodeChunkContextInclusionInfo_TokenCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CodeChunkContextInclusionInfo_TokenCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CodeChunkContextInclusionInfo_TokenCount, a, b2);
      }
    };
    CodeChunkContextInclusionInfo_TokenCount.runtime = proto3;
    CodeChunkContextInclusionInfo_TokenCount.typeName = "aiserver.v1.CodeChunkContextInclusionInfo.TokenCount";
    CodeChunkContextInclusionInfo_TokenCount.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_too_large_to_count",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "num_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    SubagentReturnCall = class _SubagentReturnCall extends Message {
      constructor(data) {
        super();
        this.subagentType = SubagentType2.UNSPECIFIED;
        this.returnValue = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentReturnCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentReturnCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentReturnCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentReturnCall, a, b2);
      }
    };
    SubagentReturnCall.runtime = proto3;
    SubagentReturnCall.typeName = "aiserver.v1.SubagentReturnCall";
    SubagentReturnCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "subagent_type", kind: "enum", T: proto3.getEnumType(SubagentType2) },
      { no: 2, name: "deep_search_return_value", kind: "message", T: DeepSearchSubagentReturnValue, oneof: "return_value" },
      { no: 3, name: "fix_lints_return_value", kind: "message", T: FixLintsSubagentReturnValue, oneof: "return_value" },
      { no: 4, name: "task_return_value", kind: "message", T: TaskSubagentReturnValue, oneof: "return_value" },
      { no: 5, name: "spec_return_value", kind: "message", T: SpecSubagentReturnValue, oneof: "return_value" }
    ]);
    SubagentInfo = class _SubagentInfo extends Message {
      constructor(data) {
        super();
        this.subagentType = SubagentType2.UNSPECIFIED;
        this.subagentId = "";
        this.params = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubagentInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubagentInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubagentInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubagentInfo, a, b2);
      }
    };
    SubagentInfo.runtime = proto3;
    SubagentInfo.typeName = "aiserver.v1.SubagentInfo";
    SubagentInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "subagent_type", kind: "enum", T: proto3.getEnumType(SubagentType2) },
      {
        no: 2,
        name: "subagent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "deep_search_params", kind: "message", T: DeepSearchSubagentParams, oneof: "params" },
      { no: 4, name: "fix_lints_params", kind: "message", T: FixLintsSubagentParams, oneof: "params" },
      { no: 6, name: "task_params", kind: "message", T: TaskSubagentParams, oneof: "params" },
      { no: 7, name: "spec_params", kind: "message", T: SpecSubagentParams, oneof: "params" },
      { no: 5, name: "parent_request_id", kind: "scalar", T: 9, opt: true }
    ]);
    DeepSearchSubagentParams = class _DeepSearchSubagentParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchSubagentParams, a, b2);
      }
    };
    DeepSearchSubagentParams.runtime = proto3;
    DeepSearchSubagentParams.typeName = "aiserver.v1.DeepSearchSubagentParams";
    DeepSearchSubagentParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeepSearchSubagentReturnValue = class _DeepSearchSubagentReturnValue extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchSubagentReturnValue, a, b2);
      }
    };
    DeepSearchSubagentReturnValue.runtime = proto3;
    DeepSearchSubagentReturnValue.typeName = "aiserver.v1.DeepSearchSubagentReturnValue";
    DeepSearchSubagentReturnValue.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: DeepSearchSubagentReturnValue_ContextItem, repeated: true }
    ]);
    DeepSearchSubagentReturnValue_ContextItem = class _DeepSearchSubagentReturnValue_ContextItem extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchSubagentReturnValue_ContextItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchSubagentReturnValue_ContextItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchSubagentReturnValue_ContextItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchSubagentReturnValue_ContextItem, a, b2);
      }
    };
    DeepSearchSubagentReturnValue_ContextItem.runtime = proto3;
    DeepSearchSubagentReturnValue_ContextItem.typeName = "aiserver.v1.DeepSearchSubagentReturnValue.ContextItem";
    DeepSearchSubagentReturnValue_ContextItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "line_range", kind: "message", T: LineRange, opt: true },
      {
        no: 3,
        name: "explanation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FixLintsSubagentParams = class _FixLintsSubagentParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsSubagentParams, a, b2);
      }
    };
    FixLintsSubagentParams.runtime = proto3;
    FixLintsSubagentParams.typeName = "aiserver.v1.FixLintsSubagentParams";
    FixLintsSubagentParams.fields = proto3.util.newFieldList(() => []);
    FixLintsSubagentReturnValue = class _FixLintsSubagentReturnValue extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsSubagentReturnValue, a, b2);
      }
    };
    FixLintsSubagentReturnValue.runtime = proto3;
    FixLintsSubagentReturnValue.typeName = "aiserver.v1.FixLintsSubagentReturnValue";
    FixLintsSubagentReturnValue.fields = proto3.util.newFieldList(() => []);
    TaskSubagentParams = class _TaskSubagentParams extends Message {
      constructor(data) {
        super();
        this.taskDescription = "";
        this.allowedWriteDirectories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSubagentParams, a, b2);
      }
    };
    TaskSubagentParams.runtime = proto3;
    TaskSubagentParams.typeName = "aiserver.v1.TaskSubagentParams";
    TaskSubagentParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "allowed_write_directories", kind: "scalar", T: 9, repeated: true }
    ]);
    TaskSubagentReturnValue = class _TaskSubagentReturnValue extends Message {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskSubagentReturnValue, a, b2);
      }
    };
    TaskSubagentReturnValue.runtime = proto3;
    TaskSubagentReturnValue.typeName = "aiserver.v1.TaskSubagentReturnValue";
    TaskSubagentReturnValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SpecSubagentParams = class _SpecSubagentParams extends Message {
      constructor(data) {
        super();
        this.plan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpecSubagentParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpecSubagentParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpecSubagentParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpecSubagentParams, a, b2);
      }
    };
    SpecSubagentParams.runtime = proto3;
    SpecSubagentParams.typeName = "aiserver.v1.SpecSubagentParams";
    SpecSubagentParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SpecSubagentReturnValue = class _SpecSubagentReturnValue extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.stringReplacements = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpecSubagentReturnValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpecSubagentReturnValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpecSubagentReturnValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpecSubagentReturnValue, a, b2);
      }
    };
    SpecSubagentReturnValue.runtime = proto3;
    SpecSubagentReturnValue.typeName = "aiserver.v1.SpecSubagentReturnValue";
    SpecSubagentReturnValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "string_replacements", kind: "message", T: StringReplacement, repeated: true }
    ]);
    StringReplacement = class _StringReplacement extends Message {
      constructor(data) {
        super();
        this.oldString = "";
        this.newString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StringReplacement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StringReplacement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StringReplacement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StringReplacement, a, b2);
      }
    };
    StringReplacement.runtime = proto3;
    StringReplacement.typeName = "aiserver.v1.StringReplacement";
    StringReplacement.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "old_string",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "new_string",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ProjectLayout = class _ProjectLayout extends Message {
      constructor(data) {
        super();
        this.rootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayout().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayout().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayout().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayout, a, b2);
      }
    };
    ProjectLayout.runtime = proto3;
    ProjectLayout.typeName = "aiserver.v1.ProjectLayout";
    ProjectLayout.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "content", kind: "message", T: ProjectLayoutDirectoryContent },
      { no: 3, name: "list_dir_v2_result", kind: "message", T: ListDirV2Result, opt: true }
    ]);
    ProjectLayoutDirectoryContent = class _ProjectLayoutDirectoryContent extends Message {
      constructor(data) {
        super();
        this.directories = [];
        this.files = [];
        this.hiddenFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayoutDirectoryContent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayoutDirectoryContent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayoutDirectoryContent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayoutDirectoryContent, a, b2);
      }
    };
    ProjectLayoutDirectoryContent.runtime = proto3;
    ProjectLayoutDirectoryContent.typeName = "aiserver.v1.ProjectLayoutDirectoryContent";
    ProjectLayoutDirectoryContent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "directories", kind: "message", T: ProjectLayoutDirectory, repeated: true },
      { no: 2, name: "files", kind: "message", T: ProjectLayoutFile, repeated: true },
      { no: 3, name: "total_files", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "total_subfolders", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "hidden_files", kind: "message", T: ProjectLayoutFile, repeated: true }
    ]);
    ProjectLayoutDirectory = class _ProjectLayoutDirectory extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayoutDirectory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayoutDirectory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayoutDirectory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayoutDirectory, a, b2);
      }
    };
    ProjectLayoutDirectory.runtime = proto3;
    ProjectLayoutDirectory.typeName = "aiserver.v1.ProjectLayoutDirectory";
    ProjectLayoutDirectory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "content", kind: "message", T: ProjectLayoutDirectoryContent }
    ]);
    ProjectLayoutFile = class _ProjectLayoutFile extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectLayoutFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectLayoutFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectLayoutFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectLayoutFile, a, b2);
      }
    };
    ProjectLayoutFile.runtime = proto3;
    ProjectLayoutFile.typeName = "aiserver.v1.ProjectLayoutFile";
    ProjectLayoutFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConvertOALToNALRequest = class _ConvertOALToNALRequest extends Message {
      constructor(data) {
        super();
        this.fileStates = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConvertOALToNALRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConvertOALToNALRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConvertOALToNALRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertOALToNALRequest, a, b2);
      }
    };
    ConvertOALToNALRequest.runtime = proto3;
    ConvertOALToNALRequest.typeName = "aiserver.v1.ConvertOALToNALRequest";
    ConvertOALToNALRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "request", kind: "message", T: StreamUnifiedChatRequest },
      { no: 2, name: "file_states", kind: "map", K: 9, V: { kind: "message", T: FileState } }
    ]);
    ConvertOALToNALResponse = class _ConvertOALToNALResponse extends Message {
      constructor(data) {
        super();
        this.blobs = {};
        this.bubbleCheckpoints = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConvertOALToNALResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConvertOALToNALResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConvertOALToNALResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertOALToNALResponse, a, b2);
      }
    };
    ConvertOALToNALResponse.runtime = proto3;
    ConvertOALToNALResponse.typeName = "aiserver.v1.ConvertOALToNALResponse";
    ConvertOALToNALResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation_state", kind: "message", T: ConversationStateStructure },
      { no: 2, name: "blobs", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      } },
      { no: 3, name: "bubble_checkpoints", kind: "map", K: 9, V: { kind: "message", T: ConversationStateStructure } }
    ]);
  }
});

