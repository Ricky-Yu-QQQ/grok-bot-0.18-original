// ../packages/proto/dist/generated/agent/v1/grep_exec_pb.js
var GrepArgs, GrepResult, GrepError, GrepSuccess, GrepUnionResult, GrepCountResult, GrepFileCount, GrepFilesResult, GrepContentResult, GrepFileMatch, GrepContentMatch, GrepStream;
var init_grep_exec_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/grep_exec_pb.js"() {
    "use strict";
    init_esm();
    init_sandbox_pb();
    GrepArgs = class _GrepArgs extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepArgs, a, b2);
      }
    };
    GrepArgs.runtime = proto3;
    GrepArgs.typeName = "agent.v1.GrepArgs";
    GrepArgs.fields = proto3.util.newFieldList(() => [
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
      {
        no: 14,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 15, name: "sandbox_policy", kind: "message", T: SandboxPolicy, opt: true },
      { no: 16, name: "offset", kind: "scalar", T: 5, opt: true }
    ]);
    GrepResult = class _GrepResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepResult, a, b2);
      }
    };
    GrepResult.runtime = proto3;
    GrepResult.typeName = "agent.v1.GrepResult";
    GrepResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: GrepSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: GrepError, oneof: "result" }
    ]);
    GrepError = class _GrepError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepError, a, b2);
      }
    };
    GrepError.runtime = proto3;
    GrepError.typeName = "agent.v1.GrepError";
    GrepError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GrepSuccess = class _GrepSuccess extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        this.path = "";
        this.outputMode = "";
        this.workspaceResults = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepSuccess, a, b2);
      }
    };
    GrepSuccess.runtime = proto3;
    GrepSuccess.typeName = "agent.v1.GrepSuccess";
    GrepSuccess.fields = proto3.util.newFieldList(() => [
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
      { no: 4, name: "workspace_results", kind: "map", K: 9, V: { kind: "message", T: GrepUnionResult } },
      { no: 5, name: "active_editor_result", kind: "message", T: GrepUnionResult, opt: true }
    ]);
    GrepUnionResult = class _GrepUnionResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepUnionResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepUnionResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepUnionResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepUnionResult, a, b2);
      }
    };
    GrepUnionResult.runtime = proto3;
    GrepUnionResult.typeName = "agent.v1.GrepUnionResult";
    GrepUnionResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "count", kind: "message", T: GrepCountResult, oneof: "result" },
      { no: 2, name: "files", kind: "message", T: GrepFilesResult, oneof: "result" },
      { no: 3, name: "content", kind: "message", T: GrepContentResult, oneof: "result" }
    ]);
    GrepCountResult = class _GrepCountResult extends Message {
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
        return new _GrepCountResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepCountResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepCountResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepCountResult, a, b2);
      }
    };
    GrepCountResult.runtime = proto3;
    GrepCountResult.typeName = "agent.v1.GrepCountResult";
    GrepCountResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "counts", kind: "message", T: GrepFileCount, repeated: true },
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
    GrepFileCount = class _GrepFileCount extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.count = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepFileCount().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepFileCount().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepFileCount().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepFileCount, a, b2);
      }
    };
    GrepFileCount.runtime = proto3;
    GrepFileCount.typeName = "agent.v1.GrepFileCount";
    GrepFileCount.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    GrepFilesResult = class _GrepFilesResult extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.totalFiles = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepFilesResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepFilesResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepFilesResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepFilesResult, a, b2);
      }
    };
    GrepFilesResult.runtime = proto3;
    GrepFilesResult.typeName = "agent.v1.GrepFilesResult";
    GrepFilesResult.fields = proto3.util.newFieldList(() => [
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
      { no: 5, name: "head_limit_applied", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "offset_applied", kind: "scalar", T: 5, opt: true }
    ]);
    GrepContentResult = class _GrepContentResult extends Message {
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
        return new _GrepContentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepContentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepContentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepContentResult, a, b2);
      }
    };
    GrepContentResult.runtime = proto3;
    GrepContentResult.typeName = "agent.v1.GrepContentResult";
    GrepContentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "matches", kind: "message", T: GrepFileMatch, repeated: true },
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
    GrepFileMatch = class _GrepFileMatch extends Message {
      constructor(data) {
        super();
        this.file = "";
        this.matches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepFileMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepFileMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepFileMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepFileMatch, a, b2);
      }
    };
    GrepFileMatch.runtime = proto3;
    GrepFileMatch.typeName = "agent.v1.GrepFileMatch";
    GrepFileMatch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "matches", kind: "message", T: GrepContentMatch, repeated: true }
    ]);
    GrepContentMatch = class _GrepContentMatch extends Message {
      constructor(data) {
        super();
        this.lineNumber = 0;
        this.content = "";
        this.contentTruncated = false;
        this.isContextLine = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepContentMatch().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepContentMatch().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepContentMatch().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepContentMatch, a, b2);
      }
    };
    GrepContentMatch.runtime = proto3;
    GrepContentMatch.typeName = "agent.v1.GrepContentMatch";
    GrepContentMatch.fields = proto3.util.newFieldList(() => [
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
    GrepStream = class _GrepStream extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GrepStream().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GrepStream().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GrepStream().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrepStream, a, b2);
      }
    };
    GrepStream.runtime = proto3;
    GrepStream.typeName = "agent.v1.GrepStream";
    GrepStream.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

