// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-pg@0.57.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-pg/build/src/utils.js
var require_utils17 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-pg@0.57.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-pg/build/src/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isObjectWithTextString = exports2.getErrorMessage = exports2.patchClientConnectCallback = exports2.patchCallbackPGPool = exports2.updateCounter = exports2.getPoolName = exports2.patchCallback = exports2.handleExecutionResult = exports2.handleConfigQuery = exports2.shouldSkipInstrumentation = exports2.getSemanticAttributesFromPoolConnection = exports2.getSemanticAttributesFromConnection = exports2.getConnectionString = exports2.parseAndMaskConnectionString = exports2.parseNormalizedOperationName = exports2.getQuerySpanName = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var AttributeNames_1 = require_AttributeNames5();
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var semconv_1 = require_semconv7();
    var instrumentation_1 = require_src6();
    var SpanNames_1 = require_SpanNames();
    function getQuerySpanName(dbName, queryConfig) {
      if (!queryConfig)
        return SpanNames_1.SpanNames.QUERY_PREFIX;
      const command = typeof queryConfig.name === "string" && queryConfig.name ? queryConfig.name : parseNormalizedOperationName(queryConfig.text);
      return `${SpanNames_1.SpanNames.QUERY_PREFIX}:${command}${dbName ? ` ${dbName}` : ""}`;
    }
    exports2.getQuerySpanName = getQuerySpanName;
    function parseNormalizedOperationName(queryText) {
      const indexOfFirstSpace = queryText.indexOf(" ");
      let sqlCommand = indexOfFirstSpace === -1 ? queryText : queryText.slice(0, indexOfFirstSpace);
      sqlCommand = sqlCommand.toUpperCase();
      return sqlCommand.endsWith(";") ? sqlCommand.slice(0, -1) : sqlCommand;
    }
    exports2.parseNormalizedOperationName = parseNormalizedOperationName;
    function parseAndMaskConnectionString(connectionString) {
      try {
        const url3 = new URL(connectionString);
        url3.username = "";
        url3.password = "";
        return url3.toString();
      } catch (e) {
        return "postgresql://localhost:5432/";
      }
    }
    exports2.parseAndMaskConnectionString = parseAndMaskConnectionString;
    function getConnectionString(params) {
      if ("connectionString" in params && params.connectionString) {
        return parseAndMaskConnectionString(params.connectionString);
      }
      const host = params.host || "localhost";
      const port = params.port || 5432;
      const database = params.database || "";
      return `postgresql://${host}:${port}/${database}`;
    }
    exports2.getConnectionString = getConnectionString;
    function getPort(port) {
      if (Number.isInteger(port)) {
        return port;
      }
      return void 0;
    }
    function getSemanticAttributesFromConnection(params, semconvStability) {
      let attributes = {};
      if (semconvStability & instrumentation_1.SemconvStability.OLD) {
        attributes = {
          ...attributes,
          [semconv_1.ATTR_DB_SYSTEM]: semconv_1.DB_SYSTEM_VALUE_POSTGRESQL,
          [semconv_1.ATTR_DB_NAME]: params.database,
          [semconv_1.ATTR_DB_CONNECTION_STRING]: getConnectionString(params),
          [semconv_1.ATTR_DB_USER]: params.user,
          [semconv_1.ATTR_NET_PEER_NAME]: params.host,
          [semconv_1.ATTR_NET_PEER_PORT]: getPort(params.port)
        };
      }
      if (semconvStability & instrumentation_1.SemconvStability.STABLE) {
        attributes = {
          ...attributes,
          [semantic_conventions_1.ATTR_DB_SYSTEM_NAME]: semantic_conventions_1.DB_SYSTEM_NAME_VALUE_POSTGRESQL,
          [semantic_conventions_1.ATTR_DB_NAMESPACE]: params.namespace,
          [semantic_conventions_1.ATTR_SERVER_ADDRESS]: params.host,
          [semantic_conventions_1.ATTR_SERVER_PORT]: getPort(params.port)
        };
      }
      return attributes;
    }
    exports2.getSemanticAttributesFromConnection = getSemanticAttributesFromConnection;
    function getSemanticAttributesFromPoolConnection(params, semconvStability) {
      let url3;
      try {
        url3 = params.connectionString ? new URL(params.connectionString) : void 0;
      } catch (e) {
        url3 = void 0;
      }
      let attributes = {
        [AttributeNames_1.AttributeNames.IDLE_TIMEOUT_MILLIS]: params.idleTimeoutMillis,
        [AttributeNames_1.AttributeNames.MAX_CLIENT]: params.maxClient
      };
      if (semconvStability & instrumentation_1.SemconvStability.OLD) {
        attributes = {
          ...attributes,
          [semconv_1.ATTR_DB_SYSTEM]: semconv_1.DB_SYSTEM_VALUE_POSTGRESQL,
          [semconv_1.ATTR_DB_NAME]: url3?.pathname.slice(1) ?? params.database,
          [semconv_1.ATTR_DB_CONNECTION_STRING]: getConnectionString(params),
          [semconv_1.ATTR_NET_PEER_NAME]: url3?.hostname ?? params.host,
          [semconv_1.ATTR_NET_PEER_PORT]: Number(url3?.port) || getPort(params.port),
          [semconv_1.ATTR_DB_USER]: url3?.username ?? params.user
        };
      }
      if (semconvStability & instrumentation_1.SemconvStability.STABLE) {
        attributes = {
          ...attributes,
          [semantic_conventions_1.ATTR_DB_SYSTEM_NAME]: semantic_conventions_1.DB_SYSTEM_NAME_VALUE_POSTGRESQL,
          [semantic_conventions_1.ATTR_DB_NAMESPACE]: params.namespace,
          [semantic_conventions_1.ATTR_SERVER_ADDRESS]: url3?.hostname ?? params.host,
          [semantic_conventions_1.ATTR_SERVER_PORT]: Number(url3?.port) || getPort(params.port)
        };
      }
      return attributes;
    }
    exports2.getSemanticAttributesFromPoolConnection = getSemanticAttributesFromPoolConnection;
    function shouldSkipInstrumentation(instrumentationConfig) {
      return instrumentationConfig.requireParentSpan === true && api_1.trace.getSpan(api_1.context.active()) === void 0;
    }
    exports2.shouldSkipInstrumentation = shouldSkipInstrumentation;
    function handleConfigQuery(tracer, instrumentationConfig, semconvStability, queryConfig) {
      const { connectionParameters } = this;
      const dbName = connectionParameters.database;
      const spanName = getQuerySpanName(dbName, queryConfig);
      const span = tracer.startSpan(spanName, {
        kind: api_1.SpanKind.CLIENT,
        attributes: getSemanticAttributesFromConnection(connectionParameters, semconvStability)
      });
      if (!queryConfig) {
        return span;
      }
      if (queryConfig.text) {
        if (semconvStability & instrumentation_1.SemconvStability.OLD) {
          span.setAttribute(semconv_1.ATTR_DB_STATEMENT, queryConfig.text);
        }
        if (semconvStability & instrumentation_1.SemconvStability.STABLE) {
          span.setAttribute(semantic_conventions_1.ATTR_DB_QUERY_TEXT, queryConfig.text);
        }
      }
      if (instrumentationConfig.enhancedDatabaseReporting && Array.isArray(queryConfig.values)) {
        try {
          const convertedValues = queryConfig.values.map((value) => {
            if (value == null) {
              return "null";
            } else if (value instanceof Buffer) {
              return value.toString();
            } else if (typeof value === "object") {
              if (typeof value.toPostgres === "function") {
                return value.toPostgres();
              }
              return JSON.stringify(value);
            } else {
              return value.toString();
            }
          });
          span.setAttribute(AttributeNames_1.AttributeNames.PG_VALUES, convertedValues);
        } catch (e) {
          api_1.diag.error("failed to stringify ", queryConfig.values, e);
        }
      }
      if (typeof queryConfig.name === "string") {
        span.setAttribute(AttributeNames_1.AttributeNames.PG_PLAN, queryConfig.name);
      }
      return span;
    }
    exports2.handleConfigQuery = handleConfigQuery;
    function handleExecutionResult(config5, span, pgResult) {
      if (typeof config5.responseHook === "function") {
        (0, instrumentation_1.safeExecuteInTheMiddle)(() => {
          config5.responseHook(span, {
            data: pgResult
          });
        }, (err) => {
          if (err) {
            api_1.diag.error("Error running response hook", err);
          }
        }, true);
      }
    }
    exports2.handleExecutionResult = handleExecutionResult;
    function patchCallback(instrumentationConfig, span, cb, attributes, recordDuration) {
      return function patchedCallback(err, res) {
        if (err) {
          if (Object.prototype.hasOwnProperty.call(err, "code")) {
            attributes[semantic_conventions_1.ATTR_ERROR_TYPE] = err["code"];
          }
          span.setStatus({
            code: api_1.SpanStatusCode.ERROR,
            message: err.message
          });
        } else {
          handleExecutionResult(instrumentationConfig, span, res);
        }
        recordDuration();
        span.end();
        cb.call(this, err, res);
      };
    }
    exports2.patchCallback = patchCallback;
    function getPoolName(pool) {
      let poolName = "";
      poolName += (pool?.host ? `${pool.host}` : "unknown_host") + ":";
      poolName += (pool?.port ? `${pool.port}` : "unknown_port") + "/";
      poolName += pool?.database ? `${pool.database}` : "unknown_database";
      return poolName.trim();
    }
    exports2.getPoolName = getPoolName;
    function updateCounter(poolName, pool, connectionCount, connectionPendingRequests, latestCounter) {
      const all = pool.totalCount;
      const pending = pool.waitingCount;
      const idle = pool.idleCount;
      const used = all - idle;
      connectionCount.add(used - latestCounter.used, {
        [semconv_1.ATTR_DB_CLIENT_CONNECTION_STATE]: semconv_1.DB_CLIENT_CONNECTION_STATE_VALUE_USED,
        [semconv_1.ATTR_DB_CLIENT_CONNECTION_POOL_NAME]: poolName
      });
      connectionCount.add(idle - latestCounter.idle, {
        [semconv_1.ATTR_DB_CLIENT_CONNECTION_STATE]: semconv_1.DB_CLIENT_CONNECTION_STATE_VALUE_IDLE,
        [semconv_1.ATTR_DB_CLIENT_CONNECTION_POOL_NAME]: poolName
      });
      connectionPendingRequests.add(pending - latestCounter.pending, {
        [semconv_1.ATTR_DB_CLIENT_CONNECTION_POOL_NAME]: poolName
      });
      return { used, idle, pending };
    }
    exports2.updateCounter = updateCounter;
    function patchCallbackPGPool(span, cb) {
      return function patchedCallback(err, res, done) {
        if (err) {
          span.setStatus({
            code: api_1.SpanStatusCode.ERROR,
            message: err.message
          });
        }
        span.end();
        cb.call(this, err, res, done);
      };
    }
    exports2.patchCallbackPGPool = patchCallbackPGPool;
    function patchClientConnectCallback(span, cb) {
      return function patchedClientConnectCallback(err) {
        if (err) {
          span.setStatus({
            code: api_1.SpanStatusCode.ERROR,
            message: err.message
          });
        }
        span.end();
        cb.apply(this, arguments);
      };
    }
    exports2.patchClientConnectCallback = patchClientConnectCallback;
    function getErrorMessage2(e) {
      return typeof e === "object" && e !== null && "message" in e ? String(e.message) : void 0;
    }
    exports2.getErrorMessage = getErrorMessage2;
    function isObjectWithTextString(it2) {
      return typeof it2 === "object" && typeof it2?.text === "string";
    }
    exports2.isObjectWithTextString = isObjectWithTextString;
  }
});

