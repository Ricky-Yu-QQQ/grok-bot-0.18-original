// ../packages/agent-exec/dist/fetch.js
var fetchExecutorResource;
var init_fetch = __esm({
  "../packages/agent-exec/dist/fetch.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    fetchExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("fetchArgs"), createClientDeserializer("fetchResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("fetchArgs"), createClientSerializer("fetchResult")));
    });
  }
});

