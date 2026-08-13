// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/Hashing.js
var require_Hashing = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/Hashing.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._getSortedObject = exports2._DJB2Object = exports2._DJB2 = void 0;
    var TypingUtils_1 = require_TypingUtils();
    var _DJB2 = (value) => {
      let hash2 = 0;
      for (let i = 0; i < value.length; i++) {
        const character = value.charCodeAt(i);
        hash2 = (hash2 << 5) - hash2 + character;
        hash2 = hash2 & hash2;
      }
      return String(hash2 >>> 0);
    };
    exports2._DJB2 = _DJB2;
    var _DJB2Object = (value, maxLevels) => {
      return (0, exports2._DJB2)(JSON.stringify((0, exports2._getSortedObject)(value, maxLevels)));
    };
    exports2._DJB2Object = _DJB2Object;
    var _getSortedObject = (object4, maxDepth) => {
      if (object4 == null) {
        return null;
      }
      const keys = Object.keys(object4).sort();
      const sortedObject = {};
      keys.forEach((key) => {
        const value = object4[key];
        if (maxDepth === 0 || (0, TypingUtils_1._typeOf)(value) !== "object") {
          sortedObject[key] = value;
          return;
        }
        sortedObject[key] = (0, exports2._getSortedObject)(value, maxDepth != null ? maxDepth - 1 : maxDepth);
      });
      return sortedObject;
    };
    exports2._getSortedObject = _getSortedObject;
  }
});

