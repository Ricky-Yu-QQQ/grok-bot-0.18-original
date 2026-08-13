// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/Network.js
var require_Network = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/Network.js"(exports2) {
    "use strict";
    var __awaiter72 = exports2 && exports2.__awaiter || function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve30) {
          resolve30(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject2(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject2(e);
          }
        }
        function step(result) {
          result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    var client_core_1 = require_src8();
    var EvaluationResponseDeltas_1 = require_EvaluationResponseDeltas();
    var StatsigNetwork = class extends client_core_1.NetworkCore {
      constructor(options2, emitter) {
        super(options2, emitter);
        const config3 = options2 === null || options2 === void 0 ? void 0 : options2.networkConfig;
        this._option = options2;
        this._initializeUrlConfig = new client_core_1.UrlConfiguration(client_core_1.Endpoint._initialize, config3 === null || config3 === void 0 ? void 0 : config3.initializeUrl, config3 === null || config3 === void 0 ? void 0 : config3.api, config3 === null || config3 === void 0 ? void 0 : config3.initializeFallbackUrls);
      }
      fetchEvaluations(sdkKey, current, priority, user, isCacheValidFor204) {
        return __awaiter72(this, void 0, void 0, function* () {
          var _a21, _b2, _c2, _d, _e2, _f;
          const cache2 = current ? (0, client_core_1._typedJsonParse)(current, "has_updates", "InitializeResponse") : null;
          let data = {
            user,
            hash: (_c2 = (_b2 = (_a21 = this._option) === null || _a21 === void 0 ? void 0 : _a21.networkConfig) === null || _b2 === void 0 ? void 0 : _b2.initializeHashAlgorithm) !== null && _c2 !== void 0 ? _c2 : "djb2",
            deltasResponseRequested: false,
            full_checksum: null
          };
          if (cache2 === null || cache2 === void 0 ? void 0 : cache2.has_updates) {
            const hasHashChanged = (cache2 === null || cache2 === void 0 ? void 0 : cache2.hash_used) !== ((_f = (_e2 = (_d = this._option) === null || _d === void 0 ? void 0 : _d.networkConfig) === null || _e2 === void 0 ? void 0 : _e2.initializeHashAlgorithm) !== null && _f !== void 0 ? _f : "djb2");
            data = Object.assign(Object.assign({}, data), { sinceTime: isCacheValidFor204 && !hasHashChanged ? cache2.time : 0, previousDerivedFields: "derived_fields" in cache2 && isCacheValidFor204 ? cache2.derived_fields : {}, deltasResponseRequested: true, full_checksum: cache2.full_checksum, partialUserMatchSinceTime: !hasHashChanged ? cache2.time : 0 });
          }
          return this._fetchEvaluations(sdkKey, cache2, data, priority);
        });
      }
      _fetchEvaluations(sdkKey, cache2, data, priority) {
        return __awaiter72(this, void 0, void 0, function* () {
          var _a21, _b2;
          const response = yield this.post({
            sdkKey,
            urlConfig: this._initializeUrlConfig,
            data,
            retries: 2,
            isStatsigEncodable: true,
            priority
          });
          if ((response === null || response === void 0 ? void 0 : response.code) === 204) {
            return '{"has_updates": false}';
          }
          if ((response === null || response === void 0 ? void 0 : response.code) !== 200) {
            return (_a21 = response === null || response === void 0 ? void 0 : response.body) !== null && _a21 !== void 0 ? _a21 : null;
          }
          if ((cache2 === null || cache2 === void 0 ? void 0 : cache2.has_updates) !== true || ((_b2 = response.body) === null || _b2 === void 0 ? void 0 : _b2.includes('"is_delta":true')) !== true || data.deltasResponseRequested !== true) {
            return response.body;
          }
          const result = (0, EvaluationResponseDeltas_1._resolveDeltasResponse)(cache2, response.body);
          if (typeof result === "string") {
            return result;
          }
          return this._fetchEvaluations(sdkKey, cache2, Object.assign(Object.assign(Object.assign({}, data), result), { deltasResponseRequested: false }), priority);
        });
      }
    };
    exports2.default = StatsigNetwork;
  }
});

