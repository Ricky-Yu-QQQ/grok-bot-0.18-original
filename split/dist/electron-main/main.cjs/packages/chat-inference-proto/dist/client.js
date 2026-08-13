// ../packages/chat-inference-proto/dist/client.js
var requestIdKey, conversationIdKey, automationIdKey, requestedModelKey;
var init_client = __esm({
  "../packages/chat-inference-proto/dist/client.js"() {
    "use strict";
    init_dist7();
    init_dist();
    init_converters();
    init_cursorModelProviderOptions();
    requestIdKey = createKey(/* @__PURE__ */ Symbol("requestId"), void 0);
    conversationIdKey = createKey(/* @__PURE__ */ Symbol("conversationId"), void 0);
    automationIdKey = createKey(/* @__PURE__ */ Symbol("automationId"), void 0);
    requestedModelKey = createKey(/* @__PURE__ */ Symbol("requestedModel"), void 0);
  }
});

