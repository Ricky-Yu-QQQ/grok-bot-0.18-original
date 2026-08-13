// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/V1InitializeContainer.js
var require_V1InitializeContainer = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/V1InitializeContainer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.V1InitializeContainer = void 0;
    var client_core_1 = require_src12();
    var V1InitializeContainer = class {
      constructor(_values) {
        this._values = _values;
      }
      getGate(name) {
        return this._getResultFromLookup(this._values.feature_gates, name);
      }
      getConfig(name) {
        return this._getResultFromLookup(this._values.dynamic_configs, name);
      }
      getLayer(name) {
        return this._getResultFromLookup(this._values.layer_configs, name);
      }
      getParamStore(name) {
        return this._getResultFromLookup(this._values.param_stores, name);
      }
      getConfigList() {
        return Object.keys(this._values.dynamic_configs);
      }
      getExposureMapping() {
        return this._values.exposures;
      }
      _getResultFromLookup(lookup2, name) {
        var _a4, _b2;
        if (!lookup2) {
          return null;
        }
        return (_b2 = (_a4 = lookup2[name]) !== null && _a4 !== void 0 ? _a4 : lookup2[(0, client_core_1._DJB2)(name)]) !== null && _b2 !== void 0 ? _b2 : null;
      }
    };
    exports2.V1InitializeContainer = V1InitializeContainer;
  }
});

