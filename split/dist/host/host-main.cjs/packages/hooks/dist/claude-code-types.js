// ../packages/hooks/dist/claude-code-types.js
var CLAUDE_EVENT_TO_CURSOR_STEP, CURSOR_STEP_TO_CLAUDE_EVENT, CLAUDE_TOOL_TO_CURSOR_TOOL, UNSUPPORTED_CLAUDE_TOOLS, UNSUPPORTED_CLAUDE_EVENTS;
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
    CLAUDE_TOOL_TO_CURSOR_TOOL = {
      Bash: "Shell",
      Read: "Read",
      Write: "Write",
      Edit: "Write",
      // Edit maps to Write
      Glob: null,
      // Not exposed in CLI
      Grep: "Grep",
      WebFetch: "WebFetch",
      WebSearch: "WebSearch",
      Task: "Task"
      // preToolUse/postToolUse supported
    };
    UNSUPPORTED_CLAUDE_TOOLS = ["Glob"];
    UNSUPPORTED_CLAUDE_EVENTS = [
      "Notification",
      "PermissionRequest"
    ];
  }
});

