// ../packages/agent-exec/dist/subagent-await.js
var subagentAwaitExecutorResource;
var init_subagent_await = __esm({
  "../packages/agent-exec/dist/subagent-await.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    subagentAwaitExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("subagentAwaitArgs"), createClientDeserializer("subagentAwaitResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("subagentAwaitArgs"), createClientSerializer("subagentAwaitResult")));
    });
  }
});

