// ../packages/proto/dist/generated/agent/v1/semsearch_tool_pb.js
var SemSearchToolCall, SemSearchToolArgs, SemSearchToolResult, SemSearchToolSuccess, SemSearchToolError;
var init_semsearch_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/semsearch_tool_pb.js"() {
    "use strict";
    init_esm();
    init_repository_pb();
    SemSearchToolCall = class _SemSearchToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolCall, a, b2);
      }
    };
    SemSearchToolCall.runtime = proto3;
    SemSearchToolCall.typeName = "agent.v1.SemSearchToolCall";
    SemSearchToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SemSearchToolArgs },
      { no: 2, name: "result", kind: "message", T: SemSearchToolResult }
    ]);
    SemSearchToolArgs = class _SemSearchToolArgs extends Message {
      constructor(data) {
        super();
        this.query = "";
        this.targetDirectories = [];
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolArgs, a, b2);
      }
    };
    SemSearchToolArgs.runtime = proto3;
    SemSearchToolArgs.typeName = "agent.v1.SemSearchToolArgs";
    SemSearchToolArgs.fields = proto3.util.newFieldList(() => [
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
    SemSearchToolResult = class _SemSearchToolResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolResult, a, b2);
      }
    };
    SemSearchToolResult.runtime = proto3;
    SemSearchToolResult.typeName = "agent.v1.SemSearchToolResult";
    SemSearchToolResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SemSearchToolSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: SemSearchToolError, oneof: "result" }
    ]);
    SemSearchToolSuccess = class _SemSearchToolSuccess extends Message {
      constructor(data) {
        super();
        this.results = "";
        this.codeResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolSuccess, a, b2);
      }
    };
    SemSearchToolSuccess.runtime = proto3;
    SemSearchToolSuccess.typeName = "agent.v1.SemSearchToolSuccess";
    SemSearchToolSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "results",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "code_results", kind: "message", T: CodeResult, repeated: true }
    ]);
    SemSearchToolError = class _SemSearchToolError extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SemSearchToolError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SemSearchToolError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SemSearchToolError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SemSearchToolError, a, b2);
      }
    };
    SemSearchToolError.runtime = proto3;
    SemSearchToolError.typeName = "agent.v1.SemSearchToolError";
    SemSearchToolError.fields = proto3.util.newFieldList(() => [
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

