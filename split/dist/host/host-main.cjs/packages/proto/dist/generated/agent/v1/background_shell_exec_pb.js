// ../packages/proto/dist/generated/agent/v1/background_shell_exec_pb.js
var BackgroundShellSpawnArgs, BackgroundShellSpawnResult, BackgroundShellSpawnSuccess, BackgroundShellSpawnError, WriteShellStdinArgs, WriteShellStdinResult, WriteShellStdinSuccess, WriteShellStdinError;
var init_background_shell_exec_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/background_shell_exec_pb.js"() {
    "use strict";
    init_esm();
    init_shell_exec_pb();
    init_sandbox_pb();
    init_utils_pb2();
    BackgroundShellSpawnArgs = class _BackgroundShellSpawnArgs extends Message {
      constructor(data) {
        super();
        this.command = "";
        this.workingDirectory = "";
        this.toolCallId = "";
        this.enableWriteShellStdinTool = false;
        this.skipApproval = false;
        this.adminCommandDenylist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnArgs, a, b2);
      }
    };
    BackgroundShellSpawnArgs.runtime = proto3;
    BackgroundShellSpawnArgs.typeName = "agent.v1.BackgroundShellSpawnArgs";
    BackgroundShellSpawnArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "parsing_result", kind: "message", T: ShellCommandParsingResult },
      { no: 5, name: "sandbox_policy", kind: "message", T: SandboxPolicy, opt: true },
      {
        no: 6,
        name: "enable_write_shell_stdin_tool",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "description", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "classifier_result", kind: "message", T: CommandClassifierResult, opt: true },
      { no: 9, name: "output_notification", kind: "message", T: ShellOutputNotificationConfig, opt: true },
      { no: 10, name: "smart_mode_approval", kind: "message", T: SmartModeApproval, opt: true },
      { no: 11, name: "hook_approval_requirement", kind: "message", T: ShellHookApprovalRequirement, opt: true },
      {
        no: 12,
        name: "skip_approval",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 13, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "admin_command_denylist", kind: "scalar", T: 9, repeated: true }
    ]);
    BackgroundShellSpawnResult = class _BackgroundShellSpawnResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnResult, a, b2);
      }
    };
    BackgroundShellSpawnResult.runtime = proto3;
    BackgroundShellSpawnResult.typeName = "agent.v1.BackgroundShellSpawnResult";
    BackgroundShellSpawnResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: BackgroundShellSpawnSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: BackgroundShellSpawnError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: ShellRejected, oneof: "result" },
      { no: 4, name: "permission_denied", kind: "message", T: ShellPermissionDenied, oneof: "result" },
      { no: 5, name: "sandbox_unsupported", kind: "message", T: ShellSandboxUnsupported, oneof: "result" }
    ]);
    BackgroundShellSpawnSuccess = class _BackgroundShellSpawnSuccess extends Message {
      constructor(data) {
        super();
        this.shellId = 0;
        this.command = "";
        this.workingDirectory = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnSuccess, a, b2);
      }
    };
    BackgroundShellSpawnSuccess.runtime = proto3;
    BackgroundShellSpawnSuccess.typeName = "agent.v1.BackgroundShellSpawnSuccess";
    BackgroundShellSpawnSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "working_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "pid", kind: "scalar", T: 13, opt: true }
    ]);
    BackgroundShellSpawnError = class _BackgroundShellSpawnError extends Message {
      constructor(data) {
        super();
        this.command = "";
        this.workingDirectory = "";
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BackgroundShellSpawnError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BackgroundShellSpawnError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BackgroundShellSpawnError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundShellSpawnError, a, b2);
      }
    };
    BackgroundShellSpawnError.runtime = proto3;
    BackgroundShellSpawnError.typeName = "agent.v1.BackgroundShellSpawnError";
    BackgroundShellSpawnError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "working_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WriteShellStdinArgs = class _WriteShellStdinArgs extends Message {
      constructor(data) {
        super();
        this.shellId = 0;
        this.chars = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinArgs, a, b2);
      }
    };
    WriteShellStdinArgs.runtime = proto3;
    WriteShellStdinArgs.typeName = "agent.v1.WriteShellStdinArgs";
    WriteShellStdinArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "chars",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WriteShellStdinResult = class _WriteShellStdinResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinResult, a, b2);
      }
    };
    WriteShellStdinResult.runtime = proto3;
    WriteShellStdinResult.typeName = "agent.v1.WriteShellStdinResult";
    WriteShellStdinResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: WriteShellStdinSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: WriteShellStdinError, oneof: "result" }
    ]);
    WriteShellStdinSuccess = class _WriteShellStdinSuccess extends Message {
      constructor(data) {
        super();
        this.shellId = 0;
        this.terminalFileLengthBeforeInputWritten = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinSuccess, a, b2);
      }
    };
    WriteShellStdinSuccess.runtime = proto3;
    WriteShellStdinSuccess.typeName = "agent.v1.WriteShellStdinSuccess";
    WriteShellStdinSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "shell_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "terminal_file_length_before_input_written",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    WriteShellStdinError = class _WriteShellStdinError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _WriteShellStdinError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _WriteShellStdinError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _WriteShellStdinError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteShellStdinError, a, b2);
      }
    };
    WriteShellStdinError.runtime = proto3;
    WriteShellStdinError.typeName = "agent.v1.WriteShellStdinError";
    WriteShellStdinError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

