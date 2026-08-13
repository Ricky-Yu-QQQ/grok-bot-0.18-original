// ../packages/agent-exec/dist/smart-mode-classifier.js
var smartModeClassifierExecutorResource;
var init_smart_mode_classifier2 = __esm({
  "../packages/agent-exec/dist/smart-mode-classifier.js"() {
    "use strict";
    init_controlled();
    init_remote();
    init_resource_provider();
    init_serialization2();
    init_smart_mode_classifier_exec_pb();
    smartModeClassifierExecutorResource = createResource((execManager) => new ExecutorResource(execManager, createServerSerializer("smartModeClassifierArgs"), createClientDeserializer("smartModeClassifierResult")), (implementation, controlledExecManager) => {
      controlledExecManager.register(new SimpleControlledExecHandler(implementation, createServerDeserializer("smartModeClassifierArgs"), createClientSerializer("smartModeClassifierResult")));
    });
  }
});

