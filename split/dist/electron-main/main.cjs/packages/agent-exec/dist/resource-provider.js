// ../packages/agent-exec/dist/resource-provider.js
function createResource(remoteImplementation, controlledImplementation) {
  return {
    symbol: /* @__PURE__ */ Symbol(),
    remoteImplementation,
    registerControlledImplementation: controlledImplementation
  };
}
var init_resource_provider = __esm({
  "../packages/agent-exec/dist/resource-provider.js"() {
    "use strict";
  }
});

