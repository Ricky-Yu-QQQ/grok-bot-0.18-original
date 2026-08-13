// ../packages/proto/dist/generated/agent/v1/blame_by_file_path_tool_pb.js
var BlameByFilePathArgs, BlameByFilePathSuccess, BlameByFilePathError, BlameByFilePathResult, BlameByFilePathToolCall;
var init_blame_by_file_path_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/blame_by_file_path_tool_pb.js"() {
    "use strict";
    init_esm();
    BlameByFilePathArgs = class _BlameByFilePathArgs extends Message {
      constructor(data) {
        super();
        this.filePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathArgs, a, b2);
      }
    };
    BlameByFilePathArgs.runtime = proto3;
    BlameByFilePathArgs.typeName = "agent.v1.BlameByFilePathArgs";
    BlameByFilePathArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "start_line", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "end_line", kind: "scalar", T: 5, opt: true }
    ]);
    BlameByFilePathSuccess = class _BlameByFilePathSuccess extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathSuccess, a, b2);
      }
    };
    BlameByFilePathSuccess.runtime = proto3;
    BlameByFilePathSuccess.typeName = "agent.v1.BlameByFilePathSuccess";
    BlameByFilePathSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BlameByFilePathError = class _BlameByFilePathError extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathError, a, b2);
      }
    };
    BlameByFilePathError.runtime = proto3;
    BlameByFilePathError.typeName = "agent.v1.BlameByFilePathError";
    BlameByFilePathError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BlameByFilePathResult = class _BlameByFilePathResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathResult, a, b2);
      }
    };
    BlameByFilePathResult.runtime = proto3;
    BlameByFilePathResult.typeName = "agent.v1.BlameByFilePathResult";
    BlameByFilePathResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: BlameByFilePathSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: BlameByFilePathError, oneof: "result" }
    ]);
    BlameByFilePathToolCall = class _BlameByFilePathToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BlameByFilePathToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BlameByFilePathToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BlameByFilePathToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlameByFilePathToolCall, a, b2);
      }
    };
    BlameByFilePathToolCall.runtime = proto3;
    BlameByFilePathToolCall.typeName = "agent.v1.BlameByFilePathToolCall";
    BlameByFilePathToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: BlameByFilePathArgs },
      { no: 2, name: "result", kind: "message", T: BlameByFilePathResult }
    ]);
  }
});

