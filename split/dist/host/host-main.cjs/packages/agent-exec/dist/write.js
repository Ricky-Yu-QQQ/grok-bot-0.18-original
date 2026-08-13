// ../packages/agent-exec/dist/write.js
var writeExecutorResource;
var init_write = __esm({
  "../packages/agent-exec/dist/write.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    writeExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("writeArgs"), createClientDeserializer("writeResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("writeArgs"), createClientSerializer("writeResult")));
    });
  }
});

