// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/index.js
var require_src12 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function(o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m2, k2);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k2];
        } };
      }
      Object.defineProperty(o, k22, desc);
    }) : (function(o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o[k22] = m2[k2];
    }));
    var __exportStar = exports2 && exports2.__exportStar || function(m2, exports3) {
      for (var p2 in m2) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p2)) __createBinding(exports3, m2, p2);
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.Storage = exports2.Log = exports2.EventLogger = exports2.Diagnostics = void 0;
    require_StatsigGlobal();
    var __StatsigGlobal_1 = require_StatsigGlobal();
    var Diagnostics_1 = require_Diagnostics();
    Object.defineProperty(exports2, "Diagnostics", { enumerable: true, get: function() {
      return Diagnostics_1.Diagnostics;
    } });
    var EventLogger_1 = require_EventLogger();
    Object.defineProperty(exports2, "EventLogger", { enumerable: true, get: function() {
      return EventLogger_1.EventLogger;
    } });
    var Log_1 = require_Log();
    Object.defineProperty(exports2, "Log", { enumerable: true, get: function() {
      return Log_1.Log;
    } });
    var StatsigMetadata_1 = require_StatsigMetadata();
    var StorageProvider_1 = require_StorageProvider();
    Object.defineProperty(exports2, "Storage", { enumerable: true, get: function() {
      return StorageProvider_1.Storage;
    } });
    __exportStar(require_StatsigGlobal(), exports2);
    __exportStar(require_CacheKey(), exports2);
    __exportStar(require_ClientInterfaces(), exports2);
    __exportStar(require_DataAdapterCore(), exports2);
    __exportStar(require_Diagnostics(), exports2);
    __exportStar(require_DownloadConfigSpecsResponse(), exports2);
    __exportStar(require_ErrorBoundary(), exports2);
    __exportStar(require_EvaluationOptions(), exports2);
    __exportStar(require_EvaluationTypes(), exports2);
    __exportStar(require_Hashing(), exports2);
    __exportStar(require_InitializeResponse(), exports2);
    __exportStar(require_Log(), exports2);
    __exportStar(require_MemoKey(), exports2);
    __exportStar(require_NetworkConfig(), exports2);
    __exportStar(require_NetworkCore(), exports2);
    __exportStar(require_OverrideAdapter(), exports2);
    __exportStar(require_ParamStoreTypes(), exports2);
    __exportStar(require_SafeJs(), exports2);
    __exportStar(require_SDKType(), exports2);
    __exportStar(require_SessionID(), exports2);
    __exportStar(require_SizeOf(), exports2);
    __exportStar(require_StableID(), exports2);
    __exportStar(require_StatsigClientBase(), exports2);
    __exportStar(require_StatsigClientEventEmitter(), exports2);
    __exportStar(require_StatsigDataAdapter(), exports2);
    __exportStar(require_StatsigEvent(), exports2);
    __exportStar(require_StatsigMetadata(), exports2);
    __exportStar(require_StatsigOptionsCommon(), exports2);
    __exportStar(require_StatsigPlugin(), exports2);
    __exportStar(require_StatsigTypeFactories(), exports2);
    __exportStar(require_StatsigTypes(), exports2);
    __exportStar(require_StatsigUser(), exports2);
    __exportStar(require_StorageProvider(), exports2);
    __exportStar(require_TypedJsonParse(), exports2);
    __exportStar(require_TypingUtils(), exports2);
    __exportStar(require_UrlConfiguration(), exports2);
    __exportStar(require_UUID(), exports2);
    __exportStar(require_VisibilityObserving(), exports2);
    __exportStar(require_StatsigUpdateDetails(), exports2);
    __exportStar(require_SDKFlags(), exports2);
    Object.assign((0, __StatsigGlobal_1._getStatsigGlobal)(), { Log: Log_1.Log, SDK_VERSION: StatsigMetadata_1.SDK_VERSION });
  }
});

