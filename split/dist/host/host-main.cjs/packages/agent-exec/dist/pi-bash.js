// ../packages/agent-exec/dist/pi-bash.js
var piBashExecutorResource;
var init_pi_bash = __esm({
  "../packages/agent-exec/dist/pi-bash.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piBashExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piBashArgs"), createClientDeserializer("piBashResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piBashArgs"), createClientSerializer("piBashResult")));
    });
  }
});

