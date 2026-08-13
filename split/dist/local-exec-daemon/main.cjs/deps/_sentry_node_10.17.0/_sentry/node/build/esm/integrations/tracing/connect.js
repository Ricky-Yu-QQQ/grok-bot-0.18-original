// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/connect.js
var import_instrumentation_connect = __toESM(require_src30(), 1);
var INTEGRATION_NAME39 = "Connect";
var instrumentConnect = generateInstrumentOnce(INTEGRATION_NAME39, () => new import_instrumentation_connect.ConnectInstrumentation());
var _connectIntegration = (() => {
  return {
    name: INTEGRATION_NAME39,
    setupOnce() {
      instrumentConnect();
    }
  };
});
var connectIntegration = defineIntegration(_connectIntegration);

