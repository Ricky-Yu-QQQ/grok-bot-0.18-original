// ../packages/agent-exec/dist/shell.js
var shellExecutorResource;
var init_shell = __esm({
  "../packages/agent-exec/dist/shell.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    shellExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("shellArgs"), createClientDeserializer("shellResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("shellArgs"), createClientSerializer("shellResult")));
    });
  }
});

