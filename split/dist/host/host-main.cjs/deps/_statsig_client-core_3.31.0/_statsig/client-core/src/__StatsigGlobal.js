// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/$_StatsigGlobal.js
var require_StatsigGlobal = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/$_StatsigGlobal.js"(exports2) {
    "use strict";
    var _a21;
    var _b2;
    var _c2;
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._getInstance = exports2._getStatsigGlobalFlag = exports2._getStatsigGlobal = void 0;
    var Log_1 = require_Log();
    var _getStatsigGlobal = () => {
      try {
        return typeof __STATSIG__ !== "undefined" ? __STATSIG__ : statsigGlobal;
      } catch (e) {
        return statsigGlobal;
      }
    };
    exports2._getStatsigGlobal = _getStatsigGlobal;
    var _getStatsigGlobalFlag = (flag) => {
      return (0, exports2._getStatsigGlobal)()[flag];
    };
    exports2._getStatsigGlobalFlag = _getStatsigGlobalFlag;
    var _getInstance = (sdkKey) => {
      const gbl = (0, exports2._getStatsigGlobal)();
      if (!sdkKey) {
        if (gbl.instances && Object.keys(gbl.instances).length > 1) {
          Log_1.Log.warn("Call made to Statsig global instance without an SDK key but there is more than one client instance. If you are using mulitple clients, please specify the SDK key.");
        }
        return gbl.firstInstance;
      }
      return gbl.instances && gbl.instances[sdkKey];
    };
    exports2._getInstance = _getInstance;
    var GLOBAL_KEY = "__STATSIG__";
    var _window = typeof window !== "undefined" ? window : {};
    var _global2 = typeof global !== "undefined" ? global : {};
    var _globalThis2 = typeof globalThis !== "undefined" ? globalThis : {};
    var statsigGlobal = (_c2 = (_b2 = (_a21 = _window[GLOBAL_KEY]) !== null && _a21 !== void 0 ? _a21 : _global2[GLOBAL_KEY]) !== null && _b2 !== void 0 ? _b2 : _globalThis2[GLOBAL_KEY]) !== null && _c2 !== void 0 ? _c2 : {
      instance: exports2._getInstance
    };
    _window[GLOBAL_KEY] = statsigGlobal;
    _global2[GLOBAL_KEY] = statsigGlobal;
    _globalThis2[GLOBAL_KEY] = statsigGlobal;
  }
});

