// ../packages/agent-exec/dist/background-shell.js
var backgroundShellExecutorResource, writeBackgroundShellInputExecutorResource;
var init_background_shell = __esm({
  "../packages/agent-exec/dist/background-shell.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    backgroundShellExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("backgroundShellSpawnArgs"), createClientDeserializer("backgroundShellSpawnResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("backgroundShellSpawnArgs"), createClientSerializer("backgroundShellSpawnResult")));
    });
    writeBackgroundShellInputExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("writeShellStdinArgs"), createClientDeserializer("writeShellStdinResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("writeShellStdinArgs"), createClientSerializer("writeShellStdinResult")));
    });
  }
});

