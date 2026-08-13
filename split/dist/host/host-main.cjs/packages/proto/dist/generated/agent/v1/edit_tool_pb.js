// ../packages/proto/dist/generated/agent/v1/edit_tool_pb.js
var EditArgs, EditResult, EditSuccess, EditFileNotFound, EditReadPermissionDenied, EditWritePermissionDenied, EditRejected, EditError, EditToolCall, EditToolCallDelta;
var init_edit_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/edit_tool_pb.js"() {
    "use strict";
    init_esm();
    EditArgs = class _EditArgs extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditArgs, a, b2);
      }
    };
    EditArgs.runtime = proto3;
    EditArgs.typeName = "agent.v1.EditArgs";
    EditArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "stream_content", kind: "scalar", T: 9, opt: true }
    ]);
    EditResult = class _EditResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditResult, a, b2);
      }
    };
    EditResult.runtime = proto3;
    EditResult.typeName = "agent.v1.EditResult";
    EditResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: EditSuccess, oneof: "result" },
      { no: 2, name: "file_not_found", kind: "message", T: EditFileNotFound, oneof: "result" },
      { no: 3, name: "read_permission_denied", kind: "message", T: EditReadPermissionDenied, oneof: "result" },
      { no: 4, name: "write_permission_denied", kind: "message", T: EditWritePermissionDenied, oneof: "result" },
      { no: 6, name: "rejected", kind: "message", T: EditRejected, oneof: "result" },
      { no: 7, name: "error", kind: "message", T: EditError, oneof: "result" }
    ]);
    EditSuccess = class _EditSuccess extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.afterFullFileContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditSuccess, a, b2);
      }
    };
    EditSuccess.runtime = proto3;
    EditSuccess.typeName = "agent.v1.EditSuccess";
    EditSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "lines_added", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "lines_removed", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "diff_string", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "before_full_file_content", kind: "scalar", T: 9, opt: true },
      {
        no: 7,
        name: "after_full_file_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "message", kind: "scalar", T: 9, opt: true }
    ]);
    EditFileNotFound = class _EditFileNotFound extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditFileNotFound().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditFileNotFound().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditFileNotFound().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditFileNotFound, a, b2);
      }
    };
    EditFileNotFound.runtime = proto3;
    EditFileNotFound.typeName = "agent.v1.EditFileNotFound";
    EditFileNotFound.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditReadPermissionDenied = class _EditReadPermissionDenied extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditReadPermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditReadPermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditReadPermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditReadPermissionDenied, a, b2);
      }
    };
    EditReadPermissionDenied.runtime = proto3;
    EditReadPermissionDenied.typeName = "agent.v1.EditReadPermissionDenied";
    EditReadPermissionDenied.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditWritePermissionDenied = class _EditWritePermissionDenied extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        this.isReadonly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditWritePermissionDenied().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditWritePermissionDenied().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditWritePermissionDenied().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditWritePermissionDenied, a, b2);
      }
    };
    EditWritePermissionDenied.runtime = proto3;
    EditWritePermissionDenied.typeName = "agent.v1.EditWritePermissionDenied";
    EditWritePermissionDenied.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_readonly",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    EditRejected = class _EditRejected extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditRejected, a, b2);
      }
    };
    EditRejected.runtime = proto3;
    EditRejected.typeName = "agent.v1.EditRejected";
    EditRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EditError = class _EditError extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditError, a, b2);
      }
    };
    EditError.runtime = proto3;
    EditError.typeName = "agent.v1.EditError";
    EditError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "model_visible_error", kind: "scalar", T: 9, opt: true }
    ]);
    EditToolCall = class _EditToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditToolCall, a, b2);
      }
    };
    EditToolCall.runtime = proto3;
    EditToolCall.typeName = "agent.v1.EditToolCall";
    EditToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: EditArgs },
      { no: 2, name: "result", kind: "message", T: EditResult }
    ]);
    EditToolCallDelta = class _EditToolCallDelta extends Message {
      constructor(data) {
        super();
        this.streamContentDelta = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _EditToolCallDelta().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _EditToolCallDelta().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _EditToolCallDelta().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EditToolCallDelta, a, b2);
      }
    };
    EditToolCallDelta.runtime = proto3;
    EditToolCallDelta.typeName = "agent.v1.EditToolCallDelta";
    EditToolCallDelta.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "stream_content_delta",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

