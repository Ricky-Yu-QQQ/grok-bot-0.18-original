// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+context-async-hooks@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/context-async-hooks/build/src/AbstractAsyncHooksContextManager.js
var require_AbstractAsyncHooksContextManager = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+context-async-hooks@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/context-async-hooks/build/src/AbstractAsyncHooksContextManager.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AbstractAsyncHooksContextManager = void 0;
    var events_1 = require("events");
    var ADD_LISTENER_METHODS = [
      "addListener",
      "on",
      "once",
      "prependListener",
      "prependOnceListener"
    ];
    var AbstractAsyncHooksContextManager = class {
      /**
       * Binds a the certain context or the active one to the target function and then returns the target
       * @param context A context (span) to be bind to target
       * @param target a function or event emitter. When target or one of its callbacks is called,
       *  the provided context will be used as the active context for the duration of the call.
       */
      bind(context2, target) {
        if (target instanceof events_1.EventEmitter) {
          return this._bindEventEmitter(context2, target);
        }
        if (typeof target === "function") {
          return this._bindFunction(context2, target);
        }
        return target;
      }
      _bindFunction(context2, target) {
        const manager = this;
        const contextWrapper = function(...args) {
          return manager.with(context2, () => target.apply(this, args));
        };
        Object.defineProperty(contextWrapper, "length", {
          enumerable: false,
          configurable: true,
          writable: false,
          value: target.length
        });
        return contextWrapper;
      }
      /**
       * By default, EventEmitter call their callback with their context, which we do
       * not want, instead we will bind a specific context to all callbacks that
       * go through it.
       * @param context the context we want to bind
       * @param ee EventEmitter an instance of EventEmitter to patch
       */
      _bindEventEmitter(context2, ee2) {
        const map4 = this._getPatchMap(ee2);
        if (map4 !== void 0)
          return ee2;
        this._createPatchMap(ee2);
        ADD_LISTENER_METHODS.forEach((methodName) => {
          if (ee2[methodName] === void 0)
            return;
          ee2[methodName] = this._patchAddListener(ee2, ee2[methodName], context2);
        });
        if (typeof ee2.removeListener === "function") {
          ee2.removeListener = this._patchRemoveListener(ee2, ee2.removeListener);
        }
        if (typeof ee2.off === "function") {
          ee2.off = this._patchRemoveListener(ee2, ee2.off);
        }
        if (typeof ee2.removeAllListeners === "function") {
          ee2.removeAllListeners = this._patchRemoveAllListeners(ee2, ee2.removeAllListeners);
        }
        return ee2;
      }
      /**
       * Patch methods that remove a given listener so that we match the "patched"
       * version of that listener (the one that propagate context).
       * @param ee EventEmitter instance
       * @param original reference to the patched method
       */
      _patchRemoveListener(ee2, original) {
        const contextManager = this;
        return function(event, listener) {
          const events = contextManager._getPatchMap(ee2)?.[event];
          if (events === void 0) {
            return original.call(this, event, listener);
          }
          const patchedListener = events.get(listener);
          return original.call(this, event, patchedListener || listener);
        };
      }
      /**
       * Patch methods that remove all listeners so we remove our
       * internal references for a given event.
       * @param ee EventEmitter instance
       * @param original reference to the patched method
       */
      _patchRemoveAllListeners(ee2, original) {
        const contextManager = this;
        return function(event) {
          const map4 = contextManager._getPatchMap(ee2);
          if (map4 !== void 0) {
            if (arguments.length === 0) {
              contextManager._createPatchMap(ee2);
            } else if (map4[event] !== void 0) {
              delete map4[event];
            }
          }
          return original.apply(this, arguments);
        };
      }
      /**
       * Patch methods on an event emitter instance that can add listeners so we
       * can force them to propagate a given context.
       * @param ee EventEmitter instance
       * @param original reference to the patched method
       * @param [context] context to propagate when calling listeners
       */
      _patchAddListener(ee2, original, context2) {
        const contextManager = this;
        return function(event, listener) {
          if (contextManager._wrapped) {
            return original.call(this, event, listener);
          }
          let map4 = contextManager._getPatchMap(ee2);
          if (map4 === void 0) {
            map4 = contextManager._createPatchMap(ee2);
          }
          let listeners2 = map4[event];
          if (listeners2 === void 0) {
            listeners2 = /* @__PURE__ */ new WeakMap();
            map4[event] = listeners2;
          }
          const patchedListener = contextManager.bind(context2, listener);
          listeners2.set(listener, patchedListener);
          contextManager._wrapped = true;
          try {
            return original.call(this, event, patchedListener);
          } finally {
            contextManager._wrapped = false;
          }
        };
      }
      _createPatchMap(ee2) {
        const map4 = /* @__PURE__ */ Object.create(null);
        ee2[this._kOtListeners] = map4;
        return map4;
      }
      _getPatchMap(ee2) {
        return ee2[this._kOtListeners];
      }
      _kOtListeners = /* @__PURE__ */ Symbol("OtListeners");
      _wrapped = false;
    };
    exports2.AbstractAsyncHooksContextManager = AbstractAsyncHooksContextManager;
  }
});

