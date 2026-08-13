// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/EvaluationStore.js
var require_EvaluationStore = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/EvaluationStore.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var client_core_1 = require_src8();
    var V1InitializeContainer_1 = require_V1InitializeContainer();
    var V2InitializeContainer_1 = require_V2InitializeContainer();
    var EvaluationStore = class {
      constructor(_sdkKey) {
        this._sdkKey = _sdkKey;
        this._valuesForExternalUse = null;
        this._values = null;
        this._source = "Uninitialized";
        this._lcut = 0;
        this._receivedAt = 0;
        this._bootstrapMetadata = null;
        this._warnings = /* @__PURE__ */ new Set();
      }
      reset() {
        this._values = null;
        this._valuesForExternalUse = null;
        this._source = "Loading";
        this._lcut = 0;
        this._receivedAt = 0;
        this._bootstrapMetadata = null;
        this._warnings.clear();
      }
      finalize() {
        if (this._values) {
          return;
        }
        this._source = "NoValues";
      }
      getValues() {
        return this._valuesForExternalUse;
      }
      setValues(result, user) {
        var _a21, _b2;
        if (!result) {
          return false;
        }
        const values = (0, client_core_1._typedJsonParse)(result.data, "has_updates", "EvaluationResponse");
        if (values == null) {
          return false;
        }
        this._source = result.source;
        if ((values === null || values === void 0 ? void 0 : values.has_updates) !== true) {
          return true;
        }
        const updatedLcut = (_a21 = values.time) !== null && _a21 !== void 0 ? _a21 : 0;
        if (updatedLcut < this._lcut) {
          return true;
        }
        this._valuesForExternalUse = (0, client_core_1._typedJsonParse)(result.data, "has_updates", "EvaluationResponse");
        this._lcut = values.time;
        this._receivedAt = result.receivedAt;
        if (values.response_format === "init-v2") {
          this._values = new V2InitializeContainer_1.V2InitializeContainer(values);
        } else {
          this._values = new V1InitializeContainer_1.V1InitializeContainer(values);
        }
        this._bootstrapMetadata = this._extractBootstrapMetadata(result.source, values);
        if (result.source && values.user) {
          this._setWarningState(user, values);
        }
        client_core_1.SDKFlags.setFlags(this._sdkKey, (_b2 = values.sdk_flags) !== null && _b2 !== void 0 ? _b2 : {});
        return true;
      }
      getWarnings() {
        if (this._warnings.size === 0) {
          return void 0;
        }
        return Array.from(this._warnings);
      }
      getGate(name17) {
        const res = this._values ? this._values.getGate(name17) : null;
        return this._getDetailedStoreResult(res);
      }
      getConfig(name17) {
        const res = this._values ? this._values.getConfig(name17) : null;
        return this._getDetailedStoreResult(res);
      }
      getConfigList() {
        if (!this._values) {
          return [];
        }
        return this._values.getConfigList();
      }
      getLayer(name17) {
        const res = this._values ? this._values.getLayer(name17) : null;
        return this._getDetailedStoreResult(res);
      }
      getParamStore(name17) {
        const res = this._values ? this._values.getParamStore(name17) : null;
        return this._getDetailedStoreResult(res);
      }
      getSource() {
        return this._source;
      }
      getExposureMapping() {
        var _a21;
        return (_a21 = this._values) === null || _a21 === void 0 ? void 0 : _a21.getExposureMapping();
      }
      _extractBootstrapMetadata(source, values) {
        if (source !== "Bootstrap") {
          return null;
        }
        const bootstrapMetadata = {};
        if (values.user) {
          bootstrapMetadata.user = values.user;
        }
        if (values.sdkInfo) {
          bootstrapMetadata.generatorSDKInfo = values.sdkInfo;
        }
        bootstrapMetadata.lcut = values.time;
        return bootstrapMetadata;
      }
      _getDetailedStoreResult(result) {
        return {
          result,
          details: this._getDetails(result == null)
        };
      }
      _setWarningState(user, values) {
        var _a21, _b2;
        const stableID = client_core_1.StableID.get(this._sdkKey);
        if (((_a21 = user.customIDs) === null || _a21 === void 0 ? void 0 : _a21.stableID) !== stableID && // don't throw if they're both undefined
        (((_b2 = user.customIDs) === null || _b2 === void 0 ? void 0 : _b2.stableID) || stableID)) {
          this._warnings.add("StableIDMismatch");
          return;
        }
        if ("user" in values) {
          const bootstrapUser = values["user"];
          const userForComparison = Object.assign(Object.assign({}, user), { analyticsOnlyMetadata: void 0, privateAttributes: void 0 });
          if ((0, client_core_1._getFullUserHash)(userForComparison) !== (0, client_core_1._getFullUserHash)(bootstrapUser)) {
            this._warnings.add("PartialUserMatch");
          }
        }
      }
      getCurrentSourceDetails() {
        if (this._source === "Uninitialized" || this._source === "NoValues") {
          return { reason: this._source };
        }
        const sourceDetails = {
          reason: this._source,
          lcut: this._lcut,
          receivedAt: this._receivedAt
        };
        if (this._warnings.size > 0) {
          sourceDetails.warnings = Array.from(this._warnings);
        }
        return sourceDetails;
      }
      _getDetails(isUnrecognized) {
        var _a21, _b2;
        const sourceDetails = this.getCurrentSourceDetails();
        let reason = sourceDetails.reason;
        const warnings = (_a21 = sourceDetails.warnings) !== null && _a21 !== void 0 ? _a21 : [];
        if (this._source === "Bootstrap" && warnings.length > 0) {
          reason = reason + warnings[0];
        }
        if (reason !== "Uninitialized" && reason !== "NoValues") {
          const subreason = isUnrecognized ? "Unrecognized" : "Recognized";
          reason = `${reason}:${subreason}`;
        }
        const bootstrapMetadata = this._source === "Bootstrap" ? (_b2 = this._bootstrapMetadata) !== null && _b2 !== void 0 ? _b2 : void 0 : void 0;
        if (bootstrapMetadata) {
          sourceDetails.bootstrapMetadata = bootstrapMetadata;
        }
        return Object.assign(Object.assign({}, sourceDetails), { reason });
      }
    };
    exports2.default = EvaluationStore;
  }
});

