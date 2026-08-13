// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/V2InitializeContainer.js
var require_V2InitializeContainer = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/V2InitializeContainer.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.V2InitializeContainer = void 0;
    var client_core_1 = require_src8();
    var V2InitializeContainer = class {
      constructor(_values) {
        this._values = _values;
      }
      getGate(name17) {
        var _a21, _b2, _c2;
        const evalV2 = this._getResultFromLookup(this._values.feature_gates, name17);
        if (!evalV2) {
          return null;
        }
        return {
          name: name17,
          value: evalV2.v === true,
          rule_id: (_a21 = evalV2.r) !== null && _a21 !== void 0 ? _a21 : "default",
          secondary_exposures: (_b2 = evalV2.s) !== null && _b2 !== void 0 ? _b2 : [],
          id_type: (_c2 = evalV2.i) !== null && _c2 !== void 0 ? _c2 : ""
        };
      }
      getConfig(name17) {
        var _a21, _b2, _c2, _d;
        const evalV2 = this._getResultFromLookup(this._values.dynamic_configs, name17);
        if (!evalV2) {
          return null;
        }
        return {
          name: name17,
          value: (_a21 = this._values.values[evalV2.v]) !== null && _a21 !== void 0 ? _a21 : {},
          rule_id: evalV2.r,
          secondary_exposures: (_b2 = evalV2.s) !== null && _b2 !== void 0 ? _b2 : [],
          id_type: (_c2 = evalV2.i) !== null && _c2 !== void 0 ? _c2 : "",
          is_user_in_experiment: evalV2.ue === true ? true : false,
          passed: evalV2.p === true,
          group_name: (_d = evalV2.gn) !== null && _d !== void 0 ? _d : void 0,
          is_experiment_active: evalV2.ea === true ? true : false,
          group: evalV2.r,
          is_device_based: evalV2.i === "stableID"
        };
      }
      getLayer(name17) {
        var _a21, _b2, _c2, _d, _e2, _f;
        const evalV2 = this._getResultFromLookup(this._values.layer_configs, name17);
        if (!evalV2) {
          return null;
        }
        return {
          name: name17,
          value: (_a21 = this._values.values[evalV2.v]) !== null && _a21 !== void 0 ? _a21 : {},
          rule_id: evalV2.r,
          secondary_exposures: (_b2 = evalV2.s) !== null && _b2 !== void 0 ? _b2 : [],
          is_user_in_experiment: evalV2.ue === true ? true : false,
          group_name: (_c2 = evalV2.gn) !== null && _c2 !== void 0 ? _c2 : void 0,
          is_experiment_active: evalV2.ea === true ? true : false,
          group: evalV2.r,
          is_device_based: evalV2.i === "stableID",
          allocated_experiment_name: (_d = evalV2.ae) !== null && _d !== void 0 ? _d : "",
          explicit_parameters: (_e2 = evalV2.ep) !== null && _e2 !== void 0 ? _e2 : [],
          undelegated_secondary_exposures: (_f = evalV2.us) !== null && _f !== void 0 ? _f : [],
          parameter_rule_ids: evalV2.pr
        };
      }
      getParamStore(name17) {
        return this._getResultFromLookup(this._values.param_stores, name17);
      }
      getConfigList() {
        return Object.keys(this._values.dynamic_configs);
      }
      getExposureMapping() {
        return this._values.exposures;
      }
      _getResultFromLookup(lookup3, name17) {
        var _a21, _b2;
        if (!lookup3) {
          return null;
        }
        return (_b2 = (_a21 = lookup3[name17]) !== null && _a21 !== void 0 ? _a21 : lookup3[(0, client_core_1._DJB2)(name17)]) !== null && _b2 !== void 0 ? _b2 : null;
      }
    };
    exports2.V2InitializeContainer = V2InitializeContainer;
  }
});

