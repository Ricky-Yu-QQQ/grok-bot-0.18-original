// ../packages/agent-exec/dist/request-context.js
var requestContextExecutorResource;
var init_request_context = __esm({
  "../packages/agent-exec/dist/request-context.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    requestContextExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("requestContextArgs"), createClientDeserializer("requestContextResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("requestContextArgs"), createClientSerializer("requestContextResult")));
    });
  }
});

