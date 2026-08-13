// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/node-fetch.js
var import_instrumentation_undici = __toESM(require_src12(), 1);
var INTEGRATION_NAME22 = "NodeFetch";
var instrumentOtelNodeFetch = generateInstrumentOnce(
  INTEGRATION_NAME22,
  import_instrumentation_undici.UndiciInstrumentation,
  (options) => {
    return getConfigWithDefaults2(options);
  }
);
var instrumentSentryNodeFetch2 = generateInstrumentOnce(
  `${INTEGRATION_NAME22}.sentry`,
  SentryNodeFetchInstrumentation,
  (options) => {
    return options;
  }
);
var _nativeNodeFetchIntegration2 = ((options = {}) => {
  return {
    name: "NodeFetch",
    setupOnce() {
      const instrumentSpans = _shouldInstrumentSpans(options, getClient()?.getOptions());
      if (instrumentSpans) {
        instrumentOtelNodeFetch(options);
      }
      instrumentSentryNodeFetch2(options);
    }
  };
});
var nativeNodeFetchIntegration2 = defineIntegration(_nativeNodeFetchIntegration2);
function getAbsoluteUrl3(origin, path13 = "/") {
  const url3 = `${origin}`;
  if (url3.endsWith("/") && path13.startsWith("/")) {
    return `${url3}${path13.slice(1)}`;
  }
  if (!url3.endsWith("/") && !path13.startsWith("/")) {
    return `${url3}/${path13.slice(1)}`;
  }
  return `${url3}${path13}`;
}
function _shouldInstrumentSpans(options, clientOptions = {}) {
  return typeof options.spans === "boolean" ? options.spans : !clientOptions.skipOpenTelemetrySetup && hasSpansEnabled(clientOptions);
}
function getConfigWithDefaults2(options = {}) {
  const instrumentationConfig = {
    requireParentforSpans: false,
    ignoreRequestHook: (request2) => {
      const url3 = getAbsoluteUrl3(request2.origin, request2.path);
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

