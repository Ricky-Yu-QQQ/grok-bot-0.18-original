// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigUser.js
var require_StatsigUser = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/StatsigUser.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._getFullUserHash = exports2._normalizeUser = void 0;
    var Hashing_1 = require_Hashing();
    var Log_1 = require_Log();
    var SafeJs_1 = require_SafeJs();
    function _normalizeUser(original, options2, fallbackEnvironment) {
      const copy = (0, SafeJs_1._cloneObject)("StatsigUser", original);
      if (copy == null) {
        Log_1.Log.error("Failed to clone user");
        return { statsigEnvironment: void 0 };
      }
      if (options2 != null && options2.environment != null) {
        copy.statsigEnvironment = options2.environment;
      } else if (fallbackEnvironment != null) {
        copy.statsigEnvironment = { tier: fallbackEnvironment };
      }
      return copy;
    }
    exports2._normalizeUser = _normalizeUser;
    function _getFullUserHash(user) {
      return user ? (0, Hashing_1._DJB2Object)(user) : null;
    }
    exports2._getFullUserHash = _getFullUserHash;
  }
});

