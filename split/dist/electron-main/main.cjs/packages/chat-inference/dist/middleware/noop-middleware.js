// ../packages/chat-inference/dist/middleware/noop-middleware.js
var NoopMiddleware, createNoopMiddleware, noopMiddleware;
var init_noop_middleware = __esm({
  "../packages/chat-inference/dist/middleware/noop-middleware.js"() {
    "use strict";
    init_base2();
    NoopMiddleware = class extends BaseMiddleware {
    };
    createNoopMiddleware = () => {
      return (executor) => new NoopMiddleware(executor);
    };
    noopMiddleware = createNoopMiddleware();
  }
});

