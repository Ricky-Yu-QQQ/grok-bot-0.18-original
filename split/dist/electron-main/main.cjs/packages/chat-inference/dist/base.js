// ../packages/chat-inference/dist/base.js
var BaseMiddleware;
var init_base2 = __esm({
  "../packages/chat-inference/dist/base.js"() {
    "use strict";
    BaseMiddleware = class {
      constructor(innerExecutor) {
        this.innerExecutor = innerExecutor;
      }
      appendMessages(messages) {
        this.innerExecutor.appendMessages(messages);
        return this;
      }
      getState() {
        return this.innerExecutor.getState();
      }
      getMessages() {
        return this.innerExecutor.getMessages();
      }
      clearMessages() {
        this.innerExecutor.clearMessages();
      }
      stream(ctx, invocationId, tools, options) {
        return this.innerExecutor.stream(ctx, invocationId, tools, options);
      }
    };
  }
});

