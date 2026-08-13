// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+opentelemetry@10.17.0_@opentelemetry+api@1.9.0_@opentelemetry+context-async-hoo_d5a6641c7a5b84a1a8019a4caf69bf59/node_modules/@sentry/opentelemetry/build/esm/index.js
function getParentSpanId(span) {
  if ("parentSpanId" in span) {
    return span.parentSpanId;
  } else if ("parentSpanContext" in span) {
    return span.parentSpanContext?.spanId;
  }
  return void 0;
}
function spanHasAttributes(span) {
  const castSpan = span;
  return !!castSpan.attributes && typeof castSpan.attributes === "object";
}
function spanHasKind(span) {
  const castSpan = span;
  return typeof castSpan.kind === "number";
}
function spanHasStatus(span) {
  const castSpan = span;
  return !!castSpan.status;
}
function spanHasName(span) {
  const castSpan = span;
  return !!castSpan.name;
}
function getRequestSpanData(span) {
  if (!spanHasAttributes(span)) {
    return {};
  }
  const maybeUrlAttribute = span.attributes[ATTR_URL_FULL2] || span.attributes[SEMATTRS_HTTP_URL2];
  const data = {
    url: maybeUrlAttribute,
    // eslint-disable-next-line deprecation/deprecation
    "http.method": span.attributes[ATTR_HTTP_REQUEST_METHOD2] || span.attributes[SEMATTRS_HTTP_METHOD2]
  };
  if (!data["http.method"] && data.url) {
    data["http.method"] = "GET";
  }
  try {
    if (typeof maybeUrlAttribute === "string") {
      const url3 = parseUrl(maybeUrlAttribute);
      data.url = getSanitizedUrlString(url3);
      if (url3.search) {
        data["http.query"] = url3.search;
      }
      if (url3.hash) {
        data["http.fragment"] = url3.hash;
      }
    }
  } catch {
  }
  return data;
}
function getSpanKind(span) {
  if (spanHasKind(span)) {
    return span.kind;
  }
  return SpanKind.INTERNAL;
}
function getScopesFromContext(context2) {
  return context2.getValue(SENTRY_SCOPES_CONTEXT_KEY);
}
function setScopesOnContext(context2, scopes) {
  return context2.setValue(SENTRY_SCOPES_CONTEXT_KEY, scopes);
}
function setContextOnScope(scope, context2) {
  addNonEnumerableProperty(scope, SCOPE_CONTEXT_FIELD, context2);
}
function getContextFromScope(scope) {
  return scope[SCOPE_CONTEXT_FIELD];
}
function getSamplingDecision(spanContext) {
  const { traceFlags, traceState } = spanContext;
  const sampledNotRecording = traceState ? traceState.get(SENTRY_TRACE_STATE_SAMPLED_NOT_RECORDING) === "1" : false;
  if (traceFlags === TraceFlags.SAMPLED) {
    return true;
  }
  if (sampledNotRecording) {
    return false;
  }
  const dscString = traceState ? traceState.get(SENTRY_TRACE_STATE_DSC) : void 0;
  const dsc = dscString ? baggageHeaderToDynamicSamplingContext(dscString) : void 0;
  if (dsc?.sampled === "true") {
    return true;
  }
  if (dsc?.sampled === "false") {
    return false;
  }
  return void 0;
}
function inferSpanData(spanName, attributes2, kind) {
  const httpMethod = attributes2[ATTR_HTTP_REQUEST_METHOD2] || attributes2[SEMATTRS_HTTP_METHOD2];
  if (httpMethod) {
    return descriptionForHttpMethod({ attributes: attributes2, name: spanName, kind }, httpMethod);
  }
  const dbSystem = attributes2[SEMATTRS_DB_SYSTEM2];
  const opIsCache = typeof attributes2[SEMANTIC_ATTRIBUTE_SENTRY_OP] === "string" && attributes2[SEMANTIC_ATTRIBUTE_SENTRY_OP].startsWith("cache.");
  if (dbSystem && !opIsCache) {
    return descriptionForDbSystem({ attributes: attributes2, name: spanName });
  }
  const customSourceOrRoute = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] === "custom" ? "custom" : "route";
  const rpcService = attributes2[SEMATTRS_RPC_SERVICE2];
  if (rpcService) {
    return {
      ...getUserUpdatedNameAndSource(spanName, attributes2, "route"),
      op: "rpc"
    };
  }
  const messagingSystem = attributes2[SEMATTRS_MESSAGING_SYSTEM2];
  if (messagingSystem) {
    return {
      ...getUserUpdatedNameAndSource(spanName, attributes2, customSourceOrRoute),
      op: "message"
    };
  }
  const faasTrigger = attributes2[SEMATTRS_FAAS_TRIGGER2];
  if (faasTrigger) {
    return {
      ...getUserUpdatedNameAndSource(spanName, attributes2, customSourceOrRoute),
      op: faasTrigger.toString()
    };
  }
  return { op: void 0, description: spanName, source: "custom" };
}
function parseSpanDescription(span) {
  const attributes2 = spanHasAttributes(span) ? span.attributes : {};
  const name = spanHasName(span) ? span.name : "<unknown>";
  const kind = getSpanKind(span);
  return inferSpanData(name, attributes2, kind);
}
function descriptionForDbSystem({ attributes: attributes2, name }) {
  const userDefinedName = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
  if (typeof userDefinedName === "string") {
    return {
      op: "db",
      description: userDefinedName,
      source: attributes2[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] || "custom"
    };
  }
  if (attributes2[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] === "custom") {
    return { op: "db", description: name, source: "custom" };
  }
  const statement = attributes2[SEMATTRS_DB_STATEMENT2];
  const description = statement ? statement.toString() : name;
  return { op: "db", description, source: "task" };
}
function descriptionForHttpMethod({ name, kind, attributes: attributes2 }, httpMethod) {
  const opParts = ["http"];
  switch (kind) {
    case SpanKind.CLIENT:
      opParts.push("client");
      break;
    case SpanKind.SERVER:
      opParts.push("server");
      break;
  }
  if (attributes2["sentry.http.prefetch"]) {
    opParts.push("prefetch");
  }
  const { urlPath, url: url3, query, fragment, hasRoute } = getSanitizedUrl(attributes2, kind);
  if (!urlPath) {
    return { ...getUserUpdatedNameAndSource(name, attributes2), op: opParts.join(".") };
  }
  const graphqlOperationsAttribute = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_GRAPHQL_OPERATION];
  const baseDescription = `${httpMethod} ${urlPath}`;
  const inferredDescription = graphqlOperationsAttribute ? `${baseDescription} (${getGraphqlOperationNamesFromAttribute(graphqlOperationsAttribute)})` : baseDescription;
  const inferredSource = hasRoute || urlPath === "/" ? "route" : "url";
  const data = {};
  if (url3) {
    data.url = url3;
  }
  if (query) {
    data["http.query"] = query;
  }
  if (fragment) {
    data["http.fragment"] = fragment;
  }
  const isClientOrServerKind = kind === SpanKind.CLIENT || kind === SpanKind.SERVER;
  const origin = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN] || "manual";
  const isManualSpan = !`${origin}`.startsWith("auto");
  const alreadyHasCustomSource = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] === "custom";
  const customSpanName = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
  const useInferredDescription = !alreadyHasCustomSource && customSpanName == null && (isClientOrServerKind || !isManualSpan);
  const { description, source } = useInferredDescription ? { description: inferredDescription, source: inferredSource } : getUserUpdatedNameAndSource(name, attributes2);
  return {
    op: opParts.join("."),
    description,
    source,
    data
  };
}
function getGraphqlOperationNamesFromAttribute(attr) {
  if (Array.isArray(attr)) {
    const sorted = attr.slice().sort();
    if (sorted.length <= 5) {
      return sorted.join(", ");
    } else {
      return `${sorted.slice(0, 5).join(", ")}, +${sorted.length - 5}`;
    }
  }
  return `${attr}`;
}
function getSanitizedUrl(attributes2, kind) {
  const httpTarget = attributes2[SEMATTRS_HTTP_TARGET2];
  const httpUrl2 = attributes2[SEMATTRS_HTTP_URL2] || attributes2[ATTR_URL_FULL2];
  const httpRoute = attributes2[ATTR_HTTP_ROUTE2];
  const parsedUrl = typeof httpUrl2 === "string" ? parseUrl(httpUrl2) : void 0;
  const url3 = parsedUrl ? getSanitizedUrlString(parsedUrl) : void 0;
  const query = parsedUrl?.search || void 0;
  const fragment = parsedUrl?.hash || void 0;
  if (typeof httpRoute === "string") {
    return { urlPath: httpRoute, url: url3, query, fragment, hasRoute: true };
  }
  if (kind === SpanKind.SERVER && typeof httpTarget === "string") {
    return { urlPath: stripUrlQueryAndFragment(httpTarget), url: url3, query, fragment, hasRoute: false };
  }
  if (parsedUrl) {
    return { urlPath: url3, url: url3, query, fragment, hasRoute: false };
  }
  if (typeof httpTarget === "string") {
    return { urlPath: stripUrlQueryAndFragment(httpTarget), url: url3, query, fragment, hasRoute: false };
  }
  return { urlPath: void 0, url: url3, query, fragment, hasRoute: false };
}
function getUserUpdatedNameAndSource(originalName, attributes2, fallbackSource = "custom") {
  const source = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE] || fallbackSource;
  const description = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
  if (description && typeof description === "string") {
    return {
      description,
      source
    };
  }
  return { description: originalName, source };
}
function getActiveSpan3() {
  return trace.getActiveSpan();
}
function makeTraceState({
  dsc,
  sampled
}) {
  const dscString = dsc ? dynamicSamplingContextToSentryBaggageHeader(dsc) : void 0;
  const traceStateBase = new import_core25.TraceState();
  const traceStateWithDsc = dscString ? traceStateBase.set(SENTRY_TRACE_STATE_DSC, dscString) : traceStateBase;
  return sampled === false ? traceStateWithDsc.set(SENTRY_TRACE_STATE_SAMPLED_NOT_RECORDING, "1") : traceStateWithDsc;
}
function setIsSetup(element) {
  setupElements.add(element);
}
function shouldPropagateTraceForUrl(url3, tracePropagationTargets, decisionMap) {
  if (typeof url3 !== "string" || !tracePropagationTargets) {
    return true;
  }
  const cachedDecision = decisionMap?.get(url3);
  if (cachedDecision !== void 0) {
    DEBUG_BUILD3 && !cachedDecision && debug.log(NOT_PROPAGATED_MESSAGE, url3);
    return cachedDecision;
  }
  const decision = stringMatchesSomePattern(url3, tracePropagationTargets);
  decisionMap?.set(url3, decision);
  DEBUG_BUILD3 && !decision && debug.log(NOT_PROPAGATED_MESSAGE, url3);
  return decision;
}
function getInjectionData(context2, options = {}) {
  const span = trace.getSpan(context2);
  if (span?.spanContext().isRemote) {
    const spanContext = span.spanContext();
    const dynamicSamplingContext2 = getDynamicSamplingContextFromSpan(span);
    return {
      dynamicSamplingContext: dynamicSamplingContext2,
      traceId: spanContext.traceId,
      spanId: void 0,
      sampled: getSamplingDecision(spanContext)
      // TODO: Do we need to change something here?
    };
  }
  if (span) {
    const spanContext = span.spanContext();
    const dynamicSamplingContext2 = getDynamicSamplingContextFromSpan(span);
    return {
      dynamicSamplingContext: dynamicSamplingContext2,
      traceId: spanContext.traceId,
      spanId: spanContext.spanId,
      sampled: getSamplingDecision(spanContext)
      // TODO: Do we need to change something here?
    };
  }
  const scope = options.scope || getScopesFromContext(context2)?.scope || getCurrentScope();
  const client = options.client || getClient();
  const propagationContext = scope.getPropagationContext();
  const dynamicSamplingContext = client ? getDynamicSamplingContextFromScope(client, scope) : void 0;
  return {
    dynamicSamplingContext,
    traceId: propagationContext.traceId,
    spanId: propagationContext.propagationSpanId,
    sampled: propagationContext.sampled
  };
}
function getContextWithRemoteActiveSpan(ctx, { sentryTrace, baggage }) {
  const propagationContext = propagationContextFromHeaders(sentryTrace, baggage);
  const { traceId, parentSpanId, sampled, dsc } = propagationContext;
  const client = getClient();
  const incomingDsc = baggageHeaderToDynamicSamplingContext(baggage);
  if (!parentSpanId || client && !shouldContinueTrace(client, incomingDsc?.org_id)) {
    return ctx;
  }
  const spanContext = generateRemoteSpanContext({
    traceId,
    spanId: parentSpanId,
    sampled,
    dsc
  });
  return trace.setSpanContext(ctx, spanContext);
}
function continueTraceAsRemoteSpan(ctx, options, callback) {
  const ctxWithSpanContext = ensureScopesOnContext(getContextWithRemoteActiveSpan(ctx, options));
  return context.with(ctxWithSpanContext, callback);
}
function ensureScopesOnContext(ctx) {
  const scopes = getScopesFromContext(ctx);
  const newScopes = {
    // If we have no scope here, this is most likely either the root context or a context manually derived from it
    // In this case, we want to fork the current scope, to ensure we do not pollute the root scope
    scope: scopes ? scopes.scope : getCurrentScope().clone(),
    isolationScope: scopes ? scopes.isolationScope : getIsolationScope()
  };
  return setScopesOnContext(ctx, newScopes);
}
function getExistingBaggage(carrier) {
  try {
    const baggage = carrier[SENTRY_BAGGAGE_HEADER];
    return Array.isArray(baggage) ? baggage.join(",") : baggage;
  } catch {
    return void 0;
  }
}
function getCurrentURL(span) {
  const spanData = spanToJSON(span).data;
  const urlAttribute = spanData[SEMATTRS_HTTP_URL2] || spanData[ATTR_URL_FULL2];
  if (typeof urlAttribute === "string") {
    return urlAttribute;
  }
  const urlTraceState = span.spanContext().traceState?.get(SENTRY_TRACE_STATE_URL);
  if (urlTraceState) {
    return urlTraceState;
  }
  return void 0;
}
function generateRemoteSpanContext({
  spanId,
  traceId,
  sampled,
  dsc
}) {
  const traceState = makeTraceState({
    dsc,
    sampled
  });
  const spanContext = {
    traceId,
    spanId,
    isRemote: true,
    traceFlags: sampled ? TraceFlags.SAMPLED : TraceFlags.NONE,
    traceState
  };
  return spanContext;
}
function startSpan2(options, callback) {
  const tracer = getTracer2();
  const { name, parentSpan: customParentSpan } = options;
  const wrapper = getActiveSpanWrapper(customParentSpan);
  return wrapper(() => {
    const activeCtx = getContext(options.scope, options.forceTransaction);
    const shouldSkipSpan = options.onlyIfParent && !trace.getSpan(activeCtx);
    const ctx = shouldSkipSpan ? (0, import_core25.suppressTracing)(activeCtx) : activeCtx;
    const spanOptions = getSpanOptions(options);
    return tracer.startActiveSpan(name, spanOptions, ctx, (span) => {
      return handleCallbackErrors(
        () => callback(span),
        () => {
          if (spanToJSON(span).status === void 0) {
            span.setStatus({ code: SpanStatusCode.ERROR });
          }
        },
        () => span.end()
      );
    });
  });
}
function startSpanManual2(options, callback) {
  const tracer = getTracer2();
  const { name, parentSpan: customParentSpan } = options;
  const wrapper = getActiveSpanWrapper(customParentSpan);
  return wrapper(() => {
    const activeCtx = getContext(options.scope, options.forceTransaction);
    const shouldSkipSpan = options.onlyIfParent && !trace.getSpan(activeCtx);
    const ctx = shouldSkipSpan ? (0, import_core25.suppressTracing)(activeCtx) : activeCtx;
    const spanOptions = getSpanOptions(options);
    return tracer.startActiveSpan(name, spanOptions, ctx, (span) => {
      return handleCallbackErrors(
        () => callback(span, () => span.end()),
        () => {
          if (spanToJSON(span).status === void 0) {
            span.setStatus({ code: SpanStatusCode.ERROR });
          }
        }
      );
    });
  });
}
function startInactiveSpan2(options) {
  const tracer = getTracer2();
  const { name, parentSpan: customParentSpan } = options;
  const wrapper = getActiveSpanWrapper(customParentSpan);
  return wrapper(() => {
    const activeCtx = getContext(options.scope, options.forceTransaction);
    const shouldSkipSpan = options.onlyIfParent && !trace.getSpan(activeCtx);
    const ctx = shouldSkipSpan ? (0, import_core25.suppressTracing)(activeCtx) : activeCtx;
    const spanOptions = getSpanOptions(options);
    const span = tracer.startSpan(name, spanOptions, ctx);
    return span;
  });
}
function withActiveSpan2(span, callback) {
  const newContextWithActiveSpan = span ? trace.setSpan(context.active(), span) : trace.deleteSpan(context.active());
  return context.with(newContextWithActiveSpan, () => callback(getCurrentScope()));
}
function getTracer2() {
  const client = getClient();
  return client?.tracer || trace.getTracer("@sentry/opentelemetry", SDK_VERSION);
}
function getSpanOptions(options) {
  const { startTime, attributes: attributes2, kind, op, links } = options;
  const fixedStartTime = typeof startTime === "number" ? ensureTimestampInMilliseconds(startTime) : startTime;
  return {
    attributes: op ? {
      [SEMANTIC_ATTRIBUTE_SENTRY_OP]: op,
      ...attributes2
    } : attributes2,
    kind,
    links,
    startTime: fixedStartTime
  };
}
function ensureTimestampInMilliseconds(timestamp2) {
  const isMs = timestamp2 < 9999999999;
  return isMs ? timestamp2 * 1e3 : timestamp2;
}
function getContext(scope, forceTransaction) {
  const ctx = getContextForScope(scope);
  const parentSpan = trace.getSpan(ctx);
  if (!parentSpan) {
    return ctx;
  }
  if (!forceTransaction) {
    return ctx;
  }
  const ctxWithoutSpan = trace.deleteSpan(ctx);
  const { spanId, traceId } = parentSpan.spanContext();
  const sampled = getSamplingDecision(parentSpan.spanContext());
  const rootSpan = getRootSpan(parentSpan);
  const dsc = getDynamicSamplingContextFromSpan(rootSpan);
  const traceState = makeTraceState({
    dsc,
    sampled
  });
  const spanOptions = {
    traceId,
    spanId,
    isRemote: true,
    traceFlags: sampled ? TraceFlags.SAMPLED : TraceFlags.NONE,
    traceState
  };
  const ctxWithSpanContext = trace.setSpanContext(ctxWithoutSpan, spanOptions);
  return ctxWithSpanContext;
}
function getContextForScope(scope) {
  if (scope) {
    const ctx = getContextFromScope(scope);
    if (ctx) {
      return ctx;
    }
  }
  return context.active();
}
function continueTrace2(options, callback) {
  return continueTraceAsRemoteSpan(context.active(), options, callback);
}
function getTraceContextForScope(client, scope) {
  const ctx = getContextFromScope(scope);
  const span = ctx && trace.getSpan(ctx);
  const traceContext = span ? spanToTraceContext(span) : getTraceContextFromScope(scope);
  const dynamicSamplingContext = span ? getDynamicSamplingContextFromSpan(span) : getDynamicSamplingContextFromScope(client, scope);
  return [dynamicSamplingContext, traceContext];
}
function getActiveSpanWrapper(parentSpan) {
  return parentSpan !== void 0 ? (callback) => {
    return withActiveSpan2(parentSpan, callback);
  } : (callback) => callback();
}
function suppressTracing2(callback) {
  const ctx = (0, import_core25.suppressTracing)(context.active());
  return context.with(ctx, callback);
}
function getTraceData2({
  span,
  scope,
  client
} = {}) {
  let ctx = (scope && getContextFromScope(scope)) ?? context.active();
  if (span) {
    const { scope: scope2 } = getCapturedScopesOnSpan(span);
    ctx = scope2 && getContextFromScope(scope2) || trace.setSpan(context.active(), span);
  }
  const { traceId, spanId, sampled, dynamicSamplingContext } = getInjectionData(ctx, { scope, client });
  return {
    "sentry-trace": generateSentryTraceHeader(traceId, spanId, sampled),
    baggage: dynamicSamplingContextToSentryBaggageHeader(dynamicSamplingContext)
  };
}
function setOpenTelemetryContextAsyncContextStrategy() {
  function getScopes() {
    const ctx = context.active();
    const scopes = getScopesFromContext(ctx);
    if (scopes) {
      return scopes;
    }
    return {
      scope: getDefaultCurrentScope(),
      isolationScope: getDefaultIsolationScope()
    };
  }
  function withScope3(callback) {
    const ctx = context.active();
    return context.with(ctx, () => {
      return callback(getCurrentScope2());
    });
  }
  function withSetScope2(scope, callback) {
    const ctx = getContextFromScope(scope) || context.active();
    return context.with(ctx.setValue(SENTRY_FORK_SET_SCOPE_CONTEXT_KEY, scope), () => {
      return callback(scope);
    });
  }
  function withIsolationScope3(callback) {
    const ctx = context.active();
    return context.with(ctx.setValue(SENTRY_FORK_ISOLATION_SCOPE_CONTEXT_KEY, true), () => {
      return callback(getIsolationScope2());
    });
  }
  function withSetIsolationScope(isolationScope, callback) {
    const ctx = context.active();
    return context.with(ctx.setValue(SENTRY_FORK_SET_ISOLATION_SCOPE_CONTEXT_KEY, isolationScope), () => {
      return callback(getIsolationScope2());
    });
  }
  function getCurrentScope2() {
    return getScopes().scope;
  }
  function getIsolationScope2() {
    return getScopes().isolationScope;
  }
  setAsyncContextStrategy({
    withScope: withScope3,
    withSetScope: withSetScope2,
    withSetIsolationScope,
    withIsolationScope: withIsolationScope3,
    getCurrentScope: getCurrentScope2,
    getIsolationScope: getIsolationScope2,
    startSpan: startSpan2,
    startSpanManual: startSpanManual2,
    startInactiveSpan: startInactiveSpan2,
    getActiveSpan: getActiveSpan3,
    suppressTracing: suppressTracing2,
    getTraceData: getTraceData2,
    continueTrace: continueTrace2,
    // The types here don't fully align, because our own `Span` type is narrower
    // than the OTEL one - but this is OK for here, as we now we'll only have OTEL spans passed around
    withActiveSpan: withActiveSpan2
  });
}
function wrapContextManagerClass(ContextManagerClass) {
  class SentryContextManager2 extends ContextManagerClass {
    constructor(...args) {
      super(...args);
      setIsSetup("SentryContextManager");
    }
    /**
     * Overwrite with() of the original AsyncLocalStorageContextManager
     * to ensure we also create new scopes per context.
     */
    with(context2, fn, thisArg, ...args) {
      const currentScopes = getScopesFromContext(context2);
      const currentScope = currentScopes?.scope || getCurrentScope();
      const currentIsolationScope = currentScopes?.isolationScope || getIsolationScope();
      const shouldForkIsolationScope = context2.getValue(SENTRY_FORK_ISOLATION_SCOPE_CONTEXT_KEY) === true;
      const scope = context2.getValue(SENTRY_FORK_SET_SCOPE_CONTEXT_KEY);
      const isolationScope = context2.getValue(SENTRY_FORK_SET_ISOLATION_SCOPE_CONTEXT_KEY);
      const newCurrentScope = scope || currentScope.clone();
      const newIsolationScope = isolationScope || (shouldForkIsolationScope ? currentIsolationScope.clone() : currentIsolationScope);
      const scopes = { scope: newCurrentScope, isolationScope: newIsolationScope };
      const ctx1 = setScopesOnContext(context2, scopes);
      const ctx2 = ctx1.deleteValue(SENTRY_FORK_ISOLATION_SCOPE_CONTEXT_KEY).deleteValue(SENTRY_FORK_SET_SCOPE_CONTEXT_KEY).deleteValue(SENTRY_FORK_SET_ISOLATION_SCOPE_CONTEXT_KEY);
      setContextOnScope(newCurrentScope, ctx2);
      return super.with(ctx2, fn, thisArg, ...args);
    }
  }
  return SentryContextManager2;
}
function groupSpansWithParents(spans) {
  const nodeMap = /* @__PURE__ */ new Map();
  for (const span of spans) {
    createOrUpdateSpanNodeAndRefs(nodeMap, span);
  }
  return Array.from(nodeMap, function([_id, spanNode]) {
    return spanNode;
  });
}
function getLocalParentId(span) {
  const parentIsRemote = span.attributes[SEMANTIC_ATTRIBUTE_SENTRY_PARENT_IS_REMOTE] === true;
  return !parentIsRemote ? getParentSpanId(span) : void 0;
}
function createOrUpdateSpanNodeAndRefs(nodeMap, span) {
  const id = span.spanContext().spanId;
  const parentId = getLocalParentId(span);
  if (!parentId) {
    createOrUpdateNode(nodeMap, { id, span, children: [] });
    return;
  }
  const parentNode = createOrGetParentNode(nodeMap, parentId);
  const node3 = createOrUpdateNode(nodeMap, { id, span, parentNode, children: [] });
  parentNode.children.push(node3);
}
function createOrGetParentNode(nodeMap, id) {
  const existing = nodeMap.get(id);
  if (existing) {
    return existing;
  }
  return createOrUpdateNode(nodeMap, { id, children: [] });
}
function createOrUpdateNode(nodeMap, spanNode) {
  const existing = nodeMap.get(spanNode.id);
  if (existing?.span) {
    return existing;
  }
  if (existing && !existing.span) {
    existing.span = spanNode.span;
    existing.parentNode = spanNode.parentNode;
    return existing;
  }
  nodeMap.set(spanNode.id, spanNode);
  return spanNode;
}
function mapStatus(span) {
  const attributes2 = spanHasAttributes(span) ? span.attributes : {};
  const status = spanHasStatus(span) ? span.status : void 0;
  if (status) {
    if (status.code === SpanStatusCode.OK) {
      return { code: SPAN_STATUS_OK };
    } else if (status.code === SpanStatusCode.ERROR) {
      if (typeof status.message === "undefined") {
        const inferredStatus2 = inferStatusFromAttributes(attributes2);
        if (inferredStatus2) {
          return inferredStatus2;
        }
      }
      if (status.message && isStatusErrorMessageValid(status.message)) {
        return { code: SPAN_STATUS_ERROR, message: status.message };
      } else {
        return { code: SPAN_STATUS_ERROR, message: "unknown_error" };
      }
    }
  }
  const inferredStatus = inferStatusFromAttributes(attributes2);
  if (inferredStatus) {
    return inferredStatus;
  }
  if (status?.code === SpanStatusCode.UNSET) {
    return { code: SPAN_STATUS_OK };
  } else {
    return { code: SPAN_STATUS_ERROR, message: "unknown_error" };
  }
}
function inferStatusFromAttributes(attributes2) {
  const httpCodeAttribute = attributes2[ATTR_HTTP_RESPONSE_STATUS_CODE2] || attributes2[SEMATTRS_HTTP_STATUS_CODE2];
  const grpcCodeAttribute = attributes2[SEMATTRS_RPC_GRPC_STATUS_CODE2];
  const numberHttpCode = typeof httpCodeAttribute === "number" ? httpCodeAttribute : typeof httpCodeAttribute === "string" ? parseInt(httpCodeAttribute) : void 0;
  if (typeof numberHttpCode === "number") {
    return getSpanStatusFromHttpCode(numberHttpCode);
  }
  if (typeof grpcCodeAttribute === "string") {
    return { code: SPAN_STATUS_ERROR, message: canonicalGrpcErrorCodesMap[grpcCodeAttribute] || "unknown_error" };
  }
  return void 0;
}
function parseSpan(span) {
  const attributes2 = span.attributes;
  const origin = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN];
  const op = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_OP];
  const source = attributes2[SEMANTIC_ATTRIBUTE_SENTRY_SOURCE];
  return { origin, op, source };
}
function createTransactionForOtelSpan(span) {
  const { op, description, data, origin = "manual", source } = getSpanData(span);
  const capturedSpanScopes = getCapturedScopesOnSpan(span);
  const sampleRate = span.attributes[SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE];
  const attributes2 = {
    [SEMANTIC_ATTRIBUTE_SENTRY_SOURCE]: source,
    [SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]: sampleRate,
    [SEMANTIC_ATTRIBUTE_SENTRY_OP]: op,
    [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: origin,
    ...data,
    ...removeSentryAttributes(span.attributes)
  };
  const { links } = span;
  const { traceId: trace_id, spanId: span_id } = span.spanContext();
  const parent_span_id = getParentSpanId(span);
  const status = mapStatus(span);
  const traceContext = {
    parent_span_id,
    span_id,
    trace_id,
    data: attributes2,
    origin,
    op,
    status: getStatusMessage(status),
    // As per protocol, span status is allowed to be undefined
    links: convertSpanLinksForEnvelope(links)
  };
  const statusCode = attributes2[ATTR_HTTP_RESPONSE_STATUS_CODE2];
  const responseContext = typeof statusCode === "number" ? { response: { status_code: statusCode } } : void 0;
  const transactionEvent = {
    contexts: {
      trace: traceContext,
      otel: {
        resource: span.resource.attributes
      },
      ...responseContext
    },
    spans: [],
    start_timestamp: spanTimeInputToSeconds(span.startTime),
    timestamp: spanTimeInputToSeconds(span.endTime),
    transaction: description,
    type: "transaction",
    sdkProcessingMetadata: {
      capturedSpanScope: capturedSpanScopes.scope,
      capturedSpanIsolationScope: capturedSpanScopes.isolationScope,
      sampleRate,
      dynamicSamplingContext: getDynamicSamplingContextFromSpan(span)
    },
    ...source && {
      transaction_info: {
        source
      }
    }
  };
  return transactionEvent;
}
function createAndFinishSpanForOtelSpan(node3, spans, sentSpans) {
  const span = node3.span;
  if (span) {
    sentSpans.add(span);
  }
  const shouldDrop = !span;
  if (shouldDrop) {
    node3.children.forEach((child) => {
      createAndFinishSpanForOtelSpan(child, spans, sentSpans);
    });
    return;
  }
  const span_id = span.spanContext().spanId;
  const trace_id = span.spanContext().traceId;
  const parentSpanId = getParentSpanId(span);
  const { attributes: attributes2, startTime, endTime, links } = span;
  const { op, description, data, origin = "manual" } = getSpanData(span);
  const allData = {
    [SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN]: origin,
    [SEMANTIC_ATTRIBUTE_SENTRY_OP]: op,
    ...removeSentryAttributes(attributes2),
    ...data
  };
  const status = mapStatus(span);
  const spanJSON = {
    span_id,
    trace_id,
    data: allData,
    description,
    parent_span_id: parentSpanId,
    start_timestamp: spanTimeInputToSeconds(startTime),
    // This is [0,0] by default in OTEL, in which case we want to interpret this as no end time
    timestamp: spanTimeInputToSeconds(endTime) || void 0,
    status: getStatusMessage(status),
    // As per protocol, span status is allowed to be undefined
    op,
    origin,
    measurements: timedEventsToMeasurements(span.events),
    links: convertSpanLinksForEnvelope(links)
  };
  spans.push(spanJSON);
  node3.children.forEach((child) => {
    createAndFinishSpanForOtelSpan(child, spans, sentSpans);
  });
}
function getSpanData(span) {
  const { op: definedOp, source: definedSource, origin } = parseSpan(span);
  const { op: inferredOp, description, source: inferredSource, data: inferredData } = parseSpanDescription(span);
  const op = definedOp || inferredOp;
  const source = definedSource || inferredSource;
  const data = { ...inferredData, ...getData(span) };
  return {
    op,
    description,
    source,
    origin,
    data
  };
}
function removeSentryAttributes(data) {
  const cleanedData = { ...data };
  delete cleanedData[SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE];
  delete cleanedData[SEMANTIC_ATTRIBUTE_SENTRY_PARENT_IS_REMOTE];
  delete cleanedData[SEMANTIC_ATTRIBUTE_SENTRY_CUSTOM_SPAN_NAME];
  return cleanedData;
}
function getData(span) {
  const attributes2 = span.attributes;
  const data = {};
  if (span.kind !== SpanKind.INTERNAL) {
    data["otel.kind"] = SpanKind[span.kind];
  }
  const maybeHttpStatusCodeAttribute = attributes2[SEMATTRS_HTTP_STATUS_CODE2];
  if (maybeHttpStatusCodeAttribute) {
    data[ATTR_HTTP_RESPONSE_STATUS_CODE2] = maybeHttpStatusCodeAttribute;
  }
  const requestData = getRequestSpanData(span);
  if (requestData.url) {
    data.url = requestData.url;
  }
  if (requestData["http.query"]) {
    data["http.query"] = requestData["http.query"].slice(1);
  }
  if (requestData["http.fragment"]) {
    data["http.fragment"] = requestData["http.fragment"].slice(1);
  }
  return data;
}
function onSpanStart(span, parentContext) {
  const parentSpan = trace.getSpan(parentContext);
  let scopes = getScopesFromContext(parentContext);
  if (parentSpan && !parentSpan.spanContext().isRemote) {
    addChildSpanToSpan(parentSpan, span);
  }
  if (parentSpan?.spanContext().isRemote) {
    span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_PARENT_IS_REMOTE, true);
  }
  if (parentContext === ROOT_CONTEXT) {
    scopes = {
      scope: getDefaultCurrentScope(),
      isolationScope: getDefaultIsolationScope()
    };
  }
  if (scopes) {
    setCapturedScopesOnSpan(span, scopes.scope, scopes.isolationScope);
  }
  logSpanStart(span);
  const client = getClient();
  client?.emit("spanStart", span);
}
function onSpanEnd(span) {
  logSpanEnd(span);
  const client = getClient();
  client?.emit("spanEnd", span);
}
function getParentSampled(parentSpan, traceId, spanName) {
  const parentContext = parentSpan.spanContext();
  if (isSpanContextValid(parentContext) && parentContext.traceId === traceId) {
    if (parentContext.isRemote) {
      const parentSampled2 = getSamplingDecision(parentSpan.spanContext());
      DEBUG_BUILD3 && debug.log(`[Tracing] Inheriting remote parent's sampled decision for ${spanName}: ${parentSampled2}`);
      return parentSampled2;
    }
    const parentSampled = getSamplingDecision(parentContext);
    DEBUG_BUILD3 && debug.log(`[Tracing] Inheriting parent's sampled decision for ${spanName}: ${parentSampled}`);
    return parentSampled;
  }
  return void 0;
}
function wrapSamplingDecision({
  decision,
  context: context2,
  spanAttributes,
  sampleRand,
  downstreamTraceSampleRate
}) {
  let traceState = getBaseTraceState(context2, spanAttributes);
  if (downstreamTraceSampleRate !== void 0) {
    traceState = traceState.set(SENTRY_TRACE_STATE_SAMPLE_RATE, `${downstreamTraceSampleRate}`);
  }
  if (sampleRand !== void 0) {
    traceState = traceState.set(SENTRY_TRACE_STATE_SAMPLE_RAND, `${sampleRand}`);
  }
  if (decision == void 0) {
    return { decision: import_sdk_trace_base.SamplingDecision.NOT_RECORD, traceState };
  }
  if (decision === import_sdk_trace_base.SamplingDecision.NOT_RECORD) {
    return { decision, traceState: traceState.set(SENTRY_TRACE_STATE_SAMPLED_NOT_RECORDING, "1") };
  }
  return { decision, traceState };
}
function getBaseTraceState(context2, spanAttributes) {
  const parentSpan = trace.getSpan(context2);
  const parentContext = parentSpan?.spanContext();
  let traceState = parentContext?.traceState || new import_core25.TraceState();
  const url3 = spanAttributes[SEMATTRS_HTTP_URL2] || spanAttributes[ATTR_URL_FULL2];
  if (url3 && typeof url3 === "string") {
    traceState = traceState.set(SENTRY_TRACE_STATE_URL, url3);
  }
  return traceState;
}
function getValidSpan(context2) {
  const span = trace.getSpan(context2);
  return span && isSpanContextValid(span.spanContext()) ? span : void 0;
}
var import_core25, import_sdk_trace_base, SEMANTIC_ATTRIBUTE_SENTRY_PARENT_IS_REMOTE, SEMANTIC_ATTRIBUTE_SENTRY_GRAPHQL_OPERATION, SENTRY_TRACE_HEADER, SENTRY_BAGGAGE_HEADER, SENTRY_TRACE_STATE_DSC, SENTRY_TRACE_STATE_SAMPLED_NOT_RECORDING, SENTRY_TRACE_STATE_URL, SENTRY_TRACE_STATE_SAMPLE_RAND, SENTRY_TRACE_STATE_SAMPLE_RATE, SENTRY_SCOPES_CONTEXT_KEY, SENTRY_FORK_ISOLATION_SCOPE_CONTEXT_KEY, SENTRY_FORK_SET_SCOPE_CONTEXT_KEY, SENTRY_FORK_SET_ISOLATION_SCOPE_CONTEXT_KEY, SCOPE_CONTEXT_FIELD, DEBUG_BUILD3, setupElements, SentryPropagator, NOT_PROPAGATED_MESSAGE, canonicalGrpcErrorCodesMap, isStatusErrorMessageValid, MAX_SPAN_COUNT2, DEFAULT_TIMEOUT, SentrySpanExporter, SentrySpanProcessor, SentrySampler;
var init_esm24 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+opentelemetry@10.17.0_@opentelemetry+api@1.9.0_@opentelemetry+context-async-hoo_d5a6641c7a5b84a1a8019a4caf69bf59/node_modules/@sentry/opentelemetry/build/esm/index.js"() {
    init_esm23();
    init_esm22();
    init_esm2();
    init_esm2();
    import_core25 = __toESM(require_src4(), 1);
    import_sdk_trace_base = __toESM(require_src6(), 1);
    SEMANTIC_ATTRIBUTE_SENTRY_PARENT_IS_REMOTE = "sentry.parentIsRemote";
    SEMANTIC_ATTRIBUTE_SENTRY_GRAPHQL_OPERATION = "sentry.graphql.operation";
    SENTRY_TRACE_HEADER = "sentry-trace";
    SENTRY_BAGGAGE_HEADER = "baggage";
    SENTRY_TRACE_STATE_DSC = "sentry.dsc";
    SENTRY_TRACE_STATE_SAMPLED_NOT_RECORDING = "sentry.sampled_not_recording";
    SENTRY_TRACE_STATE_URL = "sentry.url";
    SENTRY_TRACE_STATE_SAMPLE_RAND = "sentry.sample_rand";
    SENTRY_TRACE_STATE_SAMPLE_RATE = "sentry.sample_rate";
    SENTRY_SCOPES_CONTEXT_KEY = createContextKey("sentry_scopes");
    SENTRY_FORK_ISOLATION_SCOPE_CONTEXT_KEY = createContextKey("sentry_fork_isolation_scope");
    SENTRY_FORK_SET_SCOPE_CONTEXT_KEY = createContextKey("sentry_fork_set_scope");
    SENTRY_FORK_SET_ISOLATION_SCOPE_CONTEXT_KEY = createContextKey("sentry_fork_set_isolation_scope");
    SCOPE_CONTEXT_FIELD = "_scopeContext";
    DEBUG_BUILD3 = typeof __SENTRY_DEBUG__ === "undefined" || __SENTRY_DEBUG__;
    setupElements = /* @__PURE__ */ new Set();
    SentryPropagator = class extends import_core25.W3CBaggagePropagator {
      /** A map of URLs that have already been checked for if they match tracePropagationTargets. */
      constructor() {
        super();
        setIsSetup("SentryPropagator");
        this._urlMatchesTargetsMap = new LRUMap(100);
      }
      /**
       * @inheritDoc
       */
      inject(context2, carrier, setter) {
        if ((0, import_core25.isTracingSuppressed)(context2)) {
          DEBUG_BUILD3 && debug.log("[Tracing] Not injecting trace data for url because tracing is suppressed.");
          return;
        }
        const activeSpan = trace.getSpan(context2);
        const url3 = activeSpan && getCurrentURL(activeSpan);
        const tracePropagationTargets = getClient()?.getOptions()?.tracePropagationTargets;
        if (!shouldPropagateTraceForUrl(url3, tracePropagationTargets, this._urlMatchesTargetsMap)) {
          DEBUG_BUILD3 && debug.log("[Tracing] Not injecting trace data for url because it does not match tracePropagationTargets:", url3);
          return;
        }
        const existingBaggageHeader = getExistingBaggage(carrier);
        let baggage = propagation.getBaggage(context2) || propagation.createBaggage({});
        const { dynamicSamplingContext, traceId, spanId, sampled } = getInjectionData(context2);
        if (existingBaggageHeader) {
          const baggageEntries = parseBaggageHeader(existingBaggageHeader);
          if (baggageEntries) {
            Object.entries(baggageEntries).forEach(([key, value]) => {
              baggage = baggage.setEntry(key, { value });
            });
          }
        }
        if (dynamicSamplingContext) {
          baggage = Object.entries(dynamicSamplingContext).reduce((b2, [dscKey, dscValue]) => {
            if (dscValue) {
              return b2.setEntry(`${SENTRY_BAGGAGE_KEY_PREFIX}${dscKey}`, { value: dscValue });
            }
            return b2;
          }, baggage);
        }
        if (traceId && traceId !== INVALID_TRACEID) {
          setter.set(carrier, SENTRY_TRACE_HEADER, generateSentryTraceHeader(traceId, spanId, sampled));
        }
        super.inject(propagation.setBaggage(context2, baggage), carrier, setter);
      }
      /**
       * @inheritDoc
       */
      extract(context2, carrier, getter) {
        const maybeSentryTraceHeader = getter.get(carrier, SENTRY_TRACE_HEADER);
        const baggage = getter.get(carrier, SENTRY_BAGGAGE_HEADER);
        const sentryTrace = maybeSentryTraceHeader ? Array.isArray(maybeSentryTraceHeader) ? maybeSentryTraceHeader[0] : maybeSentryTraceHeader : void 0;
        return ensureScopesOnContext(getContextWithRemoteActiveSpan(context2, { sentryTrace, baggage }));
      }
      /**
       * @inheritDoc
       */
      fields() {
        return [SENTRY_TRACE_HEADER, SENTRY_BAGGAGE_HEADER];
      }
    };
    NOT_PROPAGATED_MESSAGE = "[Tracing] Not injecting trace data for url because it does not match tracePropagationTargets:";
    canonicalGrpcErrorCodesMap = {
      "1": "cancelled",
      "2": "unknown_error",
      "3": "invalid_argument",
      "4": "deadline_exceeded",
      "5": "not_found",
      "6": "already_exists",
      "7": "permission_denied",
      "8": "resource_exhausted",
      "9": "failed_precondition",
      "10": "aborted",
      "11": "out_of_range",
      "12": "unimplemented",
      "13": "internal_error",
      "14": "unavailable",
      "15": "data_loss",
      "16": "unauthenticated"
    };
    isStatusErrorMessageValid = (message) => {
      return Object.values(canonicalGrpcErrorCodesMap).includes(message);
    };
    MAX_SPAN_COUNT2 = 1e3;
    DEFAULT_TIMEOUT = 300;
    SentrySpanExporter = class {
      /*
       * A quick explanation on the buckets: We do bucketing of finished spans for efficiency. This span exporter is
       * accumulating spans until a root span is encountered and then it flushes all the spans that are descendants of that
       * root span. Because it is totally in the realm of possibilities that root spans are never finished, and we don't
       * want to accumulate spans indefinitely in memory, we need to periodically evacuate spans. Naively we could simply
       * store the spans in an array and each time a new span comes in we could iterate through the entire array and
       * evacuate all spans that have an end-timestamp that is older than our limit. This could get quite expensive because
       * we would have to iterate a potentially large number of spans every time we evacuate. We want to avoid these large
       * bursts of computation.
       *
       * Instead we go for a bucketing approach and put spans into buckets, based on what second
       * (modulo the time limit) the span was put into the exporter. With buckets, when we decide to evacuate, we can
       * iterate through the bucket entries instead, which have an upper bound of items, making the evacuation much more
       * efficient. Cleaning up also becomes much more efficient since it simply involves de-referencing a bucket within the
       * bucket array, and letting garbage collection take care of the rest.
       */
      // Essentially a a set of span ids that are already sent. The values are expiration
      // times in this cache so we don't hold onto them indefinitely.
      /* Internally, we use a debounced flush to give some wiggle room to the span processor to accumulate more spans. */
      constructor(options) {
        this._finishedSpanBucketSize = options?.timeout || DEFAULT_TIMEOUT;
        this._finishedSpanBuckets = new Array(this._finishedSpanBucketSize).fill(void 0);
        this._lastCleanupTimestampInS = Math.floor(Date.now() / 1e3);
        this._spansToBucketEntry = /* @__PURE__ */ new WeakMap();
        this._sentSpans = /* @__PURE__ */ new Map();
        this._debouncedFlush = debounce(this.flush.bind(this), 1, { maxWait: 100 });
      }
      /**
       * Export a single span.
       * This is called by the span processor whenever a span is ended.
       */
      export(span) {
        const currentTimestampInS = Math.floor(Date.now() / 1e3);
        if (this._lastCleanupTimestampInS !== currentTimestampInS) {
          let droppedSpanCount = 0;
          this._finishedSpanBuckets.forEach((bucket, i) => {
            if (bucket && bucket.timestampInS <= currentTimestampInS - this._finishedSpanBucketSize) {
              droppedSpanCount += bucket.spans.size;
              this._finishedSpanBuckets[i] = void 0;
            }
          });
          if (droppedSpanCount > 0) {
            DEBUG_BUILD3 && debug.log(
              `SpanExporter dropped ${droppedSpanCount} spans because they were pending for more than ${this._finishedSpanBucketSize} seconds.`
            );
          }
          this._lastCleanupTimestampInS = currentTimestampInS;
        }
        const currentBucketIndex = currentTimestampInS % this._finishedSpanBucketSize;
        const currentBucket = this._finishedSpanBuckets[currentBucketIndex] || {
          timestampInS: currentTimestampInS,
          spans: /* @__PURE__ */ new Set()
        };
        this._finishedSpanBuckets[currentBucketIndex] = currentBucket;
        currentBucket.spans.add(span);
        this._spansToBucketEntry.set(span, currentBucket);
        const localParentId = getLocalParentId(span);
        if (!localParentId || this._sentSpans.has(localParentId)) {
          this._debouncedFlush();
        }
      }
      /**
       * Try to flush any pending spans immediately.
       * This is called internally by the exporter (via _debouncedFlush),
       * but can also be triggered externally if we force-flush.
       */
      flush() {
        const finishedSpans = this._finishedSpanBuckets.flatMap((bucket) => bucket ? Array.from(bucket.spans) : []);
        this._flushSentSpanCache();
        const sentSpans = this._maybeSend(finishedSpans);
        const sentSpanCount = sentSpans.size;
        const remainingOpenSpanCount = finishedSpans.length - sentSpanCount;
        DEBUG_BUILD3 && debug.log(
          `SpanExporter exported ${sentSpanCount} spans, ${remainingOpenSpanCount} spans are waiting for their parent spans to finish`
        );
        const expirationDate = Date.now() + DEFAULT_TIMEOUT * 1e3;
        for (const span of sentSpans) {
          this._sentSpans.set(span.spanContext().spanId, expirationDate);
          const bucketEntry = this._spansToBucketEntry.get(span);
          if (bucketEntry) {
            bucketEntry.spans.delete(span);
          }
        }
        this._debouncedFlush.cancel();
      }
      /**
       * Clear the exporter.
       * This is called when the span processor is shut down.
       */
      clear() {
        this._finishedSpanBuckets = this._finishedSpanBuckets.fill(void 0);
        this._sentSpans.clear();
        this._debouncedFlush.cancel();
      }
      /**
       * Send the given spans, but only if they are part of a finished transaction.
       *
       * Returns the sent spans.
       * Spans remain unsent when their parent span is not yet finished.
       * This will happen regularly, as child spans are generally finished before their parents.
       * But it _could_ also happen because, for whatever reason, a parent span was lost.
       * In this case, we'll eventually need to clean this up.
       */
      _maybeSend(spans) {
        const grouped = groupSpansWithParents(spans);
        const sentSpans = /* @__PURE__ */ new Set();
        const rootNodes = this._getCompletedRootNodes(grouped);
        for (const root of rootNodes) {
          const span = root.span;
          sentSpans.add(span);
          const transactionEvent = createTransactionForOtelSpan(span);
          if (root.parentNode && this._sentSpans.has(root.parentNode.id)) {
            const traceData = transactionEvent.contexts?.trace?.data;
            if (traceData) {
              traceData["sentry.parent_span_already_sent"] = true;
            }
          }
          const spans2 = transactionEvent.spans || [];
          for (const child of root.children) {
            createAndFinishSpanForOtelSpan(child, spans2, sentSpans);
          }
          transactionEvent.spans = spans2.length > MAX_SPAN_COUNT2 ? spans2.sort((a, b2) => a.start_timestamp - b2.start_timestamp).slice(0, MAX_SPAN_COUNT2) : spans2;
          const measurements = timedEventsToMeasurements(span.events);
          if (measurements) {
            transactionEvent.measurements = measurements;
          }
          captureEvent(transactionEvent);
        }
        return sentSpans;
      }
      /** Remove "expired" span id entries from the _sentSpans cache. */
      _flushSentSpanCache() {
        const currentTimestamp = Date.now();
        for (const [spanId, expirationTime] of this._sentSpans.entries()) {
          if (expirationTime <= currentTimestamp) {
            this._sentSpans.delete(spanId);
          }
        }
      }
      /** Check if a node is a completed root node or a node whose parent has already been sent */
      _nodeIsCompletedRootNodeOrHasSentParent(node3) {
        return !!node3.span && (!node3.parentNode || this._sentSpans.has(node3.parentNode.id));
      }
      /** Get all completed root nodes from a list of nodes */
      _getCompletedRootNodes(nodes) {
        return nodes.filter((node3) => this._nodeIsCompletedRootNodeOrHasSentParent(node3));
      }
    };
    SentrySpanProcessor = class {
      constructor(options) {
        setIsSetup("SentrySpanProcessor");
        this._exporter = new SentrySpanExporter(options);
      }
      /**
       * @inheritDoc
       */
      async forceFlush() {
        this._exporter.flush();
      }
      /**
       * @inheritDoc
       */
      async shutdown() {
        this._exporter.clear();
      }
      /**
       * @inheritDoc
       */
      onStart(span, parentContext) {
        onSpanStart(span, parentContext);
      }
      /** @inheritDoc */
      onEnd(span) {
        onSpanEnd(span);
        this._exporter.export(span);
      }
    };
    SentrySampler = class {
      constructor(client) {
        this._client = client;
        setIsSetup("SentrySampler");
      }
      /** @inheritDoc */
      shouldSample(context2, traceId, spanName, spanKind, spanAttributes, _links) {
        const options = this._client.getOptions();
        const parentSpan = getValidSpan(context2);
        const parentContext = parentSpan?.spanContext();
        if (!hasSpansEnabled(options)) {
          return wrapSamplingDecision({ decision: void 0, context: context2, spanAttributes });
        }
        const maybeSpanHttpMethod = spanAttributes[SEMATTRS_HTTP_METHOD2] || spanAttributes[ATTR_HTTP_REQUEST_METHOD2];
        if (spanKind === SpanKind.CLIENT && maybeSpanHttpMethod && (!parentSpan || parentContext?.isRemote)) {
          return wrapSamplingDecision({ decision: void 0, context: context2, spanAttributes });
        }
        const parentSampled = parentSpan ? getParentSampled(parentSpan, traceId, spanName) : void 0;
        const isRootSpan = !parentSpan || parentContext?.isRemote;
        if (!isRootSpan) {
          return wrapSamplingDecision({
            decision: parentSampled ? import_sdk_trace_base.SamplingDecision.RECORD_AND_SAMPLED : import_sdk_trace_base.SamplingDecision.NOT_RECORD,
            context: context2,
            spanAttributes
          });
        }
        const {
          description: inferredSpanName,
          data: inferredAttributes,
          op
        } = inferSpanData(spanName, spanAttributes, spanKind);
        const mergedAttributes = {
          ...inferredAttributes,
          ...spanAttributes
        };
        if (op) {
          mergedAttributes[SEMANTIC_ATTRIBUTE_SENTRY_OP] = op;
        }
        const mutableSamplingDecision = { decision: true };
        this._client.emit(
          "beforeSampling",
          {
            spanAttributes: mergedAttributes,
            spanName: inferredSpanName,
            parentSampled,
            parentContext
          },
          mutableSamplingDecision
        );
        if (!mutableSamplingDecision.decision) {
          return wrapSamplingDecision({ decision: void 0, context: context2, spanAttributes });
        }
        const { isolationScope } = getScopesFromContext(context2) ?? {};
        const dscString = parentContext?.traceState ? parentContext.traceState.get(SENTRY_TRACE_STATE_DSC) : void 0;
        const dsc = dscString ? baggageHeaderToDynamicSamplingContext(dscString) : void 0;
        const sampleRand = parseSampleRate(dsc?.sample_rand) ?? Math.random();
        const [sampled, sampleRate, localSampleRateWasApplied] = sampleSpan(
          options,
          {
            name: inferredSpanName,
            attributes: mergedAttributes,
            normalizedRequest: isolationScope?.getScopeData().sdkProcessingMetadata.normalizedRequest,
            parentSampled,
            parentSampleRate: parseSampleRate(dsc?.sample_rate)
          },
          sampleRand
        );
        const method = `${maybeSpanHttpMethod}`.toUpperCase();
        if (method === "OPTIONS" || method === "HEAD") {
          DEBUG_BUILD3 && debug.log(`[Tracing] Not sampling span because HTTP method is '${method}' for ${spanName}`);
          return wrapSamplingDecision({
            decision: import_sdk_trace_base.SamplingDecision.NOT_RECORD,
            context: context2,
            spanAttributes,
            sampleRand,
            downstreamTraceSampleRate: 0
            // we don't want to sample anything in the downstream trace either
          });
        }
        if (!sampled && // We check for `parentSampled === undefined` because we only want to record client reports for spans that are trace roots (ie. when there was incoming trace)
        parentSampled === void 0) {
          DEBUG_BUILD3 && debug.log("[Tracing] Discarding root span because its trace was not chosen to be sampled.");
          this._client.recordDroppedEvent("sample_rate", "transaction");
        }
        return {
          ...wrapSamplingDecision({
            decision: sampled ? import_sdk_trace_base.SamplingDecision.RECORD_AND_SAMPLED : import_sdk_trace_base.SamplingDecision.NOT_RECORD,
            context: context2,
            spanAttributes,
            sampleRand,
            downstreamTraceSampleRate: localSampleRateWasApplied ? sampleRate : void 0
          }),
          attributes: {
            // We set the sample rate on the span when a local sample rate was applied to better understand how traces were sampled in Sentry
            [SEMANTIC_ATTRIBUTE_SENTRY_SAMPLE_RATE]: localSampleRateWasApplied ? sampleRate : void 0
          }
        };
      }
      /** Returns the sampler name or short description with the configuration. */
      toString() {
        return "SentrySampler";
      }
    };
  }
});

