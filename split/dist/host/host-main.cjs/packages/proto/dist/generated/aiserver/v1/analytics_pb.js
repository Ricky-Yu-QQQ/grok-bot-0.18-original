// ../packages/proto/dist/generated/aiserver/v1/analytics_pb.js
init_esm();
var ClientOS;
(function(ClientOS2) {
  ClientOS2[ClientOS2["CLIENT_OS_UNSPECIFIED"] = 0] = "CLIENT_OS_UNSPECIFIED";
  ClientOS2[ClientOS2["CLIENT_OS_WINDOWS"] = 1] = "CLIENT_OS_WINDOWS";
  ClientOS2[ClientOS2["CLIENT_OS_MACOS"] = 2] = "CLIENT_OS_MACOS";
  ClientOS2[ClientOS2["CLIENT_OS_LINUX"] = 3] = "CLIENT_OS_LINUX";
  ClientOS2[ClientOS2["CLIENT_OS_IOS"] = 4] = "CLIENT_OS_IOS";
})(ClientOS || (ClientOS = {}));
proto3.util.setEnumType(ClientOS, "aiserver.v1.ClientOS", [
  { no: 0, name: "CLIENT_OS_UNSPECIFIED" },
  { no: 1, name: "CLIENT_OS_WINDOWS" },
  { no: 2, name: "CLIENT_OS_MACOS" },
  { no: 3, name: "CLIENT_OS_LINUX" },
  { no: 4, name: "CLIENT_OS_IOS" }
]);
var ClientLogLevel;
(function(ClientLogLevel2) {
  ClientLogLevel2[ClientLogLevel2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  ClientLogLevel2[ClientLogLevel2["INFO"] = 1] = "INFO";
  ClientLogLevel2[ClientLogLevel2["DEBUG"] = 2] = "DEBUG";
  ClientLogLevel2[ClientLogLevel2["WARN"] = 3] = "WARN";
  ClientLogLevel2[ClientLogLevel2["ERROR"] = 4] = "ERROR";
})(ClientLogLevel || (ClientLogLevel = {}));
proto3.util.setEnumType(ClientLogLevel, "aiserver.v1.ClientLogLevel", [
  { no: 0, name: "CLIENT_LOG_LEVEL_UNSPECIFIED" },
  { no: 1, name: "CLIENT_LOG_LEVEL_INFO" },
  { no: 2, name: "CLIENT_LOG_LEVEL_DEBUG" },
  { no: 3, name: "CLIENT_LOG_LEVEL_WARN" },
  { no: 4, name: "CLIENT_LOG_LEVEL_ERROR" }
]);
var BootstrapStatsigRequest = class _BootstrapStatsigRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BootstrapStatsigRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BootstrapStatsigRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BootstrapStatsigRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BootstrapStatsigRequest, a, b2);
  }
};
BootstrapStatsigRequest.runtime = proto3;
BootstrapStatsigRequest.typeName = "aiserver.v1.BootstrapStatsigRequest";
BootstrapStatsigRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "ignore_dev_status", kind: "scalar", T: 8, opt: true },
  { no: 2, name: "operating_system", kind: "enum", T: proto3.getEnumType(ClientOS), opt: true },
  { no: 3, name: "device_model", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "os_version", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "form_factor", kind: "scalar", T: 9, opt: true },
  { no: 6, name: "stable_id", kind: "scalar", T: 9, opt: true },
  { no: 7, name: "client_channel", kind: "scalar", T: 9, opt: true },
  { no: 8, name: "bundle_id", kind: "scalar", T: 9, opt: true }
]);
var BootstrapStatsigResponse = class _BootstrapStatsigResponse extends Message {
  constructor(data) {
    super();
    this.config = "";
    this.generatedAtMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BootstrapStatsigResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BootstrapStatsigResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BootstrapStatsigResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BootstrapStatsigResponse, a, b2);
  }
};
BootstrapStatsigResponse.runtime = proto3;
BootstrapStatsigResponse.typeName = "aiserver.v1.BootstrapStatsigResponse";
BootstrapStatsigResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "config",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "generated_at_ms",
    kind: "scalar",
    T: 4
    /* ScalarType.UINT64 */
  }
]);
var GetFirstWindowStatsigDecisionRequest = class _GetFirstWindowStatsigDecisionRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetFirstWindowStatsigDecisionRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetFirstWindowStatsigDecisionRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetFirstWindowStatsigDecisionRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetFirstWindowStatsigDecisionRequest, a, b2);
  }
};
GetFirstWindowStatsigDecisionRequest.runtime = proto3;
GetFirstWindowStatsigDecisionRequest.typeName = "aiserver.v1.GetFirstWindowStatsigDecisionRequest";
GetFirstWindowStatsigDecisionRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "operating_system", kind: "enum", T: proto3.getEnumType(ClientOS), opt: true }
]);
var GetFirstWindowStatsigDecisionResponse = class _GetFirstWindowStatsigDecisionResponse extends Message {
  constructor(data) {
    super();
    this.variant = "";
    this.reason = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetFirstWindowStatsigDecisionResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetFirstWindowStatsigDecisionResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetFirstWindowStatsigDecisionResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetFirstWindowStatsigDecisionResponse, a, b2);
  }
};
GetFirstWindowStatsigDecisionResponse.runtime = proto3;
GetFirstWindowStatsigDecisionResponse.typeName = "aiserver.v1.GetFirstWindowStatsigDecisionResponse";
GetFirstWindowStatsigDecisionResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "variant",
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
var EventData = class _EventData extends Message {
  constructor(data) {
    super();
    this.data = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _EventData().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _EventData().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _EventData().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_EventData, a, b2);
  }
};
EventData.runtime = proto3;
EventData.typeName = "aiserver.v1.EventData";
EventData.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "string_value", kind: "scalar", T: 9, oneof: "data" },
  { no: 2, name: "int_value", kind: "scalar", T: 3, oneof: "data" },
  { no: 3, name: "bool_value", kind: "scalar", T: 8, oneof: "data" },
  { no: 4, name: "double_value", kind: "scalar", T: 1, oneof: "data" }
]);
var AnalyticsEvent = class _AnalyticsEvent extends Message {
  constructor(data) {
    super();
    this.eventName = "";
    this.eventData = {};
    this.timestamp = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AnalyticsEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AnalyticsEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AnalyticsEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AnalyticsEvent, a, b2);
  }
};
AnalyticsEvent.runtime = proto3;
AnalyticsEvent.typeName = "aiserver.v1.AnalyticsEvent";
AnalyticsEvent.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "event_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "event_data", kind: "map", K: 9, V: { kind: "message", T: EventData } },
  {
    no: 3,
    name: "timestamp",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var TrackEventsRequest = class _TrackEventsRequest extends Message {
  constructor(data) {
    super();
    this.events = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TrackEventsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TrackEventsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TrackEventsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TrackEventsRequest, a, b2);
  }
};
TrackEventsRequest.runtime = proto3;
TrackEventsRequest.typeName = "aiserver.v1.TrackEventsRequest";
TrackEventsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "events", kind: "message", T: AnalyticsEvent, repeated: true }
]);
var TrackEventsResponse = class _TrackEventsResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TrackEventsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TrackEventsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TrackEventsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TrackEventsResponse, a, b2);
  }
};
TrackEventsResponse.runtime = proto3;
TrackEventsResponse.typeName = "aiserver.v1.TrackEventsResponse";
TrackEventsResponse.fields = proto3.util.newFieldList(() => []);
var BatchEvent = class _BatchEvent extends Message {
  constructor(data) {
    super();
    this.event = "";
    this.timestamp = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BatchEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BatchEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BatchEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BatchEvent, a, b2);
  }
};
BatchEvent.runtime = proto3;
BatchEvent.typeName = "aiserver.v1.BatchEvent";
BatchEvent.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "event",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "properties", kind: "message", T: Struct },
  {
    no: 3,
    name: "timestamp",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  { no: 4, name: "user_id", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "anonymous_id", kind: "scalar", T: 9, opt: true },
  { no: 6, name: "message_id", kind: "scalar", T: 9, opt: true },
  { no: 7, name: "context", kind: "message", T: AnalyticsContext, opt: true }
]);
var AnalyticsContext = class _AnalyticsContext extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AnalyticsContext().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AnalyticsContext().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AnalyticsContext().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AnalyticsContext, a, b2);
  }
};
AnalyticsContext.runtime = proto3;
AnalyticsContext.typeName = "aiserver.v1.AnalyticsContext";
AnalyticsContext.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "client", kind: "message", T: ClientInfo, opt: true }
]);
var ClientInfo = class _ClientInfo extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ClientInfo().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ClientInfo().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ClientInfo().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ClientInfo, a, b2);
  }
};
ClientInfo.runtime = proto3;
ClientInfo.typeName = "aiserver.v1.ClientInfo";
ClientInfo.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "os", kind: "scalar", T: 9, opt: true },
  { no: 2, name: "arch", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "os_version", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "version", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "layout", kind: "scalar", T: 9, opt: true }
]);
var BatchRequest = class _BatchRequest extends Message {
  constructor(data) {
    super();
    this.events = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BatchRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BatchRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BatchRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BatchRequest, a, b2);
  }
};
BatchRequest.runtime = proto3;
BatchRequest.typeName = "aiserver.v1.BatchRequest";
BatchRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "events", kind: "message", T: BatchEvent, repeated: true }
]);
var BatchResponse = class _BatchResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BatchResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BatchResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BatchResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BatchResponse, a, b2);
  }
};
BatchResponse.runtime = proto3;
BatchResponse.typeName = "aiserver.v1.BatchResponse";
BatchResponse.fields = proto3.util.newFieldList(() => []);
var ClientLogEntry = class _ClientLogEntry extends Message {
  constructor(data) {
    super();
    this.level = ClientLogLevel.UNSPECIFIED;
    this.message = "";
    this.metadata = {};
    this.timestamp = protoInt64.zero;
    this.key = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ClientLogEntry().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ClientLogEntry().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ClientLogEntry().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ClientLogEntry, a, b2);
  }
};
ClientLogEntry.runtime = proto3;
ClientLogEntry.typeName = "aiserver.v1.ClientLogEntry";
ClientLogEntry.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "level", kind: "enum", T: proto3.getEnumType(ClientLogLevel) },
  {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  {
    no: 4,
    name: "timestamp",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  { no: 5, name: "error_message", kind: "scalar", T: 9, opt: true },
  { no: 6, name: "error_stack", kind: "scalar", T: 9, opt: true },
  {
    no: 7,
    name: "key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SubmitLogsRequest = class _SubmitLogsRequest extends Message {
  constructor(data) {
    super();
    this.logs = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitLogsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitLogsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitLogsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitLogsRequest, a, b2);
  }
};
SubmitLogsRequest.runtime = proto3;
SubmitLogsRequest.typeName = "aiserver.v1.SubmitLogsRequest";
SubmitLogsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "logs", kind: "message", T: ClientLogEntry, repeated: true }
]);
var SubmitLogsResponse = class _SubmitLogsResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    this.logsProcessed = 0;
    this.logsDropped = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitLogsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitLogsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitLogsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitLogsResponse, a, b2);
  }
};
SubmitLogsResponse.runtime = proto3;
SubmitLogsResponse.typeName = "aiserver.v1.SubmitLogsResponse";
SubmitLogsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "error_message", kind: "scalar", T: 9, opt: true },
  {
    no: 3,
    name: "logs_processed",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  {
    no: 4,
    name: "logs_dropped",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  }
]);
var IngestConversationRequest = class _IngestConversationRequest extends Message {
  constructor(data) {
    super();
    this.conversationId = "";
    this.transcript = "";
    this.lastUpdatedAt = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _IngestConversationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _IngestConversationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _IngestConversationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_IngestConversationRequest, a, b2);
  }
};
IngestConversationRequest.runtime = proto3;
IngestConversationRequest.typeName = "aiserver.v1.IngestConversationRequest";
IngestConversationRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "conversation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "transcript",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "transcript_json", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "mode", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "model", kind: "scalar", T: 9, opt: true },
  {
    no: 6,
    name: "last_updated_at",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var IngestConversationResponse = class _IngestConversationResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _IngestConversationResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _IngestConversationResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _IngestConversationResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_IngestConversationResponse, a, b2);
  }
};
IngestConversationResponse.runtime = proto3;
IngestConversationResponse.typeName = "aiserver.v1.IngestConversationResponse";
IngestConversationResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "summary", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "detailed_summary", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "error_message", kind: "scalar", T: 9, opt: true }
]);
var UploadIssueTraceRequest = class _UploadIssueTraceRequest extends Message {
  constructor(data) {
    super();
    this.token = "";
    this.payload = "";
    this.payloadHash = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UploadIssueTraceRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UploadIssueTraceRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UploadIssueTraceRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UploadIssueTraceRequest, a, b2);
  }
};
UploadIssueTraceRequest.runtime = proto3;
UploadIssueTraceRequest.typeName = "aiserver.v1.UploadIssueTraceRequest";
UploadIssueTraceRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "payload",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "payload_hash",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var UploadIssueTraceResponse = class _UploadIssueTraceResponse extends Message {
  constructor(data) {
    super();
    this.eventId = "";
    this.size = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UploadIssueTraceResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UploadIssueTraceResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UploadIssueTraceResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UploadIssueTraceResponse, a, b2);
  }
};
UploadIssueTraceResponse.runtime = proto3;
UploadIssueTraceResponse.typeName = "aiserver.v1.UploadIssueTraceResponse";
UploadIssueTraceResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "event_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "size",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var DownloadIssueTracesRequest = class _DownloadIssueTracesRequest extends Message {
  constructor(data) {
    super();
    this.token = "";
    this.limit = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DownloadIssueTracesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DownloadIssueTracesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DownloadIssueTracesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DownloadIssueTracesRequest, a, b2);
  }
};
DownloadIssueTracesRequest.runtime = proto3;
DownloadIssueTracesRequest.typeName = "aiserver.v1.DownloadIssueTracesRequest";
DownloadIssueTracesRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "token",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "limit",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var DownloadIssueTracesResponse = class _DownloadIssueTracesResponse extends Message {
  constructor(data) {
    super();
    this.data = new Uint8Array(0);
    this.totalTraces = 0;
    this.totalBytes = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DownloadIssueTracesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DownloadIssueTracesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DownloadIssueTracesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DownloadIssueTracesResponse, a, b2);
  }
};
DownloadIssueTracesResponse.runtime = proto3;
DownloadIssueTracesResponse.typeName = "aiserver.v1.DownloadIssueTracesResponse";
DownloadIssueTracesResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "data",
    kind: "scalar",
    T: 12
    /* ScalarType.BYTES */
  },
  {
    no: 2,
    name: "total_traces",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 3,
    name: "total_bytes",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);

