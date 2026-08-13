// ../packages/agent-exec/dist/computer-use.js
var computerUseExecutorResource;
var init_computer_use = __esm({
  "../packages/agent-exec/dist/computer-use.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization();
    computerUseExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("computerUseArgs"), createClientDeserializer("computerUseResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("computerUseArgs"), createClientSerializer("computerUseResult")));
    });
  }
});

