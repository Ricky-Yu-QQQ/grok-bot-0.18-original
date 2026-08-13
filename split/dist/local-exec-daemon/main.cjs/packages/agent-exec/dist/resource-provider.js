// ../packages/agent-exec/dist/resource-provider.js
function createResource(remoteImplementation, controlledImplementation) {
  return {
    symbol: /* @__PURE__ */ Symbol(),
    remoteImplementation,
    registerControlledImplementation: controlledImplementation
  };
}
var ResourceDescriptor = class {
  constructor(resource, value) {
    this.resource = resource;
    this.value = value;
  }
};
var RegistryResourceAccessor = class {
  constructor() {
    this.resources = /* @__PURE__ */ new Map();
  }
  register(resource, value) {
    this.resources.set(resource.symbol, new ResourceDescriptor(resource, value));
  }
  get(resource) {
    var _a4;
    return (_a4 = this.resources.get(resource.symbol)) === null || _a4 === void 0 ? void 0 : _a4.value;
  }
  entries() {
    return Array.from(this.resources.values()).map((value) => [
      value.resource,
      value.value
    ]);
  }
};

