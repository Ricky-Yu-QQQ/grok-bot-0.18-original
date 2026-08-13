// ../packages/hooks/dist/claude-code-types.js
var CLAUDE_EVENT_TO_CURSOR_STEP, CURSOR_STEP_TO_CLAUDE_EVENT;
var init_claude_code_types = __esm({
  "../packages/hooks/dist/claude-code-types.js"() {
    "use strict";
    init_hook_step();
    CLAUDE_EVENT_TO_CURSOR_STEP = {
      PreToolUse: HookStep.preToolUse,
      PermissionRequest: null,
      PostToolUse: HookStep.postToolUse,
      UserPromptSubmit: HookStep.beforeSubmitPrompt,
      Stop: HookStep.stop,
      SubagentStop: HookStep.subagentStop,
      SessionStart: HookStep.sessionStart,
      SessionEnd: HookStep.sessionEnd,
      PreCompact: HookStep.preCompact,
      Notification: null
    };
    CURSOR_STEP_TO_CLAUDE_EVENT = Object.fromEntries(Object.entries(CLAUDE_EVENT_TO_CURSOR_STEP).filter((entry) => entry[1] !== null).map(([event, step]) => [step, event]));
  }
});

