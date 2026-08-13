// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/DataAdapterCore.js
var require_DataAdapterCore = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/DataAdapterCore.js"(exports2) {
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
    exports2._makeDataAdapterResult = exports2.DataAdapterCore = void 0;
    var Log_1 = require_Log();
    var StableID_1 = require_StableID();
    var StatsigUser_1 = require_StatsigUser();
    var StorageProvider_1 = require_StorageProvider();
    var TypedJsonParse_1 = require_TypedJsonParse();
    var CACHE_LIMIT = 10;
    var MAX_CACHE_WRITE_ATTEMPTS = 8;
    var DataAdapterCore = class {
      constructor(_adapterName, _cacheSuffix) {
        this._adapterName = _adapterName;
        this._cacheSuffix = _cacheSuffix;
        this._options = null;
        this._sdkKey = null;
        this._cacheLimit = CACHE_LIMIT;
        this._lastModifiedStoreKey = `statsig.last_modified_time.${_cacheSuffix}`;
        this._inMemoryCache = new InMemoryCache();
      }
      attach(sdkKey, options2, _network) {
        this._sdkKey = sdkKey;
        this._options = options2;
      }
      getDataSync(user) {
        const normalized = user && (0, StatsigUser_1._normalizeUser)(user, this._options);
        const cacheKey2 = this._getCacheKey(normalized);
        const inMem = this._inMemoryCache.get(cacheKey2, normalized);
        if (inMem && this._getIsCacheValueValid(inMem)) {
          return inMem;
        }
        const cache2 = this._loadFromCache(cacheKey2);
        if (cache2 && this._getIsCacheValueValid(cache2)) {
          this._inMemoryCache.add(cacheKey2, cache2, this._cacheLimit);
          return this._inMemoryCache.get(cacheKey2, normalized);
        }
        return null;
      }
      setData(data, user) {
        const normalized = user && (0, StatsigUser_1._normalizeUser)(user, this._options);
        const cacheKey2 = this._getCacheKey(normalized);
        this._inMemoryCache.add(cacheKey2, _makeDataAdapterResult("Bootstrap", data, null, normalized), this._cacheLimit);
      }
      _getIsCacheValueValid(current) {
        return current.stableID == null || current.stableID === StableID_1.StableID.get(this._getSdkKey());
      }
      _getDataAsyncImpl(current, user, options2) {
        return __awaiter72(this, void 0, void 0, function* () {
          if (!StorageProvider_1.Storage.isReady()) {
            yield StorageProvider_1.Storage.isReadyResolver();
          }
          const cache2 = current !== null && current !== void 0 ? current : this.getDataSync(user);
          const ops = [this._fetchAndPrepFromNetwork(cache2, user, options2)];
          if (options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs) {
            ops.push(new Promise((r) => setTimeout(r, options2.timeoutMs)).then(() => {
              Log_1.Log.debug("Fetching latest value timed out");
              return null;
            }));
          }
          return yield Promise.race(ops);
        });
      }
      _prefetchDataImpl(user, options2) {
        return __awaiter72(this, void 0, void 0, function* () {
          const normalized = user && (0, StatsigUser_1._normalizeUser)(user, this._options);
          const cacheKey2 = this._getCacheKey(normalized);
          const result = yield this._getDataAsyncImpl(null, normalized, options2);
          if (result) {
            this._inMemoryCache.add(cacheKey2, Object.assign(Object.assign({}, result), { source: "Prefetch" }), this._cacheLimit);
          }
        });
      }
      _fetchAndPrepFromNetwork(cachedResult, user, options2) {
        return __awaiter72(this, void 0, void 0, function* () {
          var _a21;
          const cachedData = (_a21 = cachedResult === null || cachedResult === void 0 ? void 0 : cachedResult.data) !== null && _a21 !== void 0 ? _a21 : null;
          const isCacheValidFor204 = cachedResult != null && this._isCachedResultValidFor204(cachedResult, user);
          const latest = yield this._fetchFromNetwork(cachedData, user, options2, isCacheValidFor204);
          if (!latest) {
            Log_1.Log.debug("No response returned for latest value");
            return null;
          }
          const response = (0, TypedJsonParse_1._typedJsonParse)(latest, "has_updates", "Response");
          const sdkKey = this._getSdkKey();
          const stableID = StableID_1.StableID.get(sdkKey);
          let result = null;
          if ((response === null || response === void 0 ? void 0 : response.has_updates) === true) {
            result = _makeDataAdapterResult("Network", latest, stableID, user);
          } else if (cachedData && (response === null || response === void 0 ? void 0 : response.has_updates) === false) {
            result = _makeDataAdapterResult("NetworkNotModified", cachedData, stableID, user);
          } else {
            return null;
          }
          const cacheKey2 = this._getCacheKey(user);
          this._inMemoryCache.add(cacheKey2, result, this._cacheLimit);
          this._writeToCache(cacheKey2, result);
          return result;
        });
      }
      _getSdkKey() {
        if (this._sdkKey != null) {
          return this._sdkKey;
        }
        Log_1.Log.error(`${this._adapterName} is not attached to a Client`);
        return "";
      }
      _loadFromCache(cacheKey2) {
        var _a21;
        const cache2 = (_a21 = StorageProvider_1.Storage.getItem) === null || _a21 === void 0 ? void 0 : _a21.call(StorageProvider_1.Storage, cacheKey2);
        if (cache2 == null) {
          return null;
        }
        const result = (0, TypedJsonParse_1._typedJsonParse)(cache2, "source", "Cached Result");
        return result ? Object.assign(Object.assign({}, result), { source: "Cache" }) : null;
      }
      _writeToCache(cacheKey2, result) {
        const resultString = JSON.stringify(result);
        for (let i = 0; i < MAX_CACHE_WRITE_ATTEMPTS; i++) {
          try {
            StorageProvider_1.Storage.setItem(cacheKey2, resultString);
            break;
          } catch (error4) {
            if (!(error4 instanceof Error) || !(error4.toString().includes("QuotaExceededError") || error4.toString().includes("QUOTA_EXCEEDED_ERR")) || this._cacheLimit <= 1) {
              throw error4;
            }
            this._cacheLimit = Math.ceil(this._cacheLimit / 2);
            this._runLocalStorageCacheEviction(cacheKey2, this._cacheLimit - 1);
          }
        }
        this._runLocalStorageCacheEviction(cacheKey2);
      }
      _runLocalStorageCacheEviction(cacheKey2, cacheLimit = this._cacheLimit) {
        var _a21;
        const lastModifiedTimeMap = (_a21 = (0, StorageProvider_1._getObjectFromStorage)(this._lastModifiedStoreKey)) !== null && _a21 !== void 0 ? _a21 : {};
        lastModifiedTimeMap[cacheKey2] = Date.now();
        const evictableKeys = _getEvictableKeys(lastModifiedTimeMap, cacheLimit);
        for (const evictable of evictableKeys) {
          delete lastModifiedTimeMap[evictable];
          StorageProvider_1.Storage.removeItem(evictable);
        }
        (0, StorageProvider_1._setObjectInStorage)(this._lastModifiedStoreKey, lastModifiedTimeMap);
      }
    };
    exports2.DataAdapterCore = DataAdapterCore;
    function _makeDataAdapterResult(source, data, stableID, user) {
      return {
        source,
        data,
        receivedAt: Date.now(),
        stableID,
        fullUserHash: (0, StatsigUser_1._getFullUserHash)(user)
      };
    }
    exports2._makeDataAdapterResult = _makeDataAdapterResult;
    var InMemoryCache = class {
      constructor() {
        this._data = {};
      }
      get(cacheKey2, user) {
        var _a21;
        const result = this._data[cacheKey2];
        const cached3 = result === null || result === void 0 ? void 0 : result.stableID;
        const provided = (_a21 = user === null || user === void 0 ? void 0 : user.customIDs) === null || _a21 === void 0 ? void 0 : _a21.stableID;
        if (provided && cached3 && provided !== cached3) {
          Log_1.Log.warn("'StatsigUser.customIDs.stableID' mismatch");
          return null;
        }
        return result;
      }
      add(cacheKey2, value, cacheLimit) {
        const evictableKeys = _getEvictableKeys(this._data, cacheLimit - 1);
        for (const evictable of evictableKeys) {
          delete this._data[evictable];
        }
        this._data[cacheKey2] = value;
      }
      merge(values) {
        this._data = Object.assign(Object.assign({}, this._data), values);
      }
    };
    function _getEvictableKeys(data, limit) {
      const keys = Object.keys(data);
      if (keys.length <= limit) {
        return [];
      }
      if (limit === 0) {
        return keys;
      }
      return keys.sort((keyA, keyB) => {
        const valueA = data[keyA];
        const valueB = data[keyB];
        if (typeof valueA === "object" && typeof valueB === "object") {
          return valueA.receivedAt - valueB.receivedAt;
        }
        return valueA - valueB;
      }).slice(0, keys.length - limit);
    }
  }
});

