// ../packages/agent-exec/dist/shell-hook-approval.js
function setShellHookApprovalRequirement(args, requirement) {
  if (requirement === void 0) {
    args.hookApprovalRequirement = void 0;
    return;
  }
  args.hookApprovalRequirement = new ShellHookApprovalRequirement(requirement);
}
function createForcePromptHookApprovalRequirement(reason) {
  return new ShellHookApprovalRequirement({
    kind: ShellHookApprovalRequirement_Kind.FORCE_PROMPT,
    reason
  });
}
var init_shell_hook_approval = __esm({
  "../packages/agent-exec/dist/shell-hook-approval.js"() {
    "use strict";
    init_shell_exec_pb();
  }
});

