// ../packages/agent-exec/dist/subagent.js
function extractAgentIdFromError(error4) {
  if (error4 instanceof SubagentHostError && error4.agentId) {
    return error4.agentId;
  }
  if (!error4 || typeof error4 !== "object") {
    return void 0;
  }
  const record3 = error4;
  if (typeof record3.agentId === "string") {
    return record3.agentId;
  }
  return void 0;
}
function getInFlightKey(args) {
  var _a21, _b2;
  if (!args.toolCallId || !args.parentConversationId) {
    return void 0;
  }
  return [
    args.parentConversationId,
    args.toolCallId,
    (_a21 = args.resumeAgentId) !== null && _a21 !== void 0 ? _a21 : "",
    (_b2 = args.forkAgentId) !== null && _b2 !== void 0 ? _b2 : ""
  ].join("\0");
}
function createSubagentExecutor(adapter) {
  const inFlightByToolCall = /* @__PURE__ */ new Map();
  const completedByToolCall = /* @__PURE__ */ new Map();
  function runExecute(ctx, args, options2) {
    return __awaiter25(this, void 0, void 0, function* () {
      var _a21, _b2, _c2, _d;
      let agentId;
      try {
        agentId = yield adapter.createOrResumeSession(ctx, args);
        const outcome = yield adapter.runSession(ctx, agentId, args, {
          execId: options2 === null || options2 === void 0 ? void 0 : options2.execId
        });
        if (outcome.status === "error") {
          return new SubagentResult({
            result: {
              case: "error",
              value: new SubagentError({
                agentId,
                error: outcome.error
              })
            }
          });
        }
        if (outcome.status === "aborted") {
          return new SubagentResult({
            result: {
              case: "error",
              value: new SubagentError({
                agentId,
                error: (_a21 = outcome.error) !== null && _a21 !== void 0 ? _a21 : "Subagent was aborted by the user"
              })
            }
          });
        }
        if (outcome.status === "background") {
          return new SubagentResult({
            result: {
              case: "success",
              value: new SubagentSuccess({
                agentId,
                finalMessage: outcome.finalMessage,
                toolCallCount: (_b2 = outcome.toolCallCount) !== null && _b2 !== void 0 ? _b2 : 0,
                backgroundReason: outcome.backgroundReason,
                transcriptPath: outcome.transcriptPath
              })
            }
          });
        }
        return new SubagentResult({
          result: {
            case: "success",
            value: new SubagentSuccess({
              agentId,
              finalMessage: outcome.finalMessage,
              toolCallCount: (_c2 = outcome.toolCallCount) !== null && _c2 !== void 0 ? _c2 : 0
            })
          }
        });
      } catch (error4) {
        if (agentId && adapter.releaseSession) {
          adapter.releaseSession(agentId);
        }
        const errorMessage3 = error4 instanceof Error ? error4.message : String(error4);
        const errorAgentId = (_d = agentId !== null && agentId !== void 0 ? agentId : extractAgentIdFromError(error4)) !== null && _d !== void 0 ? _d : args.resumeAgentId;
        return new SubagentResult({
          result: {
            case: "error",
            value: new SubagentError(Object.assign(Object.assign({}, errorAgentId ? { agentId: errorAgentId } : {}), { error: errorMessage3 }))
          }
        });
      }
    });
  }
  return {
    execute(ctx, args, options2) {
      const key = getInFlightKey(args);
      if (key === void 0) {
        return runExecute(ctx, args, options2);
      }
      const completed = completedByToolCall.get(key);
      if (completed !== void 0) {
        return Promise.resolve(completed);
      }
      const existing = inFlightByToolCall.get(key);
      if (existing !== void 0) {
        return existing;
      }
      const promise2 = runExecute(ctx, args, options2).then((result) => {
        if (result.result.case === "success") {
          completedByToolCall.set(key, result);
          if (completedByToolCall.size > MAX_COMPLETED_TOOL_CALL_RESULTS) {
            completedByToolCall.delete(completedByToolCall.keys().next().value);
          }
        }
        return result;
      }).finally(() => {
        inFlightByToolCall.delete(key);
      });
      inFlightByToolCall.set(key, promise2);
      return promise2;
    }
  };
}
var __awaiter25, RUNNING_SUBAGENT_FOLLOWUP_ERROR, RUNNING_SUBAGENT_INTERRUPT_RETRY_HINT, SubagentHostError, MAX_COMPLETED_TOOL_CALL_RESULTS, subagentExecutorResource;
var init_subagent = __esm({
  "../packages/agent-exec/dist/subagent.js"() {
    "use strict";
    init_subagent_exec_pb();
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    init_agent_pb();
    init_subagent_exec_pb();
    __awaiter25 = function(thisArg, _arguments, P2, generator) {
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
    RUNNING_SUBAGENT_FOLLOWUP_ERROR = "Sub-agent is currently running. You may send the follow-up message when it has completed.";
    RUNNING_SUBAGENT_INTERRUPT_RETRY_HINT = "If you intended to interrupt this agent, you may retry with `interrupt` set to true";
    SubagentHostError = class extends Error {
      constructor(message, options2) {
        super(message);
        this.name = "SubagentHostError";
        this.agentId = options2 === null || options2 === void 0 ? void 0 : options2.agentId;
        this.cause = options2 === null || options2 === void 0 ? void 0 : options2.cause;
      }
    };
    MAX_COMPLETED_TOOL_CALL_RESULTS = 1e3;
    subagentExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("subagentArgs"), createClientDeserializer("subagentResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("subagentArgs"), createClientSerializer("subagentResult")));
    });
  }
});

