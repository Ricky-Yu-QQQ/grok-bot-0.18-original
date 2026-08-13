// ../packages/proto/dist/generated/aiserver/v1/cmdk_pb.js
var RerankCmdKContextRequest, RerankCmdKContextResponse, RerankTerminalCmdKContextRequest, RerankTerminalCmdKContextResponse, TerminalCmdKOptions, CmdKOptions, CmdKUpcomingEdit, CmdKPreviousEdit, StreamHypermodeRequest, StreamCmdKRequest, StreamCmdKRequest_BranchDiff, StreamCmdKRequest_BranchDiff_FileDiff, TimingInfo, StreamTerminalCmdKRequest, CmdKLegacyContext, StreamCmdKResponseContextWrapped, StreamTerminalCmdKResponseContextWrapped, StreamTerminalCmdKResponse, StreamTerminalCmdKResponse_TerminalCommand, StreamTerminalCmdKResponse_Chat, StreamTerminalCmdKResponse_StatusUpdate, StreamCmdKResponse, StreamCmdKResponse_EditStart, StreamCmdKResponse_EditStream, StreamCmdKResponse_EditEnd, StreamCmdKResponse_Chat, StreamCmdKResponse_StatusUpdate, GetRelevantChunksRequest, StreamGetRelevantChunksResponseContextWrapped, GetRelevantChunksResponse, GetRelevantChunksResponse_ChainOfThoughtStream, GetRelevantChunksResponse_CodeBlocks;
var init_cmdk_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/cmdk_pb.js"() {
    "use strict";
    init_esm();
    init_context_pb();
    init_utils_pb2();
    init_cpp_pb();
    init_chat_pb();
    RerankCmdKContextRequest = class _RerankCmdKContextRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RerankCmdKContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RerankCmdKContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RerankCmdKContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankCmdKContextRequest, a, b2);
      }
    };
    RerankCmdKContextRequest.runtime = proto3;
    RerankCmdKContextRequest.typeName = "aiserver.v1.RerankCmdKContextRequest";
    RerankCmdKContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: PotentiallyCachedContextItem, repeated: true },
      { no: 3, name: "legacy_context", kind: "message", T: CmdKLegacyContext },
      { no: 2, name: "cmd_k_options", kind: "message", T: CmdKOptions }
    ]);
    RerankCmdKContextResponse = class _RerankCmdKContextResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RerankCmdKContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RerankCmdKContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RerankCmdKContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankCmdKContextResponse, a, b2);
      }
    };
    RerankCmdKContextResponse.runtime = proto3;
    RerankCmdKContextResponse.typeName = "aiserver.v1.RerankCmdKContextResponse";
    RerankCmdKContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_status_update", kind: "message", T: ContextStatusUpdate, oneof: "response" },
      { no: 2, name: "missing_context_items", kind: "message", T: MissingContextItems, oneof: "response" },
      { no: 3, name: "did_call", kind: "scalar", T: 8, opt: true }
    ]);
    RerankTerminalCmdKContextRequest = class _RerankTerminalCmdKContextRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RerankTerminalCmdKContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RerankTerminalCmdKContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RerankTerminalCmdKContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankTerminalCmdKContextRequest, a, b2);
      }
    };
    RerankTerminalCmdKContextRequest.runtime = proto3;
    RerankTerminalCmdKContextRequest.typeName = "aiserver.v1.RerankTerminalCmdKContextRequest";
    RerankTerminalCmdKContextRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: PotentiallyCachedContextItem, repeated: true },
      { no: 2, name: "cmd_k_options", kind: "message", T: TerminalCmdKOptions }
    ]);
    RerankTerminalCmdKContextResponse = class _RerankTerminalCmdKContextResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RerankTerminalCmdKContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RerankTerminalCmdKContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RerankTerminalCmdKContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RerankTerminalCmdKContextResponse, a, b2);
      }
    };
    RerankTerminalCmdKContextResponse.runtime = proto3;
    RerankTerminalCmdKContextResponse.typeName = "aiserver.v1.RerankTerminalCmdKContextResponse";
    RerankTerminalCmdKContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_status_update", kind: "message", T: ContextStatusUpdate, oneof: "response" },
      { no: 2, name: "missing_context_items", kind: "message", T: MissingContextItems, oneof: "response" }
    ]);
    TerminalCmdKOptions = class _TerminalCmdKOptions extends Message {
      constructor(data) {
        super();
        this.chatMode = false;
        this.adaCmdKContext = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TerminalCmdKOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TerminalCmdKOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TerminalCmdKOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TerminalCmdKOptions, a, b2);
      }
    };
    TerminalCmdKOptions.runtime = proto3;
    TerminalCmdKOptions.typeName = "aiserver.v1.TerminalCmdKOptions";
    TerminalCmdKOptions.fields = proto3.util.newFieldList(() => [
      { no: 3, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 1,
        name: "chat_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "ada_cmd_k_context",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "use_web", kind: "scalar", T: 8, opt: true }
    ]);
    CmdKOptions = class _CmdKOptions extends Message {
      constructor(data) {
        super();
        this.chatMode = false;
        this.adaCmdKContext = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKOptions, a, b2);
      }
    };
    CmdKOptions.runtime = proto3;
    CmdKOptions.typeName = "aiserver.v1.CmdKOptions";
    CmdKOptions.fields = proto3.util.newFieldList(() => [
      { no: 3, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 1,
        name: "chat_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "ada_cmd_k_context",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "use_reranker", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "use_web", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "request_is_for_caching", kind: "scalar", T: 8, opt: true }
    ]);
    CmdKUpcomingEdit = class _CmdKUpcomingEdit extends Message {
      constructor(data) {
        super();
        this.originalLines = [];
        this.relativePath = "";
        this.extraContextAbove = [];
        this.extraContextBelow = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKUpcomingEdit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKUpcomingEdit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKUpcomingEdit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKUpcomingEdit, a, b2);
      }
    };
    CmdKUpcomingEdit.runtime = proto3;
    CmdKUpcomingEdit.typeName = "aiserver.v1.CmdKUpcomingEdit";
    CmdKUpcomingEdit.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "original_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "extra_context_above", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "extra_context_below", kind: "scalar", T: 9, repeated: true }
    ]);
    CmdKPreviousEdit = class _CmdKPreviousEdit extends Message {
      constructor(data) {
        super();
        this.originalLines = [];
        this.newLines = [];
        this.relativePath = "";
        this.extraContextAbove = [];
        this.extraContextBelow = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKPreviousEdit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKPreviousEdit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKPreviousEdit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKPreviousEdit, a, b2);
      }
    };
    CmdKPreviousEdit.runtime = proto3;
    CmdKPreviousEdit.typeName = "aiserver.v1.CmdKPreviousEdit";
    CmdKPreviousEdit.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "original_lines", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "new_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "extra_context_above", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "extra_context_below", kind: "scalar", T: 9, repeated: true }
    ]);
    StreamHypermodeRequest = class _StreamHypermodeRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        this.sessionId = "";
        this.previousEdits = [];
        this.upcomingEdits = [];
        this.images = [];
        this.links = [];
        this.diffHistory = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamHypermodeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamHypermodeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamHypermodeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamHypermodeRequest, a, b2);
      }
    };
    StreamHypermodeRequest.runtime = proto3;
    StreamHypermodeRequest.typeName = "aiserver.v1.StreamHypermodeRequest";
    StreamHypermodeRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: PotentiallyCachedContextItem, repeated: true },
      { no: 2, name: "cmd_k_options", kind: "message", T: CmdKOptions },
      { no: 4, name: "cmd_k_debug_info", kind: "message", T: CmdKDebugInfo },
      {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "legacy_context", kind: "message", T: CmdKLegacyContext },
      { no: 7, name: "previous_edit", kind: "message", T: CmdKPreviousEdit, opt: true },
      { no: 8, name: "previous_edits", kind: "message", T: CmdKPreviousEdit, repeated: true },
      { no: 12, name: "upcoming_edits", kind: "message", T: CmdKUpcomingEdit, repeated: true },
      { no: 9, name: "use_big_cmdk_for_multi_file_edit", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "images", kind: "message", T: ImageProto2, repeated: true },
      { no: 11, name: "links", kind: "message", T: CmdKExternalLink, repeated: true },
      { no: 13, name: "diff_history", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 14, name: "hyper_model", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "timing_info", kind: "message", T: TimingInfo, opt: true }
    ]);
    StreamCmdKRequest = class _StreamCmdKRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        this.sessionId = "";
        this.previousEdits = [];
        this.upcomingEdits = [];
        this.images = [];
        this.links = [];
        this.diffHistory = [];
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKRequest, a, b2);
      }
    };
    StreamCmdKRequest.runtime = proto3;
    StreamCmdKRequest.typeName = "aiserver.v1.StreamCmdKRequest";
    StreamCmdKRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: PotentiallyCachedContextItem, repeated: true },
      { no: 2, name: "cmd_k_options", kind: "message", T: CmdKOptions },
      { no: 4, name: "cmd_k_debug_info", kind: "message", T: CmdKDebugInfo },
      {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "legacy_context", kind: "message", T: CmdKLegacyContext },
      { no: 7, name: "previous_edit", kind: "message", T: CmdKPreviousEdit, opt: true },
      { no: 8, name: "previous_edits", kind: "message", T: CmdKPreviousEdit, repeated: true },
      { no: 12, name: "upcoming_edits", kind: "message", T: CmdKUpcomingEdit, repeated: true },
      { no: 9, name: "use_big_cmdk_for_multi_file_edit", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "images", kind: "message", T: ImageProto2, repeated: true },
      { no: 11, name: "links", kind: "message", T: CmdKExternalLink, repeated: true },
      { no: 13, name: "diff_history", kind: "message", T: CppFileDiffHistory, repeated: true },
      { no: 14, name: "diff_to_base_branch", kind: "message", T: StreamCmdKRequest_BranchDiff, opt: true },
      { no: 15, name: "timing_info", kind: "message", T: TimingInfo, opt: true },
      { no: 16, name: "rules", kind: "message", T: CursorRule2, repeated: true }
    ]);
    StreamCmdKRequest_BranchDiff = class _StreamCmdKRequest_BranchDiff extends Message {
      constructor(data) {
        super();
        this.fileDiffs = [];
        this.commits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKRequest_BranchDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKRequest_BranchDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKRequest_BranchDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKRequest_BranchDiff, a, b2);
      }
    };
    StreamCmdKRequest_BranchDiff.runtime = proto3;
    StreamCmdKRequest_BranchDiff.typeName = "aiserver.v1.StreamCmdKRequest.BranchDiff";
    StreamCmdKRequest_BranchDiff.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file_diffs", kind: "message", T: StreamCmdKRequest_BranchDiff_FileDiff, repeated: true },
      { no: 2, name: "commits", kind: "message", T: Commit, repeated: true }
    ]);
    StreamCmdKRequest_BranchDiff_FileDiff = class _StreamCmdKRequest_BranchDiff_FileDiff extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        this.diff = "";
        this.tooBig = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKRequest_BranchDiff_FileDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKRequest_BranchDiff_FileDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKRequest_BranchDiff_FileDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKRequest_BranchDiff_FileDiff, a, b2);
      }
    };
    StreamCmdKRequest_BranchDiff_FileDiff.runtime = proto3;
    StreamCmdKRequest_BranchDiff_FileDiff.typeName = "aiserver.v1.StreamCmdKRequest.BranchDiff.FileDiff";
    StreamCmdKRequest_BranchDiff_FileDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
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
      },
      {
        no: 3,
        name: "too_big",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    TimingInfo = class _TimingInfo extends Message {
      constructor(data) {
        super();
        this.userInputTime = 0;
        this.streamCmdkTime = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TimingInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TimingInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TimingInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TimingInfo, a, b2);
      }
    };
    TimingInfo.runtime = proto3;
    TimingInfo.typeName = "aiserver.v1.TimingInfo";
    TimingInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_input_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 2,
        name: "stream_cmdk_time",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    StreamTerminalCmdKRequest = class _StreamTerminalCmdKRequest extends Message {
      constructor(data) {
        super();
        this.contextItems = [];
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalCmdKRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalCmdKRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalCmdKRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalCmdKRequest, a, b2);
      }
    };
    StreamTerminalCmdKRequest.runtime = proto3;
    StreamTerminalCmdKRequest.typeName = "aiserver.v1.StreamTerminalCmdKRequest";
    StreamTerminalCmdKRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context_items", kind: "message", T: PotentiallyCachedContextItem, repeated: true },
      { no: 2, name: "cmd_k_options", kind: "message", T: TerminalCmdKOptions },
      {
        no: 6,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "legacy_context", kind: "message", T: CmdKLegacyContext }
    ]);
    CmdKLegacyContext = class _CmdKLegacyContext extends Message {
      constructor(data) {
        super();
        this.promptCodeBlocks = [];
        this.documentationIdentifiers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CmdKLegacyContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CmdKLegacyContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CmdKLegacyContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CmdKLegacyContext, a, b2);
      }
    };
    CmdKLegacyContext.runtime = proto3;
    CmdKLegacyContext.typeName = "aiserver.v1.CmdKLegacyContext";
    CmdKLegacyContext.fields = proto3.util.newFieldList(() => [
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 12, name: "prompt_code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 10, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true }
    ]);
    StreamCmdKResponseContextWrapped = class _StreamCmdKResponseContextWrapped extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponseContextWrapped().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponseContextWrapped().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponseContextWrapped().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponseContextWrapped, a, b2);
      }
    };
    StreamCmdKResponseContextWrapped.runtime = proto3;
    StreamCmdKResponseContextWrapped.typeName = "aiserver.v1.StreamCmdKResponseContextWrapped";
    StreamCmdKResponseContextWrapped.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "real_response", kind: "message", T: StreamCmdKResponse, oneof: "response" },
      { no: 2, name: "context_status_update", kind: "message", T: ContextStatusUpdate, oneof: "response" },
      { no: 3, name: "missing_context_items", kind: "message", T: MissingContextItems, oneof: "response" }
    ]);
    StreamTerminalCmdKResponseContextWrapped = class _StreamTerminalCmdKResponseContextWrapped extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalCmdKResponseContextWrapped().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalCmdKResponseContextWrapped().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalCmdKResponseContextWrapped().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalCmdKResponseContextWrapped, a, b2);
      }
    };
    StreamTerminalCmdKResponseContextWrapped.runtime = proto3;
    StreamTerminalCmdKResponseContextWrapped.typeName = "aiserver.v1.StreamTerminalCmdKResponseContextWrapped";
    StreamTerminalCmdKResponseContextWrapped.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "real_response", kind: "message", T: StreamTerminalCmdKResponse, oneof: "response" },
      { no: 2, name: "context_status_update", kind: "message", T: ContextStatusUpdate, oneof: "response" },
      { no: 3, name: "missing_context_items", kind: "message", T: MissingContextItems, oneof: "response" }
    ]);
    StreamTerminalCmdKResponse = class _StreamTerminalCmdKResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalCmdKResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalCmdKResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalCmdKResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalCmdKResponse, a, b2);
      }
    };
    StreamTerminalCmdKResponse.runtime = proto3;
    StreamTerminalCmdKResponse.typeName = "aiserver.v1.StreamTerminalCmdKResponse";
    StreamTerminalCmdKResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "terminal_command", kind: "message", T: StreamTerminalCmdKResponse_TerminalCommand, oneof: "response" },
      { no: 4, name: "chat", kind: "message", T: StreamTerminalCmdKResponse_Chat, oneof: "response" },
      { no: 5, name: "status_update", kind: "message", T: StreamTerminalCmdKResponse_StatusUpdate, oneof: "response" }
    ]);
    StreamTerminalCmdKResponse_TerminalCommand = class _StreamTerminalCmdKResponse_TerminalCommand extends Message {
      constructor(data) {
        super();
        this.partialCommand = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalCmdKResponse_TerminalCommand().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalCmdKResponse_TerminalCommand().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalCmdKResponse_TerminalCommand().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalCmdKResponse_TerminalCommand, a, b2);
      }
    };
    StreamTerminalCmdKResponse_TerminalCommand.runtime = proto3;
    StreamTerminalCmdKResponse_TerminalCommand.typeName = "aiserver.v1.StreamTerminalCmdKResponse.TerminalCommand";
    StreamTerminalCmdKResponse_TerminalCommand.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "partial_command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamTerminalCmdKResponse_Chat = class _StreamTerminalCmdKResponse_Chat extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalCmdKResponse_Chat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalCmdKResponse_Chat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalCmdKResponse_Chat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalCmdKResponse_Chat, a, b2);
      }
    };
    StreamTerminalCmdKResponse_Chat.runtime = proto3;
    StreamTerminalCmdKResponse_Chat.typeName = "aiserver.v1.StreamTerminalCmdKResponse.Chat";
    StreamTerminalCmdKResponse_Chat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamTerminalCmdKResponse_StatusUpdate = class _StreamTerminalCmdKResponse_StatusUpdate extends Message {
      constructor(data) {
        super();
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamTerminalCmdKResponse_StatusUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamTerminalCmdKResponse_StatusUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamTerminalCmdKResponse_StatusUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamTerminalCmdKResponse_StatusUpdate, a, b2);
      }
    };
    StreamTerminalCmdKResponse_StatusUpdate.runtime = proto3;
    StreamTerminalCmdKResponse_StatusUpdate.typeName = "aiserver.v1.StreamTerminalCmdKResponse.StatusUpdate";
    StreamTerminalCmdKResponse_StatusUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "messages", kind: "scalar", T: 9, repeated: true }
    ]);
    StreamCmdKResponse = class _StreamCmdKResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponse, a, b2);
      }
    };
    StreamCmdKResponse.runtime = proto3;
    StreamCmdKResponse.typeName = "aiserver.v1.StreamCmdKResponse";
    StreamCmdKResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "edit_start", kind: "message", T: StreamCmdKResponse_EditStart, oneof: "response" },
      { no: 2, name: "edit_stream", kind: "message", T: StreamCmdKResponse_EditStream, oneof: "response" },
      { no: 3, name: "edit_end", kind: "message", T: StreamCmdKResponse_EditEnd, oneof: "response" },
      { no: 4, name: "chat", kind: "message", T: StreamCmdKResponse_Chat, oneof: "response" },
      { no: 5, name: "status_update", kind: "message", T: StreamCmdKResponse_StatusUpdate, oneof: "response" }
    ]);
    StreamCmdKResponse_EditStart = class _StreamCmdKResponse_EditStart extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.editId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponse_EditStart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponse_EditStart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponse_EditStart().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponse_EditStart, a, b2);
      }
    };
    StreamCmdKResponse_EditStart.runtime = proto3;
    StreamCmdKResponse_EditStart.typeName = "aiserver.v1.StreamCmdKResponse.EditStart";
    StreamCmdKResponse_EditStart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "edit_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "max_end_line_number_exclusive", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "file_path", kind: "scalar", T: 9, opt: true }
    ]);
    StreamCmdKResponse_EditStream = class _StreamCmdKResponse_EditStream extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.editId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponse_EditStream().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponse_EditStream().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponse_EditStream().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponse_EditStream, a, b2);
      }
    };
    StreamCmdKResponse_EditStream.runtime = proto3;
    StreamCmdKResponse_EditStream.typeName = "aiserver.v1.StreamCmdKResponse.EditStream";
    StreamCmdKResponse_EditStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "edit_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "file_path", kind: "scalar", T: 9, opt: true }
    ]);
    StreamCmdKResponse_EditEnd = class _StreamCmdKResponse_EditEnd extends Message {
      constructor(data) {
        super();
        this.endLineNumberExclusive = 0;
        this.editId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponse_EditEnd().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponse_EditEnd().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponse_EditEnd().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponse_EditEnd, a, b2);
      }
    };
    StreamCmdKResponse_EditEnd.runtime = proto3;
    StreamCmdKResponse_EditEnd.typeName = "aiserver.v1.StreamCmdKResponse.EditEnd";
    StreamCmdKResponse_EditEnd.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "end_line_number_exclusive",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "edit_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "file_path", kind: "scalar", T: 9, opt: true }
    ]);
    StreamCmdKResponse_Chat = class _StreamCmdKResponse_Chat extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponse_Chat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponse_Chat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponse_Chat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponse_Chat, a, b2);
      }
    };
    StreamCmdKResponse_Chat.runtime = proto3;
    StreamCmdKResponse_Chat.typeName = "aiserver.v1.StreamCmdKResponse.Chat";
    StreamCmdKResponse_Chat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamCmdKResponse_StatusUpdate = class _StreamCmdKResponse_StatusUpdate extends Message {
      constructor(data) {
        super();
        this.messages = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamCmdKResponse_StatusUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamCmdKResponse_StatusUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamCmdKResponse_StatusUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamCmdKResponse_StatusUpdate, a, b2);
      }
    };
    StreamCmdKResponse_StatusUpdate.runtime = proto3;
    StreamCmdKResponse_StatusUpdate.typeName = "aiserver.v1.StreamCmdKResponse.StatusUpdate";
    StreamCmdKResponse_StatusUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "messages", kind: "scalar", T: 9, repeated: true }
    ]);
    GetRelevantChunksRequest = class _GetRelevantChunksRequest extends Message {
      constructor(data) {
        super();
        this.codeBlocks = [];
        this.contextItems = [];
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRelevantChunksRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRelevantChunksRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRelevantChunksRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRelevantChunksRequest, a, b2);
      }
    };
    GetRelevantChunksRequest.runtime = proto3;
    GetRelevantChunksRequest.typeName = "aiserver.v1.GetRelevantChunksRequest";
    GetRelevantChunksRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true },
      { no: 2, name: "cmd_k_options", kind: "message", T: CmdKOptions },
      { no: 3, name: "context_items", kind: "message", T: PotentiallyCachedContextItem, repeated: true },
      {
        no: 4,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "legacy_context", kind: "message", T: CmdKLegacyContext }
    ]);
    StreamGetRelevantChunksResponseContextWrapped = class _StreamGetRelevantChunksResponseContextWrapped extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamGetRelevantChunksResponseContextWrapped().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamGetRelevantChunksResponseContextWrapped().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamGetRelevantChunksResponseContextWrapped().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamGetRelevantChunksResponseContextWrapped, a, b2);
      }
    };
    StreamGetRelevantChunksResponseContextWrapped.runtime = proto3;
    StreamGetRelevantChunksResponseContextWrapped.typeName = "aiserver.v1.StreamGetRelevantChunksResponseContextWrapped";
    StreamGetRelevantChunksResponseContextWrapped.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "real_response", kind: "message", T: GetRelevantChunksResponse, oneof: "response" }
    ]);
    GetRelevantChunksResponse = class _GetRelevantChunksResponse extends Message {
      constructor(data) {
        super();
        this.response = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRelevantChunksResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRelevantChunksResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRelevantChunksResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRelevantChunksResponse, a, b2);
      }
    };
    GetRelevantChunksResponse.runtime = proto3;
    GetRelevantChunksResponse.typeName = "aiserver.v1.GetRelevantChunksResponse";
    GetRelevantChunksResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_blocks", kind: "message", T: GetRelevantChunksResponse_CodeBlocks, oneof: "response" },
      { no: 2, name: "chain_of_thought_stream", kind: "message", T: GetRelevantChunksResponse_ChainOfThoughtStream, oneof: "response" }
    ]);
    GetRelevantChunksResponse_ChainOfThoughtStream = class _GetRelevantChunksResponse_ChainOfThoughtStream extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRelevantChunksResponse_ChainOfThoughtStream().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRelevantChunksResponse_ChainOfThoughtStream().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRelevantChunksResponse_ChainOfThoughtStream().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRelevantChunksResponse_ChainOfThoughtStream, a, b2);
      }
    };
    GetRelevantChunksResponse_ChainOfThoughtStream.runtime = proto3;
    GetRelevantChunksResponse_ChainOfThoughtStream.typeName = "aiserver.v1.GetRelevantChunksResponse.ChainOfThoughtStream";
    GetRelevantChunksResponse_ChainOfThoughtStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetRelevantChunksResponse_CodeBlocks = class _GetRelevantChunksResponse_CodeBlocks extends Message {
      constructor(data) {
        super();
        this.codeBlocks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRelevantChunksResponse_CodeBlocks().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRelevantChunksResponse_CodeBlocks().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRelevantChunksResponse_CodeBlocks().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRelevantChunksResponse_CodeBlocks, a, b2);
      }
    };
    GetRelevantChunksResponse_CodeBlocks.runtime = proto3;
    GetRelevantChunksResponse_CodeBlocks.typeName = "aiserver.v1.GetRelevantChunksResponse.CodeBlocks";
    GetRelevantChunksResponse_CodeBlocks.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code_blocks", kind: "message", T: CodeBlock, repeated: true }
    ]);
  }
});

