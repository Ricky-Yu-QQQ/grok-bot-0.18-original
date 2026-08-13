// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/mysql2.js
var import_instrumentation_mysql2 = __toESM(require_src21(), 1);
var INTEGRATION_NAME31 = "Mysql2";
var instrumentMysql2 = generateInstrumentOnce(
  INTEGRATION_NAME31,
  () => new import_instrumentation_mysql2.MySQL2Instrumentation({
    responseHook(span) {
      addOriginToSpan2(span, "auto.db.otel.mysql2");
    }
  })
);
var _mysql2Integration = (() => {
  return {
    name: INTEGRATION_NAME31,
    setupOnce() {
      instrumentMysql2();
    }
  };
});
var mysql2Integration = defineIntegration(_mysql2Integration);

