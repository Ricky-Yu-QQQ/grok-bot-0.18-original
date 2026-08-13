// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/integrations/linkederrors.js
var DEFAULT_KEY, DEFAULT_LIMIT, INTEGRATION_NAME3, _linkedErrorsIntegration, linkedErrorsIntegration;
var init_linkederrors = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/integrations/linkederrors.js"() {
    init_integration();
    init_aggregate_errors();
    init_eventbuilder();
    DEFAULT_KEY = "cause";
    DEFAULT_LIMIT = 5;
    INTEGRATION_NAME3 = "LinkedErrors";
    _linkedErrorsIntegration = ((options = {}) => {
      const limit = options.limit || DEFAULT_LIMIT;
      const key = options.key || DEFAULT_KEY;
      return {
        name: INTEGRATION_NAME3,
        preprocessEvent(event, hint, client) {
          const options2 = client.getOptions();
          applyAggregateErrorsToEvent(exceptionFromError, options2.stackParser, key, limit, event, hint);
        }
      };
    });
    linkedErrorsIntegration = defineIntegration(_linkedErrorsIntegration);
  }
});

