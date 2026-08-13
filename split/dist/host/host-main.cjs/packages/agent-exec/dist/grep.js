// ../packages/agent-exec/dist/grep.js
var grepExecutorResource;
var init_grep = __esm({
  "../packages/agent-exec/dist/grep.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    grepExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("grepArgs"), createClientDeserializer("grepResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("grepArgs"), createClientSerializer("grepResult")));
    });
  }
});

