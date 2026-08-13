// ../packages/agent-exec/dist/git-diff.js
var gitDiffExecutorResource;
var init_git_diff = __esm({
  "../packages/agent-exec/dist/git-diff.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization();
    gitDiffExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("gitDiffRequest"), createClientDeserializer("gitDiffResponse")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("gitDiffRequest"), createClientSerializer("gitDiffResponse")));
    });
  }
});

