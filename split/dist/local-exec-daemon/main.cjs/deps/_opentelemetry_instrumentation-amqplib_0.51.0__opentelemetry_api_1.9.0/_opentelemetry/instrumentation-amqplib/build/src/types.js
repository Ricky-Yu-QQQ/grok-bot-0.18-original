// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/types.js
var require_types5 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/types.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.DEFAULT_CONFIG = exports2.EndOperation = void 0;
    var EndOperation;
    (function(EndOperation2) {
      EndOperation2["AutoAck"] = "auto ack";
      EndOperation2["Ack"] = "ack";
      EndOperation2["AckAll"] = "ackAll";
      EndOperation2["Reject"] = "reject";
      EndOperation2["Nack"] = "nack";
      EndOperation2["NackAll"] = "nackAll";
      EndOperation2["ChannelClosed"] = "channel closed";
      EndOperation2["ChannelError"] = "channel error";
      EndOperation2["InstrumentationTimeout"] = "instrumentation timeout";
    })(EndOperation = exports2.EndOperation || (exports2.EndOperation = {}));
    exports2.DEFAULT_CONFIG = {
      consumeTimeoutMs: 1e3 * 60,
      useLinksForConsume: false
    };
  }
});

