// ../packages/proto/dist/generated/agent/v1/glob_tool_pb.js
var GlobToolArgs, GlobToolResult, GlobToolError, GlobToolSuccess, GlobToolCall;
var init_glob_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/glob_tool_pb.js"() {
    "use strict";
    init_esm();
    GlobToolArgs = class _GlobToolArgs extends Message {
      constructor(data) {
        super();
        this.globPattern = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolArgs, a, b2);
      }
    };
    GlobToolArgs.runtime = proto3;
    GlobToolArgs.typeName = "agent.v1.GlobToolArgs";
    GlobToolArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "target_directory", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "glob_pattern",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GlobToolResult = class _GlobToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolResult, a, b2);
      }
    };
    GlobToolResult.runtime = proto3;
    GlobToolResult.typeName = "agent.v1.GlobToolResult";
    GlobToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: GlobToolSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: GlobToolError, oneof: "result" }
    ]);
    GlobToolError = class _GlobToolError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolError, a, b2);
      }
    };
    GlobToolError.runtime = proto3;
    GlobToolError.typeName = "agent.v1.GlobToolError";
    GlobToolError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GlobToolSuccess = class _GlobToolSuccess extends Message {
      constructor(data) {
        super();
        this.pattern = "";
        this.path = "";
        this.files = [];
        this.totalFiles = 0;
        this.clientTruncated = false;
        this.ripgrepTruncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolSuccess, a, b2);
      }
    };
    GlobToolSuccess.runtime = proto3;
    GlobToolSuccess.typeName = "agent.v1.GlobToolSuccess";
    GlobToolSuccess.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "files", kind: "scalar", T: 9, repeated: true },
      {
        no: 4,
        name: "total_files",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "client_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "ripgrep_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GlobToolCall = class _GlobToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GlobToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GlobToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GlobToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GlobToolCall, a, b2);
      }
    };
    GlobToolCall.runtime = proto3;
    GlobToolCall.typeName = "agent.v1.GlobToolCall";
    GlobToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: GlobToolArgs },
      { no: 2, name: "result", kind: "message", T: GlobToolResult }
    ]);
  }
});

