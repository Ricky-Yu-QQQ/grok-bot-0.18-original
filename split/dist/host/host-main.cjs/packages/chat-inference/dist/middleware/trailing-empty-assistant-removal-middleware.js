// ../packages/chat-inference/dist/middleware/trailing-empty-assistant-removal-middleware.js
function isEmptyAssistantMessage2(message) {
  if (message.role !== "assistant") {
    return false;
  }
  if (typeof message.content === "string") {
    return message.content.length === 0;
  }
  return message.content.length === 0;
}
function removeTrailingEmptyAssistantMessages(messages) {
  const cleanedMessages = [...messages];
  let removedMessageCount = 0;
  while (cleanedMessages.length > 0 && isEmptyAssistantMessage2(cleanedMessages[cleanedMessages.length - 1])) {
    cleanedMessages.pop();
    removedMessageCount++;
  }
  return { cleanedMessages, removedMessageCount };
}
var logger4, TrailingEmptyAssistantRemovalMiddleware, createTrailingEmptyAssistantRemovalMiddleware, trailingEmptyAssistantRemovalMiddleware;
var init_trailing_empty_assistant_removal_middleware = __esm({
  "../packages/chat-inference/dist/middleware/trailing-empty-assistant-removal-middleware.js"() {
    "use strict";
    init_dist6();
    init_base();
    logger4 = createLogger("@anysphere/chat-inference/trailing-empty-assistant-removal-middleware");
    TrailingEmptyAssistantRemovalMiddleware = class extends BaseMiddleware {
      stream(ctx, invocationId, tools, options2) {
        const messages = this.innerExecutor.getMessages();
        const { cleanedMessages, removedMessageCount } = removeTrailingEmptyAssistantMessages(messages);
        if (removedMessageCount > 0) {
          logger4.info(ctx, "[trailing-empty-assistant-removal] removing empty assistant message(s) before stream", {
            messageCount: messages.length,
            removedMessageCount
          });
          this.innerExecutor.clearMessages();
          if (cleanedMessages.length > 0) {
            this.innerExecutor.appendMessages(cleanedMessages);
          }
        }
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
    createTrailingEmptyAssistantRemovalMiddleware = () => {
      return (executor) => new TrailingEmptyAssistantRemovalMiddleware(executor);
    };
    trailingEmptyAssistantRemovalMiddleware = createTrailingEmptyAssistantRemovalMiddleware();
  }
});

