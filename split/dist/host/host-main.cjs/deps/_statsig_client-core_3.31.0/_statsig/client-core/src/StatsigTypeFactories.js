// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigTypeFactories.js
var require_StatsigTypeFactories = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigTypeFactories.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._makeTypedGet = exports2._mergeOverride = exports2._makeLayer = exports2._makeExperiment = exports2._makeDynamicConfig = exports2._makeFeatureGate = void 0;
    var Log_1 = require_Log();
    var TypingUtils_1 = require_TypingUtils();
    function _makeEvaluation(name17, details, evaluation, value) {
      var _a21;
      return {
        name: name17,
        details,
        ruleID: (_a21 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.rule_id) !== null && _a21 !== void 0 ? _a21 : "",
        __evaluation: evaluation,
        value
      };
    }
    function _makeFeatureGate(name17, details, evaluation) {
      var _a21;
      return Object.assign(Object.assign({}, _makeEvaluation(name17, details, evaluation, (evaluation === null || evaluation === void 0 ? void 0 : evaluation.value) === true)), { idType: (_a21 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.id_type) !== null && _a21 !== void 0 ? _a21 : null });
    }
    exports2._makeFeatureGate = _makeFeatureGate;
    function _makeDynamicConfig(name17, details, evaluation) {
      var _a21, _b2;
      const value = (_a21 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.value) !== null && _a21 !== void 0 ? _a21 : {};
      return Object.assign(Object.assign({}, _makeEvaluation(name17, details, evaluation, value)), { idType: (_b2 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.id_type) !== null && _b2 !== void 0 ? _b2 : null, get: _makeTypedGet(name17, evaluation === null || evaluation === void 0 ? void 0 : evaluation.value) });
    }
    exports2._makeDynamicConfig = _makeDynamicConfig;
    function _makeExperiment(name17, details, evaluation) {
      var _a21;
      const result = _makeDynamicConfig(name17, details, evaluation);
      return Object.assign(Object.assign({}, result), { groupName: (_a21 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.group_name) !== null && _a21 !== void 0 ? _a21 : null });
    }
    exports2._makeExperiment = _makeExperiment;
    function _makeLayer(name17, details, evaluation, exposeFunc) {
      var _a21, _b2;
      return Object.assign(Object.assign({}, _makeEvaluation(name17, details, evaluation, void 0)), { get: _makeTypedGet(name17, evaluation === null || evaluation === void 0 ? void 0 : evaluation.value, exposeFunc), groupName: (_a21 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.group_name) !== null && _a21 !== void 0 ? _a21 : null, __value: (_b2 = evaluation === null || evaluation === void 0 ? void 0 : evaluation.value) !== null && _b2 !== void 0 ? _b2 : {} });
    }
    exports2._makeLayer = _makeLayer;
    function _mergeOverride(original, overridden, value, exposeFunc) {
      return Object.assign(Object.assign(Object.assign({}, original), overridden), { get: _makeTypedGet(original.name, value, exposeFunc) });
    }
    exports2._mergeOverride = _mergeOverride;
    function _makeTypedGet(name17, value, exposeFunc) {
      return (param, fallback2) => {
        var _a21;
        const found = (_a21 = value === null || value === void 0 ? void 0 : value[param]) !== null && _a21 !== void 0 ? _a21 : null;
        if (found == null) {
          return fallback2 !== null && fallback2 !== void 0 ? fallback2 : null;
        }
        if (fallback2 != null && !(0, TypingUtils_1._isTypeMatch)(found, fallback2)) {
          Log_1.Log.warn(`Parameter type mismatch. '${name17}.${param}' was found to be type '${typeof found}' but fallback/return type is '${typeof fallback2}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`);
          return fallback2 !== null && fallback2 !== void 0 ? fallback2 : null;
        }
        exposeFunc === null || exposeFunc === void 0 ? void 0 : exposeFunc(param);
        return found;
      };
    }
    exports2._makeTypedGet = _makeTypedGet;
  }
});

