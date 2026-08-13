// ../packages/agent-exec/dist/hook-executor.js
var hookExecutorResource;
var init_hook_executor = __esm({
  "../packages/agent-exec/dist/hook-executor.js"() {
    "use strict";
    init_dist5();
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization();
    hookExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("executeHookArgs"), createClientDeserializer("executeHookResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("executeHookArgs"), createClientSerializer("executeHookResult")));
    });
  }
});

