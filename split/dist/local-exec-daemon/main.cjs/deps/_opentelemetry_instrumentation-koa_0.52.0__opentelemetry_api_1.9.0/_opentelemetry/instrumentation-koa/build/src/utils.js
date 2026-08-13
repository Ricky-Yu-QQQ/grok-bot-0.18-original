// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-koa@0.52.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-koa/build/src/utils.js
var require_utils20 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-koa@0.52.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-koa/build/src/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isLayerIgnored = exports2.getMiddlewareMetadata = void 0;
    var types_1 = require_types4();
    var AttributeNames_1 = require_AttributeNames7();
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var getMiddlewareMetadata = (context2, layer, isRouter, layerPath) => {
      if (isRouter) {
        return {
          attributes: {
            [AttributeNames_1.AttributeNames.KOA_NAME]: layerPath?.toString(),
            [AttributeNames_1.AttributeNames.KOA_TYPE]: types_1.KoaLayerType.ROUTER,
            [semantic_conventions_1.SEMATTRS_HTTP_ROUTE]: layerPath?.toString()
          },
          name: context2._matchedRouteName || `router - ${layerPath}`
        };
      } else {
        return {
          attributes: {
            [AttributeNames_1.AttributeNames.KOA_NAME]: layer.name ?? "middleware",
            [AttributeNames_1.AttributeNames.KOA_TYPE]: types_1.KoaLayerType.MIDDLEWARE
          },
          name: `middleware - ${layer.name}`
        };
      }
    };
    exports2.getMiddlewareMetadata = getMiddlewareMetadata;
    var isLayerIgnored = (type2, config5) => {
      return !!(Array.isArray(config5?.ignoreLayersType) && config5?.ignoreLayersType?.includes(type2));
    };
    exports2.isLayerIgnored = isLayerIgnored;
  }
});

