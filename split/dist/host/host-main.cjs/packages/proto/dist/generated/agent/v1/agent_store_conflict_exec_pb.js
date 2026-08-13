// ../packages/proto/dist/generated/agent/v1/agent_store_conflict_exec_pb.js
var AgentStoreConflictCursor, AgentStoreConflictArgs, AgentStoreConflictEvent, AgentStoreConflictResult, AgentStoreConflictSuccess, AgentStoreConflictError;
var init_agent_store_conflict_exec_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/agent_store_conflict_exec_pb.js"() {
    "use strict";
    init_esm();
    AgentStoreConflictCursor = class _AgentStoreConflictCursor extends Message {
      constructor(data) {
        super();
        this.journalEpoch = "";
        this.seq = protoInt64.zero;
        this.lastEventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictCursor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictCursor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictCursor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictCursor, a, b2);
      }
    };
    AgentStoreConflictCursor.runtime = proto3;
    AgentStoreConflictCursor.typeName = "agent.v1.AgentStoreConflictCursor";
    AgentStoreConflictCursor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "journal_epoch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "seq",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "last_event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentStoreConflictArgs = class _AgentStoreConflictArgs extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictArgs, a, b2);
      }
    };
    AgentStoreConflictArgs.runtime = proto3;
    AgentStoreConflictArgs.typeName = "agent.v1.AgentStoreConflictArgs";
    AgentStoreConflictArgs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cursor", kind: "message", T: AgentStoreConflictCursor, opt: true },
      { no: 2, name: "advance", kind: "scalar", T: 8, opt: true }
    ]);
    AgentStoreConflictEvent = class _AgentStoreConflictEvent extends Message {
      constructor(data) {
        super();
        this.v = 0;
        this.eventId = "";
        this.journalEpoch = "";
        this.seq = protoInt64.zero;
        this.tsMs = protoInt64.zero;
        this.kind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictEvent, a, b2);
      }
    };
    AgentStoreConflictEvent.runtime = proto3;
    AgentStoreConflictEvent.typeName = "agent.v1.AgentStoreConflictEvent";
    AgentStoreConflictEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "v",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "journal_epoch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "seq",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 5,
        name: "ts_ms",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 6,
        name: "kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "store_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "original_rel_path", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "conflict_rel_path", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "original_abs_path", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "conflict_abs_path", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "preserved_bytes", kind: "scalar", T: 4, opt: true }
    ]);
    AgentStoreConflictResult = class _AgentStoreConflictResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictResult, a, b2);
      }
    };
    AgentStoreConflictResult.runtime = proto3;
    AgentStoreConflictResult.typeName = "agent.v1.AgentStoreConflictResult";
    AgentStoreConflictResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: AgentStoreConflictSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: AgentStoreConflictError, oneof: "result" }
    ]);
    AgentStoreConflictSuccess = class _AgentStoreConflictSuccess extends Message {
      constructor(data) {
        super();
        this.events = [];
        this.gap = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictSuccess, a, b2);
      }
    };
    AgentStoreConflictSuccess.runtime = proto3;
    AgentStoreConflictSuccess.typeName = "agent.v1.AgentStoreConflictSuccess";
    AgentStoreConflictSuccess.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "events", kind: "message", T: AgentStoreConflictEvent, repeated: true },
      { no: 2, name: "next_cursor", kind: "message", T: AgentStoreConflictCursor },
      {
        no: 3,
        name: "gap",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AgentStoreConflictError = class _AgentStoreConflictError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentStoreConflictError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentStoreConflictError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentStoreConflictError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictError, a, b2);
      }
    };
    AgentStoreConflictError.runtime = proto3;
    AgentStoreConflictError.typeName = "agent.v1.AgentStoreConflictError";
    AgentStoreConflictError.fields = proto3.util.newFieldList(() => [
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

