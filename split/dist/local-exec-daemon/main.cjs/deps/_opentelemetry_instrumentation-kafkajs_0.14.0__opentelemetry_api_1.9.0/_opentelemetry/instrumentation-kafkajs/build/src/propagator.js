// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-kafkajs@0.14.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-kafkajs/build/src/propagator.js
var require_propagator = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-kafkajs@0.14.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-kafkajs/build/src/propagator.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.bufferTextMapGetter = void 0;
    exports2.bufferTextMapGetter = {
      get(carrier, key) {
        if (!carrier) {
          return void 0;
        }
        const keys = Object.keys(carrier);
        for (const carrierKey of keys) {
          if (carrierKey === key || carrierKey.toLowerCase() === key) {
            return carrier[carrierKey]?.toString();
          }
        }
        return void 0;
      },
      keys(carrier) {
        return carrier ? Object.keys(carrier) : [];
      }
    };
  }
});

