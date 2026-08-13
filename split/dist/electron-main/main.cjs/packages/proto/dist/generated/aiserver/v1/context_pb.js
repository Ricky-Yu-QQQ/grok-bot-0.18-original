// ../packages/proto/dist/generated/aiserver/v1/context_pb.js
var PotentiallyCachedContextItem, ContextStatusUpdate, MissingContextItems, ContextItemStatus, ContextItemStatus_PostGenerationEvaluation, ContextItem, ContextItem_FileChunk, ContextItem_SparseFileChunk, ContextItem_SparseFileChunk_Line, ContextItem_OutlineChunk, ContextItem_CmdKSelection, ContextItem_FileDiffHistory, ContextItem_CmdKImmediateContext, ContextItem_CmdKImmediateContext_Line, ContextItem_CmdKQuery, ContextItem_TerminalCmdKQuery, ContextItem_TerminalCmdKQueryHistory, ContextItem_CmdKQueryHistory, ContextItem_CmdKQueryHistoryInDiffSession, ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession, ContextItem_ChatHistory, ContextItem_TerminalHistory, ContextItem_CustomInstructions, ContextItem_GoToDefinitionResult, ContextItem_DocumentationChunk, ContextItem_Lints, ContextItem_Lints_Line, ContextItem_NotebookCellOutput, ContextItem_LspSubgraphChunk, ContextItem_CommitNoteChunk, ContextIntent, ContextIntent_Type, ContextIntent_Documentation, ContextIntent_File, ContextIntent_File_Mode, ContextIntent_CodeSelection, ContextIntent_Symbol, ContextIntent_CommitNotes, ContextIntent_Lints, ContextIntent_Lints_CmdKScope, ContextIntent_Lints_FileScope, ContextIntent_RecentLocations, ContextIntent_PastCmdkConversationsInDiffSessions, ContextIntent_VisibleTabs, ContextIntent_CodebaseChunks, ContextIntent_CmdKCurrentFile, ContextIntent_CmdKQueryEtc, ContextIntent_CustomInstructions, ContextIntent_CmdKDefinitions, ContextIntent_ChatHistory, ContextIntent_DiffHistory, ContextIntent_TerminalCmdKDefaults, ContextIntent_TerminalHistory, ContextIntent_LspSubgraph;
var init_context_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/context_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    init_cpp_pb();
    init_lsp_subgraph_pb();
    PotentiallyCachedContextItem = class _PotentiallyCachedContextItem extends Message {
      constructor(data) {
        super();
        this.item = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PotentiallyCachedContextItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PotentiallyCachedContextItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PotentiallyCachedContextItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PotentiallyCachedContextItem, a, b2);
      }
    };
    PotentiallyCachedContextItem.runtime = proto3;
    PotentiallyCachedContextItem.typeName = "aiserver.v1.PotentiallyCachedContextItem";
    PotentiallyCachedContextItem.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_item", kind: "message", T: ContextItem, oneof: "item" },
      { no: 2, name: "context_item_hash", kind: "scalar", T: 9, oneof: "item" }
    ]);
    ContextStatusUpdate = class _ContextStatusUpdate extends Message {
      constructor(data) {
        super();
        this.contextItemStatuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextStatusUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextStatusUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextStatusUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextStatusUpdate, a, b2);
      }
    };
    ContextStatusUpdate.runtime = proto3;
    ContextStatusUpdate.typeName = "aiserver.v1.ContextStatusUpdate";
    ContextStatusUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_item_statuses", kind: "message", T: ContextItemStatus, repeated: true }
    ]);
    MissingContextItems = class _MissingContextItems extends Message {
      constructor(data) {
        super();
        this.missingContextItemHashes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MissingContextItems().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MissingContextItems().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MissingContextItems().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MissingContextItems, a, b2);
      }
    };
    MissingContextItems.runtime = proto3;
    MissingContextItems.typeName = "aiserver.v1.MissingContextItems";
    MissingContextItems.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "missing_context_item_hashes", kind: "scalar", T: 9, repeated: true }
    ]);
    ContextItemStatus = class _ContextItemStatus extends Message {
      constructor(data) {
        super();
        this.contextItemHash = "";
        this.shownToTheModel = false;
        this.score = 0;
        this.percentageOfAvailableSpace = 0;
        this.postGenerationEvaluation = ContextItemStatus_PostGenerationEvaluation.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItemStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItemStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItemStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItemStatus, a, b2);
      }
    };
    ContextItemStatus.runtime = proto3;
    ContextItemStatus.typeName = "aiserver.v1.ContextItemStatus";
    ContextItemStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "context_item_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "shown_to_the_model",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 4,
        name: "percentage_of_available_space",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 5, name: "post_generation_evaluation", kind: "enum", T: proto3.getEnumType(ContextItemStatus_PostGenerationEvaluation) }
    ]);
    (function(ContextItemStatus_PostGenerationEvaluation2) {
      ContextItemStatus_PostGenerationEvaluation2[ContextItemStatus_PostGenerationEvaluation2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ContextItemStatus_PostGenerationEvaluation2[ContextItemStatus_PostGenerationEvaluation2["USEFUL"] = 1] = "USEFUL";
      ContextItemStatus_PostGenerationEvaluation2[ContextItemStatus_PostGenerationEvaluation2["USELESS"] = 2] = "USELESS";
    })(ContextItemStatus_PostGenerationEvaluation || (ContextItemStatus_PostGenerationEvaluation = {}));
    proto3.util.setEnumType(ContextItemStatus_PostGenerationEvaluation, "aiserver.v1.ContextItemStatus.PostGenerationEvaluation", [
      { no: 0, name: "POST_GENERATION_EVALUATION_UNSPECIFIED" },
      { no: 1, name: "POST_GENERATION_EVALUATION_USEFUL" },
      { no: 2, name: "POST_GENERATION_EVALUATION_USELESS" }
    ]);
    ContextItem = class _ContextItem extends Message {
      constructor(data) {
        super();
        this.item = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem, a, b2);
      }
    };
    ContextItem.runtime = proto3;
    ContextItem.typeName = "aiserver.v1.ContextItem";
    ContextItem.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "intent", kind: "message", T: ContextIntent },
      { no: 2, name: "file_chunk", kind: "message", T: ContextItem_FileChunk, oneof: "item" },
      { no: 3, name: "outline_chunk", kind: "message", T: ContextItem_OutlineChunk, oneof: "item" },
      { no: 4, name: "cmd_k_selection", kind: "message", T: ContextItem_CmdKSelection, oneof: "item" },
      { no: 5, name: "cmd_k_immediate_context", kind: "message", T: ContextItem_CmdKImmediateContext, oneof: "item" },
      { no: 6, name: "cmd_k_query", kind: "message", T: ContextItem_CmdKQuery, oneof: "item" },
      { no: 7, name: "cmd_k_query_history", kind: "message", T: ContextItem_CmdKQueryHistory, oneof: "item" },
      { no: 8, name: "custom_instructions", kind: "message", T: ContextItem_CustomInstructions, oneof: "item" },
      { no: 9, name: "go_to_definition_result", kind: "message", T: ContextItem_GoToDefinitionResult, oneof: "item" },
      { no: 10, name: "documentation_chunk", kind: "message", T: ContextItem_DocumentationChunk, oneof: "item" },
      { no: 11, name: "lints", kind: "message", T: ContextItem_Lints, oneof: "item" },
      { no: 12, name: "chat_history", kind: "message", T: ContextItem_ChatHistory, oneof: "item" },
      { no: 13, name: "notebook_cell_output", kind: "message", T: ContextItem_NotebookCellOutput, oneof: "item" },
      { no: 14, name: "terminal_history", kind: "message", T: ContextItem_TerminalHistory, oneof: "item" },
      { no: 15, name: "terminal_cmd_k_query", kind: "message", T: ContextItem_TerminalCmdKQuery, oneof: "item" },
      { no: 16, name: "terminal_cmd_k_query_history", kind: "message", T: ContextItem_TerminalCmdKQueryHistory, oneof: "item" },
      { no: 17, name: "sparse_file_chunk", kind: "message", T: ContextItem_SparseFileChunk, oneof: "item" },
      { no: 18, name: "lsp_subgraph_chunk", kind: "message", T: ContextItem_LspSubgraphChunk, oneof: "item" },
      { no: 19, name: "commit_note_chunk", kind: "message", T: ContextItem_CommitNoteChunk, oneof: "item" },
      { no: 20, name: "file_diff_history", kind: "message", T: ContextItem_FileDiffHistory, oneof: "item" },
      { no: 21, name: "cmd_k_query_history_in_diff_session", kind: "message", T: ContextItem_CmdKQueryHistoryInDiffSession, oneof: "item" },
      { no: 22, name: "project_rule", kind: "message", T: CursorRule2, oneof: "item" }
    ]);
    ContextItem_FileChunk = class _ContextItem_FileChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunkContents = "";
        this.startLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_FileChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_FileChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_FileChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_FileChunk, a, b2);
      }
    };
    ContextItem_FileChunk.runtime = proto3;
    ContextItem_FileChunk.typeName = "aiserver.v1.ContextItem.FileChunk";
    ContextItem_FileChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "chunk_contents",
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
      }
    ]);
    ContextItem_SparseFileChunk = class _ContextItem_SparseFileChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lines = [];
        this.totalNumberOfLinesInFile = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_SparseFileChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_SparseFileChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_SparseFileChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_SparseFileChunk, a, b2);
      }
    };
    ContextItem_SparseFileChunk.runtime = proto3;
    ContextItem_SparseFileChunk.typeName = "aiserver.v1.ContextItem.SparseFileChunk";
    ContextItem_SparseFileChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "lines", kind: "message", T: ContextItem_SparseFileChunk_Line, repeated: true },
      {
        no: 3,
        name: "total_number_of_lines_in_file",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "cell_number", kind: "scalar", T: 5, opt: true }
    ]);
    ContextItem_SparseFileChunk_Line = class _ContextItem_SparseFileChunk_Line extends Message {
      constructor(data) {
        super();
        this.line = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_SparseFileChunk_Line().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_SparseFileChunk_Line().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_SparseFileChunk_Line().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_SparseFileChunk_Line, a, b2);
      }
    };
    ContextItem_SparseFileChunk_Line.runtime = proto3;
    ContextItem_SparseFileChunk_Line.typeName = "aiserver.v1.ContextItem.SparseFileChunk.Line";
    ContextItem_SparseFileChunk_Line.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line",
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
    ContextItem_OutlineChunk = class _ContextItem_OutlineChunk extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_OutlineChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_OutlineChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_OutlineChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_OutlineChunk, a, b2);
      }
    };
    ContextItem_OutlineChunk.runtime = proto3;
    ContextItem_OutlineChunk.typeName = "aiserver.v1.ContextItem.OutlineChunk";
    ContextItem_OutlineChunk.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "full_range", kind: "message", T: LineRange }
    ]);
    ContextItem_CmdKSelection = class _ContextItem_CmdKSelection extends Message {
      constructor(data) {
        super();
        this.lines = [];
        this.startLineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKSelection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKSelection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKSelection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKSelection, a, b2);
      }
    };
    ContextItem_CmdKSelection.runtime = proto3;
    ContextItem_CmdKSelection.typeName = "aiserver.v1.ContextItem.CmdKSelection";
    ContextItem_CmdKSelection.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ContextItem_FileDiffHistory = class _ContextItem_FileDiffHistory extends Message {
      constructor(data) {
        super();
        this.howManyDiffsAgo = 0;
        this.isVeryRecent = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_FileDiffHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_FileDiffHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_FileDiffHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_FileDiffHistory, a, b2);
      }
    };
    ContextItem_FileDiffHistory.runtime = proto3;
    ContextItem_FileDiffHistory.typeName = "aiserver.v1.ContextItem.FileDiffHistory";
    ContextItem_FileDiffHistory.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpp_file_diff_history", kind: "message", T: CppFileDiffHistory },
      {
        no: 2,
        name: "how_many_diffs_ago",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "is_very_recent",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ContextItem_CmdKImmediateContext = class _ContextItem_CmdKImmediateContext extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lines = [];
        this.totalNumberOfLinesInFile = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKImmediateContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKImmediateContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKImmediateContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKImmediateContext, a, b2);
      }
    };
    ContextItem_CmdKImmediateContext.runtime = proto3;
    ContextItem_CmdKImmediateContext.typeName = "aiserver.v1.ContextItem.CmdKImmediateContext";
    ContextItem_CmdKImmediateContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "lines", kind: "message", T: ContextItem_CmdKImmediateContext_Line, repeated: true },
      {
        no: 3,
        name: "total_number_of_lines_in_file",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "cell_number", kind: "scalar", T: 5, opt: true }
    ]);
    ContextItem_CmdKImmediateContext_Line = class _ContextItem_CmdKImmediateContext_Line extends Message {
      constructor(data) {
        super();
        this.line = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKImmediateContext_Line().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKImmediateContext_Line().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKImmediateContext_Line().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKImmediateContext_Line, a, b2);
      }
    };
    ContextItem_CmdKImmediateContext_Line.runtime = proto3;
    ContextItem_CmdKImmediateContext_Line.typeName = "aiserver.v1.ContextItem.CmdKImmediateContext.Line";
    ContextItem_CmdKImmediateContext_Line.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line",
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
    ContextItem_CmdKQuery = class _ContextItem_CmdKQuery extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKQuery().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKQuery().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKQuery().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKQuery, a, b2);
      }
    };
    ContextItem_CmdKQuery.runtime = proto3;
    ContextItem_CmdKQuery.typeName = "aiserver.v1.ContextItem.CmdKQuery";
    ContextItem_CmdKQuery.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextItem_TerminalCmdKQuery = class _ContextItem_TerminalCmdKQuery extends Message {
      constructor(data) {
        super();
        this.query = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_TerminalCmdKQuery().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_TerminalCmdKQuery().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_TerminalCmdKQuery().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_TerminalCmdKQuery, a, b2);
      }
    };
    ContextItem_TerminalCmdKQuery.runtime = proto3;
    ContextItem_TerminalCmdKQuery.typeName = "aiserver.v1.ContextItem.TerminalCmdKQuery";
    ContextItem_TerminalCmdKQuery.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextItem_TerminalCmdKQueryHistory = class _ContextItem_TerminalCmdKQueryHistory extends Message {
      constructor(data) {
        super();
        this.contextItemHashes = [];
        this.suggestedCommand = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_TerminalCmdKQueryHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_TerminalCmdKQueryHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_TerminalCmdKQueryHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_TerminalCmdKQueryHistory, a, b2);
      }
    };
    ContextItem_TerminalCmdKQueryHistory.runtime = proto3;
    ContextItem_TerminalCmdKQueryHistory.typeName = "aiserver.v1.ContextItem.TerminalCmdKQueryHistory";
    ContextItem_TerminalCmdKQueryHistory.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "query", kind: "message", T: ContextItem_TerminalCmdKQuery },
      { no: 2, name: "query_history", kind: "message", T: ContextItem_TerminalCmdKQueryHistory },
      { no: 5, name: "context_item_hashes", kind: "scalar", T: 9, repeated: true },
      {
        no: 6,
        name: "suggested_command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextItem_CmdKQueryHistory = class _ContextItem_CmdKQueryHistory extends Message {
      constructor(data) {
        super();
        this.contextItemHashes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKQueryHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKQueryHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKQueryHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKQueryHistory, a, b2);
      }
    };
    ContextItem_CmdKQueryHistory.runtime = proto3;
    ContextItem_CmdKQueryHistory.typeName = "aiserver.v1.ContextItem.CmdKQueryHistory";
    ContextItem_CmdKQueryHistory.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "query", kind: "message", T: ContextItem_CmdKQuery },
      { no: 2, name: "immediate_context", kind: "message", T: ContextItem_CmdKImmediateContext },
      { no: 3, name: "selection", kind: "message", T: ContextItem_CmdKSelection },
      { no: 4, name: "query_history", kind: "message", T: ContextItem_CmdKQueryHistory },
      { no: 5, name: "context_item_hashes", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "timestamp", kind: "scalar", T: 3, opt: true },
      { no: 7, name: "timestamp_double", kind: "scalar", T: 1, opt: true }
    ]);
    ContextItem_CmdKQueryHistoryInDiffSession = class _ContextItem_CmdKQueryHistoryInDiffSession extends Message {
      constructor(data) {
        super();
        this.pastCmdkQueries = [];
        this.currTimestampDouble = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKQueryHistoryInDiffSession().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKQueryHistoryInDiffSession().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKQueryHistoryInDiffSession().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKQueryHistoryInDiffSession, a, b2);
      }
    };
    ContextItem_CmdKQueryHistoryInDiffSession.runtime = proto3;
    ContextItem_CmdKQueryHistoryInDiffSession.typeName = "aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession";
    ContextItem_CmdKQueryHistoryInDiffSession.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "past_cmdk_queries", kind: "message", T: ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession, repeated: true },
      {
        no: 3,
        name: "curr_timestamp_double",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession = class _ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.timestampDouble = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession, a, b2);
      }
    };
    ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession.runtime = proto3;
    ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession.typeName = "aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession";
    ContextItem_CmdKQueryHistoryInDiffSession_PastCmdKQueryInDiffSession.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "query", kind: "message", T: ContextItem_CmdKQuery },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "cmdk_was_accepted", kind: "scalar", T: 8, opt: true },
      {
        no: 6,
        name: "timestamp_double",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 7, name: "timestamp_for_diff_interleaving", kind: "scalar", T: 1, opt: true },
      { no: 8, name: "request_id", kind: "scalar", T: 9, opt: true }
    ]);
    ContextItem_ChatHistory = class _ContextItem_ChatHistory extends Message {
      constructor(data) {
        super();
        this.userMessage = "";
        this.assistantResponse = "";
        this.activeForCmdK = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_ChatHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_ChatHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_ChatHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_ChatHistory, a, b2);
      }
    };
    ContextItem_ChatHistory.runtime = proto3;
    ContextItem_ChatHistory.typeName = "aiserver.v1.ContextItem.ChatHistory";
    ContextItem_ChatHistory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "assistant_response",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "chat_history", kind: "message", T: ContextItem_ChatHistory },
      {
        no: 4,
        name: "active_for_cmd_k",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "timestamp", kind: "scalar", T: 3, opt: true },
      { no: 6, name: "timestamp_double", kind: "scalar", T: 1, opt: true }
    ]);
    ContextItem_TerminalHistory = class _ContextItem_TerminalHistory extends Message {
      constructor(data) {
        super();
        this.history = "";
        this.cwdFull = "";
        this.cwdRelativeWorkspacePath = "";
        this.activeForCmdK = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_TerminalHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_TerminalHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_TerminalHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_TerminalHistory, a, b2);
      }
    };
    ContextItem_TerminalHistory.runtime = proto3;
    ContextItem_TerminalHistory.typeName = "aiserver.v1.ContextItem.TerminalHistory";
    ContextItem_TerminalHistory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "history",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "cwd_full",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "cwd_relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "active_for_cmd_k",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "timestamp", kind: "scalar", T: 3, opt: true },
      { no: 8, name: "timestamp_double", kind: "scalar", T: 1, opt: true }
    ]);
    ContextItem_CustomInstructions = class _ContextItem_CustomInstructions extends Message {
      constructor(data) {
        super();
        this.instructions = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CustomInstructions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CustomInstructions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CustomInstructions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CustomInstructions, a, b2);
      }
    };
    ContextItem_CustomInstructions.runtime = proto3;
    ContextItem_CustomInstructions.typeName = "aiserver.v1.ContextItem.CustomInstructions";
    ContextItem_CustomInstructions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "instructions",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextItem_GoToDefinitionResult = class _ContextItem_GoToDefinitionResult extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.line = "";
        this.lineNumber = 0;
        this.columnNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_GoToDefinitionResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_GoToDefinitionResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_GoToDefinitionResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_GoToDefinitionResult, a, b2);
      }
    };
    ContextItem_GoToDefinitionResult.runtime = proto3;
    ContextItem_GoToDefinitionResult.typeName = "aiserver.v1.ContextItem.GoToDefinitionResult";
    ContextItem_GoToDefinitionResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "line",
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
      },
      {
        no: 4,
        name: "column_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "definition_chunk", kind: "message", T: ContextItem_FileChunk }
    ]);
    ContextItem_DocumentationChunk = class _ContextItem_DocumentationChunk extends Message {
      constructor(data) {
        super();
        this.docName = "";
        this.pageUrl = "";
        this.documentationChunk = "";
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_DocumentationChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_DocumentationChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_DocumentationChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_DocumentationChunk, a, b2);
      }
    };
    ContextItem_DocumentationChunk.runtime = proto3;
    ContextItem_DocumentationChunk.typeName = "aiserver.v1.ContextItem.DocumentationChunk";
    ContextItem_DocumentationChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "page_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "documentation_chunk",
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
    ContextItem_Lints = class _ContextItem_Lints extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.lints = [];
        this.contextLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_Lints().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_Lints().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_Lints().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_Lints, a, b2);
      }
    };
    ContextItem_Lints.runtime = proto3;
    ContextItem_Lints.typeName = "aiserver.v1.ContextItem.Lints";
    ContextItem_Lints.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "lints", kind: "message", T: Lint, repeated: true },
      { no: 3, name: "context_lines", kind: "message", T: ContextItem_Lints_Line, repeated: true }
    ]);
    ContextItem_Lints_Line = class _ContextItem_Lints_Line extends Message {
      constructor(data) {
        super();
        this.line = "";
        this.lineNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_Lints_Line().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_Lints_Line().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_Lints_Line().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_Lints_Line, a, b2);
      }
    };
    ContextItem_Lints_Line.runtime = proto3;
    ContextItem_Lints_Line.typeName = "aiserver.v1.ContextItem.Lints.Line";
    ContextItem_Lints_Line.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line",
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
    ContextItem_NotebookCellOutput = class _ContextItem_NotebookCellOutput extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.cellOutput = "";
        this.cellNumber = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_NotebookCellOutput().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_NotebookCellOutput().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_NotebookCellOutput().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_NotebookCellOutput, a, b2);
      }
    };
    ContextItem_NotebookCellOutput.runtime = proto3;
    ContextItem_NotebookCellOutput.typeName = "aiserver.v1.ContextItem.NotebookCellOutput";
    ContextItem_NotebookCellOutput.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "cell_output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "cell_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ContextItem_LspSubgraphChunk = class _ContextItem_LspSubgraphChunk extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_LspSubgraphChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_LspSubgraphChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_LspSubgraphChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_LspSubgraphChunk, a, b2);
      }
    };
    ContextItem_LspSubgraphChunk.runtime = proto3;
    ContextItem_LspSubgraphChunk.typeName = "aiserver.v1.ContextItem.LspSubgraphChunk";
    ContextItem_LspSubgraphChunk.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "lsp_subgraph_full_context", kind: "message", T: LspSubgraphFullContext }
    ]);
    ContextItem_CommitNoteChunk = class _ContextItem_CommitNoteChunk extends Message {
      constructor(data) {
        super();
        this.note = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextItem_CommitNoteChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextItem_CommitNoteChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextItem_CommitNoteChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextItem_CommitNoteChunk, a, b2);
      }
    };
    ContextItem_CommitNoteChunk.runtime = proto3;
    ContextItem_CommitNoteChunk.typeName = "aiserver.v1.ContextItem.CommitNoteChunk";
    ContextItem_CommitNoteChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "note",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextIntent = class _ContextIntent extends Message {
      constructor(data) {
        super();
        this.type = ContextIntent_Type.UNSPECIFIED;
        this.uuid = "";
        this.intent = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent, a, b2);
      }
    };
    ContextIntent.runtime = proto3;
    ContextIntent.typeName = "aiserver.v1.ContextIntent";
    ContextIntent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(ContextIntent_Type) },
      {
        no: 15,
        name: "uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "file", kind: "message", T: ContextIntent_File, oneof: "intent" },
      { no: 3, name: "code_selection", kind: "message", T: ContextIntent_CodeSelection, oneof: "intent" },
      { no: 5, name: "lints", kind: "message", T: ContextIntent_Lints, oneof: "intent" },
      { no: 6, name: "recent_locations", kind: "message", T: ContextIntent_RecentLocations, oneof: "intent" },
      { no: 8, name: "cmd_k_current_file", kind: "message", T: ContextIntent_CmdKCurrentFile, oneof: "intent" },
      { no: 9, name: "cmd_k_query_etc", kind: "message", T: ContextIntent_CmdKQueryEtc, oneof: "intent" },
      { no: 14, name: "terminal_cmd_k_defaults", kind: "message", T: ContextIntent_TerminalCmdKDefaults, oneof: "intent" },
      { no: 10, name: "cmd_k_definitions", kind: "message", T: ContextIntent_CmdKDefinitions, oneof: "intent" },
      { no: 11, name: "documentation", kind: "message", T: ContextIntent_Documentation, oneof: "intent" },
      { no: 12, name: "custom_instructions", kind: "message", T: ContextIntent_CustomInstructions, oneof: "intent" },
      { no: 13, name: "chat_history", kind: "message", T: ContextIntent_ChatHistory, oneof: "intent" },
      { no: 16, name: "terminal_history", kind: "message", T: ContextIntent_TerminalHistory, oneof: "intent" },
      { no: 17, name: "visible_tabs", kind: "message", T: ContextIntent_VisibleTabs, oneof: "intent" },
      { no: 18, name: "lsp_subgraph", kind: "message", T: ContextIntent_LspSubgraph, oneof: "intent" },
      { no: 19, name: "commit_notes", kind: "message", T: ContextIntent_CommitNotes, oneof: "intent" },
      { no: 20, name: "diff_history", kind: "message", T: ContextIntent_DiffHistory, oneof: "intent" },
      { no: 21, name: "past_cmdk_messages_in_diff_sessions", kind: "message", T: ContextIntent_PastCmdkConversationsInDiffSessions, oneof: "intent" }
    ]);
    (function(ContextIntent_Type2) {
      ContextIntent_Type2[ContextIntent_Type2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ContextIntent_Type2[ContextIntent_Type2["USER_ADDED"] = 1] = "USER_ADDED";
      ContextIntent_Type2[ContextIntent_Type2["AUTOMATIC"] = 2] = "AUTOMATIC";
    })(ContextIntent_Type || (ContextIntent_Type = {}));
    proto3.util.setEnumType(ContextIntent_Type, "aiserver.v1.ContextIntent.Type", [
      { no: 0, name: "TYPE_UNSPECIFIED" },
      { no: 1, name: "TYPE_USER_ADDED" },
      { no: 2, name: "TYPE_AUTOMATIC" }
    ]);
    ContextIntent_Documentation = class _ContextIntent_Documentation extends Message {
      constructor(data) {
        super();
        this.documentationIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_Documentation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_Documentation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_Documentation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_Documentation, a, b2);
      }
    };
    ContextIntent_Documentation.runtime = proto3;
    ContextIntent_Documentation.typeName = "aiserver.v1.ContextIntent.Documentation";
    ContextIntent_Documentation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "documentation_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextIntent_File = class _ContextIntent_File extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.mode = ContextIntent_File_Mode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_File().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_File().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_File().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_File, a, b2);
      }
    };
    ContextIntent_File.runtime = proto3;
    ContextIntent_File.typeName = "aiserver.v1.ContextIntent.File";
    ContextIntent_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "mode", kind: "enum", T: proto3.getEnumType(ContextIntent_File_Mode) }
    ]);
    (function(ContextIntent_File_Mode2) {
      ContextIntent_File_Mode2[ContextIntent_File_Mode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ContextIntent_File_Mode2[ContextIntent_File_Mode2["FULL"] = 1] = "FULL";
      ContextIntent_File_Mode2[ContextIntent_File_Mode2["OUTLINE"] = 2] = "OUTLINE";
      ContextIntent_File_Mode2[ContextIntent_File_Mode2["CHUNKS"] = 3] = "CHUNKS";
    })(ContextIntent_File_Mode || (ContextIntent_File_Mode = {}));
    proto3.util.setEnumType(ContextIntent_File_Mode, "aiserver.v1.ContextIntent.File.Mode", [
      { no: 0, name: "MODE_UNSPECIFIED" },
      { no: 1, name: "MODE_FULL" },
      { no: 2, name: "MODE_OUTLINE" },
      { no: 3, name: "MODE_CHUNKS" }
    ]);
    ContextIntent_CodeSelection = class _ContextIntent_CodeSelection extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CodeSelection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CodeSelection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CodeSelection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CodeSelection, a, b2);
      }
    };
    ContextIntent_CodeSelection.runtime = proto3;
    ContextIntent_CodeSelection.typeName = "aiserver.v1.ContextIntent.CodeSelection";
    ContextIntent_CodeSelection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "potentially_out_of_date_range", kind: "message", T: SimpleRange },
      {
        no: 3,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextIntent_Symbol = class _ContextIntent_Symbol extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_Symbol().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_Symbol().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_Symbol().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_Symbol, a, b2);
      }
    };
    ContextIntent_Symbol.runtime = proto3;
    ContextIntent_Symbol.typeName = "aiserver.v1.ContextIntent.Symbol";
    ContextIntent_Symbol.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "symbol", kind: "message", T: DocumentSymbol },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ContextIntent_CommitNotes = class _ContextIntent_CommitNotes extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CommitNotes().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CommitNotes().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CommitNotes().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CommitNotes, a, b2);
      }
    };
    ContextIntent_CommitNotes.runtime = proto3;
    ContextIntent_CommitNotes.typeName = "aiserver.v1.ContextIntent.CommitNotes";
    ContextIntent_CommitNotes.fields = proto3.util.newFieldList(() => []);
    ContextIntent_Lints = class _ContextIntent_Lints extends Message {
      constructor(data) {
        super();
        this.scope = { case: void 0 };
        this.filterToSeverities = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_Lints().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_Lints().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_Lints().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_Lints, a, b2);
      }
    };
    ContextIntent_Lints.runtime = proto3;
    ContextIntent_Lints.typeName = "aiserver.v1.ContextIntent.Lints";
    ContextIntent_Lints.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cmdk_scope", kind: "message", T: ContextIntent_Lints_CmdKScope, oneof: "scope" },
      { no: 2, name: "file_scope", kind: "message", T: ContextIntent_Lints_FileScope, oneof: "scope" },
      { no: 3, name: "filter_to_severities", kind: "enum", T: proto3.getEnumType(LintSeverity), repeated: true }
    ]);
    ContextIntent_Lints_CmdKScope = class _ContextIntent_Lints_CmdKScope extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_Lints_CmdKScope().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_Lints_CmdKScope().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_Lints_CmdKScope().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_Lints_CmdKScope, a, b2);
      }
    };
    ContextIntent_Lints_CmdKScope.runtime = proto3;
    ContextIntent_Lints_CmdKScope.typeName = "aiserver.v1.ContextIntent.Lints.CmdKScope";
    ContextIntent_Lints_CmdKScope.fields = proto3.util.newFieldList(() => []);
    ContextIntent_Lints_FileScope = class _ContextIntent_Lints_FileScope extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_Lints_FileScope().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_Lints_FileScope().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_Lints_FileScope().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_Lints_FileScope, a, b2);
      }
    };
    ContextIntent_Lints_FileScope.runtime = proto3;
    ContextIntent_Lints_FileScope.typeName = "aiserver.v1.ContextIntent.Lints.FileScope";
    ContextIntent_Lints_FileScope.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "filter_range", kind: "message", T: LineRange, opt: true }
    ]);
    ContextIntent_RecentLocations = class _ContextIntent_RecentLocations extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_RecentLocations().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_RecentLocations().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_RecentLocations().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_RecentLocations, a, b2);
      }
    };
    ContextIntent_RecentLocations.runtime = proto3;
    ContextIntent_RecentLocations.typeName = "aiserver.v1.ContextIntent.RecentLocations";
    ContextIntent_RecentLocations.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "timestamp", kind: "scalar", T: 1, opt: true }
    ]);
    ContextIntent_PastCmdkConversationsInDiffSessions = class _ContextIntent_PastCmdkConversationsInDiffSessions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_PastCmdkConversationsInDiffSessions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_PastCmdkConversationsInDiffSessions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_PastCmdkConversationsInDiffSessions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_PastCmdkConversationsInDiffSessions, a, b2);
      }
    };
    ContextIntent_PastCmdkConversationsInDiffSessions.runtime = proto3;
    ContextIntent_PastCmdkConversationsInDiffSessions.typeName = "aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions";
    ContextIntent_PastCmdkConversationsInDiffSessions.fields = proto3.util.newFieldList(() => []);
    ContextIntent_VisibleTabs = class _ContextIntent_VisibleTabs extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_VisibleTabs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_VisibleTabs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_VisibleTabs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_VisibleTabs, a, b2);
      }
    };
    ContextIntent_VisibleTabs.runtime = proto3;
    ContextIntent_VisibleTabs.typeName = "aiserver.v1.ContextIntent.VisibleTabs";
    ContextIntent_VisibleTabs.fields = proto3.util.newFieldList(() => []);
    ContextIntent_CodebaseChunks = class _ContextIntent_CodebaseChunks extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CodebaseChunks().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CodebaseChunks().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CodebaseChunks().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CodebaseChunks, a, b2);
      }
    };
    ContextIntent_CodebaseChunks.runtime = proto3;
    ContextIntent_CodebaseChunks.typeName = "aiserver.v1.ContextIntent.CodebaseChunks";
    ContextIntent_CodebaseChunks.fields = proto3.util.newFieldList(() => []);
    ContextIntent_CmdKCurrentFile = class _ContextIntent_CmdKCurrentFile extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CmdKCurrentFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CmdKCurrentFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CmdKCurrentFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CmdKCurrentFile, a, b2);
      }
    };
    ContextIntent_CmdKCurrentFile.runtime = proto3;
    ContextIntent_CmdKCurrentFile.typeName = "aiserver.v1.ContextIntent.CmdKCurrentFile";
    ContextIntent_CmdKCurrentFile.fields = proto3.util.newFieldList(() => []);
    ContextIntent_CmdKQueryEtc = class _ContextIntent_CmdKQueryEtc extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CmdKQueryEtc().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CmdKQueryEtc().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CmdKQueryEtc().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CmdKQueryEtc, a, b2);
      }
    };
    ContextIntent_CmdKQueryEtc.runtime = proto3;
    ContextIntent_CmdKQueryEtc.typeName = "aiserver.v1.ContextIntent.CmdKQueryEtc";
    ContextIntent_CmdKQueryEtc.fields = proto3.util.newFieldList(() => []);
    ContextIntent_CustomInstructions = class _ContextIntent_CustomInstructions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CustomInstructions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CustomInstructions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CustomInstructions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CustomInstructions, a, b2);
      }
    };
    ContextIntent_CustomInstructions.runtime = proto3;
    ContextIntent_CustomInstructions.typeName = "aiserver.v1.ContextIntent.CustomInstructions";
    ContextIntent_CustomInstructions.fields = proto3.util.newFieldList(() => []);
    ContextIntent_CmdKDefinitions = class _ContextIntent_CmdKDefinitions extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_CmdKDefinitions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_CmdKDefinitions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_CmdKDefinitions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_CmdKDefinitions, a, b2);
      }
    };
    ContextIntent_CmdKDefinitions.runtime = proto3;
    ContextIntent_CmdKDefinitions.typeName = "aiserver.v1.ContextIntent.CmdKDefinitions";
    ContextIntent_CmdKDefinitions.fields = proto3.util.newFieldList(() => []);
    ContextIntent_ChatHistory = class _ContextIntent_ChatHistory extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_ChatHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_ChatHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_ChatHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_ChatHistory, a, b2);
      }
    };
    ContextIntent_ChatHistory.runtime = proto3;
    ContextIntent_ChatHistory.typeName = "aiserver.v1.ContextIntent.ChatHistory";
    ContextIntent_ChatHistory.fields = proto3.util.newFieldList(() => []);
    ContextIntent_DiffHistory = class _ContextIntent_DiffHistory extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_DiffHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_DiffHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_DiffHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_DiffHistory, a, b2);
      }
    };
    ContextIntent_DiffHistory.runtime = proto3;
    ContextIntent_DiffHistory.typeName = "aiserver.v1.ContextIntent.DiffHistory";
    ContextIntent_DiffHistory.fields = proto3.util.newFieldList(() => []);
    ContextIntent_TerminalCmdKDefaults = class _ContextIntent_TerminalCmdKDefaults extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_TerminalCmdKDefaults().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_TerminalCmdKDefaults().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_TerminalCmdKDefaults().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_TerminalCmdKDefaults, a, b2);
      }
    };
    ContextIntent_TerminalCmdKDefaults.runtime = proto3;
    ContextIntent_TerminalCmdKDefaults.typeName = "aiserver.v1.ContextIntent.TerminalCmdKDefaults";
    ContextIntent_TerminalCmdKDefaults.fields = proto3.util.newFieldList(() => []);
    ContextIntent_TerminalHistory = class _ContextIntent_TerminalHistory extends Message {
      constructor(data) {
        super();
        this.instanceId = 0;
        this.activeForCmdK = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_TerminalHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_TerminalHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_TerminalHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_TerminalHistory, a, b2);
      }
    };
    ContextIntent_TerminalHistory.runtime = proto3;
    ContextIntent_TerminalHistory.typeName = "aiserver.v1.ContextIntent.TerminalHistory";
    ContextIntent_TerminalHistory.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "instance_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "active_for_cmd_k",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "use_active_instance_as_fallback", kind: "scalar", T: 8, opt: true }
    ]);
    ContextIntent_LspSubgraph = class _ContextIntent_LspSubgraph extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextIntent_LspSubgraph().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextIntent_LspSubgraph().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextIntent_LspSubgraph().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextIntent_LspSubgraph, a, b2);
      }
    };
    ContextIntent_LspSubgraph.runtime = proto3;
    ContextIntent_LspSubgraph.typeName = "aiserver.v1.ContextIntent.LspSubgraph";
    ContextIntent_LspSubgraph.fields = proto3.util.newFieldList(() => []);
  }
});

