// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/mysql.js
var import_instrumentation_mysql = __toESM(require_src19(), 1);
var INTEGRATION_NAME30 = "Mysql";
var instrumentMysql = generateInstrumentOnce(INTEGRATION_NAME30, () => new import_instrumentation_mysql.MySQLInstrumentation({}));
var _mysqlIntegration = (() => {
  return {
    name: INTEGRATION_NAME30,
    setupOnce() {
      instrumentMysql();
    }
  };
});
var mysqlIntegration = defineIntegration(_mysqlIntegration);

