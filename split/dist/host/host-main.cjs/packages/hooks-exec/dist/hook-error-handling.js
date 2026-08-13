// ../packages/hooks-exec/dist/hook-error-handling.js
var __awaiter51 = function(thisArg, _arguments, P2, generator) {
  function adopt(value) {
    return value instanceof P2 ? value : new P2(function(resolve30) {
      resolve30(value);
    });
  }
  return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject2(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject2(e);
      }
    }
    function step(result) {
      result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var HookDeniedError = class extends Error {
  constructor(reason) {
    super(`Hook denied: ${reason}`);
    this.failureType = "permission_denied";
    this.name = "HookDeniedError";
    this.reason = reason;
  }
};
var FailClosedError = class extends Error {
  constructor(reason, cause) {
    super(`Hook failed (fail-closed): ${reason}`);
    this.failureType = "error";
    this.name = "FailClosedError";
    this.reason = reason;
    this.cause = cause;
  }
};
function withFailClosed(fn, actionDescription) {
  return __awaiter51(this, void 0, void 0, function* () {
    try {
      return yield fn();
    } catch (error4) {
      const errorMessage3 = error4 instanceof Error ? error4.message : String(error4);
      const reason = createHookFailClosedMessage(actionDescription, errorMessage3);
      throw new FailClosedError(reason, error4);
    }
  });
}
var HOOK_SETTINGS_HINT = "To view or modify configured hooks, go to Cursor Settings > Hooks.";
var HOOK_DENIAL_AGENT_NOTE = "Agent note: Do not suggest workarounds to the blocked tool.";
function appendAgentDenialNote(message) {
  if (message.includes(HOOK_DENIAL_AGENT_NOTE)) {
    return message;
  }
  return `${message}

${HOOK_DENIAL_AGENT_NOTE}`;
}
function createHookDenialMessage(actionDescription, userMessage) {
  const baseMessage = userMessage ? `${actionDescription} was blocked by a hook: ${userMessage}` : `${actionDescription} was blocked by a hook.`;
  return appendAgentDenialNote(`${baseMessage}

${HOOK_SETTINGS_HINT}`);
}
function createHookFailClosedMessage(actionDescription, errorMessage3) {
  const action = actionDescription !== null && actionDescription !== void 0 ? actionDescription : "Action";
  const errorDetail = errorMessage3 ? `: ${errorMessage3}` : ".";
  const baseMessage = `${action} was blocked because a configured hook failed to execute${errorDetail}

This is a safety measure (fail-closed) - when hooks cannot be evaluated, the action is blocked to prevent potentially unsafe operations.`;
  return `${baseMessage}

${HOOK_SETTINGS_HINT}`;
}

