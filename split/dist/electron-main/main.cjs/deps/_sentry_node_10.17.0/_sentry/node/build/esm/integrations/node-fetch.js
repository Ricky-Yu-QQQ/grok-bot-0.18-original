// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/node-fetch.js
function getAbsoluteUrl2(origin, path19 = "/") {
  const url3 = `${origin}`;
  if (url3.endsWith("/") && path19.startsWith("/")) {
    return `${url3}${path19.slice(1)}`;
  }
  if (!url3.endsWith("/") && !path19.startsWith("/")) {
    return `${url3}/${path19.slice(1)}`;
  }
  return `${url3}${path19}`;
}
function _shouldInstrumentSpans(options, clientOptions = {}) {
  return typeof options.spans === "boolean" ? options.spans : !clientOptions.skipOpenTelemetrySetup && hasSpansEnabled(clientOptions);
}
function getConfigWithDefaults(options = {}) {
  const instrumentationConfig = {
    requireParentforSpans: false,
    ignoreRequestHook: (request3) => {
      const url3 = getAbsoluteUrl2(request3.origin, request3.path);
      const _ignoreOutgoingRequests = options.ignoreOutgoingRequests;
      const shouldIgnore = _ignoreOutgoingRequests && url3 && _ignoreOutgoingRequests(url3);
      return !!shouldIgnore;
    },
    startSpanHook: () => {
      return {
        [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: "auto.http.otel.node_fetch"
      };
    }
  };
  return instrumentationConfig;
}
var import_instrumentation_undici, INTEGRATION_NAME11, instrumentOtelNodeFetch, instrumentSentryNodeFetch, _nativeNodeFetchIntegration, nativeNodeFetchIntegration;
var init_node_fetch = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/node-fetch.js"() {
    import_instrumentation_undici = __toESM(require_src11(), 1);
    init_esm22();
    init_esm25();
    INTEGRATION_NAME11 = "NodeFetch";
    instrumentOtelNodeFetch = generateInstrumentOnce(
      INTEGRATION_NAME11,
      import_instrumentation_undici.UndiciInstrumentation,
      (options) => {
        return getConfigWithDefaults(options);
      }
    );
    instrumentSentryNodeFetch = generateInstrumentOnce(
      `${INTEGRATION_NAME11}.sentry`,
      SentryNodeFetchInstrumentation,
      (options) => {
        return options;
      }
    );
    _nativeNodeFetchIntegration = ((options = {}) => {
      return {
        name: "NodeFetch",
        setupOnce() {
          const instrumentSpans = _shouldInstrumentSpans(options, getClient()?.getOptions());
          if (instrumentSpans) {
            instrumentOtelNodeFetch(options);
          }
          instrumentSentryNodeFetch(options);
        }
      };
    });
    nativeNodeFetchIntegration = defineIntegration(_nativeNodeFetchIntegration);
  }
});

