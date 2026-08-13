// ../packages/proto/dist/generated/aiserver/v1/tools_pb.js
var ClientSideToolV2, ShellType, BuiltinTool, RunTerminalCommandEndedReason, ReapplyParams, ApplyAgentDiffParams, ReapplyResult, FetchRulesParams, FetchRulesResult, ReapplyStream, SemanticSearchArguments, ToolResultError, ToolResultError_EditFileError, ToolResultError_SearchReplaceError, ClientSideToolV2Call, ClientSideToolV2Result, NudgeMessage, ToolResultAttachments, ToolResultAttachments_TodoReminderType, ToolResultAttachments_DiscoveryBudgetReminder, StreamedBackPartialToolCall, StreamedBackToolCall, StreamedBackToolCallV2, EditFileV2Params, EditFileV2Params_StreamingEditText, EditFileV2Params_StreamingEditCode, EditFileV2Result, EditFileV2Stream, EditFileParams, EditFileResult, EditFileResult_FileDiff, EditFileResult_FileDiff_Editor, EditFileResult_FileDiff_ChunkDiff, EditFileResult_RecoverableError, EditFileResult_RecoverableError_RecoverableErrorType, EditFileResult_EditFileHumanReview, EditFileResult_HumanFeedback, HumanReview, EditFileStream, ToolCallFileSearchParams, ToolCallFileSearchStream, ToolCallFileSearchResult, ToolCallFileSearchResult_File, ListDirParams, ListDirResult, ListDirResult_File, ListDirStream, ReadFileParams, ReadFileResult, ReadFileStream, RipgrepSearchParams, RipgrepSearchParams_IPatternInfoProto, RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto, RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto, RipgrepSearchResult, RipgrepSearchResultInternal, RipgrepSearchResultInternal_TextSearchCompleteMessageType, RipgrepSearchResultInternal_SearchCompletionExitCode, RipgrepSearchResultInternal_IFileMatch, RipgrepSearchResultInternal_ITextSearchResult, RipgrepSearchResultInternal_ITextSearchMatch, RipgrepSearchResultInternal_ITextSearchContext, RipgrepSearchResultInternal_ISearchRangeSetPairing, RipgrepSearchResultInternal_ISearchRange, RipgrepSearchResultInternal_ITextSearchCompleteMessage, RipgrepSearchResultInternal_IFileSearchStats, RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType, RipgrepSearchResultInternal_ITextSearchStats, RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType, RipgrepSearchResultInternal_ISearchEngineStats, RipgrepSearchResultInternal_ICachedSearchStats, RipgrepSearchResultInternal_IFileSearchProviderStats, RipgrepSearchStream, ReadSemsearchFilesParams, MissingFile, MissingFile_MissingReason, Knowledge, ToolPullRequestResult, ReadSemsearchFilesResult, ReadSemsearchFilesStream, SemanticSearchFullParams, SemanticSearchFullResult, SemanticSearchFullStream, DeleteFileParams, DeleteFileResult, DeleteFileStream, BuiltinToolCall, BuiltinToolResult, AddUiStepParams, AddUiStepParams_SearchResult, AddUiStepParams_SearchResults, AddUiStepResult, ServerSideToolResult, ToolCall2, ToolResult, ReadWithLinterParams, ReadWithLinterResult, RunTerminalCommandsParams, RunTerminalCommandsResult, CreateRmFilesParams, CreateRmFilesResult, GetProjectStructureParams, GetProjectStructureResult, GetProjectStructureResult_File, NewFileParams, SemanticSearchParams, Range2, MatchRange, SemanticSearchResult, SemanticSearchResult_Item, SearchParams, SearchToolFileSearchResult, SearchToolFileSearchResult_Line, SearchResult, ReadChunkParams, ReadChunkResult, UndoEditParams, EndParams, NewFileResult, UndoEditResult, EndResult, CustomToolCall, ScratchpadResult, CustomToolResult, GotodefParams, GotodefDefinition, GotodefResult, ErrorToolResult, NewEditParams, NewEditResult, EditParams, EditParams_FrontendEditType, EditResult2, EditResult_RelatedInformation, EditResult_Feedback, AddTestParams, AddTestResult, AddTestResult_RelatedInformation, AddTestResult_Feedback, RunTestParams, RunTestResult, GetTestsParams, GetTestsResult, GetTestsResult_Test, DeleteTestParams, DeleteTestResult, SaveFileParams, SaveFileResult, GetSymbolsParams, GetSymbolsParams_LineRange, GetSymbolsResult, ShellCommandParsingResult2, ShellCommandParsingResult_ExecutableCommandArg2, ShellCommandParsingResult_ExecutableCommand2, ShellCommandParsingResult_Redirect2, RunTerminalCommandV2Params, RunTerminalCommandV2Params_ExecutionOptions, OutputLocation2, RunTerminalCommandV2Result, RunTerminalCommandV2Stream, FetchRulesStream, WebSearchParams, WebSearchResult2, WebSearchResult_WebReference, WebSearchStream, MCPParams, MCPParams_Tool, MCPParams_TranscriptDisplay, MCPResult, MCPStream, ListMcpResourcesParams, ListMcpResourcesResult, ListMcpResourcesResult_MCPResource, ReadMcpResourceParams, ReadMcpResourceResult, CallMcpToolParams, CallMcpToolResult, GetMcpToolsParams, GetMcpToolsResult, SearchSymbolsParams, SearchSymbolsResult, SearchSymbolsResult_SymbolMatch, SearchSymbolsStream, BackgroundComposerFollowupParams, BackgroundComposerFollowupResult, BackgroundComposerFollowupStream, SummarizeCodeParams, SummarizeCodeResult, SummarizeCodeStream, KnowledgeBaseParams, KnowledgeBaseResult, KnowledgeBaseStream, FetchPullRequestParams, FetchPullRequestResult, IssueComment, FetchPullRequestStream, PullRequestReference, DeepSearchParams, DeepSearchResult, DeepSearchStream, CreateDiagramParams, CreateDiagramResult, CreateDiagramStream, FixLintsParams, FixLintsResult, FixLintsResult_FileResult, FixLintsStream, ReadLintsParams, ReadLintsResult, ReadLintsStream, GotodefStream, TaskParams, TaskResult2, TaskResult_CompletedTaskResult, TaskResult_AsyncTaskResult, TaskStream, TaskV2Params, TaskV2Result, TaskV2Stream, RipgrepRawSearchParams, RipgrepRawSearchResult, RipgrepRawSearchError, RipgrepRawSearchSuccess, RipgrepRawSearchUnionResult, RipgrepRawSearchCountResult, RipgrepRawSearchFileCount, RipgrepRawSearchFilesResult, RipgrepRawSearchFilesResult_FileEntry, RipgrepRawSearchContentResult, RipgrepRawSearchFileMatch, RipgrepRawSearchContentMatch, RipgrepRawSearchStream, AwaitTaskParams, AwaitTaskResult, AwaitTaskResult_TaskResultItem, AwaitTaskStream, TodoReadParams, TodoItem2, TodoReadResult, TodoReadStream, TodoWriteParams, TodoWriteResult, TodoWriteStream, ListDirV2Params, ListDirV2Result, ListDirV2Result_DirectoryTreeNode, ListDirV2Result_DirectoryTreeNode_File, ListDirV2Stream, ReadFileV2Params, ReadFileV2Result, ReadFileV2Stream, GlobFileSearchParams, GlobFileSearchResult, GlobFileSearchResult_File, GlobFileSearchResult_Directory, GlobFileSearchStream, ListMcpResourcesStream, CallMcpToolStream, ReadMcpResourceStream, Step, PlanPhase, CreatePlanParams, CreatePlanResult2, CreatePlanResult_Accepted, CreatePlanResult_Rejected, CreatePlanResult_Modified, CreatePlanStream, ReadProjectParams, ReadProjectResult, ReadProjectStream, UpdateProjectStringReplacement, UpdateProjectParams, UpdateProjectResult, UpdateProjectStream, AskQuestionParams, AskQuestionParams_Question, AskQuestionParams_Option, AskQuestionResult2, AskQuestionResult_Answer, AskQuestionStream, SwitchModeParams, SwitchModeResult2, SwitchModeStream, ComputerUseParams, ComputerUseResult2, ComputerUseStream, WriteShellStdinStream, WebFetchParams, WebFetchResult2, WebFetchStream, ReportBugfixResultsParams, ReportBugfixResultsResult2, ReportBugfixResultsStream, McpAuthParams, McpAuthResult2, McpAuthStream, ConnectScmParams, ConnectScmGithub2, ConnectScmGithubRepository2, ConnectScmResult2, ConnectScmStream;
var init_tools_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/tools_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb();
    init_background_shell_exec_pb();
    init_record_screen_exec_pb();
    init_apply_agent_diff_tool_pb();
    init_generate_image_tool_pb();
    init_ai_attribution_tool_pb();
    init_repository_pb();
    init_sandbox_pb();
    init_shell_exec_pb();
    init_subagents_pb();
    init_ls_exec_pb();
    init_computer_use_tool_pb();
    init_report_bugfix_results_tool_pb();
    (function(ClientSideToolV22) {
      ClientSideToolV22[ClientSideToolV22["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ClientSideToolV22[ClientSideToolV22["READ_SEMSEARCH_FILES"] = 1] = "READ_SEMSEARCH_FILES";
      ClientSideToolV22[ClientSideToolV22["RIPGREP_SEARCH"] = 3] = "RIPGREP_SEARCH";
      ClientSideToolV22[ClientSideToolV22["READ_FILE"] = 5] = "READ_FILE";
      ClientSideToolV22[ClientSideToolV22["LIST_DIR"] = 6] = "LIST_DIR";
      ClientSideToolV22[ClientSideToolV22["EDIT_FILE"] = 7] = "EDIT_FILE";
      ClientSideToolV22[ClientSideToolV22["FILE_SEARCH"] = 8] = "FILE_SEARCH";
      ClientSideToolV22[ClientSideToolV22["SEMANTIC_SEARCH_FULL"] = 9] = "SEMANTIC_SEARCH_FULL";
      ClientSideToolV22[ClientSideToolV22["DELETE_FILE"] = 11] = "DELETE_FILE";
      ClientSideToolV22[ClientSideToolV22["REAPPLY"] = 12] = "REAPPLY";
      ClientSideToolV22[ClientSideToolV22["RUN_TERMINAL_COMMAND_V2"] = 15] = "RUN_TERMINAL_COMMAND_V2";
      ClientSideToolV22[ClientSideToolV22["FETCH_RULES"] = 16] = "FETCH_RULES";
      ClientSideToolV22[ClientSideToolV22["WEB_SEARCH"] = 18] = "WEB_SEARCH";
      ClientSideToolV22[ClientSideToolV22["MCP"] = 19] = "MCP";
      ClientSideToolV22[ClientSideToolV22["SEARCH_SYMBOLS"] = 23] = "SEARCH_SYMBOLS";
      ClientSideToolV22[ClientSideToolV22["BACKGROUND_COMPOSER_FOLLOWUP"] = 24] = "BACKGROUND_COMPOSER_FOLLOWUP";
      ClientSideToolV22[ClientSideToolV22["KNOWLEDGE_BASE"] = 25] = "KNOWLEDGE_BASE";
      ClientSideToolV22[ClientSideToolV22["FETCH_PULL_REQUEST"] = 26] = "FETCH_PULL_REQUEST";
      ClientSideToolV22[ClientSideToolV22["DEEP_SEARCH"] = 27] = "DEEP_SEARCH";
      ClientSideToolV22[ClientSideToolV22["CREATE_DIAGRAM"] = 28] = "CREATE_DIAGRAM";
      ClientSideToolV22[ClientSideToolV22["FIX_LINTS"] = 29] = "FIX_LINTS";
      ClientSideToolV22[ClientSideToolV22["READ_LINTS"] = 30] = "READ_LINTS";
      ClientSideToolV22[ClientSideToolV22["GO_TO_DEFINITION"] = 31] = "GO_TO_DEFINITION";
      ClientSideToolV22[ClientSideToolV22["TASK"] = 32] = "TASK";
      ClientSideToolV22[ClientSideToolV22["AWAIT_TASK"] = 33] = "AWAIT_TASK";
      ClientSideToolV22[ClientSideToolV22["TODO_READ"] = 34] = "TODO_READ";
      ClientSideToolV22[ClientSideToolV22["TODO_WRITE"] = 35] = "TODO_WRITE";
      ClientSideToolV22[ClientSideToolV22["EDIT_FILE_V2"] = 38] = "EDIT_FILE_V2";
      ClientSideToolV22[ClientSideToolV22["LIST_DIR_V2"] = 39] = "LIST_DIR_V2";
      ClientSideToolV22[ClientSideToolV22["READ_FILE_V2"] = 40] = "READ_FILE_V2";
      ClientSideToolV22[ClientSideToolV22["RIPGREP_RAW_SEARCH"] = 41] = "RIPGREP_RAW_SEARCH";
      ClientSideToolV22[ClientSideToolV22["GLOB_FILE_SEARCH"] = 42] = "GLOB_FILE_SEARCH";
      ClientSideToolV22[ClientSideToolV22["CREATE_PLAN"] = 43] = "CREATE_PLAN";
      ClientSideToolV22[ClientSideToolV22["LIST_MCP_RESOURCES"] = 44] = "LIST_MCP_RESOURCES";
      ClientSideToolV22[ClientSideToolV22["READ_MCP_RESOURCE"] = 45] = "READ_MCP_RESOURCE";
      ClientSideToolV22[ClientSideToolV22["READ_PROJECT"] = 46] = "READ_PROJECT";
      ClientSideToolV22[ClientSideToolV22["UPDATE_PROJECT"] = 47] = "UPDATE_PROJECT";
      ClientSideToolV22[ClientSideToolV22["TASK_V2"] = 48] = "TASK_V2";
      ClientSideToolV22[ClientSideToolV22["CALL_MCP_TOOL"] = 49] = "CALL_MCP_TOOL";
      ClientSideToolV22[ClientSideToolV22["APPLY_AGENT_DIFF"] = 50] = "APPLY_AGENT_DIFF";
      ClientSideToolV22[ClientSideToolV22["ASK_QUESTION"] = 51] = "ASK_QUESTION";
      ClientSideToolV22[ClientSideToolV22["SWITCH_MODE"] = 52] = "SWITCH_MODE";
      ClientSideToolV22[ClientSideToolV22["GENERATE_IMAGE"] = 53] = "GENERATE_IMAGE";
      ClientSideToolV22[ClientSideToolV22["COMPUTER_USE"] = 54] = "COMPUTER_USE";
      ClientSideToolV22[ClientSideToolV22["WRITE_SHELL_STDIN"] = 55] = "WRITE_SHELL_STDIN";
      ClientSideToolV22[ClientSideToolV22["RECORD_SCREEN"] = 56] = "RECORD_SCREEN";
      ClientSideToolV22[ClientSideToolV22["WEB_FETCH"] = 57] = "WEB_FETCH";
      ClientSideToolV22[ClientSideToolV22["REPORT_BUGFIX_RESULTS"] = 58] = "REPORT_BUGFIX_RESULTS";
      ClientSideToolV22[ClientSideToolV22["AI_ATTRIBUTION"] = 59] = "AI_ATTRIBUTION";
      ClientSideToolV22[ClientSideToolV22["MCP_AUTH"] = 60] = "MCP_AUTH";
      ClientSideToolV22[ClientSideToolV22["REFLECT"] = 61] = "REFLECT";
      ClientSideToolV22[ClientSideToolV22["AWAIT"] = 62] = "AWAIT";
      ClientSideToolV22[ClientSideToolV22["GET_MCP_TOOLS"] = 63] = "GET_MCP_TOOLS";
      ClientSideToolV22[ClientSideToolV22["SEND_TO_USER"] = 65] = "SEND_TO_USER";
      ClientSideToolV22[ClientSideToolV22["CONNECT_SCM"] = 66] = "CONNECT_SCM";
    })(ClientSideToolV2 || (ClientSideToolV2 = {}));
    proto3.util.setEnumType(ClientSideToolV2, "aiserver.v1.ClientSideToolV2", [
      { no: 0, name: "CLIENT_SIDE_TOOL_V2_UNSPECIFIED" },
      { no: 1, name: "CLIENT_SIDE_TOOL_V2_READ_SEMSEARCH_FILES" },
      { no: 3, name: "CLIENT_SIDE_TOOL_V2_RIPGREP_SEARCH" },
      { no: 5, name: "CLIENT_SIDE_TOOL_V2_READ_FILE" },
      { no: 6, name: "CLIENT_SIDE_TOOL_V2_LIST_DIR" },
      { no: 7, name: "CLIENT_SIDE_TOOL_V2_EDIT_FILE" },
      { no: 8, name: "CLIENT_SIDE_TOOL_V2_FILE_SEARCH" },
      { no: 9, name: "CLIENT_SIDE_TOOL_V2_SEMANTIC_SEARCH_FULL" },
      { no: 11, name: "CLIENT_SIDE_TOOL_V2_DELETE_FILE" },
      { no: 12, name: "CLIENT_SIDE_TOOL_V2_REAPPLY" },
      { no: 15, name: "CLIENT_SIDE_TOOL_V2_RUN_TERMINAL_COMMAND_V2" },
      { no: 16, name: "CLIENT_SIDE_TOOL_V2_FETCH_RULES" },
      { no: 18, name: "CLIENT_SIDE_TOOL_V2_WEB_SEARCH" },
      { no: 19, name: "CLIENT_SIDE_TOOL_V2_MCP" },
      { no: 23, name: "CLIENT_SIDE_TOOL_V2_SEARCH_SYMBOLS" },
      { no: 24, name: "CLIENT_SIDE_TOOL_V2_BACKGROUND_COMPOSER_FOLLOWUP" },
      { no: 25, name: "CLIENT_SIDE_TOOL_V2_KNOWLEDGE_BASE" },
      { no: 26, name: "CLIENT_SIDE_TOOL_V2_FETCH_PULL_REQUEST" },
      { no: 27, name: "CLIENT_SIDE_TOOL_V2_DEEP_SEARCH" },
      { no: 28, name: "CLIENT_SIDE_TOOL_V2_CREATE_DIAGRAM" },
      { no: 29, name: "CLIENT_SIDE_TOOL_V2_FIX_LINTS" },
      { no: 30, name: "CLIENT_SIDE_TOOL_V2_READ_LINTS" },
      { no: 31, name: "CLIENT_SIDE_TOOL_V2_GO_TO_DEFINITION" },
      { no: 32, name: "CLIENT_SIDE_TOOL_V2_TASK" },
      { no: 33, name: "CLIENT_SIDE_TOOL_V2_AWAIT_TASK" },
      { no: 34, name: "CLIENT_SIDE_TOOL_V2_TODO_READ" },
      { no: 35, name: "CLIENT_SIDE_TOOL_V2_TODO_WRITE" },
      { no: 38, name: "CLIENT_SIDE_TOOL_V2_EDIT_FILE_V2" },
      { no: 39, name: "CLIENT_SIDE_TOOL_V2_LIST_DIR_V2" },
      { no: 40, name: "CLIENT_SIDE_TOOL_V2_READ_FILE_V2" },
      { no: 41, name: "CLIENT_SIDE_TOOL_V2_RIPGREP_RAW_SEARCH" },
      { no: 42, name: "CLIENT_SIDE_TOOL_V2_GLOB_FILE_SEARCH" },
      { no: 43, name: "CLIENT_SIDE_TOOL_V2_CREATE_PLAN" },
      { no: 44, name: "CLIENT_SIDE_TOOL_V2_LIST_MCP_RESOURCES" },
      { no: 45, name: "CLIENT_SIDE_TOOL_V2_READ_MCP_RESOURCE" },
      { no: 46, name: "CLIENT_SIDE_TOOL_V2_READ_PROJECT" },
      { no: 47, name: "CLIENT_SIDE_TOOL_V2_UPDATE_PROJECT" },
      { no: 48, name: "CLIENT_SIDE_TOOL_V2_TASK_V2" },
      { no: 49, name: "CLIENT_SIDE_TOOL_V2_CALL_MCP_TOOL" },
      { no: 50, name: "CLIENT_SIDE_TOOL_V2_APPLY_AGENT_DIFF" },
      { no: 51, name: "CLIENT_SIDE_TOOL_V2_ASK_QUESTION" },
      { no: 52, name: "CLIENT_SIDE_TOOL_V2_SWITCH_MODE" },
      { no: 53, name: "CLIENT_SIDE_TOOL_V2_GENERATE_IMAGE" },
      { no: 54, name: "CLIENT_SIDE_TOOL_V2_COMPUTER_USE" },
      { no: 55, name: "CLIENT_SIDE_TOOL_V2_WRITE_SHELL_STDIN" },
      { no: 56, name: "CLIENT_SIDE_TOOL_V2_RECORD_SCREEN" },
      { no: 57, name: "CLIENT_SIDE_TOOL_V2_WEB_FETCH" },
      { no: 58, name: "CLIENT_SIDE_TOOL_V2_REPORT_BUGFIX_RESULTS" },
      { no: 59, name: "CLIENT_SIDE_TOOL_V2_AI_ATTRIBUTION" },
      { no: 60, name: "CLIENT_SIDE_TOOL_V2_MCP_AUTH" },
      { no: 61, name: "CLIENT_SIDE_TOOL_V2_REFLECT" },
      { no: 62, name: "CLIENT_SIDE_TOOL_V2_AWAIT" },
      { no: 63, name: "CLIENT_SIDE_TOOL_V2_GET_MCP_TOOLS" },
      { no: 65, name: "CLIENT_SIDE_TOOL_V2_SEND_TO_USER" },
      { no: 66, name: "CLIENT_SIDE_TOOL_V2_CONNECT_SCM" }
    ]);
    (function(ShellType2) {
      ShellType2[ShellType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ShellType2[ShellType2["BASH"] = 1] = "BASH";
      ShellType2[ShellType2["POWERSHELL"] = 2] = "POWERSHELL";
    })(ShellType || (ShellType = {}));
    proto3.util.setEnumType(ShellType, "aiserver.v1.ShellType", [
      { no: 0, name: "SHELL_TYPE_UNSPECIFIED" },
      { no: 1, name: "SHELL_TYPE_BASH" },
      { no: 2, name: "SHELL_TYPE_POWERSHELL" }
    ]);
    (function(BuiltinTool2) {
      BuiltinTool2[BuiltinTool2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BuiltinTool2[BuiltinTool2["SEARCH"] = 1] = "SEARCH";
      BuiltinTool2[BuiltinTool2["READ_CHUNK"] = 2] = "READ_CHUNK";
      BuiltinTool2[BuiltinTool2["GOTODEF"] = 3] = "GOTODEF";
      BuiltinTool2[BuiltinTool2["EDIT"] = 4] = "EDIT";
      BuiltinTool2[BuiltinTool2["UNDO_EDIT"] = 5] = "UNDO_EDIT";
      BuiltinTool2[BuiltinTool2["END"] = 6] = "END";
      BuiltinTool2[BuiltinTool2["NEW_FILE"] = 7] = "NEW_FILE";
      BuiltinTool2[BuiltinTool2["ADD_TEST"] = 8] = "ADD_TEST";
      BuiltinTool2[BuiltinTool2["RUN_TEST"] = 9] = "RUN_TEST";
      BuiltinTool2[BuiltinTool2["DELETE_TEST"] = 10] = "DELETE_TEST";
      BuiltinTool2[BuiltinTool2["SAVE_FILE"] = 11] = "SAVE_FILE";
      BuiltinTool2[BuiltinTool2["GET_TESTS"] = 12] = "GET_TESTS";
      BuiltinTool2[BuiltinTool2["GET_SYMBOLS"] = 13] = "GET_SYMBOLS";
      BuiltinTool2[BuiltinTool2["SEMANTIC_SEARCH"] = 14] = "SEMANTIC_SEARCH";
      BuiltinTool2[BuiltinTool2["GET_PROJECT_STRUCTURE"] = 15] = "GET_PROJECT_STRUCTURE";
      BuiltinTool2[BuiltinTool2["CREATE_RM_FILES"] = 16] = "CREATE_RM_FILES";
      BuiltinTool2[BuiltinTool2["RUN_TERMINAL_COMMANDS"] = 17] = "RUN_TERMINAL_COMMANDS";
      BuiltinTool2[BuiltinTool2["NEW_EDIT"] = 18] = "NEW_EDIT";
      BuiltinTool2[BuiltinTool2["READ_WITH_LINTER"] = 19] = "READ_WITH_LINTER";
    })(BuiltinTool || (BuiltinTool = {}));
    proto3.util.setEnumType(BuiltinTool, "aiserver.v1.BuiltinTool", [
      { no: 0, name: "BUILTIN_TOOL_UNSPECIFIED" },
      { no: 1, name: "BUILTIN_TOOL_SEARCH" },
      { no: 2, name: "BUILTIN_TOOL_READ_CHUNK" },
      { no: 3, name: "BUILTIN_TOOL_GOTODEF" },
      { no: 4, name: "BUILTIN_TOOL_EDIT" },
      { no: 5, name: "BUILTIN_TOOL_UNDO_EDIT" },
      { no: 6, name: "BUILTIN_TOOL_END" },
      { no: 7, name: "BUILTIN_TOOL_NEW_FILE" },
      { no: 8, name: "BUILTIN_TOOL_ADD_TEST" },
      { no: 9, name: "BUILTIN_TOOL_RUN_TEST" },
      { no: 10, name: "BUILTIN_TOOL_DELETE_TEST" },
      { no: 11, name: "BUILTIN_TOOL_SAVE_FILE" },
      { no: 12, name: "BUILTIN_TOOL_GET_TESTS" },
      { no: 13, name: "BUILTIN_TOOL_GET_SYMBOLS" },
      { no: 14, name: "BUILTIN_TOOL_SEMANTIC_SEARCH" },
      { no: 15, name: "BUILTIN_TOOL_GET_PROJECT_STRUCTURE" },
      { no: 16, name: "BUILTIN_TOOL_CREATE_RM_FILES" },
      { no: 17, name: "BUILTIN_TOOL_RUN_TERMINAL_COMMANDS" },
      { no: 18, name: "BUILTIN_TOOL_NEW_EDIT" },
      { no: 19, name: "BUILTIN_TOOL_READ_WITH_LINTER" }
    ]);
    (function(RunTerminalCommandEndedReason2) {
      RunTerminalCommandEndedReason2[RunTerminalCommandEndedReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RunTerminalCommandEndedReason2[RunTerminalCommandEndedReason2["EXECUTION_COMPLETED"] = 1] = "EXECUTION_COMPLETED";
      RunTerminalCommandEndedReason2[RunTerminalCommandEndedReason2["EXECUTION_ABORTED"] = 2] = "EXECUTION_ABORTED";
      RunTerminalCommandEndedReason2[RunTerminalCommandEndedReason2["EXECUTION_FAILED"] = 3] = "EXECUTION_FAILED";
      RunTerminalCommandEndedReason2[RunTerminalCommandEndedReason2["ERROR_OCCURRED_CHECKING_REASON"] = 4] = "ERROR_OCCURRED_CHECKING_REASON";
      RunTerminalCommandEndedReason2[RunTerminalCommandEndedReason2["IDLE_TIMEOUT"] = 5] = "IDLE_TIMEOUT";
    })(RunTerminalCommandEndedReason || (RunTerminalCommandEndedReason = {}));
    proto3.util.setEnumType(RunTerminalCommandEndedReason, "aiserver.v1.RunTerminalCommandEndedReason", [
      { no: 0, name: "RUN_TERMINAL_COMMAND_ENDED_REASON_UNSPECIFIED" },
      { no: 1, name: "RUN_TERMINAL_COMMAND_ENDED_REASON_EXECUTION_COMPLETED" },
      { no: 2, name: "RUN_TERMINAL_COMMAND_ENDED_REASON_EXECUTION_ABORTED" },
      { no: 3, name: "RUN_TERMINAL_COMMAND_ENDED_REASON_EXECUTION_FAILED" },
      { no: 4, name: "RUN_TERMINAL_COMMAND_ENDED_REASON_ERROR_OCCURRED_CHECKING_REASON" },
      { no: 5, name: "RUN_TERMINAL_COMMAND_ENDED_REASON_IDLE_TIMEOUT" }
    ]);
    ReapplyParams = class _ReapplyParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReapplyParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReapplyParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReapplyParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReapplyParams, a, b2);
      }
    };
    ReapplyParams.runtime = proto3;
    ReapplyParams.typeName = "aiserver.v1.ReapplyParams";
    ReapplyParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ApplyAgentDiffParams = class _ApplyAgentDiffParams extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ApplyAgentDiffParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ApplyAgentDiffParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ApplyAgentDiffParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ApplyAgentDiffParams, a, b2);
      }
    };
    ApplyAgentDiffParams.runtime = proto3;
    ApplyAgentDiffParams.typeName = "aiserver.v1.ApplyAgentDiffParams";
    ApplyAgentDiffParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReapplyResult = class _ReapplyResult extends Message {
      constructor(data) {
        super();
        this.isApplied = false;
        this.applyFailed = false;
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReapplyResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReapplyResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReapplyResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReapplyResult, a, b2);
      }
    };
    ReapplyResult.runtime = proto3;
    ReapplyResult.typeName = "aiserver.v1.ReapplyResult";
    ReapplyResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diff", kind: "message", T: EditFileResult_FileDiff },
      {
        no: 2,
        name: "is_applied",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "apply_failed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "linter_errors", kind: "message", T: LinterError, repeated: true },
      { no: 5, name: "rejected", kind: "scalar", T: 8, opt: true }
    ]);
    FetchRulesParams = class _FetchRulesParams extends Message {
      constructor(data) {
        super();
        this.ruleNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRulesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRulesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRulesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRulesParams, a, b2);
      }
    };
    FetchRulesParams.runtime = proto3;
    FetchRulesParams.typeName = "aiserver.v1.FetchRulesParams";
    FetchRulesParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rule_names", kind: "scalar", T: 9, repeated: true }
    ]);
    FetchRulesResult = class _FetchRulesResult extends Message {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRulesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRulesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRulesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRulesResult, a, b2);
      }
    };
    FetchRulesResult.runtime = proto3;
    FetchRulesResult.typeName = "aiserver.v1.FetchRulesResult";
    FetchRulesResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rules", kind: "message", T: CursorRule, repeated: true }
    ]);
    ReapplyStream = class _ReapplyStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReapplyStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReapplyStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReapplyStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReapplyStream, a, b2);
      }
    };
    ReapplyStream.runtime = proto3;
    ReapplyStream.typeName = "aiserver.v1.ReapplyStream";
    ReapplyStream.fields = proto3.util.newFieldList(() => []);
    SemanticSearchArguments = class _SemanticSearchArguments extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.targetDirectories = [];
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchArguments().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchArguments().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchArguments().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchArguments, a, b2);
      }
    };
    SemanticSearchArguments.runtime = proto3;
    SemanticSearchArguments.typeName = "aiserver.v1.SemanticSearchArguments";
    SemanticSearchArguments.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "target_directories", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "explanation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ToolResultError = class _ToolResultError extends Message {
      constructor(data) {
        super();
        this.clientVisibleErrorMessage = "";
        this.modelVisibleErrorMessage = "";
        this.errorDetails = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultError, a, b2);
      }
    };
    ToolResultError.runtime = proto3;
    ToolResultError.typeName = "aiserver.v1.ToolResultError";
    ToolResultError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "client_visible_error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "model_visible_error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "actual_error_message_only_send_from_client_to_server_never_the_other_way_around_because_that_may_be_a_security_risk", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "edit_file_error_details", kind: "message", T: ToolResultError_EditFileError, oneof: "error_details" },
      { no: 6, name: "search_replace_error_details", kind: "message", T: ToolResultError_SearchReplaceError, oneof: "error_details" }
    ]);
    ToolResultError_EditFileError = class _ToolResultError_EditFileError extends Message {
      constructor(data) {
        super();
        this.numLinesInFileBeforeEdit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultError_EditFileError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultError_EditFileError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultError_EditFileError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultError_EditFileError, a, b2);
      }
    };
    ToolResultError_EditFileError.runtime = proto3;
    ToolResultError_EditFileError.typeName = "aiserver.v1.ToolResultError.EditFileError";
    ToolResultError_EditFileError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "num_lines_in_file_before_edit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ToolResultError_SearchReplaceError = class _ToolResultError_SearchReplaceError extends Message {
      constructor(data) {
        super();
        this.numLinesInFileBeforeEdit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultError_SearchReplaceError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultError_SearchReplaceError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultError_SearchReplaceError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultError_SearchReplaceError, a, b2);
      }
    };
    ToolResultError_SearchReplaceError.runtime = proto3;
    ToolResultError_SearchReplaceError.typeName = "aiserver.v1.ToolResultError.SearchReplaceError";
    ToolResultError_SearchReplaceError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "num_lines_in_file_before_edit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ClientSideToolV2Call = class _ClientSideToolV2Call extends Message {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.params = { case: void 0 };
        this.toolCallId = "";
        this.name = "";
        this.isStreaming = false;
        this.isLastMessage = false;
        this.internal = false;
        this.rawArgs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientSideToolV2Call().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientSideToolV2Call().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientSideToolV2Call().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientSideToolV2Call, a, b2);
      }
    };
    ClientSideToolV2Call.runtime = proto3;
    ClientSideToolV2Call.typeName = "aiserver.v1.ClientSideToolV2Call";
    ClientSideToolV2Call.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(ClientSideToolV2) },
      { no: 2, name: "read_semsearch_files_params", kind: "message", T: ReadSemsearchFilesParams, oneof: "params" },
      { no: 5, name: "ripgrep_search_params", kind: "message", T: RipgrepSearchParams, oneof: "params" },
      { no: 8, name: "read_file_params", kind: "message", T: ReadFileParams, oneof: "params" },
      { no: 12, name: "list_dir_params", kind: "message", T: ListDirParams, oneof: "params" },
      { no: 13, name: "edit_file_params", kind: "message", T: EditFileParams, oneof: "params" },
      { no: 16, name: "file_search_params", kind: "message", T: ToolCallFileSearchParams, oneof: "params" },
      { no: 17, name: "semantic_search_full_params", kind: "message", T: SemanticSearchFullParams, oneof: "params" },
      { no: 19, name: "delete_file_params", kind: "message", T: DeleteFileParams, oneof: "params" },
      { no: 20, name: "reapply_params", kind: "message", T: ReapplyParams, oneof: "params" },
      { no: 23, name: "run_terminal_command_v2_params", kind: "message", T: RunTerminalCommandV2Params, oneof: "params" },
      { no: 24, name: "fetch_rules_params", kind: "message", T: FetchRulesParams, oneof: "params" },
      { no: 26, name: "web_search_params", kind: "message", T: WebSearchParams, oneof: "params" },
      { no: 27, name: "mcp_params", kind: "message", T: MCPParams, oneof: "params" },
      { no: 31, name: "search_symbols_params", kind: "message", T: SearchSymbolsParams, oneof: "params" },
      { no: 41, name: "gotodef_params", kind: "message", T: GotodefParams, oneof: "params" },
      { no: 32, name: "background_composer_followup_params", kind: "message", T: BackgroundComposerFollowupParams, oneof: "params" },
      { no: 33, name: "knowledge_base_params", kind: "message", T: KnowledgeBaseParams, oneof: "params" },
      { no: 34, name: "fetch_pull_request_params", kind: "message", T: FetchPullRequestParams, oneof: "params" },
      { no: 35, name: "deep_search_params", kind: "message", T: DeepSearchParams, oneof: "params" },
      { no: 36, name: "create_diagram_params", kind: "message", T: CreateDiagramParams, oneof: "params" },
      { no: 37, name: "fix_lints_params", kind: "message", T: FixLintsParams, oneof: "params" },
      { no: 38, name: "read_lints_params", kind: "message", T: ReadLintsParams, oneof: "params" },
      { no: 42, name: "task_params", kind: "message", T: TaskParams, oneof: "params" },
      { no: 43, name: "await_task_params", kind: "message", T: AwaitTaskParams, oneof: "params" },
      { no: 44, name: "todo_read_params", kind: "message", T: TodoReadParams, oneof: "params" },
      { no: 45, name: "todo_write_params", kind: "message", T: TodoWriteParams, oneof: "params" },
      { no: 50, name: "edit_file_v2_params", kind: "message", T: EditFileV2Params, oneof: "params" },
      { no: 52, name: "list_dir_v2_params", kind: "message", T: ListDirV2Params, oneof: "params" },
      { no: 53, name: "read_file_v2_params", kind: "message", T: ReadFileV2Params, oneof: "params" },
      { no: 54, name: "ripgrep_raw_search_params", kind: "message", T: RipgrepRawSearchParams, oneof: "params" },
      { no: 55, name: "glob_file_search_params", kind: "message", T: GlobFileSearchParams, oneof: "params" },
      { no: 56, name: "create_plan_params", kind: "message", T: CreatePlanParams, oneof: "params" },
      { no: 57, name: "list_mcp_resources_params", kind: "message", T: ListMcpResourcesParams, oneof: "params" },
      { no: 58, name: "read_mcp_resource_params", kind: "message", T: ReadMcpResourceParams, oneof: "params" },
      { no: 59, name: "read_project_params", kind: "message", T: ReadProjectParams, oneof: "params" },
      { no: 60, name: "update_project_params", kind: "message", T: UpdateProjectParams, oneof: "params" },
      { no: 61, name: "task_v2_params", kind: "message", T: TaskV2Params, oneof: "params" },
      { no: 62, name: "call_mcp_tool_params", kind: "message", T: CallMcpToolParams, oneof: "params" },
      { no: 63, name: "apply_agent_diff_params", kind: "message", T: ApplyAgentDiffParams, oneof: "params" },
      { no: 64, name: "ask_question_params", kind: "message", T: AskQuestionParams, oneof: "params" },
      { no: 65, name: "switch_mode_params", kind: "message", T: SwitchModeParams, oneof: "params" },
      { no: 66, name: "computer_use_params", kind: "message", T: ComputerUseParams, oneof: "params" },
      { no: 67, name: "write_shell_stdin_params", kind: "message", T: WriteShellStdinArgs, oneof: "params" },
      { no: 68, name: "record_screen_params", kind: "message", T: RecordScreenArgs, oneof: "params" },
      { no: 69, name: "web_fetch_params", kind: "message", T: WebFetchParams, oneof: "params" },
      { no: 70, name: "report_bugfix_results_params", kind: "message", T: ReportBugfixResultsParams, oneof: "params" },
      { no: 71, name: "mcp_auth_params", kind: "message", T: McpAuthParams, oneof: "params" },
      { no: 72, name: "get_mcp_tools_params", kind: "message", T: GetMcpToolsParams, oneof: "params" },
      { no: 73, name: "connect_scm_params", kind: "message", T: ConnectScmParams, oneof: "params" },
      {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "timeout_ms", kind: "scalar", T: 1, opt: true },
      {
        no: 9,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 14,
        name: "is_streaming",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 15,
        name: "is_last_message",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 51,
        name: "internal",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "raw_args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 48, name: "tool_index", kind: "scalar", T: 13, opt: true },
      { no: 49, name: "model_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    ClientSideToolV2Result = class _ClientSideToolV2Result extends Message {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.result = { case: void 0 };
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClientSideToolV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClientSideToolV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClientSideToolV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClientSideToolV2Result, a, b2);
      }
    };
    ClientSideToolV2Result.runtime = proto3;
    ClientSideToolV2Result.typeName = "aiserver.v1.ClientSideToolV2Result";
    ClientSideToolV2Result.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(ClientSideToolV2) },
      { no: 2, name: "read_semsearch_files_result", kind: "message", T: ReadSemsearchFilesResult, oneof: "result" },
      { no: 4, name: "ripgrep_search_result", kind: "message", T: RipgrepSearchResult, oneof: "result" },
      { no: 6, name: "read_file_result", kind: "message", T: ReadFileResult, oneof: "result" },
      { no: 9, name: "list_dir_result", kind: "message", T: ListDirResult, oneof: "result" },
      { no: 10, name: "edit_file_result", kind: "message", T: EditFileResult, oneof: "result" },
      { no: 11, name: "file_search_result", kind: "message", T: ToolCallFileSearchResult, oneof: "result" },
      { no: 18, name: "semantic_search_full_result", kind: "message", T: SemanticSearchFullResult, oneof: "result" },
      { no: 20, name: "delete_file_result", kind: "message", T: DeleteFileResult, oneof: "result" },
      { no: 21, name: "reapply_result", kind: "message", T: ReapplyResult, oneof: "result" },
      { no: 24, name: "run_terminal_command_v2_result", kind: "message", T: RunTerminalCommandV2Result, oneof: "result" },
      { no: 25, name: "fetch_rules_result", kind: "message", T: FetchRulesResult, oneof: "result" },
      { no: 27, name: "web_search_result", kind: "message", T: WebSearchResult2, oneof: "result" },
      { no: 28, name: "mcp_result", kind: "message", T: MCPResult, oneof: "result" },
      { no: 32, name: "search_symbols_result", kind: "message", T: SearchSymbolsResult, oneof: "result" },
      { no: 33, name: "background_composer_followup_result", kind: "message", T: BackgroundComposerFollowupResult, oneof: "result" },
      { no: 34, name: "knowledge_base_result", kind: "message", T: KnowledgeBaseResult, oneof: "result" },
      { no: 36, name: "fetch_pull_request_result", kind: "message", T: FetchPullRequestResult, oneof: "result" },
      { no: 37, name: "deep_search_result", kind: "message", T: DeepSearchResult, oneof: "result" },
      { no: 38, name: "create_diagram_result", kind: "message", T: CreateDiagramResult, oneof: "result" },
      { no: 39, name: "fix_lints_result", kind: "message", T: FixLintsResult, oneof: "result" },
      { no: 40, name: "read_lints_result", kind: "message", T: ReadLintsResult, oneof: "result" },
      { no: 41, name: "gotodef_result", kind: "message", T: GotodefResult, oneof: "result" },
      { no: 42, name: "task_result", kind: "message", T: TaskResult2, oneof: "result" },
      { no: 43, name: "await_task_result", kind: "message", T: AwaitTaskResult, oneof: "result" },
      { no: 44, name: "todo_read_result", kind: "message", T: TodoReadResult, oneof: "result" },
      { no: 45, name: "todo_write_result", kind: "message", T: TodoWriteResult, oneof: "result" },
      { no: 51, name: "edit_file_v2_result", kind: "message", T: EditFileV2Result, oneof: "result" },
      { no: 52, name: "list_dir_v2_result", kind: "message", T: ListDirV2Result, oneof: "result" },
      { no: 53, name: "read_file_v2_result", kind: "message", T: ReadFileV2Result, oneof: "result" },
      { no: 54, name: "ripgrep_raw_search_result", kind: "message", T: RipgrepRawSearchResult, oneof: "result" },
      { no: 55, name: "glob_file_search_result", kind: "message", T: GlobFileSearchResult, oneof: "result" },
      { no: 56, name: "create_plan_result", kind: "message", T: CreatePlanResult2, oneof: "result" },
      { no: 57, name: "list_mcp_resources_result", kind: "message", T: ListMcpResourcesResult, oneof: "result" },
      { no: 58, name: "read_mcp_resource_result", kind: "message", T: ReadMcpResourceResult, oneof: "result" },
      { no: 59, name: "read_project_result", kind: "message", T: ReadProjectResult, oneof: "result" },
      { no: 60, name: "update_project_result", kind: "message", T: UpdateProjectResult, oneof: "result" },
      { no: 61, name: "task_v2_result", kind: "message", T: TaskV2Result, oneof: "result" },
      { no: 62, name: "call_mcp_tool_result", kind: "message", T: CallMcpToolResult, oneof: "result" },
      { no: 63, name: "apply_agent_diff_result", kind: "message", T: ApplyAgentDiffResult, oneof: "result" },
      { no: 64, name: "ask_question_result", kind: "message", T: AskQuestionResult2, oneof: "result" },
      { no: 65, name: "switch_mode_result", kind: "message", T: SwitchModeResult2, oneof: "result" },
      { no: 66, name: "computer_use_result", kind: "message", T: ComputerUseResult2, oneof: "result" },
      { no: 67, name: "generate_image_result", kind: "message", T: GenerateImageResult, oneof: "result" },
      { no: 68, name: "write_shell_stdin_result", kind: "message", T: WriteShellStdinResult, oneof: "result" },
      { no: 69, name: "record_screen_result", kind: "message", T: RecordScreenResult, oneof: "result" },
      { no: 70, name: "web_fetch_result", kind: "message", T: WebFetchResult2, oneof: "result" },
      { no: 71, name: "report_bugfix_results_result", kind: "message", T: ReportBugfixResultsResult2, oneof: "result" },
      { no: 72, name: "ai_attribution_result", kind: "message", T: AiAttributionResult, oneof: "result" },
      { no: 73, name: "mcp_auth_result", kind: "message", T: McpAuthResult2, oneof: "result" },
      { no: 74, name: "get_mcp_tools_result", kind: "message", T: GetMcpToolsResult, oneof: "result" },
      { no: 75, name: "connect_scm_result", kind: "message", T: ConnectScmResult2, oneof: "result" },
      {
        no: 35,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "error", kind: "message", T: ToolResultError, opt: true },
      { no: 48, name: "model_call_id", kind: "scalar", T: 9, opt: true },
      { no: 49, name: "tool_index", kind: "scalar", T: 13, opt: true },
      { no: 50, name: "attachments", kind: "message", T: ToolResultAttachments, opt: true }
    ]);
    NudgeMessage = class _NudgeMessage extends Message {
      constructor(data) {
        super();
        this.rawMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NudgeMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NudgeMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NudgeMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NudgeMessage, a, b2);
      }
    };
    NudgeMessage.runtime = proto3;
    NudgeMessage.typeName = "aiserver.v1.NudgeMessage";
    NudgeMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "raw_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ToolResultAttachments = class _ToolResultAttachments extends Message {
      constructor(data) {
        super();
        this.originalTodos = [];
        this.updatedTodos = [];
        this.nudgeMessages = [];
        this.shouldShowTodoWriteReminder = false;
        this.todoReminderType = ToolResultAttachments_TodoReminderType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultAttachments().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultAttachments().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultAttachments().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultAttachments, a, b2);
      }
    };
    ToolResultAttachments.runtime = proto3;
    ToolResultAttachments.typeName = "aiserver.v1.ToolResultAttachments";
    ToolResultAttachments.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "original_todos", kind: "message", T: TodoItem2, repeated: true },
      { no: 2, name: "updated_todos", kind: "message", T: TodoItem2, repeated: true },
      { no: 3, name: "nudge_messages", kind: "message", T: NudgeMessage, repeated: true },
      {
        no: 4,
        name: "should_show_todo_write_reminder",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "todo_reminder_type", kind: "enum", T: proto3.getEnumType(ToolResultAttachments_TodoReminderType) },
      { no: 6, name: "discovery_budget_reminder", kind: "message", T: ToolResultAttachments_DiscoveryBudgetReminder, opt: true }
    ]);
    (function(ToolResultAttachments_TodoReminderType2) {
      ToolResultAttachments_TodoReminderType2[ToolResultAttachments_TodoReminderType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ToolResultAttachments_TodoReminderType2[ToolResultAttachments_TodoReminderType2["EVERY_10_TURNS"] = 1] = "EVERY_10_TURNS";
      ToolResultAttachments_TodoReminderType2[ToolResultAttachments_TodoReminderType2["AFTER_EDIT"] = 2] = "AFTER_EDIT";
    })(ToolResultAttachments_TodoReminderType || (ToolResultAttachments_TodoReminderType = {}));
    proto3.util.setEnumType(ToolResultAttachments_TodoReminderType, "aiserver.v1.ToolResultAttachments.TodoReminderType", [
      { no: 0, name: "TODO_REMINDER_TYPE_UNSPECIFIED" },
      { no: 1, name: "TODO_REMINDER_TYPE_EVERY_10_TURNS" },
      { no: 2, name: "TODO_REMINDER_TYPE_AFTER_EDIT" }
    ]);
    ToolResultAttachments_DiscoveryBudgetReminder = class _ToolResultAttachments_DiscoveryBudgetReminder extends Message {
      constructor(data) {
        super();
        this.discoveryRoundsRemaining = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResultAttachments_DiscoveryBudgetReminder().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResultAttachments_DiscoveryBudgetReminder().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResultAttachments_DiscoveryBudgetReminder().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResultAttachments_DiscoveryBudgetReminder, a, b2);
      }
    };
    ToolResultAttachments_DiscoveryBudgetReminder.runtime = proto3;
    ToolResultAttachments_DiscoveryBudgetReminder.typeName = "aiserver.v1.ToolResultAttachments.DiscoveryBudgetReminder";
    ToolResultAttachments_DiscoveryBudgetReminder.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "discovery_rounds_remaining",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "discovery_effort", kind: "scalar", T: 9, opt: true }
    ]);
    StreamedBackPartialToolCall = class _StreamedBackPartialToolCall extends Message {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.toolCallId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamedBackPartialToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamedBackPartialToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamedBackPartialToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamedBackPartialToolCall, a, b2);
      }
    };
    StreamedBackPartialToolCall.runtime = proto3;
    StreamedBackPartialToolCall.typeName = "aiserver.v1.StreamedBackPartialToolCall";
    StreamedBackPartialToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(ClientSideToolV2) },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "tool_index", kind: "scalar", T: 13, opt: true },
      { no: 5, name: "model_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    StreamedBackToolCall = class _StreamedBackToolCall extends Message {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.toolCallId = "";
        this.params = { case: void 0 };
        this.name = "";
        this.rawArgs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamedBackToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamedBackToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamedBackToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamedBackToolCall, a, b2);
      }
    };
    StreamedBackToolCall.runtime = proto3;
    StreamedBackToolCall.typeName = "aiserver.v1.StreamedBackToolCall";
    StreamedBackToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(ClientSideToolV2) },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "read_semsearch_files_stream", kind: "message", T: ReadSemsearchFilesStream, oneof: "params" },
      { no: 5, name: "ripgrep_search_stream", kind: "message", T: RipgrepSearchStream, oneof: "params" },
      { no: 7, name: "read_file_stream", kind: "message", T: ReadFileStream, oneof: "params" },
      { no: 12, name: "list_dir_stream", kind: "message", T: ListDirStream, oneof: "params" },
      { no: 13, name: "edit_file_stream", kind: "message", T: EditFileStream, oneof: "params" },
      { no: 14, name: "file_search_stream", kind: "message", T: ToolCallFileSearchStream, oneof: "params" },
      { no: 19, name: "semantic_search_full_stream", kind: "message", T: SemanticSearchFullStream, oneof: "params" },
      { no: 21, name: "delete_file_stream", kind: "message", T: DeleteFileStream, oneof: "params" },
      { no: 22, name: "reapply_stream", kind: "message", T: ReapplyStream, oneof: "params" },
      { no: 25, name: "run_terminal_command_v2_stream", kind: "message", T: RunTerminalCommandV2Stream, oneof: "params" },
      { no: 26, name: "fetch_rules_stream", kind: "message", T: FetchRulesStream, oneof: "params" },
      { no: 28, name: "web_search_stream", kind: "message", T: WebSearchStream, oneof: "params" },
      { no: 29, name: "mcp_stream", kind: "message", T: MCPStream, oneof: "params" },
      { no: 33, name: "search_symbols_stream", kind: "message", T: SearchSymbolsStream, oneof: "params" },
      { no: 41, name: "gotodef_stream", kind: "message", T: GotodefStream, oneof: "params" },
      { no: 34, name: "background_composer_followup_stream", kind: "message", T: BackgroundComposerFollowupStream, oneof: "params" },
      { no: 35, name: "knowledge_base_stream", kind: "message", T: KnowledgeBaseStream, oneof: "params" },
      { no: 36, name: "fetch_pull_request_stream", kind: "message", T: FetchPullRequestStream, oneof: "params" },
      { no: 37, name: "deep_search_stream", kind: "message", T: DeepSearchStream, oneof: "params" },
      { no: 38, name: "create_diagram_stream", kind: "message", T: CreateDiagramStream, oneof: "params" },
      { no: 39, name: "fix_lints_stream", kind: "message", T: FixLintsStream, oneof: "params" },
      { no: 40, name: "read_lints_stream", kind: "message", T: ReadLintsStream, oneof: "params" },
      { no: 42, name: "task_stream", kind: "message", T: TaskStream, oneof: "params" },
      { no: 43, name: "await_task_stream", kind: "message", T: AwaitTaskStream, oneof: "params" },
      { no: 44, name: "todo_read_stream", kind: "message", T: TodoReadStream, oneof: "params" },
      { no: 45, name: "todo_write_stream", kind: "message", T: TodoWriteStream, oneof: "params" },
      { no: 52, name: "edit_file_v2_stream", kind: "message", T: EditFileV2Stream, oneof: "params" },
      { no: 53, name: "list_dir_v2_stream", kind: "message", T: ListDirV2Stream, oneof: "params" },
      { no: 54, name: "read_file_v2_stream", kind: "message", T: ReadFileV2Stream, oneof: "params" },
      { no: 55, name: "ripgrep_raw_search_stream", kind: "message", T: RipgrepRawSearchStream, oneof: "params" },
      { no: 56, name: "glob_file_search_stream", kind: "message", T: GlobFileSearchStream, oneof: "params" },
      { no: 57, name: "create_plan_stream", kind: "message", T: CreatePlanStream, oneof: "params" },
      { no: 58, name: "list_mcp_resources_stream", kind: "message", T: ListMcpResourcesStream, oneof: "params" },
      { no: 59, name: "read_mcp_resource_stream", kind: "message", T: ReadMcpResourceStream, oneof: "params" },
      { no: 60, name: "read_project_stream", kind: "message", T: ReadProjectStream, oneof: "params" },
      { no: 61, name: "update_project_stream", kind: "message", T: UpdateProjectStream, oneof: "params" },
      { no: 62, name: "task_v2_stream", kind: "message", T: TaskV2Stream, oneof: "params" },
      { no: 63, name: "call_mcp_tool_stream", kind: "message", T: CallMcpToolStream, oneof: "params" },
      { no: 64, name: "ask_question_stream", kind: "message", T: AskQuestionStream, oneof: "params" },
      { no: 65, name: "switch_mode_stream", kind: "message", T: SwitchModeStream, oneof: "params" },
      { no: 66, name: "computer_use_stream", kind: "message", T: ComputerUseStream, oneof: "params" },
      { no: 67, name: "write_shell_stdin_stream", kind: "message", T: WriteShellStdinStream, oneof: "params" },
      { no: 68, name: "web_fetch_stream", kind: "message", T: WebFetchStream, oneof: "params" },
      { no: 69, name: "report_bugfix_results_stream", kind: "message", T: ReportBugfixResultsStream, oneof: "params" },
      { no: 70, name: "mcp_auth_stream", kind: "message", T: McpAuthStream, oneof: "params" },
      { no: 71, name: "connect_scm_stream", kind: "message", T: ConnectScmStream, oneof: "params" },
      {
        no: 8,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "raw_args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "error", kind: "message", T: ToolResultError, opt: true },
      { no: 50, name: "tool_index", kind: "scalar", T: 13, opt: true },
      { no: 51, name: "model_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    StreamedBackToolCallV2 = class _StreamedBackToolCallV2 extends Message {
      constructor(data) {
        super();
        this.tool = ClientSideToolV2.UNSPECIFIED;
        this.toolCallId = "";
        this.params = { case: void 0 };
        this.name = "";
        this.rawArgs = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StreamedBackToolCallV2().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StreamedBackToolCallV2().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StreamedBackToolCallV2().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamedBackToolCallV2, a, b2);
      }
    };
    StreamedBackToolCallV2.runtime = proto3;
    StreamedBackToolCallV2.typeName = "aiserver.v1.StreamedBackToolCallV2";
    StreamedBackToolCallV2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(ClientSideToolV2) },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "read_semsearch_files_params", kind: "message", T: ReadSemsearchFilesParams, oneof: "params" },
      { no: 5, name: "ripgrep_search_params", kind: "message", T: RipgrepSearchParams, oneof: "params" },
      { no: 9, name: "read_file_params", kind: "message", T: ReadFileParams, oneof: "params" },
      { no: 12, name: "list_dir_params", kind: "message", T: ListDirParams, oneof: "params" },
      { no: 13, name: "edit_file_params", kind: "message", T: EditFileParams, oneof: "params" },
      { no: 16, name: "file_search_params", kind: "message", T: ToolCallFileSearchParams, oneof: "params" },
      { no: 17, name: "semantic_search_full_params", kind: "message", T: SemanticSearchFullParams, oneof: "params" },
      { no: 19, name: "delete_file_params", kind: "message", T: DeleteFileParams, oneof: "params" },
      { no: 20, name: "reapply_params", kind: "message", T: ReapplyParams, oneof: "params" },
      { no: 23, name: "run_terminal_command_v2_params", kind: "message", T: RunTerminalCommandV2Params, oneof: "params" },
      { no: 24, name: "fetch_rules_params", kind: "message", T: FetchRulesParams, oneof: "params" },
      { no: 26, name: "web_search_params", kind: "message", T: WebSearchParams, oneof: "params" },
      { no: 27, name: "mcp_params", kind: "message", T: MCPParams, oneof: "params" },
      { no: 31, name: "search_symbols_params", kind: "message", T: SearchSymbolsParams, oneof: "params" },
      { no: 41, name: "gotodef_params", kind: "message", T: GotodefParams, oneof: "params" },
      { no: 32, name: "background_composer_followup_params", kind: "message", T: BackgroundComposerFollowupParams, oneof: "params" },
      { no: 33, name: "knowledge_base_params", kind: "message", T: KnowledgeBaseParams, oneof: "params" },
      { no: 34, name: "fetch_pull_request_params", kind: "message", T: FetchPullRequestParams, oneof: "params" },
      { no: 35, name: "deep_search_params", kind: "message", T: DeepSearchParams, oneof: "params" },
      { no: 36, name: "create_diagram_params", kind: "message", T: CreateDiagramParams, oneof: "params" },
      { no: 37, name: "fix_lints_params", kind: "message", T: FixLintsParams, oneof: "params" },
      { no: 38, name: "read_lints_params", kind: "message", T: ReadLintsParams, oneof: "params" },
      { no: 42, name: "task_params", kind: "message", T: TaskParams, oneof: "params" },
      { no: 43, name: "await_task_params", kind: "message", T: AwaitTaskParams, oneof: "params" },
      { no: 44, name: "todo_read_params", kind: "message", T: TodoReadParams, oneof: "params" },
      { no: 45, name: "todo_write_params", kind: "message", T: TodoWriteParams, oneof: "params" },
      { no: 48, name: "edit_file_v2_params", kind: "message", T: EditFileV2Params, oneof: "params" },
      { no: 49, name: "list_dir_v2_params", kind: "message", T: ListDirV2Params, oneof: "params" },
      { no: 61, name: "read_file_v2_params", kind: "message", T: ReadFileV2Params, oneof: "params" },
      { no: 62, name: "ripgrep_raw_search_params", kind: "message", T: RipgrepRawSearchParams, oneof: "params" },
      { no: 63, name: "glob_file_search_params", kind: "message", T: GlobFileSearchParams, oneof: "params" },
      { no: 64, name: "create_plan_params", kind: "message", T: CreatePlanParams, oneof: "params" },
      { no: 65, name: "list_mcp_resources_params", kind: "message", T: ListMcpResourcesParams, oneof: "params" },
      { no: 66, name: "read_mcp_resource_params", kind: "message", T: ReadMcpResourceParams, oneof: "params" },
      { no: 67, name: "read_project_params", kind: "message", T: ReadProjectParams, oneof: "params" },
      { no: 68, name: "update_project_params", kind: "message", T: UpdateProjectParams, oneof: "params" },
      { no: 69, name: "task_v2_params", kind: "message", T: TaskV2Params, oneof: "params" },
      { no: 70, name: "call_mcp_tool_params", kind: "message", T: CallMcpToolParams, oneof: "params" },
      { no: 71, name: "apply_agent_diff_params", kind: "message", T: ApplyAgentDiffParams, oneof: "params" },
      { no: 72, name: "ask_question_params", kind: "message", T: AskQuestionParams, oneof: "params" },
      { no: 73, name: "switch_mode_params", kind: "message", T: SwitchModeParams, oneof: "params" },
      { no: 74, name: "computer_use_params", kind: "message", T: ComputerUseParams, oneof: "params" },
      { no: 75, name: "write_shell_stdin_params", kind: "message", T: WriteShellStdinArgs, oneof: "params" },
      { no: 76, name: "record_screen_params", kind: "message", T: RecordScreenArgs, oneof: "params" },
      { no: 77, name: "web_fetch_params", kind: "message", T: WebFetchParams, oneof: "params" },
      { no: 78, name: "report_bugfix_results_params", kind: "message", T: ReportBugfixResultsParams, oneof: "params" },
      { no: 79, name: "mcp_auth_params", kind: "message", T: McpAuthParams, oneof: "params" },
      { no: 80, name: "get_mcp_tools_params", kind: "message", T: GetMcpToolsParams, oneof: "params" },
      { no: 81, name: "connect_scm_params", kind: "message", T: ConnectScmParams, oneof: "params" },
      {
        no: 8,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "raw_args",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 11, name: "error", kind: "message", T: ToolResultError, opt: true },
      { no: 50, name: "tool_index", kind: "scalar", T: 13, opt: true },
      { no: 51, name: "model_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    EditFileV2Params = class _EditFileV2Params extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.streamingEdit = { case: void 0 };
        this.shouldSendBackLinterErrors = false;
        this.resultForModel = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Params, a, b2);
      }
    };
    EditFileV2Params.runtime = proto3;
    EditFileV2Params.typeName = "aiserver.v1.EditFileV2Params";
    EditFileV2Params.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "contents_after_edit", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "waiting_for_file_contents", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "text", kind: "message", T: EditFileV2Params_StreamingEditText, oneof: "streaming_edit" },
      { no: 5, name: "code", kind: "message", T: EditFileV2Params_StreamingEditCode, oneof: "streaming_edit" },
      {
        no: 6,
        name: "should_send_back_linter_errors",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "diff", kind: "message", T: EditFileResult_FileDiff, opt: true },
      {
        no: 8,
        name: "result_for_model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 9, name: "streaming_content", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "no_codeblock", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "cloud_agent_edit", kind: "scalar", T: 8, opt: true }
    ]);
    EditFileV2Params_StreamingEditText = class _EditFileV2Params_StreamingEditText extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Params_StreamingEditText().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Params_StreamingEditText().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Params_StreamingEditText().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Params_StreamingEditText, a, b2);
      }
    };
    EditFileV2Params_StreamingEditText.runtime = proto3;
    EditFileV2Params_StreamingEditText.typeName = "aiserver.v1.EditFileV2Params.StreamingEditText";
    EditFileV2Params_StreamingEditText.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditFileV2Params_StreamingEditCode = class _EditFileV2Params_StreamingEditCode extends Message {
      constructor(data) {
        super();
        this.code = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Params_StreamingEditCode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Params_StreamingEditCode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Params_StreamingEditCode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Params_StreamingEditCode, a, b2);
      }
    };
    EditFileV2Params_StreamingEditCode.runtime = proto3;
    EditFileV2Params_StreamingEditCode.typeName = "aiserver.v1.EditFileV2Params.StreamingEditCode";
    EditFileV2Params_StreamingEditCode.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "code",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditFileV2Result = class _EditFileV2Result extends Message {
      constructor(data) {
        super();
        this.fileWasCreated = false;
        this.linterErrors = [];
        this.sentBackLinterErrors = false;
        this.shouldAutoFixLints = false;
        this.resultForModel = "";
        this.afterContentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Result, a, b2);
      }
    };
    EditFileV2Result.runtime = proto3;
    EditFileV2Result.typeName = "aiserver.v1.EditFileV2Result";
    EditFileV2Result.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "contents_before_edit", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "eol_sequence", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "detected_language", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "file_was_created",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "diff", kind: "message", T: EditFileResult_FileDiff, opt: true },
      { no: 4, name: "rejected", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "linter_errors", kind: "message", T: LinterError, repeated: true },
      {
        no: 6,
        name: "sent_back_linter_errors",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 8,
        name: "should_auto_fix_lints",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "human_review_v2", kind: "message", T: HumanReview, opt: true },
      {
        no: 10,
        name: "result_for_model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 12, name: "contents_after_edit", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "before_content_id", kind: "scalar", T: 9, opt: true },
      {
        no: 14,
        name: "after_content_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditFileV2Stream = class _EditFileV2Stream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileV2Stream, a, b2);
      }
    };
    EditFileV2Stream.runtime = proto3;
    EditFileV2Stream.typeName = "aiserver.v1.EditFileV2Stream";
    EditFileV2Stream.fields = proto3.util.newFieldList(() => []);
    EditFileParams = class _EditFileParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.language = "";
        this.blocking = false;
        this.contents = "";
        this.lineRanges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileParams, a, b2);
      }
    };
    EditFileParams.runtime = proto3;
    EditFileParams.typeName = "aiserver.v1.EditFileParams";
    EditFileParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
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
        no: 4,
        name: "blocking",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "instructions", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "should_edit_file_fail_for_large_files", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "old_string", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "new_string", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "allow_multiple_matches", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "use_whitespace_insensitive_fallback", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "use_did_you_mean_fuzzy_match", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "gracefully_handle_recoverable_errors", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "line_ranges", kind: "message", T: LineRange, repeated: true },
      { no: 13, name: "notebook_cell_idx", kind: "scalar", T: 5, opt: true },
      { no: 14, name: "is_new_cell", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "cell_language", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "edit_category", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "should_eagerly_process_lints", kind: "scalar", T: 8, opt: true }
    ]);
    EditFileResult = class _EditFileResult extends Message {
      constructor(data) {
        super();
        this.isApplied = false;
        this.applyFailed = false;
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult, a, b2);
      }
    };
    EditFileResult.runtime = proto3;
    EditFileResult.typeName = "aiserver.v1.EditFileResult";
    EditFileResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diff", kind: "message", T: EditFileResult_FileDiff },
      {
        no: 2,
        name: "is_applied",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "apply_failed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "linter_errors", kind: "message", T: LinterError, repeated: true },
      { no: 5, name: "rejected", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "num_matches", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "whitespace_insensitive_fallback_found_match", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "no_match_found_in_line_ranges", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "recoverable_error", kind: "message", T: EditFileResult_RecoverableError, opt: true },
      { no: 9, name: "num_lines_in_file", kind: "scalar", T: 5, opt: true },
      { no: 10, name: "is_subagent_edit", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "diff_became_no_op_due_to_on_save_fixes", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "human_review", kind: "message", T: EditFileResult_EditFileHumanReview, opt: true },
      { no: 14, name: "human_feedback", kind: "message", T: EditFileResult_HumanFeedback, opt: true },
      { no: 15, name: "should_eagerly_process_lints", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "human_review_v2", kind: "message", T: HumanReview, opt: true },
      { no: 17, name: "were_all_new_linter_errors_resolved_by_this_edit", kind: "scalar", T: 8, opt: true }
    ]);
    EditFileResult_FileDiff = class _EditFileResult_FileDiff extends Message {
      constructor(data) {
        super();
        this.chunks = [];
        this.editor = EditFileResult_FileDiff_Editor.UNSPECIFIED;
        this.hitTimeout = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_FileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_FileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_FileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_FileDiff, a, b2);
      }
    };
    EditFileResult_FileDiff.runtime = proto3;
    EditFileResult_FileDiff.typeName = "aiserver.v1.EditFileResult.FileDiff";
    EditFileResult_FileDiff.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunks", kind: "message", T: EditFileResult_FileDiff_ChunkDiff, repeated: true },
      { no: 2, name: "editor", kind: "enum", T: proto3.getEnumType(EditFileResult_FileDiff_Editor) },
      {
        no: 3,
        name: "hit_timeout",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    (function(EditFileResult_FileDiff_Editor2) {
      EditFileResult_FileDiff_Editor2[EditFileResult_FileDiff_Editor2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EditFileResult_FileDiff_Editor2[EditFileResult_FileDiff_Editor2["AI"] = 1] = "AI";
      EditFileResult_FileDiff_Editor2[EditFileResult_FileDiff_Editor2["HUMAN"] = 2] = "HUMAN";
    })(EditFileResult_FileDiff_Editor || (EditFileResult_FileDiff_Editor = {}));
    proto3.util.setEnumType(EditFileResult_FileDiff_Editor, "aiserver.v1.EditFileResult.FileDiff.Editor", [
      { no: 0, name: "EDITOR_UNSPECIFIED" },
      { no: 1, name: "EDITOR_AI" },
      { no: 2, name: "EDITOR_HUMAN" }
    ]);
    EditFileResult_FileDiff_ChunkDiff = class _EditFileResult_FileDiff_ChunkDiff extends Message {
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
        return new _EditFileResult_FileDiff_ChunkDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_FileDiff_ChunkDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_FileDiff_ChunkDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_FileDiff_ChunkDiff, a, b2);
      }
    };
    EditFileResult_FileDiff_ChunkDiff.runtime = proto3;
    EditFileResult_FileDiff_ChunkDiff.typeName = "aiserver.v1.EditFileResult.FileDiff.ChunkDiff";
    EditFileResult_FileDiff_ChunkDiff.fields = proto3.util.newFieldList(() => [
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
    EditFileResult_RecoverableError = class _EditFileResult_RecoverableError extends Message {
      constructor(data) {
        super();
        this.errorType = EditFileResult_RecoverableError_RecoverableErrorType.UNSPECIFIED;
        this.modelMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_RecoverableError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_RecoverableError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_RecoverableError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_RecoverableError, a, b2);
      }
    };
    EditFileResult_RecoverableError.runtime = proto3;
    EditFileResult_RecoverableError.typeName = "aiserver.v1.EditFileResult.RecoverableError";
    EditFileResult_RecoverableError.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "error_type", kind: "enum", T: proto3.getEnumType(EditFileResult_RecoverableError_RecoverableErrorType) },
      {
        no: 2,
        name: "model_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    (function(EditFileResult_RecoverableError_RecoverableErrorType2) {
      EditFileResult_RecoverableError_RecoverableErrorType2[EditFileResult_RecoverableError_RecoverableErrorType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EditFileResult_RecoverableError_RecoverableErrorType2[EditFileResult_RecoverableError_RecoverableErrorType2["SEARCH_STRING_NOT_FOUND"] = 1] = "SEARCH_STRING_NOT_FOUND";
      EditFileResult_RecoverableError_RecoverableErrorType2[EditFileResult_RecoverableError_RecoverableErrorType2["AMBIGUOUS_SEARCH_STRING"] = 2] = "AMBIGUOUS_SEARCH_STRING";
    })(EditFileResult_RecoverableError_RecoverableErrorType || (EditFileResult_RecoverableError_RecoverableErrorType = {}));
    proto3.util.setEnumType(EditFileResult_RecoverableError_RecoverableErrorType, "aiserver.v1.EditFileResult.RecoverableError.RecoverableErrorType", [
      { no: 0, name: "RECOVERABLE_ERROR_TYPE_UNSPECIFIED" },
      { no: 1, name: "RECOVERABLE_ERROR_TYPE_SEARCH_STRING_NOT_FOUND" },
      { no: 2, name: "RECOVERABLE_ERROR_TYPE_AMBIGUOUS_SEARCH_STRING" }
    ]);
    EditFileResult_EditFileHumanReview = class _EditFileResult_EditFileHumanReview extends Message {
      constructor(data) {
        super();
        this.isEditAccepted = false;
        this.textResult = "";
        this.stopAndGetNewUserInput = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_EditFileHumanReview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_EditFileHumanReview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_EditFileHumanReview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_EditFileHumanReview, a, b2);
      }
    };
    EditFileResult_EditFileHumanReview.runtime = proto3;
    EditFileResult_EditFileHumanReview.typeName = "aiserver.v1.EditFileResult.EditFileHumanReview";
    EditFileResult_EditFileHumanReview.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_edit_accepted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "text_result",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stop_and_get_new_user_input",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    EditFileResult_HumanFeedback = class _EditFileResult_HumanFeedback extends Message {
      constructor(data) {
        super();
        this.selectedOption = "";
        this.feedbackText = "";
        this.submitFeedbackAsNewMessage = false;
        this.bubbleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileResult_HumanFeedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileResult_HumanFeedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileResult_HumanFeedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileResult_HumanFeedback, a, b2);
      }
    };
    EditFileResult_HumanFeedback.runtime = proto3;
    EditFileResult_HumanFeedback.typeName = "aiserver.v1.EditFileResult.HumanFeedback";
    EditFileResult_HumanFeedback.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "selected_option",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "feedback_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "submit_feedback_as_new_message",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    HumanReview = class _HumanReview extends Message {
      constructor(data) {
        super();
        this.selectedOption = "";
        this.feedbackText = "";
        this.submitFeedbackAsNewMessage = false;
        this.bubbleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _HumanReview().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _HumanReview().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _HumanReview().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HumanReview, a, b2);
      }
    };
    HumanReview.runtime = proto3;
    HumanReview.typeName = "aiserver.v1.HumanReview";
    HumanReview.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "selected_option",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "feedback_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "submit_feedback_as_new_message",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "bubble_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditFileStream = class _EditFileStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileStream, a, b2);
      }
    };
    EditFileStream.runtime = proto3;
    EditFileStream.typeName = "aiserver.v1.EditFileStream";
    EditFileStream.fields = proto3.util.newFieldList(() => []);
    ToolCallFileSearchParams = class _ToolCallFileSearchParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchParams, a, b2);
      }
    };
    ToolCallFileSearchParams.runtime = proto3;
    ToolCallFileSearchParams.typeName = "aiserver.v1.ToolCallFileSearchParams";
    ToolCallFileSearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ToolCallFileSearchStream = class _ToolCallFileSearchStream extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchStream, a, b2);
      }
    };
    ToolCallFileSearchStream.runtime = proto3;
    ToolCallFileSearchStream.typeName = "aiserver.v1.ToolCallFileSearchStream";
    ToolCallFileSearchStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ToolCallFileSearchResult = class _ToolCallFileSearchResult extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.numResults = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchResult, a, b2);
      }
    };
    ToolCallFileSearchResult.runtime = proto3;
    ToolCallFileSearchResult.typeName = "aiserver.v1.ToolCallFileSearchResult";
    ToolCallFileSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: ToolCallFileSearchResult_File, repeated: true },
      { no: 2, name: "limit_hit", kind: "scalar", T: 8, opt: true },
      {
        no: 3,
        name: "num_results",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ToolCallFileSearchResult_File = class _ToolCallFileSearchResult_File extends Message {
      constructor(data) {
        super();
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCallFileSearchResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCallFileSearchResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCallFileSearchResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCallFileSearchResult_File, a, b2);
      }
    };
    ToolCallFileSearchResult_File.runtime = proto3;
    ToolCallFileSearchResult_File.typeName = "aiserver.v1.ToolCallFileSearchResult.File";
    ToolCallFileSearchResult_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListDirParams = class _ListDirParams extends Message {
      constructor(data) {
        super();
        this.directoryPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirParams, a, b2);
      }
    };
    ListDirParams.runtime = proto3;
    ListDirParams.typeName = "aiserver.v1.ListDirParams";
    ListDirParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "directory_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListDirResult = class _ListDirResult extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.directoryRelativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirResult, a, b2);
      }
    };
    ListDirResult.runtime = proto3;
    ListDirResult.typeName = "aiserver.v1.ListDirResult";
    ListDirResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: ListDirResult_File, repeated: true },
      {
        no: 2,
        name: "directory_relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListDirResult_File = class _ListDirResult_File extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.isDirectory = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirResult_File, a, b2);
      }
    };
    ListDirResult_File.runtime = proto3;
    ListDirResult_File.typeName = "aiserver.v1.ListDirResult.File";
    ListDirResult_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_directory",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "size", kind: "scalar", T: 3, opt: true },
      { no: 4, name: "last_modified", kind: "message", T: Timestamp, opt: true },
      { no: 5, name: "num_children", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "num_lines", kind: "scalar", T: 5, opt: true }
    ]);
    ListDirStream = class _ListDirStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirStream, a, b2);
      }
    };
    ListDirStream.runtime = proto3;
    ListDirStream.typeName = "aiserver.v1.ListDirStream";
    ListDirStream.fields = proto3.util.newFieldList(() => []);
    ReadFileParams = class _ReadFileParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.readEntireFile = false;
        this.fileIsAllowedToBeReadEntirely = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileParams, a, b2);
      }
    };
    ReadFileParams.runtime = proto3;
    ReadFileParams.typeName = "aiserver.v1.ReadFileParams";
    ReadFileParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "read_entire_file",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "start_line_one_indexed", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "end_line_one_indexed_inclusive", kind: "scalar", T: 5, opt: true },
      {
        no: 5,
        name: "file_is_allowed_to_be_read_entirely",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "max_lines", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "max_chars", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "min_lines", kind: "scalar", T: 5, opt: true }
    ]);
    ReadFileResult = class _ReadFileResult extends Message {
      constructor(data) {
        super();
        this.contents = "";
        this.didDowngradeToLineRange = false;
        this.didShortenLineRange = false;
        this.didSetDefaultLineRange = false;
        this.relativeWorkspacePath = "";
        this.didShortenCharRange = false;
        this.matchingCursorRules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileResult, a, b2);
      }
    };
    ReadFileResult.runtime = proto3;
    ReadFileResult.typeName = "aiserver.v1.ReadFileResult";
    ReadFileResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "did_downgrade_to_line_range",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "did_shorten_line_range",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "did_set_default_line_range",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "full_file_contents", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "outline", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "start_line_one_indexed", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "end_line_one_indexed_inclusive", kind: "scalar", T: 5, opt: true },
      {
        no: 9,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "did_shorten_char_range",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 11, name: "read_full_file", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "total_lines", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "matching_cursor_rules", kind: "message", T: CursorRule, repeated: true },
      { no: 14, name: "file_git_context", kind: "message", T: FileGit }
    ]);
    ReadFileStream = class _ReadFileStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileStream, a, b2);
      }
    };
    ReadFileStream.runtime = proto3;
    ReadFileStream.typeName = "aiserver.v1.ReadFileStream";
    ReadFileStream.fields = proto3.util.newFieldList(() => []);
    RipgrepSearchParams = class _RipgrepSearchParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams, a, b2);
      }
    };
    RipgrepSearchParams.runtime = proto3;
    RipgrepSearchParams.typeName = "aiserver.v1.RipgrepSearchParams";
    RipgrepSearchParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "options", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto },
      { no: 2, name: "pattern_info", kind: "message", T: RipgrepSearchParams_IPatternInfoProto }
    ]);
    RipgrepSearchParams_IPatternInfoProto = class _RipgrepSearchParams_IPatternInfoProto extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_IPatternInfoProto, a, b2);
      }
    };
    RipgrepSearchParams_IPatternInfoProto.runtime = proto3;
    RipgrepSearchParams_IPatternInfoProto.typeName = "aiserver.v1.RipgrepSearchParams.IPatternInfoProto";
    RipgrepSearchParams_IPatternInfoProto.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "is_reg_exp", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "is_word_match", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "word_separators", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "is_multiline", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "is_unicode", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "is_case_sensitive", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "notebook_info", kind: "message", T: RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto },
      { no: 9, name: "pattern_was_escaped", kind: "scalar", T: 8, opt: true }
    ]);
    RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto = class _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto, a, b2);
      }
    };
    RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto.runtime = proto3;
    RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto.typeName = "aiserver.v1.RipgrepSearchParams.IPatternInfoProto.INotebookPatternInfoProto";
    RipgrepSearchParams_IPatternInfoProto_INotebookPatternInfoProto.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "is_in_notebook_markdown_input", kind: "scalar", T: 8, opt: true },
      { no: 2, name: "is_in_notebook_markdown_preview", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "is_in_notebook_cell_input", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_in_notebook_cell_output", kind: "scalar", T: 8, opt: true }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "preview_options", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto },
      { no: 2, name: "file_encoding", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "surrounding_context", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "is_smart_case", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "notebook_search_config", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto },
      { no: 6, name: "exclude_pattern", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto },
      { no: 7, name: "include_pattern", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto },
      { no: 8, name: "expand_patterns", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "max_results", kind: "scalar", T: 5, opt: true },
      { no: 10, name: "max_file_size", kind: "scalar", T: 5, opt: true },
      { no: 11, name: "disregard_ignore_files", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "disregard_global_ignore_files", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "disregard_parent_ignore_files", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "disregard_exclude_settings", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "disregard_search_exclude_settings", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "ignore_symlinks", kind: "scalar", T: 8, opt: true },
      { no: 17, name: "only_open_editors", kind: "scalar", T: 8, opt: true },
      { no: 18, name: "only_file_scheme", kind: "scalar", T: 8, opt: true },
      { no: 19, name: "reason", kind: "scalar", T: 9, opt: true },
      { no: 20, name: "extra_file_resources", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto extends Message {
      constructor(data) {
        super();
        this.extraFileResources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExtraFileResourcesProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExtraFileResourcesProto.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "extra_file_resources", kind: "scalar", T: 9, repeated: true }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto extends Message {
      constructor(data) {
        super();
        this.excludePattern = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ExcludePatternProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ExcludePatternProto.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "exclude_pattern", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto, repeated: true }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPatternBuilderProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPatternBuilderProto.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "uri", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "pattern", kind: "message", T: RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto extends Message {
      constructor(data) {
        super();
        this.patterns = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ISearchPathPatternBuilderProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ISearchPathPatternBuilderProto.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pattern", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "patterns", kind: "scalar", T: 9, repeated: true }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto extends Message {
      constructor(data) {
        super();
        this.matchLines = 0;
        this.charsPerLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.ITextSearchPreviewOptionsProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_ITextSearchPreviewOptionsProto.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "match_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "chars_per_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto = class _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto extends Message {
      constructor(data) {
        super();
        this.includeMarkupInput = false;
        this.includeMarkupPreview = false;
        this.includeCodeInput = false;
        this.includeOutput = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto, a, b2);
      }
    };
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto.runtime = proto3;
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto.typeName = "aiserver.v1.RipgrepSearchParams.ITextQueryBuilderOptionsProto.INotebookSearchConfigProto";
    RipgrepSearchParams_ITextQueryBuilderOptionsProto_INotebookSearchConfigProto.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "include_markup_input",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "include_markup_preview",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "include_code_input",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "include_output",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RipgrepSearchResult = class _RipgrepSearchResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResult, a, b2);
      }
    };
    RipgrepSearchResult.runtime = proto3;
    RipgrepSearchResult.typeName = "aiserver.v1.RipgrepSearchResult";
    RipgrepSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "internal", kind: "message", T: RipgrepSearchResultInternal }
    ]);
    RipgrepSearchResultInternal = class _RipgrepSearchResultInternal extends Message {
      constructor(data) {
        super();
        this.results = [];
        this.messages = [];
        this.stats = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal, a, b2);
      }
    };
    RipgrepSearchResultInternal.runtime = proto3;
    RipgrepSearchResultInternal.typeName = "aiserver.v1.RipgrepSearchResultInternal";
    RipgrepSearchResultInternal.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: RipgrepSearchResultInternal_IFileMatch, repeated: true },
      { no: 2, name: "exit", kind: "enum", T: proto3.getEnumType(RipgrepSearchResultInternal_SearchCompletionExitCode), opt: true },
      { no: 3, name: "limit_hit", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "messages", kind: "message", T: RipgrepSearchResultInternal_ITextSearchCompleteMessage, repeated: true },
      { no: 5, name: "file_search_stats", kind: "message", T: RipgrepSearchResultInternal_IFileSearchStats, oneof: "stats" },
      { no: 6, name: "text_search_stats", kind: "message", T: RipgrepSearchResultInternal_ITextSearchStats, oneof: "stats" }
    ]);
    (function(RipgrepSearchResultInternal_TextSearchCompleteMessageType2) {
      RipgrepSearchResultInternal_TextSearchCompleteMessageType2[RipgrepSearchResultInternal_TextSearchCompleteMessageType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RipgrepSearchResultInternal_TextSearchCompleteMessageType2[RipgrepSearchResultInternal_TextSearchCompleteMessageType2["INFORMATION"] = 1] = "INFORMATION";
      RipgrepSearchResultInternal_TextSearchCompleteMessageType2[RipgrepSearchResultInternal_TextSearchCompleteMessageType2["WARNING"] = 2] = "WARNING";
    })(RipgrepSearchResultInternal_TextSearchCompleteMessageType || (RipgrepSearchResultInternal_TextSearchCompleteMessageType = {}));
    proto3.util.setEnumType(RipgrepSearchResultInternal_TextSearchCompleteMessageType, "aiserver.v1.RipgrepSearchResultInternal.TextSearchCompleteMessageType", [
      { no: 0, name: "TEXT_SEARCH_COMPLETE_MESSAGE_TYPE_UNSPECIFIED" },
      { no: 1, name: "TEXT_SEARCH_COMPLETE_MESSAGE_TYPE_INFORMATION" },
      { no: 2, name: "TEXT_SEARCH_COMPLETE_MESSAGE_TYPE_WARNING" }
    ]);
    (function(RipgrepSearchResultInternal_SearchCompletionExitCode2) {
      RipgrepSearchResultInternal_SearchCompletionExitCode2[RipgrepSearchResultInternal_SearchCompletionExitCode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RipgrepSearchResultInternal_SearchCompletionExitCode2[RipgrepSearchResultInternal_SearchCompletionExitCode2["NORMAL"] = 1] = "NORMAL";
      RipgrepSearchResultInternal_SearchCompletionExitCode2[RipgrepSearchResultInternal_SearchCompletionExitCode2["NEW_SEARCH_STARTED"] = 2] = "NEW_SEARCH_STARTED";
    })(RipgrepSearchResultInternal_SearchCompletionExitCode || (RipgrepSearchResultInternal_SearchCompletionExitCode = {}));
    proto3.util.setEnumType(RipgrepSearchResultInternal_SearchCompletionExitCode, "aiserver.v1.RipgrepSearchResultInternal.SearchCompletionExitCode", [
      { no: 0, name: "SEARCH_COMPLETION_EXIT_CODE_UNSPECIFIED" },
      { no: 1, name: "SEARCH_COMPLETION_EXIT_CODE_NORMAL" },
      { no: 2, name: "SEARCH_COMPLETION_EXIT_CODE_NEW_SEARCH_STARTED" }
    ]);
    RipgrepSearchResultInternal_IFileMatch = class _RipgrepSearchResultInternal_IFileMatch extends Message {
      constructor(data) {
        super();
        this.resource = "";
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_IFileMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_IFileMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_IFileMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_IFileMatch, a, b2);
      }
    };
    RipgrepSearchResultInternal_IFileMatch.runtime = proto3;
    RipgrepSearchResultInternal_IFileMatch.typeName = "aiserver.v1.RipgrepSearchResultInternal.IFileMatch";
    RipgrepSearchResultInternal_IFileMatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "resource",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "results", kind: "message", T: RipgrepSearchResultInternal_ITextSearchResult, repeated: true }
    ]);
    RipgrepSearchResultInternal_ITextSearchResult = class _RipgrepSearchResultInternal_ITextSearchResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchResult, a, b2);
      }
    };
    RipgrepSearchResultInternal_ITextSearchResult.runtime = proto3;
    RipgrepSearchResultInternal_ITextSearchResult.typeName = "aiserver.v1.RipgrepSearchResultInternal.ITextSearchResult";
    RipgrepSearchResultInternal_ITextSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "match", kind: "message", T: RipgrepSearchResultInternal_ITextSearchMatch, oneof: "result" },
      { no: 2, name: "context", kind: "message", T: RipgrepSearchResultInternal_ITextSearchContext, oneof: "result" }
    ]);
    RipgrepSearchResultInternal_ITextSearchMatch = class _RipgrepSearchResultInternal_ITextSearchMatch extends Message {
      constructor(data) {
        super();
        this.rangeLocations = [];
        this.previewText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchMatch, a, b2);
      }
    };
    RipgrepSearchResultInternal_ITextSearchMatch.runtime = proto3;
    RipgrepSearchResultInternal_ITextSearchMatch.typeName = "aiserver.v1.RipgrepSearchResultInternal.ITextSearchMatch";
    RipgrepSearchResultInternal_ITextSearchMatch.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "uri", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "range_locations", kind: "message", T: RipgrepSearchResultInternal_ISearchRangeSetPairing, repeated: true },
      {
        no: 3,
        name: "preview_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "webview_index", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "cell_fragment", kind: "scalar", T: 9, opt: true }
    ]);
    RipgrepSearchResultInternal_ITextSearchContext = class _RipgrepSearchResultInternal_ITextSearchContext extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchContext, a, b2);
      }
    };
    RipgrepSearchResultInternal_ITextSearchContext.runtime = proto3;
    RipgrepSearchResultInternal_ITextSearchContext.typeName = "aiserver.v1.RipgrepSearchResultInternal.ITextSearchContext";
    RipgrepSearchResultInternal_ITextSearchContext.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "uri", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    RipgrepSearchResultInternal_ISearchRangeSetPairing = class _RipgrepSearchResultInternal_ISearchRangeSetPairing extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ISearchRangeSetPairing().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ISearchRangeSetPairing().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ISearchRangeSetPairing().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ISearchRangeSetPairing, a, b2);
      }
    };
    RipgrepSearchResultInternal_ISearchRangeSetPairing.runtime = proto3;
    RipgrepSearchResultInternal_ISearchRangeSetPairing.typeName = "aiserver.v1.RipgrepSearchResultInternal.ISearchRangeSetPairing";
    RipgrepSearchResultInternal_ISearchRangeSetPairing.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "source", kind: "message", T: RipgrepSearchResultInternal_ISearchRange },
      { no: 2, name: "preview", kind: "message", T: RipgrepSearchResultInternal_ISearchRange }
    ]);
    RipgrepSearchResultInternal_ISearchRange = class _RipgrepSearchResultInternal_ISearchRange extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumber = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ISearchRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ISearchRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ISearchRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ISearchRange, a, b2);
      }
    };
    RipgrepSearchResultInternal_ISearchRange.runtime = proto3;
    RipgrepSearchResultInternal_ISearchRange.typeName = "aiserver.v1.RipgrepSearchResultInternal.ISearchRange";
    RipgrepSearchResultInternal_ISearchRange.fields = proto3.util.newFieldList(() => [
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
    RipgrepSearchResultInternal_ITextSearchCompleteMessage = class _RipgrepSearchResultInternal_ITextSearchCompleteMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.type = RipgrepSearchResultInternal_TextSearchCompleteMessageType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchCompleteMessage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchCompleteMessage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchCompleteMessage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchCompleteMessage, a, b2);
      }
    };
    RipgrepSearchResultInternal_ITextSearchCompleteMessage.runtime = proto3;
    RipgrepSearchResultInternal_ITextSearchCompleteMessage.typeName = "aiserver.v1.RipgrepSearchResultInternal.ITextSearchCompleteMessage";
    RipgrepSearchResultInternal_ITextSearchCompleteMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "type", kind: "enum", T: proto3.getEnumType(RipgrepSearchResultInternal_TextSearchCompleteMessageType) },
      { no: 3, name: "trusted", kind: "scalar", T: 8, opt: true }
    ]);
    RipgrepSearchResultInternal_IFileSearchStats = class _RipgrepSearchResultInternal_IFileSearchStats extends Message {
      constructor(data) {
        super();
        this.fromCache = false;
        this.detailStats = { case: void 0 };
        this.resultCount = 0;
        this.type = RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_IFileSearchStats, a, b2);
      }
    };
    RipgrepSearchResultInternal_IFileSearchStats.runtime = proto3;
    RipgrepSearchResultInternal_IFileSearchStats.typeName = "aiserver.v1.RipgrepSearchResultInternal.IFileSearchStats";
    RipgrepSearchResultInternal_IFileSearchStats.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "from_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "search_engine_stats", kind: "message", T: RipgrepSearchResultInternal_ISearchEngineStats, oneof: "detail_stats" },
      { no: 3, name: "cached_search_stats", kind: "message", T: RipgrepSearchResultInternal_ICachedSearchStats, oneof: "detail_stats" },
      { no: 4, name: "file_search_provider_stats", kind: "message", T: RipgrepSearchResultInternal_IFileSearchProviderStats, oneof: "detail_stats" },
      {
        no: 5,
        name: "result_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 6, name: "type", kind: "enum", T: proto3.getEnumType(RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType) },
      { no: 7, name: "sorting_time", kind: "scalar", T: 5, opt: true }
    ]);
    (function(RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2) {
      RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2[RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2[RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2["FILE_SEARCH_PROVIDER"] = 1] = "FILE_SEARCH_PROVIDER";
      RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2[RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType2["SEARCH_PROCESS"] = 2] = "SEARCH_PROCESS";
    })(RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType || (RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType = {}));
    proto3.util.setEnumType(RipgrepSearchResultInternal_IFileSearchStats_FileSearchProviderType, "aiserver.v1.RipgrepSearchResultInternal.IFileSearchStats.FileSearchProviderType", [
      { no: 0, name: "FILE_SEARCH_PROVIDER_TYPE_UNSPECIFIED" },
      { no: 1, name: "FILE_SEARCH_PROVIDER_TYPE_FILE_SEARCH_PROVIDER" },
      { no: 2, name: "FILE_SEARCH_PROVIDER_TYPE_SEARCH_PROCESS" }
    ]);
    RipgrepSearchResultInternal_ITextSearchStats = class _RipgrepSearchResultInternal_ITextSearchStats extends Message {
      constructor(data) {
        super();
        this.type = RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ITextSearchStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ITextSearchStats, a, b2);
      }
    };
    RipgrepSearchResultInternal_ITextSearchStats.runtime = proto3;
    RipgrepSearchResultInternal_ITextSearchStats.typeName = "aiserver.v1.RipgrepSearchResultInternal.ITextSearchStats";
    RipgrepSearchResultInternal_ITextSearchStats.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType) }
    ]);
    (function(RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2) {
      RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2[RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2[RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2["TEXT_SEARCH_PROVIDER"] = 1] = "TEXT_SEARCH_PROVIDER";
      RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2[RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2["SEARCH_PROCESS"] = 2] = "SEARCH_PROCESS";
      RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2[RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType2["AI_TEXT_SEARCH_PROVIDER"] = 3] = "AI_TEXT_SEARCH_PROVIDER";
    })(RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType || (RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType = {}));
    proto3.util.setEnumType(RipgrepSearchResultInternal_ITextSearchStats_TextSearchProviderType, "aiserver.v1.RipgrepSearchResultInternal.ITextSearchStats.TextSearchProviderType", [
      { no: 0, name: "TEXT_SEARCH_PROVIDER_TYPE_UNSPECIFIED" },
      { no: 1, name: "TEXT_SEARCH_PROVIDER_TYPE_TEXT_SEARCH_PROVIDER" },
      { no: 2, name: "TEXT_SEARCH_PROVIDER_TYPE_SEARCH_PROCESS" },
      { no: 3, name: "TEXT_SEARCH_PROVIDER_TYPE_AI_TEXT_SEARCH_PROVIDER" }
    ]);
    RipgrepSearchResultInternal_ISearchEngineStats = class _RipgrepSearchResultInternal_ISearchEngineStats extends Message {
      constructor(data) {
        super();
        this.fileWalkTime = 0;
        this.directoriesWalked = 0;
        this.filesWalked = 0;
        this.cmdTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ISearchEngineStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ISearchEngineStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ISearchEngineStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ISearchEngineStats, a, b2);
      }
    };
    RipgrepSearchResultInternal_ISearchEngineStats.runtime = proto3;
    RipgrepSearchResultInternal_ISearchEngineStats.typeName = "aiserver.v1.RipgrepSearchResultInternal.ISearchEngineStats";
    RipgrepSearchResultInternal_ISearchEngineStats.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_walk_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "directories_walked",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "files_walked",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "cmd_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "cmd_result_count", kind: "scalar", T: 5, opt: true }
    ]);
    RipgrepSearchResultInternal_ICachedSearchStats = class _RipgrepSearchResultInternal_ICachedSearchStats extends Message {
      constructor(data) {
        super();
        this.cacheWasResolved = false;
        this.cacheLookupTime = 0;
        this.cacheFilterTime = 0;
        this.cacheEntryCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_ICachedSearchStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_ICachedSearchStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_ICachedSearchStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_ICachedSearchStats, a, b2);
      }
    };
    RipgrepSearchResultInternal_ICachedSearchStats.runtime = proto3;
    RipgrepSearchResultInternal_ICachedSearchStats.typeName = "aiserver.v1.RipgrepSearchResultInternal.ICachedSearchStats";
    RipgrepSearchResultInternal_ICachedSearchStats.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cache_was_resolved",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "cache_lookup_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "cache_filter_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "cache_entry_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    RipgrepSearchResultInternal_IFileSearchProviderStats = class _RipgrepSearchResultInternal_IFileSearchProviderStats extends Message {
      constructor(data) {
        super();
        this.providerTime = 0;
        this.postProcessTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchProviderStats().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchProviderStats().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchResultInternal_IFileSearchProviderStats().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchResultInternal_IFileSearchProviderStats, a, b2);
      }
    };
    RipgrepSearchResultInternal_IFileSearchProviderStats.runtime = proto3;
    RipgrepSearchResultInternal_IFileSearchProviderStats.typeName = "aiserver.v1.RipgrepSearchResultInternal.IFileSearchProviderStats";
    RipgrepSearchResultInternal_IFileSearchProviderStats.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "provider_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "post_process_time",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    RipgrepSearchStream = class _RipgrepSearchStream extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepSearchStream, a, b2);
      }
    };
    RipgrepSearchStream.runtime = proto3;
    RipgrepSearchStream.typeName = "aiserver.v1.RipgrepSearchStream";
    RipgrepSearchStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadSemsearchFilesParams = class _ReadSemsearchFilesParams extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        this.query = "";
        this.prReferences = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSemsearchFilesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSemsearchFilesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSemsearchFilesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSemsearchFilesParams, a, b2);
      }
    };
    ReadSemsearchFilesParams.runtime = proto3;
    ReadSemsearchFilesParams.typeName = "aiserver.v1.ReadSemsearchFilesParams";
    ReadSemsearchFilesParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository_info", kind: "message", T: RepositoryInfo },
      { no: 2, name: "code_results", kind: "message", T: CodeResult, repeated: true },
      {
        no: 3,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "pr_references", kind: "message", T: PullRequestReference, repeated: true },
      { no: 5, name: "pr_search_on", kind: "scalar", T: 8, opt: true }
    ]);
    MissingFile = class _MissingFile extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.missingReason = MissingFile_MissingReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MissingFile().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MissingFile().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MissingFile().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MissingFile, a, b2);
      }
    };
    MissingFile.runtime = proto3;
    MissingFile.typeName = "aiserver.v1.MissingFile";
    MissingFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "missing_reason", kind: "enum", T: proto3.getEnumType(MissingFile_MissingReason) },
      { no: 3, name: "num_lines", kind: "scalar", T: 5, opt: true }
    ]);
    (function(MissingFile_MissingReason2) {
      MissingFile_MissingReason2[MissingFile_MissingReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      MissingFile_MissingReason2[MissingFile_MissingReason2["TOO_LARGE"] = 1] = "TOO_LARGE";
      MissingFile_MissingReason2[MissingFile_MissingReason2["NOT_FOUND"] = 2] = "NOT_FOUND";
    })(MissingFile_MissingReason || (MissingFile_MissingReason = {}));
    proto3.util.setEnumType(MissingFile_MissingReason, "aiserver.v1.MissingFile.MissingReason", [
      { no: 0, name: "MISSING_REASON_UNSPECIFIED" },
      { no: 1, name: "MISSING_REASON_TOO_LARGE" },
      { no: 2, name: "MISSING_REASON_NOT_FOUND" }
    ]);
    Knowledge = class _Knowledge extends Message {
      constructor(data) {
        super();
        this.knowledge = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Knowledge().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Knowledge().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Knowledge().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Knowledge, a, b2);
      }
    };
    Knowledge.runtime = proto3;
    Knowledge.typeName = "aiserver.v1.Knowledge";
    Knowledge.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    ToolPullRequestResult = class _ToolPullRequestResult extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.fullPrContents = "";
        this.score = 0;
        this.changedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolPullRequestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolPullRequestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolPullRequestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolPullRequestResult, a, b2);
      }
    };
    ToolPullRequestResult.runtime = proto3;
    ToolPullRequestResult.typeName = "aiserver.v1.ToolPullRequestResult";
    ToolPullRequestResult.fields = proto3.util.newFieldList(() => [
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
      },
      { no: 4, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "pr_number", kind: "scalar", T: 13, opt: true },
      { no: 7, name: "changed_files", kind: "scalar", T: 9, repeated: true },
      { no: 8, name: "author", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "date", kind: "scalar", T: 9, opt: true }
    ]);
    ReadSemsearchFilesResult = class _ReadSemsearchFilesResult extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        this.allFiles = [];
        this.missingFiles = [];
        this.knowledgeResults = [];
        this.prResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSemsearchFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSemsearchFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSemsearchFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSemsearchFilesResult, a, b2);
      }
    };
    ReadSemsearchFilesResult.runtime = proto3;
    ReadSemsearchFilesResult.typeName = "aiserver.v1.ReadSemsearchFilesResult";
    ReadSemsearchFilesResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true },
      { no: 2, name: "all_files", kind: "message", T: File2, repeated: true },
      { no: 3, name: "missing_files", kind: "message", T: MissingFile, repeated: true },
      { no: 4, name: "knowledge_results", kind: "message", T: Knowledge, repeated: true },
      { no: 5, name: "pr_results", kind: "message", T: ToolPullRequestResult, repeated: true },
      { no: 6, name: "git_remote_url", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "pr_hydration_timed_out", kind: "scalar", T: 8, opt: true }
    ]);
    ReadSemsearchFilesStream = class _ReadSemsearchFilesStream extends Message {
      constructor(data) {
        super();
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadSemsearchFilesStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadSemsearchFilesStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadSemsearchFilesStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadSemsearchFilesStream, a, b2);
      }
    };
    ReadSemsearchFilesStream.runtime = proto3;
    ReadSemsearchFilesStream.typeName = "aiserver.v1.ReadSemsearchFilesStream";
    ReadSemsearchFilesStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "num_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    SemanticSearchFullParams = class _SemanticSearchFullParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.topK = 0;
        this.prReferences = [];
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchFullParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchFullParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchFullParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchFullParams, a, b2);
      }
    };
    SemanticSearchFullParams.runtime = proto3;
    SemanticSearchFullParams.typeName = "aiserver.v1.SemanticSearchFullParams";
    SemanticSearchFullParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository_info", kind: "message", T: RepositoryInfo },
      {
        no: 2,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "include_pattern", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "exclude_pattern", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "top_k",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 6, name: "pr_references", kind: "message", T: PullRequestReference, repeated: true },
      { no: 7, name: "pr_search_on", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "explanation", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    SemanticSearchFullResult = class _SemanticSearchFullResult extends Message {
      constructor(data) {
        super();
        this.codeResults = [];
        this.allFiles = [];
        this.missingFiles = [];
        this.knowledgeResults = [];
        this.prResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchFullResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchFullResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchFullResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchFullResult, a, b2);
      }
    };
    SemanticSearchFullResult.runtime = proto3;
    SemanticSearchFullResult.typeName = "aiserver.v1.SemanticSearchFullResult";
    SemanticSearchFullResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_results", kind: "message", T: CodeResult, repeated: true },
      { no: 2, name: "all_files", kind: "message", T: File2, repeated: true },
      { no: 3, name: "missing_files", kind: "message", T: MissingFile, repeated: true },
      { no: 4, name: "knowledge_results", kind: "message", T: Knowledge, repeated: true },
      { no: 5, name: "pr_results", kind: "message", T: ToolPullRequestResult, repeated: true },
      { no: 6, name: "git_remote_url", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "pr_hydration_timed_out", kind: "scalar", T: 8, opt: true }
    ]);
    SemanticSearchFullStream = class _SemanticSearchFullStream extends Message {
      constructor(data) {
        super();
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchFullStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchFullStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchFullStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchFullStream, a, b2);
      }
    };
    SemanticSearchFullStream.runtime = proto3;
    SemanticSearchFullStream.typeName = "aiserver.v1.SemanticSearchFullStream";
    SemanticSearchFullStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "num_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    DeleteFileParams = class _DeleteFileParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileParams, a, b2);
      }
    };
    DeleteFileParams.runtime = proto3;
    DeleteFileParams.typeName = "aiserver.v1.DeleteFileParams";
    DeleteFileParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeleteFileResult = class _DeleteFileResult extends Message {
      constructor(data) {
        super();
        this.rejected = false;
        this.fileNonExistent = false;
        this.fileDeletedSuccessfully = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileResult, a, b2);
      }
    };
    DeleteFileResult.runtime = proto3;
    DeleteFileResult.typeName = "aiserver.v1.DeleteFileResult";
    DeleteFileResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rejected",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "file_non_existent",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "file_deleted_successfully",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DeleteFileStream = class _DeleteFileStream extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteFileStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteFileStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteFileStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteFileStream, a, b2);
      }
    };
    DeleteFileStream.runtime = proto3;
    DeleteFileStream.typeName = "aiserver.v1.DeleteFileStream";
    DeleteFileStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BuiltinToolCall = class _BuiltinToolCall extends Message {
      constructor(data) {
        super();
        this.tool = BuiltinTool.UNSPECIFIED;
        this.params = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BuiltinToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BuiltinToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BuiltinToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuiltinToolCall, a, b2);
      }
    };
    BuiltinToolCall.runtime = proto3;
    BuiltinToolCall.typeName = "aiserver.v1.BuiltinToolCall";
    BuiltinToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(BuiltinTool) },
      { no: 2, name: "search_params", kind: "message", T: SearchParams, oneof: "params" },
      { no: 3, name: "read_chunk_params", kind: "message", T: ReadChunkParams, oneof: "params" },
      { no: 4, name: "gotodef_params", kind: "message", T: GotodefParams, oneof: "params" },
      { no: 5, name: "edit_params", kind: "message", T: EditParams, oneof: "params" },
      { no: 6, name: "undo_edit_params", kind: "message", T: UndoEditParams, oneof: "params" },
      { no: 7, name: "end_params", kind: "message", T: EndParams, oneof: "params" },
      { no: 8, name: "new_file_params", kind: "message", T: NewFileParams, oneof: "params" },
      { no: 9, name: "add_test_params", kind: "message", T: AddTestParams, oneof: "params" },
      { no: 10, name: "run_test_params", kind: "message", T: RunTestParams, oneof: "params" },
      { no: 11, name: "delete_test_params", kind: "message", T: DeleteTestParams, oneof: "params" },
      { no: 12, name: "save_file_params", kind: "message", T: SaveFileParams, oneof: "params" },
      { no: 13, name: "get_tests_params", kind: "message", T: GetTestsParams, oneof: "params" },
      { no: 14, name: "get_symbols_params", kind: "message", T: GetSymbolsParams, oneof: "params" },
      { no: 15, name: "semantic_search_params", kind: "message", T: SemanticSearchParams, oneof: "params" },
      { no: 16, name: "get_project_structure_params", kind: "message", T: GetProjectStructureParams, oneof: "params" },
      { no: 17, name: "create_rm_files_params", kind: "message", T: CreateRmFilesParams, oneof: "params" },
      { no: 18, name: "run_terminal_commands_params", kind: "message", T: RunTerminalCommandsParams, oneof: "params" },
      { no: 19, name: "new_edit_params", kind: "message", T: NewEditParams, oneof: "params" },
      { no: 20, name: "read_with_linter_params", kind: "message", T: ReadWithLinterParams, oneof: "params" },
      { no: 21, name: "add_ui_step_params", kind: "message", T: AddUiStepParams, oneof: "params" },
      { no: 23, name: "read_semsearch_files_params", kind: "message", T: ReadSemsearchFilesParams, oneof: "params" },
      { no: 26, name: "delete_file_params", kind: "message", T: DeleteFileParams, oneof: "params" },
      { no: 22, name: "tool_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    BuiltinToolResult = class _BuiltinToolResult extends Message {
      constructor(data) {
        super();
        this.tool = BuiltinTool.UNSPECIFIED;
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BuiltinToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BuiltinToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BuiltinToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuiltinToolResult, a, b2);
      }
    };
    BuiltinToolResult.runtime = proto3;
    BuiltinToolResult.typeName = "aiserver.v1.BuiltinToolResult";
    BuiltinToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool", kind: "enum", T: proto3.getEnumType(BuiltinTool) },
      { no: 2, name: "search_result", kind: "message", T: SearchResult, oneof: "result" },
      { no: 3, name: "read_chunk_result", kind: "message", T: ReadChunkResult, oneof: "result" },
      { no: 4, name: "gotodef_result", kind: "message", T: GotodefResult, oneof: "result" },
      { no: 5, name: "edit_result", kind: "message", T: EditResult2, oneof: "result" },
      { no: 6, name: "undo_edit_result", kind: "message", T: UndoEditResult, oneof: "result" },
      { no: 7, name: "end_result", kind: "message", T: EndResult, oneof: "result" },
      { no: 8, name: "new_file_result", kind: "message", T: NewFileResult, oneof: "result" },
      { no: 9, name: "add_test_result", kind: "message", T: AddTestResult, oneof: "result" },
      { no: 10, name: "run_test_result", kind: "message", T: RunTestResult, oneof: "result" },
      { no: 11, name: "delete_test_result", kind: "message", T: DeleteTestResult, oneof: "result" },
      { no: 12, name: "save_file_result", kind: "message", T: SaveFileResult, oneof: "result" },
      { no: 13, name: "get_tests_result", kind: "message", T: GetTestsResult, oneof: "result" },
      { no: 14, name: "get_symbols_result", kind: "message", T: GetSymbolsResult, oneof: "result" },
      { no: 15, name: "semantic_search_result", kind: "message", T: SemanticSearchResult, oneof: "result" },
      { no: 16, name: "get_project_structure_result", kind: "message", T: GetProjectStructureResult, oneof: "result" },
      { no: 17, name: "create_rm_files_result", kind: "message", T: CreateRmFilesResult, oneof: "result" },
      { no: 18, name: "run_terminal_commands_result", kind: "message", T: RunTerminalCommandsResult, oneof: "result" },
      { no: 19, name: "new_edit_result", kind: "message", T: NewEditResult, oneof: "result" },
      { no: 20, name: "read_with_linter_result", kind: "message", T: ReadWithLinterResult, oneof: "result" },
      { no: 21, name: "add_ui_step_result", kind: "message", T: AddUiStepResult, oneof: "result" },
      { no: 22, name: "read_semsearch_files_result", kind: "message", T: ReadSemsearchFilesResult, oneof: "result" },
      { no: 24, name: "delete_file_result", kind: "message", T: DeleteFileResult, oneof: "result" }
    ]);
    AddUiStepParams = class _AddUiStepParams extends Message {
      constructor(data) {
        super();
        this.conversationId = "";
        this.step = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepParams, a, b2);
      }
    };
    AddUiStepParams.runtime = proto3;
    AddUiStepParams.typeName = "aiserver.v1.AddUiStepParams";
    AddUiStepParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "conversation_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "search_results", kind: "message", T: AddUiStepParams_SearchResults, oneof: "step" }
    ]);
    AddUiStepParams_SearchResult = class _AddUiStepParams_SearchResult extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepParams_SearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepParams_SearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepParams_SearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepParams_SearchResult, a, b2);
      }
    };
    AddUiStepParams_SearchResult.runtime = proto3;
    AddUiStepParams_SearchResult.typeName = "aiserver.v1.AddUiStepParams.SearchResult";
    AddUiStepParams_SearchResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AddUiStepParams_SearchResults = class _AddUiStepParams_SearchResults extends Message {
      constructor(data) {
        super();
        this.searchResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepParams_SearchResults().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepParams_SearchResults().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepParams_SearchResults().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepParams_SearchResults, a, b2);
      }
    };
    AddUiStepParams_SearchResults.runtime = proto3;
    AddUiStepParams_SearchResults.typeName = "aiserver.v1.AddUiStepParams.SearchResults";
    AddUiStepParams_SearchResults.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "search_results", kind: "message", T: AddUiStepParams_SearchResult, repeated: true }
    ]);
    AddUiStepResult = class _AddUiStepResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddUiStepResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddUiStepResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddUiStepResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddUiStepResult, a, b2);
      }
    };
    AddUiStepResult.runtime = proto3;
    AddUiStepResult.typeName = "aiserver.v1.AddUiStepResult";
    AddUiStepResult.fields = proto3.util.newFieldList(() => []);
    ServerSideToolResult = class _ServerSideToolResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ServerSideToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ServerSideToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ServerSideToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ServerSideToolResult, a, b2);
      }
    };
    ServerSideToolResult.runtime = proto3;
    ServerSideToolResult.typeName = "aiserver.v1.ServerSideToolResult";
    ServerSideToolResult.fields = proto3.util.newFieldList(() => []);
    ToolCall2 = class _ToolCall extends Message {
      constructor(data) {
        super();
        this.toolCall = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolCall, a, b2);
      }
    };
    ToolCall2.runtime = proto3;
    ToolCall2.typeName = "aiserver.v1.ToolCall";
    ToolCall2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "builtin_tool_call", kind: "message", T: BuiltinToolCall, oneof: "tool_call" },
      { no: 2, name: "custom_tool_call", kind: "message", T: CustomToolCall, oneof: "tool_call" }
    ]);
    ToolResult = class _ToolResult extends Message {
      constructor(data) {
        super();
        this.toolResult = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ToolResult, a, b2);
      }
    };
    ToolResult.runtime = proto3;
    ToolResult.typeName = "aiserver.v1.ToolResult";
    ToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "builtin_tool_result", kind: "message", T: BuiltinToolResult, oneof: "tool_result" },
      { no: 2, name: "custom_tool_result", kind: "message", T: CustomToolResult, oneof: "tool_result" },
      { no: 3, name: "error_tool_result", kind: "message", T: ErrorToolResult, oneof: "tool_result" }
    ]);
    ReadWithLinterParams = class _ReadWithLinterParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadWithLinterParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadWithLinterParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadWithLinterParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadWithLinterParams, a, b2);
      }
    };
    ReadWithLinterParams.runtime = proto3;
    ReadWithLinterParams.typeName = "aiserver.v1.ReadWithLinterParams";
    ReadWithLinterParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadWithLinterResult = class _ReadWithLinterResult extends Message {
      constructor(data) {
        super();
        this.contents = "";
        this.diagnostics = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadWithLinterResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadWithLinterResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadWithLinterResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadWithLinterResult, a, b2);
      }
    };
    ReadWithLinterResult.runtime = proto3;
    ReadWithLinterResult.typeName = "aiserver.v1.ReadWithLinterResult";
    ReadWithLinterResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diagnostics", kind: "message", T: Diagnostic, repeated: true }
    ]);
    RunTerminalCommandsParams = class _RunTerminalCommandsParams extends Message {
      constructor(data) {
        super();
        this.commands = [];
        this.commandsUuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandsParams, a, b2);
      }
    };
    RunTerminalCommandsParams.runtime = proto3;
    RunTerminalCommandsParams.typeName = "aiserver.v1.RunTerminalCommandsParams";
    RunTerminalCommandsParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "commands", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "commands_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RunTerminalCommandsResult = class _RunTerminalCommandsResult extends Message {
      constructor(data) {
        super();
        this.outputs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandsResult, a, b2);
      }
    };
    RunTerminalCommandsResult.runtime = proto3;
    RunTerminalCommandsResult.typeName = "aiserver.v1.RunTerminalCommandsResult";
    RunTerminalCommandsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "outputs", kind: "scalar", T: 9, repeated: true }
    ]);
    CreateRmFilesParams = class _CreateRmFilesParams extends Message {
      constructor(data) {
        super();
        this.removedFilePaths = [];
        this.createdFilePaths = [];
        this.createdDirectoryPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateRmFilesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateRmFilesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateRmFilesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateRmFilesParams, a, b2);
      }
    };
    CreateRmFilesParams.runtime = proto3;
    CreateRmFilesParams.typeName = "aiserver.v1.CreateRmFilesParams";
    CreateRmFilesParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "removed_file_paths", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "created_file_paths", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "created_directory_paths", kind: "scalar", T: 9, repeated: true }
    ]);
    CreateRmFilesResult = class _CreateRmFilesResult extends Message {
      constructor(data) {
        super();
        this.createdFilePaths = [];
        this.removedFilePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateRmFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateRmFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateRmFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateRmFilesResult, a, b2);
      }
    };
    CreateRmFilesResult.runtime = proto3;
    CreateRmFilesResult.typeName = "aiserver.v1.CreateRmFilesResult";
    CreateRmFilesResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "created_file_paths", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "removed_file_paths", kind: "scalar", T: 9, repeated: true }
    ]);
    GetProjectStructureParams = class _GetProjectStructureParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectStructureParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectStructureParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectStructureParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectStructureParams, a, b2);
      }
    };
    GetProjectStructureParams.runtime = proto3;
    GetProjectStructureParams.typeName = "aiserver.v1.GetProjectStructureParams";
    GetProjectStructureParams.fields = proto3.util.newFieldList(() => []);
    GetProjectStructureResult = class _GetProjectStructureResult extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.rootWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectStructureResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectStructureResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectStructureResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectStructureResult, a, b2);
      }
    };
    GetProjectStructureResult.runtime = proto3;
    GetProjectStructureResult.typeName = "aiserver.v1.GetProjectStructureResult";
    GetProjectStructureResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: GetProjectStructureResult_File, repeated: true },
      {
        no: 2,
        name: "root_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetProjectStructureResult_File = class _GetProjectStructureResult_File extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.outline = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectStructureResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectStructureResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectStructureResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectStructureResult_File, a, b2);
      }
    };
    GetProjectStructureResult_File.runtime = proto3;
    GetProjectStructureResult_File.typeName = "aiserver.v1.GetProjectStructureResult.File";
    GetProjectStructureResult_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "outline",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    NewFileParams = class _NewFileParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewFileParams, a, b2);
      }
    };
    NewFileParams.runtime = proto3;
    NewFileParams.typeName = "aiserver.v1.NewFileParams";
    NewFileParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SemanticSearchParams = class _SemanticSearchParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.topK = 0;
        this.grabWholeFile = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchParams, a, b2);
      }
    };
    SemanticSearchParams.runtime = proto3;
    SemanticSearchParams.typeName = "aiserver.v1.SemanticSearchParams";
    SemanticSearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "include_pattern", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "exclude_pattern", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "top_k",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "index_id", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "grab_whole_file",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    Range2 = class _Range extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.startCharacter = 0;
        this.endLine = 0;
        this.endCharacter = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Range().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Range().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Range().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Range, a, b2);
      }
    };
    Range2.runtime = proto3;
    Range2.typeName = "aiserver.v1.Range";
    Range2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "start_character",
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
        name: "end_character",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    MatchRange = class _MatchRange extends Message {
      constructor(data) {
        super();
        this.start = 0;
        this.end = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MatchRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MatchRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MatchRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MatchRange, a, b2);
      }
    };
    MatchRange.runtime = proto3;
    MatchRange.typeName = "aiserver.v1.MatchRange";
    MatchRange.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    SemanticSearchResult = class _SemanticSearchResult extends Message {
      constructor(data) {
        super();
        this.results = [];
        this.files = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchResult, a, b2);
      }
    };
    SemanticSearchResult.runtime = proto3;
    SemanticSearchResult.typeName = "aiserver.v1.SemanticSearchResult";
    SemanticSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: SemanticSearchResult_Item, repeated: true },
      { no: 2, name: "files", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } }
    ]);
    SemanticSearchResult_Item = class _SemanticSearchResult_Item extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.score = 0;
        this.content = "";
        this.detailedLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemanticSearchResult_Item().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemanticSearchResult_Item().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemanticSearchResult_Item().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemanticSearchResult_Item, a, b2);
      }
    };
    SemanticSearchResult_Item.runtime = proto3;
    SemanticSearchResult_Item.typeName = "aiserver.v1.SemanticSearchResult.Item";
    SemanticSearchResult_Item.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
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
      {
        no: 3,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "range", kind: "message", T: SimpleRange },
      { no: 5, name: "original_content", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "detailed_lines", kind: "message", T: DetailedLine, repeated: true }
    ]);
    SearchParams = class _SearchParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.regex = false;
        this.includePattern = "";
        this.excludePattern = "";
        this.filenameSearch = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchParams, a, b2);
      }
    };
    SearchParams.runtime = proto3;
    SearchParams.typeName = "aiserver.v1.SearchParams";
    SearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "regex",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "include_pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "exclude_pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "filename_search",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    SearchToolFileSearchResult = class _SearchToolFileSearchResult extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.numMatches = 0;
        this.potentiallyRelevantLines = [];
        this.cropped = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchToolFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchToolFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchToolFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchToolFileSearchResult, a, b2);
      }
    };
    SearchToolFileSearchResult.runtime = proto3;
    SearchToolFileSearchResult.typeName = "aiserver.v1.SearchToolFileSearchResult";
    SearchToolFileSearchResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "num_matches",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "potentially_relevant_lines", kind: "message", T: SearchToolFileSearchResult_Line, repeated: true },
      {
        no: 4,
        name: "cropped",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    SearchToolFileSearchResult_Line = class _SearchToolFileSearchResult_Line extends Message {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchToolFileSearchResult_Line().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchToolFileSearchResult_Line().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchToolFileSearchResult_Line().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchToolFileSearchResult_Line, a, b2);
      }
    };
    SearchToolFileSearchResult_Line.runtime = proto3;
    SearchToolFileSearchResult_Line.typeName = "aiserver.v1.SearchToolFileSearchResult.Line";
    SearchToolFileSearchResult_Line.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line_number",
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
      }
    ]);
    SearchResult = class _SearchResult extends Message {
      constructor(data) {
        super();
        this.fileResults = [];
        this.numTotalMatches = 0;
        this.numTotalMatchedFiles = 0;
        this.numTotalMayBeIncomplete = false;
        this.filesOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchResult, a, b2);
      }
    };
    SearchResult.runtime = proto3;
    SearchResult.typeName = "aiserver.v1.SearchResult";
    SearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file_results", kind: "message", T: SearchToolFileSearchResult, repeated: true },
      {
        no: 2,
        name: "num_total_matches",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "num_total_matched_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "num_total_may_be_incomplete",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "files_only",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ReadChunkParams = class _ReadChunkParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadChunkParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadChunkParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadChunkParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadChunkParams, a, b2);
      }
    };
    ReadChunkParams.runtime = proto3;
    ReadChunkParams.typeName = "aiserver.v1.ReadChunkParams";
    ReadChunkParams.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "num_lines", kind: "scalar", T: 5, opt: true }
    ]);
    ReadChunkResult = class _ReadChunkResult extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLineNumber = 0;
        this.lines = [];
        this.totalNumLines = 0;
        this.cropped = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadChunkResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadChunkResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadChunkResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadChunkResult, a, b2);
      }
    };
    ReadChunkResult.runtime = proto3;
    ReadChunkResult.typeName = "aiserver.v1.ReadChunkResult";
    ReadChunkResult.fields = proto3.util.newFieldList(() => [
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
      {
        no: 4,
        name: "total_num_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "cropped",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UndoEditParams = class _UndoEditParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndoEditParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndoEditParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndoEditParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndoEditParams, a, b2);
      }
    };
    UndoEditParams.runtime = proto3;
    UndoEditParams.typeName = "aiserver.v1.UndoEditParams";
    UndoEditParams.fields = proto3.util.newFieldList(() => []);
    EndParams = class _EndParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EndParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EndParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EndParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EndParams, a, b2);
      }
    };
    EndParams.runtime = proto3;
    EndParams.typeName = "aiserver.v1.EndParams";
    EndParams.fields = proto3.util.newFieldList(() => []);
    NewFileResult = class _NewFileResult extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.fileTotalLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewFileResult, a, b2);
      }
    };
    NewFileResult.runtime = proto3;
    NewFileResult.typeName = "aiserver.v1.NewFileResult";
    NewFileResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_total_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    UndoEditResult = class _UndoEditResult extends Message {
      constructor(data) {
        super();
        this.feedback = [];
        this.relativeWorkspacePath = "";
        this.contextStartLineNumber = 0;
        this.contextLines = [];
        this.contextTotalNumLines = 0;
        this.fileTotalLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UndoEditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UndoEditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UndoEditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UndoEditResult, a, b2);
      }
    };
    UndoEditResult.runtime = proto3;
    UndoEditResult.typeName = "aiserver.v1.UndoEditResult";
    UndoEditResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "feedback", kind: "scalar", T: 9, repeated: true },
      {
        no: 4,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "context_start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "context_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 5,
        name: "context_total_num_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "file_total_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    EndResult = class _EndResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EndResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EndResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EndResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EndResult, a, b2);
      }
    };
    EndResult.runtime = proto3;
    EndResult.typeName = "aiserver.v1.EndResult";
    EndResult.fields = proto3.util.newFieldList(() => []);
    CustomToolCall = class _CustomToolCall extends Message {
      constructor(data) {
        super();
        this.toolId = "";
        this.params = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomToolCall, a, b2);
      }
    };
    CustomToolCall.runtime = proto3;
    CustomToolCall.typeName = "aiserver.v1.CustomToolCall";
    CustomToolCall.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "params",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ScratchpadResult = class _ScratchpadResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ScratchpadResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ScratchpadResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ScratchpadResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScratchpadResult, a, b2);
      }
    };
    ScratchpadResult.runtime = proto3;
    ScratchpadResult.typeName = "aiserver.v1.ScratchpadResult";
    ScratchpadResult.fields = proto3.util.newFieldList(() => []);
    CustomToolResult = class _CustomToolResult extends Message {
      constructor(data) {
        super();
        this.toolId = "";
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CustomToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CustomToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CustomToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CustomToolResult, a, b2);
      }
    };
    CustomToolResult.runtime = proto3;
    CustomToolResult.typeName = "aiserver.v1.CustomToolResult";
    CustomToolResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_id",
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
      }
    ]);
    GotodefParams = class _GotodefParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.symbol = "";
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefParams, a, b2);
      }
    };
    GotodefParams.runtime = proto3;
    GotodefParams.typeName = "aiserver.v1.GotodefParams";
    GotodefParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "symbol",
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
      }
    ]);
    GotodefDefinition = class _GotodefDefinition extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.startLine = 0;
        this.endLine = 0;
        this.codeContextLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefDefinition, a, b2);
      }
    };
    GotodefDefinition.runtime = proto3;
    GotodefDefinition.typeName = "aiserver.v1.GotodefDefinition";
    GotodefDefinition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "fully_qualified_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "symbol_kind", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "end_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 6, name: "code_context_lines", kind: "scalar", T: 9, repeated: true }
    ]);
    GotodefResult = class _GotodefResult extends Message {
      constructor(data) {
        super();
        this.definitions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefResult, a, b2);
      }
    };
    GotodefResult.runtime = proto3;
    GotodefResult.typeName = "aiserver.v1.GotodefResult";
    GotodefResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "definitions", kind: "message", T: GotodefDefinition, repeated: true }
    ]);
    ErrorToolResult = class _ErrorToolResult extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ErrorToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ErrorToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ErrorToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ErrorToolResult, a, b2);
      }
    };
    ErrorToolResult.runtime = proto3;
    ErrorToolResult.typeName = "aiserver.v1.ErrorToolResult";
    ErrorToolResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    NewEditParams = class _NewEditParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.editId = "";
        this.firstEdit = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewEditParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewEditParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewEditParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewEditParams, a, b2);
      }
    };
    NewEditParams.runtime = proto3;
    NewEditParams.typeName = "aiserver.v1.NewEditParams";
    NewEditParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "start_line_number", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "end_line_number", kind: "scalar", T: 5, opt: true },
      {
        no: 4,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "edit_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "first_edit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    NewEditResult = class _NewEditResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _NewEditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _NewEditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _NewEditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NewEditResult, a, b2);
      }
    };
    NewEditResult.runtime = proto3;
    NewEditResult.typeName = "aiserver.v1.NewEditResult";
    NewEditResult.fields = proto3.util.newFieldList(() => []);
    EditParams = class _EditParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.replaceNumLines = 0;
        this.newLines = [];
        this.editId = "";
        this.frontendEditType = EditParams_FrontendEditType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditParams, a, b2);
      }
    };
    EditParams.runtime = proto3;
    EditParams.typeName = "aiserver.v1.EditParams";
    EditParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "line_number", kind: "scalar", T: 5, opt: true },
      {
        no: 3,
        name: "replace_num_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "new_lines", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "replace_whole_file", kind: "scalar", T: 8, opt: true },
      {
        no: 5,
        name: "edit_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "frontend_edit_type", kind: "enum", T: proto3.getEnumType(EditParams_FrontendEditType) },
      { no: 8, name: "auto_fix_all_linter_errors_in_file", kind: "scalar", T: 8, opt: true }
    ]);
    (function(EditParams_FrontendEditType2) {
      EditParams_FrontendEditType2[EditParams_FrontendEditType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EditParams_FrontendEditType2[EditParams_FrontendEditType2["INLINE_DIFFS"] = 1] = "INLINE_DIFFS";
      EditParams_FrontendEditType2[EditParams_FrontendEditType2["SIMPLE"] = 2] = "SIMPLE";
    })(EditParams_FrontendEditType || (EditParams_FrontendEditType = {}));
    proto3.util.setEnumType(EditParams_FrontendEditType, "aiserver.v1.EditParams.FrontendEditType", [
      { no: 0, name: "FRONTEND_EDIT_TYPE_UNSPECIFIED" },
      { no: 1, name: "FRONTEND_EDIT_TYPE_INLINE_DIFFS" },
      { no: 2, name: "FRONTEND_EDIT_TYPE_SIMPLE" }
    ]);
    EditResult2 = class _EditResult extends Message {
      constructor(data) {
        super();
        this.feedback = [];
        this.contextStartLineNumber = 0;
        this.contextLines = [];
        this.file = "";
        this.fileTotalLines = 0;
        this.structuredFeedback = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult, a, b2);
      }
    };
    EditResult2.runtime = proto3;
    EditResult2.typeName = "aiserver.v1.EditResult";
    EditResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "feedback", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "context_start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "context_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 4,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "file_total_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 6, name: "structured_feedback", kind: "message", T: EditResult_Feedback, repeated: true }
    ]);
    EditResult_RelatedInformation = class _EditResult_RelatedInformation extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult_RelatedInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult_RelatedInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult_RelatedInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult_RelatedInformation, a, b2);
      }
    };
    EditResult_RelatedInformation.runtime = proto3;
    EditResult_RelatedInformation.typeName = "aiserver.v1.EditResult.RelatedInformation";
    EditResult_RelatedInformation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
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
      },
      {
        no: 4,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditResult_Feedback = class _EditResult_Feedback extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relatedInformation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult_Feedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult_Feedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult_Feedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult_Feedback, a, b2);
      }
    };
    EditResult_Feedback.runtime = proto3;
    EditResult_Feedback.typeName = "aiserver.v1.EditResult.Feedback";
    EditResult_Feedback.fields = proto3.util.newFieldList(() => [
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
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "related_information", kind: "message", T: EditResult_RelatedInformation, repeated: true }
    ]);
    AddTestParams = class _AddTestParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.testName = "";
        this.testCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestParams, a, b2);
      }
    };
    AddTestParams.runtime = proto3;
    AddTestParams.typeName = "aiserver.v1.AddTestParams";
    AddTestParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "test_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "test_code",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AddTestResult = class _AddTestResult extends Message {
      constructor(data) {
        super();
        this.feedback = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestResult, a, b2);
      }
    };
    AddTestResult.runtime = proto3;
    AddTestResult.typeName = "aiserver.v1.AddTestResult";
    AddTestResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "feedback", kind: "message", T: AddTestResult_Feedback, repeated: true }
    ]);
    AddTestResult_RelatedInformation = class _AddTestResult_RelatedInformation extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestResult_RelatedInformation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestResult_RelatedInformation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestResult_RelatedInformation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestResult_RelatedInformation, a, b2);
      }
    };
    AddTestResult_RelatedInformation.runtime = proto3;
    AddTestResult_RelatedInformation.typeName = "aiserver.v1.AddTestResult.RelatedInformation";
    AddTestResult_RelatedInformation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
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
      },
      {
        no: 4,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AddTestResult_Feedback = class _AddTestResult_Feedback extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.startLineNumber = 0;
        this.endLineNumber = 0;
        this.relatedInformation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AddTestResult_Feedback().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AddTestResult_Feedback().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AddTestResult_Feedback().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddTestResult_Feedback, a, b2);
      }
    };
    AddTestResult_Feedback.runtime = proto3;
    AddTestResult_Feedback.typeName = "aiserver.v1.AddTestResult.Feedback";
    AddTestResult_Feedback.fields = proto3.util.newFieldList(() => [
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
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "related_information", kind: "message", T: AddTestResult_RelatedInformation, repeated: true }
    ]);
    RunTestParams = class _RunTestParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTestParams, a, b2);
      }
    };
    RunTestParams.runtime = proto3;
    RunTestParams.typeName = "aiserver.v1.RunTestParams";
    RunTestParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "test_name", kind: "scalar", T: 9, opt: true }
    ]);
    RunTestResult = class _RunTestResult extends Message {
      constructor(data) {
        super();
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTestResult, a, b2);
      }
    };
    RunTestResult.runtime = proto3;
    RunTestResult.typeName = "aiserver.v1.RunTestResult";
    RunTestResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "result",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetTestsParams = class _GetTestsParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTestsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTestsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTestsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTestsParams, a, b2);
      }
    };
    GetTestsParams.runtime = proto3;
    GetTestsParams.typeName = "aiserver.v1.GetTestsParams";
    GetTestsParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetTestsResult = class _GetTestsResult extends Message {
      constructor(data) {
        super();
        this.tests = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTestsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTestsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTestsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTestsResult, a, b2);
      }
    };
    GetTestsResult.runtime = proto3;
    GetTestsResult.typeName = "aiserver.v1.GetTestsResult";
    GetTestsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tests", kind: "message", T: GetTestsResult_Test, repeated: true }
    ]);
    GetTestsResult_Test = class _GetTestsResult_Test extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.lines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetTestsResult_Test().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetTestsResult_Test().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetTestsResult_Test().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTestsResult_Test, a, b2);
      }
    };
    GetTestsResult_Test.runtime = proto3;
    GetTestsResult_Test.typeName = "aiserver.v1.GetTestsResult.Test";
    GetTestsResult_Test.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "lines", kind: "scalar", T: 9, repeated: true }
    ]);
    DeleteTestParams = class _DeleteTestParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTestParams, a, b2);
      }
    };
    DeleteTestParams.runtime = proto3;
    DeleteTestParams.typeName = "aiserver.v1.DeleteTestParams";
    DeleteTestParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "test_name", kind: "scalar", T: 9, opt: true }
    ]);
    DeleteTestResult = class _DeleteTestResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeleteTestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeleteTestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeleteTestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTestResult, a, b2);
      }
    };
    DeleteTestResult.runtime = proto3;
    DeleteTestResult.typeName = "aiserver.v1.DeleteTestResult";
    DeleteTestResult.fields = proto3.util.newFieldList(() => []);
    SaveFileParams = class _SaveFileParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SaveFileParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SaveFileParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SaveFileParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SaveFileParams, a, b2);
      }
    };
    SaveFileParams.runtime = proto3;
    SaveFileParams.typeName = "aiserver.v1.SaveFileParams";
    SaveFileParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SaveFileResult = class _SaveFileResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SaveFileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SaveFileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SaveFileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SaveFileResult, a, b2);
      }
    };
    SaveFileResult.runtime = proto3;
    SaveFileResult.typeName = "aiserver.v1.SaveFileResult";
    SaveFileResult.fields = proto3.util.newFieldList(() => []);
    GetSymbolsParams = class _GetSymbolsParams extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.includeChildren = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSymbolsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSymbolsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSymbolsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSymbolsParams, a, b2);
      }
    };
    GetSymbolsParams.runtime = proto3;
    GetSymbolsParams.typeName = "aiserver.v1.GetSymbolsParams";
    GetSymbolsParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "line_range", kind: "message", T: GetSymbolsParams_LineRange, opt: true },
      {
        no: 3,
        name: "include_children",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetSymbolsParams_LineRange = class _GetSymbolsParams_LineRange extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.endLineNumberInclusive = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSymbolsParams_LineRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSymbolsParams_LineRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSymbolsParams_LineRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSymbolsParams_LineRange, a, b2);
      }
    };
    GetSymbolsParams_LineRange.runtime = proto3;
    GetSymbolsParams_LineRange.typeName = "aiserver.v1.GetSymbolsParams.LineRange";
    GetSymbolsParams_LineRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_line_number_inclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetSymbolsResult = class _GetSymbolsResult extends Message {
      constructor(data) {
        super();
        this.symbols = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetSymbolsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetSymbolsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetSymbolsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSymbolsResult, a, b2);
      }
    };
    GetSymbolsResult.runtime = proto3;
    GetSymbolsResult.typeName = "aiserver.v1.GetSymbolsResult";
    GetSymbolsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "symbols", kind: "message", T: DocumentSymbol, repeated: true }
    ]);
    ShellCommandParsingResult2 = class _ShellCommandParsingResult extends Message {
      constructor(data) {
        super();
        this.parsingFailed = false;
        this.executableCommands = [];
        this.hasRedirects = false;
        this.hasCommandSubstitution = false;
        this.redirects = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult, a, b2);
      }
    };
    ShellCommandParsingResult2.runtime = proto3;
    ShellCommandParsingResult2.typeName = "aiserver.v1.ShellCommandParsingResult";
    ShellCommandParsingResult2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parsing_failed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "executable_commands", kind: "message", T: ShellCommandParsingResult_ExecutableCommand2, repeated: true },
      {
        no: 3,
        name: "has_redirects",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "has_command_substitution",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "all_redirects_are_dev_null", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "redirects", kind: "message", T: ShellCommandParsingResult_Redirect2, repeated: true }
    ]);
    ShellCommandParsingResult_ExecutableCommandArg2 = class _ShellCommandParsingResult_ExecutableCommandArg extends Message {
      constructor(data) {
        super();
        this.type = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult_ExecutableCommandArg().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult_ExecutableCommandArg().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult_ExecutableCommandArg().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult_ExecutableCommandArg, a, b2);
      }
    };
    ShellCommandParsingResult_ExecutableCommandArg2.runtime = proto3;
    ShellCommandParsingResult_ExecutableCommandArg2.typeName = "aiserver.v1.ShellCommandParsingResult.ExecutableCommandArg";
    ShellCommandParsingResult_ExecutableCommandArg2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "type",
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
      }
    ]);
    ShellCommandParsingResult_ExecutableCommand2 = class _ShellCommandParsingResult_ExecutableCommand extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.args = [];
        this.fullText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult_ExecutableCommand().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult_ExecutableCommand().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult_ExecutableCommand().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult_ExecutableCommand, a, b2);
      }
    };
    ShellCommandParsingResult_ExecutableCommand2.runtime = proto3;
    ShellCommandParsingResult_ExecutableCommand2.typeName = "aiserver.v1.ShellCommandParsingResult.ExecutableCommand";
    ShellCommandParsingResult_ExecutableCommand2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "args", kind: "message", T: ShellCommandParsingResult_ExecutableCommandArg2, repeated: true },
      {
        no: 3,
        name: "full_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ShellCommandParsingResult_Redirect2 = class _ShellCommandParsingResult_Redirect extends Message {
      constructor(data) {
        super();
        this.operator = "";
        this.destinationFds = [];
        this.targetNodeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShellCommandParsingResult_Redirect().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShellCommandParsingResult_Redirect().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShellCommandParsingResult_Redirect().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShellCommandParsingResult_Redirect, a, b2);
      }
    };
    ShellCommandParsingResult_Redirect2.runtime = proto3;
    ShellCommandParsingResult_Redirect2.typeName = "aiserver.v1.ShellCommandParsingResult.Redirect";
    ShellCommandParsingResult_Redirect2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "operator",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "destination_fds", kind: "scalar", T: 13, repeated: true },
      {
        no: 3,
        name: "target_node_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "target_text", kind: "scalar", T: 9, opt: true }
    ]);
    RunTerminalCommandV2Params = class _RunTerminalCommandV2Params extends Message {
      constructor(data) {
        super();
        this.command = "";
        this.isBackground = false;
        this.requireUserApproval = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Params, a, b2);
      }
    };
    RunTerminalCommandV2Params.runtime = proto3;
    RunTerminalCommandV2Params.typeName = "aiserver.v1.RunTerminalCommandV2Params";
    RunTerminalCommandV2Params.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "cwd", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "new_session", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "options", kind: "message", T: RunTerminalCommandV2Params_ExecutionOptions, opt: true },
      {
        no: 5,
        name: "is_background",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "require_user_approval",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "parsing_result", kind: "message", T: ShellCommandParsingResult2, opt: true },
      { no: 8, name: "idle_timeout_seconds", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "requested_sandbox_policy", kind: "message", T: SandboxPolicy, opt: true },
      { no: 10, name: "file_output_threshold_bytes", kind: "scalar", T: 3, opt: true },
      { no: 11, name: "command_description", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "classifier_result", kind: "message", T: CommandClassifierResult, opt: true }
    ]);
    RunTerminalCommandV2Params_ExecutionOptions = class _RunTerminalCommandV2Params_ExecutionOptions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Params_ExecutionOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Params_ExecutionOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Params_ExecutionOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Params_ExecutionOptions, a, b2);
      }
    };
    RunTerminalCommandV2Params_ExecutionOptions.runtime = proto3;
    RunTerminalCommandV2Params_ExecutionOptions.typeName = "aiserver.v1.RunTerminalCommandV2Params.ExecutionOptions";
    RunTerminalCommandV2Params_ExecutionOptions.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "timeout", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "skip_ai_check", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "command_run_timeout_ms", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "command_change_check_interval_ms", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "ai_finish_check_max_attempts", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "ai_finish_check_interval_ms", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "delayer_interval_ms", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "ai_check_for_hangs", kind: "scalar", T: 8, opt: true }
    ]);
    OutputLocation2 = class _OutputLocation extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        this.sizeBytes = protoInt64.zero;
        this.lineCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _OutputLocation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _OutputLocation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _OutputLocation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OutputLocation, a, b2);
      }
    };
    OutputLocation2.runtime = proto3;
    OutputLocation2.typeName = "aiserver.v1.OutputLocation";
    OutputLocation2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "line_count",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    RunTerminalCommandV2Result = class _RunTerminalCommandV2Result extends Message {
      constructor(data) {
        super();
        this.output = "";
        this.exitCode = 0;
        this.poppedOutIntoBackground = false;
        this.isRunningInBackground = false;
        this.notInterrupted = false;
        this.resultingWorkingDirectory = "";
        this.didUserChange = false;
        this.endedReason = RunTerminalCommandEndedReason.UNSPECIFIED;
        this.outputRaw = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Result, a, b2);
      }
    };
    RunTerminalCommandV2Result.runtime = proto3;
    RunTerminalCommandV2Result.typeName = "aiserver.v1.RunTerminalCommandV2Result";
    RunTerminalCommandV2Result.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "rejected", kind: "scalar", T: 8, opt: true },
      {
        no: 4,
        name: "popped_out_into_background",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "is_running_in_background",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "not_interrupted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "resulting_working_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "did_user_change",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 9, name: "ended_reason", kind: "enum", T: proto3.getEnumType(RunTerminalCommandEndedReason) },
      { no: 10, name: "exit_code_v2", kind: "scalar", T: 5, opt: true },
      { no: 11, name: "updated_command", kind: "scalar", T: 9, opt: true },
      {
        no: 12,
        name: "output_raw",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 13, name: "human_review_v2", kind: "message", T: HumanReview, opt: true },
      { no: 14, name: "effective_sandbox_policy", kind: "message", T: SandboxPolicy, opt: true },
      { no: 15, name: "terminal_instance_id", kind: "scalar", T: 5, opt: true },
      { no: 16, name: "output_location", kind: "message", T: OutputLocation2, opt: true },
      { no: 17, name: "terminal_instance_path", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "background_shell_id", kind: "scalar", T: 13, opt: true }
    ]);
    RunTerminalCommandV2Stream = class _RunTerminalCommandV2Stream extends Message {
      constructor(data) {
        super();
        this.command = "";
        this.isBackground = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RunTerminalCommandV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RunTerminalCommandV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RunTerminalCommandV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RunTerminalCommandV2Stream, a, b2);
      }
    };
    RunTerminalCommandV2Stream.runtime = proto3;
    RunTerminalCommandV2Stream.typeName = "aiserver.v1.RunTerminalCommandV2Stream";
    RunTerminalCommandV2Stream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_background",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "parsing_result", kind: "message", T: ShellCommandParsingResult2, opt: true },
      { no: 8, name: "idle_timeout_seconds", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "requested_sandbox_policy", kind: "message", T: SandboxPolicy, opt: true }
    ]);
    FetchRulesStream = class _FetchRulesStream extends Message {
      constructor(data) {
        super();
        this.ruleNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchRulesStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchRulesStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchRulesStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchRulesStream, a, b2);
      }
    };
    FetchRulesStream.runtime = proto3;
    FetchRulesStream.typeName = "aiserver.v1.FetchRulesStream";
    FetchRulesStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rule_names", kind: "scalar", T: 9, repeated: true }
    ]);
    WebSearchParams = class _WebSearchParams extends Message {
      constructor(data) {
        super();
        this.searchTerm = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchParams, a, b2);
      }
    };
    WebSearchParams.runtime = proto3;
    WebSearchParams.typeName = "aiserver.v1.WebSearchParams";
    WebSearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebSearchResult2 = class _WebSearchResult extends Message {
      constructor(data) {
        super();
        this.references = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchResult, a, b2);
      }
    };
    WebSearchResult2.runtime = proto3;
    WebSearchResult2.typeName = "aiserver.v1.WebSearchResult";
    WebSearchResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "references", kind: "message", T: WebSearchResult_WebReference, repeated: true },
      { no: 2, name: "is_final", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "rejected", kind: "scalar", T: 8, opt: true }
    ]);
    WebSearchResult_WebReference = class _WebSearchResult_WebReference extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.url = "";
        this.chunk = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchResult_WebReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchResult_WebReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchResult_WebReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchResult_WebReference, a, b2);
      }
    };
    WebSearchResult_WebReference.runtime = proto3;
    WebSearchResult_WebReference.typeName = "aiserver.v1.WebSearchResult.WebReference";
    WebSearchResult_WebReference.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    WebSearchStream = class _WebSearchStream extends Message {
      constructor(data) {
        super();
        this.searchTerm = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebSearchStream, a, b2);
      }
    };
    WebSearchStream.runtime = proto3;
    WebSearchStream.typeName = "aiserver.v1.WebSearchStream";
    WebSearchStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "search_term",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MCPParams = class _MCPParams extends Message {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPParams, a, b2);
      }
    };
    MCPParams.runtime = proto3;
    MCPParams.typeName = "aiserver.v1.MCPParams";
    MCPParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tools", kind: "message", T: MCPParams_Tool, repeated: true },
      { no: 2, name: "file_output_threshold_bytes", kind: "scalar", T: 3, opt: true }
    ]);
    MCPParams_Tool = class _MCPParams_Tool extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        this.parameters = "";
        this.serverName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPParams_Tool().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPParams_Tool().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPParams_Tool().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPParams_Tool, a, b2);
      }
    };
    MCPParams_Tool.runtime = proto3;
    MCPParams_Tool.typeName = "aiserver.v1.MCPParams.Tool";
    MCPParams_Tool.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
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
      {
        no: 3,
        name: "parameters",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "server_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "transcript_display", kind: "message", T: MCPParams_TranscriptDisplay, opt: true }
    ]);
    MCPParams_TranscriptDisplay = class _MCPParams_TranscriptDisplay extends Message {
      constructor(data) {
        super();
        this.loading = "";
        this.success = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPParams_TranscriptDisplay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPParams_TranscriptDisplay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPParams_TranscriptDisplay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPParams_TranscriptDisplay, a, b2);
      }
    };
    MCPParams_TranscriptDisplay.runtime = proto3;
    MCPParams_TranscriptDisplay.typeName = "aiserver.v1.MCPParams.TranscriptDisplay";
    MCPParams_TranscriptDisplay.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "loading",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "success",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MCPResult = class _MCPResult extends Message {
      constructor(data) {
        super();
        this.selectedTool = "";
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPResult, a, b2);
      }
    };
    MCPResult.runtime = proto3;
    MCPResult.typeName = "aiserver.v1.MCPResult";
    MCPResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "selected_tool",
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
      }
    ]);
    MCPStream = class _MCPStream extends Message {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPStream, a, b2);
      }
    };
    MCPStream.runtime = proto3;
    MCPStream.typeName = "aiserver.v1.MCPStream";
    MCPStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tools", kind: "message", T: MCPParams_Tool, repeated: true }
    ]);
    ListMcpResourcesParams = class _ListMcpResourcesParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesParams, a, b2);
      }
    };
    ListMcpResourcesParams.runtime = proto3;
    ListMcpResourcesParams.typeName = "aiserver.v1.ListMcpResourcesParams";
    ListMcpResourcesParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "server", kind: "scalar", T: 9, opt: true }
    ]);
    ListMcpResourcesResult = class _ListMcpResourcesResult extends Message {
      constructor(data) {
        super();
        this.resources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesResult, a, b2);
      }
    };
    ListMcpResourcesResult.runtime = proto3;
    ListMcpResourcesResult.typeName = "aiserver.v1.ListMcpResourcesResult";
    ListMcpResourcesResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "resources", kind: "message", T: ListMcpResourcesResult_MCPResource, repeated: true }
    ]);
    ListMcpResourcesResult_MCPResource = class _ListMcpResourcesResult_MCPResource extends Message {
      constructor(data) {
        super();
        this.uri = "";
        this.server = "";
        this.annotations = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesResult_MCPResource().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesResult_MCPResource().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesResult_MCPResource().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesResult_MCPResource, a, b2);
      }
    };
    ListMcpResourcesResult_MCPResource.runtime = proto3;
    ListMcpResourcesResult_MCPResource.typeName = "aiserver.v1.ListMcpResourcesResult.MCPResource";
    ListMcpResourcesResult_MCPResource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "description", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "mime_type", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "server",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "annotations", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } }
    ]);
    ReadMcpResourceParams = class _ReadMcpResourceParams extends Message {
      constructor(data) {
        super();
        this.server = "";
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceParams, a, b2);
      }
    };
    ReadMcpResourceParams.runtime = proto3;
    ReadMcpResourceParams.typeName = "aiserver.v1.ReadMcpResourceParams";
    ReadMcpResourceParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "download_path", kind: "scalar", T: 9, opt: true }
    ]);
    ReadMcpResourceResult = class _ReadMcpResourceResult extends Message {
      constructor(data) {
        super();
        this.uri = "";
        this.content = { case: void 0 };
        this.annotations = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceResult, a, b2);
      }
    };
    ReadMcpResourceResult.runtime = proto3;
    ReadMcpResourceResult.typeName = "aiserver.v1.ReadMcpResourceResult";
    ReadMcpResourceResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "description", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "mime_type", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "text", kind: "scalar", T: 9, oneof: "content" },
      { no: 6, name: "blob", kind: "scalar", T: 12, oneof: "content" },
      { no: 7, name: "annotations", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } }
    ]);
    CallMcpToolParams = class _CallMcpToolParams extends Message {
      constructor(data) {
        super();
        this.server = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallMcpToolParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallMcpToolParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallMcpToolParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallMcpToolParams, a, b2);
      }
    };
    CallMcpToolParams.runtime = proto3;
    CallMcpToolParams.typeName = "aiserver.v1.CallMcpToolParams";
    CallMcpToolParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server",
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
      { no: 3, name: "tool_args", kind: "message", T: Struct }
    ]);
    CallMcpToolResult = class _CallMcpToolResult extends Message {
      constructor(data) {
        super();
        this.server = "";
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallMcpToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallMcpToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallMcpToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallMcpToolResult, a, b2);
      }
    };
    CallMcpToolResult.runtime = proto3;
    CallMcpToolResult.typeName = "aiserver.v1.CallMcpToolResult";
    CallMcpToolResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server",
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
      { no: 3, name: "result", kind: "message", T: Struct }
    ]);
    GetMcpToolsParams = class _GetMcpToolsParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsParams, a, b2);
      }
    };
    GetMcpToolsParams.runtime = proto3;
    GetMcpToolsParams.typeName = "aiserver.v1.GetMcpToolsParams";
    GetMcpToolsParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "server", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "tool_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "pattern", kind: "scalar", T: 9, opt: true }
    ]);
    GetMcpToolsResult = class _GetMcpToolsResult extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetMcpToolsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetMcpToolsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetMcpToolsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMcpToolsResult, a, b2);
      }
    };
    GetMcpToolsResult.runtime = proto3;
    GetMcpToolsResult.typeName = "aiserver.v1.GetMcpToolsResult";
    GetMcpToolsResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "output_file_path", kind: "scalar", T: 9, opt: true }
    ]);
    SearchSymbolsParams = class _SearchSymbolsParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsParams, a, b2);
      }
    };
    SearchSymbolsParams.runtime = proto3;
    SearchSymbolsParams.typeName = "aiserver.v1.SearchSymbolsParams";
    SearchSymbolsParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SearchSymbolsResult = class _SearchSymbolsResult extends Message {
      constructor(data) {
        super();
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsResult, a, b2);
      }
    };
    SearchSymbolsResult.runtime = proto3;
    SearchSymbolsResult.typeName = "aiserver.v1.SearchSymbolsResult";
    SearchSymbolsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "matches", kind: "message", T: SearchSymbolsResult_SymbolMatch, repeated: true },
      { no: 2, name: "rejected", kind: "scalar", T: 8, opt: true }
    ]);
    SearchSymbolsResult_SymbolMatch = class _SearchSymbolsResult_SymbolMatch extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.uri = "";
        this.secondaryText = "";
        this.labelMatches = [];
        this.descriptionMatches = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsResult_SymbolMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsResult_SymbolMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsResult_SymbolMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsResult_SymbolMatch, a, b2);
      }
    };
    SearchSymbolsResult_SymbolMatch.runtime = proto3;
    SearchSymbolsResult_SymbolMatch.typeName = "aiserver.v1.SearchSymbolsResult.SymbolMatch";
    SearchSymbolsResult_SymbolMatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "range", kind: "message", T: Range2 },
      {
        no: 4,
        name: "secondary_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "label_matches", kind: "message", T: MatchRange, repeated: true },
      { no: 6, name: "description_matches", kind: "message", T: MatchRange, repeated: true },
      {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    SearchSymbolsStream = class _SearchSymbolsStream extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SearchSymbolsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SearchSymbolsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SearchSymbolsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SearchSymbolsStream, a, b2);
      }
    };
    SearchSymbolsStream.runtime = proto3;
    SearchSymbolsStream.typeName = "aiserver.v1.SearchSymbolsStream";
    SearchSymbolsStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BackgroundComposerFollowupParams = class _BackgroundComposerFollowupParams extends Message {
      constructor(data) {
        super();
        this.proposedFollowup = "";
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFollowupParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFollowupParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFollowupParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupParams, a, b2);
      }
    };
    BackgroundComposerFollowupParams.runtime = proto3;
    BackgroundComposerFollowupParams.typeName = "aiserver.v1.BackgroundComposerFollowupParams";
    BackgroundComposerFollowupParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "proposed_followup",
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
    BackgroundComposerFollowupResult = class _BackgroundComposerFollowupResult extends Message {
      constructor(data) {
        super();
        this.proposedFollowup = "";
        this.isSent = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFollowupResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFollowupResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFollowupResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupResult, a, b2);
      }
    };
    BackgroundComposerFollowupResult.runtime = proto3;
    BackgroundComposerFollowupResult.typeName = "aiserver.v1.BackgroundComposerFollowupResult";
    BackgroundComposerFollowupResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "proposed_followup",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_sent",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BackgroundComposerFollowupStream = class _BackgroundComposerFollowupStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundComposerFollowupStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundComposerFollowupStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundComposerFollowupStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupStream, a, b2);
      }
    };
    BackgroundComposerFollowupStream.runtime = proto3;
    BackgroundComposerFollowupStream.typeName = "aiserver.v1.BackgroundComposerFollowupStream";
    BackgroundComposerFollowupStream.fields = proto3.util.newFieldList(() => []);
    SummarizeCodeParams = class _SummarizeCodeParams extends Message {
      constructor(data) {
        super();
        this.targetFiles = [];
        this.focusQuery = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummarizeCodeParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummarizeCodeParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummarizeCodeParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummarizeCodeParams, a, b2);
      }
    };
    SummarizeCodeParams.runtime = proto3;
    SummarizeCodeParams.typeName = "aiserver.v1.SummarizeCodeParams";
    SummarizeCodeParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "target_files", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "focus_query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SummarizeCodeResult = class _SummarizeCodeResult extends Message {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummarizeCodeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummarizeCodeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummarizeCodeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummarizeCodeResult, a, b2);
      }
    };
    SummarizeCodeResult.runtime = proto3;
    SummarizeCodeResult.typeName = "aiserver.v1.SummarizeCodeResult";
    SummarizeCodeResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SummarizeCodeStream = class _SummarizeCodeStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SummarizeCodeStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SummarizeCodeStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SummarizeCodeStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SummarizeCodeStream, a, b2);
      }
    };
    SummarizeCodeStream.runtime = proto3;
    SummarizeCodeStream.typeName = "aiserver.v1.SummarizeCodeStream";
    SummarizeCodeStream.fields = proto3.util.newFieldList(() => []);
    KnowledgeBaseParams = class _KnowledgeBaseParams extends Message {
      constructor(data) {
        super();
        this.knowledgeToStore = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseParams, a, b2);
      }
    };
    KnowledgeBaseParams.runtime = proto3;
    KnowledgeBaseParams.typeName = "aiserver.v1.KnowledgeBaseParams";
    KnowledgeBaseParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "knowledge_to_store",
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
      { no: 3, name: "existing_knowledge_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "action", kind: "scalar", T: 9, opt: true }
    ]);
    KnowledgeBaseResult = class _KnowledgeBaseResult extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.confirmationMessage = "";
        this.id = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseResult, a, b2);
      }
    };
    KnowledgeBaseResult.runtime = proto3;
    KnowledgeBaseResult.typeName = "aiserver.v1.KnowledgeBaseResult";
    KnowledgeBaseResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "confirmation_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    KnowledgeBaseStream = class _KnowledgeBaseStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KnowledgeBaseStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KnowledgeBaseStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KnowledgeBaseStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KnowledgeBaseStream, a, b2);
      }
    };
    KnowledgeBaseStream.runtime = proto3;
    KnowledgeBaseStream.typeName = "aiserver.v1.KnowledgeBaseStream";
    KnowledgeBaseStream.fields = proto3.util.newFieldList(() => []);
    FetchPullRequestParams = class _FetchPullRequestParams extends Message {
      constructor(data) {
        super();
        this.pullNumberOrCommitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchPullRequestParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchPullRequestParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchPullRequestParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchPullRequestParams, a, b2);
      }
    };
    FetchPullRequestParams.runtime = proto3;
    FetchPullRequestParams.typeName = "aiserver.v1.FetchPullRequestParams";
    FetchPullRequestParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pull_number_or_commit_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "repo", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "is_github", kind: "scalar", T: 8, opt: true }
    ]);
    FetchPullRequestResult = class _FetchPullRequestResult extends Message {
      constructor(data) {
        super();
        this.content = "";
        this.prNumber = 0;
        this.title = "";
        this.body = "";
        this.author = "";
        this.date = "";
        this.diff = "";
        this.comments = [];
        this.labels = [];
        this.assignees = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchPullRequestResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchPullRequestResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchPullRequestResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchPullRequestResult, a, b2);
      }
    };
    FetchPullRequestResult.runtime = proto3;
    FetchPullRequestResult.typeName = "aiserver.v1.FetchPullRequestResult";
    FetchPullRequestResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pr_number",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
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
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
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
      },
      {
        no: 7,
        name: "diff",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "sha", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "external_link", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "url", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "comments", kind: "message", T: IssueComment, repeated: true },
      { no: 12, name: "labels", kind: "scalar", T: 9, repeated: true },
      { no: 13, name: "assignees", kind: "scalar", T: 9, repeated: true },
      { no: 14, name: "is_issue", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "state", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "prompt_connect_github", kind: "scalar", T: 8, opt: true }
    ]);
    IssueComment = class _IssueComment extends Message {
      constructor(data) {
        super();
        this.id = 0;
        this.body = "";
        this.createdAt = "";
        this.updatedAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IssueComment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IssueComment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IssueComment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IssueComment, a, b2);
      }
    };
    IssueComment.runtime = proto3;
    IssueComment.typeName = "aiserver.v1.IssueComment";
    IssueComment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "author", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "updated_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "author_association", kind: "scalar", T: 9, opt: true }
    ]);
    FetchPullRequestStream = class _FetchPullRequestStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FetchPullRequestStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FetchPullRequestStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FetchPullRequestStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchPullRequestStream, a, b2);
      }
    };
    FetchPullRequestStream.runtime = proto3;
    FetchPullRequestStream.typeName = "aiserver.v1.FetchPullRequestStream";
    FetchPullRequestStream.fields = proto3.util.newFieldList(() => []);
    PullRequestReference = class _PullRequestReference extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.score = 0;
        this.changedFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PullRequestReference().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PullRequestReference().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PullRequestReference().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestReference, a, b2);
      }
    };
    PullRequestReference.runtime = proto3;
    PullRequestReference.typeName = "aiserver.v1.PullRequestReference";
    PullRequestReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sha",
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
      { no: 3, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "pr_number", kind: "scalar", T: 13, opt: true },
      { no: 6, name: "author", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "date", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "changed_files", kind: "scalar", T: 9, repeated: true }
    ]);
    DeepSearchParams = class _DeepSearchParams extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchParams, a, b2);
      }
    };
    DeepSearchParams.runtime = proto3;
    DeepSearchParams.typeName = "aiserver.v1.DeepSearchParams";
    DeepSearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeepSearchResult = class _DeepSearchResult extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.result = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchResult, a, b2);
      }
    };
    DeepSearchResult.runtime = proto3;
    DeepSearchResult.typeName = "aiserver.v1.DeepSearchResult";
    DeepSearchResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "result",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeepSearchStream = class _DeepSearchStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DeepSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DeepSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DeepSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeepSearchStream, a, b2);
      }
    };
    DeepSearchStream.runtime = proto3;
    DeepSearchStream.typeName = "aiserver.v1.DeepSearchStream";
    DeepSearchStream.fields = proto3.util.newFieldList(() => []);
    CreateDiagramParams = class _CreateDiagramParams extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateDiagramParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateDiagramParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateDiagramParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateDiagramParams, a, b2);
      }
    };
    CreateDiagramParams.runtime = proto3;
    CreateDiagramParams.typeName = "aiserver.v1.CreateDiagramParams";
    CreateDiagramParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CreateDiagramResult = class _CreateDiagramResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateDiagramResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateDiagramResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateDiagramResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateDiagramResult, a, b2);
      }
    };
    CreateDiagramResult.runtime = proto3;
    CreateDiagramResult.typeName = "aiserver.v1.CreateDiagramResult";
    CreateDiagramResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    CreateDiagramStream = class _CreateDiagramStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateDiagramStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateDiagramStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateDiagramStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateDiagramStream, a, b2);
      }
    };
    CreateDiagramStream.runtime = proto3;
    CreateDiagramStream.typeName = "aiserver.v1.CreateDiagramStream";
    CreateDiagramStream.fields = proto3.util.newFieldList(() => []);
    FixLintsParams = class _FixLintsParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsParams, a, b2);
      }
    };
    FixLintsParams.runtime = proto3;
    FixLintsParams.typeName = "aiserver.v1.FixLintsParams";
    FixLintsParams.fields = proto3.util.newFieldList(() => []);
    FixLintsResult = class _FixLintsResult extends Message {
      constructor(data) {
        super();
        this.fileResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsResult, a, b2);
      }
    };
    FixLintsResult.runtime = proto3;
    FixLintsResult.typeName = "aiserver.v1.FixLintsResult";
    FixLintsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file_results", kind: "message", T: FixLintsResult_FileResult, repeated: true }
    ]);
    FixLintsResult_FileResult = class _FixLintsResult_FileResult extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        this.isApplied = false;
        this.applyFailed = false;
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsResult_FileResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsResult_FileResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsResult_FileResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsResult_FileResult, a, b2);
      }
    };
    FixLintsResult_FileResult.runtime = proto3;
    FixLintsResult_FileResult.typeName = "aiserver.v1.FixLintsResult.FileResult";
    FixLintsResult_FileResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diff", kind: "message", T: EditFileResult_FileDiff },
      {
        no: 3,
        name: "is_applied",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "apply_failed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "error", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "linter_errors", kind: "message", T: LinterError, repeated: true }
    ]);
    FixLintsStream = class _FixLintsStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FixLintsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FixLintsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FixLintsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FixLintsStream, a, b2);
      }
    };
    FixLintsStream.runtime = proto3;
    FixLintsStream.typeName = "aiserver.v1.FixLintsStream";
    FixLintsStream.fields = proto3.util.newFieldList(() => []);
    ReadLintsParams = class _ReadLintsParams extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.paths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsParams, a, b2);
      }
    };
    ReadLintsParams.runtime = proto3;
    ReadLintsParams.typeName = "aiserver.v1.ReadLintsParams";
    ReadLintsParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "paths", kind: "scalar", T: 9, repeated: true }
    ]);
    ReadLintsResult = class _ReadLintsResult extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.linterErrors = [];
        this.linterErrorsByFile = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsResult, a, b2);
      }
    };
    ReadLintsResult.runtime = proto3;
    ReadLintsResult.typeName = "aiserver.v1.ReadLintsResult";
    ReadLintsResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "linter_errors", kind: "message", T: LinterError, repeated: true },
      { no: 3, name: "linter_errors_by_file", kind: "message", T: LinterErrors, repeated: true }
    ]);
    ReadLintsStream = class _ReadLintsStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsStream, a, b2);
      }
    };
    ReadLintsStream.runtime = proto3;
    ReadLintsStream.typeName = "aiserver.v1.ReadLintsStream";
    ReadLintsStream.fields = proto3.util.newFieldList(() => []);
    GotodefStream = class _GotodefStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GotodefStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GotodefStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GotodefStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GotodefStream, a, b2);
      }
    };
    GotodefStream.runtime = proto3;
    GotodefStream.typeName = "aiserver.v1.GotodefStream";
    GotodefStream.fields = proto3.util.newFieldList(() => []);
    TaskParams = class _TaskParams extends Message {
      constructor(data) {
        super();
        this.taskDescription = "";
        this.taskTitle = "";
        this.allowedWriteDirectories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskParams, a, b2);
      }
    };
    TaskParams.runtime = proto3;
    TaskParams.typeName = "aiserver.v1.TaskParams";
    TaskParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "task_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "async", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "allowed_write_directories", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "model_override", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "max_mode_override", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "default_expanded_while_running", kind: "scalar", T: 8, opt: true }
    ]);
    TaskResult2 = class _TaskResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult, a, b2);
      }
    };
    TaskResult2.runtime = proto3;
    TaskResult2.typeName = "aiserver.v1.TaskResult";
    TaskResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "completed_task_result", kind: "message", T: TaskResult_CompletedTaskResult, oneof: "result" },
      { no: 2, name: "async_task_result", kind: "message", T: TaskResult_AsyncTaskResult, oneof: "result" }
    ]);
    TaskResult_CompletedTaskResult = class _TaskResult_CompletedTaskResult extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.fileResults = [];
        this.userAborted = false;
        this.subagentErrored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult_CompletedTaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult_CompletedTaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult_CompletedTaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult_CompletedTaskResult, a, b2);
      }
    };
    TaskResult_CompletedTaskResult.runtime = proto3;
    TaskResult_CompletedTaskResult.typeName = "aiserver.v1.TaskResult.CompletedTaskResult";
    TaskResult_CompletedTaskResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "file_results", kind: "message", T: FixLintsResult_FileResult, repeated: true },
      {
        no: 3,
        name: "user_aborted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "subagent_errored",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TaskResult_AsyncTaskResult = class _TaskResult_AsyncTaskResult extends Message {
      constructor(data) {
        super();
        this.taskId = "";
        this.userAborted = false;
        this.subagentErrored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskResult_AsyncTaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskResult_AsyncTaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskResult_AsyncTaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskResult_AsyncTaskResult, a, b2);
      }
    };
    TaskResult_AsyncTaskResult.runtime = proto3;
    TaskResult_AsyncTaskResult.typeName = "aiserver.v1.TaskResult.AsyncTaskResult";
    TaskResult_AsyncTaskResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "user_aborted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "subagent_errored",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TaskStream = class _TaskStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskStream, a, b2);
      }
    };
    TaskStream.runtime = proto3;
    TaskStream.typeName = "aiserver.v1.TaskStream";
    TaskStream.fields = proto3.util.newFieldList(() => []);
    TaskV2Params = class _TaskV2Params extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.prompt = "";
        this.subagentType = "";
        this.name = "";
        this.mode = TaskMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskV2Params, a, b2);
      }
    };
    TaskV2Params.runtime = proto3;
    TaskV2Params.typeName = "aiserver.v1.TaskV2Params";
    TaskV2Params.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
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
        name: "subagent_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "model", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "mode", kind: "enum", T: proto3.getEnumType(TaskMode) }
    ]);
    TaskV2Result = class _TaskV2Result extends Message {
      constructor(data) {
        super();
        this.isBackground = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskV2Result, a, b2);
      }
    };
    TaskV2Result.runtime = proto3;
    TaskV2Result.typeName = "aiserver.v1.TaskV2Result";
    TaskV2Result.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "agent_id", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "is_background",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "cloud_agent_bc_id", kind: "scalar", T: 9, opt: true }
    ]);
    TaskV2Stream = class _TaskV2Stream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TaskV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TaskV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TaskV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TaskV2Stream, a, b2);
      }
    };
    TaskV2Stream.runtime = proto3;
    TaskV2Stream.typeName = "aiserver.v1.TaskV2Stream";
    TaskV2Stream.fields = proto3.util.newFieldList(() => []);
    RipgrepRawSearchParams = class _RipgrepRawSearchParams extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        this.ignoreGlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchParams, a, b2);
      }
    };
    RipgrepRawSearchParams.runtime = proto3;
    RipgrepRawSearchParams.typeName = "aiserver.v1.RipgrepRawSearchParams";
    RipgrepRawSearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "path", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "glob", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "output_mode", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "context_before", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "context_after", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "context", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "case_insensitive", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "type", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "head_limit", kind: "scalar", T: 5, opt: true },
      { no: 11, name: "multiline", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "sort", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "sort_ascending", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "ignore_globs", kind: "scalar", T: 9, repeated: true },
      { no: 15, name: "offset", kind: "scalar", T: 5, opt: true }
    ]);
    RipgrepRawSearchResult = class _RipgrepRawSearchResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchResult, a, b2);
      }
    };
    RipgrepRawSearchResult.runtime = proto3;
    RipgrepRawSearchResult.typeName = "aiserver.v1.RipgrepRawSearchResult";
    RipgrepRawSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: RipgrepRawSearchSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: RipgrepRawSearchError, oneof: "result" }
    ]);
    RipgrepRawSearchError = class _RipgrepRawSearchError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchError, a, b2);
      }
    };
    RipgrepRawSearchError.runtime = proto3;
    RipgrepRawSearchError.typeName = "aiserver.v1.RipgrepRawSearchError";
    RipgrepRawSearchError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RipgrepRawSearchSuccess = class _RipgrepRawSearchSuccess extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        this.path = "";
        this.outputMode = "";
        this.workspaceResults = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchSuccess, a, b2);
      }
    };
    RipgrepRawSearchSuccess.runtime = proto3;
    RipgrepRawSearchSuccess.typeName = "aiserver.v1.RipgrepRawSearchSuccess";
    RipgrepRawSearchSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "output_mode",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "workspace_results", kind: "map", K: 9, V: { kind: "message", T: RipgrepRawSearchUnionResult } },
      { no: 5, name: "active_editor_result", kind: "message", T: RipgrepRawSearchUnionResult, opt: true }
    ]);
    RipgrepRawSearchUnionResult = class _RipgrepRawSearchUnionResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchUnionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchUnionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchUnionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchUnionResult, a, b2);
      }
    };
    RipgrepRawSearchUnionResult.runtime = proto3;
    RipgrepRawSearchUnionResult.typeName = "aiserver.v1.RipgrepRawSearchUnionResult";
    RipgrepRawSearchUnionResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "count", kind: "message", T: RipgrepRawSearchCountResult, oneof: "result" },
      { no: 2, name: "files", kind: "message", T: RipgrepRawSearchFilesResult, oneof: "result" },
      { no: 3, name: "content", kind: "message", T: RipgrepRawSearchContentResult, oneof: "result" }
    ]);
    RipgrepRawSearchCountResult = class _RipgrepRawSearchCountResult extends Message {
      constructor(data) {
        super();
        this.counts = [];
        this.totalFiles = 0;
        this.totalMatches = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchCountResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchCountResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchCountResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchCountResult, a, b2);
      }
    };
    RipgrepRawSearchCountResult.runtime = proto3;
    RipgrepRawSearchCountResult.typeName = "aiserver.v1.RipgrepRawSearchCountResult";
    RipgrepRawSearchCountResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "counts", kind: "message", T: RipgrepRawSearchFileCount, repeated: true },
      {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "total_matches",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "client_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "head_limit_applied", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "offset_applied", kind: "scalar", T: 5, opt: true },
      {
        no: 5,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RipgrepRawSearchFileCount = class _RipgrepRawSearchFileCount extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFileCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFileCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFileCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFileCount, a, b2);
      }
    };
    RipgrepRawSearchFileCount.runtime = proto3;
    RipgrepRawSearchFileCount.typeName = "aiserver.v1.RipgrepRawSearchFileCount";
    RipgrepRawSearchFileCount.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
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
      { no: 3, name: "is_dirty", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_out_of_workspace", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "absolute_path", kind: "scalar", T: 9, opt: true }
    ]);
    RipgrepRawSearchFilesResult = class _RipgrepRawSearchFilesResult extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.totalFiles = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        this.filesWithMeta = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFilesResult, a, b2);
      }
    };
    RipgrepRawSearchFilesResult.runtime = proto3;
    RipgrepRawSearchFilesResult.typeName = "aiserver.v1.RipgrepRawSearchFilesResult";
    RipgrepRawSearchFilesResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "client_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "files_with_meta", kind: "message", T: RipgrepRawSearchFilesResult_FileEntry, repeated: true },
      { no: 6, name: "head_limit_applied", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "offset_applied", kind: "scalar", T: 5, opt: true }
    ]);
    RipgrepRawSearchFilesResult_FileEntry = class _RipgrepRawSearchFilesResult_FileEntry extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.isDirty = false;
        this.isOutOfWorkspace = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFilesResult_FileEntry().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFilesResult_FileEntry().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFilesResult_FileEntry().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFilesResult_FileEntry, a, b2);
      }
    };
    RipgrepRawSearchFilesResult_FileEntry.runtime = proto3;
    RipgrepRawSearchFilesResult_FileEntry.typeName = "aiserver.v1.RipgrepRawSearchFilesResult.FileEntry";
    RipgrepRawSearchFilesResult_FileEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_dirty",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "is_out_of_workspace",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "absolute_path", kind: "scalar", T: 9, opt: true }
    ]);
    RipgrepRawSearchContentResult = class _RipgrepRawSearchContentResult extends Message {
      constructor(data) {
        super();
        this.matches = [];
        this.totalLines = 0;
        this.totalMatchedLines = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchContentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchContentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchContentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchContentResult, a, b2);
      }
    };
    RipgrepRawSearchContentResult.runtime = proto3;
    RipgrepRawSearchContentResult.typeName = "aiserver.v1.RipgrepRawSearchContentResult";
    RipgrepRawSearchContentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "matches", kind: "message", T: RipgrepRawSearchFileMatch, repeated: true },
      {
        no: 2,
        name: "total_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "total_matched_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "client_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "head_limit_applied", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "offset_applied", kind: "scalar", T: 5, opt: true }
    ]);
    RipgrepRawSearchFileMatch = class _RipgrepRawSearchFileMatch extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchFileMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchFileMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchFileMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchFileMatch, a, b2);
      }
    };
    RipgrepRawSearchFileMatch.runtime = proto3;
    RipgrepRawSearchFileMatch.typeName = "aiserver.v1.RipgrepRawSearchFileMatch";
    RipgrepRawSearchFileMatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "matches", kind: "message", T: RipgrepRawSearchContentMatch, repeated: true },
      { no: 3, name: "is_dirty", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_out_of_workspace", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "absolute_path", kind: "scalar", T: 9, opt: true }
    ]);
    RipgrepRawSearchContentMatch = class _RipgrepRawSearchContentMatch extends Message {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.content = "";
        this.contentTruncated = false;
        this.isContextLine = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchContentMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchContentMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchContentMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchContentMatch, a, b2);
      }
    };
    RipgrepRawSearchContentMatch.runtime = proto3;
    RipgrepRawSearchContentMatch.typeName = "aiserver.v1.RipgrepRawSearchContentMatch";
    RipgrepRawSearchContentMatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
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
        name: "content_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "is_context_line",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RipgrepRawSearchStream = class _RipgrepRawSearchStream extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RipgrepRawSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RipgrepRawSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RipgrepRawSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RipgrepRawSearchStream, a, b2);
      }
    };
    RipgrepRawSearchStream.runtime = proto3;
    RipgrepRawSearchStream.typeName = "aiserver.v1.RipgrepRawSearchStream";
    RipgrepRawSearchStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AwaitTaskParams = class _AwaitTaskParams extends Message {
      constructor(data) {
        super();
        this.ids = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskParams, a, b2);
      }
    };
    AwaitTaskParams.runtime = proto3;
    AwaitTaskParams.typeName = "aiserver.v1.AwaitTaskParams";
    AwaitTaskParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "ids", kind: "scalar", T: 9, repeated: true }
    ]);
    AwaitTaskResult = class _AwaitTaskResult extends Message {
      constructor(data) {
        super();
        this.taskResults = [];
        this.missingTaskIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskResult, a, b2);
      }
    };
    AwaitTaskResult.runtime = proto3;
    AwaitTaskResult.typeName = "aiserver.v1.AwaitTaskResult";
    AwaitTaskResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "task_results", kind: "message", T: AwaitTaskResult_TaskResultItem, repeated: true },
      { no: 2, name: "missing_task_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    AwaitTaskResult_TaskResultItem = class _AwaitTaskResult_TaskResultItem extends Message {
      constructor(data) {
        super();
        this.taskId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskResult_TaskResultItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskResult_TaskResultItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskResult_TaskResultItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskResult_TaskResultItem, a, b2);
      }
    };
    AwaitTaskResult_TaskResultItem.runtime = proto3;
    AwaitTaskResult_TaskResultItem.typeName = "aiserver.v1.AwaitTaskResult.TaskResultItem";
    AwaitTaskResult_TaskResultItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "task_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "result", kind: "message", T: TaskResult_CompletedTaskResult }
    ]);
    AwaitTaskStream = class _AwaitTaskStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AwaitTaskStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AwaitTaskStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AwaitTaskStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AwaitTaskStream, a, b2);
      }
    };
    AwaitTaskStream.runtime = proto3;
    AwaitTaskStream.typeName = "aiserver.v1.AwaitTaskStream";
    AwaitTaskStream.fields = proto3.util.newFieldList(() => []);
    TodoReadParams = class _TodoReadParams extends Message {
      constructor(data) {
        super();
        this.read = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoReadParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoReadParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoReadParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoReadParams, a, b2);
      }
    };
    TodoReadParams.runtime = proto3;
    TodoReadParams.typeName = "aiserver.v1.TodoReadParams";
    TodoReadParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "read",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TodoItem2 = class _TodoItem extends Message {
      constructor(data) {
        super();
        this.content = "";
        this.status = "";
        this.id = "";
        this.dependencies = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoItem, a, b2);
      }
    };
    TodoItem2.runtime = proto3;
    TodoItem2.typeName = "aiserver.v1.TodoItem";
    TodoItem2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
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
      {
        no: 3,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "dependencies", kind: "scalar", T: 9, repeated: true }
    ]);
    TodoReadResult = class _TodoReadResult extends Message {
      constructor(data) {
        super();
        this.todos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoReadResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoReadResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoReadResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoReadResult, a, b2);
      }
    };
    TodoReadResult.runtime = proto3;
    TodoReadResult.typeName = "aiserver.v1.TodoReadResult";
    TodoReadResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "todos", kind: "message", T: TodoItem2, repeated: true }
    ]);
    TodoReadStream = class _TodoReadStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoReadStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoReadStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoReadStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoReadStream, a, b2);
      }
    };
    TodoReadStream.runtime = proto3;
    TodoReadStream.typeName = "aiserver.v1.TodoReadStream";
    TodoReadStream.fields = proto3.util.newFieldList(() => []);
    TodoWriteParams = class _TodoWriteParams extends Message {
      constructor(data) {
        super();
        this.todos = [];
        this.merge = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoWriteParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoWriteParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoWriteParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoWriteParams, a, b2);
      }
    };
    TodoWriteParams.runtime = proto3;
    TodoWriteParams.typeName = "aiserver.v1.TodoWriteParams";
    TodoWriteParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "todos", kind: "message", T: TodoItem2, repeated: true },
      {
        no: 2,
        name: "merge",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TodoWriteResult = class _TodoWriteResult extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.readyTaskIds = [];
        this.needsInProgressTodos = false;
        this.finalTodos = [];
        this.initialTodos = [];
        this.wasMerge = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoWriteResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoWriteResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoWriteResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoWriteResult, a, b2);
      }
    };
    TodoWriteResult.runtime = proto3;
    TodoWriteResult.typeName = "aiserver.v1.TodoWriteResult";
    TodoWriteResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "ready_task_ids", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "needs_in_progress_todos",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "final_todos", kind: "message", T: TodoItem2, repeated: true },
      { no: 5, name: "initial_todos", kind: "message", T: TodoItem2, repeated: true },
      {
        no: 6,
        name: "was_merge",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TodoWriteStream = class _TodoWriteStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TodoWriteStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TodoWriteStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TodoWriteStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TodoWriteStream, a, b2);
      }
    };
    TodoWriteStream.runtime = proto3;
    TodoWriteStream.typeName = "aiserver.v1.TodoWriteStream";
    TodoWriteStream.fields = proto3.util.newFieldList(() => []);
    ListDirV2Params = class _ListDirV2Params extends Message {
      constructor(data) {
        super();
        this.targetDirectory = "";
        this.ignoreGlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Params, a, b2);
      }
    };
    ListDirV2Params.runtime = proto3;
    ListDirV2Params.typeName = "aiserver.v1.ListDirV2Params";
    ListDirV2Params.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "target_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "ignore_globs", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "should_enrich_terminal_metadata", kind: "scalar", T: 8, opt: true }
    ]);
    ListDirV2Result = class _ListDirV2Result extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Result, a, b2);
      }
    };
    ListDirV2Result.runtime = proto3;
    ListDirV2Result.typeName = "aiserver.v1.ListDirV2Result";
    ListDirV2Result.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "directory_tree_root", kind: "message", T: ListDirV2Result_DirectoryTreeNode }
    ]);
    ListDirV2Result_DirectoryTreeNode = class _ListDirV2Result_DirectoryTreeNode extends Message {
      constructor(data) {
        super();
        this.absPath = "";
        this.childrenDirs = [];
        this.childrenFiles = [];
        this.childrenWereProcessed = false;
        this.fullSubtreeExtensionCounts = {};
        this.numFiles = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Result_DirectoryTreeNode().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Result_DirectoryTreeNode().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Result_DirectoryTreeNode().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Result_DirectoryTreeNode, a, b2);
      }
    };
    ListDirV2Result_DirectoryTreeNode.runtime = proto3;
    ListDirV2Result_DirectoryTreeNode.typeName = "aiserver.v1.ListDirV2Result.DirectoryTreeNode";
    ListDirV2Result_DirectoryTreeNode.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "children_dirs", kind: "message", T: ListDirV2Result_DirectoryTreeNode, repeated: true },
      { no: 3, name: "children_files", kind: "message", T: ListDirV2Result_DirectoryTreeNode_File, repeated: true },
      {
        no: 4,
        name: "children_were_processed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "full_subtree_extension_counts", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      } },
      {
        no: 6,
        name: "num_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ListDirV2Result_DirectoryTreeNode_File = class _ListDirV2Result_DirectoryTreeNode_File extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Result_DirectoryTreeNode_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Result_DirectoryTreeNode_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Result_DirectoryTreeNode_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Result_DirectoryTreeNode_File, a, b2);
      }
    };
    ListDirV2Result_DirectoryTreeNode_File.runtime = proto3;
    ListDirV2Result_DirectoryTreeNode_File.typeName = "aiserver.v1.ListDirV2Result.DirectoryTreeNode.File";
    ListDirV2Result_DirectoryTreeNode_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "terminal_metadata", kind: "message", T: TerminalMetadata, opt: true }
    ]);
    ListDirV2Stream = class _ListDirV2Stream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListDirV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListDirV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListDirV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirV2Stream, a, b2);
      }
    };
    ListDirV2Stream.runtime = proto3;
    ListDirV2Stream.typeName = "aiserver.v1.ListDirV2Stream";
    ListDirV2Stream.fields = proto3.util.newFieldList(() => []);
    ReadFileV2Params = class _ReadFileV2Params extends Message {
      constructor(data) {
        super();
        this.targetFile = "";
        this.charsLimit = 0;
        this.effectiveUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileV2Params().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileV2Params().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileV2Params().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileV2Params, a, b2);
      }
    };
    ReadFileV2Params.runtime = proto3;
    ReadFileV2Params.typeName = "aiserver.v1.ReadFileV2Params";
    ReadFileV2Params.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "target_file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "offset", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true },
      {
        no: 4,
        name: "chars_limit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "effective_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "enable_line_numbers", kind: "scalar", T: 8, opt: true }
    ]);
    ReadFileV2Result = class _ReadFileV2Result extends Message {
      constructor(data) {
        super();
        this.numCharactersInRequestedRange = 0;
        this.matchingCursorRules = [];
        this.images = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileV2Result().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileV2Result().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileV2Result().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileV2Result, a, b2);
      }
    };
    ReadFileV2Result.runtime = proto3;
    ReadFileV2Result.typeName = "aiserver.v1.ReadFileV2Result";
    ReadFileV2Result.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "contents", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "num_characters_in_requested_range",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "offset_is_bigger_than_number_of_lines_in_file", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "total_lines_in_file", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "matching_cursor_rules", kind: "message", T: CursorRule, repeated: true },
      { no: 6, name: "images", kind: "message", T: ImageProto, repeated: true }
    ]);
    ReadFileV2Stream = class _ReadFileV2Stream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadFileV2Stream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadFileV2Stream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadFileV2Stream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadFileV2Stream, a, b2);
      }
    };
    ReadFileV2Stream.runtime = proto3;
    ReadFileV2Stream.typeName = "aiserver.v1.ReadFileV2Stream";
    ReadFileV2Stream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: ReadFileV2Params, opt: true }
    ]);
    GlobFileSearchParams = class _GlobFileSearchParams extends Message {
      constructor(data) {
        super();
        this.targetDirectory = "";
        this.globPattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchParams, a, b2);
      }
    };
    GlobFileSearchParams.runtime = proto3;
    GlobFileSearchParams.typeName = "aiserver.v1.GlobFileSearchParams";
    GlobFileSearchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "target_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "glob_pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GlobFileSearchResult = class _GlobFileSearchResult extends Message {
      constructor(data) {
        super();
        this.directories = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchResult, a, b2);
      }
    };
    GlobFileSearchResult.runtime = proto3;
    GlobFileSearchResult.typeName = "aiserver.v1.GlobFileSearchResult";
    GlobFileSearchResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "directories", kind: "message", T: GlobFileSearchResult_Directory, repeated: true }
    ]);
    GlobFileSearchResult_File = class _GlobFileSearchResult_File extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchResult_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchResult_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchResult_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchResult_File, a, b2);
      }
    };
    GlobFileSearchResult_File.runtime = proto3;
    GlobFileSearchResult_File.typeName = "aiserver.v1.GlobFileSearchResult.File";
    GlobFileSearchResult_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GlobFileSearchResult_Directory = class _GlobFileSearchResult_Directory extends Message {
      constructor(data) {
        super();
        this.absPath = "";
        this.files = [];
        this.totalFiles = 0;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchResult_Directory().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchResult_Directory().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchResult_Directory().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchResult_Directory, a, b2);
      }
    };
    GlobFileSearchResult_Directory.runtime = proto3;
    GlobFileSearchResult_Directory.typeName = "aiserver.v1.GlobFileSearchResult.Directory";
    GlobFileSearchResult_Directory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "abs_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "files", kind: "message", T: GlobFileSearchResult_File, repeated: true },
      {
        no: 3,
        name: "total_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GlobFileSearchStream = class _GlobFileSearchStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobFileSearchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobFileSearchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobFileSearchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobFileSearchStream, a, b2);
      }
    };
    GlobFileSearchStream.runtime = proto3;
    GlobFileSearchStream.typeName = "aiserver.v1.GlobFileSearchStream";
    GlobFileSearchStream.fields = proto3.util.newFieldList(() => []);
    ListMcpResourcesStream = class _ListMcpResourcesStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ListMcpResourcesStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ListMcpResourcesStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ListMcpResourcesStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListMcpResourcesStream, a, b2);
      }
    };
    ListMcpResourcesStream.runtime = proto3;
    ListMcpResourcesStream.typeName = "aiserver.v1.ListMcpResourcesStream";
    ListMcpResourcesStream.fields = proto3.util.newFieldList(() => []);
    CallMcpToolStream = class _CallMcpToolStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CallMcpToolStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CallMcpToolStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CallMcpToolStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CallMcpToolStream, a, b2);
      }
    };
    CallMcpToolStream.runtime = proto3;
    CallMcpToolStream.typeName = "aiserver.v1.CallMcpToolStream";
    CallMcpToolStream.fields = proto3.util.newFieldList(() => []);
    ReadMcpResourceStream = class _ReadMcpResourceStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadMcpResourceStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadMcpResourceStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadMcpResourceStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadMcpResourceStream, a, b2);
      }
    };
    ReadMcpResourceStream.runtime = proto3;
    ReadMcpResourceStream.typeName = "aiserver.v1.ReadMcpResourceStream";
    ReadMcpResourceStream.fields = proto3.util.newFieldList(() => []);
    Step = class _Step extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.title = "";
        this.description = "";
        this.instructions = "";
        this.prerequisites = [];
        this.subComposerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Step().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Step().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Step().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Step, a, b2);
      }
    };
    Step.runtime = proto3;
    Step.typeName = "aiserver.v1.Step";
    Step.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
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
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "instructions",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "prerequisites", kind: "scalar", T: 9, repeated: true },
      {
        no: 6,
        name: "sub_composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PlanPhase = class _PlanPhase extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.todos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PlanPhase().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PlanPhase().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PlanPhase().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PlanPhase, a, b2);
      }
    };
    PlanPhase.runtime = proto3;
    PlanPhase.typeName = "aiserver.v1.PlanPhase";
    PlanPhase.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "todos", kind: "message", T: TodoItem2, repeated: true }
    ]);
    CreatePlanParams = class _CreatePlanParams extends Message {
      constructor(data) {
        super();
        this.plan = "";
        this.title = "";
        this.summary = "";
        this.steps = [];
        this.oldStr = "";
        this.newStr = "";
        this.name = "";
        this.todos = [];
        this.overview = "";
        this.isSpec = false;
        this.isProject = false;
        this.phases = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanParams, a, b2);
      }
    };
    CreatePlanParams.runtime = proto3;
    CreatePlanParams.typeName = "aiserver.v1.CreatePlanParams";
    CreatePlanParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "plan",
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
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "steps", kind: "message", T: Step, repeated: true },
      {
        no: 5,
        name: "old_str",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "new_str",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "todos", kind: "message", T: TodoItem2, repeated: true },
      {
        no: 9,
        name: "overview",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "is_spec",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 11,
        name: "is_project",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "phases", kind: "message", T: PlanPhase, repeated: true }
    ]);
    CreatePlanResult2 = class _CreatePlanResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        this.planUri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult, a, b2);
      }
    };
    CreatePlanResult2.runtime = proto3;
    CreatePlanResult2.typeName = "aiserver.v1.CreatePlanResult";
    CreatePlanResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "accepted", kind: "message", T: CreatePlanResult_Accepted, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: CreatePlanResult_Rejected, oneof: "result" },
      { no: 3, name: "modified", kind: "message", T: CreatePlanResult_Modified, oneof: "result" },
      {
        no: 4,
        name: "plan_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CreatePlanResult_Accepted = class _CreatePlanResult_Accepted extends Message {
      constructor(data) {
        super();
        this.finalTodos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult_Accepted().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult_Accepted().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult_Accepted().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult_Accepted, a, b2);
      }
    };
    CreatePlanResult_Accepted.runtime = proto3;
    CreatePlanResult_Accepted.typeName = "aiserver.v1.CreatePlanResult.Accepted";
    CreatePlanResult_Accepted.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "final_todos", kind: "message", T: TodoItem2, repeated: true }
    ]);
    CreatePlanResult_Rejected = class _CreatePlanResult_Rejected extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult_Rejected, a, b2);
      }
    };
    CreatePlanResult_Rejected.runtime = proto3;
    CreatePlanResult_Rejected.typeName = "aiserver.v1.CreatePlanResult.Rejected";
    CreatePlanResult_Rejected.fields = proto3.util.newFieldList(() => []);
    CreatePlanResult_Modified = class _CreatePlanResult_Modified extends Message {
      constructor(data) {
        super();
        this.newPlan = "";
        this.finalTodos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanResult_Modified().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanResult_Modified().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanResult_Modified().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanResult_Modified, a, b2);
      }
    };
    CreatePlanResult_Modified.runtime = proto3;
    CreatePlanResult_Modified.typeName = "aiserver.v1.CreatePlanResult.Modified";
    CreatePlanResult_Modified.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "new_plan",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "final_todos", kind: "message", T: TodoItem2, repeated: true }
    ]);
    CreatePlanStream = class _CreatePlanStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePlanStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePlanStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePlanStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePlanStream, a, b2);
      }
    };
    CreatePlanStream.runtime = proto3;
    CreatePlanStream.typeName = "aiserver.v1.CreatePlanStream";
    CreatePlanStream.fields = proto3.util.newFieldList(() => []);
    ReadProjectParams = class _ReadProjectParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadProjectParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadProjectParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadProjectParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadProjectParams, a, b2);
      }
    };
    ReadProjectParams.runtime = proto3;
    ReadProjectParams.typeName = "aiserver.v1.ReadProjectParams";
    ReadProjectParams.fields = proto3.util.newFieldList(() => []);
    ReadProjectResult = class _ReadProjectResult extends Message {
      constructor(data) {
        super();
        this.plan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadProjectResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadProjectResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadProjectResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadProjectResult, a, b2);
      }
    };
    ReadProjectResult.runtime = proto3;
    ReadProjectResult.typeName = "aiserver.v1.ReadProjectResult";
    ReadProjectResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "plan",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadProjectStream = class _ReadProjectStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadProjectStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadProjectStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadProjectStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadProjectStream, a, b2);
      }
    };
    ReadProjectStream.runtime = proto3;
    ReadProjectStream.typeName = "aiserver.v1.ReadProjectStream";
    ReadProjectStream.fields = proto3.util.newFieldList(() => []);
    UpdateProjectStringReplacement = class _UpdateProjectStringReplacement extends Message {
      constructor(data) {
        super();
        this.oldString = "";
        this.newString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectStringReplacement().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectStringReplacement().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectStringReplacement().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectStringReplacement, a, b2);
      }
    };
    UpdateProjectStringReplacement.runtime = proto3;
    UpdateProjectStringReplacement.typeName = "aiserver.v1.UpdateProjectStringReplacement";
    UpdateProjectStringReplacement.fields = proto3.util.newFieldList(() => [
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
    UpdateProjectParams = class _UpdateProjectParams extends Message {
      constructor(data) {
        super();
        this.stringReplacements = [];
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectParams, a, b2);
      }
    };
    UpdateProjectParams.runtime = proto3;
    UpdateProjectParams.typeName = "aiserver.v1.UpdateProjectParams";
    UpdateProjectParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "string_replacements", kind: "message", T: UpdateProjectStringReplacement, repeated: true },
      {
        no: 2,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdateProjectResult = class _UpdateProjectResult extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.updatedPlan = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectResult, a, b2);
      }
    };
    UpdateProjectResult.runtime = proto3;
    UpdateProjectResult.typeName = "aiserver.v1.UpdateProjectResult";
    UpdateProjectResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "updated_plan",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdateProjectStream = class _UpdateProjectStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdateProjectStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdateProjectStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdateProjectStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateProjectStream, a, b2);
      }
    };
    UpdateProjectStream.runtime = proto3;
    UpdateProjectStream.typeName = "aiserver.v1.UpdateProjectStream";
    UpdateProjectStream.fields = proto3.util.newFieldList(() => []);
    AskQuestionParams = class _AskQuestionParams extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.questions = [];
        this.runAsync = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionParams, a, b2);
      }
    };
    AskQuestionParams.runtime = proto3;
    AskQuestionParams.typeName = "aiserver.v1.AskQuestionParams";
    AskQuestionParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "questions", kind: "message", T: AskQuestionParams_Question, repeated: true },
      {
        no: 3,
        name: "run_async",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AskQuestionParams_Question = class _AskQuestionParams_Question extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.prompt = "";
        this.options = [];
        this.allowMultiple = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionParams_Question().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionParams_Question().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionParams_Question().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionParams_Question, a, b2);
      }
    };
    AskQuestionParams_Question.runtime = proto3;
    AskQuestionParams_Question.typeName = "aiserver.v1.AskQuestionParams.Question";
    AskQuestionParams_Question.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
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
      { no: 3, name: "options", kind: "message", T: AskQuestionParams_Option, repeated: true },
      {
        no: 4,
        name: "allow_multiple",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AskQuestionParams_Option = class _AskQuestionParams_Option extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionParams_Option().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionParams_Option().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionParams_Option().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionParams_Option, a, b2);
      }
    };
    AskQuestionParams_Option.runtime = proto3;
    AskQuestionParams_Option.typeName = "aiserver.v1.AskQuestionParams.Option";
    AskQuestionParams_Option.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    AskQuestionResult2 = class _AskQuestionResult extends Message {
      constructor(data) {
        super();
        this.answers = [];
        this.isAsync = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionResult, a, b2);
      }
    };
    AskQuestionResult2.runtime = proto3;
    AskQuestionResult2.typeName = "aiserver.v1.AskQuestionResult";
    AskQuestionResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "answers", kind: "message", T: AskQuestionResult_Answer, repeated: true },
      {
        no: 2,
        name: "is_async",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AskQuestionResult_Answer = class _AskQuestionResult_Answer extends Message {
      constructor(data) {
        super();
        this.questionId = "";
        this.selectedOptionIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionResult_Answer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionResult_Answer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionResult_Answer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionResult_Answer, a, b2);
      }
    };
    AskQuestionResult_Answer.runtime = proto3;
    AskQuestionResult_Answer.typeName = "aiserver.v1.AskQuestionResult.Answer";
    AskQuestionResult_Answer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "question_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "selected_option_ids", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "freeform_text", kind: "scalar", T: 9, opt: true }
    ]);
    AskQuestionStream = class _AskQuestionStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AskQuestionStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AskQuestionStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AskQuestionStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AskQuestionStream, a, b2);
      }
    };
    AskQuestionStream.runtime = proto3;
    AskQuestionStream.typeName = "aiserver.v1.AskQuestionStream";
    AskQuestionStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: AskQuestionParams }
    ]);
    SwitchModeParams = class _SwitchModeParams extends Message {
      constructor(data) {
        super();
        this.fromModeId = "";
        this.toModeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeParams, a, b2);
      }
    };
    SwitchModeParams.runtime = proto3;
    SwitchModeParams.typeName = "aiserver.v1.SwitchModeParams";
    SwitchModeParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "explanation", kind: "scalar", T: 9, opt: true }
    ]);
    SwitchModeResult2 = class _SwitchModeResult extends Message {
      constructor(data) {
        super();
        this.fromModeId = "";
        this.toModeId = "";
        this.autoApproved = false;
        this.userApproved = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeResult, a, b2);
      }
    };
    SwitchModeResult2.runtime = proto3;
    SwitchModeResult2.typeName = "aiserver.v1.SwitchModeResult";
    SwitchModeResult2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "from_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "to_mode_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "auto_approved",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "user_approved",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    SwitchModeStream = class _SwitchModeStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwitchModeStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwitchModeStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwitchModeStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwitchModeStream, a, b2);
      }
    };
    SwitchModeStream.runtime = proto3;
    SwitchModeStream.typeName = "aiserver.v1.SwitchModeStream";
    SwitchModeStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: SwitchModeParams }
    ]);
    ComputerUseParams = class _ComputerUseParams extends Message {
      constructor(data) {
        super();
        this.actions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseParams, a, b2);
      }
    };
    ComputerUseParams.runtime = proto3;
    ComputerUseParams.typeName = "aiserver.v1.ComputerUseParams";
    ComputerUseParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "actions", kind: "message", T: ComputerUseAction, repeated: true }
    ]);
    ComputerUseResult2 = class _ComputerUseResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseResult, a, b2);
      }
    };
    ComputerUseResult2.runtime = proto3;
    ComputerUseResult2.typeName = "aiserver.v1.ComputerUseResult";
    ComputerUseResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ComputerUseSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ComputerUseError, oneof: "result" }
    ]);
    ComputerUseStream = class _ComputerUseStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComputerUseStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComputerUseStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComputerUseStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComputerUseStream, a, b2);
      }
    };
    ComputerUseStream.runtime = proto3;
    ComputerUseStream.typeName = "aiserver.v1.ComputerUseStream";
    ComputerUseStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: ComputerUseParams }
    ]);
    WriteShellStdinStream = class _WriteShellStdinStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinStream, a, b2);
      }
    };
    WriteShellStdinStream.runtime = proto3;
    WriteShellStdinStream.typeName = "aiserver.v1.WriteShellStdinStream";
    WriteShellStdinStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: WriteShellStdinArgs }
    ]);
    WebFetchParams = class _WebFetchParams extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchParams, a, b2);
      }
    };
    WebFetchParams.runtime = proto3;
    WebFetchParams.typeName = "aiserver.v1.WebFetchParams";
    WebFetchParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WebFetchResult2 = class _WebFetchResult extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchResult, a, b2);
      }
    };
    WebFetchResult2.runtime = proto3;
    WebFetchResult2.typeName = "aiserver.v1.WebFetchResult";
    WebFetchResult2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "markdown", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    WebFetchStream = class _WebFetchStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WebFetchStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WebFetchStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WebFetchStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WebFetchStream, a, b2);
      }
    };
    WebFetchStream.runtime = proto3;
    WebFetchStream.typeName = "aiserver.v1.WebFetchStream";
    WebFetchStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: WebFetchParams }
    ]);
    ReportBugfixResultsParams = class _ReportBugfixResultsParams extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsParams, a, b2);
      }
    };
    ReportBugfixResultsParams.runtime = proto3;
    ReportBugfixResultsParams.typeName = "aiserver.v1.ReportBugfixResultsParams";
    ReportBugfixResultsParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "results", kind: "message", T: BugfixResultItem, repeated: true }
    ]);
    ReportBugfixResultsResult2 = class _ReportBugfixResultsResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsResult, a, b2);
      }
    };
    ReportBugfixResultsResult2.runtime = proto3;
    ReportBugfixResultsResult2.typeName = "aiserver.v1.ReportBugfixResultsResult";
    ReportBugfixResultsResult2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReportBugfixResultsSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReportBugfixResultsError, oneof: "result" }
    ]);
    ReportBugfixResultsStream = class _ReportBugfixResultsStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsStream, a, b2);
      }
    };
    ReportBugfixResultsStream.runtime = proto3;
    ReportBugfixResultsStream.typeName = "aiserver.v1.ReportBugfixResultsStream";
    ReportBugfixResultsStream.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "params", kind: "message", T: ReportBugfixResultsParams }
    ]);
    McpAuthParams = class _McpAuthParams extends Message {
      constructor(data) {
        super();
        this.serverIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthParams, a, b2);
      }
    };
    McpAuthParams.runtime = proto3;
    McpAuthParams.typeName = "aiserver.v1.McpAuthParams";
    McpAuthParams.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpAuthResult2 = class _McpAuthResult extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthResult, a, b2);
      }
    };
    McpAuthResult2.runtime = proto3;
    McpAuthResult2.typeName = "aiserver.v1.McpAuthResult";
    McpAuthResult2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpAuthStream = class _McpAuthStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpAuthStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpAuthStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpAuthStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpAuthStream, a, b2);
      }
    };
    McpAuthStream.runtime = proto3;
    McpAuthStream.typeName = "aiserver.v1.McpAuthStream";
    McpAuthStream.fields = proto3.util.newFieldList(() => []);
    ConnectScmParams = class _ConnectScmParams extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmParams().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmParams().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmParams().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmParams, a, b2);
      }
    };
    ConnectScmParams.runtime = proto3;
    ConnectScmParams.typeName = "aiserver.v1.ConnectScmParams";
    ConnectScmParams.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "github", kind: "message", T: ConnectScmGithub2 }
    ]);
    ConnectScmGithub2 = class _ConnectScmGithub extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithub().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithub().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithub().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithub, a, b2);
      }
    };
    ConnectScmGithub2.runtime = proto3;
    ConnectScmGithub2.typeName = "aiserver.v1.ConnectScmGithub";
    ConnectScmGithub2.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository", kind: "message", T: ConnectScmGithubRepository2 },
      { no: 2, name: "ghe_application", kind: "scalar", T: 9, opt: true }
    ]);
    ConnectScmGithubRepository2 = class _ConnectScmGithubRepository extends Message {
      constructor(data) {
        super();
        this.owner = "";
        this.repo = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmGithubRepository().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmGithubRepository().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmGithubRepository().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmGithubRepository, a, b2);
      }
    };
    ConnectScmGithubRepository2.runtime = proto3;
    ConnectScmGithubRepository2.typeName = "aiserver.v1.ConnectScmGithubRepository";
    ConnectScmGithubRepository2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConnectScmResult2 = class _ConnectScmResult extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmResult, a, b2);
      }
    };
    ConnectScmResult2.runtime = proto3;
    ConnectScmResult2.typeName = "aiserver.v1.ConnectScmResult";
    ConnectScmResult2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConnectScmStream = class _ConnectScmStream extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ConnectScmStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ConnectScmStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ConnectScmStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConnectScmStream, a, b2);
      }
    };
    ConnectScmStream.runtime = proto3;
    ConnectScmStream.typeName = "aiserver.v1.ConnectScmStream";
    ConnectScmStream.fields = proto3.util.newFieldList(() => []);
  }
});

