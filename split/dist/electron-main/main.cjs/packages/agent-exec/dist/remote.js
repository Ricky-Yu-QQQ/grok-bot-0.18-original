// ../packages/agent-exec/dist/remote.js
var __awaiter6, __addDisposableResource, __disposeResources, __asyncValues2, __await3, __asyncGenerator3, logger2, hookAdditionalContextDelivered, ExecutorResource, StreamExecutorResource;
var init_remote = __esm({
  "../packages/agent-exec/dist/remote.js"() {
    "use strict";
    init_dist();
    init_dist2();
    init_exec_pb();
    init_dist3();
    __awaiter6 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve14) {
          resolve14(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve14, reject3) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject3(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject3(e);
          }
        }
        function step(result) {
          result.done ? resolve14(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    __addDisposableResource = function(env, value, async) {
      if (value !== null && value !== void 0) {
        if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
        var dispose, inner;
        if (async) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dispose = value[Symbol.asyncDispose];
        }
        if (dispose === void 0) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dispose = value[Symbol.dispose];
          if (async) inner = dispose;
        }
        if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
        if (inner) dispose = function() {
          try {
            inner.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
        env.stack.push({ value, dispose, async });
      } else if (async) {
        env.stack.push({ async: true });
      }
      return value;
    };
    __disposeResources = /* @__PURE__ */ (function(SuppressedError2) {
      return function(env) {
        function fail(e) {
          env.error = env.hasError ? new SuppressedError2(e, env.error, "An error was suppressed during disposal.") : e;
          env.hasError = true;
        }
        var r, s3 = 0;
        function next() {
          while (r = env.stack.pop()) {
            try {
              if (!r.async && s3 === 1) return s3 = 0, env.stack.push(r), Promise.resolve().then(next);
              if (r.dispose) {
                var result = r.dispose.call(r.value);
                if (r.async) return s3 |= 2, Promise.resolve(result).then(next, function(e) {
                  fail(e);
                  return next();
                });
              } else s3 |= 1;
            } catch (e) {
              fail(e);
            }
          }
          if (s3 === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
          if (env.hasError) throw env.error;
        }
        return next();
      };
    })(typeof SuppressedError === "function" ? SuppressedError : function(error6, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error6, e.suppressed = suppressed, e;
    });
    __asyncValues2 = function(o) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var m2 = o[Symbol.asyncIterator], i;
      return m2 ? m2.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
        return this;
      }, i);
      function verb(n) {
        i[n] = o[n] && function(v2) {
          return new Promise(function(resolve14, reject3) {
            v2 = o[n](v2), settle(resolve14, reject3, v2.done, v2.value);
          });
        };
      }
      function settle(resolve14, reject3, d, v2) {
        Promise.resolve(v2).then(function(v3) {
          resolve14({ value: v3, done: d });
        }, reject3);
      }
    };
    __await3 = function(v2) {
      return this instanceof __await3 ? (this.v = v2, this) : new __await3(v2);
    };
    __asyncGenerator3 = function(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g2 = generator.apply(thisArg, _arguments || []), i, q2 = [];
      return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
        return this;
      }, i;
      function awaitReturn(f2) {
        return function(v2) {
          return Promise.resolve(v2).then(f2, reject3);
        };
      }
      function verb(n, f2) {
        if (g2[n]) {
          i[n] = function(v2) {
            return new Promise(function(a, b2) {
              q2.push([n, v2, a, b2]) > 1 || resume(n, v2);
            });
          };
          if (f2) i[n] = f2(i[n]);
        }
      }
      function resume(n, v2) {
        try {
          step(g2[n](v2));
        } catch (e) {
          settle(q2[0][3], e);
        }
      }
      function step(r) {
        r.value instanceof __await3 ? Promise.resolve(r.value.v).then(fulfill, reject3) : settle(q2[0][2], r);
      }
      function fulfill(value) {
        resume("next", value);
      }
      function reject3(value) {
        resume("throw", value);
      }
      function settle(f2, v2) {
        if (f2(v2), q2.shift(), q2.length) resume(q2[0][0], q2[0][1]);
      }
    };
    logger2 = createLogger("ExecutorResource");
    hookAdditionalContextDelivered = createCounter("agent_exec.hook_additional_context.delivered", {
      description: "Hook additional_context carriers drained into the caller collector",
      labelNames: ["hook_event_name"]
    });
    ExecutorResource = class {
      constructor(execManager, serializeArgs, deserializeResult) {
        this.execManager = execManager;
        this.serializeArgs = serializeArgs;
        this.deserializeResult = deserializeResult;
      }
      execute(parentCtx, args, options) {
        return __awaiter6(this, void 0, void 0, function* () {
          const env_1 = { stack: [], error: void 0, hasError: false };
          try {
            const span = __addDisposableResource(env_1, createSpan(parentCtx.withName("ExecutorResource.execute")), false);
            const ctx = span.ctx;
            if ((options === null || options === void 0 ? void 0 : options.execId) !== void 0) {
              span.span.setAttribute("exec.id", options.execId);
            }
            const spanContextData = getSpanContextData(ctx);
            const spanContext = spanContextData ? new SpanContext(spanContextData) : void 0;
            const messageStream = this.execManager.createExecInstance(ctx, (id) => {
              const serialized = this.serializeArgs(id, args);
              return new ExecServerMessage({
                id: serialized.id,
                message: serialized.message,
                execId: options === null || options === void 0 ? void 0 : options.execId,
                spanContext,
                acceptHookAdditionalContexts: (options === null || options === void 0 ? void 0 : options.hookContextCollector) !== void 0
              });
            });
            const withFirstItem = yield getFirstItem(messageStream);
            if (withFirstItem === void 0) {
              throw new Error("No exec result");
            }
            let { firstItem: result, rest } = withFirstItem;
            const pushHookContexts = (message) => {
              if ((options === null || options === void 0 ? void 0 : options.hookContextCollector) !== void 0 && message.hookAdditionalContexts.length > 0) {
                options.hookContextCollector.push(...message.hookAdditionalContexts);
                for (const carrier of message.hookAdditionalContexts) {
                  hookAdditionalContextDelivered.increment(ctx, 1, {
                    hook_event_name: carrier.hookEventName
                  });
                }
              }
            };
            pushHookContexts(result);
            let resultValue = this.deserializeResult(result);
            while (resultValue === void 0) {
              const next = yield getFirstItem(rest);
              if (next === void 0) {
                throw new Error("No result value");
              }
              result = next.firstItem;
              rest = next.rest;
              pushHookContexts(result);
              resultValue = this.deserializeResult(result);
            }
            void (() => __awaiter6(this, void 0, void 0, function* () {
              var _a4, e_2, _b2, _c2;
              try {
                try {
                  for (var _d = true, rest_1 = __asyncValues2(rest), rest_1_1; rest_1_1 = yield rest_1.next(), _a4 = rest_1_1.done, !_a4; _d = true) {
                    _c2 = rest_1_1.value;
                    _d = false;
                    const message = _c2;
                    pushHookContexts(message);
                  }
                } catch (e_2_1) {
                  e_2 = { error: e_2_1 };
                } finally {
                  try {
                    if (!_d && !_a4 && (_b2 = rest_1.return)) yield _b2.call(rest_1);
                  } finally {
                    if (e_2) throw e_2.error;
                  }
                }
              } catch (error6) {
                logger2.info(ctx, "Ignoring exec stream shutdown during detached drain", { error: error6 });
              }
            }))().catch(() => {
            });
            return resultValue;
          } catch (e_1) {
            env_1.error = e_1;
            env_1.hasError = true;
          } finally {
            __disposeResources(env_1);
          }
        });
      }
    };
    StreamExecutorResource = class {
      constructor(execManager, serializeArgs, deserializeStream) {
        this.execManager = execManager;
        this.serializeArgs = serializeArgs;
        this.deserializeStream = deserializeStream;
      }
      execute(parentCtx, args, options) {
        return __asyncGenerator3(this, arguments, function* execute_1() {
          var _a4, e_3, _b2, _c2;
          const env_2 = { stack: [], error: void 0, hasError: false };
          try {
            const span = __addDisposableResource(env_2, createSpan(parentCtx.withName("StreamExecutorResource.execute")), false);
            const ctx = span.ctx;
            const spanContextData = getSpanContextData(ctx);
            const spanContext = spanContextData ? new SpanContext(spanContextData) : void 0;
            const messageStream = this.execManager.createExecInstance(ctx, (id) => {
              const serialized = this.serializeArgs(id, args);
              return new ExecServerMessage({
                id: serialized.id,
                message: serialized.message,
                execId: options === null || options === void 0 ? void 0 : options.execId,
                spanContext,
                acceptHookAdditionalContexts: (options === null || options === void 0 ? void 0 : options.hookContextCollector) !== void 0 || (options === null || options === void 0 ? void 0 : options.deliverAgentStoreConflictNotices) === true
              });
            });
            try {
              for (var _d = true, messageStream_1 = __asyncValues2(messageStream), messageStream_1_1; messageStream_1_1 = yield __await3(messageStream_1.next()), _a4 = messageStream_1_1.done, !_a4; _d = true) {
                _c2 = messageStream_1_1.value;
                _d = false;
                const message = _c2;
                if ((options === null || options === void 0 ? void 0 : options.hookContextCollector) !== void 0 && message.hookAdditionalContexts.length > 0) {
                  options.hookContextCollector.push(...message.hookAdditionalContexts);
                }
                const streamValue = this.deserializeStream(message);
                if (streamValue !== void 0) {
                  yield yield __await3(streamValue);
                }
              }
            } catch (e_3_1) {
              e_3 = { error: e_3_1 };
            } finally {
              try {
                if (!_d && !_a4 && (_b2 = messageStream_1.return)) yield __await3(_b2.call(messageStream_1));
              } finally {
                if (e_3) throw e_3.error;
              }
            }
          } catch (e_4) {
            env_2.error = e_4;
            env_2.hasError = true;
          } finally {
            __disposeResources(env_2);
          }
        });
      }
    };
  }
});

