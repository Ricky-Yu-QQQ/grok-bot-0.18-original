// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/client.js
function _makeInternalError(message) {
  return {
    message,
    [INTERNAL_ERROR_SYMBOL]: true
  };
}
function _makeDoNotSendEventError(message) {
  return {
    message,
    [DO_NOT_SEND_EVENT_SYMBOL]: true
  };
}
function _isInternalError(error6) {
  return !!error6 && typeof error6 === "object" && INTERNAL_ERROR_SYMBOL in error6;
}
function _isDoNotSendEventError(error6) {
  return !!error6 && typeof error6 === "object" && DO_NOT_SEND_EVENT_SYMBOL in error6;
}
function _validateBeforeSendResult(beforeSendResult, beforeSendLabel) {
  const invalidValueError = `${beforeSendLabel} must return \`null\` or a valid event.`;
  if (isThenable(beforeSendResult)) {
    return beforeSendResult.then(
      (event) => {
        if (!isPlainObject3(event) && event !== null) {
          throw _makeInternalError(invalidValueError);
        }
        return event;
      },
      (e) => {
        throw _makeInternalError(`${beforeSendLabel} rejected with ${e}`);
      }
    );
  } else if (!isPlainObject3(beforeSendResult) && beforeSendResult !== null) {
    throw _makeInternalError(invalidValueError);
  }
  return beforeSendResult;
}
function processBeforeSend(client, options, event, hint) {
  const { beforeSend, beforeSendTransaction, beforeSendSpan, ignoreSpans } = options;
  let processedEvent = event;
  if (isErrorEvent2(processedEvent) && beforeSend) {
    return beforeSend(processedEvent, hint);
  }
  if (isTransactionEvent(processedEvent)) {
    if (beforeSendSpan || ignoreSpans) {
      const rootSpanJson = convertTransactionEventToSpanJson(processedEvent);
      if (ignoreSpans?.length && shouldIgnoreSpan(rootSpanJson, ignoreSpans)) {
        return null;
      }
      if (beforeSendSpan) {
        const processedRootSpanJson = beforeSendSpan(rootSpanJson);
        if (!processedRootSpanJson) {
          showSpanDropWarning();
        } else {
          processedEvent = merge4(event, convertSpanJsonToTransactionEvent(processedRootSpanJson));
        }
      }
      if (processedEvent.spans) {
        const processedSpans = [];
        const initialSpans = processedEvent.spans;
        for (const span of initialSpans) {
          if (ignoreSpans?.length && shouldIgnoreSpan(span, ignoreSpans)) {
            reparentChildSpans(initialSpans, span);
            continue;
          }
          if (beforeSendSpan) {
            const processedSpan = beforeSendSpan(span);
            if (!processedSpan) {
              showSpanDropWarning();
              processedSpans.push(span);
            } else {
              processedSpans.push(processedSpan);
            }
          } else {
            processedSpans.push(span);
          }
        }
        const droppedSpans = processedEvent.spans.length - processedSpans.length;
        if (droppedSpans) {
          client.recordDroppedEvent("before_send", "span", droppedSpans);
        }
        processedEvent.spans = processedSpans;
      }
    }
    if (beforeSendTransaction) {
      if (processedEvent.spans) {
        const spanCountBefore = processedEvent.spans.length;
        processedEvent.sdkProcessingMetadata = {
          ...event.sdkProcessingMetadata,
          spanCountBeforeProcessing: spanCountBefore
        };
      }
      return beforeSendTransaction(processedEvent, hint);
    }
  }
  return processedEvent;
}
function isErrorEvent2(event) {
  return event.type === void 0;
}
function isTransactionEvent(event) {
  return event.type === "transaction";
}
function _getTraceInfoFromScope(client, scope) {
  if (!scope) {
    return [void 0, void 0];
  }
  return withScope2(scope, () => {
    const span = getActiveSpan2();
    const traceContext = span ? spanToTraceContext(span) : getTraceContextFromScope(scope);
    const dynamicSamplingContext = span ? getDynamicSamplingContextFromSpan(span) : getDynamicSamplingContextFromScope(client, scope);
    return [dynamicSamplingContext, traceContext];
  });
}
var ALREADY_SEEN_ERROR, MISSING_RELEASE_FOR_SESSION_ERROR, INTERNAL_ERROR_SYMBOL, DO_NOT_SEND_EVENT_SYMBOL, Client2;
var init_client4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/client.js"() {
    init_api3();
    init_constants5();
    init_currentScopes();
    init_debug_build();
    init_envelope3();
    init_integration();
    init_session();
    init_dynamicSamplingContext();
    init_clientreport();
    init_debug_logger();
    init_dsn();
    init_envelope2();
    init_eventUtils();
    init_is2();
    init_merge();
    init_misc();
    init_parseSampleRate();
    init_prepareEvent();
    init_should_ignore_span();
    init_spanUtils();
    init_syncpromise();
    init_transactionEvent();
    ALREADY_SEEN_ERROR = "Not capturing exception because it's already been captured.";
    MISSING_RELEASE_FOR_SESSION_ERROR = "Discarded session because of missing or non-string release";
    INTERNAL_ERROR_SYMBOL = /* @__PURE__ */ Symbol.for("SentryInternalError");
    DO_NOT_SEND_EVENT_SYMBOL = /* @__PURE__ */ Symbol.for("SentryDoNotSendEventError");
    Client2 = class {
      /** Options passed to the SDK. */
      /** The client Dsn, if specified in options. Without this Dsn, the SDK will be disabled. */
      /** Array of set up integrations. */
      /** Number of calls being processed */
      /** Holds flushable  */
      // eslint-disable-next-line @typescript-eslint/ban-types
      /**
       * Initializes this client instance.
       *
       * @param options Options for the client.
       */
      constructor(options) {
        this._options = options;
        this._integrations = {};
        this._numProcessing = 0;
        this._outcomes = {};
        this._hooks = {};
        this._eventProcessors = [];
        if (options.dsn) {
          this._dsn = makeDsn(options.dsn);
        } else {
          DEBUG_BUILD && debug.warn("No DSN provided, client will not send events.");
        }
        if (this._dsn) {
          const url3 = getEnvelopeEndpointWithUrlEncodedAuth(
            this._dsn,
            options.tunnel,
            options._metadata ? options._metadata.sdk : void 0
          );
          this._transport = options.transport({
            tunnel: this._options.tunnel,
            recordDroppedEvent: this.recordDroppedEvent.bind(this),
            ...options.transportOptions,
            url: url3
          });
        }
      }
      /**
       * Captures an exception event and sends it to Sentry.
       *
       * Unlike `captureException` exported from every SDK, this method requires that you pass it the current scope.
       */
      captureException(exception2, hint, scope) {
        const eventId = uuid42();
        if (checkOrSetAlreadyCaught(exception2)) {
          DEBUG_BUILD && debug.log(ALREADY_SEEN_ERROR);
          return eventId;
        }
        const hintWithEventId = {
          event_id: eventId,
          ...hint
        };
        this._process(
          this.eventFromException(exception2, hintWithEventId).then(
            (event) => this._captureEvent(event, hintWithEventId, scope)
          )
        );
        return hintWithEventId.event_id;
      }
      /**
       * Captures a message event and sends it to Sentry.
       *
       * Unlike `captureMessage` exported from every SDK, this method requires that you pass it the current scope.
       */
      captureMessage(message, level, hint, currentScope) {
        const hintWithEventId = {
          event_id: uuid42(),
          ...hint
        };
        const eventMessage = isParameterizedString(message) ? message : String(message);
        const promisedEvent = isPrimitive(message) ? this.eventFromMessage(eventMessage, level, hintWithEventId) : this.eventFromException(message, hintWithEventId);
        this._process(promisedEvent.then((event) => this._captureEvent(event, hintWithEventId, currentScope)));
        return hintWithEventId.event_id;
      }
      /**
       * Captures a manually created event and sends it to Sentry.
       *
       * Unlike `captureEvent` exported from every SDK, this method requires that you pass it the current scope.
       */
      captureEvent(event, hint, currentScope) {
        const eventId = uuid42();
        if (hint?.originalException && checkOrSetAlreadyCaught(hint.originalException)) {
          DEBUG_BUILD && debug.log(ALREADY_SEEN_ERROR);
          return eventId;
        }
        const hintWithEventId = {
          event_id: eventId,
          ...hint
        };
        const sdkProcessingMetadata = event.sdkProcessingMetadata || {};
        const capturedSpanScope = sdkProcessingMetadata.capturedSpanScope;
        const capturedSpanIsolationScope = sdkProcessingMetadata.capturedSpanIsolationScope;
        this._process(
          this._captureEvent(event, hintWithEventId, capturedSpanScope || currentScope, capturedSpanIsolationScope)
        );
        return hintWithEventId.event_id;
      }
      /**
       * Captures a session.
       */
      captureSession(session3) {
        this.sendSession(session3);
        updateSession(session3, { init: false });
      }
      /**
       * Create a cron monitor check in and send it to Sentry. This method is not available on all clients.
       *
       * @param checkIn An object that describes a check in.
       * @param upsertMonitorConfig An optional object that describes a monitor config. Use this if you want
       * to create a monitor automatically when sending a check in.
       * @param scope An optional scope containing event metadata.
       * @returns A string representing the id of the check in.
       */
      /**
       * Get the current Dsn.
       */
      getDsn() {
        return this._dsn;
      }
      /**
       * Get the current options.
       */
      getOptions() {
        return this._options;
      }
      /**
       * Get the SDK metadata.
       * @see SdkMetadata
       */
      getSdkMetadata() {
        return this._options._metadata;
      }
      /**
       * Returns the transport that is used by the client.
       * Please note that the transport gets lazy initialized so it will only be there once the first event has been sent.
       */
      getTransport() {
        return this._transport;
      }
      /**
       * Wait for all events to be sent or the timeout to expire, whichever comes first.
       *
       * @param timeout Maximum time in ms the client should wait for events to be flushed. Omitting this parameter will
       *   cause the client to wait until all events are sent before resolving the promise.
       * @returns A promise that will resolve with `true` if all events are sent before the timeout, or `false` if there are
       * still events in the queue when the timeout is reached.
       */
      // @ts-expect-error - PromiseLike is a subset of Promise
      async flush(timeout2) {
        const transport = this._transport;
        if (!transport) {
          return true;
        }
        this.emit("flush");
        const clientFinished = await this._isClientDoneProcessing(timeout2);
        const transportFlushed = await transport.flush(timeout2);
        return clientFinished && transportFlushed;
      }
      /**
       * Flush the event queue and set the client to `enabled = false`. See {@link Client.flush}.
       *
       * @param {number} timeout Maximum time in ms the client should wait before shutting down. Omitting this parameter will cause
       *   the client to wait until all events are sent before disabling itself.
       * @returns {Promise<boolean>} A promise which resolves to `true` if the flush completes successfully before the timeout, or `false` if
       * it doesn't.
       */
      // @ts-expect-error - PromiseLike is a subset of Promise
      async close(timeout2) {
        const result = await this.flush(timeout2);
        this.getOptions().enabled = false;
        this.emit("close");
        return result;
      }
      /**
       * Get all installed event processors.
       */
      getEventProcessors() {
        return this._eventProcessors;
      }
      /**
       * Adds an event processor that applies to any event processed by this client.
       */
      addEventProcessor(eventProcessor) {
        this._eventProcessors.push(eventProcessor);
      }
      /**
       * Initialize this client.
       * Call this after the client was set on a scope.
       */
      init() {
        if (this._isEnabled() || // Force integrations to be setup even if no DSN was set when we have
        // Spotlight enabled. This is particularly important for browser as we
        // don't support the `spotlight` option there and rely on the users
        // adding the `spotlightBrowserIntegration()` to their integrations which
        // wouldn't get initialized with the check below when there's no DSN set.
        this._options.integrations.some(({ name }) => name.startsWith("Spotlight"))) {
          this._setupIntegrations();
        }
      }
      /**
       * Gets an installed integration by its name.
       *
       * @returns {Integration|undefined} The installed integration or `undefined` if no integration with that `name` was installed.
       */
      getIntegrationByName(integrationName) {
        return this._integrations[integrationName];
      }
      /**
       * Add an integration to the client.
       * This can be used to e.g. lazy load integrations.
       * In most cases, this should not be necessary,
       * and you're better off just passing the integrations via `integrations: []` at initialization time.
       * However, if you find the need to conditionally load & add an integration, you can use `addIntegration` to do so.
       */
      addIntegration(integration) {
        const isAlreadyInstalled = this._integrations[integration.name];
        setupIntegration(this, integration, this._integrations);
        if (!isAlreadyInstalled) {
          afterSetupIntegrations(this, [integration]);
        }
      }
      /**
       * Send a fully prepared event to Sentry.
       */
      sendEvent(event, hint = {}) {
        this.emit("beforeSendEvent", event, hint);
        let env = createEventEnvelope(event, this._dsn, this._options._metadata, this._options.tunnel);
        for (const attachment of hint.attachments || []) {
          env = addItemToEnvelope(env, createAttachmentEnvelopeItem(attachment));
        }
        this.sendEnvelope(env).then((sendResponse) => this.emit("afterSendEvent", event, sendResponse));
      }
      /**
       * Send a session or session aggregrates to Sentry.
       */
      sendSession(session3) {
        const { release: clientReleaseOption, environment: clientEnvironmentOption = DEFAULT_ENVIRONMENT } = this._options;
        if ("aggregates" in session3) {
          const sessionAttrs = session3.attrs || {};
          if (!sessionAttrs.release && !clientReleaseOption) {
            DEBUG_BUILD && debug.warn(MISSING_RELEASE_FOR_SESSION_ERROR);
            return;
          }
          sessionAttrs.release = sessionAttrs.release || clientReleaseOption;
          sessionAttrs.environment = sessionAttrs.environment || clientEnvironmentOption;
          session3.attrs = sessionAttrs;
        } else {
          if (!session3.release && !clientReleaseOption) {
            DEBUG_BUILD && debug.warn(MISSING_RELEASE_FOR_SESSION_ERROR);
            return;
          }
          session3.release = session3.release || clientReleaseOption;
          session3.environment = session3.environment || clientEnvironmentOption;
        }
        this.emit("beforeSendSession", session3);
        const env = createSessionEnvelope(session3, this._dsn, this._options._metadata, this._options.tunnel);
        this.sendEnvelope(env);
      }
      /**
       * Record on the client that an event got dropped (ie, an event that will not be sent to Sentry).
       */
      recordDroppedEvent(reason, category, count = 1) {
        if (this._options.sendClientReports) {
          const key = `${reason}:${category}`;
          DEBUG_BUILD && debug.log(`Recording outcome: "${key}"${count > 1 ? ` (${count} times)` : ""}`);
          this._outcomes[key] = (this._outcomes[key] || 0) + count;
        }
      }
      /* eslint-disable @typescript-eslint/unified-signatures */
      /**
       * Register a callback for whenever a span is started.
       * Receives the span as argument.
       * @returns {() => void} A function that, when executed, removes the registered callback.
       */
      /**
       * Register a hook on this client.
       */
      on(hook, callback) {
        const hookCallbacks = this._hooks[hook] = this._hooks[hook] || /* @__PURE__ */ new Set();
        const uniqueCallback = (...args) => callback(...args);
        hookCallbacks.add(uniqueCallback);
        return () => {
          hookCallbacks.delete(uniqueCallback);
        };
      }
      /** Fire a hook whenever a span starts. */
      /**
       * Emit a hook that was previously registered via `on()`.
       */
      emit(hook, ...rest) {
        const callbacks = this._hooks[hook];
        if (callbacks) {
          callbacks.forEach((callback) => callback(...rest));
        }
      }
      /**
       * Send an envelope to Sentry.
       */
      // @ts-expect-error - PromiseLike is a subset of Promise
      async sendEnvelope(envelope) {
        this.emit("beforeEnvelope", envelope);
        if (this._isEnabled() && this._transport) {
          try {
            return await this._transport.send(envelope);
          } catch (reason) {
            DEBUG_BUILD && debug.error("Error while sending envelope:", reason);
            return {};
          }
        }
        DEBUG_BUILD && debug.error("Transport disabled");
        return {};
      }
      /* eslint-enable @typescript-eslint/unified-signatures */
      /** Setup integrations for this client. */
      _setupIntegrations() {
        const { integrations } = this._options;
        this._integrations = setupIntegrations(this, integrations);
        afterSetupIntegrations(this, integrations);
      }
      /** Updates existing session based on the provided event */
      _updateSessionFromEvent(session3, event) {
        let crashed = event.level === "fatal";
        let errored = false;
        const exceptions = event.exception?.values;
        if (exceptions) {
          errored = true;
          for (const ex of exceptions) {
            const mechanism = ex.mechanism;
            if (mechanism?.handled === false) {
              crashed = true;
              break;
            }
          }
        }
        const sessionNonTerminal = session3.status === "ok";
        const shouldUpdateAndSend = sessionNonTerminal && session3.errors === 0 || sessionNonTerminal && crashed;
        if (shouldUpdateAndSend) {
          updateSession(session3, {
            ...crashed && { status: "crashed" },
            errors: session3.errors || Number(errored || crashed)
          });
          this.captureSession(session3);
        }
      }
      /**
       * Determine if the client is finished processing. Returns a promise because it will wait `timeout` ms before saying
       * "no" (resolving to `false`) in order to give the client a chance to potentially finish first.
       *
       * @param timeout The time, in ms, after which to resolve to `false` if the client is still busy. Passing `0` (or not
       * passing anything) will make the promise wait as long as it takes for processing to finish before resolving to
       * `true`.
       * @returns A promise which will resolve to `true` if processing is already done or finishes before the timeout, and
       * `false` otherwise
       */
      async _isClientDoneProcessing(timeout2) {
        let ticked = 0;
        while (!timeout2 || ticked < timeout2) {
          await new Promise((resolve14) => setTimeout(resolve14, 1));
          if (!this._numProcessing) {
            return true;
          }
          ticked++;
        }
        return false;
      }
      /** Determines whether this SDK is enabled and a transport is present. */
      _isEnabled() {
        return this.getOptions().enabled !== false && this._transport !== void 0;
      }
      /**
       * Adds common information to events.
       *
       * The information includes release and environment from `options`,
       * breadcrumbs and context (extra, tags and user) from the scope.
       *
       * Information that is already present in the event is never overwritten. For
       * nested objects, such as the context, keys are merged.
       *
       * @param event The original event.
       * @param hint May contain additional information about the original exception.
       * @param currentScope A scope containing event metadata.
       * @returns A new event with more information.
       */
      _prepareEvent(event, hint, currentScope, isolationScope) {
        const options = this.getOptions();
        const integrations = Object.keys(this._integrations);
        if (!hint.integrations && integrations?.length) {
          hint.integrations = integrations;
        }
        this.emit("preprocessEvent", event, hint);
        if (!event.type) {
          isolationScope.setLastEventId(event.event_id || hint.event_id);
        }
        return prepareEvent(options, event, hint, currentScope, this, isolationScope).then((evt) => {
          if (evt === null) {
            return evt;
          }
          this.emit("postprocessEvent", evt, hint);
          evt.contexts = {
            trace: getTraceContextFromScope(currentScope),
            ...evt.contexts
          };
          const dynamicSamplingContext = getDynamicSamplingContextFromScope(this, currentScope);
          evt.sdkProcessingMetadata = {
            dynamicSamplingContext,
            ...evt.sdkProcessingMetadata
          };
          return evt;
        });
      }
      /**
       * Processes the event and logs an error in case of rejection
       * @param event
       * @param hint
       * @param scope
       */
      _captureEvent(event, hint = {}, currentScope = getCurrentScope(), isolationScope = getIsolationScope()) {
        if (DEBUG_BUILD && isErrorEvent2(event)) {
          debug.log(`Captured error event \`${getPossibleEventMessages(event)[0] || "<unknown>"}\``);
        }
        return this._processEvent(event, hint, currentScope, isolationScope).then(
          (finalEvent) => {
            return finalEvent.event_id;
          },
          (reason) => {
            if (DEBUG_BUILD) {
              if (_isDoNotSendEventError(reason)) {
                debug.log(reason.message);
              } else if (_isInternalError(reason)) {
                debug.warn(reason.message);
              } else {
                debug.warn(reason);
              }
            }
            return void 0;
          }
        );
      }
      /**
       * Processes an event (either error or message) and sends it to Sentry.
       *
       * This also adds breadcrumbs and context information to the event. However,
       * platform specific meta data (such as the User's IP address) must be added
       * by the SDK implementor.
       *
       *
       * @param event The event to send to Sentry.
       * @param hint May contain additional information about the original exception.
       * @param currentScope A scope containing event metadata.
       * @returns A SyncPromise that resolves with the event or rejects in case event was/will not be send.
       */
      _processEvent(event, hint, currentScope, isolationScope) {
        const options = this.getOptions();
        const { sampleRate } = options;
        const isTransaction = isTransactionEvent(event);
        const isError2 = isErrorEvent2(event);
        const eventType = event.type || "error";
        const beforeSendLabel = `before send for type \`${eventType}\``;
        const parsedSampleRate = typeof sampleRate === "undefined" ? void 0 : parseSampleRate(sampleRate);
        if (isError2 && typeof parsedSampleRate === "number" && Math.random() > parsedSampleRate) {
          this.recordDroppedEvent("sample_rate", "error");
          return rejectedSyncPromise(
            _makeDoNotSendEventError(
              `Discarding event because it's not included in the random sample (sampling rate = ${sampleRate})`
            )
          );
        }
        const dataCategory = eventType === "replay_event" ? "replay" : eventType;
        return this._prepareEvent(event, hint, currentScope, isolationScope).then((prepared) => {
          if (prepared === null) {
            this.recordDroppedEvent("event_processor", dataCategory);
            throw _makeDoNotSendEventError("An event processor returned `null`, will not send event.");
          }
          const isInternalException = hint.data && hint.data.__sentry__ === true;
          if (isInternalException) {
            return prepared;
          }
          const result = processBeforeSend(this, options, prepared, hint);
          return _validateBeforeSendResult(result, beforeSendLabel);
        }).then((processedEvent) => {
          if (processedEvent === null) {
            this.recordDroppedEvent("before_send", dataCategory);
            if (isTransaction) {
              const spans = event.spans || [];
              const spanCount = 1 + spans.length;
              this.recordDroppedEvent("before_send", "span", spanCount);
            }
            throw _makeDoNotSendEventError(`${beforeSendLabel} returned \`null\`, will not send event.`);
          }
          const session3 = currentScope.getSession() || isolationScope.getSession();
          if (isError2 && session3) {
            this._updateSessionFromEvent(session3, processedEvent);
          }
          if (isTransaction) {
            const spanCountBefore = processedEvent.sdkProcessingMetadata?.spanCountBeforeProcessing || 0;
            const spanCountAfter = processedEvent.spans ? processedEvent.spans.length : 0;
            const droppedSpanCount = spanCountBefore - spanCountAfter;
            if (droppedSpanCount > 0) {
              this.recordDroppedEvent("before_send", "span", droppedSpanCount);
            }
          }
          const transactionInfo = processedEvent.transaction_info;
          if (isTransaction && transactionInfo && processedEvent.transaction !== event.transaction) {
            const source = "custom";
            processedEvent.transaction_info = {
              ...transactionInfo,
              source
            };
          }
          this.sendEvent(processedEvent, hint);
          return processedEvent;
        }).then(null, (reason) => {
          if (_isDoNotSendEventError(reason) || _isInternalError(reason)) {
            throw reason;
          }
          this.captureException(reason, {
            mechanism: {
              handled: false,
              type: "internal"
            },
            data: {
              __sentry__: true
            },
            originalException: reason
          });
          throw _makeInternalError(
            `Event processing pipeline threw an error, original event will not be sent. Details have been sent as a new event.
Reason: ${reason}`
          );
        });
      }
      /**
       * Occupies the client with processing and event
       */
      _process(promise2) {
        this._numProcessing++;
        void promise2.then(
          (value) => {
            this._numProcessing--;
            return value;
          },
          (reason) => {
            this._numProcessing--;
            return reason;
          }
        );
      }
      /**
       * Clears outcomes on this client and returns them.
       */
      _clearOutcomes() {
        const outcomes = this._outcomes;
        this._outcomes = {};
        return Object.entries(outcomes).map(([key, quantity]) => {
          const [reason, category] = key.split(":");
          return {
            reason,
            category,
            quantity
          };
        });
      }
      /**
       * Sends client reports as an envelope.
       */
      _flushOutcomes() {
        DEBUG_BUILD && debug.log("Flushing outcomes...");
        const outcomes = this._clearOutcomes();
        if (outcomes.length === 0) {
          DEBUG_BUILD && debug.log("No outcomes to send");
          return;
        }
        if (!this._dsn) {
          DEBUG_BUILD && debug.log("No dsn provided, will not send outcomes");
          return;
        }
        DEBUG_BUILD && debug.log("Sending outcomes:", outcomes);
        const envelope = createClientReportEnvelope(outcomes, this._options.tunnel && dsnToString(this._dsn));
        this.sendEnvelope(envelope);
      }
      /**
       * Creates an {@link Event} from all inputs to `captureException` and non-primitive inputs to `captureMessage`.
       */
    };
  }
});

