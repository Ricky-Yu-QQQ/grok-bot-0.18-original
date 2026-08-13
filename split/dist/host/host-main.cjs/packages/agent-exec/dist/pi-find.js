// ../packages/agent-exec/dist/pi-find.js
var piFindExecutorResource;
var init_pi_find = __esm({
  "../packages/agent-exec/dist/pi-find.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piFindExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piFindArgs"), createClientDeserializer("piFindResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piFindArgs"), createClientSerializer("piFindResult")));
    });
  }
});

