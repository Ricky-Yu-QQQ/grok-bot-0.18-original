// ../packages/hooks/dist/types.js
var HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT, HookResponseValidatorMap, PERMISSION_HOOK_STEPS, WORKSPACE_LIFECYCLE_STEPS;
var init_types4 = __esm({
  "../packages/hooks/dist/types.js"() {
    "use strict";
    init_hook_step();
    init_normalize2();
    init_afterAgentResponseResponse();
    init_afterAgentThoughtResponse();
    init_afterEditFileResponse();
    init_afterMCPExecutionResponse();
    init_afterShellExecutionResponse();
    init_afterTabFileEditResponse();
    init_beforeCommandExecutionHookResponse();
    init_beforePromptSubmitResponse();
    init_beforeReadFileResponse();
    init_beforeTabFileReadResponse();
    init_postToolUseFailureResponse();
    init_postToolUseResponse();
    init_preCompactResponse();
    init_preToolUseResponse();
    init_sessionEndResponse();
    init_sessionStartResponse();
    init_stopResponse();
    init_subagentStartResponse();
    init_subagentStopResponse();
    init_workspaceOpenResponse();
    init_hook_step();
    HOOK_STEPS_SUPPORTING_ADDITIONAL_CONTEXT = /* @__PURE__ */ new Set([
      HookStep.sessionStart,
      HookStep.beforeSubmitPrompt,
      HookStep.preToolUse,
      HookStep.postToolUse,
      HookStep.postToolUseFailure
    ]);
    HookResponseValidatorMap = {
      [HookStep.beforeShellExecution]: validateBeforeCommandExecutionHookResponse,
      [HookStep.beforeMCPExecution]: validateBeforeCommandExecutionHookResponse,
      [HookStep.afterShellExecution]: validateAfterShellExecutionResponse,
      [HookStep.afterMCPExecution]: validateAfterMCPExecutionResponse,
      [HookStep.beforeReadFile]: validateBeforeReadFileResponse,
      [HookStep.afterFileEdit]: validateAfterEditFileResponse,
      [HookStep.beforeTabFileRead]: validateBeforeTabFileReadResponse,
      [HookStep.afterTabFileEdit]: validateAfterTabFileEditResponse,
      [HookStep.beforeSubmitPrompt]: validateBeforePromptSubmitResponse,
      [HookStep.stop]: validateStopResponse,
      [HookStep.afterAgentResponse]: validateAfterAgentResponseResponse,
      [HookStep.afterAgentThought]: validateAfterAgentThoughtResponse,
      [HookStep.sessionStart]: validateSessionStartResponse,
      [HookStep.sessionEnd]: validateSessionEndResponse,
      [HookStep.preCompact]: validatePreCompactResponse,
      [HookStep.subagentStart]: validateSubagentStartResponse,
      [HookStep.subagentStop]: validateSubagentStopResponse,
      [HookStep.preToolUse]: validatePreToolUseResponse,
      [HookStep.postToolUse]: validatePostToolUseResponse,
      [HookStep.postToolUseFailure]: validatePostToolUseFailureResponse,
      [HookStep.workspaceOpen]: validateWorkspaceOpenResponse
    };
    PERMISSION_HOOK_STEPS = [
      HookStep.beforeShellExecution,
      HookStep.beforeMCPExecution,
      HookStep.beforeReadFile,
      HookStep.beforeTabFileRead,
      HookStep.subagentStart,
      HookStep.preToolUse
    ];
    WORKSPACE_LIFECYCLE_STEPS = [
      HookStep.workspaceOpen
    ];
  }
});

