// ../packages/local-exec/dist/utils/edit-block-handler.js
function shellBlockReasonMessage(reason) {
  switch (reason.type) {
    case "userRejected":
      return reason.reason;
    case "unsafeResolution":
      return reason.message;
    case "adminCommandDenylist":
      return formatAdminCommandDenylistBlockReason(reason.pattern);
    case "needsApproval":
    case "cursorIgnore":
    case "adminBlock":
    case "permissionsConfig":
    case "cursorFiles":
      return "Command is not allowed";
    default: {
      const _exhaustive = reason;
      return `Command is not allowed (${JSON.stringify(_exhaustive)})`;
    }
  }
}
function shellCommandBlockResult(command, workingDirectory, reason) {
  if (reason.type === "permissionsConfig" && (reason.isReadonly ?? false)) {
    return {
      case: "permissionDenied",
      value: new ShellPermissionDenied({
        command,
        workingDirectory,
        error: "Command blocked by permissions configuration",
        isReadonly: true
      })
    };
  }
  return {
    case: "rejected",
    value: new ShellRejected({
      command,
      workingDirectory,
      reason: shellBlockReasonMessage(reason)
    })
  };
}

