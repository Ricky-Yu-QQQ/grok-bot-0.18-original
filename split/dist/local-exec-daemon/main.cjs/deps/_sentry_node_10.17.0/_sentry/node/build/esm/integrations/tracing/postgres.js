// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/postgres.js
var import_instrumentation_pg = __toESM(require_src25(), 1);
var INTEGRATION_NAME33 = "Postgres";
var instrumentPostgres = generateInstrumentOnce(
  INTEGRATION_NAME33,
  () => new import_instrumentation_pg.PgInstrumentation({
    requireParentSpan: true,
    requestHook(span) {
      addOriginToSpan2(span, "auto.db.otel.postgres");
    }
  })
);
var _postgresIntegration = (() => {
  return {
    name: INTEGRATION_NAME33,
    setupOnce() {
      instrumentPostgres();
    }
  };
});
var postgresIntegration = defineIntegration(_postgresIntegration);

