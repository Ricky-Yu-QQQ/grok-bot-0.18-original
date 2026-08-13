// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/hono/instrumentation.js
init_esm();
var import_instrumentation11 = __toESM(require_src6(), 1);
var PACKAGE_NAME3 = "@sentry/instrumentation-hono";
var PACKAGE_VERSION3 = "0.0.1";
var HonoInstrumentation = class extends import_instrumentation11.InstrumentationBase {
  constructor(config5 = {}) {
    super(PACKAGE_NAME3, PACKAGE_VERSION3, config5);
  }
  /**
   * Initialize the instrumentation.
   */
  init() {
    return [
      new import_instrumentation11.InstrumentationNodeModuleDefinition("hono", [">=4.0.0 <5"], (moduleExports) => this._patch(moduleExports))
    ];
  }
  /**
   * Patches the module exports to instrument Hono.
   */
  _patch(moduleExports) {
    const instrumentation = this;
    class WrappedHono extends moduleExports.Hono {
      constructor(...args) {
        super(...args);
        instrumentation._wrap(this, "get", instrumentation._patchHandler());
        instrumentation._wrap(this, "post", instrumentation._patchHandler());
        instrumentation._wrap(this, "put", instrumentation._patchHandler());
        instrumentation._wrap(this, "delete", instrumentation._patchHandler());
        instrumentation._wrap(this, "options", instrumentation._patchHandler());
        instrumentation._wrap(this, "patch", instrumentation._patchHandler());
        instrumentation._wrap(this, "all", instrumentation._patchHandler());
        instrumentation._wrap(this, "on", instrumentation._patchOnHandler());
        instrumentation._wrap(this, "use", instrumentation._patchMiddlewareHandler());
      }
    }
    try {
      moduleExports.Hono = WrappedHono;
    } catch {
      return { ...moduleExports, Hono: WrappedHono };
    }
    return moduleExports;
  }
  /**
   * Patches the route handler to instrument it.
   */
  _patchHandler() {
    const instrumentation = this;
    return function(original) {
      return function wrappedHandler(...args) {
        if (typeof args[0] === "string") {
          const path13 = args[0];
          if (args.length === 1) {
            return original.apply(this, [path13]);
          }
          const handlers2 = args.slice(1);
          return original.apply(this, [
            path13,
            ...handlers2.map((handler) => instrumentation._wrapHandler(handler))
          ]);
        }
        return original.apply(
          this,
          args.map((handler) => instrumentation._wrapHandler(handler))
        );
      };
    };
  }
  /**
   * Patches the 'on' handler to instrument it.
   */
  _patchOnHandler() {
    const instrumentation = this;
    return function(original) {
      return function wrappedHandler(...args) {
        const handlers2 = args.slice(2);
        return original.apply(this, [
          ...args.slice(0, 2),
          ...handlers2.map((handler) => instrumentation._wrapHandler(handler))
        ]);
      };
    };
  }
  /**
   * Patches the middleware handler to instrument it.
   */
  _patchMiddlewareHandler() {
    const instrumentation = this;
    return function(original) {
      return function wrappedHandler(...args) {
        if (typeof args[0] === "string") {
          const path13 = args[0];
          if (args.length === 1) {
            return original.apply(this, [path13]);
          }
          const handlers2 = args.slice(1);
          return original.apply(this, [
            path13,
            ...handlers2.map((handler) => instrumentation._wrapHandler(handler))
          ]);
        }
        return original.apply(
          this,
          args.map((handler) => instrumentation._wrapHandler(handler))
        );
      };
    };
  }
  /**
   * Wraps a handler or middleware handler to apply instrumentation.
   */
  _wrapHandler(handler) {
    const instrumentation = this;
    return function(c, next) {
      if (!instrumentation.isEnabled()) {
        return handler.apply(this, [c, next]);
      }
      const path13 = c.req.path;
      const span = instrumentation.tracer.startSpan(path13);
      return context.with(trace.setSpan(context.active(), span), () => {
        return instrumentation._safeExecute(
          () => {
            const result = handler.apply(this, [c, next]);
            if (isThenable(result)) {
              return result.then((result2) => {
                const type2 = instrumentation._determineHandlerType(result2);
                span.setAttributes({
                  [AttributeNames2.HONO_TYPE]: type2,
                  [AttributeNames2.HONO_NAME]: type2 === HonoTypes.REQUEST_HANDLER ? path13 : handler.name || "anonymous"
                });
                instrumentation.getConfig().responseHook?.(span);
                return result2;
              });
            } else {
              const type2 = instrumentation._determineHandlerType(result);
              span.setAttributes({
                [AttributeNames2.HONO_TYPE]: type2,
                [AttributeNames2.HONO_NAME]: type2 === HonoTypes.REQUEST_HANDLER ? path13 : handler.name || "anonymous"
              });
              instrumentation.getConfig().responseHook?.(span);
              return result;
            }
          },
          () => span.end(),
          (error4) => {
            instrumentation._handleError(span, error4);
            span.end();
          }
        );
      });
    };
  }
  /**
   * Safely executes a function and handles errors.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  _safeExecute(execute, onSuccess, onFailure) {
    try {
      const result = execute();
      if (isThenable(result)) {
        result.then(
          () => onSuccess(),
          (error4) => onFailure(error4)
        );
      } else {
        onSuccess();
      }
      return result;
    } catch (error4) {
      onFailure(error4);
      throw error4;
    }
  }
  /**
   * Determines the handler type based on the result.
   * @param result
   * @private
   */
  _determineHandlerType(result) {
    return result === void 0 ? HonoTypes.MIDDLEWARE : HonoTypes.REQUEST_HANDLER;
  }
  /**
   * Handles errors by setting the span status and recording the exception.
   */
  _handleError(span, error4) {
    if (error4 instanceof Error) {
      span.setStatus({
        code: SpanStatusCode.ERROR,
        message: error4.message
      });
      span.recordException(error4);
    }
  }
};

