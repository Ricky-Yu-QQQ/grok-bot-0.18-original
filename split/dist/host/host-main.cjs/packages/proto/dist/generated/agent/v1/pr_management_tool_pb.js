// ../packages/proto/dist/generated/agent/v1/pr_management_tool_pb.js
var PullRequestStatus, PrManagementArgs, CreatePrAction, UpdatePrAction, PostCommentAction, ResolveCommentAction, GetCiStatusAction, SetPrStatusAction, PrManagementResult, PrManagementSuccess, PrManagementError, PrManagementRejected, PrManagementRegistered, PrManagementNeedsConfirmation, PrManagementToolCall, PrManagementRequestQuery;
var init_pr_management_tool_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/pr_management_tool_pb.js"() {
    "use strict";
    init_esm();
    (function(PullRequestStatus2) {
      PullRequestStatus2[PullRequestStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PullRequestStatus2[PullRequestStatus2["OPEN"] = 1] = "OPEN";
      PullRequestStatus2[PullRequestStatus2["CLOSED"] = 2] = "CLOSED";
    })(PullRequestStatus || (PullRequestStatus = {}));
    proto3.util.setEnumType(PullRequestStatus, "agent.v1.PullRequestStatus", [
      { no: 0, name: "PULL_REQUEST_STATUS_UNSPECIFIED" },
      { no: 1, name: "PULL_REQUEST_STATUS_OPEN" },
      { no: 2, name: "PULL_REQUEST_STATUS_CLOSED" }
    ]);
    PrManagementArgs = class _PrManagementArgs extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        this.action = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementArgs().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementArgs().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementArgs().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementArgs, a, b2);
      }
    };
    PrManagementArgs.runtime = proto3;
    PrManagementArgs.typeName = "agent.v1.PrManagementArgs";
    PrManagementArgs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "create_pr", kind: "message", T: CreatePrAction, oneof: "action" },
      { no: 3, name: "update_pr", kind: "message", T: UpdatePrAction, oneof: "action" },
      { no: 4, name: "post_comment", kind: "message", T: PostCommentAction, oneof: "action" },
      { no: 5, name: "resolve_comment", kind: "message", T: ResolveCommentAction, oneof: "action" },
      { no: 6, name: "get_ci_status", kind: "message", T: GetCiStatusAction, oneof: "action" },
      { no: 7, name: "set_pr_status", kind: "message", T: SetPrStatusAction, oneof: "action" }
    ]);
    CreatePrAction = class _CreatePrAction extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.branchName = "";
        this.addLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _CreatePrAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _CreatePrAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _CreatePrAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreatePrAction, a, b2);
      }
    };
    CreatePrAction.runtime = proto3;
    CreatePrAction.typeName = "agent.v1.CreatePrAction";
    CreatePrAction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "draft", kind: "scalar", T: 8, opt: true },
      {
        no: 5,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "add_labels", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "skip_branch_prefix_check", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "stack_on_pr_number", kind: "scalar", T: 3, opt: true }
    ]);
    UpdatePrAction = class _UpdatePrAction extends Message {
      constructor(data) {
        super();
        this.addLabels = [];
        this.removeLabels = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _UpdatePrAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UpdatePrAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UpdatePrAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePrAction, a, b2);
      }
    };
    UpdatePrAction.runtime = proto3;
    UpdatePrAction.typeName = "agent.v1.UpdatePrAction";
    UpdatePrAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "body", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "add_labels", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "remove_labels", kind: "scalar", T: 9, repeated: true },
      { no: 8, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "stack_on_pr_number", kind: "scalar", T: 3, opt: true },
      { no: 10, name: "clear_stack", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "draft", kind: "scalar", T: 8, opt: true }
    ]);
    PostCommentAction = class _PostCommentAction extends Message {
      constructor(data) {
        super();
        this.body = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PostCommentAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PostCommentAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PostCommentAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PostCommentAction, a, b2);
      }
    };
    PostCommentAction.runtime = proto3;
    PostCommentAction.typeName = "agent.v1.PostCommentAction";
    PostCommentAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "branch_name", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "in_reply_to", kind: "scalar", T: 3, opt: true },
      { no: 6, name: "path", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "line", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "start_line", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "side", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "reply_to_reference", kind: "scalar", T: 9, opt: true }
    ]);
    ResolveCommentAction = class _ResolveCommentAction extends Message {
      constructor(data) {
        super();
        this.commentId = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ResolveCommentAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ResolveCommentAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ResolveCommentAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveCommentAction, a, b2);
      }
    };
    ResolveCommentAction.runtime = proto3;
    ResolveCommentAction.typeName = "agent.v1.ResolveCommentAction";
    ResolveCommentAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "branch_name", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "comment_id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "comment_reference", kind: "scalar", T: 9, opt: true }
    ]);
    GetCiStatusAction = class _GetCiStatusAction extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetCiStatusAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetCiStatusAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetCiStatusAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCiStatusAction, a, b2);
      }
    };
    GetCiStatusAction.runtime = proto3;
    GetCiStatusAction.typeName = "agent.v1.GetCiStatusAction";
    GetCiStatusAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "repo_url", kind: "scalar", T: 9, opt: true }
    ]);
    SetPrStatusAction = class _SetPrStatusAction extends Message {
      constructor(data) {
        super();
        this.status = PullRequestStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SetPrStatusAction().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SetPrStatusAction().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SetPrStatusAction().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPrStatusAction, a, b2);
      }
    };
    SetPrStatusAction.runtime = proto3;
    SetPrStatusAction.typeName = "agent.v1.SetPrStatusAction";
    SetPrStatusAction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "status", kind: "enum", T: proto3.getEnumType(PullRequestStatus) }
    ]);
    PrManagementResult = class _PrManagementResult extends Message {
      constructor(data) {
        super();
        this.result = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementResult().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementResult().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementResult().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementResult, a, b2);
      }
    };
    PrManagementResult.runtime = proto3;
    PrManagementResult.typeName = "agent.v1.PrManagementResult";
    PrManagementResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "success", kind: "message", T: PrManagementSuccess, oneof: "result" },
      { no: 2, name: "error", kind: "message", T: PrManagementError, oneof: "result" },
      { no: 3, name: "rejected", kind: "message", T: PrManagementRejected, oneof: "result" },
      { no: 4, name: "registered", kind: "message", T: PrManagementRegistered, oneof: "result" },
      { no: 5, name: "needs_confirmation", kind: "message", T: PrManagementNeedsConfirmation, oneof: "result" }
    ]);
    PrManagementSuccess = class _PrManagementSuccess extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.prNumber = 0;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementSuccess().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementSuccess().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementSuccess().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementSuccess, a, b2);
      }
    };
    PrManagementSuccess.runtime = proto3;
    PrManagementSuccess.typeName = "agent.v1.PrManagementSuccess";
    PrManagementSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pr_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrManagementError = class _PrManagementError extends Message {
      constructor(data) {
        super();
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementError().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementError().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementError().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementError, a, b2);
      }
    };
    PrManagementError.runtime = proto3;
    PrManagementError.typeName = "agent.v1.PrManagementError";
    PrManagementError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrManagementRejected = class _PrManagementRejected extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementRejected().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementRejected().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementRejected().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementRejected, a, b2);
      }
    };
    PrManagementRejected.runtime = proto3;
    PrManagementRejected.typeName = "agent.v1.PrManagementRejected";
    PrManagementRejected.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrManagementRegistered = class _PrManagementRegistered extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.title = "";
        this.body = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementRegistered().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementRegistered().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementRegistered().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementRegistered, a, b2);
      }
    };
    PrManagementRegistered.runtime = proto3;
    PrManagementRegistered.typeName = "agent.v1.PrManagementRegistered";
    PrManagementRegistered.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "draft", kind: "scalar", T: 8, opt: true },
      {
        no: 6,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrManagementNeedsConfirmation = class _PrManagementNeedsConfirmation extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.discoveredPrUrl = "";
        this.discoveredPrNumber = 0;
        this.discoveredPrTitle = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementNeedsConfirmation().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementNeedsConfirmation().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementNeedsConfirmation().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementNeedsConfirmation, a, b2);
      }
    };
    PrManagementNeedsConfirmation.runtime = proto3;
    PrManagementNeedsConfirmation.typeName = "agent.v1.PrManagementNeedsConfirmation";
    PrManagementNeedsConfirmation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "discovered_pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "discovered_pr_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "discovered_pr_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrManagementToolCall = class _PrManagementToolCall extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementToolCall().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementToolCall().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementToolCall().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementToolCall, a, b2);
      }
    };
    PrManagementToolCall.runtime = proto3;
    PrManagementToolCall.typeName = "agent.v1.PrManagementToolCall";
    PrManagementToolCall.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: PrManagementArgs },
      { no: 2, name: "result", kind: "message", T: PrManagementResult }
    ]);
    PrManagementRequestQuery = class _PrManagementRequestQuery extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _PrManagementRequestQuery().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _PrManagementRequestQuery().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _PrManagementRequestQuery().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrManagementRequestQuery, a, b2);
      }
    };
    PrManagementRequestQuery.runtime = proto3;
    PrManagementRequestQuery.typeName = "agent.v1.PrManagementRequestQuery";
    PrManagementRequestQuery.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "args", kind: "message", T: PrManagementArgs }
    ]);
  }
});

