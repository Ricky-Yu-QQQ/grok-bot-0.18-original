// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-lru-memoizer@0.49.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-lru-memoizer/build/src/instrumentation.js
var require_instrumentation6 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-lru-memoizer@0.49.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-lru-memoizer/build/src/instrumentation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.LruMemoizerInstrumentation = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var instrumentation_1 = require_src6();
    var version_1 = require_version9();
    var LruMemoizerInstrumentation2 = class extends instrumentation_1.InstrumentationBase {
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, config5);
      }
      init() {
        return [
          new instrumentation_1.InstrumentationNodeModuleDefinition(
            "lru-memoizer",
            [">=1.3 <3"],
            (moduleExports) => {
              const asyncMemoizer = function() {
                const origMemoizer = moduleExports.apply(this, arguments);
                return function() {
                  const modifiedArguments = [...arguments];
                  const origCallback = modifiedArguments.pop();
                  const callbackWithContext = typeof origCallback === "function" ? api_1.context.bind(api_1.context.active(), origCallback) : origCallback;
                  modifiedArguments.push(callbackWithContext);
                  return origMemoizer.apply(this, modifiedArguments);
                };
              };
              asyncMemoizer.sync = moduleExports.sync;
              return asyncMemoizer;
            },
            void 0
            // no need to disable as this instrumentation does not create any spans
          )
        ];
      }
    };
    exports2.LruMemoizerInstrumentation = LruMemoizerInstrumentation2;
  }
});

