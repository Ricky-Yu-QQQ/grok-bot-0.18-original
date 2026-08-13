// ../packages/agent-exec/dist/adopt.js
var adoptExecutorResource;
var init_adopt = __esm({
  "../packages/agent-exec/dist/adopt.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    adoptExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("adoptArgs"), createClientDeserializer("adoptResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("adoptArgs"), createClientSerializer("adoptResult")));
    });
  }
});

