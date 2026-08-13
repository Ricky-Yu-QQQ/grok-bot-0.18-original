// ../packages/proto/dist/generated/agent/v1/read_tool_pb.js
var ReadToolCall, ReadToolArgs, ReadToolResult, ReadRange, ReadToolSuccess, ReadToolError;
var init_read_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/read_tool_pb.js"() {
    "use strict";
    init_esm();
    init_cursor_rules_pb();
    ReadToolCall = class _ReadToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolCall, a, b2);
      }
    };
    ReadToolCall.runtime = proto3;
    ReadToolCall.typeName = "agent.v1.ReadToolCall";
    ReadToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReadToolArgs },
      { no: 2, name: "result", kind: "message", T: ReadToolResult }
    ]);
    ReadToolArgs = class _ReadToolArgs extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolArgs, a, b2);
      }
    };
    ReadToolArgs.runtime = proto3;
    ReadToolArgs.typeName = "agent.v1.ReadToolArgs";
    ReadToolArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "offset", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "include_line_numbers", kind: "scalar", T: 8, opt: true }
    ]);
    ReadToolResult = class _ReadToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolResult, a, b2);
      }
    };
    ReadToolResult.runtime = proto3;
    ReadToolResult.typeName = "agent.v1.ReadToolResult";
    ReadToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReadToolSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReadToolError, oneof: "result" }
    ]);
    ReadRange = class _ReadRange extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.endLine = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadRange, a, b2);
      }
    };
    ReadRange.runtime = proto3;
    ReadRange.typeName = "agent.v1.ReadRange";
    ReadRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "end_line",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    ReadToolSuccess = class _ReadToolSuccess extends Message {
      constructor(data) {
        super();
        this.output = { case: void 0 };
        this.isEmpty = false;
        this.exceededLimit = false;
        this.totalLines = 0;
        this.fileSize = 0;
        this.path = "";
        this.relatedCursorRulePaths = [];
        this.relatedCursorRules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolSuccess, a, b2);
      }
    };
    ReadToolSuccess.runtime = proto3;
    ReadToolSuccess.typeName = "agent.v1.ReadToolSuccess";
    ReadToolSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "content", kind: "scalar", T: 9, oneof: "output" },
      { no: 6, name: "data", kind: "scalar", T: 12, oneof: "output" },
      { no: 9, name: "data_blob_id", kind: "scalar", T: 12, oneof: "output" },
      { no: 10, name: "content_blob_id", kind: "scalar", T: 12, oneof: "output" },
      {
        no: 2,
        name: "is_empty",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "exceeded_limit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "total_lines",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 5,
        name: "file_size",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 7,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "read_range", kind: "message", T: ReadRange, opt: true },
      { no: 11, name: "include_line_numbers", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "related_cursor_rule_paths", kind: "scalar", T: 9, repeated: true },
      { no: 13, name: "related_cursor_rules", kind: "message", T: CursorRule2, repeated: true }
    ]);
    ReadToolError = class _ReadToolError extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadToolError, a, b2);
      }
    };
    ReadToolError.runtime = proto3;
    ReadToolError.typeName = "agent.v1.ReadToolError";
    ReadToolError.fields = proto3.util.newFieldList(() => [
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

