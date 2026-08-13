// ../packages/agent-exec/dist/shell-control.js
var forceBackgroundShellExecutorResource;
var init_shell_control = __esm({
  "../packages/agent-exec/dist/shell-control.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    forceBackgroundShellExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("forceBackgroundShellArgs"), createClientDeserializer("forceBackgroundShellResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("forceBackgroundShellArgs"), createClientSerializer("forceBackgroundShellResult")));
    });
  }
});

