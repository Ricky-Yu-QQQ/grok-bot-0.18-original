// ../packages/agent-exec/dist/delete.js
var deleteExecutorResource;
var init_delete = __esm({
  "../packages/agent-exec/dist/delete.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    deleteExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("deleteArgs"), createClientDeserializer("deleteResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("deleteArgs"), createClientSerializer("deleteResult")));
    });
  }
});

