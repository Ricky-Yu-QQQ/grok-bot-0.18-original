// ../packages/agent-core/dist/interaction-updates.js
var Updates;
var init_interaction_updates = __esm({
  "../packages/agent-core/dist/interaction-updates.js"() {
    "use strict";
    init_agent_pb();
    Updates = {
      textDelta(text2) {
        return new InteractionUpdate({
          message: {
            case: "textDelta",
            value: new TextDeltaUpdate({ text: text2 })
          }
        });
      },
      toolCallStarted(callId, toolCall, modelCallId) {
        return new InteractionUpdate({
          message: {
            case: "toolCallStarted",
            value: new ToolCallStartedUpdate({ callId, toolCall, modelCallId })
          }
        });
      },
      toolCallCompleted(callId, toolCall, modelCallId) {
        return new InteractionUpdate({
          message: {
            case: "toolCallCompleted",
            value: new ToolCallCompletedUpdate({ callId, toolCall, modelCallId })
          }
        });
      },
      toolCallDelta(callId, toolCallDelta, modelCallId) {
        return new InteractionUpdate({
          message: {
            case: "toolCallDelta",
            value: new ToolCallDeltaUpdate({
              callId,
              toolCallDelta,
              modelCallId
            })
          }
        });
      },
      thinkingDelta(text2, thinkingStyle) {
        return new InteractionUpdate({
          message: {
            case: "thinkingDelta",
            value: new ThinkingDeltaUpdate({ text: text2, thinkingStyle })
          }
        });
      },
      thinkingCompleted(thinkingDurationMs) {
        return new InteractionUpdate({
          message: {
            case: "thinkingCompleted",
            value: new ThinkingCompletedUpdate({ thinkingDurationMs })
          }
        });
      },
      userMessageAppended(userMessage) {
        return new InteractionUpdate({
          message: {
            case: "userMessageAppended",
            value: new UserMessageAppendedUpdate({ userMessage })
          }
        });
      },
      partialToolCall(callId, toolCall, modelCallId) {
        return new InteractionUpdate({
          message: {
            case: "partialToolCall",
            value: new PartialToolCallUpdate({ callId, toolCall, modelCallId })
          }
        });
      },
      tokenDelta(tokens) {
        return new InteractionUpdate({
          message: {
            case: "tokenDelta",
            value: new TokenDeltaUpdate({ tokens })
          }
        });
      },
      summary(summary) {
        return new InteractionUpdate({
          message: {
            case: "summary",
            value: new SummaryUpdate({ summary })
          }
        });
      },
      summaryStarted() {
        return new InteractionUpdate({
          message: {
            case: "summaryStarted",
            value: new SummaryStartedUpdate()
          }
        });
      },
      heartbeat() {
        return new InteractionUpdate({
          message: {
            case: "heartbeat",
            value: new HeartbeatUpdate()
          }
        });
      },
      summaryCompleted(hookMessage) {
        return new InteractionUpdate({
          message: {
            case: "summaryCompleted",
            value: new SummaryCompletedUpdate({ hookMessage })
          }
        });
      },
      shellOutputDelta(event) {
        return new InteractionUpdate({
          message: {
            case: "shellOutputDelta",
            value: new ShellOutputDeltaUpdate({ event })
          }
        });
      },
      turnEnded(usage) {
        var _a21;
        return new InteractionUpdate({
          message: {
            case: "turnEnded",
            value: new TurnEndedUpdate(usage ? {
              inputTokens: BigInt(usage.inputTokens),
              outputTokens: BigInt(usage.outputTokens),
              cacheReadTokens: BigInt(usage.cacheReadTokens),
              cacheWriteTokens: BigInt(usage.cacheWriteTokens),
              reasoningTokens: BigInt((_a21 = usage.reasoningTokens) !== null && _a21 !== void 0 ? _a21 : 0)
            } : {})
          }
        });
      },
      stepStarted(stepId) {
        return new InteractionUpdate({
          message: {
            case: "stepStarted",
            value: new StepStartedUpdate({ stepId: BigInt(stepId) })
          }
        });
      },
      stepCompleted(stepId, stepDurationMs) {
        return new InteractionUpdate({
          message: {
            case: "stepCompleted",
            value: new StepCompletedUpdate({
              stepId: BigInt(stepId),
              stepDurationMs: BigInt(stepDurationMs)
            })
          }
        });
      },
      promptSuggestion(suggestion) {
        return new InteractionUpdate({
          message: {
            case: "promptSuggestion",
            value: new PromptSuggestionUpdate({ suggestion })
          }
        });
      },
      activeBranchChange(path29, branchName) {
        return new InteractionUpdate({
          message: {
            case: "activeBranchChange",
            value: new ActiveBranchChange({ path: path29, branchName })
          }
        });
      },
      feedbackRequest(requestId2, canonicalModelName, categories, categoryGroups = [], copy = {}) {
        return new InteractionUpdate({
          message: {
            case: "feedbackRequest",
            value: new FeedbackRequestUpdate({
              requestId: requestId2,
              canonicalModelName,
              categories: [...categories],
              categoryGroups: [...categoryGroups],
              title: copy.title,
              negativeTitle: copy.negativeTitle,
              commentPlaceholder: copy.commentPlaceholder
            })
          }
        });
      }
    };
  }
});

