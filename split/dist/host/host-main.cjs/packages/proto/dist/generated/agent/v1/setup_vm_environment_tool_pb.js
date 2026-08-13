// ../packages/proto/dist/generated/agent/v1/setup_vm_environment_tool_pb.js
var SetupVmEnvironmentArgs, SetupVmEnvironmentResult, SetupVmEnvironmentSuccess, SetupVmEnvironmentToolCall;
var init_setup_vm_environment_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/setup_vm_environment_tool_pb.js"() {
    "use strict";
    init_esm();
    SetupVmEnvironmentArgs = class _SetupVmEnvironmentArgs extends Message {
      constructor(data) {
        super();
        this.installCommand = "";
        this.startCommand = "";
        this.dockerfileContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentArgs, a, b2);
      }
    };
    SetupVmEnvironmentArgs.runtime = proto3;
    SetupVmEnvironmentArgs.typeName = "agent.v1.SetupVmEnvironmentArgs";
    SetupVmEnvironmentArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "install_command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "dockerfile_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SetupVmEnvironmentResult = class _SetupVmEnvironmentResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentResult, a, b2);
      }
    };
    SetupVmEnvironmentResult.runtime = proto3;
    SetupVmEnvironmentResult.typeName = "agent.v1.SetupVmEnvironmentResult";
    SetupVmEnvironmentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SetupVmEnvironmentSuccess, oneof: "result" }
    ]);
    SetupVmEnvironmentSuccess = class _SetupVmEnvironmentSuccess extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentSuccess, a, b2);
      }
    };
    SetupVmEnvironmentSuccess.runtime = proto3;
    SetupVmEnvironmentSuccess.typeName = "agent.v1.SetupVmEnvironmentSuccess";
    SetupVmEnvironmentSuccess.fields = proto3.util.newFieldList(() => []);
    SetupVmEnvironmentToolCall = class _SetupVmEnvironmentToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetupVmEnvironmentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetupVmEnvironmentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetupVmEnvironmentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetupVmEnvironmentToolCall, a, b2);
      }
    };
    SetupVmEnvironmentToolCall.runtime = proto3;
    SetupVmEnvironmentToolCall.typeName = "agent.v1.SetupVmEnvironmentToolCall";
    SetupVmEnvironmentToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SetupVmEnvironmentArgs },
      { no: 2, name: "result", kind: "message", T: SetupVmEnvironmentResult }
    ]);
  }
});

