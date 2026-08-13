// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/server-runtime-client.js
function setCurrentRequestSessionErroredOrCrashed(eventHint) {
  const requestSession = getIsolationScope().getScopeData().sdkProcessingMetadata.requestSession;
  if (requestSession) {
    const isHandledException = eventHint?.mechanism?.handled ?? true;
    if (isHandledException && requestSession.status !== "crashed") {
      requestSession.status = "errored";
    } else if (!isHandledException) {
      requestSession.status = "crashed";
    }
  }
}
function estimateLogSizeInBytes(log8) {
  let weight = 0;
  if (log8.message) {
    weight += log8.message.length * 2;
  }
  if (log8.attributes) {
    Object.values(log8.attributes).forEach((value) => {
      if (Array.isArray(value)) {
        weight += value.length * estimatePrimitiveSizeInBytes(value[0]);
      } else if (isPrimitive(value)) {
        weight += estimatePrimitiveSizeInBytes(value);
      } else {
        weight += 100;
      }
    });
  }
  return weight;
}
function estimatePrimitiveSizeInBytes(value) {
  if (typeof value === "string") {
    return value.length * 2;
  } else if (typeof value === "number") {
    return 8;
  } else if (typeof value === "boolean") {
    return 4;
  }
  return 0;
}
var DEFAULT_LOG_FLUSH_INTERVAL, ServerRuntimeClient;
var init_server_runtime_client = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/server-runtime-client.js"() {
    init_checkin();
    init_client4();
    init_currentScopes();
    init_debug_build();
    init_internal();
    init_errors10();
    init_is2();
    init_debug_logger();
    init_misc();
    init_eventbuilder();
    init_syncpromise();
    DEFAULT_LOG_FLUSH_INTERVAL = 5e3;
    ServerRuntimeClient = class extends Client2 {
      /**
       * Creates a new Edge SDK instance.
       * @param options Configuration options for this SDK.
       */
      constructor(options) {
        registerSpanErrorInstrumentation();
        super(options);
        this._logWeight = 0;
        if (this._options.enableLogs) {
          const client = this;
          client.on("flushLogs", () => {
            client._logWeight = 0;
            clearTimeout(client._logFlushIdleTimeout);
          });
          client.on("afterCaptureLog", (log8) => {
            client._logWeight += estimateLogSizeInBytes(log8);
            if (client._logWeight >= 8e5) {
              _INTERNAL_flushLogsBuffer(client);
            } else {
              client._logFlushIdleTimeout = setTimeout(() => {
                _INTERNAL_flushLogsBuffer(client);
              }, DEFAULT_LOG_FLUSH_INTERVAL);
            }
          });
          client.on("flush", () => {
            _INTERNAL_flushLogsBuffer(client);
          });
        }
      }
      /**
       * @inheritDoc
       */
      eventFromException(exception2, hint) {
        const event = eventFromUnknownInput(this, this._options.stackParser, exception2, hint);
        event.level = "error";
        return resolvedSyncPromise(event);
      }
      /**
       * @inheritDoc
       */
      eventFromMessage(message, level = "info", hint) {
        return resolvedSyncPromise(
          eventFromMessage(this._options.stackParser, message, level, hint, this._options.attachStacktrace)
        );
      }
      /**
       * @inheritDoc
       */
      captureException(exception2, hint, scope) {
        setCurrentRequestSessionErroredOrCrashed(hint);
        return super.captureException(exception2, hint, scope);
      }
      /**
       * @inheritDoc
       */
      captureEvent(event, hint, scope) {
        const isException = !event.type && event.exception?.values && event.exception.values.length > 0;
        if (isException) {
          setCurrentRequestSessionErroredOrCrashed(hint);
        }
        return super.captureEvent(event, hint, scope);
      }
      /**
       * Create a cron monitor check in and send it to Sentry.
       *
       * @param checkIn An object that describes a check in.
       * @param upsertMonitorConfig An optional object that describes a monitor config. Use this if you want
       * to create a monitor automatically when sending a check in.
       */
      captureCheckIn(checkIn, monitorConfig, scope) {
        const id = "checkInId" in checkIn && checkIn.checkInId ? checkIn.checkInId : uuid42();
        if (!this._isEnabled()) {
          DEBUG_BUILD && debug.warn("SDK not enabled, will not capture check-in.");
          return id;
        }
        const options = this.getOptions();
        const { release: release3, environment, tunnel } = options;
        const serializedCheckIn = {
          check_in_id: id,
          monitor_slug: checkIn.monitorSlug,
          status: checkIn.status,
          release: release3,
          environment
        };
        if ("duration" in checkIn) {
          serializedCheckIn.duration = checkIn.duration;
        }
        if (monitorConfig) {
          serializedCheckIn.monitor_config = {
            schedule: monitorConfig.schedule,
            checkin_margin: monitorConfig.checkinMargin,
            max_runtime: monitorConfig.maxRuntime,
            timezone: monitorConfig.timezone,
            failure_issue_threshold: monitorConfig.failureIssueThreshold,
            recovery_threshold: monitorConfig.recoveryThreshold
          };
        }
        const [dynamicSamplingContext, traceContext] = _getTraceInfoFromScope(this, scope);
        if (traceContext) {
          serializedCheckIn.contexts = {
            trace: traceContext
          };
        }
        const envelope = createCheckInEnvelope(
          serializedCheckIn,
          dynamicSamplingContext,
          this.getSdkMetadata(),
          tunnel,
          this.getDsn()
        );
        DEBUG_BUILD && debug.log("Sending checkin:", checkIn.monitorSlug, checkIn.status);
        this.sendEnvelope(envelope);
        return id;
      }
      /**
       * @inheritDoc
       */
      _prepareEvent(event, hint, currentScope, isolationScope) {
        if (this._options.platform) {
          event.platform = event.platform || this._options.platform;
        }
        if (this._options.runtime) {
          event.contexts = {
            ...event.contexts,
            runtime: event.contexts?.runtime || this._options.runtime
          };
        }
        if (this._options.serverName) {
          event.server_name = event.server_name || this._options.serverName;
        }
        return super._prepareEvent(event, hint, currentScope, isolationScope);
      }
    };
  }
});

