// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node-core@10.17.0_@opentelemetry+api@1.9.0_@opentelemetry+context-async-hooks@2_dc00fd9bd701785c917164597aaf62a2/node_modules/@sentry/node-core/build/esm/sdk/client.js
var os8, import_instrumentation3, import_worker_threads, DEFAULT_CLIENT_REPORT_FLUSH_INTERVAL_MS, NodeClient;
var init_client5 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node-core@10.17.0_@opentelemetry+api@1.9.0_@opentelemetry+context-async-hooks@2_dc00fd9bd701785c917164597aaf62a2/node_modules/@sentry/node-core/build/esm/sdk/client.js"() {
    os8 = __toESM(require("node:os"), 1);
    init_esm2();
    import_instrumentation3 = __toESM(require_src10(), 1);
    init_esm22();
    init_esm24();
    import_worker_threads = require("worker_threads");
    init_debug_build2();
    DEFAULT_CLIENT_REPORT_FLUSH_INTERVAL_MS = 6e4;
    NodeClient = class extends ServerRuntimeClient {
      constructor(options) {
        const serverName = options.includeServerName === false ? void 0 : options.serverName || global.process.env.SENTRY_NAME || os8.hostname();
        const clientOptions = {
          ...options,
          platform: "node",
          runtime: { name: "node", version: global.process.version },
          serverName
        };
        if (options.openTelemetryInstrumentations) {
          (0, import_instrumentation3.registerInstrumentations)({
            instrumentations: options.openTelemetryInstrumentations
          });
        }
        applySdkMetadata(clientOptions, "node");
        debug.log(`Initializing Sentry: process: ${process.pid}, thread: ${import_worker_threads.isMainThread ? "main" : `worker-${import_worker_threads.threadId}`}.`);
        super(clientOptions);
        if (this.getOptions().enableLogs) {
          this._logOnExitFlushListener = () => {
            _INTERNAL_flushLogsBuffer(this);
          };
          if (serverName) {
            this.on("beforeCaptureLog", (log8) => {
              log8.attributes = {
                ...log8.attributes,
                "server.address": serverName
              };
            });
          }
          process.on("beforeExit", this._logOnExitFlushListener);
        }
      }
      /** Get the OTEL tracer. */
      get tracer() {
        if (this._tracer) {
          return this._tracer;
        }
        const name = "@sentry/node";
        const version4 = SDK_VERSION;
        const tracer = trace.getTracer(name, version4);
        this._tracer = tracer;
        return tracer;
      }
      /** @inheritDoc */
      // @ts-expect-error - PromiseLike is a subset of Promise
      async flush(timeout2) {
        await this.traceProvider?.forceFlush();
        if (this.getOptions().sendClientReports) {
          this._flushOutcomes();
        }
        return super.flush(timeout2);
      }
      /** @inheritDoc */
      // @ts-expect-error - PromiseLike is a subset of Promise
      async close(timeout2) {
        if (this._clientReportInterval) {
          clearInterval(this._clientReportInterval);
        }
        if (this._clientReportOnExitFlushListener) {
          process.off("beforeExit", this._clientReportOnExitFlushListener);
        }
        if (this._logOnExitFlushListener) {
          process.off("beforeExit", this._logOnExitFlushListener);
        }
        const allEventsSent = await super.close(timeout2);
        if (this.traceProvider) {
          await this.traceProvider.shutdown();
        }
        return allEventsSent;
      }
      /**
       * Will start tracking client reports for this client.
       *
       * NOTICE: This method will create an interval that is periodically called and attach a `process.on('beforeExit')`
       * hook. To clean up these resources, call `.close()` when you no longer intend to use the client. Not doing so will
       * result in a memory leak.
       */
      // The reason client reports need to be manually activated with this method instead of just enabling them in a
      // constructor, is that if users periodically and unboundedly create new clients, we will create more and more
      // intervals and beforeExit listeners, thus leaking memory. In these situations, users are required to call
      // `client.close()` in order to dispose of the acquired resources.
      // We assume that calling this method in Sentry.init() is a sensible default, because calling Sentry.init() over and
      // over again would also result in memory leaks.
      // Note: We have experimented with using `FinalizationRegisty` to clear the interval when the client is garbage
      // collected, but it did not work, because the cleanup function never got called.
      startClientReportTracking() {
        const clientOptions = this.getOptions();
        if (clientOptions.sendClientReports) {
          this._clientReportOnExitFlushListener = () => {
            this._flushOutcomes();
          };
          this._clientReportInterval = setInterval(() => {
            DEBUG_BUILD2 && debug.log("Flushing client reports based on interval.");
            this._flushOutcomes();
          }, clientOptions.clientReportFlushInterval ?? DEFAULT_CLIENT_REPORT_FLUSH_INTERVAL_MS).unref();
          process.on("beforeExit", this._clientReportOnExitFlushListener);
        }
      }
      /** Custom implementation for OTEL, so we can handle scope-span linking. */
      _getTraceInfoFromScope(scope) {
        if (!scope) {
          return [void 0, void 0];
        }
        return getTraceContextForScope(this, scope);
      }
    };
  }
});

