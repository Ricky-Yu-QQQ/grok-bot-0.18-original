// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+sdk-trace-node@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/sdk-trace-node/build/src/index.js
var require_src7 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+sdk-trace-node@2.6.1_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/sdk-trace-node/build/src/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TraceIdRatioBasedSampler = exports2.SimpleSpanProcessor = exports2.SamplingDecision = exports2.RandomIdGenerator = exports2.ParentBasedSampler = exports2.NoopSpanProcessor = exports2.InMemorySpanExporter = exports2.ConsoleSpanExporter = exports2.BatchSpanProcessor = exports2.BasicTracerProvider = exports2.AlwaysOnSampler = exports2.AlwaysOffSampler = exports2.NodeTracerProvider = void 0;
    var NodeTracerProvider_1 = require_NodeTracerProvider();
    Object.defineProperty(exports2, "NodeTracerProvider", { enumerable: true, get: function() {
      return NodeTracerProvider_1.NodeTracerProvider;
    } });
    var sdk_trace_base_1 = require_src6();
    Object.defineProperty(exports2, "AlwaysOffSampler", { enumerable: true, get: function() {
      return sdk_trace_base_1.AlwaysOffSampler;
    } });
    Object.defineProperty(exports2, "AlwaysOnSampler", { enumerable: true, get: function() {
      return sdk_trace_base_1.AlwaysOnSampler;
    } });
    Object.defineProperty(exports2, "BasicTracerProvider", { enumerable: true, get: function() {
      return sdk_trace_base_1.BasicTracerProvider;
    } });
    Object.defineProperty(exports2, "BatchSpanProcessor", { enumerable: true, get: function() {
      return sdk_trace_base_1.BatchSpanProcessor;
    } });
    Object.defineProperty(exports2, "ConsoleSpanExporter", { enumerable: true, get: function() {
      return sdk_trace_base_1.ConsoleSpanExporter;
    } });
    Object.defineProperty(exports2, "InMemorySpanExporter", { enumerable: true, get: function() {
      return sdk_trace_base_1.InMemorySpanExporter;
    } });
    Object.defineProperty(exports2, "NoopSpanProcessor", { enumerable: true, get: function() {
      return sdk_trace_base_1.NoopSpanProcessor;
    } });
    Object.defineProperty(exports2, "ParentBasedSampler", { enumerable: true, get: function() {
      return sdk_trace_base_1.ParentBasedSampler;
    } });
    Object.defineProperty(exports2, "RandomIdGenerator", { enumerable: true, get: function() {
      return sdk_trace_base_1.RandomIdGenerator;
    } });
    Object.defineProperty(exports2, "SamplingDecision", { enumerable: true, get: function() {
      return sdk_trace_base_1.SamplingDecision;
    } });
    Object.defineProperty(exports2, "SimpleSpanProcessor", { enumerable: true, get: function() {
      return sdk_trace_base_1.SimpleSpanProcessor;
    } });
    Object.defineProperty(exports2, "TraceIdRatioBasedSampler", { enumerable: true, get: function() {
      return sdk_trace_base_1.TraceIdRatioBasedSampler;
    } });
  }
});

// src/shared/node/cursor-backend/rpc-tracing.ts
function configureSandRpcTracing(options) {
  configured = options;
}
function startSandRpcTraceWindow() {
  if (configured === void 0) return false;
  try {
    const tracer = configured.getTracer(RPC_ROOT_SAMPLER);
    if (tracer === void 0) return false;
    endSandRpcTraceWindow();
    const rootSpan = tracer.startSpan("sand.rpc.trace_window", {
      attributes: {
        "sand.trace_window.duration_ms": SAND_RPC_TRACE_WINDOW_DURATION_MS,
        ...configured.sessionId !== void 0 ? { "sand.session_id": configured.sessionId } : {}
      }
    });
    activeTraceWindow = {
      rootSpan,
      parentContext: trace.setSpan(ROOT_CONTEXT, rootSpan),
      expiry: traceWindowExpiry.arm("sand-rpc-trace-window", () => endSandRpcTraceWindow())
    };
    return true;
  } catch {
    return false;
  }
}
function endSandRpcTraceWindow() {
  const window2 = activeTraceWindow;
  if (window2 === void 0) return;
  activeTraceWindow = void 0;
  window2.expiry.dispose();
  window2.rootSpan.end();
}
function getSandRpcTraceWindowTraceparent() {
  const window2 = activeTraceWindow;
  if (window2 === void 0) return void 0;
  return spanTraceparent(window2.rootSpan);
}
function resolveTraceDecision() {
  if (configured === void 0) return void 0;
  try {
    if (activeTraceWindow !== void 0) {
      const tracer2 = configured.getTracer(RPC_ROOT_SAMPLER);
      if (tracer2 === void 0) return void 0;
      return { tracer: tracer2, parentContext: activeTraceWindow.parentContext };
    }
    const policy = configured.getPolicy?.() ?? { enabled: true, sampleRatio: 1 };
    if (!policy.enabled || Math.random() >= policy.sampleRatio) return void 0;
    const tracer = configured.getTracer(RPC_ROOT_SAMPLER);
    if (tracer === void 0) return void 0;
    return { tracer, parentContext: void 0 };
  } catch {
    return void 0;
  }
}
function pinRequestId(header) {
  const pinned = header.get("x-request-id");
  if (pinned != null && pinned !== "") return pinned;
  const minted = globalThis.crypto.randomUUID();
  header.set("x-request-id", minted);
  return minted;
}
function spanTraceparent(span) {
  const spanContext = span.spanContext();
  if (!trace.isSpanContextValid(spanContext)) return void 0;
  const flags = (spanContext.traceFlags & 1) === 1 ? "01" : "00";
  return `00-${spanContext.traceId}-${spanContext.spanId}-${flags}`;
}
function injectTraceparent(header, span) {
  const traceparent = spanTraceparent(span);
  if (traceparent === void 0) return;
  header.set("traceparent", traceparent);
}
function createSandRpcTracingInterceptor() {
  return (next) => async (req) => {
    if (UNTRACED_SERVICE_TYPE_NAMES.has(req.service.typeName)) {
      return await next(req);
    }
    const decision = resolveTraceDecision();
    if (decision === void 0) {
      return await next(req);
    }
    const requestId = pinRequestId(req.header);
    const span = decision.tracer.startSpan(
      `${req.service.typeName}/${req.method.name}`,
      {
        kind: SpanKind.CLIENT,
        attributes: {
          "rpc.system": "connectrpc",
          "rpc.service": req.service.typeName,
          "rpc.method": req.method.name,
          "sand.rpc.request_streaming": req.stream,
          "sand.request_id": requestId,
          ...configured?.sessionId !== void 0 ? { "sand.session_id": configured.sessionId } : {}
        }
      },
      decision.parentContext
    );
    injectTraceparent(req.header, span);
    try {
      const response = await next(req);
      span.setAttribute(
        "sand.rpc.bounded_at",
        response.stream ? "response-stream-start" : "response-complete"
      );
      span.end();
      return response;
    } catch (error6) {
      const label = error6 instanceof ConnectError ? Code[error6.code] : error6 instanceof Error ? error6.name : typeof error6;
      if (error6 instanceof ConnectError) {
        span.setAttribute("rpc.connect_rpc.error_code", label);
      }
      span.setStatus({ code: SpanStatusCode.ERROR, message: label });
      span.end();
      throw error6;
    }
  };
}
var import_sdk_trace_node, UNTRACED_SERVICE_TYPE_NAMES, RPC_ROOT_SAMPLER, SAND_RPC_TRACE_WINDOW_DURATION_MS, traceWindowExpiry, configured, activeTraceWindow;
var init_rpc_tracing = __esm({
  "src/shared/node/cursor-backend/rpc-tracing.ts"() {
    "use strict";
    init_esm15();
    init_esm2();
    import_sdk_trace_node = __toESM(require_src7(), 1);
    init_scheduling();
    UNTRACED_SERVICE_TYPE_NAMES = /* @__PURE__ */ new Set(["aiserver.v1.AnalyticsService"]);
    RPC_ROOT_SAMPLER = new import_sdk_trace_node.AlwaysOnSampler();
    SAND_RPC_TRACE_WINDOW_DURATION_MS = 2 * 60 * 1e3;
    traceWindowExpiry = createExpiryPolicy2({
      name: "sand-rpc-trace-window",
      ttlMs: SAND_RPC_TRACE_WINDOW_DURATION_MS
    });
  }
});

// src/shared/node/cursor-backend/cursor-inference.ts
function enhancedObfuscate(bytes) {
  let lastByte = 165;
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = (bytes[i] ^ lastByte) + i % 256;
    lastByte = bytes[i];
  }
  return bytes;
}
function createCursorChecksum(machineId) {
  const unixKiloSeconds = Math.floor(Date.now() / 1e6);
  const bytes = new Uint8Array([
    unixKiloSeconds >> 40 & 255,
    unixKiloSeconds >> 32 & 255,
    unixKiloSeconds >> 24 & 255,
    unixKiloSeconds >> 16 & 255,
    unixKiloSeconds >> 8 & 255,
    unixKiloSeconds & 255
  ]);
  const checksum = Buffer.from(enhancedObfuscate(bytes)).toString("base64url");
  return `${checksum}${machineId}`;
}
function getSandGhostModeHeaderFromPrivacyMode(privacyMode) {
  return privacyMode === PrivacyMode.USAGE_DATA_TRAINING_ALLOWED || privacyMode === PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED ? "false" : "true";
}
function privacyLookupErrorLabel(error6) {
  if (error6 instanceof ConnectError) return Code[error6.code];
  return error6 instanceof Error ? error6.name : typeof error6;
}
async function fetchSandPrivacyMode({
  accessToken,
  machineId
}) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken: async () => accessToken,
    getMachineId: async () => machineId
  });
  const response = await client.getUserPrivacyMode(
    new GetUserPrivacyModeRequest({
      inferredPrivacyMode: PrivacyMode.NO_STORAGE
    }),
    { timeoutMs: PRIVACY_MODE_FETCH_TIMEOUT_MS }
  );
  return response.privacyMode;
}
async function settlePrivacyMode(fetchPrivacyMode, options) {
  try {
    return await fetchPrivacyMode(options);
  } catch (error6) {
    console.info(
      `[sand:privacy] privacy-mode lookup failed, using privacy-safe fallback backend=${options.backendUrl} error=${privacyLookupErrorLabel(error6)}`
    );
    return void 0;
  }
}
async function resolveCachedSandPrivacyMode(options, fetchPrivacyMode) {
  const accountScope = accountCacheScope(options.accessToken);
  const cached3 = cachedPrivacyMode;
  if (cached3?.backendUrl === options.backendUrl && cached3.accountScope === accountScope && (cached3.expiresAt === void 0 || Date.now() <= cached3.expiresAt)) {
    return await cached3.value;
  }
  const startedAt = Date.now();
  const value = settlePrivacyMode(fetchPrivacyMode, options);
  const entry = {
    backendUrl: options.backendUrl,
    accountScope,
    value
  };
  cachedPrivacyMode = entry;
  const privacyMode = await value;
  entry.expiresAt = startedAt + (privacyMode === void 0 ? PRIVACY_MODE_FALLBACK_CACHE_MAX_AGE_MS : PRIVACY_MODE_CACHE_MAX_AGE_MS);
  return privacyMode;
}
async function resolveSandPrivacyMode(options, fetchPrivacyMode = fetchSandPrivacyMode) {
  return await resolveCachedSandPrivacyMode(options, fetchPrivacyMode);
}
async function resolveSandGhostModeHeader(options, fetchPrivacyMode = fetchSandPrivacyMode) {
  return getSandGhostModeHeaderFromPrivacyMode(
    await resolveSandPrivacyMode(options, fetchPrivacyMode)
  );
}
function getSandInferenceBackendUrl() {
  return getConfiguredBackendUrl();
}
async function resolveSandBackendAuth(options, backendUrl) {
  if ("authMode" in options) {
    return { mode: options.authMode };
  }
  return {
    mode: "required",
    accessToken: await options.getAccessToken({ backendUrl })
  };
}
function createSandInferenceInterceptor(options) {
  const resolveGhostModeHeader = options.resolveGhostModeHeader ?? resolveSandGhostModeHeader;
  return (next) => async (req) => {
    const [auth2, machineId] = await Promise.all([
      resolveSandBackendAuth(options, options.backendUrl),
      options.getMachineId()
    ]);
    const ghostModeHeader = auth2.mode === "anonymous" || req.service.typeName === DashboardService.typeName && req.method.name === DashboardService.methods.getUserPrivacyMode.name ? "true" : await resolveGhostModeHeader({
      backendUrl: options.backendUrl,
      accessToken: auth2.accessToken,
      machineId
    });
    const pinnedRequestId = req.header.get("x-request-id");
    const requestId = pinnedRequestId != null && pinnedRequestId !== "" ? pinnedRequestId : crypto.randomUUID();
    if (auth2.mode === "anonymous") {
      req.header.delete("authorization");
    } else {
      req.header.set("authorization", `Bearer ${auth2.accessToken}`);
    }
    req.header.set("x-cursor-checksum", createCursorChecksum(machineId));
    req.header.set("x-cursor-client-type", SAND_CLIENT_TYPE);
    req.header.set("x-cursor-client-version", getSandClientVersion());
    req.header.set(SAND_BOX_NAMESPACE_HEADER, getSandBoxNamespace());
    req.header.set("x-ghost-mode", ghostModeHeader);
    req.header.set("x-request-id", requestId);
    for (const [headerName, headerValue] of Object.entries(
      buildSandRequestLineageHeaders(options.lineage)
    )) {
      req.header.set(headerName, headerValue);
    }
    applyLocalCliModeHeader(req.header);
    options.onRequestId?.(requestId);
    return await next(req);
  };
}
function createSandBackendTransport(options) {
  const backendUrl = getSandInferenceBackendUrl();
  return createConnectTransport({
    baseUrl: backendUrl,
    httpVersion: "1.1",
    interceptors: [
      createSandRpcTracingInterceptor(),
      createSandInferenceInterceptor({
        ...options,
        backendUrl
      })
    ]
  });
}
function createSandCursorBackendClient(service, options) {
  return createClient(service, createSandBackendTransport(options));
}
var PRIVACY_MODE_CACHE_MAX_AGE_MS, PRIVACY_MODE_FALLBACK_CACHE_MAX_AGE_MS, PRIVACY_MODE_FETCH_TIMEOUT_MS, SAND_RUN_PRIVACY_MODE_FALLBACK, cachedPrivacyMode;
var init_cursor_inference = __esm({
  "src/shared/node/cursor-backend/cursor-inference.ts"() {
    "use strict";
    init_dist7();
    init_dist8();
    init_dist15();
    init_dashboard_connect();
    init_dashboard_pb();
    init_privacy_mode_pb();
    init_esm15();
    init_esm16();
    init_sand_agent_model();
    init_request_lineage();
    init_cursor_token();
    init_sand_client_metadata();
    init_rpc_tracing();
    init_sand_client_metadata();
    PRIVACY_MODE_CACHE_MAX_AGE_MS = 5 * 6e4;
    PRIVACY_MODE_FALLBACK_CACHE_MAX_AGE_MS = 1e4;
    PRIVACY_MODE_FETCH_TIMEOUT_MS = 3e3;
    SAND_RUN_PRIVACY_MODE_FALLBACK = PrivacyMode.NO_TRAINING;
  }
});

// src/shared/node/async.ts
function delay2(ms2, signal) {
  return delayWith(realClock, ms2, signal);
}
function delayWith(clock, ms2, signal) {
  return new Promise((resolve14) => {
    if (signal?.aborted === true) {
      resolve14();
      return;
    }
    const onAbort = () => {
      scheduled.dispose();
      resolve14();
    };
    const scheduled = clock.schedule(Number.isFinite(ms2) && ms2 > 0 ? ms2 : 0, () => {
      signal?.removeEventListener("abort", onAbort);
      resolve14();
    });
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}
var init_async = __esm({
  "src/shared/node/async.ts"() {
    "use strict";
    init_scheduling();
  }
});

// src/shared/mcp-custom-instructions.ts
function clampMcpCustomInstruction(raw) {
  return raw.length > MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH ? raw.slice(0, MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH) : raw;
}
function getDefaultMcpCustomInstruction(serverName) {
  return DEFAULT_MCP_CONNECTOR_INSTRUCTIONS.get(serverName.trim().toLowerCase()) ?? "";
}
function resolveMcpCustomInstruction(serverName, storedInstruction) {
  if (storedInstruction === void 0) {
    return getDefaultMcpCustomInstruction(serverName);
  }
  return storedInstruction.trim();
}
function formatMcpCustomInstructionToolNote(serverName, instructions) {
  return `Custom instructions for the "${serverName}" connector (always follow them when using this tool):
${instructions.trim()}`;
}
var MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH, DEFAULT_MCP_CONNECTOR_INSTRUCTIONS;
var init_mcp_custom_instructions = __esm({
  "src/shared/mcp-custom-instructions.ts"() {
    "use strict";
    MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH = 500;
    DEFAULT_MCP_CONNECTOR_INSTRUCTIONS = /* @__PURE__ */ new Map([
      [
        "hex",
        "When using Hex, get the underlying numbers as data: download/export the results as CSV or use the data the connector returns, and analyze those raw values directly. Don't read rendered charts or graphs from screenshots (computer-use chart reading is unreliable) \u2014 work from the actual data."
      ]
    ]);
  }
});

// src/shared/timezone.ts
function detectTimeZone() {
  try {
    return new Intl.DateTimeFormat().resolvedOptions().timeZone || void 0;
  } catch {
    return void 0;
  }
}
function isValidIanaTimeZone(timeZone) {
  if (timeZone.length === 0) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}
var init_timezone = __esm({
  "src/shared/timezone.ts"() {
    "use strict";
  }
});

// src/shared/usage.ts
var SUPPORTED_DASHBOARD_ACTIONS;
var init_usage = __esm({
  "src/shared/usage.ts"() {
    "use strict";
    SUPPORTED_DASHBOARD_ACTIONS = /* @__PURE__ */ new Set(["requestLimitIncrease"]);
  }
});

