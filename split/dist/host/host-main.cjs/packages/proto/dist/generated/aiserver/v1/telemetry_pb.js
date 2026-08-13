// ../packages/proto/dist/generated/aiserver/v1/telemetry_pb.js
init_esm();
var PerformanceEventType;
(function(PerformanceEventType2) {
  PerformanceEventType2[PerformanceEventType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  PerformanceEventType2[PerformanceEventType2["CLICK"] = 1] = "CLICK";
  PerformanceEventType2[PerformanceEventType2["POINTER"] = 2] = "POINTER";
  PerformanceEventType2[PerformanceEventType2["TOUCH"] = 3] = "TOUCH";
  PerformanceEventType2[PerformanceEventType2["KEYDOWN"] = 4] = "KEYDOWN";
  PerformanceEventType2[PerformanceEventType2["KEYUP"] = 5] = "KEYUP";
  PerformanceEventType2[PerformanceEventType2["SCROLL"] = 6] = "SCROLL";
  PerformanceEventType2[PerformanceEventType2["LONG_ANIMATION_FRAME"] = 7] = "LONG_ANIMATION_FRAME";
  PerformanceEventType2[PerformanceEventType2["MOUSEDOWN"] = 8] = "MOUSEDOWN";
  PerformanceEventType2[PerformanceEventType2["MOUSEUP"] = 9] = "MOUSEUP";
})(PerformanceEventType || (PerformanceEventType = {}));
proto3.util.setEnumType(PerformanceEventType, "aiserver.v1.PerformanceEventType", [
  { no: 0, name: "PERFORMANCE_EVENT_TYPE_UNSPECIFIED" },
  { no: 1, name: "PERFORMANCE_EVENT_TYPE_CLICK" },
  { no: 2, name: "PERFORMANCE_EVENT_TYPE_POINTER" },
  { no: 3, name: "PERFORMANCE_EVENT_TYPE_TOUCH" },
  { no: 4, name: "PERFORMANCE_EVENT_TYPE_KEYDOWN" },
  { no: 5, name: "PERFORMANCE_EVENT_TYPE_KEYUP" },
  { no: 6, name: "PERFORMANCE_EVENT_TYPE_SCROLL" },
  { no: 7, name: "PERFORMANCE_EVENT_TYPE_LONG_ANIMATION_FRAME" },
  { no: 8, name: "PERFORMANCE_EVENT_TYPE_MOUSEDOWN" },
  { no: 9, name: "PERFORMANCE_EVENT_TYPE_MOUSEUP" }
]);
var ProfileKind;
(function(ProfileKind2) {
  ProfileKind2[ProfileKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  ProfileKind2[ProfileKind2["WALL"] = 1] = "WALL";
  ProfileKind2[ProfileKind2["ALLOCATION"] = 2] = "ALLOCATION";
  ProfileKind2[ProfileKind2["CPU"] = 3] = "CPU";
})(ProfileKind || (ProfileKind = {}));
proto3.util.setEnumType(ProfileKind, "aiserver.v1.ProfileKind", [
  { no: 0, name: "PROFILE_KIND_UNSPECIFIED" },
  { no: 1, name: "PROFILE_KIND_WALL" },
  { no: 2, name: "PROFILE_KIND_ALLOCATION" },
  { no: 3, name: "PROFILE_KIND_CPU" }
]);
var InteractionType;
(function(InteractionType2) {
  InteractionType2[InteractionType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  InteractionType2[InteractionType2["CLICK"] = 1] = "CLICK";
  InteractionType2[InteractionType2["KEYPRESS"] = 2] = "KEYPRESS";
})(InteractionType || (InteractionType = {}));
proto3.util.setEnumType(InteractionType, "aiserver.v1.InteractionType", [
  { no: 0, name: "INTERACTION_TYPE_UNSPECIFIED" },
  { no: 1, name: "INTERACTION_TYPE_CLICK" },
  { no: 2, name: "INTERACTION_TYPE_KEYPRESS" }
]);
var SpanKind2;
(function(SpanKind3) {
  SpanKind3[SpanKind3["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  SpanKind3[SpanKind3["INTERNAL"] = 1] = "INTERNAL";
  SpanKind3[SpanKind3["SERVER"] = 2] = "SERVER";
  SpanKind3[SpanKind3["CLIENT"] = 3] = "CLIENT";
  SpanKind3[SpanKind3["PRODUCER"] = 4] = "PRODUCER";
  SpanKind3[SpanKind3["CONSUMER"] = 5] = "CONSUMER";
})(SpanKind2 || (SpanKind2 = {}));
proto3.util.setEnumType(SpanKind2, "aiserver.v1.SpanKind", [
  { no: 0, name: "SPAN_KIND_UNSPECIFIED" },
  { no: 1, name: "SPAN_KIND_INTERNAL" },
  { no: 2, name: "SPAN_KIND_SERVER" },
  { no: 3, name: "SPAN_KIND_CLIENT" },
  { no: 4, name: "SPAN_KIND_PRODUCER" },
  { no: 5, name: "SPAN_KIND_CONSUMER" }
]);
var ReportInlineActionRequest = class _ReportInlineActionRequest extends Message {
  constructor(data) {
    super();
    this.action = "";
    this.generationUuid = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReportInlineActionRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReportInlineActionRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReportInlineActionRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReportInlineActionRequest, a, b2);
  }
};
ReportInlineActionRequest.runtime = proto3;
ReportInlineActionRequest.typeName = "aiserver.v1.ReportInlineActionRequest";
ReportInlineActionRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "action",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "generation_uuid",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var ReportInlineActionResponse = class _ReportInlineActionResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReportInlineActionResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReportInlineActionResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReportInlineActionResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReportInlineActionResponse, a, b2);
  }
};
ReportInlineActionResponse.runtime = proto3;
ReportInlineActionResponse.typeName = "aiserver.v1.ReportInlineActionResponse";
ReportInlineActionResponse.fields = proto3.util.newFieldList(() => []);
var ReportMetricsRequest = class _ReportMetricsRequest extends Message {
  constructor(data) {
    super();
    this.metrics = {};
    this.metricsList = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReportMetricsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReportMetricsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReportMetricsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReportMetricsRequest, a, b2);
  }
};
ReportMetricsRequest.runtime = proto3;
ReportMetricsRequest.typeName = "aiserver.v1.ReportMetricsRequest";
ReportMetricsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "metrics", kind: "map", K: 9, V: { kind: "message", T: ReportMetricsRequest_Metric } },
  { no: 2, name: "metrics_list", kind: "message", T: ReportMetricsRequest_NamedMetric, repeated: true }
]);
var ReportMetricsRequest_Metric = class _ReportMetricsRequest_Metric extends Message {
  constructor(data) {
    super();
    this.tags = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReportMetricsRequest_Metric().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReportMetricsRequest_Metric().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReportMetricsRequest_Metric().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReportMetricsRequest_Metric, a, b2);
  }
};
ReportMetricsRequest_Metric.runtime = proto3;
ReportMetricsRequest_Metric.typeName = "aiserver.v1.ReportMetricsRequest.Metric";
ReportMetricsRequest_Metric.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "value", kind: "scalar", T: 1, opt: true },
  { no: 2, name: "tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var ReportMetricsRequest_NamedMetric = class _ReportMetricsRequest_NamedMetric extends Message {
  constructor(data) {
    super();
    this.name = "";
    this.tags = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReportMetricsRequest_NamedMetric().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReportMetricsRequest_NamedMetric().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReportMetricsRequest_NamedMetric().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReportMetricsRequest_NamedMetric, a, b2);
  }
};
ReportMetricsRequest_NamedMetric.runtime = proto3;
ReportMetricsRequest_NamedMetric.typeName = "aiserver.v1.ReportMetricsRequest.NamedMetric";
ReportMetricsRequest_NamedMetric.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "value", kind: "scalar", T: 1, opt: true },
  { no: 3, name: "tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var ReportMetricsResponse = class _ReportMetricsResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReportMetricsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReportMetricsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReportMetricsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReportMetricsResponse, a, b2);
  }
};
ReportMetricsResponse.runtime = proto3;
ReportMetricsResponse.typeName = "aiserver.v1.ReportMetricsResponse";
ReportMetricsResponse.fields = proto3.util.newFieldList(() => []);
var ScriptTiming = class _ScriptTiming extends Message {
  constructor(data) {
    super();
    this.name = "";
    this.startTime = 0;
    this.duration = 0;
    this.executionStart = 0;
    this.forcedStyleAndLayoutDuration = 0;
    this.pauseDuration = 0;
    this.sourceUrl = "";
    this.sourceFunctionName = "";
    this.sourceCharPosition = 0;
    this.invokerType = "";
    this.windowAttribution = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ScriptTiming().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ScriptTiming().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ScriptTiming().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ScriptTiming, a, b2);
  }
};
ScriptTiming.runtime = proto3;
ScriptTiming.typeName = "aiserver.v1.ScriptTiming";
ScriptTiming.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "start_time",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  {
    no: 3,
    name: "duration",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  {
    no: 4,
    name: "execution_start",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  {
    no: 5,
    name: "forced_style_and_layout_duration",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  {
    no: 6,
    name: "pause_duration",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  {
    no: 7,
    name: "source_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 8,
    name: "source_function_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 9,
    name: "source_char_position",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  { no: 10, name: "invoker", kind: "scalar", T: 9, opt: true },
  {
    no: 11,
    name: "invoker_type",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 12,
    name: "window_attribution",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var PerformanceEvent = class _PerformanceEvent extends Message {
  constructor(data) {
    super();
    this.eventType = PerformanceEventType.UNSPECIFIED;
    this.performanceTimestamp = 0;
    this.scripts = [];
    this.metadata = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PerformanceEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PerformanceEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PerformanceEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PerformanceEvent, a, b2);
  }
};
PerformanceEvent.runtime = proto3;
PerformanceEvent.typeName = "aiserver.v1.PerformanceEvent";
PerformanceEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "event_type", kind: "enum", T: proto3.getEnumType(PerformanceEventType) },
  { no: 2, name: "timestamp", kind: "message", T: Timestamp },
  {
    no: 3,
    name: "performance_timestamp",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  { no: 4, name: "duration", kind: "scalar", T: 1, opt: true },
  { no: 5, name: "target_element", kind: "scalar", T: 9, opt: true },
  { no: 6, name: "target_class", kind: "scalar", T: 9, opt: true },
  { no: 7, name: "target_id", kind: "scalar", T: 9, opt: true },
  { no: 26, name: "target_aria_id", kind: "scalar", T: 9, opt: true },
  { no: 8, name: "client_x", kind: "scalar", T: 5, opt: true },
  { no: 9, name: "client_y", kind: "scalar", T: 5, opt: true },
  { no: 10, name: "key", kind: "scalar", T: 9, opt: true },
  { no: 11, name: "code", kind: "scalar", T: 9, opt: true },
  { no: 12, name: "ctrl_key", kind: "scalar", T: 8, opt: true },
  { no: 13, name: "alt_key", kind: "scalar", T: 8, opt: true },
  { no: 14, name: "shift_key", kind: "scalar", T: 8, opt: true },
  { no: 15, name: "meta_key", kind: "scalar", T: 8, opt: true },
  { no: 16, name: "scroll_x", kind: "scalar", T: 1, opt: true },
  { no: 17, name: "scroll_y", kind: "scalar", T: 1, opt: true },
  { no: 18, name: "scroll_delta_x", kind: "scalar", T: 1, opt: true },
  { no: 19, name: "scroll_delta_y", kind: "scalar", T: 1, opt: true },
  { no: 21, name: "render_start", kind: "scalar", T: 1, opt: true },
  { no: 22, name: "style_and_layout_start", kind: "scalar", T: 1, opt: true },
  { no: 23, name: "first_ui_event_timestamp", kind: "scalar", T: 1, opt: true },
  { no: 24, name: "blocking_duration", kind: "scalar", T: 1, opt: true },
  { no: 25, name: "scripts", kind: "message", T: ScriptTiming, repeated: true },
  { no: 20, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var SystemMetadata = class _SystemMetadata extends Message {
  constructor(data) {
    super();
    this.additionalMetadata = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SystemMetadata().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SystemMetadata().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SystemMetadata().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SystemMetadata, a, b2);
  }
};
SystemMetadata.runtime = proto3;
SystemMetadata.typeName = "aiserver.v1.SystemMetadata";
SystemMetadata.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "timestamp", kind: "message", T: Timestamp },
  { no: 2, name: "memory_used_mb", kind: "scalar", T: 1, opt: true },
  { no: 3, name: "memory_total_mb", kind: "scalar", T: 1, opt: true },
  { no: 4, name: "cpu_usage_percent", kind: "scalar", T: 1, opt: true },
  { no: 5, name: "active_tabs_count", kind: "scalar", T: 5, opt: true },
  { no: 6, name: "open_editors_count", kind: "scalar", T: 5, opt: true },
  { no: 7, name: "window_focused", kind: "scalar", T: 8, opt: true },
  { no: 8, name: "window_size", kind: "scalar", T: 9, opt: true },
  { no: 9, name: "additional_metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var SubmitPerformanceEventsRequest = class _SubmitPerformanceEventsRequest extends Message {
  constructor(data) {
    super();
    this.sessionId = "";
    this.events = [];
    this.clientVersion = "";
    this.clientCommit = "";
    this.platformTags = {};
    this.metrics = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitPerformanceEventsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitPerformanceEventsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitPerformanceEventsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitPerformanceEventsRequest, a, b2);
  }
};
SubmitPerformanceEventsRequest.runtime = proto3;
SubmitPerformanceEventsRequest.typeName = "aiserver.v1.SubmitPerformanceEventsRequest";
SubmitPerformanceEventsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "events", kind: "message", T: PerformanceEvent, repeated: true },
  { no: 3, name: "system_metadata", kind: "message", T: SystemMetadata, opt: true },
  {
    no: 4,
    name: "client_version",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "client_commit",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 6, name: "platform_tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 7, name: "window_type", kind: "scalar", T: 9, opt: true },
  { no: 8, name: "metrics", kind: "message", T: PerformanceMetric, repeated: true }
]);
var SubmitPerformanceEventsResponse = class _SubmitPerformanceEventsResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    this.eventsProcessed = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitPerformanceEventsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitPerformanceEventsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitPerformanceEventsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitPerformanceEventsResponse, a, b2);
  }
};
SubmitPerformanceEventsResponse.runtime = proto3;
SubmitPerformanceEventsResponse.typeName = "aiserver.v1.SubmitPerformanceEventsResponse";
SubmitPerformanceEventsResponse.fields = proto3.util.newFieldList(() => [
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
    name: "events_processed",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var CapturedProfile = class _CapturedProfile extends Message {
  constructor(data) {
    super();
    this.profileData = new Uint8Array(0);
    this.profileConfigId = "";
    this.profileKind = ProfileKind.UNSPECIFIED;
    this.tags = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CapturedProfile().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CapturedProfile().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CapturedProfile().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CapturedProfile, a, b2);
  }
};
CapturedProfile.runtime = proto3;
CapturedProfile.typeName = "aiserver.v1.CapturedProfile";
CapturedProfile.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "timestamp", kind: "message", T: Timestamp },
  { no: 2, name: "duration", kind: "message", T: Duration },
  {
    no: 3,
    name: "profile_data",
    kind: "scalar",
    T: 12
    /* ScalarType.BYTES */
  },
  {
    no: 4,
    name: "profile_config_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "profile_kind", kind: "enum", T: proto3.getEnumType(ProfileKind) },
  { no: 6, name: "tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var Interaction = class _Interaction extends Message {
  constructor(data) {
    super();
    this.id = "";
    this.type = InteractionType.UNSPECIFIED;
    this.performanceStartTimestamp = 0;
    this.performanceEndTimestamp = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Interaction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Interaction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Interaction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Interaction, a, b2);
  }
};
Interaction.runtime = proto3;
Interaction.typeName = "aiserver.v1.Interaction";
Interaction.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "type", kind: "enum", T: proto3.getEnumType(InteractionType) },
  {
    no: 3,
    name: "performance_start_timestamp",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  {
    no: 4,
    name: "performance_end_timestamp",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  }
]);
var CapturedWebProfile = class _CapturedWebProfile extends Message {
  constructor(data) {
    super();
    this.traceData = new Uint8Array(0);
    this.tags = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CapturedWebProfile().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CapturedWebProfile().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CapturedWebProfile().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CapturedWebProfile, a, b2);
  }
};
CapturedWebProfile.runtime = proto3;
CapturedWebProfile.typeName = "aiserver.v1.CapturedWebProfile";
CapturedWebProfile.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "timestamp", kind: "message", T: Timestamp },
  {
    no: 3,
    name: "trace_data",
    kind: "scalar",
    T: 12
    /* ScalarType.BYTES */
  },
  { no: 4, name: "tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var SubmitProfileRequest = class _SubmitProfileRequest extends Message {
  constructor(data) {
    super();
    this.profiles = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitProfileRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitProfileRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitProfileRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitProfileRequest, a, b2);
  }
};
SubmitProfileRequest.runtime = proto3;
SubmitProfileRequest.typeName = "aiserver.v1.SubmitProfileRequest";
SubmitProfileRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "profiles", kind: "message", T: CapturedProfile, repeated: true }
]);
var SubmitProfileResponse = class _SubmitProfileResponse extends Message {
  constructor(data) {
    super();
    this.profileIds = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitProfileResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitProfileResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitProfileResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitProfileResponse, a, b2);
  }
};
SubmitProfileResponse.runtime = proto3;
SubmitProfileResponse.typeName = "aiserver.v1.SubmitProfileResponse";
SubmitProfileResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "profile_ids", kind: "scalar", T: 9, repeated: true }
]);
var SubmitInteractionWindowRequest = class _SubmitInteractionWindowRequest extends Message {
  constructor(data) {
    super();
    this.interactions = [];
    this.sessionId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitInteractionWindowRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitInteractionWindowRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitInteractionWindowRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitInteractionWindowRequest, a, b2);
  }
};
SubmitInteractionWindowRequest.runtime = proto3;
SubmitInteractionWindowRequest.typeName = "aiserver.v1.SubmitInteractionWindowRequest";
SubmitInteractionWindowRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "time_origin", kind: "message", T: Timestamp },
  { no: 2, name: "web_profile", kind: "message", T: CapturedWebProfile },
  { no: 3, name: "interactions", kind: "message", T: Interaction, repeated: true },
  {
    no: 4,
    name: "session_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SubmitInteractionWindowResponse = class _SubmitInteractionWindowResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitInteractionWindowResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitInteractionWindowResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitInteractionWindowResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitInteractionWindowResponse, a, b2);
  }
};
SubmitInteractionWindowResponse.runtime = proto3;
SubmitInteractionWindowResponse.typeName = "aiserver.v1.SubmitInteractionWindowResponse";
SubmitInteractionWindowResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "error_message", kind: "scalar", T: 9, opt: true }
]);
var PerformanceMetric = class _PerformanceMetric extends Message {
  constructor(data) {
    super();
    this.name = "";
    this.value = 0;
    this.metadata = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PerformanceMetric().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PerformanceMetric().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PerformanceMetric().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PerformanceMetric, a, b2);
  }
};
PerformanceMetric.runtime = proto3;
PerformanceMetric.typeName = "aiserver.v1.PerformanceMetric";
PerformanceMetric.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "timestamp", kind: "message", T: Timestamp },
  {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "value",
    kind: "scalar",
    T: 1
    /* ScalarType.DOUBLE */
  },
  { no: 4, name: "unit", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var TraceSpan = class _TraceSpan extends Message {
  constructor(data) {
    super();
    this.traceId = "";
    this.spanId = "";
    this.name = "";
    this.attributes = {};
    this.links = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TraceSpan().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TraceSpan().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TraceSpan().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TraceSpan, a, b2);
  }
};
TraceSpan.runtime = proto3;
TraceSpan.typeName = "aiserver.v1.TraceSpan";
TraceSpan.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "trace_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "span_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "parent_span_id", kind: "scalar", T: 9, opt: true },
  {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "start_time", kind: "message", T: Timestamp },
  { no: 6, name: "end_time", kind: "message", T: Timestamp },
  { no: 7, name: "attributes", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 8, name: "error", kind: "scalar", T: 8, opt: true },
  { no: 9, name: "trace_state", kind: "scalar", T: 9, opt: true },
  { no: 10, name: "flags", kind: "scalar", T: 13, opt: true },
  { no: 11, name: "kind", kind: "enum", T: proto3.getEnumType(SpanKind2), opt: true },
  { no: 12, name: "status", kind: "message", T: Status, opt: true },
  { no: 13, name: "links", kind: "message", T: TraceLink, repeated: true }
]);
var Status = class _Status extends Message {
  constructor(data) {
    super();
    this.message = "";
    this.code = Status_StatusCode.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Status().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Status().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Status().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Status, a, b2);
  }
};
Status.runtime = proto3;
Status.typeName = "aiserver.v1.Status";
Status.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "code", kind: "enum", T: proto3.getEnumType(Status_StatusCode) }
]);
var Status_StatusCode;
(function(Status_StatusCode2) {
  Status_StatusCode2[Status_StatusCode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  Status_StatusCode2[Status_StatusCode2["OK"] = 1] = "OK";
  Status_StatusCode2[Status_StatusCode2["ERROR"] = 2] = "ERROR";
})(Status_StatusCode || (Status_StatusCode = {}));
proto3.util.setEnumType(Status_StatusCode, "aiserver.v1.Status.StatusCode", [
  { no: 0, name: "STATUS_CODE_UNSPECIFIED" },
  { no: 1, name: "STATUS_CODE_OK" },
  { no: 2, name: "STATUS_CODE_ERROR" }
]);
var TraceLink = class _TraceLink extends Message {
  constructor(data) {
    super();
    this.traceId = "";
    this.spanId = "";
    this.attributes = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TraceLink().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TraceLink().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TraceLink().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TraceLink, a, b2);
  }
};
TraceLink.runtime = proto3;
TraceLink.typeName = "aiserver.v1.TraceLink";
TraceLink.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "trace_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "span_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "trace_state", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "attributes", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 5, name: "flags", kind: "scalar", T: 13, opt: true }
]);
var SubmitSpansRequest = class _SubmitSpansRequest extends Message {
  constructor(data) {
    super();
    this.spans = [];
    this.clientVersion = "";
    this.clientCommit = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitSpansRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitSpansRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitSpansRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitSpansRequest, a, b2);
  }
};
SubmitSpansRequest.runtime = proto3;
SubmitSpansRequest.typeName = "aiserver.v1.SubmitSpansRequest";
SubmitSpansRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "spans", kind: "message", T: TraceSpan, repeated: true },
  {
    no: 2,
    name: "client_version",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "client_commit",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SubmitSpansResponse = class _SubmitSpansResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitSpansResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitSpansResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitSpansResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitSpansResponse, a, b2);
  }
};
SubmitSpansResponse.runtime = proto3;
SubmitSpansResponse.typeName = "aiserver.v1.SubmitSpansResponse";
SubmitSpansResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "error_message", kind: "scalar", T: 9, opt: true }
]);
var SubmitToolCallEventsRequest = class _SubmitToolCallEventsRequest extends Message {
  constructor(data) {
    super();
    this.sessionId = "";
    this.events = [];
    this.clientVersion = "";
    this.clientCommit = "";
    this.platformTags = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitToolCallEventsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitToolCallEventsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitToolCallEventsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitToolCallEventsRequest, a, b2);
  }
};
SubmitToolCallEventsRequest.runtime = proto3;
SubmitToolCallEventsRequest.typeName = "aiserver.v1.SubmitToolCallEventsRequest";
SubmitToolCallEventsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "events", kind: "message", T: ToolCallTelemetryEvent, repeated: true },
  {
    no: 3,
    name: "client_version",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "client_commit",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "platform_tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 6, name: "window_type", kind: "scalar", T: 9, opt: true }
]);
var SubmitToolCallEventsResponse = class _SubmitToolCallEventsResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    this.eventsProcessed = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitToolCallEventsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitToolCallEventsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitToolCallEventsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitToolCallEventsResponse, a, b2);
  }
};
SubmitToolCallEventsResponse.runtime = proto3;
SubmitToolCallEventsResponse.typeName = "aiserver.v1.SubmitToolCallEventsResponse";
SubmitToolCallEventsResponse.fields = proto3.util.newFieldList(() => [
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
    name: "events_processed",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var ToolCallTelemetryEvent = class _ToolCallTelemetryEvent extends Message {
  constructor(data) {
    super();
    this.toolCallId = "";
    this.toolType = "";
    this.chatRequestUuid = "";
    this.modelName = "";
    this.isParallel = false;
    this.success = false;
    this.metadata = {};
    this.isStream = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ToolCallTelemetryEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ToolCallTelemetryEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ToolCallTelemetryEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ToolCallTelemetryEvent, a, b2);
  }
};
ToolCallTelemetryEvent.runtime = proto3;
ToolCallTelemetryEvent.typeName = "aiserver.v1.ToolCallTelemetryEvent";
ToolCallTelemetryEvent.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tool_call_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "tool_type",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "chat_request_uuid",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "model_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "start_time", kind: "message", T: Timestamp },
  { no: 6, name: "end_time", kind: "message", T: Timestamp },
  { no: 7, name: "duration", kind: "message", T: Duration },
  {
    no: 8,
    name: "is_parallel",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 9, name: "parallel_batch_size", kind: "scalar", T: 5, opt: true },
  {
    no: 10,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 11, name: "error_message", kind: "scalar", T: 9, opt: true },
  { no: 12, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 13, name: "approval_wait_duration", kind: "message", T: Duration, opt: true },
  {
    no: 14,
    name: "is_stream",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var SubmitChatRequestEventsRequest = class _SubmitChatRequestEventsRequest extends Message {
  constructor(data) {
    super();
    this.sessionId = "";
    this.events = [];
    this.clientVersion = "";
    this.clientCommit = "";
    this.platformTags = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitChatRequestEventsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitChatRequestEventsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitChatRequestEventsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitChatRequestEventsRequest, a, b2);
  }
};
SubmitChatRequestEventsRequest.runtime = proto3;
SubmitChatRequestEventsRequest.typeName = "aiserver.v1.SubmitChatRequestEventsRequest";
SubmitChatRequestEventsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "session_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "events", kind: "message", T: ChatRequestTelemetryEvent, repeated: true },
  {
    no: 3,
    name: "client_version",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "client_commit",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "platform_tags", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 6, name: "window_type", kind: "scalar", T: 9, opt: true }
]);
var SubmitChatRequestEventsResponse = class _SubmitChatRequestEventsResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    this.eventsProcessed = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SubmitChatRequestEventsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SubmitChatRequestEventsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SubmitChatRequestEventsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SubmitChatRequestEventsResponse, a, b2);
  }
};
SubmitChatRequestEventsResponse.runtime = proto3;
SubmitChatRequestEventsResponse.typeName = "aiserver.v1.SubmitChatRequestEventsResponse";
SubmitChatRequestEventsResponse.fields = proto3.util.newFieldList(() => [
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
    name: "events_processed",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var ChatRequestTelemetryEvent = class _ChatRequestTelemetryEvent extends Message {
  constructor(data) {
    super();
    this.chatRequestUuid = "";
    this.requestedModel = "";
    this.actualModel = "";
    this.success = false;
    this.completionStatus = "";
    this.metadata = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ChatRequestTelemetryEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ChatRequestTelemetryEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ChatRequestTelemetryEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ChatRequestTelemetryEvent, a, b2);
  }
};
ChatRequestTelemetryEvent.runtime = proto3;
ChatRequestTelemetryEvent.typeName = "aiserver.v1.ChatRequestTelemetryEvent";
ChatRequestTelemetryEvent.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "chat_request_uuid",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "requested_model",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "actual_model",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "start_time", kind: "message", T: Timestamp },
  { no: 5, name: "end_time", kind: "message", T: Timestamp },
  { no: 6, name: "duration", kind: "message", T: Duration },
  {
    no: 7,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 8, name: "error_message", kind: "scalar", T: 9, opt: true },
  { no: 9, name: "transport", kind: "scalar", T: 9, opt: true },
  {
    no: 10,
    name: "completion_status",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 11, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  { no: 12, name: "total_ttft_ms", kind: "scalar", T: 1, opt: true },
  { no: 13, name: "total_generate_ms", kind: "scalar", T: 1, opt: true },
  { no: 14, name: "total_stream_ms", kind: "scalar", T: 1, opt: true },
  { no: 15, name: "total_request_ms", kind: "scalar", T: 1, opt: true },
  { no: 16, name: "model_call_count", kind: "scalar", T: 5, opt: true },
  { no: 17, name: "total_tool_call_latency", kind: "scalar", T: 1, opt: true },
  { no: 18, name: "tool_call_count", kind: "scalar", T: 5, opt: true }
]);

