// ../packages/agent-exec/dist/pi-grep.js
var piGrepExecutorResource;
var init_pi_grep = __esm({
  "../packages/agent-exec/dist/pi-grep.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    piGrepExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("piGrepArgs"), createClientDeserializer("piGrepResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("piGrepArgs"), createClientSerializer("piGrepResult")));
    });
  }
});

