// ../packages/utils/dist/replayable-async-iterable.js
var __awaiter17, __asyncValues5, __await5, __asyncGenerator5, ReplayableAsyncIterable;
var init_replayable_async_iterable = __esm({
  "../packages/utils/dist/replayable-async-iterable.js"() {
    "use strict";
    __awaiter17 = function(thisArg, _arguments, P2, generator) {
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
    __asyncValues5 = function(o) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var m2 = o[Symbol.asyncIterator], i;
      return m2 ? m2.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
        return this;
      }, i);
      function verb(n) {
        i[n] = o[n] && function(v2) {
          return new Promise(function(resolve30, reject2) {
            v2 = o[n](v2), settle(resolve30, reject2, v2.done, v2.value);
          });
        };
      }
      function settle(resolve30, reject2, d, v2) {
        Promise.resolve(v2).then(function(v3) {
          resolve30({ value: v3, done: d });
        }, reject2);
      }
    };
    __await5 = function(v2) {
      return this instanceof __await5 ? (this.v = v2, this) : new __await5(v2);
    };
    __asyncGenerator5 = function(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g2 = generator.apply(thisArg, _arguments || []), i, q2 = [];
      return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
        return this;
      }, i;
      function awaitReturn(f2) {
        return function(v2) {
          return Promise.resolve(v2).then(f2, reject2);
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
        r.value instanceof __await5 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle(q2[0][2], r);
      }
      function fulfill(value) {
        resume("next", value);
      }
      function reject2(value) {
        resume("throw", value);
      }
      function settle(f2, v2) {
        if (f2(v2), q2.shift(), q2.length) resume(q2[0][0], q2[0][1]);
      }
    };
    ReplayableAsyncIterable = class {
      constructor(source) {
        this.buffer = [];
        this.closed = false;
        this.waiters = [];
        void this.consume(source);
      }
      consume(source) {
        return __awaiter17(this, void 0, void 0, function* () {
          var _a21, source_1, source_1_1;
          var _b2, e_1, _c2, _d;
          try {
            try {
              for (_a21 = true, source_1 = __asyncValues5(source); source_1_1 = yield source_1.next(), _b2 = source_1_1.done, !_b2; _a21 = true) {
                _d = source_1_1.value;
                _a21 = false;
                const value = _d;
                this.buffer.push(value);
                const toNotify = this.waiters;
                this.waiters = [];
                for (const waiter of toNotify) {
                  waiter();
                }
              }
            } catch (e_1_1) {
              e_1 = { error: e_1_1 };
            } finally {
              try {
                if (!_a21 && !_b2 && (_c2 = source_1.return)) yield _c2.call(source_1);
              } finally {
                if (e_1) throw e_1.error;
              }
            }
          } catch (e) {
            this.error = e instanceof Error ? e : new Error(String(e));
          } finally {
            this.closed = true;
            const toNotify = this.waiters;
            this.waiters = [];
            for (const waiter of toNotify) {
              waiter();
            }
          }
        });
      }
      [Symbol.asyncIterator]() {
        return __asyncGenerator5(this, arguments, function* _a21() {
          let index = 0;
          while (true) {
            while (index < this.buffer.length) {
              yield yield __await5(this.buffer[index]);
              index++;
            }
            if (this.closed) {
              if (this.error !== void 0) {
                throw this.error;
              }
              return yield __await5(void 0);
            }
            yield __await5(new Promise((resolve30) => {
              this.waiters.push(resolve30);
            }));
          }
        });
      }
    };
  }
});

