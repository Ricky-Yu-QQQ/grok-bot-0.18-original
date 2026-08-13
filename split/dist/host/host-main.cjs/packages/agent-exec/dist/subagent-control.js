// ../packages/agent-exec/dist/subagent-control.js
var forceBackgroundSubagentExecutorResource;
var init_subagent_control = __esm({
  "../packages/agent-exec/dist/subagent-control.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    forceBackgroundSubagentExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("forceBackgroundSubagentArgs"), createClientDeserializer("forceBackgroundSubagentResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("forceBackgroundSubagentArgs"), createClientSerializer("forceBackgroundSubagentResult")));
    });
  }
});

