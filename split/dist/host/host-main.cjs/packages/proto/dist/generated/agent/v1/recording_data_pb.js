// ../packages/proto/dist/generated/agent/v1/recording_data_pb.js
var CursorType, MotionStyle, IdleClassification, ClickType, KeystrokeEventType, InputEvent, CursorPathKeyframe, CursorPath, ZoomCandidate, IdlePeriod, ClickEffectKeyframe, KeystrokeEvent, DecisionInput, ZoomSelection, SpeedupSelection, DecisionOutput, VideoCut, RecordingDataPackage;
var init_recording_data_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/recording_data_pb.js"() {
    "use strict";
    init_esm();
    init_computer_use_tool_pb();
    (function(CursorType2) {
      CursorType2[CursorType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CursorType2[CursorType2["ARROW"] = 1] = "ARROW";
      CursorType2[CursorType2["POINTER"] = 2] = "POINTER";
      CursorType2[CursorType2["TEXT"] = 3] = "TEXT";
      CursorType2[CursorType2["WAIT"] = 4] = "WAIT";
      CursorType2[CursorType2["CROSSHAIR"] = 5] = "CROSSHAIR";
      CursorType2[CursorType2["MOVE"] = 6] = "MOVE";
      CursorType2[CursorType2["RESIZE_NS"] = 7] = "RESIZE_NS";
      CursorType2[CursorType2["RESIZE_EW"] = 8] = "RESIZE_EW";
      CursorType2[CursorType2["RESIZE_NWSE"] = 9] = "RESIZE_NWSE";
      CursorType2[CursorType2["RESIZE_NESW"] = 10] = "RESIZE_NESW";
      CursorType2[CursorType2["NOT_ALLOWED"] = 11] = "NOT_ALLOWED";
      CursorType2[CursorType2["GRAB"] = 12] = "GRAB";
      CursorType2[CursorType2["GRABBING"] = 13] = "GRABBING";
    })(CursorType || (CursorType = {}));
    proto3.util.setEnumType(CursorType, "agent.v1.CursorType", [
      { no: 0, name: "CURSOR_TYPE_UNSPECIFIED" },
      { no: 1, name: "CURSOR_TYPE_ARROW" },
      { no: 2, name: "CURSOR_TYPE_POINTER" },
      { no: 3, name: "CURSOR_TYPE_TEXT" },
      { no: 4, name: "CURSOR_TYPE_WAIT" },
      { no: 5, name: "CURSOR_TYPE_CROSSHAIR" },
      { no: 6, name: "CURSOR_TYPE_MOVE" },
      { no: 7, name: "CURSOR_TYPE_RESIZE_NS" },
      { no: 8, name: "CURSOR_TYPE_RESIZE_EW" },
      { no: 9, name: "CURSOR_TYPE_RESIZE_NWSE" },
      { no: 10, name: "CURSOR_TYPE_RESIZE_NESW" },
      { no: 11, name: "CURSOR_TYPE_NOT_ALLOWED" },
      { no: 12, name: "CURSOR_TYPE_GRAB" },
      { no: 13, name: "CURSOR_TYPE_GRABBING" }
    ]);
    (function(MotionStyle2) {
      MotionStyle2[MotionStyle2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      MotionStyle2[MotionStyle2["SLOW"] = 1] = "SLOW";
      MotionStyle2[MotionStyle2["MELLOW"] = 2] = "MELLOW";
      MotionStyle2[MotionStyle2["QUICK"] = 3] = "QUICK";
      MotionStyle2[MotionStyle2["RAPID"] = 4] = "RAPID";
    })(MotionStyle || (MotionStyle = {}));
    proto3.util.setEnumType(MotionStyle, "agent.v1.MotionStyle", [
      { no: 0, name: "MOTION_STYLE_UNSPECIFIED" },
      { no: 1, name: "MOTION_STYLE_SLOW" },
      { no: 2, name: "MOTION_STYLE_MELLOW" },
      { no: 3, name: "MOTION_STYLE_QUICK" },
      { no: 4, name: "MOTION_STYLE_RAPID" }
    ]);
    (function(IdleClassification2) {
      IdleClassification2[IdleClassification2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      IdleClassification2[IdleClassification2["LOADING_WAIT"] = 1] = "LOADING_WAIT";
      IdleClassification2[IdleClassification2["VIEWING_RESULT"] = 2] = "VIEWING_RESULT";
      IdleClassification2[IdleClassification2["THINKING_PAUSE"] = 3] = "THINKING_PAUSE";
      IdleClassification2[IdleClassification2["LONG_OPERATION"] = 4] = "LONG_OPERATION";
    })(IdleClassification || (IdleClassification = {}));
    proto3.util.setEnumType(IdleClassification, "agent.v1.IdleClassification", [
      { no: 0, name: "IDLE_CLASSIFICATION_UNSPECIFIED" },
      { no: 1, name: "IDLE_CLASSIFICATION_LOADING_WAIT" },
      { no: 2, name: "IDLE_CLASSIFICATION_VIEWING_RESULT" },
      { no: 3, name: "IDLE_CLASSIFICATION_THINKING_PAUSE" },
      { no: 4, name: "IDLE_CLASSIFICATION_LONG_OPERATION" }
    ]);
    (function(ClickType2) {
      ClickType2[ClickType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ClickType2[ClickType2["SINGLE"] = 1] = "SINGLE";
      ClickType2[ClickType2["DOUBLE"] = 2] = "DOUBLE";
      ClickType2[ClickType2["TRIPLE"] = 3] = "TRIPLE";
      ClickType2[ClickType2["RIGHT"] = 4] = "RIGHT";
      ClickType2[ClickType2["MIDDLE"] = 5] = "MIDDLE";
    })(ClickType || (ClickType = {}));
    proto3.util.setEnumType(ClickType, "agent.v1.ClickType", [
      { no: 0, name: "CLICK_TYPE_UNSPECIFIED" },
      { no: 1, name: "CLICK_TYPE_SINGLE" },
      { no: 2, name: "CLICK_TYPE_DOUBLE" },
      { no: 3, name: "CLICK_TYPE_TRIPLE" },
      { no: 4, name: "CLICK_TYPE_RIGHT" },
      { no: 5, name: "CLICK_TYPE_MIDDLE" }
    ]);
    (function(KeystrokeEventType2) {
      KeystrokeEventType2[KeystrokeEventType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      KeystrokeEventType2[KeystrokeEventType2["KEY_COMBO"] = 1] = "KEY_COMBO";
      KeystrokeEventType2[KeystrokeEventType2["KEY_SINGLE"] = 2] = "KEY_SINGLE";
      KeystrokeEventType2[KeystrokeEventType2["TEXT_TYPED"] = 3] = "TEXT_TYPED";
    })(KeystrokeEventType || (KeystrokeEventType = {}));
    proto3.util.setEnumType(KeystrokeEventType, "agent.v1.KeystrokeEventType", [
      { no: 0, name: "KEYSTROKE_EVENT_TYPE_UNSPECIFIED" },
      { no: 1, name: "KEYSTROKE_EVENT_TYPE_KEY_COMBO" },
      { no: 2, name: "KEYSTROKE_EVENT_TYPE_KEY_SINGLE" },
      { no: 3, name: "KEYSTROKE_EVENT_TYPE_TEXT_TYPED" }
    ]);
    InputEvent = class _InputEvent extends Message {
      constructor(data) {
        super();
        this.executionTimestampMs = protoInt64.zero;
        this.commandDurationMs = protoInt64.zero;
        this.cursorTypeAfter = CursorType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _InputEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _InputEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _InputEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InputEvent, a, b2);
      }
    };
    InputEvent.runtime = proto3;
    InputEvent.typeName = "agent.v1.InputEvent";
    InputEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "execution_timestamp_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "action", kind: "message", T: ComputerUseAction },
      {
        no: 3,
        name: "command_duration_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "position_before", kind: "message", T: Coordinate },
      { no: 5, name: "position_after", kind: "message", T: Coordinate },
      { no: 6, name: "cursor_type_after", kind: "enum", T: proto3.getEnumType(CursorType) }
    ]);
    CursorPathKeyframe = class _CursorPathKeyframe extends Message {
      constructor(data) {
        super();
        this.videoTimestampMs = protoInt64.zero;
        this.x = 0;
        this.y = 0;
        this.cursorType = CursorType.UNSPECIFIED;
        this.velocity = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorPathKeyframe().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorPathKeyframe().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorPathKeyframe().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorPathKeyframe, a, b2);
      }
    };
    CursorPathKeyframe.runtime = proto3;
    CursorPathKeyframe.typeName = "agent.v1.CursorPathKeyframe";
    CursorPathKeyframe.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "video_timestamp_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "x",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "y",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "cursor_type", kind: "enum", T: proto3.getEnumType(CursorType) },
      {
        no: 5,
        name: "velocity",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    CursorPath = class _CursorPath extends Message {
      constructor(data) {
        super();
        this.style = MotionStyle.UNSPECIFIED;
        this.keyframes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CursorPath().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CursorPath().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CursorPath().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CursorPath, a, b2);
      }
    };
    CursorPath.runtime = proto3;
    CursorPath.typeName = "agent.v1.CursorPath";
    CursorPath.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "style", kind: "enum", T: proto3.getEnumType(MotionStyle) },
      { no: 2, name: "keyframes", kind: "message", T: CursorPathKeyframe, repeated: true }
    ]);
    ZoomCandidate = class _ZoomCandidate extends Message {
      constructor(data) {
        super();
        this.startMs = protoInt64.zero;
        this.endMs = protoInt64.zero;
        this.centerX = 0;
        this.centerY = 0;
        this.suggestedZoom = 0;
        this.actionType = "";
        this.actionIndex = 0;
        this.importanceScore = 0;
        this.context = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ZoomCandidate().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ZoomCandidate().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ZoomCandidate().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ZoomCandidate, a, b2);
      }
    };
    ZoomCandidate.runtime = proto3;
    ZoomCandidate.typeName = "agent.v1.ZoomCandidate";
    ZoomCandidate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "end_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "center_x",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "center_y",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "suggested_zoom",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 6,
        name: "action_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "action_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 8,
        name: "importance_score",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 9,
        name: "context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IdlePeriod = class _IdlePeriod extends Message {
      constructor(data) {
        super();
        this.startMs = protoInt64.zero;
        this.endMs = protoInt64.zero;
        this.durationMs = protoInt64.zero;
        this.classification = IdleClassification.UNSPECIFIED;
        this.suggestedSpeed = 0;
        this.precedingActionType = "";
        this.followingActionType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _IdlePeriod().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _IdlePeriod().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _IdlePeriod().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IdlePeriod, a, b2);
      }
    };
    IdlePeriod.runtime = proto3;
    IdlePeriod.typeName = "agent.v1.IdlePeriod";
    IdlePeriod.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "end_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "duration_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "classification", kind: "enum", T: proto3.getEnumType(IdleClassification) },
      {
        no: 5,
        name: "suggested_speed",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 6,
        name: "preceding_action_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "following_action_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ClickEffectKeyframe = class _ClickEffectKeyframe extends Message {
      constructor(data) {
        super();
        this.videoTimestampMs = protoInt64.zero;
        this.x = 0;
        this.y = 0;
        this.clickType = ClickType.UNSPECIFIED;
        this.actionIndex = 0;
        this.hasModifiers = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ClickEffectKeyframe().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ClickEffectKeyframe().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ClickEffectKeyframe().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClickEffectKeyframe, a, b2);
      }
    };
    ClickEffectKeyframe.runtime = proto3;
    ClickEffectKeyframe.typeName = "agent.v1.ClickEffectKeyframe";
    ClickEffectKeyframe.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "video_timestamp_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "x",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "y",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "click_type", kind: "enum", T: proto3.getEnumType(ClickType) },
      {
        no: 5,
        name: "action_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "has_modifiers",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    KeystrokeEvent = class _KeystrokeEvent extends Message {
      constructor(data) {
        super();
        this.videoTimestampMs = protoInt64.zero;
        this.displayText = "";
        this.eventType = KeystrokeEventType.UNSPECIFIED;
        this.displayDurationMs = protoInt64.zero;
        this.actionIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _KeystrokeEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _KeystrokeEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _KeystrokeEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_KeystrokeEvent, a, b2);
      }
    };
    KeystrokeEvent.runtime = proto3;
    KeystrokeEvent.typeName = "agent.v1.KeystrokeEvent";
    KeystrokeEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "video_timestamp_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "display_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "event_type", kind: "enum", T: proto3.getEnumType(KeystrokeEventType) },
      {
        no: 4,
        name: "display_duration_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "action_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    DecisionInput = class _DecisionInput extends Message {
      constructor(data) {
        super();
        this.videoPath = "";
        this.videoDurationMs = protoInt64.zero;
        this.videoWidth = 0;
        this.videoHeight = 0;
        this.actionCount = 0;
        this.zoomCandidates = [];
        this.idlePeriods = [];
        this.clickEffects = [];
        this.keystrokeEvents = [];
        this.cursorPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DecisionInput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DecisionInput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DecisionInput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DecisionInput, a, b2);
      }
    };
    DecisionInput.runtime = proto3;
    DecisionInput.typeName = "agent.v1.DecisionInput";
    DecisionInput.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "video_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "video_duration_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "video_width",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "video_height",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "action_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 10, name: "zoom_candidates", kind: "message", T: ZoomCandidate, repeated: true },
      { no: 11, name: "idle_periods", kind: "message", T: IdlePeriod, repeated: true },
      { no: 12, name: "click_effects", kind: "message", T: ClickEffectKeyframe, repeated: true },
      { no: 13, name: "keystroke_events", kind: "message", T: KeystrokeEvent, repeated: true },
      { no: 20, name: "cursor_paths", kind: "message", T: CursorPath, repeated: true }
    ]);
    ZoomSelection = class _ZoomSelection extends Message {
      constructor(data) {
        super();
        this.candidateIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ZoomSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ZoomSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ZoomSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ZoomSelection, a, b2);
      }
    };
    ZoomSelection.runtime = proto3;
    ZoomSelection.typeName = "agent.v1.ZoomSelection";
    ZoomSelection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "candidate_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "zoom_override", kind: "scalar", T: 2, opt: true },
      { no: 3, name: "start_ms_override", kind: "scalar", T: 3, opt: true },
      { no: 4, name: "end_ms_override", kind: "scalar", T: 3, opt: true }
    ]);
    SpeedupSelection = class _SpeedupSelection extends Message {
      constructor(data) {
        super();
        this.candidateIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SpeedupSelection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SpeedupSelection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SpeedupSelection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpeedupSelection, a, b2);
      }
    };
    SpeedupSelection.runtime = proto3;
    SpeedupSelection.typeName = "agent.v1.SpeedupSelection";
    SpeedupSelection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "candidate_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "speed_override", kind: "scalar", T: 2, opt: true }
    ]);
    DecisionOutput = class _DecisionOutput extends Message {
      constructor(data) {
        super();
        this.cursorStyle = MotionStyle.UNSPECIFIED;
        this.selectedZooms = [];
        this.selectedSpeedups = [];
        this.showClickEffects = false;
        this.selectedClickEffects = [];
        this.showKeystrokes = false;
        this.cuts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DecisionOutput().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DecisionOutput().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DecisionOutput().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DecisionOutput, a, b2);
      }
    };
    DecisionOutput.runtime = proto3;
    DecisionOutput.typeName = "agent.v1.DecisionOutput";
    DecisionOutput.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cursor_style", kind: "enum", T: proto3.getEnumType(MotionStyle) },
      { no: 2, name: "selected_zooms", kind: "message", T: ZoomSelection, repeated: true },
      { no: 3, name: "selected_speedups", kind: "message", T: SpeedupSelection, repeated: true },
      {
        no: 4,
        name: "show_click_effects",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "selected_click_effects", kind: "scalar", T: 5, repeated: true },
      {
        no: 6,
        name: "show_keystrokes",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "cuts", kind: "message", T: VideoCut, repeated: true }
    ]);
    VideoCut = class _VideoCut extends Message {
      constructor(data) {
        super();
        this.startMs = protoInt64.zero;
        this.endMs = protoInt64.zero;
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _VideoCut().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _VideoCut().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _VideoCut().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoCut, a, b2);
      }
    };
    VideoCut.runtime = proto3;
    VideoCut.typeName = "agent.v1.VideoCut";
    VideoCut.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "end_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RecordingDataPackage = class _RecordingDataPackage extends Message {
      constructor(data) {
        super();
        this.rawVideoPath = "";
        this.durationMs = protoInt64.zero;
        this.displayWidth = 0;
        this.displayHeight = 0;
        this.apiWidth = 0;
        this.apiHeight = 0;
        this.recordingStartEpochMs = protoInt64.zero;
        this.inputEvents = [];
        this.cursorPaths = [];
        this.zoomCandidates = [];
        this.idlePeriods = [];
        this.clickEffects = [];
        this.keystrokeEvents = [];
        this.polishedVideoPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RecordingDataPackage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RecordingDataPackage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RecordingDataPackage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RecordingDataPackage, a, b2);
      }
    };
    RecordingDataPackage.runtime = proto3;
    RecordingDataPackage.typeName = "agent.v1.RecordingDataPackage";
    RecordingDataPackage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "raw_video_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "duration_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "display_width",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "display_height",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "api_width",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "api_height",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "recording_start_epoch_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 10, name: "input_events", kind: "message", T: InputEvent, repeated: true },
      { no: 20, name: "cursor_paths", kind: "message", T: CursorPath, repeated: true },
      { no: 30, name: "zoom_candidates", kind: "message", T: ZoomCandidate, repeated: true },
      { no: 31, name: "idle_periods", kind: "message", T: IdlePeriod, repeated: true },
      { no: 32, name: "click_effects", kind: "message", T: ClickEffectKeyframe, repeated: true },
      { no: 33, name: "keystroke_events", kind: "message", T: KeystrokeEvent, repeated: true },
      { no: 40, name: "decision_input", kind: "message", T: DecisionInput },
      { no: 41, name: "decision_output", kind: "message", T: DecisionOutput },
      {
        no: 50,
        name: "polished_video_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

