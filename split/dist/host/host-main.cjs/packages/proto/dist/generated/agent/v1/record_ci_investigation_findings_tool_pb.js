// ../packages/proto/dist/generated/agent/v1/record_ci_investigation_findings_tool_pb.js
var RecordCiInvestigationFinding, RecordCiInvestigationOverall, RecordCiInvestigationFindingsArgs, RecordCiInvestigationFindingsSuccess, RecordCiInvestigationFindingsError, RecordCiInvestigationFindingsResult, RecordCiInvestigationFindingsToolCall;
var init_record_ci_investigation_findings_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/record_ci_investigation_findings_tool_pb.js"() {
    "use strict";
    init_esm();
    RecordCiInvestigationFinding = class _RecordCiInvestigationFinding extends Message {
      constructor(data) {
        super();
        this.checkName = "";
        this.tldr = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFinding().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFinding().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFinding().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFinding, a, b2);
      }
    };
    RecordCiInvestigationFinding.runtime = proto3;
    RecordCiInvestigationFinding.typeName = "agent.v1.RecordCiInvestigationFinding";
    RecordCiInvestigationFinding.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "check_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "details_url", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "tldr",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "root_cause", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "failing_signal", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "suggested_next_step", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "diff_relation", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "diff_relation_evidence", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "flake_assessment", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "flake_evidence", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "rerun_available", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "rerun_evidence", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "recommended_action", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "recommended_action_evidence", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "confidence", kind: "scalar", T: 9, opt: true }
    ]);
    RecordCiInvestigationOverall = class _RecordCiInvestigationOverall extends Message {
      constructor(data) {
        super();
        this.summary = "";
        this.themes = [];
        this.checkKeys = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationOverall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationOverall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationOverall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationOverall, a, b2);
      }
    };
    RecordCiInvestigationOverall.runtime = proto3;
    RecordCiInvestigationOverall.typeName = "agent.v1.RecordCiInvestigationOverall";
    RecordCiInvestigationOverall.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "themes", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "recommended_action", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "recommended_action_evidence", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "check_keys", kind: "scalar", T: 9, repeated: true }
    ]);
    RecordCiInvestigationFindingsArgs = class _RecordCiInvestigationFindingsArgs extends Message {
      constructor(data) {
        super();
        this.findings = [];
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsArgs, a, b2);
      }
    };
    RecordCiInvestigationFindingsArgs.runtime = proto3;
    RecordCiInvestigationFindingsArgs.typeName = "agent.v1.RecordCiInvestigationFindingsArgs";
    RecordCiInvestigationFindingsArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "findings", kind: "message", T: RecordCiInvestigationFinding, repeated: true },
      { no: 2, name: "overall", kind: "message", T: RecordCiInvestigationOverall, opt: true },
      {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordCiInvestigationFindingsSuccess = class _RecordCiInvestigationFindingsSuccess extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsSuccess, a, b2);
      }
    };
    RecordCiInvestigationFindingsSuccess.runtime = proto3;
    RecordCiInvestigationFindingsSuccess.typeName = "agent.v1.RecordCiInvestigationFindingsSuccess";
    RecordCiInvestigationFindingsSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordCiInvestigationFindingsError = class _RecordCiInvestigationFindingsError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsError, a, b2);
      }
    };
    RecordCiInvestigationFindingsError.runtime = proto3;
    RecordCiInvestigationFindingsError.typeName = "agent.v1.RecordCiInvestigationFindingsError";
    RecordCiInvestigationFindingsError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordCiInvestigationFindingsResult = class _RecordCiInvestigationFindingsResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsResult, a, b2);
      }
    };
    RecordCiInvestigationFindingsResult.runtime = proto3;
    RecordCiInvestigationFindingsResult.typeName = "agent.v1.RecordCiInvestigationFindingsResult";
    RecordCiInvestigationFindingsResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: RecordCiInvestigationFindingsSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: RecordCiInvestigationFindingsError, oneof: "result" }
    ]);
    RecordCiInvestigationFindingsToolCall = class _RecordCiInvestigationFindingsToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordCiInvestigationFindingsToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordCiInvestigationFindingsToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordCiInvestigationFindingsToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordCiInvestigationFindingsToolCall, a, b2);
      }
    };
    RecordCiInvestigationFindingsToolCall.runtime = proto3;
    RecordCiInvestigationFindingsToolCall.typeName = "agent.v1.RecordCiInvestigationFindingsToolCall";
    RecordCiInvestigationFindingsToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: RecordCiInvestigationFindingsArgs },
      { no: 2, name: "result", kind: "message", T: RecordCiInvestigationFindingsResult }
    ]);
  }
});

