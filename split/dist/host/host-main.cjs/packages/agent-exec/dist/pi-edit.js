// ../packages/agent-exec/dist/pi-edit.js
var piEditExecutorResource;
var init_pi_edit = __esm({
  "../packages/agent-exec/dist/pi-edit.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piEditExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piEditArgs"), createClientDeserializer("piEditResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piEditArgs"), createClientSerializer("piEditResult")));
    });
  }
});

