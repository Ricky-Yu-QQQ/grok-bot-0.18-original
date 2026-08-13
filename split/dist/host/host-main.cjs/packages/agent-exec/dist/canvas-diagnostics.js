// ../packages/agent-exec/dist/canvas-diagnostics.js
var canvasDiagnosticsExecutorResource;
var init_canvas_diagnostics = __esm({
  "../packages/agent-exec/dist/canvas-diagnostics.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    canvasDiagnosticsExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("canvasDiagnosticsArgs"), createClientDeserializer("canvasDiagnosticsResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("canvasDiagnosticsArgs"), createClientSerializer("canvasDiagnosticsResult")));
    });
  }
});

