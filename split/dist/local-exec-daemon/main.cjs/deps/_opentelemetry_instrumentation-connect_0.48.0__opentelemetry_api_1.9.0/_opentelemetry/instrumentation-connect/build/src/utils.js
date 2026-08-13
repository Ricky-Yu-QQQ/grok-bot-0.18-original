// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-connect@0.48.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-connect/build/src/utils.js
var require_utils21 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-connect@0.48.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-connect/build/src/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generateRoute = exports2.replaceCurrentStackRoute = exports2.addNewStackLayer = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var internal_types_1 = require_internal_types9();
    var addNewStackLayer = (request2) => {
      if (Array.isArray(request2[internal_types_1._LAYERS_STORE_PROPERTY]) === false) {
        Object.defineProperty(request2, internal_types_1._LAYERS_STORE_PROPERTY, {
          enumerable: false,
          value: []
        });
      }
      request2[internal_types_1._LAYERS_STORE_PROPERTY].push("/");
      const stackLength = request2[internal_types_1._LAYERS_STORE_PROPERTY].length;
      return () => {
        if (stackLength === request2[internal_types_1._LAYERS_STORE_PROPERTY].length) {
          request2[internal_types_1._LAYERS_STORE_PROPERTY].pop();
        } else {
          api_1.diag.warn("Connect: Trying to pop the stack multiple time");
        }
      };
    };
    exports2.addNewStackLayer = addNewStackLayer;
    var replaceCurrentStackRoute = (request2, newRoute) => {
      if (newRoute) {
        request2[internal_types_1._LAYERS_STORE_PROPERTY].splice(-1, 1, newRoute);
      }
    };
    exports2.replaceCurrentStackRoute = replaceCurrentStackRoute;
    var generateRoute = (request2) => {
      return request2[internal_types_1._LAYERS_STORE_PROPERTY].reduce((acc, sub) => acc.replace(/\/+$/, "") + sub);
    };
    exports2.generateRoute = generateRoute;
  }
});

