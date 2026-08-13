// ../packages/proto/dist/generated/agent/v1/report_bug_tool_pb.js
var ReportBugArgs, ReportBugSuccess, ReportBugError, ReportBugResult, ReportBugToolCall;
var init_report_bug_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/report_bug_tool_pb.js"() {
    "use strict";
    init_esm();
    ReportBugArgs = class _ReportBugArgs extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.file = "";
        this.startLine = 0;
        this.endLine = 0;
        this.description = "";
        this.severity = "";
        this.category = "";
        this.rationale = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugArgs, a, b2);
      }
    };
    ReportBugArgs.runtime = proto3;
    ReportBugArgs.typeName = "agent.v1.ReportBugArgs";
    ReportBugArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file",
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
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "severity",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "category",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "rationale",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportBugSuccess = class _ReportBugSuccess extends Message {
      constructor(data) {
        super();
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugSuccess, a, b2);
      }
    };
    ReportBugSuccess.runtime = proto3;
    ReportBugSuccess.typeName = "agent.v1.ReportBugSuccess";
    ReportBugSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportBugError = class _ReportBugError extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugError, a, b2);
      }
    };
    ReportBugError.runtime = proto3;
    ReportBugError.typeName = "agent.v1.ReportBugError";
    ReportBugError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportBugResult = class _ReportBugResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugResult, a, b2);
      }
    };
    ReportBugResult.runtime = proto3;
    ReportBugResult.typeName = "agent.v1.ReportBugResult";
    ReportBugResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReportBugSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReportBugError, oneof: "result" }
    ]);
    ReportBugToolCall = class _ReportBugToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugToolCall, a, b2);
      }
    };
    ReportBugToolCall.runtime = proto3;
    ReportBugToolCall.typeName = "agent.v1.ReportBugToolCall";
    ReportBugToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReportBugArgs },
      { no: 2, name: "result", kind: "message", T: ReportBugResult }
    ]);
  }
});

