// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-express@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-express/build/src/instrumentation.js
var require_instrumentation3 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-express@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-express/build/src/instrumentation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ExpressInstrumentation = void 0;
    var core_1 = require_src8();
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var ExpressLayerType_1 = require_ExpressLayerType();
    var AttributeNames_1 = require_AttributeNames2();
    var utils_1 = require_utils9();
    var version_1 = require_version6();
    var instrumentation_1 = require_src6();
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var internal_types_1 = require_internal_types2();
    var ExpressInstrumentation2 = class extends instrumentation_1.InstrumentationBase {
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, config5);
      }
      init() {
        return [
          new instrumentation_1.InstrumentationNodeModuleDefinition("express", [">=4.0.0 <6"], (moduleExports) => {
            const isExpressWithRouterPrototype = typeof moduleExports?.Router?.prototype?.route === "function";
            const routerProto = isExpressWithRouterPrototype ? moduleExports.Router.prototype : moduleExports.Router;
            if ((0, instrumentation_1.isWrapped)(routerProto.route)) {
              this._unwrap(routerProto, "route");
            }
            this._wrap(routerProto, "route", this._getRoutePatch());
            if ((0, instrumentation_1.isWrapped)(routerProto.use)) {
              this._unwrap(routerProto, "use");
            }
            this._wrap(routerProto, "use", this._getRouterUsePatch());
            if ((0, instrumentation_1.isWrapped)(moduleExports.application.use)) {
              this._unwrap(moduleExports.application, "use");
            }
            this._wrap(
              moduleExports.application,
              "use",
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              this._getAppUsePatch(isExpressWithRouterPrototype)
            );
            return moduleExports;
          }, (moduleExports) => {
            if (moduleExports === void 0)
              return;
            const isExpressWithRouterPrototype = typeof moduleExports?.Router?.prototype?.route === "function";
            const routerProto = isExpressWithRouterPrototype ? moduleExports.Router.prototype : moduleExports.Router;
            this._unwrap(routerProto, "route");
            this._unwrap(routerProto, "use");
            this._unwrap(moduleExports.application, "use");
          })
        ];
      }
      /**
       * Get the patch for Router.route function
       */
      _getRoutePatch() {
        const instrumentation = this;
        return function(original) {
          return function route_trace(...args) {
            const route = original.apply(this, args);
            const layer = this.stack[this.stack.length - 1];
            instrumentation._applyPatch(layer, (0, utils_1.getLayerPath)(args));
            return route;
          };
        };
      }
      /**
       * Get the patch for Router.use function
       */
      _getRouterUsePatch() {
        const instrumentation = this;
        return function(original) {
          return function use(...args) {
            const route = original.apply(this, args);
            const layer = this.stack[this.stack.length - 1];
            instrumentation._applyPatch(layer, (0, utils_1.getLayerPath)(args));
            return route;
          };
        };
      }
      /**
       * Get the patch for Application.use function
       */
      _getAppUsePatch(isExpressWithRouterPrototype) {
        const instrumentation = this;
        return function(original) {
          return function use(...args) {
            const router = isExpressWithRouterPrototype ? this.router : this._router;
            const route = original.apply(this, args);
            if (router) {
              const layer = router.stack[router.stack.length - 1];
              instrumentation._applyPatch(layer, (0, utils_1.getLayerPath)(args));
            }
            return route;
          };
        };
      }
      /** Patch each express layer to create span and propagate context */
      _applyPatch(layer, layerPath) {
        const instrumentation = this;
        if (layer[internal_types_1.kLayerPatched] === true)
          return;
        layer[internal_types_1.kLayerPatched] = true;
        this._wrap(layer, "handle", (original) => {
          if (original.length === 4)
            return original;
          const patched = function(req, res) {
            const { isLayerPathStored } = (0, utils_1.storeLayerPath)(req, layerPath);
            const constructedRoute = (0, utils_1.getConstructedRoute)(req);
            const actualMatchedRoute = (0, utils_1.getActualMatchedRoute)(req);
            const attributes = {
              [semantic_conventions_1.ATTR_HTTP_ROUTE]: actualMatchedRoute
            };
            const metadata = (0, utils_1.getLayerMetadata)(constructedRoute, layer, layerPath);
            const type2 = metadata.attributes[AttributeNames_1.AttributeNames.EXPRESS_TYPE];
            const rpcMetadata = (0, core_1.getRPCMetadata)(api_1.context.active());
            if (rpcMetadata?.type === core_1.RPCType.HTTP) {
              rpcMetadata.route = actualMatchedRoute;
            }
            if ((0, utils_1.isLayerIgnored)(metadata.name, type2, instrumentation.getConfig())) {
              if (type2 === ExpressLayerType_1.ExpressLayerType.MIDDLEWARE) {
                req[internal_types_1._LAYERS_STORE_PROPERTY].pop();
              }
              return original.apply(this, arguments);
            }
            if (api_1.trace.getSpan(api_1.context.active()) === void 0) {
              return original.apply(this, arguments);
            }
            const spanName = instrumentation._getSpanName({
              request: req,
              layerType: type2,
              route: constructedRoute
            }, metadata.name);
            const span = instrumentation.tracer.startSpan(spanName, {
              attributes: Object.assign(attributes, metadata.attributes)
            });
            const parentContext = api_1.context.active();
            let currentContext = api_1.trace.setSpan(parentContext, span);
            const { requestHook: requestHook2 } = instrumentation.getConfig();
            if (requestHook2) {
              (0, instrumentation_1.safeExecuteInTheMiddle)(() => requestHook2(span, {
                request: req,
                layerType: type2,
                route: constructedRoute
              }), (e) => {
                if (e) {
                  api_1.diag.error("express instrumentation: request hook failed", e);
                }
              }, true);
            }
            let spanHasEnded = false;
            if (metadata.attributes[AttributeNames_1.AttributeNames.EXPRESS_TYPE] === ExpressLayerType_1.ExpressLayerType.ROUTER) {
              span.end();
              spanHasEnded = true;
              currentContext = parentContext;
            }
            const onResponseFinish = () => {
              if (spanHasEnded === false) {
                spanHasEnded = true;
                span.end();
              }
            };
            const args = Array.from(arguments);
            const callbackIdx = args.findIndex((arg) => typeof arg === "function");
            if (callbackIdx >= 0) {
              arguments[callbackIdx] = function() {
                const maybeError = arguments[0];
                const isError2 = ![void 0, null, "route", "router"].includes(maybeError);
                if (!spanHasEnded && isError2) {
                  const [error4, message] = (0, utils_1.asErrorAndMessage)(maybeError);
                  span.recordException(error4);
                  span.setStatus({
                    code: api_1.SpanStatusCode.ERROR,
                    message
                  });
                }
                if (spanHasEnded === false) {
                  spanHasEnded = true;
                  req.res?.removeListener("finish", onResponseFinish);
                  span.end();
                }
                if (!(req.route && isError2) && isLayerPathStored) {
                  req[internal_types_1._LAYERS_STORE_PROPERTY].pop();
                }
                const callback = args[callbackIdx];
                return api_1.context.bind(parentContext, callback).apply(this, arguments);
              };
            }
            try {
              return api_1.context.bind(currentContext, original).apply(this, arguments);
            } catch (anyError) {
              const [error4, message] = (0, utils_1.asErrorAndMessage)(anyError);
              span.recordException(error4);
              span.setStatus({
                code: api_1.SpanStatusCode.ERROR,
                message
              });
              throw anyError;
            } finally {
              if (!spanHasEnded) {
                res.once("finish", onResponseFinish);
              }
            }
          };
          for (const key in original) {
            Object.defineProperty(patched, key, {
              get() {
                return original[key];
              },
              set(value) {
                original[key] = value;
              }
            });
          }
          return patched;
        });
      }
      _getSpanName(info, defaultName) {
        const { spanNameHook: spanNameHook2 } = this.getConfig();
        if (!(spanNameHook2 instanceof Function)) {
          return defaultName;
        }
        try {
          return spanNameHook2(info, defaultName) ?? defaultName;
        } catch (err) {
          api_1.diag.error("express instrumentation: error calling span name rewrite hook", err);
          return defaultName;
        }
      }
    };
    exports2.ExpressInstrumentation = ExpressInstrumentation2;
  }
});

