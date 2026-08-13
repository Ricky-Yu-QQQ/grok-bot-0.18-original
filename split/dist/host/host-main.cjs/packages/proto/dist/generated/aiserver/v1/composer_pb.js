// ../packages/proto/dist/generated/aiserver/v1/composer_pb.js
var ComposerCapabilityRequest, ComposerCapabilityRequest_ComposerCapabilityType, ComposerCapabilityRequest_ToolType, ComposerCapabilityRequest_ToolSchema, ComposerCapabilityRequest_SchemaProperty, ComposerCapabilityRequest_LoopOnLintsCapability, ComposerCapabilityRequest_LoopOnTestsCapability, ComposerCapabilityRequest_MegaPlannerCapability, ComposerCapabilityRequest_LoopOnCommandCapability, ComposerCapabilityRequest_ToolCallCapability, ComposerCapabilityRequest_DiffReviewCapability, ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff, ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk, ComposerCapabilityRequest_DecomposerCapability, ComposerCapabilityRequest_ContextPickingCapability, ComposerCapabilityRequest_EditTrailCapability, ComposerCapabilityRequest_AutoContextCapability, ComposerCapabilityRequest_ContextPlannerCapability, ComposerCapabilityRequest_RememberThisCapability, ComposerCapabilityRequest_CursorRulesCapability, ComposerCapabilityContext, ComposerCapabilityContext_SlackIntegrationContext, ComposerCapabilityContext_MicrosoftTeamsIntegrationContext, ComposerCapabilityContext_GithubPRContext;
var init_composer_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/composer_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb();
    ComposerCapabilityRequest = class _ComposerCapabilityRequest extends Message {
      constructor(data) {
        super();
        this.type = ComposerCapabilityRequest_ComposerCapabilityType.UNSPECIFIED;
        this.data = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest, a, b2);
      }
    };
    ComposerCapabilityRequest.runtime = proto3;
    ComposerCapabilityRequest.typeName = "aiserver.v1.ComposerCapabilityRequest";
    ComposerCapabilityRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(ComposerCapabilityRequest_ComposerCapabilityType) },
      { no: 2, name: "loop_on_lints", kind: "message", T: ComposerCapabilityRequest_LoopOnLintsCapability, oneof: "data" },
      { no: 3, name: "loop_on_tests", kind: "message", T: ComposerCapabilityRequest_LoopOnTestsCapability, oneof: "data" },
      { no: 4, name: "mega_planner", kind: "message", T: ComposerCapabilityRequest_MegaPlannerCapability, oneof: "data" },
      { no: 5, name: "loop_on_command", kind: "message", T: ComposerCapabilityRequest_LoopOnCommandCapability, oneof: "data" },
      { no: 6, name: "tool_call", kind: "message", T: ComposerCapabilityRequest_ToolCallCapability, oneof: "data" },
      { no: 7, name: "diff_review", kind: "message", T: ComposerCapabilityRequest_DiffReviewCapability, oneof: "data" },
      { no: 8, name: "context_picking", kind: "message", T: ComposerCapabilityRequest_ContextPickingCapability, oneof: "data" },
      { no: 9, name: "edit_trail", kind: "message", T: ComposerCapabilityRequest_EditTrailCapability, oneof: "data" },
      { no: 10, name: "auto_context", kind: "message", T: ComposerCapabilityRequest_AutoContextCapability, oneof: "data" },
      { no: 11, name: "context_planner", kind: "message", T: ComposerCapabilityRequest_ContextPlannerCapability, oneof: "data" },
      { no: 12, name: "remember_this", kind: "message", T: ComposerCapabilityRequest_RememberThisCapability, oneof: "data" },
      { no: 13, name: "decomposer", kind: "message", T: ComposerCapabilityRequest_DecomposerCapability, oneof: "data" },
      { no: 14, name: "cursor_rules", kind: "message", T: ComposerCapabilityRequest_CursorRulesCapability, oneof: "data" }
    ]);
    (function(ComposerCapabilityRequest_ComposerCapabilityType2) {
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["LOOP_ON_LINTS"] = 1] = "LOOP_ON_LINTS";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["LOOP_ON_TESTS"] = 2] = "LOOP_ON_TESTS";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["MEGA_PLANNER"] = 3] = "MEGA_PLANNER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["LOOP_ON_COMMAND"] = 4] = "LOOP_ON_COMMAND";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["TOOL_CALL"] = 5] = "TOOL_CALL";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["DIFF_REVIEW"] = 6] = "DIFF_REVIEW";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["CONTEXT_PICKING"] = 7] = "CONTEXT_PICKING";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["EDIT_TRAIL"] = 8] = "EDIT_TRAIL";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["AUTO_CONTEXT"] = 9] = "AUTO_CONTEXT";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["CONTEXT_PLANNER"] = 10] = "CONTEXT_PLANNER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["DIFF_HISTORY"] = 11] = "DIFF_HISTORY";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["REMEMBER_THIS"] = 12] = "REMEMBER_THIS";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["DECOMPOSER"] = 13] = "DECOMPOSER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["USES_CODEBASE"] = 14] = "USES_CODEBASE";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["TOOL_FORMER"] = 15] = "TOOL_FORMER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["CURSOR_RULES"] = 16] = "CURSOR_RULES";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["TOKEN_COUNTER"] = 17] = "TOKEN_COUNTER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["USAGE_DATA"] = 18] = "USAGE_DATA";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["CHIMES"] = 19] = "CHIMES";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["CODE_DECAY_TRACKER"] = 20] = "CODE_DECAY_TRACKER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["BACKGROUND_COMPOSER"] = 21] = "BACKGROUND_COMPOSER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["SUMMARIZATION"] = 22] = "SUMMARIZATION";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["AI_CODE_TRACKING"] = 23] = "AI_CODE_TRACKING";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["QUEUING"] = 24] = "QUEUING";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["MEMORIES"] = 25] = "MEMORIES";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["RCP_LOGS"] = 26] = "RCP_LOGS";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["KNOWLEDGE_FETCH"] = 27] = "KNOWLEDGE_FETCH";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["SLACK_INTEGRATION"] = 28] = "SLACK_INTEGRATION";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["SUB_COMPOSER"] = 29] = "SUB_COMPOSER";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["THINKING"] = 30] = "THINKING";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["CONTEXT_WINDOW"] = 31] = "CONTEXT_WINDOW";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["ONLINE_METRICS"] = 32] = "ONLINE_METRICS";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["NOTIFICATIONS"] = 33] = "NOTIFICATIONS";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["SPEC"] = 34] = "SPEC";
      ComposerCapabilityRequest_ComposerCapabilityType2[ComposerCapabilityRequest_ComposerCapabilityType2["BROWSER_AGENT"] = 35] = "BROWSER_AGENT";
    })(ComposerCapabilityRequest_ComposerCapabilityType || (ComposerCapabilityRequest_ComposerCapabilityType = {}));
    proto3.util.setEnumType(ComposerCapabilityRequest_ComposerCapabilityType, "aiserver.v1.ComposerCapabilityRequest.ComposerCapabilityType", [
      { no: 0, name: "COMPOSER_CAPABILITY_TYPE_UNSPECIFIED" },
      { no: 1, name: "COMPOSER_CAPABILITY_TYPE_LOOP_ON_LINTS" },
      { no: 2, name: "COMPOSER_CAPABILITY_TYPE_LOOP_ON_TESTS" },
      { no: 3, name: "COMPOSER_CAPABILITY_TYPE_MEGA_PLANNER" },
      { no: 4, name: "COMPOSER_CAPABILITY_TYPE_LOOP_ON_COMMAND" },
      { no: 5, name: "COMPOSER_CAPABILITY_TYPE_TOOL_CALL" },
      { no: 6, name: "COMPOSER_CAPABILITY_TYPE_DIFF_REVIEW" },
      { no: 7, name: "COMPOSER_CAPABILITY_TYPE_CONTEXT_PICKING" },
      { no: 8, name: "COMPOSER_CAPABILITY_TYPE_EDIT_TRAIL" },
      { no: 9, name: "COMPOSER_CAPABILITY_TYPE_AUTO_CONTEXT" },
      { no: 10, name: "COMPOSER_CAPABILITY_TYPE_CONTEXT_PLANNER" },
      { no: 11, name: "COMPOSER_CAPABILITY_TYPE_DIFF_HISTORY" },
      { no: 12, name: "COMPOSER_CAPABILITY_TYPE_REMEMBER_THIS" },
      { no: 13, name: "COMPOSER_CAPABILITY_TYPE_DECOMPOSER" },
      { no: 14, name: "COMPOSER_CAPABILITY_TYPE_USES_CODEBASE" },
      { no: 15, name: "COMPOSER_CAPABILITY_TYPE_TOOL_FORMER" },
      { no: 16, name: "COMPOSER_CAPABILITY_TYPE_CURSOR_RULES" },
      { no: 17, name: "COMPOSER_CAPABILITY_TYPE_TOKEN_COUNTER" },
      { no: 18, name: "COMPOSER_CAPABILITY_TYPE_USAGE_DATA" },
      { no: 19, name: "COMPOSER_CAPABILITY_TYPE_CHIMES" },
      { no: 20, name: "COMPOSER_CAPABILITY_TYPE_CODE_DECAY_TRACKER" },
      { no: 21, name: "COMPOSER_CAPABILITY_TYPE_BACKGROUND_COMPOSER" },
      { no: 22, name: "COMPOSER_CAPABILITY_TYPE_SUMMARIZATION" },
      { no: 23, name: "COMPOSER_CAPABILITY_TYPE_AI_CODE_TRACKING" },
      { no: 24, name: "COMPOSER_CAPABILITY_TYPE_QUEUING" },
      { no: 25, name: "COMPOSER_CAPABILITY_TYPE_MEMORIES" },
      { no: 26, name: "COMPOSER_CAPABILITY_TYPE_RCP_LOGS" },
      { no: 27, name: "COMPOSER_CAPABILITY_TYPE_KNOWLEDGE_FETCH" },
      { no: 28, name: "COMPOSER_CAPABILITY_TYPE_SLACK_INTEGRATION" },
      { no: 29, name: "COMPOSER_CAPABILITY_TYPE_SUB_COMPOSER" },
      { no: 30, name: "COMPOSER_CAPABILITY_TYPE_THINKING" },
      { no: 31, name: "COMPOSER_CAPABILITY_TYPE_CONTEXT_WINDOW" },
      { no: 32, name: "COMPOSER_CAPABILITY_TYPE_ONLINE_METRICS" },
      { no: 33, name: "COMPOSER_CAPABILITY_TYPE_NOTIFICATIONS" },
      { no: 34, name: "COMPOSER_CAPABILITY_TYPE_SPEC" },
      { no: 35, name: "COMPOSER_CAPABILITY_TYPE_BROWSER_AGENT" }
    ]);
    (function(ComposerCapabilityRequest_ToolType2) {
      ComposerCapabilityRequest_ToolType2[ComposerCapabilityRequest_ToolType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ComposerCapabilityRequest_ToolType2[ComposerCapabilityRequest_ToolType2["ADD_FILE_TO_CONTEXT"] = 1] = "ADD_FILE_TO_CONTEXT";
      ComposerCapabilityRequest_ToolType2[ComposerCapabilityRequest_ToolType2["ITERATE"] = 3] = "ITERATE";
      ComposerCapabilityRequest_ToolType2[ComposerCapabilityRequest_ToolType2["REMOVE_FILE_FROM_CONTEXT"] = 4] = "REMOVE_FILE_FROM_CONTEXT";
      ComposerCapabilityRequest_ToolType2[ComposerCapabilityRequest_ToolType2["SEMANTIC_SEARCH_CODEBASE"] = 5] = "SEMANTIC_SEARCH_CODEBASE";
    })(ComposerCapabilityRequest_ToolType || (ComposerCapabilityRequest_ToolType = {}));
    proto3.util.setEnumType(ComposerCapabilityRequest_ToolType, "aiserver.v1.ComposerCapabilityRequest.ToolType", [
      { no: 0, name: "TOOL_TYPE_UNSPECIFIED" },
      { no: 1, name: "TOOL_TYPE_ADD_FILE_TO_CONTEXT" },
      { no: 3, name: "TOOL_TYPE_ITERATE" },
      { no: 4, name: "TOOL_TYPE_REMOVE_FILE_FROM_CONTEXT" },
      { no: 5, name: "TOOL_TYPE_SEMANTIC_SEARCH_CODEBASE" }
    ]);
    ComposerCapabilityRequest_ToolSchema = class _ComposerCapabilityRequest_ToolSchema extends Message {
      constructor(data) {
        super();
        this.type = ComposerCapabilityRequest_ToolType.UNSPECIFIED;
        this.name = "";
        this.properties = {};
        this.required = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_ToolSchema().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_ToolSchema().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_ToolSchema().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_ToolSchema, a, b2);
      }
    };
    ComposerCapabilityRequest_ToolSchema.runtime = proto3;
    ComposerCapabilityRequest_ToolSchema.typeName = "aiserver.v1.ComposerCapabilityRequest.ToolSchema";
    ComposerCapabilityRequest_ToolSchema.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(ComposerCapabilityRequest_ToolType) },
      {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "properties", kind: "map", K: 9, V: { kind: "message", T: ComposerCapabilityRequest_SchemaProperty } },
      { no: 4, name: "required", kind: "scalar", T: 9, repeated: true }
    ]);
    ComposerCapabilityRequest_SchemaProperty = class _ComposerCapabilityRequest_SchemaProperty extends Message {
      constructor(data) {
        super();
        this.type = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_SchemaProperty().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_SchemaProperty().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_SchemaProperty().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_SchemaProperty, a, b2);
      }
    };
    ComposerCapabilityRequest_SchemaProperty.runtime = proto3;
    ComposerCapabilityRequest_SchemaProperty.typeName = "aiserver.v1.ComposerCapabilityRequest.SchemaProperty";
    ComposerCapabilityRequest_SchemaProperty.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "description", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityRequest_LoopOnLintsCapability = class _ComposerCapabilityRequest_LoopOnLintsCapability extends Message {
      constructor(data) {
        super();
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_LoopOnLintsCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_LoopOnLintsCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_LoopOnLintsCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_LoopOnLintsCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_LoopOnLintsCapability.runtime = proto3;
    ComposerCapabilityRequest_LoopOnLintsCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.LoopOnLintsCapability";
    ComposerCapabilityRequest_LoopOnLintsCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "linter_errors", kind: "message", T: LinterErrors, repeated: true },
      { no: 2, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityRequest_LoopOnTestsCapability = class _ComposerCapabilityRequest_LoopOnTestsCapability extends Message {
      constructor(data) {
        super();
        this.testNames = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_LoopOnTestsCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_LoopOnTestsCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_LoopOnTestsCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_LoopOnTestsCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_LoopOnTestsCapability.runtime = proto3;
    ComposerCapabilityRequest_LoopOnTestsCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.LoopOnTestsCapability";
    ComposerCapabilityRequest_LoopOnTestsCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "test_names", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityRequest_MegaPlannerCapability = class _ComposerCapabilityRequest_MegaPlannerCapability extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_MegaPlannerCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_MegaPlannerCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_MegaPlannerCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_MegaPlannerCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_MegaPlannerCapability.runtime = proto3;
    ComposerCapabilityRequest_MegaPlannerCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.MegaPlannerCapability";
    ComposerCapabilityRequest_MegaPlannerCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityRequest_LoopOnCommandCapability = class _ComposerCapabilityRequest_LoopOnCommandCapability extends Message {
      constructor(data) {
        super();
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_LoopOnCommandCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_LoopOnCommandCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_LoopOnCommandCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_LoopOnCommandCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_LoopOnCommandCapability.runtime = proto3;
    ComposerCapabilityRequest_LoopOnCommandCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.LoopOnCommandCapability";
    ComposerCapabilityRequest_LoopOnCommandCapability.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "output", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "exit_code", kind: "scalar", T: 5, opt: true }
    ]);
    ComposerCapabilityRequest_ToolCallCapability = class _ComposerCapabilityRequest_ToolCallCapability extends Message {
      constructor(data) {
        super();
        this.toolSchemas = [];
        this.relevantFiles = [];
        this.filesInContext = [];
        this.semanticSearchFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_ToolCallCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_ToolCallCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_ToolCallCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_ToolCallCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_ToolCallCapability.runtime = proto3;
    ComposerCapabilityRequest_ToolCallCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.ToolCallCapability";
    ComposerCapabilityRequest_ToolCallCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "tool_schemas", kind: "message", T: ComposerCapabilityRequest_ToolSchema, repeated: true },
      { no: 3, name: "relevant_files", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "files_in_context", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "semantic_search_files", kind: "scalar", T: 9, repeated: true }
    ]);
    ComposerCapabilityRequest_DiffReviewCapability = class _ComposerCapabilityRequest_DiffReviewCapability extends Message {
      constructor(data) {
        super();
        this.diffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_DiffReviewCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_DiffReviewCapability.runtime = proto3;
    ComposerCapabilityRequest_DiffReviewCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability";
    ComposerCapabilityRequest_DiffReviewCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "diffs", kind: "message", T: ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff, repeated: true }
    ]);
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff = class _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.chunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff, a, b2);
      }
    };
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff.runtime = proto3;
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff.typeName = "aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff";
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "chunks", kind: "message", T: ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk, repeated: true }
    ]);
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk = class _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk extends Message {
      constructor(data) {
        super();
        this.oldLines = [];
        this.newLines = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk, a, b2);
      }
    };
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk.runtime = proto3;
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk.typeName = "aiserver.v1.ComposerCapabilityRequest.DiffReviewCapability.SimpleFileDiff.Chunk";
    ComposerCapabilityRequest_DiffReviewCapability_SimpleFileDiff_Chunk.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "old_lines", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "new_lines", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "old_range", kind: "message", T: LineRange },
      { no: 4, name: "new_range", kind: "message", T: LineRange }
    ]);
    ComposerCapabilityRequest_DecomposerCapability = class _ComposerCapabilityRequest_DecomposerCapability extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_DecomposerCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_DecomposerCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_DecomposerCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_DecomposerCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_DecomposerCapability.runtime = proto3;
    ComposerCapabilityRequest_DecomposerCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.DecomposerCapability";
    ComposerCapabilityRequest_DecomposerCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityRequest_ContextPickingCapability = class _ComposerCapabilityRequest_ContextPickingCapability extends Message {
      constructor(data) {
        super();
        this.potentialContextFiles = [];
        this.potentialContextCodeChunks = [];
        this.filesInContext = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_ContextPickingCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_ContextPickingCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_ContextPickingCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_ContextPickingCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_ContextPickingCapability.runtime = proto3;
    ComposerCapabilityRequest_ContextPickingCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.ContextPickingCapability";
    ComposerCapabilityRequest_ContextPickingCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "potential_context_files", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "potential_context_code_chunks", kind: "message", T: CodeChunk, repeated: true },
      { no: 4, name: "files_in_context", kind: "scalar", T: 9, repeated: true }
    ]);
    ComposerCapabilityRequest_EditTrailCapability = class _ComposerCapabilityRequest_EditTrailCapability extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_EditTrailCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_EditTrailCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_EditTrailCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_EditTrailCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_EditTrailCapability.runtime = proto3;
    ComposerCapabilityRequest_EditTrailCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.EditTrailCapability";
    ComposerCapabilityRequest_EditTrailCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityRequest_AutoContextCapability = class _ComposerCapabilityRequest_AutoContextCapability extends Message {
      constructor(data) {
        super();
        this.additionalFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_AutoContextCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_AutoContextCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_AutoContextCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_AutoContextCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_AutoContextCapability.runtime = proto3;
    ComposerCapabilityRequest_AutoContextCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.AutoContextCapability";
    ComposerCapabilityRequest_AutoContextCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "additional_files", kind: "scalar", T: 9, repeated: true }
    ]);
    ComposerCapabilityRequest_ContextPlannerCapability = class _ComposerCapabilityRequest_ContextPlannerCapability extends Message {
      constructor(data) {
        super();
        this.attachedCodeChunks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_ContextPlannerCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_ContextPlannerCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_ContextPlannerCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_ContextPlannerCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_ContextPlannerCapability.runtime = proto3;
    ComposerCapabilityRequest_ContextPlannerCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.ContextPlannerCapability";
    ComposerCapabilityRequest_ContextPlannerCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "attached_code_chunks", kind: "message", T: CodeChunk, repeated: true }
    ]);
    ComposerCapabilityRequest_RememberThisCapability = class _ComposerCapabilityRequest_RememberThisCapability extends Message {
      constructor(data) {
        super();
        this.memory = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_RememberThisCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_RememberThisCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_RememberThisCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_RememberThisCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_RememberThisCapability.runtime = proto3;
    ComposerCapabilityRequest_RememberThisCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.RememberThisCapability";
    ComposerCapabilityRequest_RememberThisCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "memory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ComposerCapabilityRequest_CursorRulesCapability = class _ComposerCapabilityRequest_CursorRulesCapability extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityRequest_CursorRulesCapability().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityRequest_CursorRulesCapability().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityRequest_CursorRulesCapability().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityRequest_CursorRulesCapability, a, b2);
      }
    };
    ComposerCapabilityRequest_CursorRulesCapability.runtime = proto3;
    ComposerCapabilityRequest_CursorRulesCapability.typeName = "aiserver.v1.ComposerCapabilityRequest.CursorRulesCapability";
    ComposerCapabilityRequest_CursorRulesCapability.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "custom_instructions", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityContext = class _ComposerCapabilityContext extends Message {
      constructor(data) {
        super();
        this.data = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityContext, a, b2);
      }
    };
    ComposerCapabilityContext.runtime = proto3;
    ComposerCapabilityContext.typeName = "aiserver.v1.ComposerCapabilityContext";
    ComposerCapabilityContext.fields = proto3.util.newFieldList(() => [
      { no: 27, name: "slack_integration", kind: "message", T: ComposerCapabilityContext_SlackIntegrationContext, oneof: "data" },
      { no: 28, name: "github_pr", kind: "message", T: ComposerCapabilityContext_GithubPRContext, oneof: "data" },
      { no: 29, name: "microsoft_teams_integration", kind: "message", T: ComposerCapabilityContext_MicrosoftTeamsIntegrationContext, oneof: "data" }
    ]);
    ComposerCapabilityContext_SlackIntegrationContext = class _ComposerCapabilityContext_SlackIntegrationContext extends Message {
      constructor(data) {
        super();
        this.thread = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityContext_SlackIntegrationContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityContext_SlackIntegrationContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityContext_SlackIntegrationContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityContext_SlackIntegrationContext, a, b2);
      }
    };
    ComposerCapabilityContext_SlackIntegrationContext.runtime = proto3;
    ComposerCapabilityContext_SlackIntegrationContext.typeName = "aiserver.v1.ComposerCapabilityContext.SlackIntegrationContext";
    ComposerCapabilityContext_SlackIntegrationContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "thread",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "channel_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "channel_purpose", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "channel_topic", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "sender_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "sender_id", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "sender_type", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "is_directly_addressed", kind: "scalar", T: 8, opt: true }
    ]);
    ComposerCapabilityContext_MicrosoftTeamsIntegrationContext = class _ComposerCapabilityContext_MicrosoftTeamsIntegrationContext extends Message {
      constructor(data) {
        super();
        this.thread = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityContext_MicrosoftTeamsIntegrationContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityContext_MicrosoftTeamsIntegrationContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityContext_MicrosoftTeamsIntegrationContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityContext_MicrosoftTeamsIntegrationContext, a, b2);
      }
    };
    ComposerCapabilityContext_MicrosoftTeamsIntegrationContext.runtime = proto3;
    ComposerCapabilityContext_MicrosoftTeamsIntegrationContext.typeName = "aiserver.v1.ComposerCapabilityContext.MicrosoftTeamsIntegrationContext";
    ComposerCapabilityContext_MicrosoftTeamsIntegrationContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "thread",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "channel_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "team_name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "channel_description", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "team_description", kind: "scalar", T: 9, opt: true }
    ]);
    ComposerCapabilityContext_GithubPRContext = class _ComposerCapabilityContext_GithubPRContext extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.description = "";
        this.comments = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ComposerCapabilityContext_GithubPRContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ComposerCapabilityContext_GithubPRContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ComposerCapabilityContext_GithubPRContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ComposerCapabilityContext_GithubPRContext, a, b2);
      }
    };
    ComposerCapabilityContext_GithubPRContext.runtime = proto3;
    ComposerCapabilityContext_GithubPRContext.typeName = "aiserver.v1.ComposerCapabilityContext.GithubPRContext";
    ComposerCapabilityContext_GithubPRContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "comments",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "ci_failures", kind: "scalar", T: 9, opt: true }
    ]);
  }
});

