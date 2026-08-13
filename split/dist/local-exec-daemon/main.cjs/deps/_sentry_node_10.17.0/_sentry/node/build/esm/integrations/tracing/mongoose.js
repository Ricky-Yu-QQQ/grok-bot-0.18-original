// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/mongoose.js
var import_instrumentation_mongoose = __toESM(require_src18(), 1);
var INTEGRATION_NAME29 = "Mongoose";
var instrumentMongoose = generateInstrumentOnce(
  INTEGRATION_NAME29,
  () => new import_instrumentation_mongoose.MongooseInstrumentation({
    responseHook(span) {
      addOriginToSpan2(span, "auto.db.otel.mongoose");
    }
  })
);
var _mongooseIntegration = (() => {
  return {
    name: INTEGRATION_NAME29,
    setupOnce() {
      instrumentMongoose();
    }
  };
});
var mongooseIntegration = defineIntegration(_mongooseIntegration);

