// ../packages/proto/dist/generated/aiserver/v1/interface_agent_pb.js
var InterfaceAgentClientState, InterfaceAgentStatus, InterfaceAgentStatus_Status;
var init_interface_agent_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/interface_agent_pb.js"() {
    "use strict";
    init_esm();
    InterfaceAgentClientState = class _InterfaceAgentClientState extends Message {
      constructor(data) {
        super();
        this.interfaceRelativeWorkspacePath = "";
        this.interfaceLines = [];
        this.testLines = [];
        this.implementationLines = [];
        this.language = "";
        this.testingFramework = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InterfaceAgentClientState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InterfaceAgentClientState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InterfaceAgentClientState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentClientState, a, b2);
      }
    };
    InterfaceAgentClientState.runtime = proto3;
    InterfaceAgentClientState.typeName = "aiserver.v1.InterfaceAgentClientState";
    InterfaceAgentClientState.fields = proto3.util.newFieldList(() => [
      {
        no: 3,
        name: "interface_relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "interface_lines", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "test_relative_workspace_path", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "test_lines", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "implementation_relative_workspace_path", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "implementation_lines", kind: "scalar", T: 9, repeated: true },
      {
        no: 8,
        name: "language",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "testing_framework",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InterfaceAgentStatus = class _InterfaceAgentStatus extends Message {
      constructor(data) {
        super();
        this.validateConfiguration = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.stubNewFunction = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.verifySpec = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.writeTestPlan = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.writeTests = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.writeImplementation = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.implementNewFunction = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.runTests = InterfaceAgentStatus_Status.UNSPECIFIED;
        this.validateConfigurationMessage = "";
        this.stubNewFunctionMessage = "";
        this.verifySpecMessage = "";
        this.writeTestPlanMessage = "";
        this.writeTestsMessage = "";
        this.writeImplementationMessage = "";
        this.implementNewFunctionMessage = "";
        this.runTestsMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InterfaceAgentStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InterfaceAgentStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InterfaceAgentStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InterfaceAgentStatus, a, b2);
      }
    };
    InterfaceAgentStatus.runtime = proto3;
    InterfaceAgentStatus.typeName = "aiserver.v1.InterfaceAgentStatus";
    InterfaceAgentStatus.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "validate_configuration", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 2, name: "stub_new_function", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 3, name: "verify_spec", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 15, name: "write_test_plan", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 4, name: "write_tests", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 5, name: "write_implementation", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 6, name: "implement_new_function", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      { no: 7, name: "run_tests", kind: "enum", T: proto3.getEnumType(InterfaceAgentStatus_Status) },
      {
        no: 8,
        name: "validate_configuration_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "stub_new_function_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "verify_spec_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 16,
        name: "write_test_plan_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 11,
        name: "write_tests_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 12,
        name: "write_implementation_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 13,
        name: "implement_new_function_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 14,
        name: "run_tests_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    (function(InterfaceAgentStatus_Status2) {
      InterfaceAgentStatus_Status2[InterfaceAgentStatus_Status2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      InterfaceAgentStatus_Status2[InterfaceAgentStatus_Status2["WAITING"] = 1] = "WAITING";
      InterfaceAgentStatus_Status2[InterfaceAgentStatus_Status2["RUNNING"] = 2] = "RUNNING";
      InterfaceAgentStatus_Status2[InterfaceAgentStatus_Status2["SUCCESS"] = 3] = "SUCCESS";
      InterfaceAgentStatus_Status2[InterfaceAgentStatus_Status2["FAILURE"] = 4] = "FAILURE";
    })(InterfaceAgentStatus_Status || (InterfaceAgentStatus_Status = {}));
    proto3.util.setEnumType(InterfaceAgentStatus_Status, "aiserver.v1.InterfaceAgentStatus.Status", [
      { no: 0, name: "STATUS_UNSPECIFIED" },
      { no: 1, name: "STATUS_WAITING" },
      { no: 2, name: "STATUS_RUNNING" },
      { no: 3, name: "STATUS_SUCCESS" },
      { no: 4, name: "STATUS_FAILURE" }
    ]);
  }
});

