// ../packages/proto/dist/generated/agent/v1/update_pr_code_tour_tool_pb.js
var UpdatePrCodeTourExecutionMode, UpdatePrCodeTourArgs, UpdatePrCodeTourResult, UpdatePrCodeTourSuccess, UpdatePrCodeTourError, UpdatePrCodeTourToolCall;
var init_update_pr_code_tour_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/update_pr_code_tour_tool_pb.js"() {
    "use strict";
    init_esm();
    (function(UpdatePrCodeTourExecutionMode2) {
      UpdatePrCodeTourExecutionMode2[UpdatePrCodeTourExecutionMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      UpdatePrCodeTourExecutionMode2[UpdatePrCodeTourExecutionMode2["SERVER_SCHEDULED"] = 1] = "SERVER_SCHEDULED";
      UpdatePrCodeTourExecutionMode2[UpdatePrCodeTourExecutionMode2["CLIENT_REQUIRED"] = 2] = "CLIENT_REQUIRED";
      UpdatePrCodeTourExecutionMode2[UpdatePrCodeTourExecutionMode2["SKIPPED"] = 3] = "SKIPPED";
    })(UpdatePrCodeTourExecutionMode || (UpdatePrCodeTourExecutionMode = {}));
    proto3.util.setEnumType(UpdatePrCodeTourExecutionMode, "agent.v1.UpdatePrCodeTourExecutionMode", [
      { no: 0, name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_UNSPECIFIED" },
      { no: 1, name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_SERVER_SCHEDULED" },
      { no: 2, name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_CLIENT_REQUIRED" },
      { no: 3, name: "UPDATE_PR_CODE_TOUR_EXECUTION_MODE_SKIPPED" }
    ]);
    UpdatePrCodeTourArgs = class _UpdatePrCodeTourArgs extends Message {
      constructor(data) {
        super();
        this.feedback = "";
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourArgs, a, b2);
      }
    };
    UpdatePrCodeTourArgs.runtime = proto3;
    UpdatePrCodeTourArgs.typeName = "agent.v1.UpdatePrCodeTourArgs";
    UpdatePrCodeTourArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "feedback",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdatePrCodeTourResult = class _UpdatePrCodeTourResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourResult, a, b2);
      }
    };
    UpdatePrCodeTourResult.runtime = proto3;
    UpdatePrCodeTourResult.typeName = "agent.v1.UpdatePrCodeTourResult";
    UpdatePrCodeTourResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: UpdatePrCodeTourSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: UpdatePrCodeTourError, oneof: "result" }
    ]);
    UpdatePrCodeTourSuccess = class _UpdatePrCodeTourSuccess extends Message {
      constructor(data) {
        super();
        this.revisionId = "";
        this.message = "";
        this.executionMode = UpdatePrCodeTourExecutionMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourSuccess, a, b2);
      }
    };
    UpdatePrCodeTourSuccess.runtime = proto3;
    UpdatePrCodeTourSuccess.typeName = "agent.v1.UpdatePrCodeTourSuccess";
    UpdatePrCodeTourSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "revision_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "execution_mode", kind: "enum", T: proto3.getEnumType(UpdatePrCodeTourExecutionMode) }
    ]);
    UpdatePrCodeTourError = class _UpdatePrCodeTourError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourError, a, b2);
      }
    };
    UpdatePrCodeTourError.runtime = proto3;
    UpdatePrCodeTourError.typeName = "agent.v1.UpdatePrCodeTourError";
    UpdatePrCodeTourError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdatePrCodeTourToolCall = class _UpdatePrCodeTourToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrCodeTourToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrCodeTourToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrCodeTourToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrCodeTourToolCall, a, b2);
      }
    };
    UpdatePrCodeTourToolCall.runtime = proto3;
    UpdatePrCodeTourToolCall.typeName = "agent.v1.UpdatePrCodeTourToolCall";
    UpdatePrCodeTourToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: UpdatePrCodeTourArgs },
      { no: 2, name: "result", kind: "message", T: UpdatePrCodeTourResult }
    ]);
  }
});

