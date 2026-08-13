// ../packages/proto/dist/generated/aiserver/v1/usage_pb.js
var UsageEventKind, ModelSelectionSnapshot, ModelSelectionSnapshot_ModelParameterValue, UsageEventDetails, UsageEventDetails_PromptHook, UsageEventDetails_BugFinderTriggerV1, UsageEventDetails_BugBot, UsageEventDetails_Chat, UsageEventDetails_FastApply, UsageEventDetails_Composer, UsageEventDetails_ToolCallComposer, UsageEventDetails_WarmComposer, UsageEventDetails_ContextChat, UsageEventDetails_CmdK, UsageEventDetails_TerminalCmdK, UsageEventDetails_AiReviewAcceptedComment, UsageEventDetails_InterpreterChat, UsageEventDetails_SlashEdit, UsageEvent, UsageEventDisplay, TokenUsage;
var init_usage_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/usage_pb.js"() {
    "use strict";
    init_esm();
    (function(UsageEventKind2) {
      UsageEventKind2[UsageEventKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      UsageEventKind2[UsageEventKind2["USAGE_BASED"] = 1] = "USAGE_BASED";
      UsageEventKind2[UsageEventKind2["USER_API_KEY"] = 2] = "USER_API_KEY";
      UsageEventKind2[UsageEventKind2["INCLUDED_IN_PRO"] = 3] = "INCLUDED_IN_PRO";
      UsageEventKind2[UsageEventKind2["INCLUDED_IN_BUSINESS"] = 4] = "INCLUDED_IN_BUSINESS";
      UsageEventKind2[UsageEventKind2["ERRORED_NOT_CHARGED"] = 5] = "ERRORED_NOT_CHARGED";
      UsageEventKind2[UsageEventKind2["ABORTED_NOT_CHARGED"] = 6] = "ABORTED_NOT_CHARGED";
      UsageEventKind2[UsageEventKind2["CUSTOM_SUBSCRIPTION"] = 7] = "CUSTOM_SUBSCRIPTION";
      UsageEventKind2[UsageEventKind2["INCLUDED_IN_PRO_PLUS"] = 8] = "INCLUDED_IN_PRO_PLUS";
      UsageEventKind2[UsageEventKind2["INCLUDED_IN_ULTRA"] = 9] = "INCLUDED_IN_ULTRA";
      UsageEventKind2[UsageEventKind2["FREE_CREDIT"] = 10] = "FREE_CREDIT";
    })(UsageEventKind || (UsageEventKind = {}));
    proto3.util.setEnumType(UsageEventKind, "aiserver.v1.UsageEventKind", [
      { no: 0, name: "USAGE_EVENT_KIND_UNSPECIFIED" },
      { no: 1, name: "USAGE_EVENT_KIND_USAGE_BASED" },
      { no: 2, name: "USAGE_EVENT_KIND_USER_API_KEY" },
      { no: 3, name: "USAGE_EVENT_KIND_INCLUDED_IN_PRO" },
      { no: 4, name: "USAGE_EVENT_KIND_INCLUDED_IN_BUSINESS" },
      { no: 5, name: "USAGE_EVENT_KIND_ERRORED_NOT_CHARGED" },
      { no: 6, name: "USAGE_EVENT_KIND_ABORTED_NOT_CHARGED" },
      { no: 7, name: "USAGE_EVENT_KIND_CUSTOM_SUBSCRIPTION" },
      { no: 8, name: "USAGE_EVENT_KIND_INCLUDED_IN_PRO_PLUS" },
      { no: 9, name: "USAGE_EVENT_KIND_INCLUDED_IN_ULTRA" },
      { no: 10, name: "USAGE_EVENT_KIND_FREE_CREDIT" }
    ]);
    ModelSelectionSnapshot = class _ModelSelectionSnapshot extends Message {
      constructor(data) {
        super();
        this.modelId = "";
        this.maxMode = false;
        this.parameters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelSelectionSnapshot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelSelectionSnapshot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelSelectionSnapshot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelSelectionSnapshot, a, b2);
      }
    };
    ModelSelectionSnapshot.runtime = proto3;
    ModelSelectionSnapshot.typeName = "aiserver.v1.ModelSelectionSnapshot";
    ModelSelectionSnapshot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "parameters", kind: "message", T: ModelSelectionSnapshot_ModelParameterValue, repeated: true }
    ]);
    ModelSelectionSnapshot_ModelParameterValue = class _ModelSelectionSnapshot_ModelParameterValue extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ModelSelectionSnapshot_ModelParameterValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ModelSelectionSnapshot_ModelParameterValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ModelSelectionSnapshot_ModelParameterValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ModelSelectionSnapshot_ModelParameterValue, a, b2);
      }
    };
    ModelSelectionSnapshot_ModelParameterValue.runtime = proto3;
    ModelSelectionSnapshot_ModelParameterValue.typeName = "aiserver.v1.ModelSelectionSnapshot.ModelParameterValue";
    ModelSelectionSnapshot_ModelParameterValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UsageEventDetails = class _UsageEventDetails extends Message {
      constructor(data) {
        super();
        this.feature = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails, a, b2);
      }
    };
    UsageEventDetails.runtime = proto3;
    UsageEventDetails.typeName = "aiserver.v1.UsageEventDetails";
    UsageEventDetails.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chat", kind: "message", T: UsageEventDetails_Chat, oneof: "feature" },
      { no: 2, name: "context_chat", kind: "message", T: UsageEventDetails_ContextChat, oneof: "feature" },
      { no: 3, name: "cmd_k", kind: "message", T: UsageEventDetails_CmdK, oneof: "feature" },
      { no: 4, name: "terminal_cmd_k", kind: "message", T: UsageEventDetails_TerminalCmdK, oneof: "feature" },
      { no: 5, name: "ai_review_accepted_comment", kind: "message", T: UsageEventDetails_AiReviewAcceptedComment, oneof: "feature" },
      { no: 6, name: "interpreter_chat", kind: "message", T: UsageEventDetails_InterpreterChat, oneof: "feature" },
      { no: 7, name: "slash_edit", kind: "message", T: UsageEventDetails_SlashEdit, oneof: "feature" },
      { no: 8, name: "composer", kind: "message", T: UsageEventDetails_Composer, oneof: "feature" },
      { no: 9, name: "fast_apply", kind: "message", T: UsageEventDetails_FastApply, oneof: "feature" },
      { no: 10, name: "warm_composer", kind: "message", T: UsageEventDetails_WarmComposer, oneof: "feature" },
      { no: 11, name: "bug_finder_trigger_v1", kind: "message", T: UsageEventDetails_BugFinderTriggerV1, oneof: "feature" },
      { no: 12, name: "tool_call_composer", kind: "message", T: UsageEventDetails_ToolCallComposer, oneof: "feature" },
      { no: 14, name: "bug_bot", kind: "message", T: UsageEventDetails_BugBot, oneof: "feature" },
      { no: 15, name: "prompt_hook", kind: "message", T: UsageEventDetails_PromptHook, oneof: "feature" },
      { no: 13, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 16, name: "override_num_requests_counted_millis", kind: "scalar", T: 5, opt: true },
      { no: 17, name: "routed_model", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "requested_model_selection", kind: "message", T: ModelSelectionSnapshot, opt: true },
      { no: 19, name: "effective_model_selection", kind: "message", T: ModelSelectionSnapshot, opt: true }
    ]);
    UsageEventDetails_PromptHook = class _UsageEventDetails_PromptHook extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_PromptHook().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_PromptHook().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_PromptHook().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_PromptHook, a, b2);
      }
    };
    UsageEventDetails_PromptHook.runtime = proto3;
    UsageEventDetails_PromptHook.typeName = "aiserver.v1.UsageEventDetails.PromptHook";
    UsageEventDetails_PromptHook.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 3, name: "max_mode", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_token_based_call", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_BugFinderTriggerV1 = class _UsageEventDetails_BugFinderTriggerV1 extends Message {
      constructor(data) {
        super();
        this.inBackgroundSubsidized = false;
        this.costCents = 0;
        this.isFast = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_BugFinderTriggerV1().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_BugFinderTriggerV1().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_BugFinderTriggerV1().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_BugFinderTriggerV1, a, b2);
      }
    };
    UsageEventDetails_BugFinderTriggerV1.runtime = proto3;
    UsageEventDetails_BugFinderTriggerV1.typeName = "aiserver.v1.UsageEventDetails.BugFinderTriggerV1";
    UsageEventDetails_BugFinderTriggerV1.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "in_background_subsidized",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "cost_cents",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "is_fast",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UsageEventDetails_BugBot = class _UsageEventDetails_BugBot extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        this.isTokenBasedCall = false;
        this.maxMode = false;
        this.discount = { case: void 0 };
        this.billingMode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_BugBot().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_BugBot().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_BugBot().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_BugBot, a, b2);
      }
    };
    UsageEventDetails_BugBot.runtime = proto3;
    UsageEventDetails_BugBot.typeName = "aiserver.v1.UsageEventDetails.BugBot";
    UsageEventDetails_BugBot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "token_usage", kind: "message", T: TokenUsage },
      {
        no: 3,
        name: "is_token_based_call",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "no_discount", kind: "message", T: Empty, oneof: "discount" },
      { no: 6, name: "free", kind: "message", T: Empty, oneof: "discount" },
      {
        no: 7,
        name: "billing_mode",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UsageEventDetails_Chat = class _UsageEventDetails_Chat extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_Chat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_Chat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_Chat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_Chat, a, b2);
      }
    };
    UsageEventDetails_Chat.runtime = proto3;
    UsageEventDetails_Chat.typeName = "aiserver.v1.UsageEventDetails.Chat";
    UsageEventDetails_Chat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 5, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_FastApply = class _UsageEventDetails_FastApply extends Message {
      constructor(data) {
        super();
        this.isOptimistic = false;
        this.willingToPayExtraForSpeed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_FastApply().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_FastApply().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_FastApply().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_FastApply, a, b2);
      }
    };
    UsageEventDetails_FastApply.runtime = proto3;
    UsageEventDetails_FastApply.typeName = "aiserver.v1.UsageEventDetails.FastApply";
    UsageEventDetails_FastApply.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_optimistic",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "willing_to_pay_extra_for_speed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UsageEventDetails_Composer = class _UsageEventDetails_Composer extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_Composer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_Composer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_Composer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_Composer, a, b2);
      }
    };
    UsageEventDetails_Composer.runtime = proto3;
    UsageEventDetails_Composer.typeName = "aiserver.v1.UsageEventDetails.Composer";
    UsageEventDetails_Composer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_headless", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 6, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_ToolCallComposer = class _UsageEventDetails_ToolCallComposer extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_ToolCallComposer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_ToolCallComposer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_ToolCallComposer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_ToolCallComposer, a, b2);
      }
    };
    UsageEventDetails_ToolCallComposer.runtime = proto3;
    UsageEventDetails_ToolCallComposer.typeName = "aiserver.v1.UsageEventDetails.ToolCallComposer";
    UsageEventDetails_ToolCallComposer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_headless", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 6, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_WarmComposer = class _UsageEventDetails_WarmComposer extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_WarmComposer().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_WarmComposer().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_WarmComposer().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_WarmComposer, a, b2);
      }
    };
    UsageEventDetails_WarmComposer.runtime = proto3;
    UsageEventDetails_WarmComposer.typeName = "aiserver.v1.UsageEventDetails.WarmComposer";
    UsageEventDetails_WarmComposer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_ContextChat = class _UsageEventDetails_ContextChat extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_ContextChat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_ContextChat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_ContextChat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_ContextChat, a, b2);
      }
    };
    UsageEventDetails_ContextChat.runtime = proto3;
    UsageEventDetails_ContextChat.typeName = "aiserver.v1.UsageEventDetails.ContextChat";
    UsageEventDetails_ContextChat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 5, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_CmdK = class _UsageEventDetails_CmdK extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_CmdK().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_CmdK().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_CmdK().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_CmdK, a, b2);
      }
    };
    UsageEventDetails_CmdK.runtime = proto3;
    UsageEventDetails_CmdK.typeName = "aiserver.v1.UsageEventDetails.CmdK";
    UsageEventDetails_CmdK.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 5, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_TerminalCmdK = class _UsageEventDetails_TerminalCmdK extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_TerminalCmdK().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_TerminalCmdK().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_TerminalCmdK().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_TerminalCmdK, a, b2);
      }
    };
    UsageEventDetails_TerminalCmdK.runtime = proto3;
    UsageEventDetails_TerminalCmdK.typeName = "aiserver.v1.UsageEventDetails.TerminalCmdK";
    UsageEventDetails_TerminalCmdK.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 5, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_AiReviewAcceptedComment = class _UsageEventDetails_AiReviewAcceptedComment extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_AiReviewAcceptedComment().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_AiReviewAcceptedComment().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_AiReviewAcceptedComment().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_AiReviewAcceptedComment, a, b2);
      }
    };
    UsageEventDetails_AiReviewAcceptedComment.runtime = proto3;
    UsageEventDetails_AiReviewAcceptedComment.typeName = "aiserver.v1.UsageEventDetails.AiReviewAcceptedComment";
    UsageEventDetails_AiReviewAcceptedComment.fields = proto3.util.newFieldList(() => []);
    UsageEventDetails_InterpreterChat = class _UsageEventDetails_InterpreterChat extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_InterpreterChat().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_InterpreterChat().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_InterpreterChat().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_InterpreterChat, a, b2);
      }
    };
    UsageEventDetails_InterpreterChat.runtime = proto3;
    UsageEventDetails_InterpreterChat.typeName = "aiserver.v1.UsageEventDetails.InterpreterChat";
    UsageEventDetails_InterpreterChat.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "override_num_requests_counted", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 5, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEventDetails_SlashEdit = class _UsageEventDetails_SlashEdit extends Message {
      constructor(data) {
        super();
        this.modelIntent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDetails_SlashEdit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDetails_SlashEdit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDetails_SlashEdit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDetails_SlashEdit, a, b2);
      }
    };
    UsageEventDetails_SlashEdit.runtime = proto3;
    UsageEventDetails_SlashEdit.typeName = "aiserver.v1.UsageEventDetails.SlashEdit";
    UsageEventDetails_SlashEdit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_intent",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "max_mode", kind: "scalar", T: 8, opt: true }
    ]);
    UsageEvent = class _UsageEvent extends Message {
      constructor(data) {
        super();
        this.timestamp = protoInt64.zero;
        this.isSlow = false;
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEvent().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEvent().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEvent().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEvent, a, b2);
      }
    };
    UsageEvent.runtime = proto3;
    UsageEvent.typeName = "aiserver.v1.UsageEvent";
    UsageEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "details", kind: "message", T: UsageEventDetails },
      { no: 3, name: "subscription_product_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "usage_price_id", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "is_slow",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "owning_user", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "owning_team", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "price_cents", kind: "scalar", T: 2, opt: true },
      { no: 10, name: "team_membership_type", kind: "scalar", T: 9, opt: true }
    ]);
    UsageEventDisplay = class _UsageEventDisplay extends Message {
      constructor(data) {
        super();
        this.timestamp = protoInt64.zero;
        this.model = "";
        this.kind = UsageEventKind.UNSPECIFIED;
        this.maxMode = false;
        this.requestsCosts = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UsageEventDisplay().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UsageEventDisplay().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UsageEventDisplay().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsageEventDisplay, a, b2);
      }
    };
    UsageEventDisplay.runtime = proto3;
    UsageEventDisplay.typeName = "aiserver.v1.UsageEventDisplay";
    UsageEventDisplay.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "timestamp",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "kind", kind: "enum", T: proto3.getEnumType(UsageEventKind) },
      { no: 4, name: "custom_subscription_name", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "max_mode",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "requests_costs",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 7, name: "usage_based_costs", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "is_token_based_call", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "token_usage", kind: "message", T: TokenUsage, opt: true },
      { no: 10, name: "owning_user", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "owning_team", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "user_email", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "cursor_token_fee", kind: "scalar", T: 2, opt: true },
      { no: 14, name: "is_chargeable", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "service_account_name", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "service_account_id", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "is_headless", kind: "scalar", T: 8, opt: true },
      { no: 18, name: "charged_cents", kind: "scalar", T: 2, opt: true },
      { no: 19, name: "cloud_agent_id", kind: "scalar", T: 9, opt: true },
      { no: 20, name: "automation_id", kind: "scalar", T: 9, opt: true },
      { no: 21, name: "automation_managed_type", kind: "scalar", T: 9, opt: true },
      { no: 22, name: "client_type", kind: "scalar", T: 9, opt: true },
      { no: 23, name: "conversation_id", kind: "scalar", T: 9, opt: true },
      { no: 24, name: "subscription_product_id", kind: "scalar", T: 9, opt: true }
    ]);
    TokenUsage = class _TokenUsage extends Message {
      constructor(data) {
        super();
        this.inputTokens = 0;
        this.outputTokens = 0;
        this.cacheWriteTokens = 0;
        this.cacheReadTokens = 0;
        this.totalCents = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _TokenUsage().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _TokenUsage().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _TokenUsage().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TokenUsage, a, b2);
      }
    };
    TokenUsage.runtime = proto3;
    TokenUsage.typeName = "aiserver.v1.TokenUsage";
    TokenUsage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "input_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "output_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "cache_write_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "cache_read_tokens",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "total_cents",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 6, name: "discount_percent_off", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "enterprise_usage_discount_percent", kind: "scalar", T: 2, opt: true }
    ]);
  }
});

