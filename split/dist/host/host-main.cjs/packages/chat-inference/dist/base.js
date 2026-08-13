// ../packages/chat-inference/dist/base.js
var BasePromptBuilder, BasePromptExecutor, BaseMiddleware;
var init_base = __esm({
  "../packages/chat-inference/dist/base.js"() {
    "use strict";
    BasePromptBuilder = class {
      constructor(initialMessages) {
        this.messages = [];
        if (initialMessages) {
          if (Array.isArray(initialMessages)) {
            this.messages = [...initialMessages];
          } else {
            this.messages = [initialMessages];
          }
        }
      }
      appendMessages(newMessages) {
        const messagesToAdd = Array.isArray(newMessages) ? newMessages : [newMessages];
        this.messages.push(...messagesToAdd);
        return this;
      }
      getState() {
        return [...this.messages];
      }
      getMessages() {
        return [...this.messages];
      }
      clearMessages() {
        this.messages = [];
      }
    };
    BasePromptExecutor = class {
      constructor(builder) {
        this.builder = builder;
      }
      appendMessages(messages) {
        this.builder.appendMessages(messages);
        return this;
      }
      getState() {
        return this.builder.getState();
      }
      getMessages() {
        return this.builder.getMessages();
      }
      clearMessages() {
        this.builder.clearMessages();
      }
    };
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
      stream(ctx, invocationId, tools, options2) {
        return this.innerExecutor.stream(ctx, invocationId, tools, options2);
      }
    };
  }
});

