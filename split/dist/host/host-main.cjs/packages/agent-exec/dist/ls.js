// ../packages/agent-exec/dist/ls.js
var lsExecutorResource;
var init_ls = __esm({
  "../packages/agent-exec/dist/ls.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    lsExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("lsArgs"), createClientDeserializer("lsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("lsArgs"), createClientSerializer("lsResult")));
    });
  }
});

