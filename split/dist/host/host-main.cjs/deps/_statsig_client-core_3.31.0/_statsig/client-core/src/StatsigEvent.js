// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigEvent.js
var require_StatsigEvent = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigEvent.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._createLayerParameterExposure = exports2._createConfigExposure = exports2._mapExposures = exports2._createGateExposure = exports2._isExposureEvent = void 0;
    var CONFIG_EXPOSURE_NAME = "statsig::config_exposure";
    var GATE_EXPOSURE_NAME = "statsig::gate_exposure";
    var LAYER_EXPOSURE_NAME = "statsig::layer_exposure";
    var _createExposure = (eventName, user, details, metadata, secondaryExposures) => {
      if (details.bootstrapMetadata) {
        metadata["bootstrapMetadata"] = details.bootstrapMetadata;
      }
      return {
        eventName,
        user,
        value: null,
        metadata: _addEvaluationDetailsToMetadata(details, metadata),
        secondaryExposures,
        time: Date.now()
      };
    };
    var _isExposureEvent = ({ eventName }) => {
      return eventName === GATE_EXPOSURE_NAME || eventName === CONFIG_EXPOSURE_NAME || eventName === LAYER_EXPOSURE_NAME;
    };
    exports2._isExposureEvent = _isExposureEvent;
    var _createGateExposure = (user, gate, exposureMapping) => {
      var _a21, _b2, _c2;
      const metadata = {
        gate: gate.name,
        gateValue: String(gate.value),
        ruleID: gate.ruleID
      };
      if (((_a21 = gate.__evaluation) === null || _a21 === void 0 ? void 0 : _a21.version) != null) {
        metadata["configVersion"] = gate.__evaluation.version;
      }
      return _createExposure(GATE_EXPOSURE_NAME, user, gate.details, metadata, _mapExposures((_c2 = (_b2 = gate.__evaluation) === null || _b2 === void 0 ? void 0 : _b2.secondary_exposures) !== null && _c2 !== void 0 ? _c2 : [], exposureMapping));
    };
    exports2._createGateExposure = _createGateExposure;
    function _mapExposures(exposures, exposureMapping) {
      return exposures.map((exposure) => {
        if (typeof exposure === "string") {
          return (exposureMapping !== null && exposureMapping !== void 0 ? exposureMapping : {})[exposure];
        }
        return exposure;
      }).filter((exposure) => exposure != null);
    }
    exports2._mapExposures = _mapExposures;
    var _createConfigExposure = (user, config3, exposureMapping) => {
      var _a21, _b2, _c2, _d;
      const metadata = {
        config: config3.name,
        ruleID: config3.ruleID
      };
      if (((_a21 = config3.__evaluation) === null || _a21 === void 0 ? void 0 : _a21.version) != null) {
        metadata["configVersion"] = config3.__evaluation.version;
      }
      if (((_b2 = config3.__evaluation) === null || _b2 === void 0 ? void 0 : _b2.passed) != null) {
        metadata["rulePassed"] = String(config3.__evaluation.passed);
      }
      return _createExposure(CONFIG_EXPOSURE_NAME, user, config3.details, metadata, _mapExposures((_d = (_c2 = config3.__evaluation) === null || _c2 === void 0 ? void 0 : _c2.secondary_exposures) !== null && _d !== void 0 ? _d : [], exposureMapping));
    };
    exports2._createConfigExposure = _createConfigExposure;
    var _createLayerParameterExposure = (user, layer, parameterName, exposureMapping) => {
      var _a21, _b2, _c2, _d, _e2, _f, _g;
      const evaluation = layer.__evaluation;
      const isExplicit = ((_a21 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.explicit_parameters) === null || _a21 === void 0 ? void 0 : _a21.includes(parameterName)) === true;
      let allocatedExperiment = "";
      let secondaryExposures = (_b2 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.undelegated_secondary_exposures) !== null && _b2 !== void 0 ? _b2 : [];
      if (isExplicit) {
        allocatedExperiment = (_c2 = evaluation.allocated_experiment_name) !== null && _c2 !== void 0 ? _c2 : "";
        secondaryExposures = (_d = evaluation.secondary_exposures) !== null && _d !== void 0 ? _d : [];
      }
      const parameterRuleIDs = (_e2 = layer.__evaluation) === null || _e2 === void 0 ? void 0 : _e2.parameter_rule_ids;
      const metadata = {
        config: layer.name,
        parameterName,
        ruleID: (_f = parameterRuleIDs === null || parameterRuleIDs === void 0 ? void 0 : parameterRuleIDs[parameterName]) !== null && _f !== void 0 ? _f : layer.ruleID,
        allocatedExperiment,
        isExplicitParameter: String(isExplicit)
      };
      if (((_g = layer.__evaluation) === null || _g === void 0 ? void 0 : _g.version) != null) {
        metadata["configVersion"] = layer.__evaluation.version;
      }
      return _createExposure(LAYER_EXPOSURE_NAME, user, layer.details, metadata, _mapExposures(secondaryExposures, exposureMapping));
    };
    exports2._createLayerParameterExposure = _createLayerParameterExposure;
    var _addEvaluationDetailsToMetadata = (details, metadata) => {
      metadata["reason"] = details.reason;
      if (details.lcut) {
        metadata["lcut"] = String(details.lcut);
      }
      if (details.receivedAt) {
        metadata["receivedAt"] = String(details.receivedAt);
      }
      return metadata;
    };
  }
});

