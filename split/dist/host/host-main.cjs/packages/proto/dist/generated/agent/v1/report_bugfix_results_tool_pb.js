// ../packages/proto/dist/generated/agent/v1/report_bugfix_results_tool_pb.js
var BugfixVerdict, BugfixResultItem, ReportBugfixResultsArgs, ReportBugfixResultsSuccess, ReportBugfixResultsError, ReportBugfixResultsResult, ReportBugfixResultsToolCall;
var init_report_bugfix_results_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/report_bugfix_results_tool_pb.js"() {
    "use strict";
    init_esm();
    (function(BugfixVerdict2) {
      BugfixVerdict2[BugfixVerdict2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BugfixVerdict2[BugfixVerdict2["FIXED"] = 1] = "FIXED";
      BugfixVerdict2[BugfixVerdict2["FALSE_POSITIVE"] = 2] = "FALSE_POSITIVE";
      BugfixVerdict2[BugfixVerdict2["COULD_NOT_FIX"] = 3] = "COULD_NOT_FIX";
      BugfixVerdict2[BugfixVerdict2["RESOLVED_BY_OTHER_FIX"] = 4] = "RESOLVED_BY_OTHER_FIX";
    })(BugfixVerdict || (BugfixVerdict = {}));
    proto3.util.setEnumType(BugfixVerdict, "agent.v1.BugfixVerdict", [
      { no: 0, name: "BUGFIX_VERDICT_UNSPECIFIED" },
      { no: 1, name: "BUGFIX_VERDICT_FIXED" },
      { no: 2, name: "BUGFIX_VERDICT_FALSE_POSITIVE" },
      { no: 3, name: "BUGFIX_VERDICT_COULD_NOT_FIX" },
      { no: 4, name: "BUGFIX_VERDICT_RESOLVED_BY_OTHER_FIX" }
    ]);
    BugfixResultItem = class _BugfixResultItem extends Message {
      constructor(data) {
        super();
        this.bugId = "";
        this.bugTitle = "";
        this.verdict = BugfixVerdict.UNSPECIFIED;
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BugfixResultItem().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BugfixResultItem().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BugfixResultItem().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BugfixResultItem, a, b2);
      }
    };
    BugfixResultItem.runtime = proto3;
    BugfixResultItem.typeName = "agent.v1.BugfixResultItem";
    BugfixResultItem.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bug_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bug_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "verdict", kind: "enum", T: proto3.getEnumType(BugfixVerdict) },
      {
        no: 4,
        name: "explanation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "severity", kind: "scalar", T: 9, opt: true }
    ]);
    ReportBugfixResultsArgs = class _ReportBugfixResultsArgs extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsArgs, a, b2);
      }
    };
    ReportBugfixResultsArgs.runtime = proto3;
    ReportBugfixResultsArgs.typeName = "agent.v1.ReportBugfixResultsArgs";
    ReportBugfixResultsArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "results", kind: "message", T: BugfixResultItem, repeated: true }
    ]);
    ReportBugfixResultsSuccess = class _ReportBugfixResultsSuccess extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsSuccess, a, b2);
      }
    };
    ReportBugfixResultsSuccess.runtime = proto3;
    ReportBugfixResultsSuccess.typeName = "agent.v1.ReportBugfixResultsSuccess";
    ReportBugfixResultsSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: BugfixResultItem, repeated: true }
    ]);
    ReportBugfixResultsError = class _ReportBugfixResultsError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsError, a, b2);
      }
    };
    ReportBugfixResultsError.runtime = proto3;
    ReportBugfixResultsError.typeName = "agent.v1.ReportBugfixResultsError";
    ReportBugfixResultsError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReportBugfixResultsResult = class _ReportBugfixResultsResult extends Message {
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
    ReportBugfixResultsResult.runtime = proto3;
    ReportBugfixResultsResult.typeName = "agent.v1.ReportBugfixResultsResult";
    ReportBugfixResultsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReportBugfixResultsSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReportBugfixResultsError, oneof: "result" }
    ]);
    ReportBugfixResultsToolCall = class _ReportBugfixResultsToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReportBugfixResultsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReportBugfixResultsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReportBugfixResultsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportBugfixResultsToolCall, a, b2);
      }
    };
    ReportBugfixResultsToolCall.runtime = proto3;
    ReportBugfixResultsToolCall.typeName = "agent.v1.ReportBugfixResultsToolCall";
    ReportBugfixResultsToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReportBugfixResultsArgs },
      { no: 2, name: "result", kind: "message", T: ReportBugfixResultsResult }
    ]);
  }
});

