// ../packages/agent-exec/dist/mcp-allowlist-precheck.js
var mcpAllowlistPrecheckExecutorResource;
var init_mcp_allowlist_precheck = __esm({
  "../packages/agent-exec/dist/mcp-allowlist-precheck.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    init_mcp_allowlist_precheck_exec_pb();
    mcpAllowlistPrecheckExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("mcpAllowlistPrecheckArgs"), createClientDeserializer("mcpAllowlistPrecheckResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("mcpAllowlistPrecheckArgs"), createClientSerializer("mcpAllowlistPrecheckResult")));
    });
  }
});

