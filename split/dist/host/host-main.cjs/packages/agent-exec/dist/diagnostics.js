// ../packages/agent-exec/dist/diagnostics.js
var diagnosticsExecutorResource;
var init_diagnostics = __esm({
  "../packages/agent-exec/dist/diagnostics.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    diagnosticsExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("diagnosticsArgs"), createClientDeserializer("diagnosticsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("diagnosticsArgs"), createClientSerializer("diagnosticsResult")));
    });
  }
});

