// ../packages/proto/dist/generated/aiserver/v1/agent_startup_trace_pb.js
var AgentStartupTraceEvent, AgentStartupTraceEvent_ContextLink, AgentStartupTraceEvent_SpanStarted, AgentStartupTraceEvent_SpanEnded, AgentStartupTraceEvent_UserAction, AgentStartupTraceEvent_TurnClose;
var init_agent_startup_trace_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/agent_startup_trace_pb.js"() {
    "use strict";
    init_esm();
    AgentStartupTraceEvent = class _AgentStartupTraceEvent extends Message {
      constructor(data) {
        super();
        this.creationTimestampMs = protoInt64.zero;
        this.payload = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStartupTraceEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStartupTraceEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStartupTraceEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStartupTraceEvent, a, b2);
      }
    };
    AgentStartupTraceEvent.runtime = proto3;
    AgentStartupTraceEvent.typeName = "aiserver.v1.AgentStartupTraceEvent";
    AgentStartupTraceEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "creation_timestamp_ms",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 2, name: "span_started", kind: "message", T: AgentStartupTraceEvent_SpanStarted, oneof: "payload" },
      { no: 3, name: "span_ended", kind: "message", T: AgentStartupTraceEvent_SpanEnded, oneof: "payload" },
      { no: 4, name: "user_action", kind: "message", T: AgentStartupTraceEvent_UserAction, oneof: "payload" },
      { no: 5, name: "turn_close", kind: "message", T: AgentStartupTraceEvent_TurnClose, oneof: "payload" },
      { no: 6, name: "context_link", kind: "message", T: AgentStartupTraceEvent_ContextLink, oneof: "payload" }
    ]);
    AgentStartupTraceEvent_ContextLink = class _AgentStartupTraceEvent_ContextLink extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.href = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStartupTraceEvent_ContextLink().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStartupTraceEvent_ContextLink().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStartupTraceEvent_ContextLink().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStartupTraceEvent_ContextLink, a, b2);
      }
    };
    AgentStartupTraceEvent_ContextLink.runtime = proto3;
    AgentStartupTraceEvent_ContextLink.typeName = "aiserver.v1.AgentStartupTraceEvent.ContextLink";
    AgentStartupTraceEvent_ContextLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "href",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentStartupTraceEvent_SpanStarted = class _AgentStartupTraceEvent_SpanStarted extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStartupTraceEvent_SpanStarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStartupTraceEvent_SpanStarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStartupTraceEvent_SpanStarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStartupTraceEvent_SpanStarted, a, b2);
      }
    };
    AgentStartupTraceEvent_SpanStarted.runtime = proto3;
    AgentStartupTraceEvent_SpanStarted.typeName = "aiserver.v1.AgentStartupTraceEvent.SpanStarted";
    AgentStartupTraceEvent_SpanStarted.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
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
      { no: 3, name: "parent_span_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "href", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "temporal_run_id", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "temporal_activity_id", kind: "scalar", T: 9, opt: true }
    ]);
    AgentStartupTraceEvent_SpanEnded = class _AgentStartupTraceEvent_SpanEnded extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStartupTraceEvent_SpanEnded().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStartupTraceEvent_SpanEnded().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStartupTraceEvent_SpanEnded().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStartupTraceEvent_SpanEnded, a, b2);
      }
    };
    AgentStartupTraceEvent_SpanEnded.runtime = proto3;
    AgentStartupTraceEvent_SpanEnded.typeName = "aiserver.v1.AgentStartupTraceEvent.SpanEnded";
    AgentStartupTraceEvent_SpanEnded.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentStartupTraceEvent_UserAction = class _AgentStartupTraceEvent_UserAction extends Message {
      constructor(data) {
        super();
        this.turnIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStartupTraceEvent_UserAction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStartupTraceEvent_UserAction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStartupTraceEvent_UserAction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStartupTraceEvent_UserAction, a, b2);
      }
    };
    AgentStartupTraceEvent_UserAction.runtime = proto3;
    AgentStartupTraceEvent_UserAction.typeName = "aiserver.v1.AgentStartupTraceEvent.UserAction";
    AgentStartupTraceEvent_UserAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "turn_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    AgentStartupTraceEvent_TurnClose = class _AgentStartupTraceEvent_TurnClose extends Message {
      constructor(data) {
        super();
        this.turnIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStartupTraceEvent_TurnClose().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStartupTraceEvent_TurnClose().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStartupTraceEvent_TurnClose().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStartupTraceEvent_TurnClose, a, b2);
      }
    };
    AgentStartupTraceEvent_TurnClose.runtime = proto3;
    AgentStartupTraceEvent_TurnClose.typeName = "aiserver.v1.AgentStartupTraceEvent.TurnClose";
    AgentStartupTraceEvent_TurnClose.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "turn_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
  }
});

