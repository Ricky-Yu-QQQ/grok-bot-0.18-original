// ../packages/agent-exec/dist/subagent.js
var subagentExecutorResource;
var init_subagent = __esm({
  "../packages/agent-exec/dist/subagent.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization();
    subagentExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("subagentArgs"), createClientDeserializer("subagentResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("subagentArgs"), createClientSerializer("subagentResult")));
    });
  }
});

