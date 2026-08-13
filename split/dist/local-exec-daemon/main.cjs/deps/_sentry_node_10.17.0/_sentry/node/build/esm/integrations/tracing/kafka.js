// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/kafka.js
var import_instrumentation_kafkajs = __toESM(require_src15(), 1);
var INTEGRATION_NAME26 = "Kafka";
var instrumentKafka = generateInstrumentOnce(
  INTEGRATION_NAME26,
  () => new import_instrumentation_kafkajs.KafkaJsInstrumentation({
    consumerHook(span) {
      addOriginToSpan2(span, "auto.kafkajs.otel.consumer");
    },
    producerHook(span) {
      addOriginToSpan2(span, "auto.kafkajs.otel.producer");
    }
  })
);
var _kafkaIntegration = (() => {
  return {
    name: INTEGRATION_NAME26,
    setupOnce() {
      instrumentKafka();
    }
  };
});
var kafkaIntegration = defineIntegration(_kafkaIntegration);

