// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/integrations/functiontostring.js
var originalFunctionToString, INTEGRATION_NAME, SETUP_CLIENTS, _functionToStringIntegration, functionToStringIntegration;
var init_functiontostring = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/integrations/functiontostring.js"() {
    init_currentScopes();
    init_integration();
    init_object2();
    INTEGRATION_NAME = "FunctionToString";
    SETUP_CLIENTS = /* @__PURE__ */ new WeakMap();
    _functionToStringIntegration = (() => {
      return {
        name: INTEGRATION_NAME,
        setupOnce() {
          originalFunctionToString = Function.prototype.toString;
          try {
            Function.prototype.toString = function(...args) {
              const originalFunction = getOriginalFunction(this);
              const context2 = SETUP_CLIENTS.has(getClient()) && originalFunction !== void 0 ? originalFunction : this;
              return originalFunctionToString.apply(context2, args);
            };
          } catch {
          }
        },
        setup(client) {
          SETUP_CLIENTS.set(client, true);
        }
      };
    });
    functionToStringIntegration = defineIntegration(_functionToStringIntegration);
  }
});

