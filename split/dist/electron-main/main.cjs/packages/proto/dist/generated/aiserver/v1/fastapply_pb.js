// ../packages/proto/dist/generated/aiserver/v1/fastapply_pb.js
var EditFate, FastApplySource, ReportEditFateRequest, ReportEditFateResponse, WarmApplyRequest, WarmApplyResponse;
var init_fastapply_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/fastapply_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    init_chat_pb();
    (function(EditFate2) {
      EditFate2[EditFate2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EditFate2[EditFate2["ACCEPTED"] = 1] = "ACCEPTED";
      EditFate2[EditFate2["REJECTED"] = 2] = "REJECTED";
      EditFate2[EditFate2["PARTIALLY_ACCEPTED"] = 3] = "PARTIALLY_ACCEPTED";
    })(EditFate || (EditFate = {}));
    proto3.util.setEnumType(EditFate, "aiserver.v1.EditFate", [
      { no: 0, name: "EDIT_FATE_UNSPECIFIED" },
      { no: 1, name: "EDIT_FATE_ACCEPTED" },
      { no: 2, name: "EDIT_FATE_REJECTED" },
      { no: 3, name: "EDIT_FATE_PARTIALLY_ACCEPTED" }
    ]);
    (function(FastApplySource2) {
      FastApplySource2[FastApplySource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      FastApplySource2[FastApplySource2["COMPOSER"] = 1] = "COMPOSER";
      FastApplySource2[FastApplySource2["CLICKED_APPLY"] = 2] = "CLICKED_APPLY";
      FastApplySource2[FastApplySource2["CACHED_APPLY"] = 3] = "CACHED_APPLY";
      FastApplySource2[FastApplySource2["COMPOSER_AGENT"] = 4] = "COMPOSER_AGENT";
    })(FastApplySource || (FastApplySource = {}));
    proto3.util.setEnumType(FastApplySource, "aiserver.v1.FastApplySource", [
      { no: 0, name: "FAST_APPLY_SOURCE_UNSPECIFIED" },
      { no: 1, name: "FAST_APPLY_SOURCE_COMPOSER" },
      { no: 2, name: "FAST_APPLY_SOURCE_CLICKED_APPLY" },
      { no: 3, name: "FAST_APPLY_SOURCE_CACHED_APPLY" },
      { no: 4, name: "FAST_APPLY_SOURCE_COMPOSER_AGENT" }
    ]);
    ReportEditFateRequest = class _ReportEditFateRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportEditFateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportEditFateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportEditFateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportEditFateRequest, a, b2);
      }
    };
    ReportEditFateRequest.runtime = proto3;
    ReportEditFateRequest.typeName = "aiserver.v1.ReportEditFateRequest";
    ReportEditFateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "fate", kind: "enum", T: proto3.getEnumType(EditFate), opt: true },
      { no: 3, name: "num_accepted_partial_diffs", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "num_rejected_partial_diffs", kind: "scalar", T: 5, opt: true }
    ]);
    ReportEditFateResponse = class _ReportEditFateResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReportEditFateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReportEditFateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReportEditFateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReportEditFateResponse, a, b2);
      }
    };
    ReportEditFateResponse.runtime = proto3;
    ReportEditFateResponse.typeName = "aiserver.v1.ReportEditFateResponse";
    ReportEditFateResponse.fields = proto3.util.newFieldList(() => []);
    WarmApplyRequest = class _WarmApplyRequest extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        this.source = FastApplySource.UNSPECIFIED;
        this.willingToPayExtraForSpeed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmApplyRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmApplyRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmApplyRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmApplyRequest, a, b2);
      }
    };
    WarmApplyRequest.runtime = proto3;
    WarmApplyRequest.typeName = "aiserver.v1.WarmApplyRequest";
    WarmApplyRequest.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "current_file", kind: "message", T: CurrentFileInfo },
      { no: 3, name: "conversation", kind: "message", T: ConversationMessage, repeated: true },
      { no: 4, name: "explicit_context", kind: "message", T: ExplicitContext },
      { no: 5, name: "source", kind: "enum", T: proto3.getEnumType(FastApplySource) },
      {
        no: 6,
        name: "willing_to_pay_extra_for_speed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    WarmApplyResponse = class _WarmApplyResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmApplyResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmApplyResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmApplyResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmApplyResponse, a, b2);
      }
    };
    WarmApplyResponse.runtime = proto3;
    WarmApplyResponse.typeName = "aiserver.v1.WarmApplyResponse";
    WarmApplyResponse.fields = proto3.util.newFieldList(() => []);
  }
});

