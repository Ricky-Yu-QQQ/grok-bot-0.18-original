// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/SafeJs.js
var require_SafeJs = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+client-core@3.31.0/node_modules/@statsig/client-core/src/SafeJs.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2._cloneObject = exports2._getUnloadEvent = exports2._getCurrentPageUrlSafe = exports2._addDocumentEventListenerSafe = exports2._addWindowEventListenerSafe = exports2._isServerEnv = exports2._getDocumentSafe = exports2._getWindowSafe = void 0;
    var Log_1 = require_Log();
    var _getWindowSafe = () => {
      return typeof window !== "undefined" ? window : null;
    };
    exports2._getWindowSafe = _getWindowSafe;
    var _getDocumentSafe = () => {
      var _a21;
      const win = (0, exports2._getWindowSafe)();
      return (_a21 = win === null || win === void 0 ? void 0 : win.document) !== null && _a21 !== void 0 ? _a21 : null;
    };
    exports2._getDocumentSafe = _getDocumentSafe;
    var _isServerEnv = () => {
      if ((0, exports2._getDocumentSafe)() !== null) {
        return false;
      }
      const isNode = typeof process !== "undefined" && process.versions != null && process.versions.node != null;
      const isVercel = typeof EdgeRuntime === "string";
      return isVercel || isNode;
    };
    exports2._isServerEnv = _isServerEnv;
    var _addWindowEventListenerSafe = (key, listener) => {
      const win = (0, exports2._getWindowSafe)();
      if (typeof (win === null || win === void 0 ? void 0 : win.addEventListener) === "function") {
        win.addEventListener(key, listener);
      }
    };
    exports2._addWindowEventListenerSafe = _addWindowEventListenerSafe;
    var _addDocumentEventListenerSafe = (key, listener) => {
      const doc = (0, exports2._getDocumentSafe)();
      if (typeof (doc === null || doc === void 0 ? void 0 : doc.addEventListener) === "function") {
        doc.addEventListener(key, listener);
      }
    };
    exports2._addDocumentEventListenerSafe = _addDocumentEventListenerSafe;
    var _getCurrentPageUrlSafe = () => {
      var _a21;
      try {
        return (_a21 = (0, exports2._getWindowSafe)()) === null || _a21 === void 0 ? void 0 : _a21.location.href.split(/[?#]/)[0];
      } catch (_b2) {
        return;
      }
    };
    exports2._getCurrentPageUrlSafe = _getCurrentPageUrlSafe;
    var _getUnloadEvent = () => {
      const win = (0, exports2._getWindowSafe)();
      if (!win) {
        return "beforeunload";
      }
      const eventType = "onpagehide" in win ? "pagehide" : "beforeunload";
      return eventType;
    };
    exports2._getUnloadEvent = _getUnloadEvent;
    var _cloneObject = (tag, obj) => {
      try {
        return JSON.parse(JSON.stringify(obj));
      } catch (error4) {
        Log_1.Log.error(`Failed to clone object ${tag}`);
        return null;
      }
    };
    exports2._cloneObject = _cloneObject;
  }
});

