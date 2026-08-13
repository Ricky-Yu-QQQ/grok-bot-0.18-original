// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/amqplib.js
var import_instrumentation_amqplib = __toESM(require_src33(), 1);
var INTEGRATION_NAME42 = "Amqplib";
var config3 = {
  consumeEndHook: (span) => {
    addOriginToSpan2(span, "auto.amqplib.otel.consumer");
  },
  publishHook: (span) => {
    addOriginToSpan2(span, "auto.amqplib.otel.publisher");
  }
};
var instrumentAmqplib = generateInstrumentOnce(INTEGRATION_NAME42, () => new import_instrumentation_amqplib.AmqplibInstrumentation(config3));
var _amqplibIntegration = (() => {
  return {
    name: INTEGRATION_NAME42,
    setupOnce() {
      instrumentAmqplib();
    }
  };
});
var amqplibIntegration = defineIntegration(_amqplibIntegration);

