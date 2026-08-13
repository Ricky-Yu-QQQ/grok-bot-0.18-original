// ../packages/agent-exec/dist/agent-store-conflict.js
var agentStoreConflictExecutorResource;
var init_agent_store_conflict2 = __esm({
  "../packages/agent-exec/dist/agent-store-conflict.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    agentStoreConflictExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("agentStoreConflictArgs"), createClientDeserializer("agentStoreConflictResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("agentStoreConflictArgs"), createClientSerializer("agentStoreConflictResult")));
    });
  }
});

