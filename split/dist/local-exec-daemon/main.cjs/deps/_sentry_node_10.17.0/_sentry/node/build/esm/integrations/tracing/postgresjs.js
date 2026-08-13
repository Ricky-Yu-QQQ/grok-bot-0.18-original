// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/integrations/tracing/postgresjs.js
init_esm();
var import_instrumentation8 = __toESM(require_src6(), 1);
init_esm13();
var INTEGRATION_NAME34 = "PostgresJs";
var SUPPORTED_VERSIONS2 = [">=3.0.0 <4"];
var instrumentPostgresJs = generateInstrumentOnce(
  INTEGRATION_NAME34,
  (options) => new PostgresJsInstrumentation({
    requireParentSpan: options?.requireParentSpan ?? true,
    requestHook: options?.requestHook
  })
);
var PostgresJsInstrumentation = class extends import_instrumentation8.InstrumentationBase {
  constructor(config5) {
    super("sentry-postgres-js", SDK_VERSION, config5);
  }
  /**
   * Initializes the instrumentation.
   */
  init() {
    const instrumentationModule = new import_instrumentation8.InstrumentationNodeModuleDefinition("postgres", SUPPORTED_VERSIONS2);
    ["src", "cf/src", "cjs/src"].forEach((path13) => {
      instrumentationModule.files.push(
        new import_instrumentation8.InstrumentationNodeModuleFile(
          `postgres/${path13}/connection.js`,
          ["*"],
          this._patchConnection.bind(this),
          this._unwrap.bind(this)
        )
      );
      instrumentationModule.files.push(
        new import_instrumentation8.InstrumentationNodeModuleFile(
          `postgres/${path13}/query.js`,
          SUPPORTED_VERSIONS2,
          this._patchQuery.bind(this),
          this._unwrap.bind(this)
        )
      );
    });
    return [instrumentationModule];
  }
  /**
   * Determines whether a span should be created based on the current context.
   * If `requireParentSpan` is set to true in the configuration, a span will
   * only be created if there is a parent span available.
   */
  _shouldCreateSpans() {
    const config5 = this.getConfig();
    const hasParentSpan = trace.getSpan(context.active()) !== void 0;
    return hasParentSpan || !config5.requireParentSpan;
  }
  /**
   * Patches the reject method of the Query class to set the span status and end it
   */
  _patchReject(rejectTarget, span) {
    return new Proxy(rejectTarget, {
      apply: (rejectTarget2, rejectThisArg, rejectArgs) => {
        span.setStatus({
          code: SPAN_STATUS_ERROR,
          // This message is the error message from the rejectArgs, when available
          // e.g "relation 'User' does not exist"
          message: rejectArgs?.[0]?.message || "unknown_error"
        });
        const result = Reflect.apply(rejectTarget2, rejectThisArg, rejectArgs);
        span.setAttribute(ATTR_DB_RESPONSE_STATUS_CODE, rejectArgs?.[0]?.code || "Unknown error");
        span.setAttribute(ATTR_ERROR_TYPE, rejectArgs?.[0]?.name || "Unknown error");
        span.end();
        return result;
      }
    });
  }
  /**
   * Patches the resolve method of the Query class to end the span when the query is resolved.
   */
  _patchResolve(resolveTarget, span) {
    return new Proxy(resolveTarget, {
      apply: (resolveTarget2, resolveThisArg, resolveArgs) => {
        const result = Reflect.apply(resolveTarget2, resolveThisArg, resolveArgs);
        const sqlCommand = resolveArgs?.[0]?.command;
        if (sqlCommand) {
          span.setAttribute(ATTR_DB_OPERATION_NAME, sqlCommand);
        }
        span.end();
        return result;
      }
    });
  }
  /**
   * Patches the Query class to instrument the handle method.
   */
  _patchQuery(moduleExports) {
    moduleExports.Query.prototype.handle = new Proxy(moduleExports.Query.prototype.handle, {
      apply: async (handleTarget, handleThisArg, handleArgs) => {
        if (!this._shouldCreateSpans()) {
          return Reflect.apply(handleTarget, handleThisArg, handleArgs);
        }
        const sanitizedSqlQuery = this._sanitizeSqlQuery(handleThisArg.strings?.[0]);
        return startSpanManual(
          {
            name: sanitizedSqlQuery || "postgresjs.query",
            op: "db"
          },
          (span) => {
            const scope = getCurrentScope();
            const postgresConnectionContext = scope.getScopeData().contexts["postgresjsConnection"];
            addOriginToSpan2(span, "auto.db.otel.postgres");
            const { requestHook: requestHook2 } = this.getConfig();
            if (requestHook2) {
              (0, import_instrumentation8.safeExecuteInTheMiddle)(
                () => requestHook2(span, sanitizedSqlQuery, postgresConnectionContext),
                (error4) => {
                  if (error4) {
                    debug.error(`Error in requestHook for ${INTEGRATION_NAME34} integration:`, error4);
                  }
                }
              );
            }
            const databaseName = postgresConnectionContext?.ATTR_DB_NAMESPACE || "<unknown database>";
            const databaseHost = postgresConnectionContext?.ATTR_SERVER_ADDRESS || "<unknown host>";
            const databasePort = postgresConnectionContext?.ATTR_SERVER_PORT || "<unknown port>";
            span.setAttribute(ATTR_DB_SYSTEM_NAME, "postgres");
            span.setAttribute(ATTR_DB_NAMESPACE, databaseName);
            span.setAttribute(ATTR_SERVER_ADDRESS, databaseHost);
            span.setAttribute(ATTR_SERVER_PORT, databasePort);
            span.setAttribute(ATTR_DB_QUERY_TEXT, sanitizedSqlQuery);
            handleThisArg.resolve = this._patchResolve(handleThisArg.resolve, span);
            handleThisArg.reject = this._patchReject(handleThisArg.reject, span);
            try {
              return Reflect.apply(handleTarget, handleThisArg, handleArgs);
            } catch (error4) {
              span.setStatus({
                code: SPAN_STATUS_ERROR
              });
              span.end();
              throw error4;
            }
          }
        );
      }
    });
    return moduleExports;
  }
  /**
   * Patches the Connection class to set the database, host, and port attributes
   * when a new connection is created.
   */
  _patchConnection(Connection) {
    return new Proxy(Connection, {
      apply: (connectionTarget, thisArg, connectionArgs) => {
        const databaseName = connectionArgs[0]?.database || "<unknown database>";
        const databaseHost = connectionArgs[0]?.host?.[0] || "<unknown host>";
        const databasePort = connectionArgs[0]?.port?.[0] || "<unknown port>";
        const scope = getCurrentScope();
        scope.setContext("postgresjsConnection", {
          ATTR_DB_NAMESPACE: databaseName,
          ATTR_SERVER_ADDRESS: databaseHost,
          ATTR_SERVER_PORT: databasePort
        });
        return Reflect.apply(connectionTarget, thisArg, connectionArgs);
      }
    });
  }
  /**
   * Sanitize SQL query as per the OTEL semantic conventions
   * https://opentelemetry.io/docs/specs/semconv/database/database-spans/#sanitization-of-dbquerytext
   */
  _sanitizeSqlQuery(sqlQuery) {
    if (!sqlQuery) {
      return "Unknown SQL Query";
    }
    return sqlQuery.replace(/\s+/g, " ").trim().substring(0, 1024).replace(/--.*?(\r?\n|$)/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/;\s*$/, "").replace(/\b\d+\b/g, "?").replace(/\s+/g, " ").replace(/\bIN\b\s*\(\s*\?(?:\s*,\s*\?)*\s*\)/g, "IN (?)");
  }
};
var _postgresJsIntegration = (() => {
  return {
    name: INTEGRATION_NAME34,
    setupOnce() {
      instrumentPostgresJs();
    }
  };
});
var postgresJsIntegration = defineIntegration(_postgresJsIntegration);

