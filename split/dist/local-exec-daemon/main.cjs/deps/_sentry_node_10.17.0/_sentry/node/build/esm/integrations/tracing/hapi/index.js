// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/hapi/index.js
var import_instrumentation_hapi = __toESM(require_src28(), 1);
var INTEGRATION_NAME36 = "Hapi";
var instrumentHapi = generateInstrumentOnce(INTEGRATION_NAME36, () => new import_instrumentation_hapi.HapiInstrumentation());
var _hapiIntegration = (() => {
  return {
    name: INTEGRATION_NAME36,
    setupOnce() {
      instrumentHapi();
    }
  };
});
var hapiIntegration = defineIntegration(_hapiIntegration);

