// ../packages/agent-exec/dist/pi-read.js
var piReadExecutorResource;
var init_pi_read = __esm({
  "../packages/agent-exec/dist/pi-read.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piReadExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piReadArgs"), createClientDeserializer("piReadResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piReadArgs"), createClientSerializer("piReadResult")));
    });
  }
});

