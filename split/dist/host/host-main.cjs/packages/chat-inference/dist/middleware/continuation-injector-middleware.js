// ../packages/chat-inference/dist/middleware/continuation-injector-middleware.js
function isEmptyAssistantMessage(message) {
  if (message.role !== "assistant") {
    return false;
  }
  if (typeof message.content === "string") {
    return message.content.length === 0;
  }
  return message.content.length === 0;
}
function needsContinuationMessage(messages) {
  if (messages.length === 0) {
    return false;
  }
  const lastMessage = messages[messages.length - 1];
  return lastMessage.role === "assistant" && !isEmptyAssistantMessage(lastMessage);
}
var logger, CONTINUATION_MESSAGE, ContinuationInjectorMiddleware, createContinuationInjectorMiddleware, continuationInjectorMiddleware;
var init_continuation_injector_middleware = __esm({
  "../packages/chat-inference/dist/middleware/continuation-injector-middleware.js"() {
    "use strict";
    init_dist6();
    init_base();
    logger = createLogger("@anysphere/chat-inference/continuation-injector-middleware");
    CONTINUATION_MESSAGE = "Your previous response was interrupted. Continue from where you left off.";
    ContinuationInjectorMiddleware = class extends BaseMiddleware {
      stream(ctx, invocationId, tools, options2) {
        const messages = this.innerExecutor.getMessages();
        if (needsContinuationMessage(messages)) {
          logger.info(ctx, "[continuation-injector] last message is assistant; injecting continuation prompt", { messageCount: messages.length });
          this.innerExecutor.appendMessages({
            role: "user",
            content: CONTINUATION_MESSAGE
          });
        }
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
    createContinuationInjectorMiddleware = () => {
      return (executor) => new ContinuationInjectorMiddleware(executor);
    };
    continuationInjectorMiddleware = createContinuationInjectorMiddleware();
  }
});

