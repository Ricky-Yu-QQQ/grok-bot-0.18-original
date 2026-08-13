// ../packages/agent-exec/dist/conversation-search.js
var conversationSearchExecutorResource;
var init_conversation_search = __esm({
  "../packages/agent-exec/dist/conversation-search.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    conversationSearchExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("conversationSearchArgs"), createClientDeserializer("conversationSearchResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("conversationSearchArgs"), createClientSerializer("conversationSearchResult")));
    });
  }
});

