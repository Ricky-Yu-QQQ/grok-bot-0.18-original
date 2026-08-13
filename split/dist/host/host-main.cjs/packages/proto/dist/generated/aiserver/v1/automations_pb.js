// ../packages/proto/dist/generated/aiserver/v1/automations_pb.js
init_esm();
var AutomationDefaultTool;
(function(AutomationDefaultTool2) {
  AutomationDefaultTool2[AutomationDefaultTool2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationDefaultTool2[AutomationDefaultTool2["OPEN_GIT_PR"] = 1] = "OPEN_GIT_PR";
})(AutomationDefaultTool || (AutomationDefaultTool = {}));
proto3.util.setEnumType(AutomationDefaultTool, "aiserver.v1.AutomationDefaultTool", [
  { no: 0, name: "AUTOMATION_DEFAULT_TOOL_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_DEFAULT_TOOL_OPEN_GIT_PR" }
]);
var SlackCompletionReactionMode;
(function(SlackCompletionReactionMode2) {
  SlackCompletionReactionMode2[SlackCompletionReactionMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  SlackCompletionReactionMode2[SlackCompletionReactionMode2["ON"] = 1] = "ON";
  SlackCompletionReactionMode2[SlackCompletionReactionMode2["OFF"] = 2] = "OFF";
  SlackCompletionReactionMode2[SlackCompletionReactionMode2["CUSTOM"] = 3] = "CUSTOM";
})(SlackCompletionReactionMode || (SlackCompletionReactionMode = {}));
proto3.util.setEnumType(SlackCompletionReactionMode, "aiserver.v1.SlackCompletionReactionMode", [
  { no: 0, name: "SLACK_COMPLETION_REACTION_MODE_UNSPECIFIED" },
  { no: 1, name: "SLACK_COMPLETION_REACTION_MODE_ON" },
  { no: 2, name: "SLACK_COMPLETION_REACTION_MODE_OFF" },
  { no: 3, name: "SLACK_COMPLETION_REACTION_MODE_CUSTOM" }
]);
var AutomationScope;
(function(AutomationScope2) {
  AutomationScope2[AutomationScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationScope2[AutomationScope2["USER"] = 1] = "USER";
  AutomationScope2[AutomationScope2["TEAM"] = 2] = "TEAM";
  AutomationScope2[AutomationScope2["TEAM_VISIBLE"] = 3] = "TEAM_VISIBLE";
  AutomationScope2[AutomationScope2["TEAM_EDITABLE"] = 4] = "TEAM_EDITABLE";
  AutomationScope2[AutomationScope2["TEAM_EDITABLE_USER"] = 5] = "TEAM_EDITABLE_USER";
})(AutomationScope || (AutomationScope = {}));
proto3.util.setEnumType(AutomationScope, "aiserver.v1.AutomationScope", [
  { no: 0, name: "AUTOMATION_SCOPE_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_SCOPE_USER" },
  { no: 2, name: "AUTOMATION_SCOPE_TEAM" },
  { no: 3, name: "AUTOMATION_SCOPE_TEAM_VISIBLE" },
  { no: 4, name: "AUTOMATION_SCOPE_TEAM_EDITABLE" },
  { no: 5, name: "AUTOMATION_SCOPE_TEAM_EDITABLE_USER" }
]);
var AutomationCreationSource;
(function(AutomationCreationSource2) {
  AutomationCreationSource2[AutomationCreationSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationCreationSource2[AutomationCreationSource2["PORTAL_WEB"] = 1] = "PORTAL_WEB";
  AutomationCreationSource2[AutomationCreationSource2["GLASS_UI"] = 2] = "GLASS_UI";
  AutomationCreationSource2[AutomationCreationSource2["SKILL_MCP"] = 3] = "SKILL_MCP";
  AutomationCreationSource2[AutomationCreationSource2["CONFIG_AS_CODE"] = 4] = "CONFIG_AS_CODE";
})(AutomationCreationSource || (AutomationCreationSource = {}));
proto3.util.setEnumType(AutomationCreationSource, "aiserver.v1.AutomationCreationSource", [
  { no: 0, name: "AUTOMATION_CREATION_SOURCE_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_CREATION_SOURCE_PORTAL_WEB" },
  { no: 2, name: "AUTOMATION_CREATION_SOURCE_GLASS_UI" },
  { no: 3, name: "AUTOMATION_CREATION_SOURCE_SKILL_MCP" },
  { no: 4, name: "AUTOMATION_CREATION_SOURCE_CONFIG_AS_CODE" }
]);
var AutomationManagedBy;
(function(AutomationManagedBy2) {
  AutomationManagedBy2[AutomationManagedBy2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationManagedBy2[AutomationManagedBy2["UI"] = 1] = "UI";
  AutomationManagedBy2[AutomationManagedBy2["DEPLOY"] = 2] = "DEPLOY";
  AutomationManagedBy2[AutomationManagedBy2["ANY"] = 3] = "ANY";
})(AutomationManagedBy || (AutomationManagedBy = {}));
proto3.util.setEnumType(AutomationManagedBy, "aiserver.v1.AutomationManagedBy", [
  { no: 0, name: "AUTOMATION_MANAGED_BY_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_MANAGED_BY_UI" },
  { no: 2, name: "AUTOMATION_MANAGED_BY_DEPLOY" },
  { no: 3, name: "AUTOMATION_MANAGED_BY_ANY" }
]);
var PromptEffortLevel;
(function(PromptEffortLevel2) {
  PromptEffortLevel2[PromptEffortLevel2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  PromptEffortLevel2[PromptEffortLevel2["STANDARD"] = 1] = "STANDARD";
  PromptEffortLevel2[PromptEffortLevel2["HARD"] = 10] = "HARD";
})(PromptEffortLevel || (PromptEffortLevel = {}));
proto3.util.setEnumType(PromptEffortLevel, "aiserver.v1.PromptEffortLevel", [
  { no: 0, name: "PROMPT_EFFORT_LEVEL_UNSPECIFIED" },
  { no: 1, name: "PROMPT_EFFORT_LEVEL_STANDARD" },
  { no: 10, name: "PROMPT_EFFORT_LEVEL_HARD" }
]);
var PromptRunMode;
(function(PromptRunMode2) {
  PromptRunMode2[PromptRunMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  PromptRunMode2[PromptRunMode2["SAME_CHAT"] = 1] = "SAME_CHAT";
  PromptRunMode2[PromptRunMode2["NEW_AGENT"] = 2] = "NEW_AGENT";
})(PromptRunMode || (PromptRunMode = {}));
proto3.util.setEnumType(PromptRunMode, "aiserver.v1.PromptRunMode", [
  { no: 0, name: "PROMPT_RUN_MODE_UNSPECIFIED" },
  { no: 1, name: "PROMPT_RUN_MODE_SAME_CHAT" },
  { no: 2, name: "PROMPT_RUN_MODE_NEW_AGENT" }
]);
var GitPullRequestAction;
(function(GitPullRequestAction2) {
  GitPullRequestAction2[GitPullRequestAction2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  GitPullRequestAction2[GitPullRequestAction2["OPENED"] = 1] = "OPENED";
  GitPullRequestAction2[GitPullRequestAction2["PUSHED"] = 2] = "PUSHED";
  GitPullRequestAction2[GitPullRequestAction2["MERGED"] = 3] = "MERGED";
  GitPullRequestAction2[GitPullRequestAction2["COMMENTED"] = 4] = "COMMENTED";
  GitPullRequestAction2[GitPullRequestAction2["DRAFT_OPENED"] = 5] = "DRAFT_OPENED";
  GitPullRequestAction2[GitPullRequestAction2["LABELED"] = 6] = "LABELED";
  GitPullRequestAction2[GitPullRequestAction2["UNLABELED"] = 7] = "UNLABELED";
})(GitPullRequestAction || (GitPullRequestAction = {}));
proto3.util.setEnumType(GitPullRequestAction, "aiserver.v1.GitPullRequestAction", [
  { no: 0, name: "GIT_PULL_REQUEST_ACTION_UNSPECIFIED" },
  { no: 1, name: "GIT_PULL_REQUEST_ACTION_OPENED" },
  { no: 2, name: "GIT_PULL_REQUEST_ACTION_PUSHED" },
  { no: 3, name: "GIT_PULL_REQUEST_ACTION_MERGED" },
  { no: 4, name: "GIT_PULL_REQUEST_ACTION_COMMENTED" },
  { no: 5, name: "GIT_PULL_REQUEST_ACTION_DRAFT_OPENED" },
  { no: 6, name: "GIT_PULL_REQUEST_ACTION_LABELED" },
  { no: 7, name: "GIT_PULL_REQUEST_ACTION_UNLABELED" }
]);
var GitCICompletionCondition;
(function(GitCICompletionCondition2) {
  GitCICompletionCondition2[GitCICompletionCondition2["GIT_CI_COMPLETION_CONDITION_UNSPECIFIED"] = 0] = "GIT_CI_COMPLETION_CONDITION_UNSPECIFIED";
  GitCICompletionCondition2[GitCICompletionCondition2["GIT_CI_COMPLETION_CONDITION_FAILURE"] = 1] = "GIT_CI_COMPLETION_CONDITION_FAILURE";
  GitCICompletionCondition2[GitCICompletionCondition2["GIT_CI_COMPLETION_CONDITION_SUCCESS"] = 2] = "GIT_CI_COMPLETION_CONDITION_SUCCESS";
  GitCICompletionCondition2[GitCICompletionCondition2["GIT_CI_COMPLETION_CONDITION_ANY"] = 3] = "GIT_CI_COMPLETION_CONDITION_ANY";
})(GitCICompletionCondition || (GitCICompletionCondition = {}));
proto3.util.setEnumType(GitCICompletionCondition, "aiserver.v1.GitCICompletionCondition", [
  { no: 0, name: "GIT_CI_COMPLETION_CONDITION_UNSPECIFIED" },
  { no: 1, name: "GIT_CI_COMPLETION_CONDITION_FAILURE" },
  { no: 2, name: "GIT_CI_COMPLETION_CONDITION_SUCCESS" },
  { no: 3, name: "GIT_CI_COMPLETION_CONDITION_ANY" }
]);
var GitWorkflowRunConclusion;
(function(GitWorkflowRunConclusion2) {
  GitWorkflowRunConclusion2[GitWorkflowRunConclusion2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  GitWorkflowRunConclusion2[GitWorkflowRunConclusion2["ANY"] = 1] = "ANY";
  GitWorkflowRunConclusion2[GitWorkflowRunConclusion2["SUCCESS"] = 2] = "SUCCESS";
  GitWorkflowRunConclusion2[GitWorkflowRunConclusion2["FAILURE"] = 3] = "FAILURE";
  GitWorkflowRunConclusion2[GitWorkflowRunConclusion2["CANCELLED"] = 4] = "CANCELLED";
})(GitWorkflowRunConclusion || (GitWorkflowRunConclusion = {}));
proto3.util.setEnumType(GitWorkflowRunConclusion, "aiserver.v1.GitWorkflowRunConclusion", [
  { no: 0, name: "GIT_WORKFLOW_RUN_CONCLUSION_UNSPECIFIED" },
  { no: 1, name: "GIT_WORKFLOW_RUN_CONCLUSION_ANY" },
  { no: 2, name: "GIT_WORKFLOW_RUN_CONCLUSION_SUCCESS" },
  { no: 3, name: "GIT_WORKFLOW_RUN_CONCLUSION_FAILURE" },
  { no: 4, name: "GIT_WORKFLOW_RUN_CONCLUSION_CANCELLED" }
]);
var PlatformActionStatus;
(function(PlatformActionStatus2) {
  PlatformActionStatus2[PlatformActionStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  PlatformActionStatus2[PlatformActionStatus2["PENDING"] = 1] = "PENDING";
  PlatformActionStatus2[PlatformActionStatus2["SUCCESS"] = 2] = "SUCCESS";
  PlatformActionStatus2[PlatformActionStatus2["ERROR"] = 3] = "ERROR";
  PlatformActionStatus2[PlatformActionStatus2["SKIPPED"] = 4] = "SKIPPED";
})(PlatformActionStatus || (PlatformActionStatus = {}));
proto3.util.setEnumType(PlatformActionStatus, "aiserver.v1.PlatformActionStatus", [
  { no: 0, name: "PLATFORM_ACTION_STATUS_UNSPECIFIED" },
  { no: 1, name: "PLATFORM_ACTION_STATUS_PENDING" },
  { no: 2, name: "PLATFORM_ACTION_STATUS_SUCCESS" },
  { no: 3, name: "PLATFORM_ACTION_STATUS_ERROR" },
  { no: 4, name: "PLATFORM_ACTION_STATUS_SKIPPED" }
]);
var PlatformActionScope;
(function(PlatformActionScope2) {
  PlatformActionScope2[PlatformActionScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  PlatformActionScope2[PlatformActionScope2["WORKFLOW"] = 1] = "WORKFLOW";
  PlatformActionScope2[PlatformActionScope2["TRIGGER"] = 2] = "TRIGGER";
})(PlatformActionScope || (PlatformActionScope = {}));
proto3.util.setEnumType(PlatformActionScope, "aiserver.v1.PlatformActionScope", [
  { no: 0, name: "PLATFORM_ACTION_SCOPE_UNSPECIFIED" },
  { no: 1, name: "PLATFORM_ACTION_SCOPE_WORKFLOW" },
  { no: 2, name: "PLATFORM_ACTION_SCOPE_TRIGGER" }
]);
var PlatformTriggerType;
(function(PlatformTriggerType2) {
  PlatformTriggerType2[PlatformTriggerType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  PlatformTriggerType2[PlatformTriggerType2["GIT"] = 1] = "GIT";
  PlatformTriggerType2[PlatformTriggerType2["SLACK"] = 2] = "SLACK";
  PlatformTriggerType2[PlatformTriggerType2["LINEAR"] = 3] = "LINEAR";
  PlatformTriggerType2[PlatformTriggerType2["CRON"] = 4] = "CRON";
  PlatformTriggerType2[PlatformTriggerType2["WEBHOOK"] = 5] = "WEBHOOK";
  PlatformTriggerType2[PlatformTriggerType2["SLACK_CHANNEL_CREATED"] = 6] = "SLACK_CHANNEL_CREATED";
  PlatformTriggerType2[PlatformTriggerType2["PAGERDUTY"] = 7] = "PAGERDUTY";
  PlatformTriggerType2[PlatformTriggerType2["SENTRY"] = 8] = "SENTRY";
  PlatformTriggerType2[PlatformTriggerType2["MICROSOFT_TEAMS"] = 9] = "MICROSOFT_TEAMS";
  PlatformTriggerType2[PlatformTriggerType2["MICROSOFT_TEAMS_CHANNEL_CREATED"] = 10] = "MICROSOFT_TEAMS_CHANNEL_CREATED";
  PlatformTriggerType2[PlatformTriggerType2["SLACK_REACTION_ADDED"] = 11] = "SLACK_REACTION_ADDED";
})(PlatformTriggerType || (PlatformTriggerType = {}));
proto3.util.setEnumType(PlatformTriggerType, "aiserver.v1.PlatformTriggerType", [
  { no: 0, name: "PLATFORM_TRIGGER_TYPE_UNSPECIFIED" },
  { no: 1, name: "PLATFORM_TRIGGER_TYPE_GIT" },
  { no: 2, name: "PLATFORM_TRIGGER_TYPE_SLACK" },
  { no: 3, name: "PLATFORM_TRIGGER_TYPE_LINEAR" },
  { no: 4, name: "PLATFORM_TRIGGER_TYPE_CRON" },
  { no: 5, name: "PLATFORM_TRIGGER_TYPE_WEBHOOK" },
  { no: 6, name: "PLATFORM_TRIGGER_TYPE_SLACK_CHANNEL_CREATED" },
  { no: 7, name: "PLATFORM_TRIGGER_TYPE_PAGERDUTY" },
  { no: 8, name: "PLATFORM_TRIGGER_TYPE_SENTRY" },
  { no: 9, name: "PLATFORM_TRIGGER_TYPE_MICROSOFT_TEAMS" },
  { no: 10, name: "PLATFORM_TRIGGER_TYPE_MICROSOFT_TEAMS_CHANNEL_CREATED" },
  { no: 11, name: "PLATFORM_TRIGGER_TYPE_SLACK_REACTION_ADDED" }
]);
var McpAuthState;
(function(McpAuthState2) {
  McpAuthState2[McpAuthState2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  McpAuthState2[McpAuthState2["UNKNOWN"] = 1] = "UNKNOWN";
  McpAuthState2[McpAuthState2["AUTHENTICATED"] = 2] = "AUTHENTICATED";
  McpAuthState2[McpAuthState2["NEEDS_AUTH"] = 3] = "NEEDS_AUTH";
})(McpAuthState || (McpAuthState = {}));
proto3.util.setEnumType(McpAuthState, "aiserver.v1.McpAuthState", [
  { no: 0, name: "MCP_AUTH_STATE_UNSPECIFIED" },
  { no: 1, name: "MCP_AUTH_STATE_UNKNOWN" },
  { no: 2, name: "MCP_AUTH_STATE_AUTHENTICATED" },
  { no: 3, name: "MCP_AUTH_STATE_NEEDS_AUTH" }
]);
var AutomationRunListKind;
(function(AutomationRunListKind2) {
  AutomationRunListKind2[AutomationRunListKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationRunListKind2[AutomationRunListKind2["EXECUTION_RUNS"] = 1] = "EXECUTION_RUNS";
  AutomationRunListKind2[AutomationRunListKind2["FILTER_EVALUATIONS"] = 2] = "FILTER_EVALUATIONS";
})(AutomationRunListKind || (AutomationRunListKind = {}));
proto3.util.setEnumType(AutomationRunListKind, "aiserver.v1.AutomationRunListKind", [
  { no: 0, name: "AUTOMATION_RUN_LIST_KIND_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_RUN_LIST_KIND_EXECUTION_RUNS" },
  { no: 2, name: "AUTOMATION_RUN_LIST_KIND_FILTER_EVALUATIONS" }
]);
var AutomationFilterDecision;
(function(AutomationFilterDecision2) {
  AutomationFilterDecision2[AutomationFilterDecision2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationFilterDecision2[AutomationFilterDecision2["ALLOW"] = 1] = "ALLOW";
  AutomationFilterDecision2[AutomationFilterDecision2["BLOCK"] = 2] = "BLOCK";
  AutomationFilterDecision2[AutomationFilterDecision2["ERROR"] = 3] = "ERROR";
})(AutomationFilterDecision || (AutomationFilterDecision = {}));
proto3.util.setEnumType(AutomationFilterDecision, "aiserver.v1.AutomationFilterDecision", [
  { no: 0, name: "AUTOMATION_FILTER_DECISION_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_FILTER_DECISION_ALLOW" },
  { no: 2, name: "AUTOMATION_FILTER_DECISION_BLOCK" },
  { no: 3, name: "AUTOMATION_FILTER_DECISION_ERROR" }
]);
var AutomationRunStatus;
(function(AutomationRunStatus2) {
  AutomationRunStatus2[AutomationRunStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationRunStatus2[AutomationRunStatus2["RUNNING"] = 1] = "RUNNING";
  AutomationRunStatus2[AutomationRunStatus2["FAILED"] = 2] = "FAILED";
  AutomationRunStatus2[AutomationRunStatus2["SUCCEEDED"] = 3] = "SUCCEEDED";
  AutomationRunStatus2[AutomationRunStatus2["SKIPPED"] = 4] = "SKIPPED";
})(AutomationRunStatus || (AutomationRunStatus = {}));
proto3.util.setEnumType(AutomationRunStatus, "aiserver.v1.AutomationRunStatus", [
  { no: 0, name: "AUTOMATION_RUN_STATUS_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_RUN_STATUS_RUNNING" },
  { no: 2, name: "AUTOMATION_RUN_STATUS_FAILED" },
  { no: 3, name: "AUTOMATION_RUN_STATUS_SUCCEEDED" },
  { no: 4, name: "AUTOMATION_RUN_STATUS_SKIPPED" }
]);
var AutomationRunFailureCode;
(function(AutomationRunFailureCode2) {
  AutomationRunFailureCode2[AutomationRunFailureCode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["UNAUTHENTICATED_REPO_ACCESS"] = 2] = "UNAUTHENTICATED_REPO_ACCESS";
  AutomationRunFailureCode2[AutomationRunFailureCode2["RESOURCE_EXHAUSTED"] = 3] = "RESOURCE_EXHAUSTED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["UNAVAILABLE"] = 4] = "UNAVAILABLE";
  AutomationRunFailureCode2[AutomationRunFailureCode2["CI_SIGNAL_FAILURE"] = 5] = "CI_SIGNAL_FAILURE";
  AutomationRunFailureCode2[AutomationRunFailureCode2["UNKNOWN"] = 6] = "UNKNOWN";
  AutomationRunFailureCode2[AutomationRunFailureCode2["FAILED_TO_START_AGENT"] = 7] = "FAILED_TO_START_AGENT";
  AutomationRunFailureCode2[AutomationRunFailureCode2["CANCELLED_BY_USER"] = 8] = "CANCELLED_BY_USER";
  AutomationRunFailureCode2[AutomationRunFailureCode2["CANCELLED_AUTOMATION_DISABLED"] = 9] = "CANCELLED_AUTOMATION_DISABLED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["CONCURRENT_LIMIT_EXCEEDED"] = 10] = "CONCURRENT_LIMIT_EXCEEDED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["BRANCH_NOT_FOUND"] = 11] = "BRANCH_NOT_FOUND";
  AutomationRunFailureCode2[AutomationRunFailureCode2["MODEL_BLOCKED"] = 12] = "MODEL_BLOCKED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["PRIVATE_WORKERS_DISABLED"] = 13] = "PRIVATE_WORKERS_DISABLED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["PRIVATE_WORKER_RESOURCE_EXHAUSTED"] = 14] = "PRIVATE_WORKER_RESOURCE_EXHAUSTED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["GITHUB_IP_ALLOWLIST"] = 15] = "GITHUB_IP_ALLOWLIST";
  AutomationRunFailureCode2[AutomationRunFailureCode2["INVALID_REQUEST"] = 16] = "INVALID_REQUEST";
  AutomationRunFailureCode2[AutomationRunFailureCode2["CLOUD_AGENT_PLAN_RESTRICTED"] = 17] = "CLOUD_AGENT_PLAN_RESTRICTED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["PRIVATE_WORKER_MISSING_REPO"] = 18] = "PRIVATE_WORKER_MISSING_REPO";
  AutomationRunFailureCode2[AutomationRunFailureCode2["ENVIRONMENT_BUILD_FAILED"] = 19] = "ENVIRONMENT_BUILD_FAILED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["FORK_PR_UNSUPPORTED"] = 20] = "FORK_PR_UNSUPPORTED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["PROTECTED_SCOPE_BLOCKED"] = 21] = "PROTECTED_SCOPE_BLOCKED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["CANCELLED_SUPERSEDED_BY_NEWER_EVENT"] = 22] = "CANCELLED_SUPERSEDED_BY_NEWER_EVENT";
  AutomationRunFailureCode2[AutomationRunFailureCode2["USER_BLOCKED"] = 23] = "USER_BLOCKED";
  AutomationRunFailureCode2[AutomationRunFailureCode2["PAYLOAD_TOO_LARGE"] = 24] = "PAYLOAD_TOO_LARGE";
})(AutomationRunFailureCode || (AutomationRunFailureCode = {}));
proto3.util.setEnumType(AutomationRunFailureCode, "aiserver.v1.AutomationRunFailureCode", [
  { no: 0, name: "AUTOMATION_RUN_FAILURE_CODE_UNSPECIFIED" },
  { no: 2, name: "AUTOMATION_RUN_FAILURE_CODE_UNAUTHENTICATED_REPO_ACCESS" },
  { no: 3, name: "AUTOMATION_RUN_FAILURE_CODE_RESOURCE_EXHAUSTED" },
  { no: 4, name: "AUTOMATION_RUN_FAILURE_CODE_UNAVAILABLE" },
  { no: 5, name: "AUTOMATION_RUN_FAILURE_CODE_CI_SIGNAL_FAILURE" },
  { no: 6, name: "AUTOMATION_RUN_FAILURE_CODE_UNKNOWN" },
  { no: 7, name: "AUTOMATION_RUN_FAILURE_CODE_FAILED_TO_START_AGENT" },
  { no: 8, name: "AUTOMATION_RUN_FAILURE_CODE_CANCELLED_BY_USER" },
  { no: 9, name: "AUTOMATION_RUN_FAILURE_CODE_CANCELLED_AUTOMATION_DISABLED" },
  { no: 10, name: "AUTOMATION_RUN_FAILURE_CODE_CONCURRENT_LIMIT_EXCEEDED" },
  { no: 11, name: "AUTOMATION_RUN_FAILURE_CODE_BRANCH_NOT_FOUND" },
  { no: 12, name: "AUTOMATION_RUN_FAILURE_CODE_MODEL_BLOCKED" },
  { no: 13, name: "AUTOMATION_RUN_FAILURE_CODE_PRIVATE_WORKERS_DISABLED" },
  { no: 14, name: "AUTOMATION_RUN_FAILURE_CODE_PRIVATE_WORKER_RESOURCE_EXHAUSTED" },
  { no: 15, name: "AUTOMATION_RUN_FAILURE_CODE_GITHUB_IP_ALLOWLIST" },
  { no: 16, name: "AUTOMATION_RUN_FAILURE_CODE_INVALID_REQUEST" },
  { no: 17, name: "AUTOMATION_RUN_FAILURE_CODE_CLOUD_AGENT_PLAN_RESTRICTED" },
  { no: 18, name: "AUTOMATION_RUN_FAILURE_CODE_PRIVATE_WORKER_MISSING_REPO" },
  { no: 19, name: "AUTOMATION_RUN_FAILURE_CODE_ENVIRONMENT_BUILD_FAILED" },
  { no: 20, name: "AUTOMATION_RUN_FAILURE_CODE_FORK_PR_UNSUPPORTED" },
  { no: 21, name: "AUTOMATION_RUN_FAILURE_CODE_PROTECTED_SCOPE_BLOCKED" },
  { no: 22, name: "AUTOMATION_RUN_FAILURE_CODE_CANCELLED_SUPERSEDED_BY_NEWER_EVENT" },
  { no: 23, name: "AUTOMATION_RUN_FAILURE_CODE_USER_BLOCKED" },
  { no: 24, name: "AUTOMATION_RUN_FAILURE_CODE_PAYLOAD_TOO_LARGE" }
]);
var AutomationRunRetryIneligibleReason;
(function(AutomationRunRetryIneligibleReason2) {
  AutomationRunRetryIneligibleReason2[AutomationRunRetryIneligibleReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  AutomationRunRetryIneligibleReason2[AutomationRunRetryIneligibleReason2["LAUNCH_CONTEXT_MISSING"] = 1] = "LAUNCH_CONTEXT_MISSING";
  AutomationRunRetryIneligibleReason2[AutomationRunRetryIneligibleReason2["PERMISSION_DENIED"] = 2] = "PERMISSION_DENIED";
})(AutomationRunRetryIneligibleReason || (AutomationRunRetryIneligibleReason = {}));
proto3.util.setEnumType(AutomationRunRetryIneligibleReason, "aiserver.v1.AutomationRunRetryIneligibleReason", [
  { no: 0, name: "AUTOMATION_RUN_RETRY_INELIGIBLE_REASON_UNSPECIFIED" },
  { no: 1, name: "AUTOMATION_RUN_RETRY_INELIGIBLE_REASON_LAUNCH_CONTEXT_MISSING" },
  { no: 2, name: "AUTOMATION_RUN_RETRY_INELIGIBLE_REASON_PERMISSION_DENIED" }
]);
var Trigger = class _Trigger extends Message {
  constructor(data) {
    super();
    this.trigger = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Trigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Trigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Trigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Trigger, a, b2);
  }
};
Trigger.runtime = proto3;
Trigger.typeName = "aiserver.v1.Trigger";
Trigger.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "cron", kind: "message", T: CronTrigger, oneof: "trigger" },
  { no: 2, name: "git", kind: "message", T: GitTrigger, oneof: "trigger" },
  { no: 7, name: "slack_trigger", kind: "message", T: SlackTrigger, oneof: "trigger" },
  { no: 9, name: "linear", kind: "message", T: LinearTrigger, oneof: "trigger" },
  { no: 11, name: "webhook", kind: "message", T: WebhookTrigger, oneof: "trigger" },
  { no: 12, name: "slack_channel_created", kind: "message", T: SlackChannelCreatedTrigger, oneof: "trigger" },
  { no: 13, name: "pagerduty", kind: "message", T: PagerDutyTrigger, oneof: "trigger" },
  { no: 15, name: "sentry", kind: "message", T: SentryTrigger, oneof: "trigger" },
  { no: 16, name: "microsoft_teams_trigger", kind: "message", T: MicrosoftTeamsTrigger, oneof: "trigger" },
  { no: 17, name: "microsoft_teams_channel_created", kind: "message", T: MicrosoftTeamsChannelCreatedTrigger, oneof: "trigger" },
  { no: 18, name: "slack_reaction_added", kind: "message", T: SlackReactionAddedTrigger, oneof: "trigger" },
  { no: 19, name: "slack_mention", kind: "message", T: SlackMentionTrigger, oneof: "trigger" },
  { no: 20, name: "slack_any_reaction_added", kind: "message", T: SlackAnyReactionAddedTrigger, oneof: "trigger" },
  { no: 14, name: "agentic_filter_prompt", kind: "scalar", T: 9, opt: true }
]);
var Action = class _Action extends Message {
  constructor(data) {
    super();
    this.action = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Action().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Action().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Action().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Action, a, b2);
  }
};
Action.runtime = proto3;
Action.typeName = "aiserver.v1.Action";
Action.fields = proto3.util.newFieldList(() => [
  { no: 4, name: "git_pr", kind: "message", T: GitPrAction, oneof: "action" },
  { no: 5, name: "pr_comment", kind: "message", T: PrCommentAction, oneof: "action" },
  { no: 6, name: "slack", kind: "message", T: SlackAction, oneof: "action" },
  { no: 7, name: "mcp", kind: "message", T: McpAction, oneof: "action" },
  { no: 8, name: "manage_check_run", kind: "message", T: ManageCheckRunAction, oneof: "action" },
  { no: 9, name: "request_reviewers", kind: "message", T: RequestReviewersAction, oneof: "action" },
  { no: 10, name: "read_slack", kind: "message", T: ReadSlackAction, oneof: "action" },
  { no: 11, name: "approve_pr", kind: "message", T: ApprovePrAction, oneof: "action" },
  { no: 12, name: "resolve_review_threads", kind: "message", T: ResolveReviewThreadsAction, oneof: "action" },
  { no: 13, name: "microsoft_teams", kind: "message", T: MicrosoftTeamsAction, oneof: "action" },
  { no: 14, name: "read_microsoft_teams", kind: "message", T: ReadMicrosoftTeamsAction, oneof: "action" }
]);
var McpAction = class _McpAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _McpAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _McpAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _McpAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_McpAction, a, b2);
  }
};
McpAction.runtime = proto3;
McpAction.typeName = "aiserver.v1.McpAction";
McpAction.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "server", kind: "message", T: McpServerConfig }
]);
var McpServerConfig = class _McpServerConfig extends Message {
  constructor(data) {
    super();
    this.name = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _McpServerConfig().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _McpServerConfig().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _McpServerConfig().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_McpServerConfig, a, b2);
  }
};
McpServerConfig.runtime = proto3;
McpServerConfig.typeName = "aiserver.v1.McpServerConfig";
McpServerConfig.fields = proto3.util.newFieldList(() => [
  { no: 4, name: "id", kind: "scalar", T: 3, opt: true },
  {
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AgentPrivateWorkerLabel = class _AgentPrivateWorkerLabel extends Message {
  constructor(data) {
    super();
    this.key = "";
    this.value = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AgentPrivateWorkerLabel().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AgentPrivateWorkerLabel().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AgentPrivateWorkerLabel().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AgentPrivateWorkerLabel, a, b2);
  }
};
AgentPrivateWorkerLabel.runtime = proto3;
AgentPrivateWorkerLabel.typeName = "aiserver.v1.AgentPrivateWorkerLabel";
AgentPrivateWorkerLabel.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "key",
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
var AgentPrivateWorkerConfig = class _AgentPrivateWorkerConfig extends Message {
  constructor(data) {
    super();
    this.labels = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AgentPrivateWorkerConfig().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AgentPrivateWorkerConfig().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AgentPrivateWorkerConfig().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AgentPrivateWorkerConfig, a, b2);
  }
};
AgentPrivateWorkerConfig.runtime = proto3;
AgentPrivateWorkerConfig.typeName = "aiserver.v1.AgentPrivateWorkerConfig";
AgentPrivateWorkerConfig.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "labels", kind: "message", T: AgentPrivateWorkerLabel, repeated: true }
]);
var AgentOptions = class _AgentOptions extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AgentOptions().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AgentOptions().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AgentOptions().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AgentOptions, a, b2);
  }
};
AgentOptions.runtime = proto3;
AgentOptions.typeName = "aiserver.v1.AgentOptions";
AgentOptions.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "skip_install", kind: "scalar", T: 8, opt: true },
  { no: 2, name: "private_worker", kind: "message", T: AgentPrivateWorkerConfig, opt: true },
  { no: 3, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
]);
var Workflow = class _Workflow extends Message {
  constructor(data) {
    super();
    this.triggers = [];
    this.actions = [];
    this.prompts = [];
    this.slackNotifiedChannels = [];
    this.disabledDefaultTools = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Workflow().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Workflow().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Workflow().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Workflow, a, b2);
  }
};
Workflow.runtime = proto3;
Workflow.typeName = "aiserver.v1.Workflow";
Workflow.fields = proto3.util.newFieldList(() => [
  { no: 10, name: "triggers", kind: "message", T: Trigger, repeated: true },
  { no: 11, name: "actions", kind: "message", T: Action, repeated: true },
  { no: 3, name: "prompts", kind: "message", T: Prompt, repeated: true },
  { no: 8, name: "model", kind: "scalar", T: 9, opt: true },
  { no: 12, name: "git_config", kind: "message", T: GitConfig, opt: true },
  { no: 13, name: "agent_options", kind: "message", T: AgentOptions, opt: true },
  { no: 14, name: "memory_enabled", kind: "scalar", T: 8, opt: true },
  { no: 15, name: "slack_notified_channels", kind: "scalar", T: 9, repeated: true },
  { no: 16, name: "slack_completion_reaction_mode", kind: "enum", T: proto3.getEnumType(SlackCompletionReactionMode), opt: true },
  { no: 17, name: "slack_completion_reaction_custom_emoji", kind: "scalar", T: 9, opt: true },
  { no: 18, name: "managed_config", kind: "message", T: Struct, opt: true },
  { no: 19, name: "disabled_default_tools", kind: "enum", T: proto3.getEnumType(AutomationDefaultTool), repeated: true }
]);
var Prompt = class _Prompt extends Message {
  constructor(data) {
    super();
    this.prompt = "";
    this.effortLevel = PromptEffortLevel.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Prompt().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Prompt().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Prompt().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Prompt, a, b2);
  }
};
Prompt.runtime = proto3;
Prompt.typeName = "aiserver.v1.Prompt";
Prompt.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "effort_level", kind: "enum", T: proto3.getEnumType(PromptEffortLevel) },
  { no: 3, name: "model", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "is_filter", kind: "scalar", T: 8, opt: true },
  { no: 5, name: "run_mode", kind: "enum", T: proto3.getEnumType(PromptRunMode), opt: true },
  { no: 6, name: "suppress_slack_reaction", kind: "scalar", T: 8, opt: true }
]);
var GitConfig = class _GitConfig extends Message {
  constructor(data) {
    super();
    this.repo = "";
    this.branch = "";
    this.repos = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitConfig().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitConfig().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitConfig().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitConfig, a, b2);
  }
};
GitConfig.runtime = proto3;
GitConfig.typeName = "aiserver.v1.GitConfig";
GitConfig.fields = proto3.util.newFieldList(() => [
  {
    no: 3,
    name: "repo",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "repos", kind: "scalar", T: 9, repeated: true }
]);
var CronTrigger = class _CronTrigger extends Message {
  constructor(data) {
    super();
    this.cron = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CronTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CronTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CronTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CronTrigger, a, b2);
  }
};
CronTrigger.runtime = proto3;
CronTrigger.typeName = "aiserver.v1.CronTrigger";
CronTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "cron",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GitTrigger = class _GitTrigger extends Message {
  constructor(data) {
    super();
    this.event = { case: void 0 };
    this.userAllowlist = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitTrigger, a, b2);
  }
};
GitTrigger.runtime = proto3;
GitTrigger.typeName = "aiserver.v1.GitTrigger";
GitTrigger.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "pull_request", kind: "message", T: GitPullRequestEvent, oneof: "event" },
  { no: 2, name: "push", kind: "message", T: GitPushEvent, oneof: "event" },
  { no: 4, name: "ci_completed", kind: "message", T: GitCICompletedEvent, oneof: "event" },
  { no: 5, name: "issue_labeled", kind: "message", T: GitIssueLabeledEvent, oneof: "event" },
  { no: 6, name: "label", kind: "message", T: GitLabelEvent, oneof: "event" },
  { no: 7, name: "issue_comment", kind: "message", T: GitIssueCommentEvent, oneof: "event" },
  { no: 8, name: "pull_request_review_comment", kind: "message", T: GitPullRequestReviewCommentEvent, oneof: "event" },
  { no: 9, name: "pull_request_review", kind: "message", T: GitPullRequestReviewEvent, oneof: "event" },
  { no: 10, name: "review_thread", kind: "message", T: GitReviewThreadEvent, oneof: "event" },
  { no: 11, name: "workflow_run", kind: "message", T: GitWorkflowRunEvent, oneof: "event" },
  { no: 12, name: "pull_request_review_requested", kind: "message", T: GitPullRequestReviewRequestedEvent, oneof: "event" },
  { no: 13, name: "issue_assigned", kind: "message", T: GitIssueAssignedEvent, oneof: "event" },
  { no: 3, name: "user_allowlist", kind: "scalar", T: 9, repeated: true }
]);
var GitPullRequestEvent = class _GitPullRequestEvent extends Message {
  constructor(data) {
    super();
    this.repo = "";
    this.repos = [];
    this.ignoreDraftPrs = false;
    this.onlyOnce = false;
    this.prAction = GitPullRequestAction.UNSPECIFIED;
    this.commenterAllowlist = [];
    this.commentContains = "";
    this.commentContainsIsRegex = false;
    this.labelName = "";
    this.orgs = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPullRequestEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPullRequestEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPullRequestEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPullRequestEvent, a, b2);
  }
};
GitPullRequestEvent.runtime = proto3;
GitPullRequestEvent.typeName = "aiserver.v1.GitPullRequestEvent";
GitPullRequestEvent.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "repos", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "ignore_draft_prs",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "only_once",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 5, name: "pr_action", kind: "enum", T: proto3.getEnumType(GitPullRequestAction) },
  { no: 6, name: "commenter_allowlist", kind: "scalar", T: 9, repeated: true },
  {
    no: 7,
    name: "comment_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 10,
    name: "comment_contains_is_regex",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 8,
    name: "label_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 9, name: "orgs", kind: "scalar", T: 9, repeated: true }
]);
var GitPullRequestReviewRequestedEvent = class _GitPullRequestReviewRequestedEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPullRequestReviewRequestedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPullRequestReviewRequestedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPullRequestReviewRequestedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPullRequestReviewRequestedEvent, a, b2);
  }
};
GitPullRequestReviewRequestedEvent.runtime = proto3;
GitPullRequestReviewRequestedEvent.typeName = "aiserver.v1.GitPullRequestReviewRequestedEvent";
GitPullRequestReviewRequestedEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true }
]);
var GitIssueAssignedEvent = class _GitIssueAssignedEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitIssueAssignedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitIssueAssignedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitIssueAssignedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitIssueAssignedEvent, a, b2);
  }
};
GitIssueAssignedEvent.runtime = proto3;
GitIssueAssignedEvent.typeName = "aiserver.v1.GitIssueAssignedEvent";
GitIssueAssignedEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true }
]);
var GitPushEvent = class _GitPushEvent extends Message {
  constructor(data) {
    super();
    this.repo = "";
    this.branch = "";
    this.repos = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPushEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPushEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPushEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPushEvent, a, b2);
  }
};
GitPushEvent.runtime = proto3;
GitPushEvent.typeName = "aiserver.v1.GitPushEvent";
GitPushEvent.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "repos", kind: "scalar", T: 9, repeated: true }
]);
var GitCICompletedEvent = class _GitCICompletedEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.condition = GitCICompletionCondition.GIT_CI_COMPLETION_CONDITION_UNSPECIFIED;
    this.ignoreBaseFailures = false;
    this.branch = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitCICompletedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitCICompletedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitCICompletedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitCICompletedEvent, a, b2);
  }
};
GitCICompletedEvent.runtime = proto3;
GitCICompletedEvent.typeName = "aiserver.v1.GitCICompletedEvent";
GitCICompletedEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  { no: 2, name: "condition", kind: "enum", T: proto3.getEnumType(GitCICompletionCondition) },
  {
    no: 3,
    name: "ignore_base_failures",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GitIssueLabeledEvent = class _GitIssueLabeledEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.labelName = "";
    this.unlabeled = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitIssueLabeledEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitIssueLabeledEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitIssueLabeledEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitIssueLabeledEvent, a, b2);
  }
};
GitIssueLabeledEvent.runtime = proto3;
GitIssueLabeledEvent.typeName = "aiserver.v1.GitIssueLabeledEvent";
GitIssueLabeledEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  {
    no: 2,
    name: "label_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "unlabeled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GitIssueCommentEvent = class _GitIssueCommentEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.commenterAllowlist = [];
    this.commentContains = "";
    this.commentContainsIsRegex = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitIssueCommentEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitIssueCommentEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitIssueCommentEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitIssueCommentEvent, a, b2);
  }
};
GitIssueCommentEvent.runtime = proto3;
GitIssueCommentEvent.typeName = "aiserver.v1.GitIssueCommentEvent";
GitIssueCommentEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  { no: 2, name: "commenter_allowlist", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "comment_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "comment_contains_is_regex",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GitPullRequestReviewCommentEvent = class _GitPullRequestReviewCommentEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.commenterAllowlist = [];
    this.commentContains = "";
    this.commentContainsIsRegex = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPullRequestReviewCommentEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPullRequestReviewCommentEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPullRequestReviewCommentEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPullRequestReviewCommentEvent, a, b2);
  }
};
GitPullRequestReviewCommentEvent.runtime = proto3;
GitPullRequestReviewCommentEvent.typeName = "aiserver.v1.GitPullRequestReviewCommentEvent";
GitPullRequestReviewCommentEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  { no: 2, name: "commenter_allowlist", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "comment_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "comment_contains_is_regex",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GitPullRequestReviewEvent = class _GitPullRequestReviewEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.onApproved = false;
    this.onChangesRequested = false;
    this.onCommented = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPullRequestReviewEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPullRequestReviewEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPullRequestReviewEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPullRequestReviewEvent, a, b2);
  }
};
GitPullRequestReviewEvent.runtime = proto3;
GitPullRequestReviewEvent.typeName = "aiserver.v1.GitPullRequestReviewEvent";
GitPullRequestReviewEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  {
    no: 2,
    name: "on_approved",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "on_changes_requested",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "on_commented",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GitReviewThreadEvent = class _GitReviewThreadEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.onResolved = false;
    this.onUnresolved = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitReviewThreadEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitReviewThreadEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitReviewThreadEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitReviewThreadEvent, a, b2);
  }
};
GitReviewThreadEvent.runtime = proto3;
GitReviewThreadEvent.typeName = "aiserver.v1.GitReviewThreadEvent";
GitReviewThreadEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  {
    no: 2,
    name: "on_resolved",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "on_unresolved",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GitWorkflowRunEvent = class _GitWorkflowRunEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.workflowNames = [];
    this.branch = "";
    this.conclusion = GitWorkflowRunConclusion.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitWorkflowRunEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitWorkflowRunEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitWorkflowRunEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitWorkflowRunEvent, a, b2);
  }
};
GitWorkflowRunEvent.runtime = proto3;
GitWorkflowRunEvent.typeName = "aiserver.v1.GitWorkflowRunEvent";
GitWorkflowRunEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  { no: 2, name: "workflow_names", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "conclusion", kind: "enum", T: proto3.getEnumType(GitWorkflowRunConclusion) }
]);
var GitLabelEvent = class _GitLabelEvent extends Message {
  constructor(data) {
    super();
    this.repos = [];
    this.labelName = "";
    this.onAdded = false;
    this.onRemoved = false;
    this.pullRequests = false;
    this.issues = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitLabelEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitLabelEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitLabelEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitLabelEvent, a, b2);
  }
};
GitLabelEvent.runtime = proto3;
GitLabelEvent.typeName = "aiserver.v1.GitLabelEvent";
GitLabelEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "repos", kind: "scalar", T: 9, repeated: true },
  {
    no: 2,
    name: "label_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "on_added",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "on_removed",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 5,
    name: "pull_requests",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 6,
    name: "issues",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var SlackTrigger = class _SlackTrigger extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.messageContains = "";
    this.messageContainsIsRegex = false;
    this.channels = [];
    this.blockUnauthenticatedSlackUsers = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackTrigger, a, b2);
  }
};
SlackTrigger.runtime = proto3;
SlackTrigger.typeName = "aiserver.v1.SlackTrigger";
SlackTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "message_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "message_contains_is_regex",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 5, name: "channels", kind: "scalar", T: 9, repeated: true },
  {
    no: 6,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 7, name: "slack_completion_reaction_mode", kind: "enum", T: proto3.getEnumType(SlackCompletionReactionMode), opt: true },
  { no: 8, name: "slack_completion_reaction_custom_emoji", kind: "scalar", T: 9, opt: true },
  { no: 9, name: "top_level_only", kind: "scalar", T: 8, opt: true }
]);
var SlackChannelCreatedTrigger = class _SlackChannelCreatedTrigger extends Message {
  constructor(data) {
    super();
    this.channelNameContains = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackChannelCreatedTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackChannelCreatedTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackChannelCreatedTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackChannelCreatedTrigger, a, b2);
  }
};
SlackChannelCreatedTrigger.runtime = proto3;
SlackChannelCreatedTrigger.typeName = "aiserver.v1.SlackChannelCreatedTrigger";
SlackChannelCreatedTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel_name_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SlackReactionAddedTrigger = class _SlackReactionAddedTrigger extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.emojiName = "";
    this.channels = [];
    this.blockUnauthenticatedSlackUsers = false;
    this.onlyOwnerReactions = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackReactionAddedTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackReactionAddedTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackReactionAddedTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackReactionAddedTrigger, a, b2);
  }
};
SlackReactionAddedTrigger.runtime = proto3;
SlackReactionAddedTrigger.typeName = "aiserver.v1.SlackReactionAddedTrigger";
SlackReactionAddedTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "emoji_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "channels", kind: "scalar", T: 9, repeated: true },
  {
    no: 6,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 9,
    name: "only_owner_reactions",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var SlackMentionTrigger = class _SlackMentionTrigger extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.channels = [];
    this.blockUnauthenticatedSlackUsers = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackMentionTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackMentionTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackMentionTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackMentionTrigger, a, b2);
  }
};
SlackMentionTrigger.runtime = proto3;
SlackMentionTrigger.typeName = "aiserver.v1.SlackMentionTrigger";
SlackMentionTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "channels", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var SlackAnyReactionAddedTrigger = class _SlackAnyReactionAddedTrigger extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.channels = [];
    this.blockUnauthenticatedSlackUsers = false;
    this.onlyOwnerReactions = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackAnyReactionAddedTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackAnyReactionAddedTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackAnyReactionAddedTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackAnyReactionAddedTrigger, a, b2);
  }
};
SlackAnyReactionAddedTrigger.runtime = proto3;
SlackAnyReactionAddedTrigger.typeName = "aiserver.v1.SlackAnyReactionAddedTrigger";
SlackAnyReactionAddedTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "channels", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "block_unauthenticated_slack_users",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "only_owner_reactions",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var LinearTrigger = class _LinearTrigger extends Message {
  constructor(data) {
    super();
    this.event = { case: void 0 };
    this.projectIds = [];
    this.teamIds = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearTrigger, a, b2);
  }
};
LinearTrigger.runtime = proto3;
LinearTrigger.typeName = "aiserver.v1.LinearTrigger";
LinearTrigger.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "issue_created", kind: "message", T: LinearIssueCreatedEvent, oneof: "event" },
  { no: 2, name: "status_changed", kind: "message", T: LinearStatusChangedEvent, oneof: "event" },
  { no: 3, name: "end_of_cycle", kind: "message", T: LinearEndOfCycleEvent, oneof: "event" },
  { no: 4, name: "project_ids", kind: "scalar", T: 9, repeated: true },
  { no: 6, name: "team_ids", kind: "scalar", T: 9, repeated: true }
]);
var LinearIssueCreatedEvent = class _LinearIssueCreatedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearIssueCreatedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearIssueCreatedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearIssueCreatedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearIssueCreatedEvent, a, b2);
  }
};
LinearIssueCreatedEvent.runtime = proto3;
LinearIssueCreatedEvent.typeName = "aiserver.v1.LinearIssueCreatedEvent";
LinearIssueCreatedEvent.fields = proto3.util.newFieldList(() => []);
var LinearStatusChangedEvent = class _LinearStatusChangedEvent extends Message {
  constructor(data) {
    super();
    this.statusIds = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearStatusChangedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearStatusChangedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearStatusChangedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearStatusChangedEvent, a, b2);
  }
};
LinearStatusChangedEvent.runtime = proto3;
LinearStatusChangedEvent.typeName = "aiserver.v1.LinearStatusChangedEvent";
LinearStatusChangedEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "status_ids", kind: "scalar", T: 9, repeated: true }
]);
var LinearEndOfCycleEvent = class _LinearEndOfCycleEvent extends Message {
  constructor(data) {
    super();
    this.cycleIds = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearEndOfCycleEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearEndOfCycleEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearEndOfCycleEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearEndOfCycleEvent, a, b2);
  }
};
LinearEndOfCycleEvent.runtime = proto3;
LinearEndOfCycleEvent.typeName = "aiserver.v1.LinearEndOfCycleEvent";
LinearEndOfCycleEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "cycle_ids", kind: "scalar", T: 9, repeated: true }
]);
var WebhookTrigger = class _WebhookTrigger extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _WebhookTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _WebhookTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _WebhookTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_WebhookTrigger, a, b2);
  }
};
WebhookTrigger.runtime = proto3;
WebhookTrigger.typeName = "aiserver.v1.WebhookTrigger";
WebhookTrigger.fields = proto3.util.newFieldList(() => []);
var PagerDutyTrigger = class _PagerDutyTrigger extends Message {
  constructor(data) {
    super();
    this.event = { case: void 0 };
    this.serviceIds = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyTrigger, a, b2);
  }
};
PagerDutyTrigger.runtime = proto3;
PagerDutyTrigger.typeName = "aiserver.v1.PagerDutyTrigger";
PagerDutyTrigger.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "incident_triggered", kind: "message", T: PagerDutyIncidentTriggeredEvent, oneof: "event" },
  { no: 2, name: "incident_acknowledged", kind: "message", T: PagerDutyIncidentAcknowledgedEvent, oneof: "event" },
  { no: 3, name: "incident_resolved", kind: "message", T: PagerDutyIncidentResolvedEvent, oneof: "event" },
  { no: 4, name: "incident_escalated", kind: "message", T: PagerDutyIncidentEscalatedEvent, oneof: "event" },
  { no: 5, name: "incident_any", kind: "message", T: PagerDutyIncidentAnyEvent, oneof: "event" },
  { no: 6, name: "service_ids", kind: "scalar", T: 9, repeated: true }
]);
var PagerDutyIncidentTriggeredEvent = class _PagerDutyIncidentTriggeredEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyIncidentTriggeredEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyIncidentTriggeredEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyIncidentTriggeredEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyIncidentTriggeredEvent, a, b2);
  }
};
PagerDutyIncidentTriggeredEvent.runtime = proto3;
PagerDutyIncidentTriggeredEvent.typeName = "aiserver.v1.PagerDutyIncidentTriggeredEvent";
PagerDutyIncidentTriggeredEvent.fields = proto3.util.newFieldList(() => []);
var PagerDutyIncidentAcknowledgedEvent = class _PagerDutyIncidentAcknowledgedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyIncidentAcknowledgedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyIncidentAcknowledgedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyIncidentAcknowledgedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyIncidentAcknowledgedEvent, a, b2);
  }
};
PagerDutyIncidentAcknowledgedEvent.runtime = proto3;
PagerDutyIncidentAcknowledgedEvent.typeName = "aiserver.v1.PagerDutyIncidentAcknowledgedEvent";
PagerDutyIncidentAcknowledgedEvent.fields = proto3.util.newFieldList(() => []);
var PagerDutyIncidentResolvedEvent = class _PagerDutyIncidentResolvedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyIncidentResolvedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyIncidentResolvedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyIncidentResolvedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyIncidentResolvedEvent, a, b2);
  }
};
PagerDutyIncidentResolvedEvent.runtime = proto3;
PagerDutyIncidentResolvedEvent.typeName = "aiserver.v1.PagerDutyIncidentResolvedEvent";
PagerDutyIncidentResolvedEvent.fields = proto3.util.newFieldList(() => []);
var PagerDutyIncidentEscalatedEvent = class _PagerDutyIncidentEscalatedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyIncidentEscalatedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyIncidentEscalatedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyIncidentEscalatedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyIncidentEscalatedEvent, a, b2);
  }
};
PagerDutyIncidentEscalatedEvent.runtime = proto3;
PagerDutyIncidentEscalatedEvent.typeName = "aiserver.v1.PagerDutyIncidentEscalatedEvent";
PagerDutyIncidentEscalatedEvent.fields = proto3.util.newFieldList(() => []);
var PagerDutyIncidentAnyEvent = class _PagerDutyIncidentAnyEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyIncidentAnyEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyIncidentAnyEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyIncidentAnyEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyIncidentAnyEvent, a, b2);
  }
};
PagerDutyIncidentAnyEvent.runtime = proto3;
PagerDutyIncidentAnyEvent.typeName = "aiserver.v1.PagerDutyIncidentAnyEvent";
PagerDutyIncidentAnyEvent.fields = proto3.util.newFieldList(() => []);
var SentryTrigger = class _SentryTrigger extends Message {
  constructor(data) {
    super();
    this.event = { case: void 0 };
    this.projectIds = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryTrigger, a, b2);
  }
};
SentryTrigger.runtime = proto3;
SentryTrigger.typeName = "aiserver.v1.SentryTrigger";
SentryTrigger.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "issue_created", kind: "message", T: SentryIssueCreatedEvent, oneof: "event" },
  { no: 2, name: "issue_resolved", kind: "message", T: SentryIssueResolvedEvent, oneof: "event" },
  { no: 3, name: "issue_assigned", kind: "message", T: SentryIssueAssignedEvent, oneof: "event" },
  { no: 4, name: "issue_archived", kind: "message", T: SentryIssueArchivedEvent, oneof: "event" },
  { no: 5, name: "issue_unresolved", kind: "message", T: SentryIssueUnresolvedEvent, oneof: "event" },
  { no: 6, name: "issue_any", kind: "message", T: SentryIssueAnyEvent, oneof: "event" },
  { no: 7, name: "project_ids", kind: "scalar", T: 9, repeated: true }
]);
var SentryIssueCreatedEvent = class _SentryIssueCreatedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryIssueCreatedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryIssueCreatedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryIssueCreatedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryIssueCreatedEvent, a, b2);
  }
};
SentryIssueCreatedEvent.runtime = proto3;
SentryIssueCreatedEvent.typeName = "aiserver.v1.SentryIssueCreatedEvent";
SentryIssueCreatedEvent.fields = proto3.util.newFieldList(() => []);
var SentryIssueResolvedEvent = class _SentryIssueResolvedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryIssueResolvedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryIssueResolvedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryIssueResolvedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryIssueResolvedEvent, a, b2);
  }
};
SentryIssueResolvedEvent.runtime = proto3;
SentryIssueResolvedEvent.typeName = "aiserver.v1.SentryIssueResolvedEvent";
SentryIssueResolvedEvent.fields = proto3.util.newFieldList(() => []);
var SentryIssueAssignedEvent = class _SentryIssueAssignedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryIssueAssignedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryIssueAssignedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryIssueAssignedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryIssueAssignedEvent, a, b2);
  }
};
SentryIssueAssignedEvent.runtime = proto3;
SentryIssueAssignedEvent.typeName = "aiserver.v1.SentryIssueAssignedEvent";
SentryIssueAssignedEvent.fields = proto3.util.newFieldList(() => []);
var SentryIssueArchivedEvent = class _SentryIssueArchivedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryIssueArchivedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryIssueArchivedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryIssueArchivedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryIssueArchivedEvent, a, b2);
  }
};
SentryIssueArchivedEvent.runtime = proto3;
SentryIssueArchivedEvent.typeName = "aiserver.v1.SentryIssueArchivedEvent";
SentryIssueArchivedEvent.fields = proto3.util.newFieldList(() => []);
var SentryIssueUnresolvedEvent = class _SentryIssueUnresolvedEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryIssueUnresolvedEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryIssueUnresolvedEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryIssueUnresolvedEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryIssueUnresolvedEvent, a, b2);
  }
};
SentryIssueUnresolvedEvent.runtime = proto3;
SentryIssueUnresolvedEvent.typeName = "aiserver.v1.SentryIssueUnresolvedEvent";
SentryIssueUnresolvedEvent.fields = proto3.util.newFieldList(() => []);
var SentryIssueAnyEvent = class _SentryIssueAnyEvent extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryIssueAnyEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryIssueAnyEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryIssueAnyEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryIssueAnyEvent, a, b2);
  }
};
SentryIssueAnyEvent.runtime = proto3;
SentryIssueAnyEvent.typeName = "aiserver.v1.SentryIssueAnyEvent";
SentryIssueAnyEvent.fields = proto3.util.newFieldList(() => []);
var MicrosoftTeamsTrigger = class _MicrosoftTeamsTrigger extends Message {
  constructor(data) {
    super();
    this.tenantId = "";
    this.teamId = "";
    this.teamIds = [];
    this.channelIds = [];
    this.messageContains = "";
    this.messageContainsIsRegex = false;
    this.blockUnauthenticatedTeamsUsers = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsTrigger, a, b2);
  }
};
MicrosoftTeamsTrigger.runtime = proto3;
MicrosoftTeamsTrigger.typeName = "aiserver.v1.MicrosoftTeamsTrigger";
MicrosoftTeamsTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "team_ids", kind: "scalar", T: 9, repeated: true },
  { no: 4, name: "channel_ids", kind: "scalar", T: 9, repeated: true },
  {
    no: 5,
    name: "message_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 6,
    name: "message_contains_is_regex",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 7,
    name: "block_unauthenticated_teams_users",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var MicrosoftTeamsChannelCreatedTrigger = class _MicrosoftTeamsChannelCreatedTrigger extends Message {
  constructor(data) {
    super();
    this.tenantId = "";
    this.teamIds = [];
    this.channelNameContains = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsChannelCreatedTrigger().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsChannelCreatedTrigger().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsChannelCreatedTrigger().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsChannelCreatedTrigger, a, b2);
  }
};
MicrosoftTeamsChannelCreatedTrigger.runtime = proto3;
MicrosoftTeamsChannelCreatedTrigger.typeName = "aiserver.v1.MicrosoftTeamsChannelCreatedTrigger";
MicrosoftTeamsChannelCreatedTrigger.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "team_ids", kind: "scalar", T: 9, repeated: true },
  {
    no: 3,
    name: "channel_name_contains",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GitPrAction = class _GitPrAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPrAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPrAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPrAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPrAction, a, b2);
  }
};
GitPrAction.runtime = proto3;
GitPrAction.typeName = "aiserver.v1.GitPrAction";
GitPrAction.fields = proto3.util.newFieldList(() => []);
var PrCommentAction = class _PrCommentAction extends Message {
  constructor(data) {
    super();
    this.minimizePreviousComments = false;
    this.allowInlineComments = false;
    this.resolveStaleThreads = false;
    this.allowApprove = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PrCommentAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PrCommentAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PrCommentAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PrCommentAction, a, b2);
  }
};
PrCommentAction.runtime = proto3;
PrCommentAction.typeName = "aiserver.v1.PrCommentAction";
PrCommentAction.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "minimize_previous_comments",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "allow_inline_comments",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "resolve_stale_threads",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "allow_approve",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var ManageCheckRunAction = class _ManageCheckRunAction extends Message {
  constructor(data) {
    super();
    this.deterministic = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ManageCheckRunAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ManageCheckRunAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ManageCheckRunAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ManageCheckRunAction, a, b2);
  }
};
ManageCheckRunAction.runtime = proto3;
ManageCheckRunAction.typeName = "aiserver.v1.ManageCheckRunAction";
ManageCheckRunAction.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "deterministic",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var RequestReviewersAction = class _RequestReviewersAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RequestReviewersAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RequestReviewersAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RequestReviewersAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RequestReviewersAction, a, b2);
  }
};
RequestReviewersAction.runtime = proto3;
RequestReviewersAction.typeName = "aiserver.v1.RequestReviewersAction";
RequestReviewersAction.fields = proto3.util.newFieldList(() => []);
var ApprovePrAction = class _ApprovePrAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ApprovePrAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ApprovePrAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ApprovePrAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ApprovePrAction, a, b2);
  }
};
ApprovePrAction.runtime = proto3;
ApprovePrAction.typeName = "aiserver.v1.ApprovePrAction";
ApprovePrAction.fields = proto3.util.newFieldList(() => []);
var ReadSlackAction = class _ReadSlackAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReadSlackAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReadSlackAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReadSlackAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReadSlackAction, a, b2);
  }
};
ReadSlackAction.runtime = proto3;
ReadSlackAction.typeName = "aiserver.v1.ReadSlackAction";
ReadSlackAction.fields = proto3.util.newFieldList(() => []);
var ResolveReviewThreadsAction = class _ResolveReviewThreadsAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ResolveReviewThreadsAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ResolveReviewThreadsAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ResolveReviewThreadsAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ResolveReviewThreadsAction, a, b2);
  }
};
ResolveReviewThreadsAction.runtime = proto3;
ResolveReviewThreadsAction.typeName = "aiserver.v1.ResolveReviewThreadsAction";
ResolveReviewThreadsAction.fields = proto3.util.newFieldList(() => []);
var SlackAction = class _SlackAction extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.generalized = false;
    this.respondInThread = false;
    this.postAsThread = false;
    this.channels = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackAction, a, b2);
  }
};
SlackAction.runtime = proto3;
SlackAction.typeName = "aiserver.v1.SlackAction";
SlackAction.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "generalized",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "respond_in_thread",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "post_as_thread",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 5, name: "channels", kind: "scalar", T: 9, repeated: true }
]);
var MicrosoftTeamsAction = class _MicrosoftTeamsAction extends Message {
  constructor(data) {
    super();
    this.tenantId = "";
    this.teamId = "";
    this.channelId = "";
    this.channelIds = [];
    this.generalized = false;
    this.respondInThread = false;
    this.postAsThread = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsAction, a, b2);
  }
};
MicrosoftTeamsAction.runtime = proto3;
MicrosoftTeamsAction.typeName = "aiserver.v1.MicrosoftTeamsAction";
MicrosoftTeamsAction.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "channel_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "channel_ids", kind: "scalar", T: 9, repeated: true },
  {
    no: 5,
    name: "generalized",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 6,
    name: "respond_in_thread",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 7,
    name: "post_as_thread",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var ReadMicrosoftTeamsAction = class _ReadMicrosoftTeamsAction extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReadMicrosoftTeamsAction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReadMicrosoftTeamsAction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReadMicrosoftTeamsAction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReadMicrosoftTeamsAction, a, b2);
  }
};
ReadMicrosoftTeamsAction.runtime = proto3;
ReadMicrosoftTeamsAction.typeName = "aiserver.v1.ReadMicrosoftTeamsAction";
ReadMicrosoftTeamsAction.fields = proto3.util.newFieldList(() => []);
var PrCommentActionPayload = class _PrCommentActionPayload extends Message {
  constructor(data) {
    super();
    this.prNumber = 0;
    this.repoUrl = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PrCommentActionPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PrCommentActionPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PrCommentActionPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PrCommentActionPayload, a, b2);
  }
};
PrCommentActionPayload.runtime = proto3;
PrCommentActionPayload.typeName = "aiserver.v1.PrCommentActionPayload";
PrCommentActionPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "pr_number",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "head_sha", kind: "scalar", T: 9, opt: true }
]);
var GitPrActionPayload = class _GitPrActionPayload extends Message {
  constructor(data) {
    super();
    this.repoUrl = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GitPrActionPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GitPrActionPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GitPrActionPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GitPrActionPayload, a, b2);
  }
};
GitPrActionPayload.runtime = proto3;
GitPrActionPayload.typeName = "aiserver.v1.GitPrActionPayload";
GitPrActionPayload.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "pr_url", kind: "scalar", T: 9, opt: true },
  {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SlackActionPayload = class _SlackActionPayload extends Message {
  constructor(data) {
    super();
    this.channel = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackActionPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackActionPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackActionPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackActionPayload, a, b2);
  }
};
SlackActionPayload.runtime = proto3;
SlackActionPayload.typeName = "aiserver.v1.SlackActionPayload";
SlackActionPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "triggering_pr_url", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "reply_thread_ts", kind: "scalar", T: 9, opt: true }
]);
var ResolveReviewThreadsActionPayload = class _ResolveReviewThreadsActionPayload extends Message {
  constructor(data) {
    super();
    this.prNumber = 0;
    this.repoUrl = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ResolveReviewThreadsActionPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ResolveReviewThreadsActionPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ResolveReviewThreadsActionPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ResolveReviewThreadsActionPayload, a, b2);
  }
};
ResolveReviewThreadsActionPayload.runtime = proto3;
ResolveReviewThreadsActionPayload.typeName = "aiserver.v1.ResolveReviewThreadsActionPayload";
ResolveReviewThreadsActionPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "pr_number",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "repo_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var MicrosoftTeamsActionPayload = class _MicrosoftTeamsActionPayload extends Message {
  constructor(data) {
    super();
    this.tenantId = "";
    this.teamId = "";
    this.channelId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsActionPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsActionPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsActionPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsActionPayload, a, b2);
  }
};
MicrosoftTeamsActionPayload.runtime = proto3;
MicrosoftTeamsActionPayload.typeName = "aiserver.v1.MicrosoftTeamsActionPayload";
MicrosoftTeamsActionPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "channel_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "triggering_pr_url", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "reply_root_message_id", kind: "scalar", T: 9, opt: true }
]);
var ActionPayload = class _ActionPayload extends Message {
  constructor(data) {
    super();
    this.payload = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ActionPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ActionPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ActionPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ActionPayload, a, b2);
  }
};
ActionPayload.runtime = proto3;
ActionPayload.typeName = "aiserver.v1.ActionPayload";
ActionPayload.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "pr_comment", kind: "message", T: PrCommentActionPayload, oneof: "payload" },
  { no: 2, name: "git_pr", kind: "message", T: GitPrActionPayload, oneof: "payload" },
  { no: 3, name: "slack", kind: "message", T: SlackActionPayload, oneof: "payload" },
  { no: 4, name: "resolve_review_threads", kind: "message", T: ResolveReviewThreadsActionPayload, oneof: "payload" },
  { no: 5, name: "microsoft_teams", kind: "message", T: MicrosoftTeamsActionPayload, oneof: "payload" }
]);
var ActionsPayload = class _ActionsPayload extends Message {
  constructor(data) {
    super();
    this.payloads = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ActionsPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ActionsPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ActionsPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ActionsPayload, a, b2);
  }
};
ActionsPayload.runtime = proto3;
ActionsPayload.typeName = "aiserver.v1.ActionsPayload";
ActionsPayload.fields = proto3.util.newFieldList(() => [
  { no: 4, name: "payloads", kind: "message", T: ActionPayload, repeated: true }
]);
var PlatformActionEntry = class _PlatformActionEntry extends Message {
  constructor(data) {
    super();
    this.scope = PlatformActionScope.UNSPECIFIED;
    this.actionIndex = 0;
    this.actionType = "";
    this.status = PlatformActionStatus.UNSPECIFIED;
    this.errorMessage = "";
    this.metadata = {};
    this.timestamp = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PlatformActionEntry().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PlatformActionEntry().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PlatformActionEntry().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PlatformActionEntry, a, b2);
  }
};
PlatformActionEntry.runtime = proto3;
PlatformActionEntry.typeName = "aiserver.v1.PlatformActionEntry";
PlatformActionEntry.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "scope", kind: "enum", T: proto3.getEnumType(PlatformActionScope) },
  {
    no: 2,
    name: "action_index",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 3,
    name: "action_type",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "status", kind: "enum", T: proto3.getEnumType(PlatformActionStatus) },
  {
    no: 5,
    name: "error_message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 6, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } },
  {
    no: 8,
    name: "timestamp",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var PlatformActionsPayload = class _PlatformActionsPayload extends Message {
  constructor(data) {
    super();
    this.actions = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PlatformActionsPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PlatformActionsPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PlatformActionsPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PlatformActionsPayload, a, b2);
  }
};
PlatformActionsPayload.runtime = proto3;
PlatformActionsPayload.typeName = "aiserver.v1.PlatformActionsPayload";
PlatformActionsPayload.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "actions", kind: "message", T: PlatformActionEntry, repeated: true }
]);
var SlackTriggerPayload = class _SlackTriggerPayload extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.messageText = "";
    this.userId = "";
    this.messageTs = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackTriggerPayload, a, b2);
  }
};
SlackTriggerPayload.runtime = proto3;
SlackTriggerPayload.typeName = "aiserver.v1.SlackTriggerPayload";
SlackTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "message_text",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "user_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "message_ts",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "thread_ts", kind: "scalar", T: 9, opt: true }
]);
var SlackChannelCreatedTriggerPayload = class _SlackChannelCreatedTriggerPayload extends Message {
  constructor(data) {
    super();
    this.channelId = "";
    this.channelName = "";
    this.creatorId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackChannelCreatedTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackChannelCreatedTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackChannelCreatedTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackChannelCreatedTriggerPayload, a, b2);
  }
};
SlackChannelCreatedTriggerPayload.runtime = proto3;
SlackChannelCreatedTriggerPayload.typeName = "aiserver.v1.SlackChannelCreatedTriggerPayload";
SlackChannelCreatedTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "channel_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "creator_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SlackReactionAddedTriggerPayload = class _SlackReactionAddedTriggerPayload extends Message {
  constructor(data) {
    super();
    this.channel = "";
    this.messageText = "";
    this.userId = "";
    this.messageTs = "";
    this.emojiName = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackReactionAddedTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackReactionAddedTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackReactionAddedTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackReactionAddedTriggerPayload, a, b2);
  }
};
SlackReactionAddedTriggerPayload.runtime = proto3;
SlackReactionAddedTriggerPayload.typeName = "aiserver.v1.SlackReactionAddedTriggerPayload";
SlackReactionAddedTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "message_text",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "user_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "message_ts",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "thread_ts", kind: "scalar", T: 9, opt: true },
  {
    no: 6,
    name: "emoji_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var LinearTriggerPayload = class _LinearTriggerPayload extends Message {
  constructor(data) {
    super();
    this.issueId = "";
    this.issueIdentifier = "";
    this.projectId = "";
    this.teamId = "";
    this.event = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearTriggerPayload, a, b2);
  }
};
LinearTriggerPayload.runtime = proto3;
LinearTriggerPayload.typeName = "aiserver.v1.LinearTriggerPayload";
LinearTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "issue_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "issue_identifier",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "project_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "issue_created", kind: "message", T: LinearIssueCreatedPayload, oneof: "event" },
  { no: 6, name: "status_changed", kind: "message", T: LinearStatusChangedPayload, oneof: "event" },
  { no: 7, name: "end_of_cycle", kind: "message", T: LinearEndOfCyclePayload, oneof: "event" }
]);
var LinearIssueCreatedPayload = class _LinearIssueCreatedPayload extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearIssueCreatedPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearIssueCreatedPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearIssueCreatedPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearIssueCreatedPayload, a, b2);
  }
};
LinearIssueCreatedPayload.runtime = proto3;
LinearIssueCreatedPayload.typeName = "aiserver.v1.LinearIssueCreatedPayload";
LinearIssueCreatedPayload.fields = proto3.util.newFieldList(() => []);
var LinearStatusChangedPayload = class _LinearStatusChangedPayload extends Message {
  constructor(data) {
    super();
    this.oldStatusId = "";
    this.newStatusId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearStatusChangedPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearStatusChangedPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearStatusChangedPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearStatusChangedPayload, a, b2);
  }
};
LinearStatusChangedPayload.runtime = proto3;
LinearStatusChangedPayload.typeName = "aiserver.v1.LinearStatusChangedPayload";
LinearStatusChangedPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "old_status_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "new_status_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var LinearEndOfCyclePayload = class _LinearEndOfCyclePayload extends Message {
  constructor(data) {
    super();
    this.cycleId = "";
    this.cycleName = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearEndOfCyclePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearEndOfCyclePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearEndOfCyclePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearEndOfCyclePayload, a, b2);
  }
};
LinearEndOfCyclePayload.runtime = proto3;
LinearEndOfCyclePayload.typeName = "aiserver.v1.LinearEndOfCyclePayload";
LinearEndOfCyclePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "cycle_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "cycle_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var PagerDutyTriggerPayload = class _PagerDutyTriggerPayload extends Message {
  constructor(data) {
    super();
    this.incidentId = "";
    this.incidentTitle = "";
    this.incidentStatus = "";
    this.incidentUrgency = "";
    this.serviceId = "";
    this.serviceName = "";
    this.incidentUrl = "";
    this.eventType = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutyTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutyTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutyTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutyTriggerPayload, a, b2);
  }
};
PagerDutyTriggerPayload.runtime = proto3;
PagerDutyTriggerPayload.typeName = "aiserver.v1.PagerDutyTriggerPayload";
PagerDutyTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "incident_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "incident_title",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "incident_status",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "incident_urgency",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "service_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 6,
    name: "service_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 7,
    name: "incident_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 8,
    name: "event_type",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SentryTriggerPayload = class _SentryTriggerPayload extends Message {
  constructor(data) {
    super();
    this.issueId = "";
    this.shortId = "";
    this.title = "";
    this.issueUrl = "";
    this.projectId = "";
    this.projectSlug = "";
    this.action = "";
    this.status = "";
    this.substatus = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryTriggerPayload, a, b2);
  }
};
SentryTriggerPayload.runtime = proto3;
SentryTriggerPayload.typeName = "aiserver.v1.SentryTriggerPayload";
SentryTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "issue_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "short_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "title",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "issue_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "project_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 6,
    name: "project_slug",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 7,
    name: "action",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 8,
    name: "status",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 9,
    name: "substatus",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var MicrosoftTeamsTriggerPayload = class _MicrosoftTeamsTriggerPayload extends Message {
  constructor(data) {
    super();
    this.tenantId = "";
    this.teamId = "";
    this.channelId = "";
    this.messageText = "";
    this.aadObjectId = "";
    this.activityId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsTriggerPayload, a, b2);
  }
};
MicrosoftTeamsTriggerPayload.runtime = proto3;
MicrosoftTeamsTriggerPayload.typeName = "aiserver.v1.MicrosoftTeamsTriggerPayload";
MicrosoftTeamsTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "channel_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "message_text",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "aad_object_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 6,
    name: "activity_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 7, name: "root_message_id", kind: "scalar", T: 9, opt: true }
]);
var MicrosoftTeamsChannelCreatedTriggerPayload = class _MicrosoftTeamsChannelCreatedTriggerPayload extends Message {
  constructor(data) {
    super();
    this.tenantId = "";
    this.teamId = "";
    this.channelId = "";
    this.channelName = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsChannelCreatedTriggerPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsChannelCreatedTriggerPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsChannelCreatedTriggerPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsChannelCreatedTriggerPayload, a, b2);
  }
};
MicrosoftTeamsChannelCreatedTriggerPayload.runtime = proto3;
MicrosoftTeamsChannelCreatedTriggerPayload.typeName = "aiserver.v1.MicrosoftTeamsChannelCreatedTriggerPayload";
MicrosoftTeamsChannelCreatedTriggerPayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "channel_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "channel_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var TriggerMetadataEntry = class _TriggerMetadataEntry extends Message {
  constructor(data) {
    super();
    this.triggerType = PlatformTriggerType.UNSPECIFIED;
    this.metadata = {};
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TriggerMetadataEntry().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TriggerMetadataEntry().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TriggerMetadataEntry().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TriggerMetadataEntry, a, b2);
  }
};
TriggerMetadataEntry.runtime = proto3;
TriggerMetadataEntry.typeName = "aiserver.v1.TriggerMetadataEntry";
TriggerMetadataEntry.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "trigger_type", kind: "enum", T: proto3.getEnumType(PlatformTriggerType) },
  { no: 2, name: "metadata", kind: "map", K: 9, V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  } }
]);
var TriggerMetadataPayload = class _TriggerMetadataPayload extends Message {
  constructor(data) {
    super();
    this.entries = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TriggerMetadataPayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TriggerMetadataPayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TriggerMetadataPayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TriggerMetadataPayload, a, b2);
  }
};
TriggerMetadataPayload.runtime = proto3;
TriggerMetadataPayload.typeName = "aiserver.v1.TriggerMetadataPayload";
TriggerMetadataPayload.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "entries", kind: "message", T: TriggerMetadataEntry, repeated: true }
]);
var AutomationDeploySource = class _AutomationDeploySource extends Message {
  constructor(data) {
    super();
    this.kind = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationDeploySource().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationDeploySource().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationDeploySource().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationDeploySource, a, b2);
  }
};
AutomationDeploySource.runtime = proto3;
AutomationDeploySource.typeName = "aiserver.v1.AutomationDeploySource";
AutomationDeploySource.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "kind",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "repo_instance_key", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "repo_node_id", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "repo_name", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "path", kind: "scalar", T: 9, opt: true },
  { no: 6, name: "ref", kind: "scalar", T: 9, opt: true },
  { no: 7, name: "commit_sha", kind: "scalar", T: 9, opt: true },
  { no: 8, name: "tool_version", kind: "scalar", T: 9, opt: true }
]);
var AutomationDeploySpec = class _AutomationDeploySpec extends Message {
  constructor(data) {
    super();
    this.version = 0;
    this.key = "";
    this.name = "";
    this.enabled = false;
    this.scope = AutomationScope.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationDeploySpec().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationDeploySpec().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationDeploySpec().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationDeploySpec, a, b2);
  }
};
AutomationDeploySpec.runtime = proto3;
AutomationDeploySpec.typeName = "aiserver.v1.AutomationDeploySpec";
AutomationDeploySpec.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "version",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  { no: 2, name: "source", kind: "message", T: AutomationDeploySource },
  {
    no: 3,
    name: "key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "description", kind: "scalar", T: 9, opt: true },
  {
    no: 6,
    name: "enabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 7, name: "scope", kind: "enum", T: proto3.getEnumType(AutomationScope) },
  { no: 8, name: "workflow", kind: "message", T: Workflow },
  { no: 9, name: "managed_by", kind: "enum", T: proto3.getEnumType(AutomationManagedBy), opt: true }
]);
var ValidateAutomationSpecRequest = class _ValidateAutomationSpecRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ValidateAutomationSpecRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ValidateAutomationSpecRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ValidateAutomationSpecRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ValidateAutomationSpecRequest, a, b2);
  }
};
ValidateAutomationSpecRequest.runtime = proto3;
ValidateAutomationSpecRequest.typeName = "aiserver.v1.ValidateAutomationSpecRequest";
ValidateAutomationSpecRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "spec", kind: "message", T: AutomationDeploySpec }
]);
var ValidateAutomationSpecResponse = class _ValidateAutomationSpecResponse extends Message {
  constructor(data) {
    super();
    this.wouldCreate = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ValidateAutomationSpecResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ValidateAutomationSpecResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ValidateAutomationSpecResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ValidateAutomationSpecResponse, a, b2);
  }
};
ValidateAutomationSpecResponse.runtime = proto3;
ValidateAutomationSpecResponse.typeName = "aiserver.v1.ValidateAutomationSpecResponse";
ValidateAutomationSpecResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "would_create",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "automation_id", kind: "scalar", T: 9, opt: true }
]);
var ApplyAutomationSpecRequest = class _ApplyAutomationSpecRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ApplyAutomationSpecRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ApplyAutomationSpecRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ApplyAutomationSpecRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ApplyAutomationSpecRequest, a, b2);
  }
};
ApplyAutomationSpecRequest.runtime = proto3;
ApplyAutomationSpecRequest.typeName = "aiserver.v1.ApplyAutomationSpecRequest";
ApplyAutomationSpecRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "spec", kind: "message", T: AutomationDeploySpec }
]);
var ApplyAutomationSpecResponse = class _ApplyAutomationSpecResponse extends Message {
  constructor(data) {
    super();
    this.created = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ApplyAutomationSpecResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ApplyAutomationSpecResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ApplyAutomationSpecResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ApplyAutomationSpecResponse, a, b2);
  }
};
ApplyAutomationSpecResponse.runtime = proto3;
ApplyAutomationSpecResponse.typeName = "aiserver.v1.ApplyAutomationSpecResponse";
ApplyAutomationSpecResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: AutomationWithOwner },
  {
    no: 2,
    name: "created",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var CreateAutomationRequest = class _CreateAutomationRequest extends Message {
  constructor(data) {
    super();
    this.name = "";
    this.creationSource = AutomationCreationSource.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CreateAutomationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CreateAutomationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CreateAutomationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CreateAutomationRequest, a, b2);
  }
};
CreateAutomationRequest.runtime = proto3;
CreateAutomationRequest.typeName = "aiserver.v1.CreateAutomationRequest";
CreateAutomationRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "workflow", kind: "message", T: Workflow },
  { no: 3, name: "description", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "scope", kind: "enum", T: proto3.getEnumType(AutomationScope), opt: true },
  { no: 5, name: "template_id", kind: "scalar", T: 9, opt: true },
  { no: 6, name: "managed_type", kind: "scalar", T: 9, opt: true },
  { no: 7, name: "hidden", kind: "scalar", T: 8, opt: true },
  { no: 8, name: "team_id", kind: "scalar", T: 5, opt: true },
  { no: 9, name: "creation_source", kind: "enum", T: proto3.getEnumType(AutomationCreationSource) },
  { no: 10, name: "enabled", kind: "scalar", T: 8, opt: true },
  { no: 11, name: "sand_agent_id", kind: "scalar", T: 9, opt: true },
  { no: 12, name: "sand_automation_id", kind: "scalar", T: 9, opt: true }
]);
var CreateAutomationResponse = class _CreateAutomationResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CreateAutomationResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CreateAutomationResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CreateAutomationResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CreateAutomationResponse, a, b2);
  }
};
CreateAutomationResponse.runtime = proto3;
CreateAutomationResponse.typeName = "aiserver.v1.CreateAutomationResponse";
CreateAutomationResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: AutomationWithOwner }
]);
var ListSandAutomationsRequest = class _ListSandAutomationsRequest extends Message {
  constructor(data) {
    super();
    this.sandAgentId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandAutomationsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandAutomationsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandAutomationsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandAutomationsRequest, a, b2);
  }
};
ListSandAutomationsRequest.runtime = proto3;
ListSandAutomationsRequest.typeName = "aiserver.v1.ListSandAutomationsRequest";
ListSandAutomationsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "sand_agent_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var ListAutomationsRequest = class _ListAutomationsRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAutomationsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAutomationsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAutomationsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAutomationsRequest, a, b2);
  }
};
ListAutomationsRequest.runtime = proto3;
ListAutomationsRequest.typeName = "aiserver.v1.ListAutomationsRequest";
ListAutomationsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "team_id", kind: "scalar", T: 5, opt: true }
]);
var ListAutomationsResponse = class _ListAutomationsResponse extends Message {
  constructor(data) {
    super();
    this.workflows = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAutomationsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAutomationsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAutomationsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAutomationsResponse, a, b2);
  }
};
ListAutomationsResponse.runtime = proto3;
ListAutomationsResponse.typeName = "aiserver.v1.ListAutomationsResponse";
ListAutomationsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflows", kind: "message", T: AutomationWithOwner, repeated: true }
]);
var GetAutomationRequest = class _GetAutomationRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetAutomationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetAutomationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetAutomationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetAutomationRequest, a, b2);
  }
};
GetAutomationRequest.runtime = proto3;
GetAutomationRequest.typeName = "aiserver.v1.GetAutomationRequest";
GetAutomationRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "team_id", kind: "scalar", T: 5, opt: true }
]);
var RestrictedAutomationSummary = class _RestrictedAutomationSummary extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.name = "";
    this.enabled = false;
    this.ownerName = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RestrictedAutomationSummary().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RestrictedAutomationSummary().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RestrictedAutomationSummary().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RestrictedAutomationSummary, a, b2);
  }
};
RestrictedAutomationSummary.runtime = proto3;
RestrictedAutomationSummary.typeName = "aiserver.v1.RestrictedAutomationSummary";
RestrictedAutomationSummary.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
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
    name: "enabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "owner_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GetAutomationResponse = class _GetAutomationResponse extends Message {
  constructor(data) {
    super();
    this.result = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetAutomationResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetAutomationResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetAutomationResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetAutomationResponse, a, b2);
  }
};
GetAutomationResponse.runtime = proto3;
GetAutomationResponse.typeName = "aiserver.v1.GetAutomationResponse";
GetAutomationResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: AutomationWithOwner, oneof: "result" },
  { no: 2, name: "restricted_summary", kind: "message", T: RestrictedAutomationSummary, oneof: "result" }
]);
var UpdateAutomationRequest = class _UpdateAutomationRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateAutomationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateAutomationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateAutomationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateAutomationRequest, a, b2);
  }
};
UpdateAutomationRequest.runtime = proto3;
UpdateAutomationRequest.typeName = "aiserver.v1.UpdateAutomationRequest";
UpdateAutomationRequest.fields = proto3.util.newFieldList(() => [
  { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "workflow", kind: "message", T: Workflow, opt: true },
  { no: 4, name: "enabled", kind: "scalar", T: 8, opt: true },
  { no: 5, name: "description", kind: "scalar", T: 9, opt: true },
  {
    no: 6,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 7, name: "scope", kind: "enum", T: proto3.getEnumType(AutomationScope), opt: true },
  { no: 8, name: "managed_type", kind: "scalar", T: 9, opt: true },
  { no: 9, name: "hidden", kind: "scalar", T: 8, opt: true }
]);
var UpdateAutomationResponse = class _UpdateAutomationResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateAutomationResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateAutomationResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateAutomationResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateAutomationResponse, a, b2);
  }
};
UpdateAutomationResponse.runtime = proto3;
UpdateAutomationResponse.typeName = "aiserver.v1.UpdateAutomationResponse";
UpdateAutomationResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: AutomationWithOwner }
]);
var ReassignAutomationOwnerRequest = class _ReassignAutomationOwnerRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.newOwnerUserId = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReassignAutomationOwnerRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReassignAutomationOwnerRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReassignAutomationOwnerRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReassignAutomationOwnerRequest, a, b2);
  }
};
ReassignAutomationOwnerRequest.runtime = proto3;
ReassignAutomationOwnerRequest.typeName = "aiserver.v1.ReassignAutomationOwnerRequest";
ReassignAutomationOwnerRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "new_owner_user_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var ReassignAutomationOwnerResponse = class _ReassignAutomationOwnerResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ReassignAutomationOwnerResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ReassignAutomationOwnerResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ReassignAutomationOwnerResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ReassignAutomationOwnerResponse, a, b2);
  }
};
ReassignAutomationOwnerResponse.runtime = proto3;
ReassignAutomationOwnerResponse.typeName = "aiserver.v1.ReassignAutomationOwnerResponse";
ReassignAutomationOwnerResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: AutomationWithOwner }
]);
var UpdateAutomationAuthoringModeRequest = class _UpdateAutomationAuthoringModeRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.managedBy = AutomationManagedBy.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateAutomationAuthoringModeRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateAutomationAuthoringModeRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateAutomationAuthoringModeRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateAutomationAuthoringModeRequest, a, b2);
  }
};
UpdateAutomationAuthoringModeRequest.runtime = proto3;
UpdateAutomationAuthoringModeRequest.typeName = "aiserver.v1.UpdateAutomationAuthoringModeRequest";
UpdateAutomationAuthoringModeRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "managed_by", kind: "enum", T: proto3.getEnumType(AutomationManagedBy) },
  { no: 3, name: "deploy_key", kind: "scalar", T: 9, opt: true }
]);
var UpdateAutomationAuthoringModeResponse = class _UpdateAutomationAuthoringModeResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateAutomationAuthoringModeResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateAutomationAuthoringModeResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateAutomationAuthoringModeResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateAutomationAuthoringModeResponse, a, b2);
  }
};
UpdateAutomationAuthoringModeResponse.runtime = proto3;
UpdateAutomationAuthoringModeResponse.typeName = "aiserver.v1.UpdateAutomationAuthoringModeResponse";
UpdateAutomationAuthoringModeResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: AutomationWithOwner }
]);
var DeleteAutomationRequest = class _DeleteAutomationRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DeleteAutomationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DeleteAutomationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DeleteAutomationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DeleteAutomationRequest, a, b2);
  }
};
DeleteAutomationRequest.runtime = proto3;
DeleteAutomationRequest.typeName = "aiserver.v1.DeleteAutomationRequest";
DeleteAutomationRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var DeleteAutomationResponse = class _DeleteAutomationResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DeleteAutomationResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DeleteAutomationResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DeleteAutomationResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DeleteAutomationResponse, a, b2);
  }
};
DeleteAutomationResponse.runtime = proto3;
DeleteAutomationResponse.typeName = "aiserver.v1.DeleteAutomationResponse";
DeleteAutomationResponse.fields = proto3.util.newFieldList(() => []);
var TestAutomationRequest = class _TestAutomationRequest extends Message {
  constructor(data) {
    super();
    this.samplePayload = { case: void 0 };
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TestAutomationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TestAutomationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TestAutomationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TestAutomationRequest, a, b2);
  }
};
TestAutomationRequest.runtime = proto3;
TestAutomationRequest.typeName = "aiserver.v1.TestAutomationRequest";
TestAutomationRequest.fields = proto3.util.newFieldList(() => [
  { no: 2, name: "cron", kind: "message", T: CronSamplePayload, oneof: "sample_payload" },
  { no: 3, name: "pull_request", kind: "message", T: PullRequestSamplePayload, oneof: "sample_payload" },
  { no: 4, name: "push", kind: "message", T: PushSamplePayload, oneof: "sample_payload" },
  { no: 5, name: "slack", kind: "message", T: SlackSamplePayload, oneof: "sample_payload" },
  { no: 6, name: "linear", kind: "message", T: LinearSamplePayload, oneof: "sample_payload" },
  { no: 7, name: "ci_completed", kind: "message", T: CICompletedSamplePayload, oneof: "sample_payload" },
  { no: 9, name: "webhook", kind: "message", T: WebhookSamplePayload, oneof: "sample_payload" },
  { no: 10, name: "slack_channel_created", kind: "message", T: SlackChannelCreatedSamplePayload, oneof: "sample_payload" },
  { no: 11, name: "pagerduty", kind: "message", T: PagerDutySamplePayload, oneof: "sample_payload" },
  { no: 15, name: "sentry", kind: "message", T: SentrySamplePayload, oneof: "sample_payload" },
  { no: 16, name: "microsoft_teams", kind: "message", T: MicrosoftTeamsSamplePayload, oneof: "sample_payload" },
  { no: 17, name: "microsoft_teams_channel_created", kind: "message", T: MicrosoftTeamsChannelCreatedSamplePayload, oneof: "sample_payload" },
  { no: 18, name: "slack_reaction_added", kind: "message", T: SlackReactionAddedSamplePayload, oneof: "sample_payload" },
  {
    no: 8,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 12, name: "trigger_index", kind: "scalar", T: 5, opt: true },
  { no: 13, name: "test_repo", kind: "scalar", T: 9, opt: true },
  { no: 14, name: "test_branch", kind: "scalar", T: 9, opt: true }
]);
var CronSamplePayload = class _CronSamplePayload extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CronSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CronSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CronSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CronSamplePayload, a, b2);
  }
};
CronSamplePayload.runtime = proto3;
CronSamplePayload.typeName = "aiserver.v1.CronSamplePayload";
CronSamplePayload.fields = proto3.util.newFieldList(() => []);
var PullRequestSamplePayload = class _PullRequestSamplePayload extends Message {
  constructor(data) {
    super();
    this.headBranch = "";
    this.baseBranch = "";
    this.repo = "";
    this.prUrl = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PullRequestSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PullRequestSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PullRequestSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PullRequestSamplePayload, a, b2);
  }
};
PullRequestSamplePayload.runtime = proto3;
PullRequestSamplePayload.typeName = "aiserver.v1.PullRequestSamplePayload";
PullRequestSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 2,
    name: "head_branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "base_branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "repo",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "pr_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var PushSamplePayload = class _PushSamplePayload extends Message {
  constructor(data) {
    super();
    this.repo = "";
    this.ref = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PushSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PushSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PushSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PushSamplePayload, a, b2);
  }
};
PushSamplePayload.runtime = proto3;
PushSamplePayload.typeName = "aiserver.v1.PushSamplePayload";
PushSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "repo",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SlackSamplePayload = class _SlackSamplePayload extends Message {
  constructor(data) {
    super();
    this.message = "";
    this.isThreadReply = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackSamplePayload, a, b2);
  }
};
SlackSamplePayload.runtime = proto3;
SlackSamplePayload.typeName = "aiserver.v1.SlackSamplePayload";
SlackSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "is_thread_reply",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var LinearSamplePayload = class _LinearSamplePayload extends Message {
  constructor(data) {
    super();
    this.issueId = "";
    this.issueIdentifier = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _LinearSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _LinearSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _LinearSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_LinearSamplePayload, a, b2);
  }
};
LinearSamplePayload.runtime = proto3;
LinearSamplePayload.typeName = "aiserver.v1.LinearSamplePayload";
LinearSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "issue_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "issue_identifier",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var CICompletedSamplePayload = class _CICompletedSamplePayload extends Message {
  constructor(data) {
    super();
    this.prNumber = 0;
    this.repo = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CICompletedSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CICompletedSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CICompletedSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CICompletedSamplePayload, a, b2);
  }
};
CICompletedSamplePayload.runtime = proto3;
CICompletedSamplePayload.typeName = "aiserver.v1.CICompletedSamplePayload";
CICompletedSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "pr_number",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "repo",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SlackChannelCreatedSamplePayload = class _SlackChannelCreatedSamplePayload extends Message {
  constructor(data) {
    super();
    this.channelName = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackChannelCreatedSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackChannelCreatedSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackChannelCreatedSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackChannelCreatedSamplePayload, a, b2);
  }
};
SlackChannelCreatedSamplePayload.runtime = proto3;
SlackChannelCreatedSamplePayload.typeName = "aiserver.v1.SlackChannelCreatedSamplePayload";
SlackChannelCreatedSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SlackReactionAddedSamplePayload = class _SlackReactionAddedSamplePayload extends Message {
  constructor(data) {
    super();
    this.emojiName = "";
    this.message = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SlackReactionAddedSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SlackReactionAddedSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SlackReactionAddedSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SlackReactionAddedSamplePayload, a, b2);
  }
};
SlackReactionAddedSamplePayload.runtime = proto3;
SlackReactionAddedSamplePayload.typeName = "aiserver.v1.SlackReactionAddedSamplePayload";
SlackReactionAddedSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "emoji_name",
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
var WebhookSamplePayload = class _WebhookSamplePayload extends Message {
  constructor(data) {
    super();
    this.context = "";
    this.webhookPayloadJson = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _WebhookSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _WebhookSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _WebhookSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_WebhookSamplePayload, a, b2);
  }
};
WebhookSamplePayload.runtime = proto3;
WebhookSamplePayload.typeName = "aiserver.v1.WebhookSamplePayload";
WebhookSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "context",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "webhook_payload_json",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SentrySamplePayload = class _SentrySamplePayload extends Message {
  constructor(data) {
    super();
    this.issueId = "";
    this.action = "";
    this.projectId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentrySamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentrySamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentrySamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentrySamplePayload, a, b2);
  }
};
SentrySamplePayload.runtime = proto3;
SentrySamplePayload.typeName = "aiserver.v1.SentrySamplePayload";
SentrySamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "issue_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "action",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "project_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var PagerDutySamplePayload = class _PagerDutySamplePayload extends Message {
  constructor(data) {
    super();
    this.incidentId = "";
    this.eventType = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PagerDutySamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PagerDutySamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PagerDutySamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PagerDutySamplePayload, a, b2);
  }
};
PagerDutySamplePayload.runtime = proto3;
PagerDutySamplePayload.typeName = "aiserver.v1.PagerDutySamplePayload";
PagerDutySamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "incident_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "event_type",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var MicrosoftTeamsSamplePayload = class _MicrosoftTeamsSamplePayload extends Message {
  constructor(data) {
    super();
    this.message = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsSamplePayload, a, b2);
  }
};
MicrosoftTeamsSamplePayload.runtime = proto3;
MicrosoftTeamsSamplePayload.typeName = "aiserver.v1.MicrosoftTeamsSamplePayload";
MicrosoftTeamsSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var MicrosoftTeamsChannelCreatedSamplePayload = class _MicrosoftTeamsChannelCreatedSamplePayload extends Message {
  constructor(data) {
    super();
    this.channelName = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _MicrosoftTeamsChannelCreatedSamplePayload().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _MicrosoftTeamsChannelCreatedSamplePayload().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _MicrosoftTeamsChannelCreatedSamplePayload().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_MicrosoftTeamsChannelCreatedSamplePayload, a, b2);
  }
};
MicrosoftTeamsChannelCreatedSamplePayload.runtime = proto3;
MicrosoftTeamsChannelCreatedSamplePayload.typeName = "aiserver.v1.MicrosoftTeamsChannelCreatedSamplePayload";
MicrosoftTeamsChannelCreatedSamplePayload.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "channel_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var TestAutomationResponse = class _TestAutomationResponse extends Message {
  constructor(data) {
    super();
    this.message = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TestAutomationResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TestAutomationResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TestAutomationResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TestAutomationResponse, a, b2);
  }
};
TestAutomationResponse.runtime = proto3;
TestAutomationResponse.typeName = "aiserver.v1.TestAutomationResponse";
TestAutomationResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "background_composer_id", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "run_uuid", kind: "scalar", T: 9, opt: true }
]);
var Automation = class _Automation extends Message {
  constructor(data) {
    super();
    this.name = "";
    this.enabled = false;
    this.createdAt = protoInt64.zero;
    this.updatedAt = protoInt64.zero;
    this.automationId = "";
    this.scope = AutomationScope.UNSPECIFIED;
    this.managedBy = AutomationManagedBy.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _Automation().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _Automation().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _Automation().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_Automation, a, b2);
  }
};
Automation.runtime = proto3;
Automation.typeName = "aiserver.v1.Automation";
Automation.fields = proto3.util.newFieldList(() => [
  {
    no: 2,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "enabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 4, name: "workflow", kind: "message", T: Workflow },
  {
    no: 5,
    name: "created_at",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 6,
    name: "updated_at",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  { no: 7, name: "description", kind: "scalar", T: 9, opt: true },
  {
    no: 8,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 9, name: "scope", kind: "enum", T: proto3.getEnumType(AutomationScope) },
  { no: 10, name: "service_account_id", kind: "scalar", T: 9, opt: true },
  { no: 11, name: "managed_by", kind: "enum", T: proto3.getEnumType(AutomationManagedBy) },
  { no: 12, name: "deploy_key", kind: "scalar", T: 9, opt: true },
  { no: 13, name: "deploy_last_applied_at", kind: "scalar", T: 3, opt: true },
  { no: 14, name: "deploy_last_apply_error", kind: "scalar", T: 9, opt: true },
  { no: 15, name: "managed_type", kind: "scalar", T: 9, opt: true },
  { no: 16, name: "hidden", kind: "scalar", T: 8, opt: true },
  { no: 17, name: "template_id", kind: "scalar", T: 9, opt: true }
]);
var AutomationMcpAuthState = class _AutomationMcpAuthState extends Message {
  constructor(data) {
    super();
    this.serverName = "";
    this.authState = McpAuthState.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationMcpAuthState().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationMcpAuthState().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationMcpAuthState().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationMcpAuthState, a, b2);
  }
};
AutomationMcpAuthState.runtime = proto3;
AutomationMcpAuthState.typeName = "aiserver.v1.AutomationMcpAuthState";
AutomationMcpAuthState.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "server_id", kind: "scalar", T: 3, opt: true },
  {
    no: 2,
    name: "server_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "auth_state", kind: "enum", T: proto3.getEnumType(McpAuthState) }
]);
var AutomationWithOwner = class _AutomationWithOwner extends Message {
  constructor(data) {
    super();
    this.userId = 0;
    this.ownerName = "";
    this.mcpAuthStates = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationWithOwner().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationWithOwner().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationWithOwner().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationWithOwner, a, b2);
  }
};
AutomationWithOwner.runtime = proto3;
AutomationWithOwner.typeName = "aiserver.v1.AutomationWithOwner";
AutomationWithOwner.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: Automation },
  {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 3,
    name: "owner_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "mcp_auth_states", kind: "message", T: AutomationMcpAuthState, repeated: true },
  { no: 5, name: "team_id", kind: "scalar", T: 5, opt: true }
]);
var ListAutomationRunsRequest = class _ListAutomationRunsRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.runKind = AutomationRunListKind.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAutomationRunsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAutomationRunsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAutomationRunsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAutomationRunsRequest, a, b2);
  }
};
ListAutomationRunsRequest.runtime = proto3;
ListAutomationRunsRequest.typeName = "aiserver.v1.ListAutomationRunsRequest";
ListAutomationRunsRequest.fields = proto3.util.newFieldList(() => [
  { no: 2, name: "limit", kind: "scalar", T: 5, opt: true },
  {
    no: 3,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "cursor", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "run_kind", kind: "enum", T: proto3.getEnumType(AutomationRunListKind) }
]);
var ListAutomationRunsResponse = class _ListAutomationRunsResponse extends Message {
  constructor(data) {
    super();
    this.runs = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAutomationRunsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAutomationRunsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAutomationRunsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAutomationRunsResponse, a, b2);
  }
};
ListAutomationRunsResponse.runtime = proto3;
ListAutomationRunsResponse.typeName = "aiserver.v1.ListAutomationRunsResponse";
ListAutomationRunsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "runs", kind: "message", T: AutomationRun, repeated: true },
  { no: 2, name: "next_cursor", kind: "scalar", T: 9, opt: true }
]);
var GetAutomationRunRequest = class _GetAutomationRunRequest extends Message {
  constructor(data) {
    super();
    this.backgroundComposerId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetAutomationRunRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetAutomationRunRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetAutomationRunRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetAutomationRunRequest, a, b2);
  }
};
GetAutomationRunRequest.runtime = proto3;
GetAutomationRunRequest.typeName = "aiserver.v1.GetAutomationRunRequest";
GetAutomationRunRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GetAutomationRunResponse = class _GetAutomationRunResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetAutomationRunResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetAutomationRunResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetAutomationRunResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetAutomationRunResponse, a, b2);
  }
};
GetAutomationRunResponse.runtime = proto3;
GetAutomationRunResponse.typeName = "aiserver.v1.GetAutomationRunResponse";
GetAutomationRunResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "run", kind: "message", T: AutomationRun, opt: true }
]);
var ListAllRunsRequest = class _ListAllRunsRequest extends Message {
  constructor(data) {
    super();
    this.runKind = AutomationRunListKind.UNSPECIFIED;
    this.ownerOnly = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAllRunsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAllRunsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAllRunsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAllRunsRequest, a, b2);
  }
};
ListAllRunsRequest.runtime = proto3;
ListAllRunsRequest.typeName = "aiserver.v1.ListAllRunsRequest";
ListAllRunsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "automation_id", kind: "scalar", T: 9, opt: true },
  { no: 2, name: "limit", kind: "scalar", T: 5, opt: true },
  { no: 3, name: "cursor", kind: "scalar", T: 9, opt: true },
  { no: 4, name: "run_kind", kind: "enum", T: proto3.getEnumType(AutomationRunListKind) },
  { no: 5, name: "team_id", kind: "scalar", T: 5, opt: true },
  {
    no: 6,
    name: "owner_only",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var ListAllRunsResponse = class _ListAllRunsResponse extends Message {
  constructor(data) {
    super();
    this.runs = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAllRunsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAllRunsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAllRunsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAllRunsResponse, a, b2);
  }
};
ListAllRunsResponse.runtime = proto3;
ListAllRunsResponse.typeName = "aiserver.v1.ListAllRunsResponse";
ListAllRunsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "runs", kind: "message", T: AutomationRun, repeated: true },
  { no: 2, name: "next_cursor", kind: "scalar", T: 9, opt: true }
]);
var TestAutomationFilterRequest = class _TestAutomationFilterRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.samplePayload = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TestAutomationFilterRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TestAutomationFilterRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TestAutomationFilterRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TestAutomationFilterRequest, a, b2);
  }
};
TestAutomationFilterRequest.runtime = proto3;
TestAutomationFilterRequest.typeName = "aiserver.v1.TestAutomationFilterRequest";
TestAutomationFilterRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "cron", kind: "message", T: CronSamplePayload, oneof: "sample_payload" },
  { no: 3, name: "pull_request", kind: "message", T: PullRequestSamplePayload, oneof: "sample_payload" },
  { no: 4, name: "push", kind: "message", T: PushSamplePayload, oneof: "sample_payload" },
  { no: 5, name: "slack", kind: "message", T: SlackSamplePayload, oneof: "sample_payload" },
  { no: 6, name: "linear", kind: "message", T: LinearSamplePayload, oneof: "sample_payload" },
  { no: 7, name: "ci_completed", kind: "message", T: CICompletedSamplePayload, oneof: "sample_payload" },
  { no: 8, name: "webhook", kind: "message", T: WebhookSamplePayload, oneof: "sample_payload" },
  { no: 9, name: "slack_channel_created", kind: "message", T: SlackChannelCreatedSamplePayload, oneof: "sample_payload" },
  { no: 10, name: "pagerduty", kind: "message", T: PagerDutySamplePayload, oneof: "sample_payload" },
  { no: 15, name: "sentry", kind: "message", T: SentrySamplePayload, oneof: "sample_payload" },
  { no: 16, name: "microsoft_teams", kind: "message", T: MicrosoftTeamsSamplePayload, oneof: "sample_payload" },
  { no: 17, name: "microsoft_teams_channel_created", kind: "message", T: MicrosoftTeamsChannelCreatedSamplePayload, oneof: "sample_payload" },
  { no: 18, name: "slack_reaction_added", kind: "message", T: SlackReactionAddedSamplePayload, oneof: "sample_payload" },
  { no: 11, name: "trigger_index", kind: "scalar", T: 5, opt: true },
  { no: 12, name: "test_repo", kind: "scalar", T: 9, opt: true },
  { no: 13, name: "test_branch", kind: "scalar", T: 9, opt: true }
]);
var TestAutomationFilterResponse = class _TestAutomationFilterResponse extends Message {
  constructor(data) {
    super();
    this.decision = AutomationFilterDecision.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TestAutomationFilterResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TestAutomationFilterResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TestAutomationFilterResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TestAutomationFilterResponse, a, b2);
  }
};
TestAutomationFilterResponse.runtime = proto3;
TestAutomationFilterResponse.typeName = "aiserver.v1.TestAutomationFilterResponse";
TestAutomationFilterResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "decision", kind: "enum", T: proto3.getEnumType(AutomationFilterDecision) },
  { no: 2, name: "rationale", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "error_message", kind: "scalar", T: 9, opt: true }
]);
var ListAutomationMemoriesRequest = class _ListAutomationMemoriesRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAutomationMemoriesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAutomationMemoriesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAutomationMemoriesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAutomationMemoriesRequest, a, b2);
  }
};
ListAutomationMemoriesRequest.runtime = proto3;
ListAutomationMemoriesRequest.typeName = "aiserver.v1.ListAutomationMemoriesRequest";
ListAutomationMemoriesRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var ListAutomationMemoriesResponse = class _ListAutomationMemoriesResponse extends Message {
  constructor(data) {
    super();
    this.files = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListAutomationMemoriesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListAutomationMemoriesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListAutomationMemoriesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListAutomationMemoriesResponse, a, b2);
  }
};
ListAutomationMemoriesResponse.runtime = proto3;
ListAutomationMemoriesResponse.typeName = "aiserver.v1.ListAutomationMemoriesResponse";
ListAutomationMemoriesResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "files", kind: "scalar", T: 9, repeated: true }
]);
var GetAutomationMemoryRequest = class _GetAutomationMemoryRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.file = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetAutomationMemoryRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetAutomationMemoryRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetAutomationMemoryRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetAutomationMemoryRequest, a, b2);
  }
};
GetAutomationMemoryRequest.runtime = proto3;
GetAutomationMemoryRequest.typeName = "aiserver.v1.GetAutomationMemoryRequest";
GetAutomationMemoryRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GetAutomationMemoryResponse = class _GetAutomationMemoryResponse extends Message {
  constructor(data) {
    super();
    this.file = "";
    this.content = "";
    this.exists = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetAutomationMemoryResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetAutomationMemoryResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetAutomationMemoryResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetAutomationMemoryResponse, a, b2);
  }
};
GetAutomationMemoryResponse.runtime = proto3;
GetAutomationMemoryResponse.typeName = "aiserver.v1.GetAutomationMemoryResponse";
GetAutomationMemoryResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "exists",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 4, name: "version", kind: "scalar", T: 9, opt: true }
]);
var UpdateAutomationMemoryRequest = class _UpdateAutomationMemoryRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.file = "";
    this.content = "";
    this.expected = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateAutomationMemoryRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateAutomationMemoryRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateAutomationMemoryRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateAutomationMemoryRequest, a, b2);
  }
};
UpdateAutomationMemoryRequest.runtime = proto3;
UpdateAutomationMemoryRequest.typeName = "aiserver.v1.UpdateAutomationMemoryRequest";
UpdateAutomationMemoryRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "expected_version", kind: "scalar", T: 9, oneof: "expected" },
  { no: 5, name: "expect_missing", kind: "scalar", T: 8, oneof: "expected" }
]);
var UpdateAutomationMemoryResponse = class _UpdateAutomationMemoryResponse extends Message {
  constructor(data) {
    super();
    this.file = "";
    this.content = "";
    this.conflict = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateAutomationMemoryResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateAutomationMemoryResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateAutomationMemoryResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateAutomationMemoryResponse, a, b2);
  }
};
UpdateAutomationMemoryResponse.runtime = proto3;
UpdateAutomationMemoryResponse.typeName = "aiserver.v1.UpdateAutomationMemoryResponse";
UpdateAutomationMemoryResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "version", kind: "scalar", T: 9, opt: true },
  {
    no: 4,
    name: "conflict",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var DeleteAutomationMemoryRequest = class _DeleteAutomationMemoryRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    this.file = "";
    this.expected = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DeleteAutomationMemoryRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DeleteAutomationMemoryRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DeleteAutomationMemoryRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DeleteAutomationMemoryRequest, a, b2);
  }
};
DeleteAutomationMemoryRequest.runtime = proto3;
DeleteAutomationMemoryRequest.typeName = "aiserver.v1.DeleteAutomationMemoryRequest";
DeleteAutomationMemoryRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "file",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "expected_version", kind: "scalar", T: 9, oneof: "expected" },
  { no: 4, name: "expect_missing", kind: "scalar", T: 8, oneof: "expected" }
]);
var DeleteAutomationMemoryResponse = class _DeleteAutomationMemoryResponse extends Message {
  constructor(data) {
    super();
    this.file = "";
    this.conflict = false;
    this.content = "";
    this.files = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DeleteAutomationMemoryResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DeleteAutomationMemoryResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DeleteAutomationMemoryResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DeleteAutomationMemoryResponse, a, b2);
  }
};
DeleteAutomationMemoryResponse.runtime = proto3;
DeleteAutomationMemoryResponse.typeName = "aiserver.v1.DeleteAutomationMemoryResponse";
DeleteAutomationMemoryResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "file",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "conflict",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "content",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "version", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "files", kind: "scalar", T: 9, repeated: true }
]);
var AutomationRunFailureDetails = class _AutomationRunFailureDetails extends Message {
  constructor(data) {
    super();
    this.code = AutomationRunFailureCode.UNSPECIFIED;
    this.title = "";
    this.message = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationRunFailureDetails().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationRunFailureDetails().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationRunFailureDetails().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationRunFailureDetails, a, b2);
  }
};
AutomationRunFailureDetails.runtime = proto3;
AutomationRunFailureDetails.typeName = "aiserver.v1.AutomationRunFailureDetails";
AutomationRunFailureDetails.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "code", kind: "enum", T: proto3.getEnumType(AutomationRunFailureCode) },
  {
    no: 2,
    name: "title",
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
  { no: 4, name: "cta_label", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "cta_path", kind: "scalar", T: 9, opt: true }
]);
var AutomationRun = class _AutomationRun extends Message {
  constructor(data) {
    super();
    this.backgroundComposerId = "";
    this.namespacedWorkflowId = "";
    this.createdAt = protoInt64.zero;
    this.updatedAt = protoInt64.zero;
    this.uuid = "";
    this.automationId = "";
    this.status = AutomationRunStatus.UNSPECIFIED;
    this.errorMessage = "";
    this.canRetry = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationRun().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationRun().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationRun().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationRun, a, b2);
  }
};
AutomationRun.runtime = proto3;
AutomationRun.typeName = "aiserver.v1.AutomationRun";
AutomationRun.fields = proto3.util.newFieldList(() => [
  {
    no: 3,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "namespaced_workflow_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "workflow", kind: "message", T: Workflow },
  {
    no: 6,
    name: "created_at",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 7,
    name: "updated_at",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  { no: 8, name: "platform_actions", kind: "message", T: PlatformActionsPayload, opt: true },
  { no: 9, name: "trigger_metadata", kind: "message", T: TriggerMetadataPayload, opt: true },
  {
    no: 10,
    name: "uuid",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 11,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 12, name: "status", kind: "enum", T: proto3.getEnumType(AutomationRunStatus) },
  {
    no: 13,
    name: "error_message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 14, name: "failure_details", kind: "message", T: AutomationRunFailureDetails, opt: true },
  { no: 15, name: "completed_at", kind: "scalar", T: 3, opt: true },
  { no: 16, name: "filter_decision", kind: "enum", T: proto3.getEnumType(AutomationFilterDecision), opt: true },
  { no: 17, name: "filter_rationale", kind: "scalar", T: 9, opt: true },
  { no: 18, name: "filter_error_message", kind: "scalar", T: 9, opt: true },
  {
    no: 19,
    name: "can_retry",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 20, name: "retry_ineligible_reason", kind: "scalar", T: 9, opt: true },
  { no: 21, name: "retry_ineligible_reason_code", kind: "enum", T: proto3.getEnumType(AutomationRunRetryIneligibleReason), opt: true },
  { no: 22, name: "skip_reason", kind: "scalar", T: 9, opt: true }
]);
var AutomationRunLaunchStartingRef = class _AutomationRunLaunchStartingRef extends Message {
  constructor(data) {
    super();
    this.repoUrl = "";
    this.ref = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationRunLaunchStartingRef().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationRunLaunchStartingRef().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationRunLaunchStartingRef().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationRunLaunchStartingRef, a, b2);
  }
};
AutomationRunLaunchStartingRef.runtime = proto3;
AutomationRunLaunchStartingRef.typeName = "aiserver.v1.AutomationRunLaunchStartingRef";
AutomationRunLaunchStartingRef.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "repo_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "ref",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "base_ref", kind: "scalar", T: 9, opt: true }
]);
var AutomationRunLaunchContext = class _AutomationRunLaunchContext extends Message {
  constructor(data) {
    super();
    this.contextText = "";
    this.triggerContextJson = "";
    this.repoUrl = "";
    this.branch = "";
    this.baseBranch = "";
    this.startingRefs = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AutomationRunLaunchContext().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AutomationRunLaunchContext().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AutomationRunLaunchContext().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AutomationRunLaunchContext, a, b2);
  }
};
AutomationRunLaunchContext.runtime = proto3;
AutomationRunLaunchContext.typeName = "aiserver.v1.AutomationRunLaunchContext";
AutomationRunLaunchContext.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "context_text",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "trigger_context_json",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "repo_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "base_branch",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 6, name: "starting_refs", kind: "message", T: AutomationRunLaunchStartingRef, repeated: true }
]);
var GetRunSummaryRequest = class _GetRunSummaryRequest extends Message {
  constructor(data) {
    super();
    this.ownerOnly = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetRunSummaryRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetRunSummaryRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetRunSummaryRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetRunSummaryRequest, a, b2);
  }
};
GetRunSummaryRequest.runtime = proto3;
GetRunSummaryRequest.typeName = "aiserver.v1.GetRunSummaryRequest";
GetRunSummaryRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "automation_id", kind: "scalar", T: 9, opt: true },
  { no: 2, name: "team_id", kind: "scalar", T: 5, opt: true },
  {
    no: 3,
    name: "owner_only",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GetRunSummaryResponse = class _GetRunSummaryResponse extends Message {
  constructor(data) {
    super();
    this.windows = [];
    this.histogram = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetRunSummaryResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetRunSummaryResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetRunSummaryResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetRunSummaryResponse, a, b2);
  }
};
GetRunSummaryResponse.runtime = proto3;
GetRunSummaryResponse.typeName = "aiserver.v1.GetRunSummaryResponse";
GetRunSummaryResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "windows", kind: "message", T: RunSummaryWindow, repeated: true },
  { no: 2, name: "histogram", kind: "message", T: HistogramBucket, repeated: true }
]);
var RunSummaryWindow = class _RunSummaryWindow extends Message {
  constructor(data) {
    super();
    this.key = "";
    this.succeeded = 0;
    this.failed = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RunSummaryWindow().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RunSummaryWindow().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RunSummaryWindow().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RunSummaryWindow, a, b2);
  }
};
RunSummaryWindow.runtime = proto3;
RunSummaryWindow.typeName = "aiserver.v1.RunSummaryWindow";
RunSummaryWindow.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "succeeded",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 3,
    name: "failed",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var HistogramBucket = class _HistogramBucket extends Message {
  constructor(data) {
    super();
    this.startTime = protoInt64.zero;
    this.count = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _HistogramBucket().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _HistogramBucket().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _HistogramBucket().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_HistogramBucket, a, b2);
  }
};
HistogramBucket.runtime = proto3;
HistogramBucket.typeName = "aiserver.v1.HistogramBucket";
HistogramBucket.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "start_time",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 2,
    name: "count",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var GetSecuritybotResolutionStatsRequest = class _GetSecuritybotResolutionStatsRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSecuritybotResolutionStatsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSecuritybotResolutionStatsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSecuritybotResolutionStatsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSecuritybotResolutionStatsRequest, a, b2);
  }
};
GetSecuritybotResolutionStatsRequest.runtime = proto3;
GetSecuritybotResolutionStatsRequest.typeName = "aiserver.v1.GetSecuritybotResolutionStatsRequest";
GetSecuritybotResolutionStatsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "automation_id", kind: "scalar", T: 9, opt: true },
  { no: 2, name: "team_id", kind: "scalar", T: 5, opt: true }
]);
var GetSecuritybotResolutionStatsResponse = class _GetSecuritybotResolutionStatsResponse extends Message {
  constructor(data) {
    super();
    this.vulnerabilitiesCount = 0;
    this.fixedCount = 0;
    this.automationCount = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSecuritybotResolutionStatsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSecuritybotResolutionStatsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSecuritybotResolutionStatsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSecuritybotResolutionStatsResponse, a, b2);
  }
};
GetSecuritybotResolutionStatsResponse.runtime = proto3;
GetSecuritybotResolutionStatsResponse.typeName = "aiserver.v1.GetSecuritybotResolutionStatsResponse";
GetSecuritybotResolutionStatsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "vulnerabilities_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  {
    no: 2,
    name: "fixed_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  {
    no: 3,
    name: "automation_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  }
]);
var GetApprovalAgentAnalyticsRequest = class _GetApprovalAgentAnalyticsRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetApprovalAgentAnalyticsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetApprovalAgentAnalyticsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetApprovalAgentAnalyticsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetApprovalAgentAnalyticsRequest, a, b2);
  }
};
GetApprovalAgentAnalyticsRequest.runtime = proto3;
GetApprovalAgentAnalyticsRequest.typeName = "aiserver.v1.GetApprovalAgentAnalyticsRequest";
GetApprovalAgentAnalyticsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "automation_id", kind: "scalar", T: 9, opt: true },
  { no: 2, name: "team_id", kind: "scalar", T: 5, opt: true }
]);
var GetApprovalAgentAnalyticsResponse = class _GetApprovalAgentAnalyticsResponse extends Message {
  constructor(data) {
    super();
    this.approvedPrCount = 0;
    this.reviewedPrCount = 0;
    this.automationCount = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetApprovalAgentAnalyticsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetApprovalAgentAnalyticsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetApprovalAgentAnalyticsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetApprovalAgentAnalyticsResponse, a, b2);
  }
};
GetApprovalAgentAnalyticsResponse.runtime = proto3;
GetApprovalAgentAnalyticsResponse.typeName = "aiserver.v1.GetApprovalAgentAnalyticsResponse";
GetApprovalAgentAnalyticsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "approved_pr_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  {
    no: 2,
    name: "reviewed_pr_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  {
    no: 3,
    name: "automation_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  }
]);
var ManagedAutomationTeamSettings = class _ManagedAutomationTeamSettings extends Message {
  constructor(data) {
    super();
    this.teamId = 0;
    this.securityAgentDisabled = false;
    this.approvalAgentDisabled = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ManagedAutomationTeamSettings().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ManagedAutomationTeamSettings().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ManagedAutomationTeamSettings().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ManagedAutomationTeamSettings, a, b2);
  }
};
ManagedAutomationTeamSettings.runtime = proto3;
ManagedAutomationTeamSettings.typeName = "aiserver.v1.ManagedAutomationTeamSettings";
ManagedAutomationTeamSettings.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "security_agent_disabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "approval_agent_disabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GetManagedAutomationTeamSettingsRequest = class _GetManagedAutomationTeamSettingsRequest extends Message {
  constructor(data) {
    super();
    this.teamId = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetManagedAutomationTeamSettingsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetManagedAutomationTeamSettingsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetManagedAutomationTeamSettingsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetManagedAutomationTeamSettingsRequest, a, b2);
  }
};
GetManagedAutomationTeamSettingsRequest.runtime = proto3;
GetManagedAutomationTeamSettingsRequest.typeName = "aiserver.v1.GetManagedAutomationTeamSettingsRequest";
GetManagedAutomationTeamSettingsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var GetManagedAutomationTeamSettingsResponse = class _GetManagedAutomationTeamSettingsResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetManagedAutomationTeamSettingsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetManagedAutomationTeamSettingsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetManagedAutomationTeamSettingsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetManagedAutomationTeamSettingsResponse, a, b2);
  }
};
GetManagedAutomationTeamSettingsResponse.runtime = proto3;
GetManagedAutomationTeamSettingsResponse.typeName = "aiserver.v1.GetManagedAutomationTeamSettingsResponse";
GetManagedAutomationTeamSettingsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "settings", kind: "message", T: ManagedAutomationTeamSettings }
]);
var UpdateManagedAutomationTeamSettingsRequest = class _UpdateManagedAutomationTeamSettingsRequest extends Message {
  constructor(data) {
    super();
    this.teamId = 0;
    this.securityAgentDisabled = false;
    this.approvalAgentDisabled = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateManagedAutomationTeamSettingsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateManagedAutomationTeamSettingsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateManagedAutomationTeamSettingsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateManagedAutomationTeamSettingsRequest, a, b2);
  }
};
UpdateManagedAutomationTeamSettingsRequest.runtime = proto3;
UpdateManagedAutomationTeamSettingsRequest.typeName = "aiserver.v1.UpdateManagedAutomationTeamSettingsRequest";
UpdateManagedAutomationTeamSettingsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "security_agent_disabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 3,
    name: "approval_agent_disabled",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 4, name: "security_agent_disabled_patch", kind: "scalar", T: 8, opt: true },
  { no: 5, name: "approval_agent_disabled_patch", kind: "scalar", T: 8, opt: true }
]);
var UpdateManagedAutomationTeamSettingsResponse = class _UpdateManagedAutomationTeamSettingsResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _UpdateManagedAutomationTeamSettingsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _UpdateManagedAutomationTeamSettingsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _UpdateManagedAutomationTeamSettingsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_UpdateManagedAutomationTeamSettingsResponse, a, b2);
  }
};
UpdateManagedAutomationTeamSettingsResponse.runtime = proto3;
UpdateManagedAutomationTeamSettingsResponse.typeName = "aiserver.v1.UpdateManagedAutomationTeamSettingsResponse";
UpdateManagedAutomationTeamSettingsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "settings", kind: "message", T: ManagedAutomationTeamSettings }
]);
var CancelAutomationRunRequest = class _CancelAutomationRunRequest extends Message {
  constructor(data) {
    super();
    this.backgroundComposerId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CancelAutomationRunRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CancelAutomationRunRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CancelAutomationRunRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CancelAutomationRunRequest, a, b2);
  }
};
CancelAutomationRunRequest.runtime = proto3;
CancelAutomationRunRequest.typeName = "aiserver.v1.CancelAutomationRunRequest";
CancelAutomationRunRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var CancelAutomationRunResponse = class _CancelAutomationRunResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    this.message = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CancelAutomationRunResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CancelAutomationRunResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CancelAutomationRunResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CancelAutomationRunResponse, a, b2);
  }
};
CancelAutomationRunResponse.runtime = proto3;
CancelAutomationRunResponse.typeName = "aiserver.v1.CancelAutomationRunResponse";
CancelAutomationRunResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var CancelAllAutomationRunsRequest = class _CancelAllAutomationRunsRequest extends Message {
  constructor(data) {
    super();
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CancelAllAutomationRunsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CancelAllAutomationRunsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CancelAllAutomationRunsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CancelAllAutomationRunsRequest, a, b2);
  }
};
CancelAllAutomationRunsRequest.runtime = proto3;
CancelAllAutomationRunsRequest.typeName = "aiserver.v1.CancelAllAutomationRunsRequest";
CancelAllAutomationRunsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var CancelAllAutomationRunsResponse = class _CancelAllAutomationRunsResponse extends Message {
  constructor(data) {
    super();
    this.cancelledCount = 0;
    this.message = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CancelAllAutomationRunsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CancelAllAutomationRunsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CancelAllAutomationRunsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CancelAllAutomationRunsResponse, a, b2);
  }
};
CancelAllAutomationRunsResponse.runtime = proto3;
CancelAllAutomationRunsResponse.typeName = "aiserver.v1.CancelAllAutomationRunsResponse";
CancelAllAutomationRunsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "cancelled_count",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "message",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var RetryAutomationRunRequest = class _RetryAutomationRunRequest extends Message {
  constructor(data) {
    super();
    this.runUuid = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RetryAutomationRunRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RetryAutomationRunRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RetryAutomationRunRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RetryAutomationRunRequest, a, b2);
  }
};
RetryAutomationRunRequest.runtime = proto3;
RetryAutomationRunRequest.typeName = "aiserver.v1.RetryAutomationRunRequest";
RetryAutomationRunRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "run_uuid",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var RetryAutomationRunResponse = class _RetryAutomationRunResponse extends Message {
  constructor(data) {
    super();
    this.backgroundComposerId = "";
    this.runUuid = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RetryAutomationRunResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RetryAutomationRunResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RetryAutomationRunResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RetryAutomationRunResponse, a, b2);
  }
};
RetryAutomationRunResponse.runtime = proto3;
RetryAutomationRunResponse.typeName = "aiserver.v1.RetryAutomationRunResponse";
RetryAutomationRunResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "background_composer_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "run_uuid",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var WorkflowTemplate = class _WorkflowTemplate extends Message {
  constructor(data) {
    super();
    this.id = "";
    this.name = "";
    this.description = "";
    this.category = "";
    this.icon = "";
    this.mcpHints = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _WorkflowTemplate().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _WorkflowTemplate().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _WorkflowTemplate().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_WorkflowTemplate, a, b2);
  }
};
WorkflowTemplate.runtime = proto3;
WorkflowTemplate.typeName = "aiserver.v1.WorkflowTemplate";
WorkflowTemplate.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "id",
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
    name: "description",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "category",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "workflow", kind: "message", T: Workflow },
  { no: 6, name: "input_schema", kind: "message", T: InputSchema },
  {
    no: 7,
    name: "icon",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 8, name: "featured_index", kind: "scalar", T: 5, opt: true },
  { no: 9, name: "mcp_hints", kind: "message", T: McpTemplateHint, repeated: true }
]);
var McpTemplateHint = class _McpTemplateHint extends Message {
  constructor(data) {
    super();
    this.name = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _McpTemplateHint().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _McpTemplateHint().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _McpTemplateHint().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_McpTemplateHint, a, b2);
  }
};
McpTemplateHint.runtime = proto3;
McpTemplateHint.typeName = "aiserver.v1.McpTemplateHint";
McpTemplateHint.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "url", kind: "scalar", T: 9, opt: true }
]);
var InputSchema = class _InputSchema extends Message {
  constructor(data) {
    super();
    this.fields = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _InputSchema().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _InputSchema().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _InputSchema().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_InputSchema, a, b2);
  }
};
InputSchema.runtime = proto3;
InputSchema.typeName = "aiserver.v1.InputSchema";
InputSchema.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "fields", kind: "message", T: InputField, repeated: true }
]);
var InputField = class _InputField extends Message {
  constructor(data) {
    super();
    this.key = "";
    this.displayName = "";
    this.description = "";
    this.type = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _InputField().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _InputField().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _InputField().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_InputField, a, b2);
  }
};
InputField.runtime = proto3;
InputField.typeName = "aiserver.v1.InputField";
InputField.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "display_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "description",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "string_value", kind: "scalar", T: 9, oneof: "type" },
  { no: 5, name: "string_list_value", kind: "message", T: StringList, oneof: "type" },
  { no: 6, name: "bool_value", kind: "scalar", T: 8, oneof: "type" }
]);
var StringList = class _StringList extends Message {
  constructor(data) {
    super();
    this.values = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _StringList().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _StringList().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _StringList().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_StringList, a, b2);
  }
};
StringList.runtime = proto3;
StringList.typeName = "aiserver.v1.StringList";
StringList.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "values", kind: "scalar", T: 9, repeated: true }
]);
var InputValues = class _InputValues extends Message {
  constructor(data) {
    super();
    this.values = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _InputValues().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _InputValues().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _InputValues().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_InputValues, a, b2);
  }
};
InputValues.runtime = proto3;
InputValues.typeName = "aiserver.v1.InputValues";
InputValues.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "values", kind: "message", T: InputValue, repeated: true }
]);
var InputValue = class _InputValue extends Message {
  constructor(data) {
    super();
    this.key = "";
    this.value = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _InputValue().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _InputValue().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _InputValue().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_InputValue, a, b2);
  }
};
InputValue.runtime = proto3;
InputValue.typeName = "aiserver.v1.InputValue";
InputValue.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "string_value", kind: "scalar", T: 9, oneof: "value" },
  { no: 3, name: "string_list_value", kind: "message", T: StringList, oneof: "value" },
  { no: 4, name: "bool_value", kind: "scalar", T: 8, oneof: "value" }
]);
var ListWorkflowTemplatesRequest = class _ListWorkflowTemplatesRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListWorkflowTemplatesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListWorkflowTemplatesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListWorkflowTemplatesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListWorkflowTemplatesRequest, a, b2);
  }
};
ListWorkflowTemplatesRequest.runtime = proto3;
ListWorkflowTemplatesRequest.typeName = "aiserver.v1.ListWorkflowTemplatesRequest";
ListWorkflowTemplatesRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "category", kind: "scalar", T: 9, opt: true }
]);
var ListWorkflowTemplatesResponse = class _ListWorkflowTemplatesResponse extends Message {
  constructor(data) {
    super();
    this.templates = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListWorkflowTemplatesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListWorkflowTemplatesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListWorkflowTemplatesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListWorkflowTemplatesResponse, a, b2);
  }
};
ListWorkflowTemplatesResponse.runtime = proto3;
ListWorkflowTemplatesResponse.typeName = "aiserver.v1.ListWorkflowTemplatesResponse";
ListWorkflowTemplatesResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "templates", kind: "message", T: WorkflowTemplate, repeated: true }
]);
var GetWorkflowTemplateRequest = class _GetWorkflowTemplateRequest extends Message {
  constructor(data) {
    super();
    this.templateId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetWorkflowTemplateRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetWorkflowTemplateRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetWorkflowTemplateRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetWorkflowTemplateRequest, a, b2);
  }
};
GetWorkflowTemplateRequest.runtime = proto3;
GetWorkflowTemplateRequest.typeName = "aiserver.v1.GetWorkflowTemplateRequest";
GetWorkflowTemplateRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "template_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GetWorkflowTemplateResponse = class _GetWorkflowTemplateResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetWorkflowTemplateResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetWorkflowTemplateResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetWorkflowTemplateResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetWorkflowTemplateResponse, a, b2);
  }
};
GetWorkflowTemplateResponse.runtime = proto3;
GetWorkflowTemplateResponse.typeName = "aiserver.v1.GetWorkflowTemplateResponse";
GetWorkflowTemplateResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "template", kind: "message", T: WorkflowTemplate }
]);
var CreateWorkflowFromTemplateRequest = class _CreateWorkflowFromTemplateRequest extends Message {
  constructor(data) {
    super();
    this.templateId = "";
    this.name = "";
    this.creationSource = AutomationCreationSource.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CreateWorkflowFromTemplateRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CreateWorkflowFromTemplateRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CreateWorkflowFromTemplateRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CreateWorkflowFromTemplateRequest, a, b2);
  }
};
CreateWorkflowFromTemplateRequest.runtime = proto3;
CreateWorkflowFromTemplateRequest.typeName = "aiserver.v1.CreateWorkflowFromTemplateRequest";
CreateWorkflowFromTemplateRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "template_id",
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
  { no: 3, name: "input_values", kind: "message", T: InputValues },
  { no: 4, name: "description", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "creation_source", kind: "enum", T: proto3.getEnumType(AutomationCreationSource) }
]);
var CreateWorkflowFromTemplateResponse = class _CreateWorkflowFromTemplateResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CreateWorkflowFromTemplateResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CreateWorkflowFromTemplateResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CreateWorkflowFromTemplateResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CreateWorkflowFromTemplateResponse, a, b2);
  }
};
CreateWorkflowFromTemplateResponse.runtime = proto3;
CreateWorkflowFromTemplateResponse.typeName = "aiserver.v1.CreateWorkflowFromTemplateResponse";
CreateWorkflowFromTemplateResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "workflow", kind: "message", T: Automation }
]);
var ValidateAutomationToolsRequest = class _ValidateAutomationToolsRequest extends Message {
  constructor(data) {
    super();
    this.prompt = "";
    this.triggerTypes = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ValidateAutomationToolsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ValidateAutomationToolsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ValidateAutomationToolsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ValidateAutomationToolsRequest, a, b2);
  }
};
ValidateAutomationToolsRequest.runtime = proto3;
ValidateAutomationToolsRequest.typeName = "aiserver.v1.ValidateAutomationToolsRequest";
ValidateAutomationToolsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "prompt",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 2, name: "trigger_types", kind: "scalar", T: 9, repeated: true }
]);
var ValidateAutomationToolsResponse = class _ValidateAutomationToolsResponse extends Message {
  constructor(data) {
    super();
    this.suggestions = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ValidateAutomationToolsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ValidateAutomationToolsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ValidateAutomationToolsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ValidateAutomationToolsResponse, a, b2);
  }
};
ValidateAutomationToolsResponse.runtime = proto3;
ValidateAutomationToolsResponse.typeName = "aiserver.v1.ValidateAutomationToolsResponse";
ValidateAutomationToolsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "suggestions", kind: "message", T: ToolSuggestion, repeated: true }
]);
var ToolSuggestion = class _ToolSuggestion extends Message {
  constructor(data) {
    super();
    this.slug = "";
    this.label = "";
    this.evidence = [];
    this.configNote = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ToolSuggestion().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ToolSuggestion().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ToolSuggestion().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ToolSuggestion, a, b2);
  }
};
ToolSuggestion.runtime = proto3;
ToolSuggestion.typeName = "aiserver.v1.ToolSuggestion";
ToolSuggestion.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "slug",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "label",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "evidence", kind: "scalar", T: 9, repeated: true },
  {
    no: 4,
    name: "config_note",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var BuilderCompletionMessage = class _BuilderCompletionMessage extends Message {
  constructor(data) {
    super();
    this.role = "";
    this.content = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BuilderCompletionMessage().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BuilderCompletionMessage().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BuilderCompletionMessage().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BuilderCompletionMessage, a, b2);
  }
};
BuilderCompletionMessage.runtime = proto3;
BuilderCompletionMessage.typeName = "aiserver.v1.BuilderCompletionMessage";
BuilderCompletionMessage.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "role",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "content",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var BuilderCompletionContext = class _BuilderCompletionContext extends Message {
  constructor(data) {
    super();
    this.stage = "";
    this.currentConfigJson = "";
    this.githubConnected = false;
    this.slackConnected = false;
    this.linearConnected = false;
    this.pagerdutyConnected = false;
    this.microsoftTeamsConnected = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BuilderCompletionContext().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BuilderCompletionContext().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BuilderCompletionContext().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BuilderCompletionContext, a, b2);
  }
};
BuilderCompletionContext.runtime = proto3;
BuilderCompletionContext.typeName = "aiserver.v1.BuilderCompletionContext";
BuilderCompletionContext.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "stage",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "current_config_json",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "github_connected",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "slack_connected",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 5,
    name: "linear_connected",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 6,
    name: "pagerduty_connected",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 7,
    name: "microsoft_teams_connected",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var BuilderCompletionRequest = class _BuilderCompletionRequest extends Message {
  constructor(data) {
    super();
    this.messages = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BuilderCompletionRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BuilderCompletionRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BuilderCompletionRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BuilderCompletionRequest, a, b2);
  }
};
BuilderCompletionRequest.runtime = proto3;
BuilderCompletionRequest.typeName = "aiserver.v1.BuilderCompletionRequest";
BuilderCompletionRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "messages", kind: "message", T: BuilderCompletionMessage, repeated: true },
  { no: 2, name: "context", kind: "message", T: BuilderCompletionContext }
]);
var BuilderCompletionResponse = class _BuilderCompletionResponse extends Message {
  constructor(data) {
    super();
    this.content = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _BuilderCompletionResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _BuilderCompletionResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _BuilderCompletionResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_BuilderCompletionResponse, a, b2);
  }
};
BuilderCompletionResponse.runtime = proto3;
BuilderCompletionResponse.typeName = "aiserver.v1.BuilderCompletionResponse";
BuilderCompletionResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "content",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var DisableAutomationForTeamShutdownRequest = class _DisableAutomationForTeamShutdownRequest extends Message {
  constructor(data) {
    super();
    this.teamId = 0;
    this.automationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DisableAutomationForTeamShutdownRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DisableAutomationForTeamShutdownRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DisableAutomationForTeamShutdownRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DisableAutomationForTeamShutdownRequest, a, b2);
  }
};
DisableAutomationForTeamShutdownRequest.runtime = proto3;
DisableAutomationForTeamShutdownRequest.typeName = "aiserver.v1.DisableAutomationForTeamShutdownRequest";
DisableAutomationForTeamShutdownRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "automation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var DisableAutomationForTeamShutdownResponse = class _DisableAutomationForTeamShutdownResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DisableAutomationForTeamShutdownResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DisableAutomationForTeamShutdownResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DisableAutomationForTeamShutdownResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DisableAutomationForTeamShutdownResponse, a, b2);
  }
};
DisableAutomationForTeamShutdownResponse.runtime = proto3;
DisableAutomationForTeamShutdownResponse.typeName = "aiserver.v1.DisableAutomationForTeamShutdownResponse";
DisableAutomationForTeamShutdownResponse.fields = proto3.util.newFieldList(() => []);
var GetSentryAuthUrlRequest = class _GetSentryAuthUrlRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSentryAuthUrlRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSentryAuthUrlRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSentryAuthUrlRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSentryAuthUrlRequest, a, b2);
  }
};
GetSentryAuthUrlRequest.runtime = proto3;
GetSentryAuthUrlRequest.typeName = "aiserver.v1.GetSentryAuthUrlRequest";
GetSentryAuthUrlRequest.fields = proto3.util.newFieldList(() => []);
var GetSentryAuthUrlResponse = class _GetSentryAuthUrlResponse extends Message {
  constructor(data) {
    super();
    this.installUrl = "";
    this.csrfToken = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSentryAuthUrlResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSentryAuthUrlResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSentryAuthUrlResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSentryAuthUrlResponse, a, b2);
  }
};
GetSentryAuthUrlResponse.runtime = proto3;
GetSentryAuthUrlResponse.typeName = "aiserver.v1.GetSentryAuthUrlResponse";
GetSentryAuthUrlResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "install_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "csrf_token",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var ConnectSentryCallbackRequest = class _ConnectSentryCallbackRequest extends Message {
  constructor(data) {
    super();
    this.code = "";
    this.installationId = "";
    this.state = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ConnectSentryCallbackRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ConnectSentryCallbackRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ConnectSentryCallbackRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ConnectSentryCallbackRequest, a, b2);
  }
};
ConnectSentryCallbackRequest.runtime = proto3;
ConnectSentryCallbackRequest.typeName = "aiserver.v1.ConnectSentryCallbackRequest";
ConnectSentryCallbackRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "code",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "installation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "state",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "organization_slug", kind: "scalar", T: 9, opt: true }
]);
var ConnectSentryCallbackResponse = class _ConnectSentryCallbackResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ConnectSentryCallbackResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ConnectSentryCallbackResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ConnectSentryCallbackResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ConnectSentryCallbackResponse, a, b2);
  }
};
ConnectSentryCallbackResponse.runtime = proto3;
ConnectSentryCallbackResponse.typeName = "aiserver.v1.ConnectSentryCallbackResponse";
ConnectSentryCallbackResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var GetSentryStatusRequest = class _GetSentryStatusRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSentryStatusRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSentryStatusRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSentryStatusRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSentryStatusRequest, a, b2);
  }
};
GetSentryStatusRequest.runtime = proto3;
GetSentryStatusRequest.typeName = "aiserver.v1.GetSentryStatusRequest";
GetSentryStatusRequest.fields = proto3.util.newFieldList(() => []);
var GetSentryStatusResponse = class _GetSentryStatusResponse extends Message {
  constructor(data) {
    super();
    this.isConnected = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSentryStatusResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSentryStatusResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSentryStatusResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSentryStatusResponse, a, b2);
  }
};
GetSentryStatusResponse.runtime = proto3;
GetSentryStatusResponse.typeName = "aiserver.v1.GetSentryStatusResponse";
GetSentryStatusResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "is_connected",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "organization_slug", kind: "scalar", T: 9, opt: true }
]);
var GetSentryProjectsRequest = class _GetSentryProjectsRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSentryProjectsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSentryProjectsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSentryProjectsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSentryProjectsRequest, a, b2);
  }
};
GetSentryProjectsRequest.runtime = proto3;
GetSentryProjectsRequest.typeName = "aiserver.v1.GetSentryProjectsRequest";
GetSentryProjectsRequest.fields = proto3.util.newFieldList(() => []);
var SentryProject = class _SentryProject extends Message {
  constructor(data) {
    super();
    this.id = "";
    this.slug = "";
    this.name = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SentryProject().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SentryProject().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SentryProject().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SentryProject, a, b2);
  }
};
SentryProject.runtime = proto3;
SentryProject.typeName = "aiserver.v1.SentryProject";
SentryProject.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "slug",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GetSentryProjectsResponse = class _GetSentryProjectsResponse extends Message {
  constructor(data) {
    super();
    this.projects = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSentryProjectsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSentryProjectsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSentryProjectsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSentryProjectsResponse, a, b2);
  }
};
GetSentryProjectsResponse.runtime = proto3;
GetSentryProjectsResponse.typeName = "aiserver.v1.GetSentryProjectsResponse";
GetSentryProjectsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "projects", kind: "message", T: SentryProject, repeated: true },
  { no: 2, name: "organization_slug", kind: "scalar", T: 9, opt: true }
]);
var DisconnectSentryRequest = class _DisconnectSentryRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DisconnectSentryRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DisconnectSentryRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DisconnectSentryRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DisconnectSentryRequest, a, b2);
  }
};
DisconnectSentryRequest.runtime = proto3;
DisconnectSentryRequest.typeName = "aiserver.v1.DisconnectSentryRequest";
DisconnectSentryRequest.fields = proto3.util.newFieldList(() => []);
var DisconnectSentryResponse = class _DisconnectSentryResponse extends Message {
  constructor(data) {
    super();
    this.success = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DisconnectSentryResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DisconnectSentryResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DisconnectSentryResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DisconnectSentryResponse, a, b2);
  }
};
DisconnectSentryResponse.runtime = proto3;
DisconnectSentryResponse.typeName = "aiserver.v1.DisconnectSentryResponse";
DisconnectSentryResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "success",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);

