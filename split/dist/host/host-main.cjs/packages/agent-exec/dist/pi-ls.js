// ../packages/agent-exec/dist/pi-ls.js
var piLsExecutorResource;
var init_pi_ls = __esm({
  "../packages/agent-exec/dist/pi-ls.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piLsExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piLsArgs"), createClientDeserializer("piLsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piLsArgs"), createClientSerializer("piLsResult")));
    });
  }
});

