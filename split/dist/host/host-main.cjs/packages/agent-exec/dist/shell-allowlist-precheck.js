// ../packages/agent-exec/dist/shell-allowlist-precheck.js
var shellAllowlistPrecheckExecutorResource;
var init_shell_allowlist_precheck = __esm({
  "../packages/agent-exec/dist/shell-allowlist-precheck.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    init_shell_allowlist_precheck_exec_pb();
    shellAllowlistPrecheckExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("shellAllowlistPrecheckArgs"), createClientDeserializer("shellAllowlistPrecheckResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("shellAllowlistPrecheckArgs"), createClientSerializer("shellAllowlistPrecheckResult")));
    });
  }
});

