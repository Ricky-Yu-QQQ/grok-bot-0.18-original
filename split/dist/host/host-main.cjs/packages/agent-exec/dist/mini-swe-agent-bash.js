// ../packages/agent-exec/dist/mini-swe-agent-bash.js
var miniSweAgentBashExecutorResource;
var init_mini_swe_agent_bash = __esm({
  "../packages/agent-exec/dist/mini-swe-agent-bash.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    miniSweAgentBashExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("miniSweAgentBashArgs"), createClientDeserializer("miniSweAgentBashResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("miniSweAgentBashArgs"), createClientSerializer("miniSweAgentBashResult")));
    });
  }
});

