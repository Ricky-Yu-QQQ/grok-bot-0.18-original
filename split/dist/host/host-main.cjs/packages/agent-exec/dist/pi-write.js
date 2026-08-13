// ../packages/agent-exec/dist/pi-write.js
var piWriteExecutorResource;
var init_pi_write = __esm({
  "../packages/agent-exec/dist/pi-write.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piWriteExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piWriteArgs"), createClientDeserializer("piWriteResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piWriteArgs"), createClientSerializer("piWriteResult")));
    });
  }
});

