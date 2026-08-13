// ../packages/proto/dist/generated/agent/v1/generate_image_tool_pb.js
var GenerateImageArgs, GenerateImageResult, GenerateImageSuccess, GenerateImageError, GenerateImageToolCall, GenerateImageRequestQuery, GenerateImageRequestResponse, GenerateImageRequestResponse_Approved, GenerateImageRequestResponse_Rejected;
var init_generate_image_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/generate_image_tool_pb.js"() {
    "use strict";
    init_esm();
    GenerateImageArgs = class _GenerateImageArgs extends Message {
      constructor(data) {
        super();
        this.description = "";
        this.referenceImagePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageArgs, a, b2);
      }
    };
    GenerateImageArgs.runtime = proto3;
    GenerateImageArgs.typeName = "agent.v1.GenerateImageArgs";
    GenerateImageArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "file_path", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "reference_image_paths", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "aspect_ratio", kind: "scalar", T: 9, opt: true }
    ]);
    GenerateImageResult = class _GenerateImageResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageResult, a, b2);
      }
    };
    GenerateImageResult.runtime = proto3;
    GenerateImageResult.typeName = "agent.v1.GenerateImageResult";
    GenerateImageResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: GenerateImageSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: GenerateImageError, oneof: "result" }
    ]);
    GenerateImageSuccess = class _GenerateImageSuccess extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        this.imageData = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageSuccess, a, b2);
      }
    };
    GenerateImageSuccess.runtime = proto3;
    GenerateImageSuccess.typeName = "agent.v1.GenerateImageSuccess";
    GenerateImageSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "image_data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GenerateImageError = class _GenerateImageError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageError, a, b2);
      }
    };
    GenerateImageError.runtime = proto3;
    GenerateImageError.typeName = "agent.v1.GenerateImageError";
    GenerateImageError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GenerateImageToolCall = class _GenerateImageToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageToolCall, a, b2);
      }
    };
    GenerateImageToolCall.runtime = proto3;
    GenerateImageToolCall.typeName = "agent.v1.GenerateImageToolCall";
    GenerateImageToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: GenerateImageArgs },
      { no: 2, name: "result", kind: "message", T: GenerateImageResult }
    ]);
    GenerateImageRequestQuery = class _GenerateImageRequestQuery extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestQuery, a, b2);
      }
    };
    GenerateImageRequestQuery.runtime = proto3;
    GenerateImageRequestQuery.typeName = "agent.v1.GenerateImageRequestQuery";
    GenerateImageRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: GenerateImageArgs },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GenerateImageRequestResponse = class _GenerateImageRequestResponse extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestResponse, a, b2);
      }
    };
    GenerateImageRequestResponse.runtime = proto3;
    GenerateImageRequestResponse.typeName = "agent.v1.GenerateImageRequestResponse";
    GenerateImageRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "approved", kind: "message", T: GenerateImageRequestResponse_Approved, oneof: "result" },
      { no: 2, name: "rejected", kind: "message", T: GenerateImageRequestResponse_Rejected, oneof: "result" }
    ]);
    GenerateImageRequestResponse_Approved = class _GenerateImageRequestResponse_Approved extends Message {
      constructor(data) {
        super();
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestResponse_Approved().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestResponse_Approved().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestResponse_Approved().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestResponse_Approved, a, b2);
      }
    };
    GenerateImageRequestResponse_Approved.runtime = proto3;
    GenerateImageRequestResponse_Approved.typeName = "agent.v1.GenerateImageRequestResponse.Approved";
    GenerateImageRequestResponse_Approved.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GenerateImageRequestResponse_Rejected = class _GenerateImageRequestResponse_Rejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GenerateImageRequestResponse_Rejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GenerateImageRequestResponse_Rejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GenerateImageRequestResponse_Rejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GenerateImageRequestResponse_Rejected, a, b2);
      }
    };
    GenerateImageRequestResponse_Rejected.runtime = proto3;
    GenerateImageRequestResponse_Rejected.typeName = "agent.v1.GenerateImageRequestResponse.Rejected";
    GenerateImageRequestResponse_Rejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

