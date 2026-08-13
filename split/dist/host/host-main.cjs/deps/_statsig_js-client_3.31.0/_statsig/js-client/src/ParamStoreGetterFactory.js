// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/ParamStoreGetterFactory.js
var require_ParamStoreGetterFactory = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/ParamStoreGetterFactory.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._makeParamStoreGetter = void 0;
    var client_core_1 = require_src8();
    var NO_EXPOSURE_OPT = {
      disableExposureLog: true
    };
    function _shouldLogExposure(options2) {
      return options2 == null || options2.disableExposureLog === false;
    }
    function _shouldReturnFallback(value, fallback2) {
      return fallback2 != null && !(0, client_core_1._isTypeMatch)(value, fallback2);
    }
    function _getMappedStaticValue(param, _options) {
      return param.value;
    }
    function _getMappedGateValue(client, param, options2) {
      const gate = client.getFeatureGate(param.gate_name, _shouldLogExposure(options2) ? void 0 : NO_EXPOSURE_OPT);
      if (gate.value) {
        return param.pass_value;
      }
      return param.fail_value;
    }
    function _getMappedDynamicConfigValue(client, param, fallback2, options2) {
      const config3 = client.getDynamicConfig(param.config_name, _shouldLogExposure(options2) ? void 0 : NO_EXPOSURE_OPT);
      const value = config3.get(param.param_name);
      if (_shouldReturnFallback(value, fallback2)) {
        return fallback2;
      }
      return value;
    }
    function _getMappedExperimentValue(client, param, fallback2, options2) {
      const experiment = client.getExperiment(param.experiment_name, _shouldLogExposure(options2) ? void 0 : NO_EXPOSURE_OPT);
      const value = experiment.get(param.param_name);
      if (_shouldReturnFallback(value, fallback2)) {
        return fallback2;
      }
      return value;
    }
    function _getMappedLayerValue(client, param, fallback2, options2) {
      const layer = client.getLayer(param.layer_name, _shouldLogExposure(options2) ? void 0 : NO_EXPOSURE_OPT);
      const value = layer.get(param.param_name);
      if (_shouldReturnFallback(value, fallback2)) {
        return fallback2;
      }
      return value;
    }
    function _makeParamStoreGetter(client, config3, options2) {
      return (paramName, fallback2) => {
        if (config3 == null) {
          return fallback2;
        }
        const param = config3[paramName];
        if (param == null || fallback2 != null && (0, client_core_1._typeOf)(fallback2) !== param.param_type) {
          return fallback2;
        }
        switch (param.ref_type) {
          case "static":
            return _getMappedStaticValue(param, options2);
          case "gate":
            return _getMappedGateValue(client, param, options2);
          case "dynamic_config":
            return _getMappedDynamicConfigValue(client, param, fallback2, options2);
          case "experiment":
            return _getMappedExperimentValue(client, param, fallback2, options2);
          case "layer":
            return _getMappedLayerValue(client, param, fallback2, options2);
          default:
            return fallback2;
        }
      };
    }
    exports2._makeParamStoreGetter = _makeParamStoreGetter;
  }
});

