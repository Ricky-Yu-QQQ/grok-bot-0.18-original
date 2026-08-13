// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-tedious@0.23.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-tedious/build/src/instrumentation.js
var require_instrumentation19 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-tedious@0.23.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-tedious/build/src/instrumentation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TediousInstrumentation = void 0;
    var api = (init_esm(), __toCommonJS(esm_exports));
    var events_1 = require("events");
    var instrumentation_1 = require_src6();
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var utils_1 = require_utils22();
    var version_1 = require_version20();
    var CURRENT_DATABASE = /* @__PURE__ */ Symbol("opentelemetry.instrumentation-tedious.current-database");
    var PATCHED_METHODS = [
      "callProcedure",
      "execSql",
      "execSqlBatch",
      "execBulkLoad",
      "prepare",
      "execute"
    ];
    function setDatabase(databaseName) {
      Object.defineProperty(this, CURRENT_DATABASE, {
        value: databaseName,
        writable: true
      });
    }
    var TediousInstrumentation2 = class _TediousInstrumentation extends instrumentation_1.InstrumentationBase {
      static COMPONENT = "tedious";
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, config5);
      }
      init() {
        return [
          new instrumentation_1.InstrumentationNodeModuleDefinition(_TediousInstrumentation.COMPONENT, [">=1.11.0 <20"], (moduleExports) => {
            const ConnectionPrototype = moduleExports.Connection.prototype;
            for (const method of PATCHED_METHODS) {
              if ((0, instrumentation_1.isWrapped)(ConnectionPrototype[method])) {
                this._unwrap(ConnectionPrototype, method);
              }
              this._wrap(ConnectionPrototype, method, this._patchQuery(method));
            }
            if ((0, instrumentation_1.isWrapped)(ConnectionPrototype.connect)) {
              this._unwrap(ConnectionPrototype, "connect");
            }
            this._wrap(ConnectionPrototype, "connect", this._patchConnect);
            return moduleExports;
          }, (moduleExports) => {
            if (moduleExports === void 0)
              return;
            const ConnectionPrototype = moduleExports.Connection.prototype;
            for (const method of PATCHED_METHODS) {
              this._unwrap(ConnectionPrototype, method);
            }
            this._unwrap(ConnectionPrototype, "connect");
          })
        ];
      }
      _patchConnect(original) {
        return function patchedConnect() {
          setDatabase.call(this, this.config?.options?.database);
          this.removeListener("databaseChange", setDatabase);
          this.on("databaseChange", setDatabase);
          this.once("end", () => {
            this.removeListener("databaseChange", setDatabase);
          });
          return original.apply(this, arguments);
        };
      }
      _patchQuery(operation) {
        return (originalMethod) => {
          const thisPlugin = this;
          function patchedMethod(request2) {
            if (!(request2 instanceof events_1.EventEmitter)) {
              thisPlugin._diag.warn(`Unexpected invocation of patched ${operation} method. Span not recorded`);
              return originalMethod.apply(this, arguments);
            }
            let procCount = 0;
            let statementCount = 0;
            const incrementStatementCount = () => statementCount++;
            const incrementProcCount = () => procCount++;
            const databaseName = this[CURRENT_DATABASE];
            const sql = ((request3) => {
              if (request3.sqlTextOrProcedure === "sp_prepare" && request3.parametersByName?.stmt?.value) {
                return request3.parametersByName.stmt.value;
              }
              return request3.sqlTextOrProcedure;
            })(request2);
            const span = thisPlugin.tracer.startSpan((0, utils_1.getSpanName)(operation, databaseName, sql, request2.table), {
              kind: api.SpanKind.CLIENT,
              attributes: {
                [semantic_conventions_1.SEMATTRS_DB_SYSTEM]: semantic_conventions_1.DBSYSTEMVALUES_MSSQL,
                [semantic_conventions_1.SEMATTRS_DB_NAME]: databaseName,
                [semantic_conventions_1.SEMATTRS_NET_PEER_PORT]: this.config?.options?.port,
                [semantic_conventions_1.SEMATTRS_NET_PEER_NAME]: this.config?.server,
                // >=4 uses `authentication` object, older versions just userName and password pair
                [semantic_conventions_1.SEMATTRS_DB_USER]: this.config?.userName ?? this.config?.authentication?.options?.userName,
                [semantic_conventions_1.SEMATTRS_DB_STATEMENT]: sql,
                [semantic_conventions_1.SEMATTRS_DB_SQL_TABLE]: request2.table
              }
            });
            const endSpan3 = (0, utils_1.once)((err) => {
              request2.removeListener("done", incrementStatementCount);
              request2.removeListener("doneInProc", incrementStatementCount);
              request2.removeListener("doneProc", incrementProcCount);
              request2.removeListener("error", endSpan3);
              this.removeListener("end", endSpan3);
              span.setAttribute("tedious.procedure_count", procCount);
              span.setAttribute("tedious.statement_count", statementCount);
              if (err) {
                span.setStatus({
                  code: api.SpanStatusCode.ERROR,
                  message: err.message
                });
              }
              span.end();
            });
            request2.on("done", incrementStatementCount);
            request2.on("doneInProc", incrementStatementCount);
            request2.on("doneProc", incrementProcCount);
            request2.once("error", endSpan3);
            this.on("end", endSpan3);
            if (typeof request2.callback === "function") {
              thisPlugin._wrap(request2, "callback", thisPlugin._patchCallbackQuery(endSpan3));
            } else {
              thisPlugin._diag.error("Expected request.callback to be a function");
            }
            return api.context.with(api.trace.setSpan(api.context.active(), span), originalMethod, this, ...arguments);
          }
          Object.defineProperty(patchedMethod, "length", {
            value: originalMethod.length,
            writable: false
          });
          return patchedMethod;
        };
      }
      _patchCallbackQuery(endSpan3) {
        return (originalCallback) => {
          return function(err, rowCount, rows) {
            endSpan3(err);
            return originalCallback.apply(this, arguments);
          };
        };
      }
    };
    exports2.TediousInstrumentation = TediousInstrumentation2;
  }
});

