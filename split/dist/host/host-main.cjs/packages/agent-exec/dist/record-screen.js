// ../packages/agent-exec/dist/record-screen.js
var recordScreenExecutorResource;
var init_record_screen = __esm({
  "../packages/agent-exec/dist/record-screen.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    recordScreenExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("recordScreenArgs"), createClientDeserializer("recordScreenResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("recordScreenArgs"), createClientSerializer("recordScreenResult")));
    });
  }
});

