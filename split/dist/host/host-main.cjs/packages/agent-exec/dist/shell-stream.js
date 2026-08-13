// ../packages/agent-exec/dist/shell-stream.js
var shellStreamExecutorResource;
var init_shell_stream = __esm({
  "../packages/agent-exec/dist/shell-stream.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    shellStreamExecutorResource = createResource((execManager) => new StreamExecutorResource(execManager, createServerSerializer("shellStreamArgs"), createClientDeserializer("shellStream")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledStreamExecHandler(implementation, createServerDeserializer("shellStreamArgs"), createClientSerializer("shellStream")));
    });
  }
});

