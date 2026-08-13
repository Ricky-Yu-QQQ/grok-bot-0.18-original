// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/koa.js
var import_instrumentation_koa = __toESM(require_src29(), 1);
init_esm13();
var INTEGRATION_NAME38 = "Koa";
var instrumentKoa = generateInstrumentOnce(
  INTEGRATION_NAME38,
  import_instrumentation_koa.KoaInstrumentation,
  (options = {}) => {
    return {
      ignoreLayersType: options.ignoreLayersType,
      requestHook(span, info) {
        addOriginToSpan2(span, "auto.http.otel.koa");
        const attributes = spanToJSON(span).data;
        const type2 = attributes["koa.type"];
        if (type2) {
          span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_OP, `${type2}.koa`);
        }
        const name = attributes["koa.name"];
        if (typeof name === "string") {
          span.updateName(name || "< unknown >");
        }
        if (getIsolationScope() === getDefaultIsolationScope()) {
          DEBUG_BUILD4 && debug.warn("Isolation scope is default isolation scope - skipping setting transactionName");
          return;
        }
        const route = attributes[ATTR_HTTP_ROUTE];
        const method = info.context?.request?.method?.toUpperCase() || "GET";
        if (route) {
          getIsolationScope().setTransactionName(`${method} ${route}`);
        }
      }
    };
  }
);
var _koaIntegration = ((options = {}) => {
  return {
    name: INTEGRATION_NAME38,
    setupOnce() {
      instrumentKoa(options);
    }
  };
});
var koaIntegration = defineIntegration(_koaIntegration);

