// ../packages/proto/dist/generated/agent/v1/coordinator_tools_pb.js
var GetAgentStatusArgs, GetAgentStatusWorker, GetAgentStatusSuccess, GetAgentStatusError, GetAgentStatusResult, GetAgentStatusToolCall, SendToAgentArgs, SendToAgentSuccess, SendToAgentError, SendToAgentResult, SendToAgentToolCall, ReadAgentTranscriptArgs, ReadAgentTranscriptSuccess, ReadAgentTranscriptError, ReadAgentTranscriptResult, ReadAgentTranscriptToolCall, CreateAgentArgs, CreateAgentSuccess, CreateAgentError, CreateAgentResult, CreateAgentToolCall, StopAgentArgs, StopAgentSuccess, StopAgentError, StopAgentResult, StopAgentToolCall;
var init_coordinator_tools_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/coordinator_tools_pb.js"() {
    "use strict";
    init_esm();
    GetAgentStatusArgs = class _GetAgentStatusArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusArgs, a, b2);
      }
    };
    GetAgentStatusArgs.runtime = proto3;
    GetAgentStatusArgs.typeName = "agent.v1.GetAgentStatusArgs";
    GetAgentStatusArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "agent_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    GetAgentStatusWorker = class _GetAgentStatusWorker extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.name = "";
        this.lifecycle = "";
        this.turnInFlight = false;
        this.lastTerminalTurnStatus = "";
        this.prUrl = "";
        this.lastActivityAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusWorker().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusWorker().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusWorker().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusWorker, a, b2);
      }
    };
    GetAgentStatusWorker.runtime = proto3;
    GetAgentStatusWorker.typeName = "agent.v1.GetAgentStatusWorker";
    GetAgentStatusWorker.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "lifecycle",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "turn_in_flight",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "last_terminal_turn_status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "last_activity_at_ms",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    GetAgentStatusSuccess = class _GetAgentStatusSuccess extends Message {
      constructor(data) {
        super();
        this.workers = [];
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusSuccess, a, b2);
      }
    };
    GetAgentStatusSuccess.runtime = proto3;
    GetAgentStatusSuccess.typeName = "agent.v1.GetAgentStatusSuccess";
    GetAgentStatusSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "workers", kind: "message", T: GetAgentStatusWorker, repeated: true },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetAgentStatusError = class _GetAgentStatusError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusError, a, b2);
      }
    };
    GetAgentStatusError.runtime = proto3;
    GetAgentStatusError.typeName = "agent.v1.GetAgentStatusError";
    GetAgentStatusError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetAgentStatusResult = class _GetAgentStatusResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusResult, a, b2);
      }
    };
    GetAgentStatusResult.runtime = proto3;
    GetAgentStatusResult.typeName = "agent.v1.GetAgentStatusResult";
    GetAgentStatusResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: GetAgentStatusSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: GetAgentStatusError, oneof: "result" }
    ]);
    GetAgentStatusToolCall = class _GetAgentStatusToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetAgentStatusToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetAgentStatusToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetAgentStatusToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStatusToolCall, a, b2);
      }
    };
    GetAgentStatusToolCall.runtime = proto3;
    GetAgentStatusToolCall.typeName = "agent.v1.GetAgentStatusToolCall";
    GetAgentStatusToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: GetAgentStatusArgs },
      { no: 2, name: "result", kind: "message", T: GetAgentStatusResult }
    ]);
    SendToAgentArgs = class _SendToAgentArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentId = "";
        this.message = "";
        this.delivery = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentArgs, a, b2);
      }
    };
    SendToAgentArgs.runtime = proto3;
    SendToAgentArgs.typeName = "agent.v1.SendToAgentArgs";
    SendToAgentArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "delivery",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendToAgentSuccess = class _SendToAgentSuccess extends Message {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.deliveredAs = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentSuccess, a, b2);
      }
    };
    SendToAgentSuccess.runtime = proto3;
    SendToAgentSuccess.typeName = "agent.v1.SendToAgentSuccess";
    SendToAgentSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "delivered_as",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendToAgentError = class _SendToAgentError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentError, a, b2);
      }
    };
    SendToAgentError.runtime = proto3;
    SendToAgentError.typeName = "agent.v1.SendToAgentError";
    SendToAgentError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SendToAgentResult = class _SendToAgentResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentResult, a, b2);
      }
    };
    SendToAgentResult.runtime = proto3;
    SendToAgentResult.typeName = "agent.v1.SendToAgentResult";
    SendToAgentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: SendToAgentSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: SendToAgentError, oneof: "result" }
    ]);
    SendToAgentToolCall = class _SendToAgentToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SendToAgentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SendToAgentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SendToAgentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SendToAgentToolCall, a, b2);
      }
    };
    SendToAgentToolCall.runtime = proto3;
    SendToAgentToolCall.typeName = "agent.v1.SendToAgentToolCall";
    SendToAgentToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: SendToAgentArgs },
      { no: 2, name: "result", kind: "message", T: SendToAgentResult }
    ]);
    ReadAgentTranscriptArgs = class _ReadAgentTranscriptArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentId = "";
        this.mode = "";
        this.maxTurns = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptArgs, a, b2);
      }
    };
    ReadAgentTranscriptArgs.runtime = proto3;
    ReadAgentTranscriptArgs.typeName = "agent.v1.ReadAgentTranscriptArgs";
    ReadAgentTranscriptArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "mode",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "max_turns",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    ReadAgentTranscriptSuccess = class _ReadAgentTranscriptSuccess extends Message {
      constructor(data) {
        super();
        this.transcript = "";
        this.truncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptSuccess, a, b2);
      }
    };
    ReadAgentTranscriptSuccess.runtime = proto3;
    ReadAgentTranscriptSuccess.typeName = "agent.v1.ReadAgentTranscriptSuccess";
    ReadAgentTranscriptSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "transcript",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ReadAgentTranscriptError = class _ReadAgentTranscriptError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptError, a, b2);
      }
    };
    ReadAgentTranscriptError.runtime = proto3;
    ReadAgentTranscriptError.typeName = "agent.v1.ReadAgentTranscriptError";
    ReadAgentTranscriptError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadAgentTranscriptResult = class _ReadAgentTranscriptResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptResult, a, b2);
      }
    };
    ReadAgentTranscriptResult.runtime = proto3;
    ReadAgentTranscriptResult.typeName = "agent.v1.ReadAgentTranscriptResult";
    ReadAgentTranscriptResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: ReadAgentTranscriptSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: ReadAgentTranscriptError, oneof: "result" }
    ]);
    ReadAgentTranscriptToolCall = class _ReadAgentTranscriptToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ReadAgentTranscriptToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ReadAgentTranscriptToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ReadAgentTranscriptToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentTranscriptToolCall, a, b2);
      }
    };
    ReadAgentTranscriptToolCall.runtime = proto3;
    ReadAgentTranscriptToolCall.typeName = "agent.v1.ReadAgentTranscriptToolCall";
    ReadAgentTranscriptToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: ReadAgentTranscriptArgs },
      { no: 2, name: "result", kind: "message", T: ReadAgentTranscriptResult }
    ]);
    CreateAgentArgs = class _CreateAgentArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.prompt = "";
        this.labels = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentArgs, a, b2);
      }
    };
    CreateAgentArgs.runtime = proto3;
    CreateAgentArgs.typeName = "agent.v1.CreateAgentArgs";
    CreateAgentArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "model", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "machine_type", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "worker_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "pool", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "labels", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 10, name: "environment_build_id", kind: "scalar", T: 9, opt: true }
    ]);
    CreateAgentSuccess = class _CreateAgentSuccess extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentSuccess, a, b2);
      }
    };
    CreateAgentSuccess.runtime = proto3;
    CreateAgentSuccess.typeName = "agent.v1.CreateAgentSuccess";
    CreateAgentSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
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
      }
    ]);
    CreateAgentError = class _CreateAgentError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentError, a, b2);
      }
    };
    CreateAgentError.runtime = proto3;
    CreateAgentError.typeName = "agent.v1.CreateAgentError";
    CreateAgentError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CreateAgentResult = class _CreateAgentResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentResult, a, b2);
      }
    };
    CreateAgentResult.runtime = proto3;
    CreateAgentResult.typeName = "agent.v1.CreateAgentResult";
    CreateAgentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: CreateAgentSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: CreateAgentError, oneof: "result" }
    ]);
    CreateAgentToolCall = class _CreateAgentToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreateAgentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreateAgentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreateAgentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentToolCall, a, b2);
      }
    };
    CreateAgentToolCall.runtime = proto3;
    CreateAgentToolCall.typeName = "agent.v1.CreateAgentToolCall";
    CreateAgentToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: CreateAgentArgs },
      { no: 2, name: "result", kind: "message", T: CreateAgentResult }
    ]);
    StopAgentArgs = class _StopAgentArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentArgs, a, b2);
      }
    };
    StopAgentArgs.runtime = proto3;
    StopAgentArgs.typeName = "agent.v1.StopAgentArgs";
    StopAgentArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StopAgentSuccess = class _StopAgentSuccess extends Message {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentSuccess, a, b2);
      }
    };
    StopAgentSuccess.runtime = proto3;
    StopAgentSuccess.typeName = "agent.v1.StopAgentSuccess";
    StopAgentSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_bc_id",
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
      }
    ]);
    StopAgentError = class _StopAgentError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentError, a, b2);
      }
    };
    StopAgentError.runtime = proto3;
    StopAgentError.typeName = "agent.v1.StopAgentError";
    StopAgentError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StopAgentResult = class _StopAgentResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentResult, a, b2);
      }
    };
    StopAgentResult.runtime = proto3;
    StopAgentResult.typeName = "agent.v1.StopAgentResult";
    StopAgentResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: StopAgentSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: StopAgentError, oneof: "result" }
    ]);
    StopAgentToolCall = class _StopAgentToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _StopAgentToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StopAgentToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StopAgentToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopAgentToolCall, a, b2);
      }
    };
    StopAgentToolCall.runtime = proto3;
    StopAgentToolCall.typeName = "agent.v1.StopAgentToolCall";
    StopAgentToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: StopAgentArgs },
      { no: 2, name: "result", kind: "message", T: StopAgentResult }
    ]);
  }
});

