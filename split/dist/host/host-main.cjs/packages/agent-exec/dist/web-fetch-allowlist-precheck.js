// ../packages/agent-exec/dist/web-fetch-allowlist-precheck.js
var webFetchAllowlistPrecheckExecutorResource;
var init_web_fetch_allowlist_precheck = __esm({
  "../packages/agent-exec/dist/web-fetch-allowlist-precheck.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    init_web_fetch_allowlist_precheck_exec_pb();
    webFetchAllowlistPrecheckExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("webFetchAllowlistPrecheckArgs"), createClientDeserializer("webFetchAllowlistPrecheckResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("webFetchAllowlistPrecheckArgs"), createClientSerializer("webFetchAllowlistPrecheckResult")));
    });
  }
});

