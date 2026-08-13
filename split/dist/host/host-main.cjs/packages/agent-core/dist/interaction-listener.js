// ../packages/agent-core/dist/interaction-listener.js
function createPrManagementNotAvailableResult() {
  return new PrManagementResult({
    result: {
      case: "error",
      value: new PrManagementError({
        error: "PR management is only available in cloud agents"
      })
    }
  });
}
function flushPostTurnEndedWork(ctx, listener) {
  return __awaiter44(this, void 0, void 0, function* () {
    var _a21;
    yield (_a21 = listener.flushPostTurnEndedWork) === null || _a21 === void 0 ? void 0 : _a21.call(listener, ctx);
  });
}
var __awaiter44, InteractionListenerStreamClosedError, NoopInteractionListener;
var init_interaction_listener = __esm({
  "../packages/agent-core/dist/interaction-listener.js"() {
    "use strict";
    init_ask_question_tool_pb();
    init_create_plan_tool_pb();
    init_pr_management_tool_pb();
    init_replace_env_tool_pb();
    init_setup_vm_environment_tool_pb();
    init_interaction_queries();
    __awaiter44 = function(thisArg, _arguments, P2, generator) {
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
    InteractionListenerStreamClosedError = class extends Error {
      constructor(message, options2 = {}) {
        super(message);
        this.name = "InteractionListenerStreamClosedError";
        this.cause = options2.cause;
        Object.setPrototypeOf(this, new.target.prototype);
      }
    };
    NoopInteractionListener = class {
      constructor() {
        this.postTurnEndedWorkQueue = [];
      }
      sendUpdate(_ctx, _update) {
        return __awaiter44(this, void 0, void 0, function* () {
        });
      }
      enqueuePostTurnEndedWork(work) {
        this.postTurnEndedWorkQueue.push(work);
      }
      flushPostTurnEndedWork(_ctx) {
        return __awaiter44(this, void 0, void 0, function* () {
          const work = this.postTurnEndedWorkQueue;
          this.postTurnEndedWorkQueue = [];
          yield Promise.all(work.map((fn) => __awaiter44(this, void 0, void 0, function* () {
            try {
              yield fn();
            } catch (_a21) {
            }
          })));
        });
      }
      query(_ctx, query) {
        return __awaiter44(this, void 0, void 0, function* () {
          var _a21;
          switch (query.query.case) {
            case "webSearchRequestQuery":
              return Responses.webSearchApproved(query.id);
            case "webFetchRequestQuery":
              return Responses.webFetchApproved(query.id);
            case "askQuestionInteractionQuery":
              return Responses.askQuestion(query.id, new AskQuestionResult({
                result: {
                  case: "rejected",
                  value: new AskQuestionRejected({
                    reason: "Questions skipped by user (CLI fallback)"
                  })
                }
              }));
            case "switchModeRequestQuery":
              return Responses.switchModeRejected(query.id, "Mode switching not supported in CLI");
            case "createPlanRequestQuery":
              return Responses.createPlan(query.id, new CreatePlanResult({
                result: {
                  case: "success",
                  value: new CreatePlanSuccess()
                }
              }));
            case "setupVmEnvironmentArgs":
              return Responses.setupVmEnvironment(query.id, new SetupVmEnvironmentResult({
                result: {
                  case: "success",
                  value: new SetupVmEnvironmentSuccess({})
                }
              }));
            case "replaceEnvArgs":
              return Responses.replaceEnv(query.id, new ReplaceEnvResult({
                result: {
                  case: "failure",
                  value: new ReplaceEnvFailure({
                    errorMessage: "Environment replacement is not supported in this environment",
                    setupLogs: ""
                  })
                }
              }));
            case "prManagementRequestQuery":
              return Responses.prManagement(query.id, createPrManagementNotAvailableResult());
            case "mcpAuthRequestQuery":
              return Responses.mcpAuthRejected(query.id, "MCP authentication is not supported in this environment");
            case "connectScmRequestQuery":
              return Responses.connectScmRejected(query.id, "Connecting GitHub is not supported in this environment");
            case "generateImageRequestQuery":
              return Responses.generateImageApproved(query.id, (_a21 = query.query.value.args) === null || _a21 === void 0 ? void 0 : _a21.description);
            default: {
              if (query.query.case !== void 0) {
                const _exhaustiveCheck = query.query;
              }
              throw new Error(`Unhandled interaction query type`);
            }
          }
        });
      }
    };
  }
});

