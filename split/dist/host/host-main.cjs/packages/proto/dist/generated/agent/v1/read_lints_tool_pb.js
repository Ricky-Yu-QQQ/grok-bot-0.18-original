// ../packages/proto/dist/generated/agent/v1/read_lints_tool_pb.js
var ReadLintsToolCall, ReadLintsToolArgs, ReadLintsToolResult, ReadLintsToolSuccess, FileDiagnostics, DiagnosticItem, DiagnosticRange, ReadLintsToolError;
var init_read_lints_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/read_lints_tool_pb.js"() {
    "use strict";
    init_esm();
    init_diagnostics_exec_pb();
    init_utils_pb2();
    ReadLintsToolCall = class _ReadLintsToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolCall, a, b2);
      }
    };
    ReadLintsToolCall.runtime = proto3;
    ReadLintsToolCall.typeName = "agent.v1.ReadLintsToolCall";
    ReadLintsToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReadLintsToolArgs },
      { no: 2, name: "result", kind: "message", T: ReadLintsToolResult }
    ]);
    ReadLintsToolArgs = class _ReadLintsToolArgs extends Message {
      constructor(data) {
        super();
        this.paths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolArgs, a, b2);
      }
    };
    ReadLintsToolArgs.runtime = proto3;
    ReadLintsToolArgs.typeName = "agent.v1.ReadLintsToolArgs";
    ReadLintsToolArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "paths", kind: "scalar", T: 9, repeated: true }
    ]);
    ReadLintsToolResult = class _ReadLintsToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolResult, a, b2);
      }
    };
    ReadLintsToolResult.runtime = proto3;
    ReadLintsToolResult.typeName = "agent.v1.ReadLintsToolResult";
    ReadLintsToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReadLintsToolSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReadLintsToolError, oneof: "result" }
    ]);
    ReadLintsToolSuccess = class _ReadLintsToolSuccess extends Message {
      constructor(data) {
        super();
        this.fileDiagnostics = [];
        this.totalFiles = 0;
        this.totalDiagnostics = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolSuccess, a, b2);
      }
    };
    ReadLintsToolSuccess.runtime = proto3;
    ReadLintsToolSuccess.typeName = "agent.v1.ReadLintsToolSuccess";
    ReadLintsToolSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file_diagnostics", kind: "message", T: FileDiagnostics, repeated: true },
      {
        no: 2,
        name: "total_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "total_diagnostics",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    FileDiagnostics = class _FileDiagnostics extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.diagnostics = [];
        this.diagnosticsCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _FileDiagnostics().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FileDiagnostics().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FileDiagnostics().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileDiagnostics, a, b2);
      }
    };
    FileDiagnostics.runtime = proto3;
    FileDiagnostics.typeName = "agent.v1.FileDiagnostics";
    FileDiagnostics.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diagnostics", kind: "message", T: DiagnosticItem, repeated: true },
      {
        no: 3,
        name: "diagnostics_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    DiagnosticItem = class _DiagnosticItem extends Message {
      constructor(data) {
        super();
        this.severity = DiagnosticSeverity.UNSPECIFIED;
        this.message = "";
        this.source = "";
        this.code = "";
        this.isStale = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticItem, a, b2);
      }
    };
    DiagnosticItem.runtime = proto3;
    DiagnosticItem.typeName = "agent.v1.DiagnosticItem";
    DiagnosticItem.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "severity", kind: "enum", T: proto3.getEnumType(DiagnosticSeverity) },
      { no: 2, name: "range", kind: "message", T: DiagnosticRange },
      {
        no: 3,
        name: "message",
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
        name: "code",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "is_stale",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DiagnosticRange = class _DiagnosticRange extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DiagnosticRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DiagnosticRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DiagnosticRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiagnosticRange, a, b2);
      }
    };
    DiagnosticRange.runtime = proto3;
    DiagnosticRange.typeName = "agent.v1.DiagnosticRange";
    DiagnosticRange.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "start", kind: "message", T: Position },
      { no: 2, name: "end", kind: "message", T: Position }
    ]);
    ReadLintsToolError = class _ReadLintsToolError extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadLintsToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadLintsToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadLintsToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadLintsToolError, a, b2);
      }
    };
    ReadLintsToolError.runtime = proto3;
    ReadLintsToolError.typeName = "agent.v1.ReadLintsToolError";
    ReadLintsToolError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

