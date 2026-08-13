// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/lrumemoizer.js
var import_instrumentation_lru_memoizer = __toESM(require_src16(), 1);
var INTEGRATION_NAME27 = "LruMemoizer";
var instrumentLruMemoizer = generateInstrumentOnce(INTEGRATION_NAME27, () => new import_instrumentation_lru_memoizer.LruMemoizerInstrumentation());
var _lruMemoizerIntegration = (() => {
  return {
    name: INTEGRATION_NAME27,
    setupOnce() {
      instrumentLruMemoizer();
    }
  };
});
var lruMemoizerIntegration = defineIntegration(_lruMemoizerIntegration);

