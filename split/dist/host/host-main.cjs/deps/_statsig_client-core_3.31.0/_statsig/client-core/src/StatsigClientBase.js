// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigClientBase.js
var require_StatsigClientBase = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigClientBase.js"(exports2) {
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
    exports2.StatsigClientBase = void 0;
    require_StatsigGlobal();
    var __StatsigGlobal_1 = require_StatsigGlobal();
    var ErrorBoundary_1 = require_ErrorBoundary();
    var EventLogger_1 = require_EventLogger();
    var Log_1 = require_Log();
    var MemoKey_1 = require_MemoKey();
    var SafeJs_1 = require_SafeJs();
    var SessionID_1 = require_SessionID();
    var StableID_1 = require_StableID();
    var StatsigOptionsCommon_1 = require_StatsigOptionsCommon();
    var StorageProvider_1 = require_StorageProvider();
    var MAX_MEMO_CACHE_SIZE = 3e3;
    var StatsigClientBase = class {
      constructor(sdkKey, adapter, network, options2) {
        var _a21, _b2, _c2, _d;
        this.loadingStatus = "Uninitialized";
        this._initializePromise = null;
        this._listeners = {};
        const emitter = this.$emt.bind(this);
        (options2 === null || options2 === void 0 ? void 0 : options2.logLevel) != null && (Log_1.Log.level = options2.logLevel);
        (options2 === null || options2 === void 0 ? void 0 : options2.disableStorage) && StorageProvider_1.Storage._setDisabled(true);
        (options2 === null || options2 === void 0 ? void 0 : options2.initialSessionID) && SessionID_1.StatsigSession.overrideInitialSessionID(options2.initialSessionID, sdkKey);
        (options2 === null || options2 === void 0 ? void 0 : options2.storageProvider) && StorageProvider_1.Storage._setProvider(options2.storageProvider);
        (options2 === null || options2 === void 0 ? void 0 : options2.enableCookies) && StableID_1.StableID._setCookiesEnabled(sdkKey, options2.enableCookies);
        (options2 === null || options2 === void 0 ? void 0 : options2.disableStableID) && StableID_1.StableID._setDisabled(sdkKey, true);
        this._sdkKey = sdkKey;
        this._options = options2 !== null && options2 !== void 0 ? options2 : {};
        this._memoCache = {};
        this.overrideAdapter = (_a21 = options2 === null || options2 === void 0 ? void 0 : options2.overrideAdapter) !== null && _a21 !== void 0 ? _a21 : null;
        this._logger = new EventLogger_1.EventLogger(sdkKey, emitter, network, options2);
        this._errorBoundary = new ErrorBoundary_1.ErrorBoundary(sdkKey, options2, emitter);
        this._errorBoundary.wrap(this);
        this._errorBoundary.wrap(adapter);
        this._errorBoundary.wrap(this._logger);
        network.setErrorBoundary(this._errorBoundary);
        this.dataAdapter = adapter;
        this.dataAdapter.attach(sdkKey, options2, network);
        this.storageProvider = StorageProvider_1.Storage;
        (_d = (_c2 = (_b2 = this.overrideAdapter) === null || _b2 === void 0 ? void 0 : _b2.loadFromStorage) === null || _c2 === void 0 ? void 0 : _c2.call(_b2)) === null || _d === void 0 ? void 0 : _d.catch((e) => this._errorBoundary.logError("OA::loadFromStorage", e));
        this._primeReadyRipcord();
        _assignGlobalInstance(sdkKey, this);
      }
      /**
       * Updates runtime configuration options for the SDK, allowing toggling of certain behaviors such as logging and storage to comply with user preferences or regulations such as GDPR.
       *
       * @param {StatsigRuntimeMutableOptions} options - The configuration options that dictate the runtime behavior of the SDK.
       */
      updateRuntimeOptions(options2) {
        if (options2.loggingEnabled) {
          this._options.loggingEnabled = options2.loggingEnabled;
          this._logger.setLoggingEnabled(options2.loggingEnabled);
        } else if (options2.disableLogging != null) {
          this._options.disableLogging = options2.disableLogging;
          this._logger.setLoggingEnabled(options2.disableLogging ? "disabled" : "browser-only");
        }
        if (options2.disableStorage != null) {
          this._options.disableStorage = options2.disableStorage;
          StorageProvider_1.Storage._setDisabled(options2.disableStorage);
        }
        if (options2.enableCookies != null) {
          this._options.enableCookies = options2.enableCookies;
          StableID_1.StableID._setCookiesEnabled(this._sdkKey, options2.enableCookies);
        }
        if (options2.logEventCompressionMode) {
          this._logger.setLogEventCompressionMode(options2.logEventCompressionMode);
        } else if (options2.disableCompression) {
          this._logger.setLogEventCompressionMode(StatsigOptionsCommon_1.LogEventCompressionMode.Disabled);
        }
      }
      /**
       * Flushes any currently queued events.
       */
      flush() {
        return this._logger.flush();
      }
      /**
       * Gracefully shuts down the SDK, ensuring that all pending events are send before the SDK stops.
       * This function emits a 'pre_shutdown' event and then waits for the logger to complete its shutdown process.
       *
       * @returns {Promise<void>} A promise that resolves when all shutdown procedures, including logging shutdown, have been completed.
       */
      shutdown() {
        return __awaiter72(this, void 0, void 0, function* () {
          this.$emt({ name: "pre_shutdown" });
          this._setStatus("Uninitialized", null);
          this._initializePromise = null;
          yield this._logger.stop();
        });
      }
      /**
       * Subscribes a callback function to a specific {@link StatsigClientEvent} or all StatsigClientEvents if the wildcard '*' is used.
       * Once subscribed, the listener callback will be invoked whenever the specified event is emitted.
       *
       * @param {StatsigClientEventName} event - The name of the event to subscribe to, or '*' to subscribe to all events.
       * @param {StatsigClientEventCallback<T>} listener - The callback function to execute when the event occurs. The function receives event-specific data as its parameter.
       * @see {@link off} for unsubscribing from events.
       */
      on(event, listener) {
        if (!this._listeners[event]) {
          this._listeners[event] = [];
        }
        this._listeners[event].push(listener);
      }
      /**
       * Unsubscribes a previously registered callback function from a specific {@link StatsigClientEvent} or all StatsigClientEvents if the wildcard '*' is used.
       *
       * @param {StatsigClientEventName} event - The name of the event from which to unsubscribe, or '*' to unsubscribe from all events.
       * @param {StatsigClientEventCallback<T>} listener - The callback function to remove from the event's notification list.
       * @see {@link on} for subscribing to events.
       */
      off(event, listener) {
        if (this._listeners[event]) {
          const index = this._listeners[event].indexOf(listener);
          if (index !== -1) {
            this._listeners[event].splice(index, 1);
          }
        }
      }
      $on(event, listener) {
        listener.__isInternal = true;
        this.on(event, listener);
      }
      $emt(event) {
        var _a21;
        const barrier = (listener) => {
          try {
            listener(event);
          } catch (error4) {
            if (listener.__isInternal === true) {
              this._errorBoundary.logError(`__emit:${event.name}`, error4);
              return;
            }
            Log_1.Log.error(`An error occurred in a StatsigClientEvent listener. This is not an issue with Statsig.`, event);
          }
        };
        if (this._listeners[event.name]) {
          this._listeners[event.name].forEach((l) => barrier(l));
        }
        (_a21 = this._listeners["*"]) === null || _a21 === void 0 ? void 0 : _a21.forEach(barrier);
      }
      _setStatus(newStatus, values) {
        this.loadingStatus = newStatus;
        this._memoCache = {};
        this.$emt({ name: "values_updated", status: newStatus, values });
      }
      _enqueueExposure(name17, exposure, options2) {
        if ((options2 === null || options2 === void 0 ? void 0 : options2.disableExposureLog) === true) {
          this._logger.incrementNonExposureCount(name17);
          return;
        }
        this._logger.enqueue(exposure);
      }
      _memoize(prefix, fn) {
        return (name17, options2) => {
          if (this._options.disableEvaluationMemoization) {
            return fn(name17, options2);
          }
          const memoKey = (0, MemoKey_1.createMemoKey)(prefix, name17, options2);
          if (!memoKey) {
            return fn(name17, options2);
          }
          if (!(memoKey in this._memoCache)) {
            if (Object.keys(this._memoCache).length >= MAX_MEMO_CACHE_SIZE) {
              this._memoCache = {};
            }
            this._memoCache[memoKey] = fn(name17, options2);
          }
          return this._memoCache[memoKey];
        };
      }
    };
    exports2.StatsigClientBase = StatsigClientBase;
    function _assignGlobalInstance(sdkKey, client) {
      var _a21;
      if ((0, SafeJs_1._isServerEnv)()) {
        return;
      }
      const statsigGlobal = (0, __StatsigGlobal_1._getStatsigGlobal)();
      const instances = (_a21 = statsigGlobal.instances) !== null && _a21 !== void 0 ? _a21 : {};
      const inst = client;
      if (instances[sdkKey] != null) {
        Log_1.Log.warn("Creating multiple Statsig clients with the same SDK key can lead to unexpected behavior. Multi-instance support requires different SDK keys.");
      }
      instances[sdkKey] = inst;
      if (!statsigGlobal.firstInstance) {
        statsigGlobal.firstInstance = inst;
      }
      statsigGlobal.instances = instances;
      __STATSIG__ = statsigGlobal;
    }
  }
});

