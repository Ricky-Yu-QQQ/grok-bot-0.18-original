// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/promise-client.js
function createClient(service, transport) {
  return makeAnyClient(service, (method) => {
    switch (method.kind) {
      case MethodKind.Unary:
        return createUnaryFn(transport, service, method);
      case MethodKind.ServerStreaming:
        return createServerStreamingFn(transport, service, method);
      case MethodKind.ClientStreaming:
        return createClientStreamingFn(transport, service, method);
      case MethodKind.BiDiStreaming:
        return createBiDiStreamingFn(transport, service, method);
      default:
        return null;
    }
  });
}
function createPromiseClient(service, transport) {
  return createClient(service, transport);
}
function createUnaryFn(transport, service, method) {
  return async function(input, options2) {
    var _a21, _b2;
    const response = await transport.unary(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, input, options2 === null || options2 === void 0 ? void 0 : options2.contextValues);
    (_a21 = options2 === null || options2 === void 0 ? void 0 : options2.onHeader) === null || _a21 === void 0 ? void 0 : _a21.call(options2, response.header);
    (_b2 = options2 === null || options2 === void 0 ? void 0 : options2.onTrailer) === null || _b2 === void 0 ? void 0 : _b2.call(options2, response.trailer);
    return response.message;
  };
}
function createServerStreamingFn(transport, service, method) {
  return function(input, options2) {
    return handleStreamResponse(transport.stream(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, createAsyncIterable([input]), options2 === null || options2 === void 0 ? void 0 : options2.contextValues), options2);
  };
}
function createClientStreamingFn(transport, service, method) {
  return async function(request3, options2) {
    var _a21, e_1, _b2, _c2;
    var _d, _e2;
    const response = await transport.stream(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, request3, options2 === null || options2 === void 0 ? void 0 : options2.contextValues);
    (_d = options2 === null || options2 === void 0 ? void 0 : options2.onHeader) === null || _d === void 0 ? void 0 : _d.call(options2, response.header);
    let singleMessage;
    let count = 0;
    try {
      for (var _f = true, _g = __asyncValues2(response.message), _h; _h = await _g.next(), _a21 = _h.done, !_a21; _f = true) {
        _c2 = _h.value;
        _f = false;
        const message = _c2;
        singleMessage = message;
        count++;
      }
    } catch (e_1_1) {
      e_1 = { error: e_1_1 };
    } finally {
      try {
        if (!_f && !_a21 && (_b2 = _g.return)) await _b2.call(_g);
      } finally {
        if (e_1) throw e_1.error;
      }
    }
    if (!singleMessage) {
      throw new ConnectError("protocol error: missing response message", Code.Unimplemented);
    }
    if (count > 1) {
      throw new ConnectError("protocol error: received extra messages for client streaming method", Code.Unimplemented);
    }
    (_e2 = options2 === null || options2 === void 0 ? void 0 : options2.onTrailer) === null || _e2 === void 0 ? void 0 : _e2.call(options2, response.trailer);
    return singleMessage;
  };
}
function createBiDiStreamingFn(transport, service, method) {
  return function(request3, options2) {
    return handleStreamResponse(transport.stream(service, method, options2 === null || options2 === void 0 ? void 0 : options2.signal, options2 === null || options2 === void 0 ? void 0 : options2.timeoutMs, options2 === null || options2 === void 0 ? void 0 : options2.headers, request3, options2 === null || options2 === void 0 ? void 0 : options2.contextValues), options2);
  };
}
function handleStreamResponse(stream3, options2) {
  const it2 = (function() {
    return __asyncGenerator2(this, arguments, function* () {
      var _a21, _b2;
      const response = yield __await2(stream3);
      (_a21 = options2 === null || options2 === void 0 ? void 0 : options2.onHeader) === null || _a21 === void 0 ? void 0 : _a21.call(options2, response.header);
      yield __await2(yield* __asyncDelegator2(__asyncValues2(response.message)));
      (_b2 = options2 === null || options2 === void 0 ? void 0 : options2.onTrailer) === null || _b2 === void 0 ? void 0 : _b2.call(options2, response.trailer);
    });
  })()[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]: () => ({
      next: () => it2.next()
    })
  };
}
var __asyncValues2, __await2, __asyncDelegator2, __asyncGenerator2;
var init_promise_client = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/promise-client.js"() {
    init_esm();
    init_any_client();
    init_connect_error();
    init_code();
    init_async_iterable();
    __asyncValues2 = function(o) {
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
    __await2 = function(v2) {
      return this instanceof __await2 ? (this.v = v2, this) : new __await2(v2);
    };
    __asyncDelegator2 = function(o) {
      var i, p2;
      return i = {}, verb("next"), verb("throw", function(e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function() {
        return this;
      }, i;
      function verb(n, f2) {
        i[n] = o[n] ? function(v2) {
          return (p2 = !p2) ? { value: __await2(o[n](v2)), done: false } : f2 ? f2(v2) : v2;
        } : f2;
      }
    };
    __asyncGenerator2 = function(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g2 = generator.apply(thisArg, _arguments || []), i, q2 = [];
      return i = {}, verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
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
        r.value instanceof __await2 ? Promise.resolve(r.value.v).then(fulfill, reject2) : settle(q2[0][2], r);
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
  }
});

