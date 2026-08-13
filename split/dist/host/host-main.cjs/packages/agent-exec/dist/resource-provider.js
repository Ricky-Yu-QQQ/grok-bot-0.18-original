// ../packages/agent-exec/dist/resource-provider.js
function createResource(remoteImplementation, controlledImplementation) {
  return {
    symbol: /* @__PURE__ */ Symbol(),
    remoteImplementation,
    registerControlledImplementation: controlledImplementation
  };
}
function resourceEntry(resource, implementation) {
  return [resource, implementation];
}
var RemoteResourceAccessor, ResourceDescriptor, RegistryResourceAccessor, CombinedResourceAccessor;
var init_resource_provider = __esm({
  "../packages/agent-exec/dist/resource-provider.js"() {
    "use strict";
    RemoteResourceAccessor = class {
      constructor(remoteExecManager) {
        this.remoteExecManager = remoteExecManager;
      }
      get(resource) {
        return resource.remoteImplementation(this.remoteExecManager);
      }
    };
    ResourceDescriptor = class {
      constructor(resource, value) {
        this.resource = resource;
        this.value = value;
      }
    };
    RegistryResourceAccessor = class {
      constructor() {
        this.resources = /* @__PURE__ */ new Map();
      }
      register(resource, value) {
        this.resources.set(resource.symbol, new ResourceDescriptor(resource, value));
      }
      get(resource) {
        var _a21;
        return (_a21 = this.resources.get(resource.symbol)) === null || _a21 === void 0 ? void 0 : _a21.value;
      }
      entries() {
        return Array.from(this.resources.values()).map((value) => [
          value.resource,
          value.value
        ]);
      }
    };
    CombinedResourceAccessor = class {
      constructor(baseAccessor, localResourceEntries) {
        this.baseAccessor = baseAccessor;
        this.localResources = /* @__PURE__ */ new Map();
        for (const [resource, implementation] of localResourceEntries) {
          this.localResources.set(resource.symbol, {
            resource,
            implementation
          });
        }
      }
      get(resource) {
        const localEntry = this.localResources.get(resource.symbol);
        if (localEntry) {
          return localEntry.implementation;
        }
        return this.baseAccessor.get(resource);
      }
    };
  }
});

