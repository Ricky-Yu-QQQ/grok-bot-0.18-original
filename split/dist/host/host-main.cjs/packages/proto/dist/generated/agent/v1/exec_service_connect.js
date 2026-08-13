// ../packages/proto/dist/generated/agent/v1/exec_service_connect.js
init_exec_pb();
init_esm();
var ExecService = {
  typeName: "agent.v1.ExecService",
  methods: {
    /**
     * @generated from rpc agent.v1.ExecService.Exec
     */
    exec: {
      name: "Exec",
      I: ExecServerMessage,
      O: ExecStreamElement,
      kind: MethodKind.ServerStreaming
    }
  }
};

// src/host/box/box-remote-accessor.ts
init_esm2();
init_esm16();
function createBoxTransport(endpoint) {
  return createConnectTransport({
    httpVersion: "1.1",
    baseUrl: `http://${endpoint.host}:${endpoint.port}`,
    useBinaryFormat: true,
    interceptors: [
      (next) => async (request3) => {
        request3.header.set("Authorization", `Bearer ${endpoint.authToken}`);
        for (const [name17, value] of Object.entries(endpoint.headers ?? {})) {
          request3.header.set(name17, value);
        }
        return await next(request3);
      }
    ]
  });
}
var BoxRemoteExecManager = class {
  constructor(client) {
    this.client = client;
  }
  client;
  nextId = 0;
  async *createExecInstance(ctx, argsSerializer) {
    const response = this.client.exec(ctx, argsSerializer(this.nextId++));
    for await (const message of response) {
      if (message.element.case === "execClientMessage") {
        yield message.element.value;
      } else if (message.element.case === "execClientControlMessage" && message.element.value.message.case === "throw") {
        const thrown = message.element.value.message.value;
        const error4 = new Error(thrown.error);
        if (thrown.stackTrace !== void 0 && thrown.stackTrace.length > 0) {
          error4.stack = thrown.stackTrace;
        }
        throw error4;
      }
    }
  }
};
function createBoxRemoteResourceAccessorFromTransport(transport) {
  return new RemoteResourceAccessor(
    new BoxRemoteExecManager(createContextPropagatingClient(ExecService, transport))
  );
}
function createBoxRemoteResourceAccessor(endpoint) {
  return createBoxRemoteResourceAccessorFromTransport(createBoxTransport(endpoint));
}
function classifyPingFailure(error4) {
  const connectError = error4 instanceof ConnectError ? error4 : ConnectError.from(error4);
  const errno = findSystemErrno(error4);
  const codeName = Code[connectError.code] ?? "unknown";
  const causeSummary = errno != null ? `${codeName}/${errno}` : codeName;
  if (connectError.code === Code.DeadlineExceeded) {
    return { outcome: "timeout", causeSummary };
  }
  if (errno === "ECONNREFUSED" || /ECONNREFUSED/i.test(connectError.message)) {
    return { outcome: "refused", causeSummary };
  }
  return { outcome: "crash", causeSummary };
}
async function pingBoxTransportClassified(ctx, transport, timeoutMs = 1500) {
  const control = createContextPropagatingClient(ControlService, transport);
  const start = Date.now();
  try {
    await control.ping(ctx, new PingRequest(), { timeoutMs });
    return { outcome: "ok", latencyMs: Date.now() - start };
  } catch (error4) {
    const { outcome, causeSummary } = classifyPingFailure(error4);
    return { outcome, latencyMs: Date.now() - start, causeSummary };
  }
}
async function pingBoxClassified(ctx, endpoint, timeoutMs = 1500) {
  return await pingBoxTransportClassified(ctx, createBoxTransport(endpoint), timeoutMs);
}
async function pingBoxTransport(ctx, transport, timeoutMs = 1500) {
  return (await pingBoxTransportClassified(ctx, transport, timeoutMs)).outcome === "ok";
}
async function pingBox(ctx, endpoint, timeoutMs = 1500) {
  return await pingBoxTransport(ctx, createBoxTransport(endpoint), timeoutMs);
}

// src/host/box/box-windows.ts
var import_node_crypto41 = require("node:crypto");
init_dist12();
var SandBoxWindowError = class extends Error {
};
var SAND_BOX_FORK_ROUTER_PORT = 1339;
var SAND_BOX_DISPLAY_HEADER = "x-sand-display";
var SAND_BOX_WINDOW_OWNER_HEADER = "x-sand-window-owner";
function mintSandWindowOwnerToken() {
  return (0, import_node_crypto41.randomUUID)();
}
var SAND_BOX_WINDOW_OWNER_TOKEN_PATTERN = /^[A-Za-z0-9_-]+$/;
var SAND_BOX_WINDOW_UNAVAILABLE_EXIT_CODE = 75;
function envInt(name17, fallback2) {
  const raw = process.env[name17];
  if (raw === void 0 || raw.trim().length === 0) return fallback2;
  const value = Number.parseInt(raw.trim(), 10);
  return Number.isInteger(value) && value > 0 ? value : fallback2;
}
var SAND_BOX_MAX_WINDOWS = envInt("SAND_BOX_MAX_WINDOWS", 100);
function sandBoxDisplayToken(windowIndex) {
  return String(windowIndex);
}
async function runWindowScript(ctx, accessor, label, windowIndex, opts = {}) {
  const { ownerToken } = opts;
  if (isPrimaryWindowIndex(windowIndex)) {
    reportHostDiagnostic({ kind: "window_guard_refused", stage: label });
    return;
  }
  if (ownerToken !== void 0 && !SAND_BOX_WINDOW_OWNER_TOKEN_PATTERN.test(ownerToken)) {
    throw new SandBoxWindowError(`refusing to run ${label} with a malformed owner token`);
  }
  const shell = accessor.get(shellExecutorResource);
  const command = ownerToken !== void 0 ? `/usr/local/bin/${label} ${windowIndex} ${ownerToken}` : `/usr/local/bin/${label} ${windowIndex}`;
  const result = await shell.execute(
    ctx,
    buildHostShellArgs({
      command,
      name: label,
      workingDirectory: "/workspace",
      toolCallId: `sand-${label}`
    })
  );
  if (result.result.case !== "success") {
    throw new SandBoxWindowError(`${label} failed (${result.result.case})`);
  }
  const { exitCode, stderr } = result.result.value;
  if (exitCode === SAND_BOX_WINDOW_UNAVAILABLE_EXIT_CODE) {
    throw new SandBoxNoMonitorAvailableError(
      `${label} could not claim display :${windowIndex}: it is a live fork owned by a different agent`
    );
  }
  if (exitCode !== 0) {
    throw new SandBoxWindowError(`${label} exited ${exitCode}: ${stderr}`);
  }
}
async function runStartWindow(ctx, accessor, windowIndex, ownerToken) {
  await runWindowScript(ctx, accessor, "start-window", windowIndex, {
    ownerToken
  });
}
async function runStopWindow(ctx, accessor, windowIndex) {
  await runWindowScript(ctx, accessor, "stop-window", windowIndex);
}
async function touchSandMonitorBusyLease(ctx, accessor, windowIndex) {
  if (!Number.isInteger(windowIndex) || windowIndex < 1) return;
  try {
    await accessor.get(shellExecutorResource).execute(
      ctx,
      buildHostShellArgs({
        command: `touch /tmp/sand-monitor-busy-${windowIndex}`,
        name: "touch",
        workingDirectory: "/workspace",
        toolCallId: "sand-monitor-busy-lease"
      })
    );
  } catch {
  }
}
function sandBoxWindowKey(agentId, windowIndex) {
  return `${agentId}#${windowIndex}`;
}
function clearAgentWindowConnections(connections, agentId) {
  const prefix = `${agentId}#`;
  for (const key of connections.keys()) {
    if (key.startsWith(prefix)) {
      connections.delete(key);
    }
  }
}
function primarySandBoxWindow(connection) {
  return {
    windowIndex: 1,
    computerUse: connection.remoteAccessor,
    vncUrl: connection.vncUrl
  };
}

// src/host/box/protected-path-guard.ts
var import_node_path96 = require("node:path");
var SandProtectedPathError = class extends Error {
};
function refusalMessage(path29) {
  return `Path is inside a protected host-only store and was refused: ${path29}`;
}
async function assertPathOutsideProtectedRoots(protectedRoots, candidatePath, baseDir) {
  if (protectedRoots.length === 0) return;
  const resolved = (0, import_node_path96.isAbsolute)(candidatePath) ? (0, import_node_path96.resolve)(candidatePath) : (0, import_node_path96.resolve)(baseDir, candidatePath);
  for (const root of protectedRoots) {
    if (isPathWithin3(root, resolved, { isInclusive: true })) {
      throw new SandProtectedPathError(refusalMessage(candidatePath));
    }
  }
  const realResolved = await realpathNearestExisting(resolved);
  for (const root of protectedRoots) {
    const realRoot = await realpathNearestExisting(root);
    if (isPathWithin3(realRoot, realResolved, { isInclusive: true })) {
      throw new SandProtectedPathError(refusalMessage(candidatePath));
    }
  }
}

// src/host/box/loopback-sand-box.ts
var EXEC_DAEMON_PORT = 1337;
var VNC_PORT = SAND_BOX_PRIMARY_NOVNC_PORT;
var DEFAULT_AUTH_TOKEN = "local";
var BOX_TERMINALS_FOLDER = "/root/.cursor/projects/workspace/terminals";
var DAEMON_READY_TIMEOUT_MS = 9e4;
var DAEMON_WATCHDOG_INTERVAL_MS = 3e4;
var LoopbackSandBox = class {
  host;
  authToken;
  telemetry = createNoopSandTelemetry();
  hasTelemetry = false;
  readyTimeoutMs;
  pollIntervalMs;
  watchdogIntervalMs;
  protectedBoxPaths;
  daemonWatchdogStarted = false;
  daemonWatchdogAbort = new AbortController();
  daemonWatchdogRun;
  daemonWatchdogPoll;
  daemonForegroundReadyWaits = 0;
  daemonWatchdogState;
  daemonWatchdogUnreadySince;
  daemonWatchdogUnreadyAttempts = 0;
  windowConnections = /* @__PURE__ */ new Map();
  constructor(options2 = {}) {
    this.host = options2.host ?? "127.0.0.1";
    this.authToken = options2.authToken ?? DEFAULT_AUTH_TOKEN;
    if (options2.telemetry !== void 0) {
      this.setTelemetry(options2.telemetry);
    }
    this.readyTimeoutMs = options2.readyTimeoutMs ?? DAEMON_READY_TIMEOUT_MS;
    this.pollIntervalMs = options2.pollIntervalMs ?? 500;
    this.watchdogIntervalMs = options2.watchdogIntervalMs ?? DAEMON_WATCHDOG_INTERVAL_MS;
    this.protectedBoxPaths = options2.protectedBoxPaths ?? [];
  }
  setTelemetry(telemetry) {
    this.telemetry = telemetry;
    this.hasTelemetry = true;
  }
  async assertFileReadAllowed(boxPath) {
    await assertPathOutsideProtectedRoots(this.protectedBoxPaths, boxPath, "/workspace");
  }
  protectRemoteAccessor(remoteAccessor) {
    return new CombinedResourceAccessor(remoteAccessor, [
      resourceEntry(readExecutorResource, {
        execute: async (ctx, args, options2) => {
          await this.assertFileReadAllowed(args.path);
          return await remoteAccessor.get(readExecutorResource).execute(ctx, args, options2);
        }
      })
    ]);
  }
  describe() {
    return { backend: "loopback" };
  }
  getTerminalsFolder() {
    return BOX_TERMINALS_FOLDER;
  }
  async isAvailable() {
    return true;
  }
  primaryEndpoint() {
    return {
      host: this.host,
      port: EXEC_DAEMON_PORT,
      authToken: this.authToken
    };
  }
  async ensureReady(_ctx, _agentId) {
    const endpoint = this.primaryEndpoint();
    await this.waitUntilReady(_ctx, endpoint);
    return {
      remoteAccessor: this.protectRemoteAccessor(createBoxRemoteResourceAccessor(endpoint)),
      vncUrl: `http://${this.host}:${VNC_PORT}/vnc.html`,
      terminalsFolder: BOX_TERMINALS_FOLDER
    };
  }
  async applyEnvironment(ctx, update) {
    const endpoint = this.primaryEndpoint();
    await this.waitUntilReady(ctx, endpoint);
    await applyBoxEnvironmentViaTransport(ctx, createBoxTransport(endpoint), update);
  }
  async loadMcpServers(ctx, configJson) {
    const endpoint = this.primaryEndpoint();
    await this.waitUntilReady(ctx, endpoint);
    return await loadBoxMcpServersViaTransport(ctx, createBoxTransport(endpoint), configJson);
  }
  async mcpResourceAccessor(ctx) {
    const endpoint = this.primaryEndpoint();
    await this.waitUntilReady(ctx, endpoint);
    return createBoxRemoteResourceAccessor(endpoint);
  }
  maxWindows() {
    return SAND_BOX_MAX_WINDOWS;
  }
  async ensureWindow(ctx, agentId, windowIndex, opts) {
    if (isPrimaryWindowIndex(windowIndex)) {
      return primarySandBoxWindow(await this.ensureReady(ctx, agentId));
    }
    const ownerToken = opts?.ownerToken;
    const key = sandBoxWindowKey(agentId, windowIndex);
    const cached3 = this.windowConnections.get(key);
    if (cached3 !== void 0 && cached3.ownerToken === ownerToken && await pingBox(ctx, cached3.endpoint)) {
      return cached3.window;
    }
    this.windowConnections.delete(key);
    const primary = await this.ensureReady(ctx, agentId);
    await runStartWindow(ctx, primary.remoteAccessor, windowIndex, ownerToken);
    const token = sandBoxDisplayToken(windowIndex);
    const headers = {
      [SAND_BOX_DISPLAY_HEADER]: token
    };
    if (ownerToken !== void 0) {
      headers[SAND_BOX_WINDOW_OWNER_HEADER] = ownerToken;
    }
    const endpoint = {
      host: this.host,
      port: SAND_BOX_FORK_ROUTER_PORT,
      authToken: this.authToken,
      headers
    };
    await this.waitUntilReady(ctx, endpoint);
    const window2 = {
      windowIndex,
      computerUse: this.protectRemoteAccessor(createBoxRemoteResourceAccessor(endpoint)),
      vncUrl: `http://${this.host}:${SAND_BOX_FORK_NOVNC_PORT}/vnc.html?path=${encodeURIComponent(
        `websockify?token=${token}`
      )}`
    };
    this.windowConnections.set(key, { window: window2, endpoint, ownerToken });
    return window2;
  }
  async releaseWindow(ctx, agentId, windowIndex) {
    if (windowIndex == null || isPrimaryWindowIndex(windowIndex)) {
      return;
    }
    this.windowConnections.delete(sandBoxWindowKey(agentId, windowIndex));
    try {
      const primary = await this.ensureReady(ctx, agentId);
      await runStopWindow(ctx, primary.remoteAccessor, windowIndex);
    } catch {
    }
  }
  async hibernate(_ctx, agentId) {
    clearAgentWindowConnections(this.windowConnections, agentId);
  }
  async runState(_ctx, _agentId) {
    return "running";
  }
  async listBoxes() {
    return [{ agentId: "", running: true }];
  }
  async dispose() {
    this.daemonWatchdogAbort.abort();
    await this.daemonWatchdogRun;
  }
  async uploadFile(ctx, agentId, boxPath, data) {
    const connection = await this.ensureReady(ctx, agentId);
    await uploadFileViaExecDaemon(
      ctx,
      connection.remoteAccessor,
      resolveBoxWorkspacePath(boxPath),
      data
    );
  }
  async downloadFile(_ctx, _agentId, boxPath) {
    const resolvedPath = resolveBoxWorkspacePath(boxPath);
    await this.assertFileReadAllowed(resolvedPath);
    try {
      return await (0, import_promises48.readFile)(resolvedPath);
    } catch (error4) {
      if (findSystemErrno(error4) === "ENOENT") {
        throw new BoxFileUnreadableError(
          `download from box ${resolvedPath} failed (file missing)`,
          { cause: error4 }
        );
      }
      throw error4;
    }
  }
  async waitUntilReady(ctx, endpoint, timeoutMs = this.readyTimeoutMs) {
    if (endpoint.port !== EXEC_DAEMON_PORT) {
      return await this.waitUntilReadyUncoordinated(ctx, endpoint, timeoutMs);
    }
    this.daemonForegroundReadyWaits += 1;
    try {
      await this.daemonWatchdogPoll;
      return await this.waitUntilReadyUncoordinated(ctx, endpoint, timeoutMs);
    } finally {
      this.daemonForegroundReadyWaits -= 1;
    }
  }
  async waitUntilReadyUncoordinated(ctx, endpoint, timeoutMs) {
    const start = Date.now();
    const target = `${endpoint.host}:${endpoint.port}`;
    let attempts = 0;
    let last;
    let unreadySince;
    while (Date.now() - start < timeoutMs) {
      attempts += 1;
      last = await pingBoxClassified(ctx, endpoint);
      if (last.outcome === "ok") {
        const isPrimary = endpoint.port === EXEC_DAEMON_PORT;
        const watchdogObservedOutage = isPrimary && this.daemonWatchdogState === "unready";
        if (attempts > 1 || watchdogObservedOutage) {
          const episodeStart = watchdogObservedOutage ? this.daemonWatchdogUnreadySince ?? start : unreadySince ?? start;
          this.telemetry.reportDaemonPing({
            outcome: "ok",
            attempts: watchdogObservedOutage ? this.daemonWatchdogUnreadyAttempts + attempts : attempts,
            durationMs: Date.now() - (watchdogObservedOutage ? episodeStart : start),
            unreadyDurationMs: Date.now() - episodeStart,
            readinessState: "ready_after_retry",
            target
          });
        }
        if (isPrimary) {
          this.daemonWatchdogState = "ready";
          this.daemonWatchdogUnreadySince = void 0;
          this.daemonWatchdogUnreadyAttempts = 0;
          this.startDaemonWatchdog(endpoint);
        }
        return;
      }
      unreadySince ??= Date.now();
      await (0, import_promises49.setTimeout)(this.pollIntervalMs);
    }
    const outcome = last == null || last.outcome === "ok" ? "refused" : last.outcome;
    this.telemetry.reportDaemonPing({
      outcome,
      attempts,
      durationMs: Date.now() - start,
      unreadyDurationMs: Date.now() - (unreadySince ?? start),
      readinessState: daemonPingReadinessState(outcome),
      target,
      causeSummary: last?.causeSummary
    });
    if (endpoint.port === EXEC_DAEMON_PORT && this.daemonWatchdogStarted) {
      if (this.daemonWatchdogState === "ready") {
        this.daemonWatchdogUnreadySince = unreadySince ?? start;
        this.daemonWatchdogUnreadyAttempts = attempts;
      } else {
        this.daemonWatchdogUnreadyAttempts += attempts;
      }
      this.daemonWatchdogState = "unready";
    }
    throw new SandBoxDaemonUnreachableError(
      outcome,
      `loopback sand box exec-daemon at ${target} not ready within ${timeoutMs}ms (last ping: ${outcome}${last?.causeSummary != null ? ` [${last.causeSummary}]` : ""})`
    );
  }
  startDaemonWatchdog(endpoint) {
    if (!this.hasTelemetry || this.daemonWatchdogStarted || this.watchdogIntervalMs <= 0) {
      return;
    }
    this.daemonWatchdogState = "ready";
    this.daemonWatchdogStarted = true;
    this.daemonWatchdogRun = this.runDaemonWatchdog(endpoint);
  }
  async runDaemonWatchdog(endpoint) {
    try {
      while (!this.daemonWatchdogAbort.signal.aborted) {
        await (0, import_promises49.setTimeout)(this.watchdogIntervalMs, void 0, {
          ref: false,
          signal: this.daemonWatchdogAbort.signal
        });
        if (this.daemonForegroundReadyWaits > 0) continue;
        const poll = this.pollDaemonWatchdog(endpoint);
        this.daemonWatchdogPoll = poll;
        try {
          await poll;
        } finally {
          if (this.daemonWatchdogPoll === poll) {
            this.daemonWatchdogPoll = void 0;
          }
        }
      }
    } catch (error4) {
      if (!this.daemonWatchdogAbort.signal.aborted) throw error4;
    }
  }
  async pollDaemonWatchdog(endpoint) {
    const pollStartedAt = Date.now();
    const result = await pingBoxClassified(createContext(), endpoint);
    const now = Date.now();
    if (result.outcome === "ok") {
      if (this.daemonWatchdogState === "unready") {
        const unreadySince = this.daemonWatchdogUnreadySince ?? pollStartedAt;
        this.telemetry.reportDaemonPing({
          outcome: "ok",
          attempts: this.daemonWatchdogUnreadyAttempts + 1,
          durationMs: now - unreadySince,
          unreadyDurationMs: now - unreadySince,
          readinessState: "ready_after_retry",
          target: `${endpoint.host}:${endpoint.port}`
        });
      }
      this.daemonWatchdogState = "ready";
      this.daemonWatchdogUnreadySince = void 0;
      this.daemonWatchdogUnreadyAttempts = 0;
      return;
    }
    if (this.daemonWatchdogState === "ready") {
      this.daemonWatchdogState = "unready";
      this.daemonWatchdogUnreadySince = pollStartedAt;
      this.daemonWatchdogUnreadyAttempts = 1;
      this.telemetry.reportDaemonPing({
        outcome: result.outcome,
        attempts: 1,
        durationMs: now - pollStartedAt,
        unreadyDurationMs: now - pollStartedAt,
        readinessState: daemonPingReadinessState(result.outcome),
        target: `${endpoint.host}:${endpoint.port}`,
        causeSummary: result.causeSummary
      });
    } else {
      this.daemonWatchdogUnreadyAttempts += 1;
    }
  }
};
function daemonPingReadinessState(outcome) {
  if (outcome === "refused") return "up_but_exec_refused";
  if (outcome === "timeout") return "up_but_exec_unresponsive";
  return "up_but_exec_disconnected";
}

// src/host/box/shared-desktop-sand-box.ts
var import_promises50 = require("node:timers/promises");
init_dist12();
var SandBoxCapabilityError = class extends Error {
};
var ASSIGNMENTS_LOAD_TIMEOUT_MS = 3e4;
var ASSIGNMENTS_LOAD_RETRY_INTERVAL_MS = 1e3;
var DEFAULT_SHARED_BOX_ID = "shared";
var SHARED_DESKTOP_ASSIGNMENTS_BOX_PATH = "/home/box/.sand-window-assignments.json";
function isJsonObject2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function parseAssignments(bytes, maxWindowCount) {
  const assignments = /* @__PURE__ */ new Map();
  const tokens = /* @__PURE__ */ new Map();
  let parsed;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return { assignments, tokens, isCorrupt: true };
  }
  if (!isJsonObject2(parsed)) return { assignments, tokens, isCorrupt: false };
  const raw = parsed.assignments;
  if (raw === void 0 || !isJsonObject2(raw)) {
    return { assignments, tokens, isCorrupt: false };
  }
  const rawTokens = isJsonObject2(parsed.tokens) ? parsed.tokens : void 0;
  const usedForks = /* @__PURE__ */ new Set();
  for (const agentId of Object.keys(raw).sort()) {
    const windowIndex = raw[agentId];
    if (typeof windowIndex !== "number" || !Number.isInteger(windowIndex)) {
      continue;
    }
    if (windowIndex < 1 || windowIndex > maxWindowCount) continue;
    if (windowIndex >= SAND_BOX_FIRST_FORK_WINDOW_INDEX) {
      if (usedForks.has(windowIndex)) continue;
      usedForks.add(windowIndex);
    }
    assignments.set(agentId, windowIndex);
    const token = rawTokens?.[agentId];
    if (typeof token === "string" && token.length > 0) {
      tokens.set(agentId, token);
    }
  }
  return { assignments, tokens, isCorrupt: false };
}
function resolveSharedBoxId(explicit) {
  if (explicit !== void 0 && explicit.length > 0) return explicit;
  const env = process.env.SAND_SHARED_BOX_ID?.trim();
  return env !== void 0 && env.length > 0 ? env : DEFAULT_SHARED_BOX_ID;
}
var SharedDesktopSandBox = class {
  constructor(inner, options2 = {}) {
    this.inner = inner;
    this.sharedBoxId = resolveSharedBoxId(options2.sharedBoxId);
    this.maxWindowCount = Math.max(1, boxMaxWindows(inner));
    this.persistAssignments = options2.persistAssignments ?? false;
  }
  inner;
  sharedBoxId;
  maxWindowCount;
  persistAssignments;
  agentWindows = /* @__PURE__ */ new Map();
  agentWindowTokens = /* @__PURE__ */ new Map();
  establishedForks = /* @__PURE__ */ new Set();
  windowsTearingDown = /* @__PURE__ */ new Set();
  assignmentsLoad;
  persistChain = Promise.resolve();
  async ensureAssignmentsLoaded(ctx) {
    if (!this.persistAssignments) return;
    this.assignmentsLoad ??= (async () => {
      const deadline = Date.now() + ASSIGNMENTS_LOAD_TIMEOUT_MS;
      for (; ; ) {
        let persisted;
        let persistedTokens = /* @__PURE__ */ new Map();
        let bytesLength = 0;
        let isCorrupt = false;
        try {
          const bytes = await this.inner.downloadFile(
            ctx,
            this.sharedBoxId,
            SHARED_DESKTOP_ASSIGNMENTS_BOX_PATH
          );
          bytesLength = bytes.length;
          const parsed = parseAssignments(bytes, this.maxWindowCount);
          persisted = parsed.assignments;
          persistedTokens = parsed.tokens;
          isCorrupt = parsed.isCorrupt;
        } catch (error4) {
          if (error4 instanceof BoxFileUnreadableError) return;
          if (Date.now() < deadline) {
            await (0, import_promises50.setTimeout)(ASSIGNMENTS_LOAD_RETRY_INTERVAL_MS);
            continue;
          }
          throw error4;
        }
        if (persisted.size === 0 && (bytesLength === 0 || isCorrupt) && Date.now() < deadline) {
          await (0, import_promises50.setTimeout)(ASSIGNMENTS_LOAD_RETRY_INTERVAL_MS);
          continue;
        }
        const usedWindows = new Set(this.agentWindows.values());
        for (const [agentId, windowIndex] of persisted) {
          if (this.agentWindows.has(agentId)) continue;
          if (usedWindows.has(windowIndex)) continue;
          this.agentWindows.set(agentId, windowIndex);
          usedWindows.add(windowIndex);
          const token = persistedTokens.get(agentId);
          if (token !== void 0 && !this.agentWindowTokens.has(agentId)) {
            this.agentWindowTokens.set(agentId, token);
          }
        }
        return;
      }
    })();
    try {
      await this.assignmentsLoad;
    } catch (error4) {
      this.assignmentsLoad = void 0;
      throw error4;
    }
  }
  queuePersistAssignments(ctx) {
    if (!this.persistAssignments) return;
    const persistedEntries = [...this.agentWindows];
    const snapshot = Object.fromEntries(persistedEntries);
    const tokenSnapshot = Object.fromEntries(
      persistedEntries.flatMap(([key]) => {
        const token = this.agentWindowTokens.get(key);
        return token !== void 0 ? [[key, token]] : [];
      })
    );
    this.persistChain = this.persistChain.then(async () => {
      try {
        await this.inner.uploadFile(
          ctx,
          this.sharedBoxId,
          SHARED_DESKTOP_ASSIGNMENTS_BOX_PATH,
          new TextEncoder().encode(
            JSON.stringify({ assignments: snapshot, tokens: tokenSnapshot })
          )
        );
      } catch (error4) {
        reportHostDiagnostic({
          kind: "window_assignment_persist_failed",
          errorClass: errorLogTag(error4)
        });
      }
    });
  }
  takeFreeForkIndex(agentId) {
    const used = new Set(this.agentWindows.values());
    for (let windowIndex = SAND_BOX_FIRST_FORK_WINDOW_INDEX; windowIndex <= this.maxWindowCount; windowIndex++) {
      if (!used.has(windowIndex) && !this.windowsTearingDown.has(windowIndex)) {
        this.agentWindows.set(agentId, windowIndex);
        return windowIndex;
      }
    }
    return void 0;
  }
  assignWindow(agentId) {
    const existing = this.agentWindows.get(agentId);
    if (existing !== void 0) return existing;
    return this.takeFreeForkIndex(agentId);
  }
  migrateLegacyPrimarySeat(agentId, assigned) {
    if (!isPrimaryWindowIndex(assigned) || this.inner.ensureWindow == null) {
      return assigned;
    }
    const current = this.agentWindows.get(agentId) ?? assigned;
    if (!isPrimaryWindowIndex(current)) return current;
    return this.takeFreeForkIndex(agentId) ?? current;
  }
  async restorePrimarySeat(ctx, agentId, forkIndex) {
    await this.rollbackFailedBringup(ctx, agentId, {
      isNewAssignment: false,
      forkBringupAttempted: true
    });
    if (this.agentWindows.get(agentId) !== forkIndex) return;
    this.agentWindows.set(agentId, SAND_BOX_PRIMARY_WINDOW_INDEX);
    this.agentWindowTokens.delete(agentId);
    this.queuePersistAssignments(ctx);
  }
  async rollbackFailedBringup(ctx, agentId, opts) {
    const windowIndex = this.agentWindows.get(agentId);
    const isFork = windowIndex !== void 0 && windowIndex >= SAND_BOX_FIRST_FORK_WINDOW_INDEX;
    const shouldTearDownFork = opts.forkBringupAttempted && isFork && !this.establishedForks.has(agentId);
    if (shouldTearDownFork && windowIndex !== void 0) {
      try {
        await this.inner.releaseWindow?.(ctx, this.sharedBoxId, windowIndex);
      } catch {
      }
    }
    if (opts.isNewAssignment) {
      this.agentWindows.delete(agentId);
      this.agentWindowTokens.delete(agentId);
      this.queuePersistAssignments(ctx);
    }
  }
  gateComputerUse(primary) {
    return {
      ...primary,
      remoteAccessor: new CombinedResourceAccessor(primary.remoteAccessor, [
        resourceEntry(computerUseExecutorResource, noMonitorComputerUseExecutor)
      ])
    };
  }
  async ensureReady(ctx, agentId) {
    await this.ensureAssignmentsLoaded(ctx);
    const isNewAssignment = !this.agentWindows.has(agentId);
    const assigned = this.assignWindow(agentId);
    const primary = await this.inner.ensureReady(ctx, this.sharedBoxId);
    if (assigned === void 0) {
      return this.gateComputerUse(primary);
    }
    const windowIndex = this.migrateLegacyPrimarySeat(agentId, assigned);
    const isMigration = windowIndex !== assigned;
    if (isPrimaryWindowIndex(windowIndex)) {
      return primary;
    }
    let tokenIsNew = false;
    if (!this.agentWindowTokens.has(agentId)) {
      this.agentWindowTokens.set(agentId, mintSandWindowOwnerToken());
      tokenIsNew = true;
    }
    if (isNewAssignment || tokenIsNew || isMigration) {
      this.queuePersistAssignments(ctx);
    }
    if (this.inner.ensureWindow == null) {
      await this.rollbackFailedBringup(ctx, agentId, {
        isNewAssignment,
        forkBringupAttempted: false
      });
      return this.gateComputerUse(primary);
    }
    let window2;
    try {
      window2 = await this.inner.ensureWindow(ctx, this.sharedBoxId, windowIndex, {
        ownerToken: this.agentWindowTokens.get(agentId)
      });
    } catch (error4) {
      if (isMigration && !this.establishedForks.has(agentId)) {
        await this.restorePrimarySeat(ctx, agentId, windowIndex);
        return primary;
      }
      await this.rollbackFailedBringup(ctx, agentId, {
        isNewAssignment,
        forkBringupAttempted: true
      });
      throw error4;
    }
    this.establishedForks.add(agentId);
    return {
      remoteAccessor: window2.computerUse,
      vncUrl: window2.vncUrl,
      terminalsFolder: primary.terminalsFolder
    };
  }
  async hibernate(_ctx, _agentId) {
  }
  async recreateInBox(ctx, opts) {
    if (this.inner.recreateInBox == null) {
      throw new SandBoxCapabilityError("This box backend does not support an in-box recreate.");
    }
    return await this.inner.recreateInBox(ctx, opts);
  }
  async applyEnvironment(ctx, update) {
    await boxApplyEnvironment(this.inner, ctx, update);
  }
  async loadMcpServers(ctx, configJson) {
    return await boxLoadMcpServers(this.inner, ctx, configJson);
  }
  async mcpResourceAccessor(ctx) {
    return await boxMcpResourceAccessor(this.inner, ctx);
  }
  async releaseWindow(ctx, agentId) {
    const windowIndex = this.agentWindows.get(agentId);
    this.agentWindows.delete(agentId);
    this.agentWindowTokens.delete(agentId);
    this.establishedForks.delete(agentId);
    if (windowIndex !== void 0) {
      this.queuePersistAssignments(ctx);
    }
    if (windowIndex !== void 0 && windowIndex >= SAND_BOX_FIRST_FORK_WINDOW_INDEX) {
      this.windowsTearingDown.add(windowIndex);
      try {
        await this.inner.releaseWindow?.(ctx, this.sharedBoxId, windowIndex);
      } finally {
        this.windowsTearingDown.delete(windowIndex);
      }
    }
  }
  // The display the agent's monitor lives on (windowIndex == X display number),
  // so the host can read that desktop's notification log. Undefined until the
  // agent has been assigned a monitor by its first ensureReady.
  getAgentWindowIndex(agentId) {
    return this.agentWindows.get(agentId);
  }
  getTerminalsFolder() {
    return boxTerminalsFolder(this.inner);
  }
  async runState(ctx, _agentId) {
    return await this.inner.runState(ctx, this.sharedBoxId);
  }
  async isAvailable() {
    return await boxIsAvailable(this.inner);
  }
  describe() {
    return boxDescription(this.inner);
  }
  isPreparing(_agentId) {
    return boxIsPreparing(this.inner, this.sharedBoxId);
  }
  async listBoxes() {
    const innerBoxes = await this.inner.listBoxes();
    const running = innerBoxes.some((box) => box.running);
    return [...this.agentWindows.keys()].map((agentId) => ({ agentId, running }));
  }
  async uploadFile(ctx, _agentId, boxPath, data) {
    await this.inner.uploadFile(ctx, this.sharedBoxId, boxPath, data);
  }
  async downloadFile(ctx, _agentId, boxPath) {
    return await this.inner.downloadFile(ctx, this.sharedBoxId, boxPath);
  }
};

// src/host/box/box-factory.ts
function createSandBox(options2 = {}) {
  return new LoopbackSandBox({
    telemetry: options2.telemetry,
    protectedBoxPaths: options2.protectedBoxPaths
  });
}
function formatSandBoxStartupSummary(args) {
  return `[sand-host] agent box backend: loopback (in-box); image: host's own container; auto-update: ${args.autoUpdateEnabled ? "on" : "off"}; build: ${args.isPackaged ? "packaged" : "dev"}`;
}
function applySharedDesktop(box, options2 = {}) {
  if (!boxSupportsMultiWindow(box)) return box;
  return new SharedDesktopSandBox(box, options2);
}

// src/host/runner/box-reference-docs.ts
var import_promises51 = require("node:fs/promises");
var import_node_path97 = require("node:path");
var SAND_BOX_REFERENCE_DIR = "/home/box/reference";
var LEGACY_SAND_BOX_REFERENCE_DIR = "/home/box/sand-reference";
var DEBUGGING_THE_BOX_FILE = "debugging-the-box.md";
var SAND_APP_UI_FILE = "app-ui.md";
var SAND_BOX_DEBUGGING_REFERENCE_PATH = `${SAND_BOX_REFERENCE_DIR}/${DEBUGGING_THE_BOX_FILE}`;
var SAND_APP_UI_REFERENCE_PATH = `${SAND_BOX_REFERENCE_DIR}/${SAND_APP_UI_FILE}`;
var SAND_BOX_DEBUGGING_REFERENCE_DOC = [
  "# Debugging the box",
  "",
  "When the box acts up (won't start, Shell or Screenshot calls fail, a computerUse subagent reports Computer failures, or the desktop won't render), diagnose it yourself before giving up, and keep the user posted with a plain status instead of going silent.",
  `- Is it up? If a Shell command returns output, the box is running and its daemon is healthy. If a box tool instead comes back saying the computer is still starting up (its image is downloading or it's booting), that's transient: wait a few seconds and retry, since a first boot or image pull can take minutes. If Shell and Screenshot aren't offered to you at all, the box substrate is down; in the local Docker setup that means Docker isn't running, which the user fixes from the app's "computer needs Docker" prompt.`,
  "- Run the self-check. The box ships a box-doctor health check that runs once at startup and on demand: run `box-doctor` over Shell to probe the live box, or read its last startup result at /tmp/box-doctor.log (its summary also lands in the box's startup log alongside the other /tmp logs). It verifies the handful of things that silently break the box (a valid /etc/machine-id, Chrome and its version, DNS/egress, the system clock, and the D-Bus session bus) and prints one `[box-doctor] PASS|FAIL <name>: <detail>` line per check plus a final `[box-doctor] SUMMARY`. When a page or login times out for no clear reason, run this first and report the failing check to the user instead of guessing.",
  "- Desktop not rendering? Capture it with Screenshot to see the real screen, then use Shell only for read-only diagnostics. The primary desktop is display :1, so xdpyinfo -display :1 confirms the X server is up. The desktop comes up with no browser window, so no Chrome process is normal until a computerUse subagent opens it. Each desktop piece logs under /tmp on the box (start-desktop.log for the overall bringup, plus x11vnc:1.log and novnc:1.log), so tail those to see which one failed; a stale X or Chrome lock left over from a wake is a known cause. If Chrome itself will not start, launch it from Shell with the box's own `box-chrome` launcher (never a raw chrome binary), then inspect the resulting process and logs with Shell; don't drive GUI apps from Shell with input automation such as xdotool or Shell CDP.",
  "- Which runtime, and is it healthy? The box runs either as a local Docker container (dev) or a brokered anyrun pod (the shipped default), behind the same Shell and Screenshot surfaces plus the Computer tool delegated to computerUse subagents. Tell them apart by testing for /.dockerenv from Shell (present means Docker, absent means anyrun). On Docker you can inspect the runtime straight from ExternalShell on the user's computer with docker ps, docker logs, and docker inspect on the sand-box- container, and a stopped Docker daemon is why the box won't come up. On anyrun the pod's lifecycle is managed server-side, so there's nothing to inspect locally; lean on the in-box probes above.",
  "- Commands failing? Check the basics over Shell: df -h /workspace for disk (your persistent scratch space) plus the command's own error text. Files and installed tools persist across turns, so a tool that went missing just needs reinstalling.",
  `- Next steps: retry first, since most failures are just a box still booting. You can't rebuild the box yourself, so if it's wedged or stuck on a stale image, surface a clear status and tell the user to recover it from Settings \u2192 Updates tab \u2192 "Update Grok Bot's Computer" (its button says "Update") \u2014 it moves the box to a fresh instance while keeping files and logins, and can unstick a wedged box without data loss. That is the recovery action to point users at; the "Reset Grok Bot's Computer" row below it restores from the last saved snapshot and can lose recent unsynced work, so never direct the user to it. request_box_help is for handing the user a manual step on a working desktop (a login or captcha), not a repair tool.`,
  ""
].join("\n");
var SAND_APP_UI_REFERENCE_DOC = [
  "# The Grok Bot app UI (real paths \u2014 never invent others)",
  "",
  `A compact map of Grok Bot's real interface so you can guide the user or self-recover. Use only what's listed here; for anything else, follow "Never fabricate data" and say you're unsure rather than inventing a path.`,
  `- Opening settings: the sidebar account button at the bottom-left (avatar + account name), the Cmd+, shortcut, or the command palette's "Open settings". There's no gear icon or macOS Preferences menu item.`,
  `- Deleting an agent: the user does this from the sidebar \u2014 right-click the agent's row and choose "Delete" (a permanent delete that removes the agent and its transcript, with a confirm). It's not in Settings; there's no archive or hide, just this permanent delete.`,
  "- Settings has five tabs: General, Plugins, Team Setup, Appearance, Updates.",
  '- General: the account card ("Sign In with Cursor" / "Sign Out").',
  '- Plugins: tools and skills for Grok Bot, with a "Search plugins" field and two views. "Marketplace" lists plugins to browse or search; opening one shows its detail page with Add (or Uninstall once installed) and an Accounts card with per-connector Authenticate. "Yours" lists "Installed" plugins (each row shows the live connector status, with a one-click Authenticate when sign-in is needed) and "Private" skills (a per-agent enable toggle; opening one edits its name, description, and instructions, or deletes it).',
  "- Team Setup: scripts installed on every computer assigned to the current team.",
  '- Appearance: "Theme" (System / Light / Dark).',
  `- Updates: box recovery is "Update Grok Bot's Computer" (its button says "Update"; data-preserving \u2014 it moves the box to a fresh instance while keeping files and logins), a two-click confirm ("Click Again to Confirm"). The "Reset Grok Bot's Computer" row (button "Reset") is the destructive recovery of last resort: it restores from the last saved snapshot and can lose recent unsynced work, so steer users to Update instead. Updates also has "Update Track" (Stable / Nightly) and "Check for Updates", which update the Grok Bot app itself, distinct from "Update Grok Bot's Computer" (which recreates the box).`,
  `- Per-agent info pane (separate from the global Settings): open it by clicking the agent's name in the chat header (or Cmd+Shift+I), close it with the "X" in the pane's own header. It shows a live preview of that agent's computer (click it to open the full screen view) over its Routines list, plus Channels when a channel connector is available to connect or one is already connected, and Members in group chats. The gear beside the "X" opens a per-agent Settings subpage (avatar, name, title, description, and per-assistant notifications).`,
  ""
].join("\n");
var SAND_BOX_REFERENCE_DOCS = [
  { fileName: DEBUGGING_THE_BOX_FILE, contents: SAND_BOX_DEBUGGING_REFERENCE_DOC },
  { fileName: SAND_APP_UI_FILE, contents: SAND_APP_UI_REFERENCE_DOC }
];
async function writeSandBoxReferenceDocs(referenceDir = SAND_BOX_REFERENCE_DIR) {
  const encoder2 = new TextEncoder();
  const written = [];
  for (const doc of SAND_BOX_REFERENCE_DOCS) {
    const path29 = (0, import_node_path97.join)(referenceDir, doc.fileName);
    await writeFileAtomic(path29, encoder2.encode(doc.contents));
    written.push(path29);
  }
  return written;
}
async function provisionSandBoxPromptArtifacts() {
  const outcomes = await Promise.allSettled([
    getSandRootDir() === SAND_BOX_DATA_ROOT ? ensureDataRootAlias({
      dataRoot: SAND_BOX_DATA_ROOT,
      aliasPath: SAND_BOX_MODEL_VISIBLE_DATA_ROOT
    }) : Promise.resolve(),
    writeSandBoxReferenceDocs(),
    (0, import_promises51.rm)(LEGACY_SAND_BOX_REFERENCE_DIR, { recursive: true, force: true })
  ]);
  const failed = outcomes.find(
    (outcome) => outcome.status === "rejected"
  );
  if (failed != null) throw failed.reason;
}

// src/host/extensions/forever-box/disk-pressure.ts
var import_node_crypto42 = require("node:crypto");
var import_node_fs51 = require("node:fs");
var import_node_path98 = require("node:path");

// src/host/extensions/forever-box/disk-pressure-guard.ts
var import_promises52 = require("node:fs/promises");
init_scheduling();
var GIB = 1024 ** 3;
var DISK_PRESSURE_HEARTBEAT_MS = 5 * 6e4;
var DISK_PRESSURE_THRESHOLDS = {
  softAvailableBytes: 8 * GIB,
  softAvailableRatio: 0.15,
  hardAvailableBytes: 2 * GIB,
  hardAvailableRatio: 0.05,
  softRecoveryBytes: 10 * GIB,
  softRecoveryRatio: 0.2,
  hardRecoveryBytes: 3 * GIB,
  hardRecoveryRatio: 0.08
};
function aggregateDiskPressureLevel(states) {
  const volumes = [...states.values()];
  if (volumes.some((state) => state.level === "hard")) return "hard";
  if (volumes.some((state) => state.level === "soft")) return "soft";
  return "healthy";
}
function classifyDiskPressure(snapshot, previous = "healthy") {
  if (snapshot.totalBytes <= 0) return "healthy";
  const availableRatio = snapshot.availableBytes / snapshot.totalBytes;
  if (snapshot.availableBytes <= DISK_PRESSURE_THRESHOLDS.hardAvailableBytes || availableRatio <= DISK_PRESSURE_THRESHOLDS.hardAvailableRatio) {
    return "hard";
  }
  if (previous === "hard" && (snapshot.availableBytes <= DISK_PRESSURE_THRESHOLDS.hardRecoveryBytes || availableRatio <= DISK_PRESSURE_THRESHOLDS.hardRecoveryRatio)) {
    return "hard";
  }
  if (snapshot.availableBytes <= DISK_PRESSURE_THRESHOLDS.softAvailableBytes || availableRatio <= DISK_PRESSURE_THRESHOLDS.softAvailableRatio) {
    return "soft";
  }
  if (previous === "soft" && (snapshot.availableBytes <= DISK_PRESSURE_THRESHOLDS.softRecoveryBytes || availableRatio <= DISK_PRESSURE_THRESHOLDS.softRecoveryRatio)) {
    return "soft";
  }
  return "healthy";
}
async function readDiskVolumeSnapshots(roots) {
  const snapshots = [];
  const seenDevices = /* @__PURE__ */ new Set();
  let complete = true;
  for (const root of roots) {
    try {
      const [pathStat, fileSystem] = await Promise.all([
        (0, import_promises52.stat)(root.path, { bigint: true }),
        (0, import_promises52.statfs)(root.path, { bigint: true })
      ]);
      const deviceId = String(pathStat.dev);
      if (seenDevices.has(deviceId)) continue;
      seenDevices.add(deviceId);
      snapshots.push({
        volume: root.volume,
        deviceId,
        totalBytes: Number(fileSystem.blocks * fileSystem.bsize),
        availableBytes: Number(fileSystem.bavail * fileSystem.bsize)
      });
    } catch {
      complete = false;
    }
  }
  return { snapshots, complete };
}
function createDiskPressureGuard(options2) {
  const clock = options2.clock ?? realClock;
  const states = /* @__PURE__ */ new Map();
  let aggregateLevel = "healthy";
  let inFlight = false;
  let disposed = false;
  const check3 = async () => {
    const checkedAtMs = clock.monotonicNow();
    let sample;
    try {
      sample = await options2.readVolumes();
    } catch (error4) {
      options2.log(`disk-pressure sample failed: ${String(error4)}`);
      return;
    }
    const sampledDeviceIds = /* @__PURE__ */ new Set();
    for (const snapshot of sample.snapshots) {
      if (disposed) return;
      sampledDeviceIds.add(snapshot.deviceId);
      const previous = states.get(snapshot.deviceId);
      const level = classifyDiskPressure(snapshot, previous?.level);
      const transitioned = level !== (previous?.level ?? "healthy");
      const heartbeatDue = level !== "healthy" && checkedAtMs - (previous?.lastReportedAtMs ?? Number.NEGATIVE_INFINITY) >= DISK_PRESSURE_HEARTBEAT_MS;
      const shouldReport = transitioned || heartbeatDue;
      states.set(snapshot.deviceId, {
        level,
        lastReportedAtMs: shouldReport ? checkedAtMs : previous?.lastReportedAtMs ?? checkedAtMs
      });
      if (!shouldReport) continue;
      try {
        options2.report({
          ...snapshot,
          level,
          trigger: transitioned ? "transition" : "heartbeat",
          usedPercent: snapshot.totalBytes > 0 ? (snapshot.totalBytes - snapshot.availableBytes) / snapshot.totalBytes * 100 : 0
        });
      } catch (error4) {
        options2.log(`disk-pressure report delivery failed: ${String(error4)}`);
      }
    }
    if (sample.complete) {
      for (const deviceId of states.keys()) {
        if (!sampledDeviceIds.has(deviceId)) states.delete(deviceId);
      }
    }
    const nextAggregateLevel = aggregateDiskPressureLevel(states);
    if (sample.complete || sample.snapshots.length > 0) {
      options2.onSuccessfulSample?.(nextAggregateLevel, sample.complete);
    }
    if (nextAggregateLevel !== aggregateLevel) {
      aggregateLevel = nextAggregateLevel;
      options2.onPressureChange(nextAggregateLevel === "healthy" ? null : nextAggregateLevel);
    }
  };
  return {
    onTick: () => {
      if (disposed || inFlight) return;
      inFlight = true;
      void check3().finally(() => {
        inFlight = false;
      });
    },
    dispose: () => {
      disposed = true;
    }
  };
}

// src/host/extensions/forever-box/disk-pressure.ts
var SandDiskPressureLedgerError = class extends Error {
};
function isRecord5(value) {
  return typeof value === "object" && value !== null;
}
function hasErrorCode(error4, code) {
  return isRecord5(error4) && error4.code === code;
}
function createDiskPressureReminderEpisodes(options2) {
  const filePath = options2?.rootDir === void 0 ? void 0 : (0, import_node_path98.join)(options2.rootDir, SAND_DISK_PRESSURE_REMINDERS_FILE_NAME);
  let activeEpisodeId = null;
  let restoredEpisodeAwaitingPressure = false;
  let activeEpisodePersistencePending = false;
  const handledAgentIds = /* @__PURE__ */ new Set();
  const pendingEpisodeIds = /* @__PURE__ */ new Map();
  const enqueue = (agentId, episodeId) => {
    const pending = pendingEpisodeIds.get(agentId) ?? [];
    if (pending.includes(episodeId)) return false;
    pendingEpisodeIds.set(agentId, [...pending, episodeId]);
    return true;
  };
  if (filePath !== void 0) {
    try {
      const parsed = JSON.parse((0, import_node_fs51.readFileSync)(filePath, "utf8"));
      if (!isRecord5(parsed) || parsed.version !== 1) {
        throw new SandDiskPressureLedgerError("invalid disk-pressure reminder ledger");
      }
      activeEpisodeId = typeof parsed.activeEpisodeId === "string" ? parsed.activeEpisodeId : null;
      restoredEpisodeAwaitingPressure = activeEpisodeId !== null;
      if (activeEpisodeId !== null && Array.isArray(parsed.handledAgentIds)) {
        for (const agentId of parsed.handledAgentIds) {
          if (typeof agentId === "string") handledAgentIds.add(agentId);
        }
      }
      if (Array.isArray(parsed.pending)) {
        for (const entry of parsed.pending) {
          if (isRecord5(entry) && typeof entry.agentId === "string" && typeof entry.episodeId === "string") {
            enqueue(entry.agentId, entry.episodeId);
          }
        }
      }
    } catch (error4) {
      if (!hasErrorCode(error4, "ENOENT")) options2?.onLedgerError?.(error4);
    }
  }
  const claims = /* @__PURE__ */ new Map();
  const createEpisodeId = options2?.createEpisodeId ?? import_node_crypto42.randomUUID;
  const persist = () => {
    if (filePath === void 0) return true;
    try {
      if (activeEpisodeId === null && pendingEpisodeIds.size === 0) {
        (0, import_node_fs51.rmSync)(filePath, { force: true });
        return true;
      }
      const ledger = {
        version: 1,
        activeEpisodeId,
        handledAgentIds: activeEpisodeId === null ? [] : [...handledAgentIds],
        pending: [...pendingEpisodeIds].flatMap(
          ([agentId, episodeIds]) => episodeIds.map((episodeId) => ({ agentId, episodeId }))
        )
      };
      (0, import_node_fs51.mkdirSync)((0, import_node_path98.dirname)(filePath), { recursive: true });
      (0, import_node_fs51.writeFileSync)(`${filePath}.part`, JSON.stringify(ledger));
      (0, import_node_fs51.renameSync)(`${filePath}.part`, filePath);
      return true;
    } catch (error4) {
      options2?.onLedgerError?.(error4);
      return false;
    }
  };
  return {
    claim({ agentId, claimId }) {
      const existing = claims.get(agentId);
      if (existing !== void 0) {
        return existing.claimId === claimId ? existing.episodeId : null;
      }
      if (activeEpisodeId !== null && !handledAgentIds.has(agentId)) {
        if (enqueue(agentId, activeEpisodeId)) persist();
      }
      const episodeId = pendingEpisodeIds.get(agentId)?.[0];
      if (episodeId === void 0) return null;
      claims.set(agentId, { claimId, episodeId });
      return episodeId;
    },
    release({ agentId, claimId }) {
      if (claims.get(agentId)?.claimId === claimId) claims.delete(agentId);
    },
    enroll(agentIds) {
      if (activeEpisodeId === null) return;
      let changed = false;
      for (const agentId of agentIds) {
        if (!handledAgentIds.has(agentId)) {
          changed = enqueue(agentId, activeEpisodeId) || changed;
        }
      }
      if (changed) persist();
    },
    commit({ agentId, claimId }) {
      const claim = claims.get(agentId);
      if (claim?.claimId !== claimId) return false;
      const pending = pendingEpisodeIds.get(agentId);
      if (pending?.[0] !== claim.episodeId) return false;
      const remaining = pending.slice(1);
      if (remaining.length === 0) {
        pendingEpisodeIds.delete(agentId);
      } else {
        pendingEpisodeIds.set(agentId, remaining);
      }
      const alreadyHandled = handledAgentIds.has(agentId);
      if (activeEpisodeId === claim.episodeId) handledAgentIds.add(agentId);
      if (!persist()) {
        pendingEpisodeIds.set(agentId, pending);
        if (!alreadyHandled) handledAgentIds.delete(agentId);
        return false;
      }
      claims.delete(agentId);
      return true;
    },
    forgetAgent(agentId) {
      claims.delete(agentId);
      const removedPending = pendingEpisodeIds.delete(agentId);
      const removedHandled = handledAgentIds.delete(agentId);
      if (removedPending || removedHandled) persist();
    },
    observePressure(level, complete = true) {
      if (level === "healthy") {
        if (activeEpisodeId === null || !complete && restoredEpisodeAwaitingPressure) {
          return;
        }
      } else if (activeEpisodeId !== null) {
        restoredEpisodeAwaitingPressure = false;
        if (activeEpisodePersistencePending && persist()) {
          activeEpisodePersistencePending = false;
        }
        return;
      }
      const previousActiveEpisodeId = activeEpisodeId;
      const previousRestoredEpisodeAwaitingPressure = restoredEpisodeAwaitingPressure;
      const previousHandledAgentIds = [...handledAgentIds];
      activeEpisodeId = level === "healthy" ? null : createEpisodeId();
      restoredEpisodeAwaitingPressure = false;
      handledAgentIds.clear();
      if (persist()) {
        activeEpisodePersistencePending = false;
        return;
      }
      if (level !== "healthy") {
        activeEpisodePersistencePending = true;
        return;
      }
      activeEpisodeId = previousActiveEpisodeId;
      restoredEpisodeAwaitingPressure = previousRestoredEpisodeAwaitingPressure;
      handledAgentIds.clear();
      for (const agentId of previousHandledAgentIds) {
        handledAgentIds.add(agentId);
      }
    }
  };
}
function startDiskPressureWatch(deps) {
  const listeners2 = /* @__PURE__ */ new Set();
  let level = null;
  let guard;
  let polling;
  const reminderEpisodes = createDiskPressureReminderEpisodes({
    rootDir: deps.isInBox ? getSandRootDir() : void 0,
    onLedgerError: (error4) => deps.log(`disk-pressure reminder ledger failed: ${String(error4)}`)
  });
  if (deps.isInBox) {
    guard = createDiskPressureGuard({
      readVolumes: () => readDiskVolumeSnapshots([
        { volume: "workspace", path: "/workspace" },
        { volume: "sand_data", path: getSandRootDir() },
        { volume: "temp", path: "/tmp" }
      ]),
      report: deps.report,
      onPressureChange: (next) => {
        level = next;
        for (const listener of [...listeners2]) listener(next);
      },
      onSuccessfulSample: (next, complete) => reminderEpisodes.observePressure(next, complete),
      log: deps.log
    });
    polling = deps.polling.start(async () => {
      guard?.onTick();
    });
  }
  return {
    get level() {
      return level;
    },
    reminderEpisodes,
    subscribe(listener) {
      listeners2.add(listener);
      return () => listeners2.delete(listener);
    },
    dispose() {
      polling?.dispose();
      polling = void 0;
      guard?.dispose();
      guard = void 0;
      listeners2.clear();
    }
  };
}

// src/host/extensions/forever-box/forever-box-service.ts
init_dist12();
init_dist6();
init_computer_use_tool_pb();
init_scheduling();
var SandForeverBoxError = class extends Error {
};
var RECREATE_UNAVAILABLE_MESSAGE = "Couldn't reach the service that updates this computer. It is unchanged. Try again in a moment; if it keeps failing, the backend may need to be updated.";
var FOREVER_BOX_MIGRATION_TTL_MS = 5 * 6e4;
var FOREVER_BOX_SCREENSHOT_TIMEOUT_MS = 5e3;
var FOREVER_BOX_RECREATE_FLUSH_WAIT_MS = 1e4;
var FOREVER_BOX_IMAGE_WATCH_INTERVAL_MS = 24 * 60 * 6e4;
var FOREVER_BOX_IMAGE_CHECK_TIMEOUT_MS = 3e4;
var ForeverBoxService = class {
  constructor(options2) {
    this.options = options2;
    this.box = options2.box;
    this.ctx = options2.ctx ?? createContext().withName("foreverBox");
    this.now = options2.now ?? (() => performance.now());
    this.isAutoUpdateEnabled = options2.autoUpdateEnabled;
    this.unsubscribeBox = this.box.subscribe((status) => {
      this.emit(this.decorateStatus(status));
    });
  }
  options;
  box;
  isAutoUpdateEnabled;
  ctx;
  listeners = /* @__PURE__ */ new Set();
  abort = new AbortController();
  unsubscribeBox;
  imagePolling;
  imagePollingStartDelay;
  migrationExpiry;
  isBusy = false;
  updateInFlight = false;
  updateFailureNotified = false;
  imageRefreshInFlight = false;
  migrating = false;
  stopped = false;
  now;
  start() {
    void this.seedImageUpdateAvailable();
    void this.startImagePolling();
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  setBusy(isBusy) {
    this.isBusy = isBusy;
  }
  async getStatus(input) {
    return this.decorateStatus(await this.box.getStatus(this.ctx, input.id));
  }
  async ensure(input) {
    const ctx = this.ctx.with(sandBoxPullProgressKey, (progress) => {
      this.emitPullProgress(input.id, progress);
    });
    const status = await this.box.ensure(ctx, input.id);
    void this.maybeAutoUpdate(input.id, status.imageUpdateAvailable);
    return this.decorateStatus(status);
  }
  reset(input) {
    return this.recreate(input.id, { preserveData: false });
  }
  update(input) {
    return this.recreate(input.id, {
      preserveData: true,
      force: input.force === true
    });
  }
  async autoUpdateNow() {
    if (!this.options.isInBox()) {
      return { started: false, reason: "not-in-box" };
    }
    if (!this.options.autoUpdateEnabled) {
      return { started: false, reason: "auto-update-disabled" };
    }
    if (this.isBusy) return { started: false, reason: "busy" };
    if (this.updateInFlight) {
      return { started: false, reason: "update-in-flight" };
    }
    this.updateInFlight = true;
    try {
      const imageCheck = await this.refreshImageUpdateAvailable("pre_hibernation", {
        coalesce: false
      });
      if (imageCheck.outcome === "failed" || imageCheck.outcome === "timeout") {
        return { started: false, reason: "staleness-check-failed" };
      }
      if (imageCheck.available !== true) {
        return { started: false, reason: "no-update-required" };
      }
      this.options.telemetry.reportBoxRecreateDecided({
        trigger: "hibernation_auto_update",
        mode: "pod_recreate",
        preserved: "true"
      });
      try {
        const result = await this.requestRecreate({
          preserveData: true
        });
        if (result.started) this.updateFailureNotified = false;
        return result;
      } catch (error4) {
        this.options.log(`pre-hibernation update failed; computer unchanged: ${String(error4)}`);
        return { started: false, reason: "recreate-unavailable" };
      }
    } finally {
      this.updateInFlight = false;
    }
  }
  setMigrating(input) {
    this.migrating = input.migrating;
    this.migrationExpiry?.dispose();
    this.migrationExpiry = input.migrating ? this.options.migrationExpiry.arm("migration", () => {
      this.migrating = false;
      this.migrationExpiry = void 0;
    }) : void 0;
  }
  async releaseAgent(agentId) {
    await this.box.releaseWindow(this.ctx, agentId);
  }
  async captureScreenshot(agentId) {
    try {
      return await this.options.screenshotDeadline.run(async () => {
        const connection = await this.box.ensureReady(this.ctx, agentId);
        return await captureScreenshot(
          connection.remoteAccessor.get(computerUseExecutorResource),
          this.ctx
        );
      }, this.abort.signal);
    } catch {
      return null;
    }
  }
  dispose() {
    if (this.stopped) return;
    this.stopped = true;
    this.abort.abort();
    this.imagePollingStartDelay?.dispose();
    this.imagePolling?.dispose();
    this.migrationExpiry?.dispose();
    this.unsubscribeBox();
    this.listeners.clear();
  }
  decorateStatus(status) {
    return this.migrating ? { ...status, vncUrl: null, pull: { percent: 0 } } : status;
  }
  emit(status) {
    for (const listener of this.listeners) listener(status);
  }
  emitPullProgress(agentId, progress) {
    if (progress.done) return;
    this.emit(
      this.decorateStatus({
        agentId,
        state: "absent",
        vncUrl: null,
        pull: { percent: progress.percent }
      })
    );
  }
  async recreate(agentId, options2) {
    let result;
    try {
      result = await this.requestRecreate(options2);
    } catch (error4) {
      throw new SandForeverBoxError(RECREATE_UNAVAILABLE_MESSAGE, { cause: error4 });
    }
    if (!result.started) {
      const action = options2.preserveData ? "update" : "reset";
      const reason = result.reason.length > 0 ? result.reason : "the service declined the recreate";
      throw new SandForeverBoxError(
        `Couldn't ${action} the computer (${reason}). It is unchanged.`
      );
    }
    this.updateFailureNotified = false;
    return this.decorateStatus({
      agentId,
      state: "running",
      vncUrl: null,
      pull: { percent: 0 }
    });
  }
  async requestRecreate(options2) {
    try {
      await this.options.recreateFlushWaitDeadline.run(
        () => this.options.flushPendingUploads(),
        this.abort.signal
      );
    } catch (error4) {
      if (this.abort.signal.aborted) {
        throw error4;
      }
      this.options.log(`snapshot upload flush failed before box recreate: ${String(error4)}`);
    }
    this.abort.signal.throwIfAborted();
    return await this.options.lifecycleClient.recreateInBox(options2);
  }
  async maybeAutoUpdate(agentId, imageUpdateAvailable) {
    if (!this.options.autoUpdateEnabled) return;
    if (this.options.hostBundleAutoUpdateEnabled) return;
    if (imageUpdateAvailable !== true) return;
    if (this.isBusy || this.updateInFlight) return;
    this.updateInFlight = true;
    this.options.telemetry.reportBoxRecreateDecided({
      trigger: "auto_update",
      mode: "pod_recreate",
      preserved: "true"
    });
    try {
      await this.recreate(agentId ?? "", { preserveData: true });
      this.updateFailureNotified = false;
    } catch (error4) {
      this.options.log(
        `image update failed; computer stays on its current image: ${String(error4)}`
      );
      if (!this.updateFailureNotified && agentId !== void 0) {
        this.updateFailureNotified = true;
        this.options.trays.pushError({
          agentId,
          title: "Computer update failed",
          detail: `Couldn't move Grok Bot's computer to the latest image. It keeps working on its current image. Grok Bot will retry, or you can run "Update Grok Bot's Computer" from Settings > Updates.`
        });
      }
    } finally {
      this.updateInFlight = false;
    }
  }
  async refreshImageUpdateAvailable(trigger, options2 = { coalesce: true }) {
    const startedAt = this.now();
    if (!this.options.isInBox()) {
      this.reportImageCheck({
        trigger,
        outcome: "skipped",
        durationMs: this.elapsedSince(startedAt),
        skipReason: "outside_box"
      });
      return { outcome: "skipped" };
    }
    if (options2.coalesce && this.imageRefreshInFlight) {
      this.reportImageCheck({
        trigger,
        outcome: "skipped",
        durationMs: this.elapsedSince(startedAt),
        skipReason: "in_flight"
      });
      return { outcome: "skipped" };
    }
    if (options2.coalesce) this.imageRefreshInFlight = true;
    try {
      const available = await this.options.imageCheckDeadline.run(
        (signal) => this.options.lifecycleClient.fetchImageUpdateAvailable(signal),
        this.abort.signal
      );
      this.box.recordImageUpdateAvailable(available);
      const outcome = available === void 0 ? "unanswered" : "answered";
      this.reportImageCheck({
        trigger,
        outcome,
        durationMs: this.elapsedSince(startedAt)
      });
      return { outcome, available };
    } catch (error4) {
      if (this.abort.signal.aborted) {
        this.reportImageCheck({
          trigger,
          outcome: "skipped",
          durationMs: this.elapsedSince(startedAt),
          skipReason: "cancelled"
        });
        return { outcome: "skipped" };
      }
      if (error4 instanceof DeadlineExceededError) {
        this.reportImageCheck({
          trigger,
          outcome: "timeout",
          durationMs: this.elapsedSince(startedAt),
          error: SandError.boxImageCheckTimedOut()
        });
        return { outcome: "timeout" };
      }
      this.reportImageCheck({
        trigger,
        outcome: "failed",
        durationMs: this.elapsedSince(startedAt),
        error: SandError.boxImageCheckFailed()
      });
      return { outcome: "failed" };
    } finally {
      if (options2.coalesce) this.imageRefreshInFlight = false;
    }
  }
  async seedImageUpdateAvailable() {
    if (!this.options.isInBox()) return;
    try {
      await this.options.imageSeedRetry.runWithRetry(async () => {
        if ((await this.refreshImageUpdateAvailable("seed")).outcome !== "answered") {
          throw new SandForeverBoxError("image state unavailable");
        }
      }, this.abort.signal);
    } catch {
      return;
    }
  }
  async startImagePolling() {
    this.imagePollingStartDelay = this.options.imagePollingStartDelay.schedule(
      1,
      this.abort.signal
    );
    try {
      await this.imagePollingStartDelay.elapsed;
    } catch {
      return;
    } finally {
      this.imagePollingStartDelay?.dispose();
      this.imagePollingStartDelay = void 0;
    }
    if (this.stopped) return;
    this.imagePolling = this.options.imagePolling.start(
      () => this.watchForImageUpdate(),
      this.abort.signal
    );
  }
  async watchForImageUpdate() {
    await this.refreshImageUpdateAvailable("poll");
    if (this.options.hostBundleAutoUpdateEnabled || !this.options.autoUpdateEnabled || this.isBusy || this.updateInFlight) {
      return;
    }
    try {
      if (!await this.box.isBoxRunning(this.ctx)) return;
      const agentId = (await this.box.listBoxes()).find((box) => box.running)?.agentId;
      await this.maybeAutoUpdate(agentId, this.box.getImageUpdateAvailable());
    } catch (error4) {
      this.options.log(`image update watch failed: ${String(error4)}`);
    }
  }
  reportImageCheck(report) {
    this.options.telemetry.reportBoxImageCheck(report);
  }
  elapsedSince(startedAt) {
    return Math.max(0, Math.round(this.now() - startedAt));
  }
};
async function captureScreenshot(executor, ctx) {
  const result = await executor.execute(
    ctx,
    new ComputerUseArgs({
      actions: [
        new ComputerUseAction({
          action: { case: "screenshot", value: new ScreenshotAction({}) }
        })
      ]
    })
  );
  if (result.result.case !== "success") return null;
  return result.result.value.screenshot ?? null;
}

// src/host/extensions/forever-box/host-box.ts
var SandBoxCapabilityError2 = class extends Error {
};
var RUN_STATE_PROBE_AGENT_ID = "";
var HostBox = class {
  constructor(inner) {
    this.inner = inner;
  }
  inner;
  vncUrls = /* @__PURE__ */ new Map();
  forkVncUrls = /* @__PURE__ */ new Map();
  listeners = /* @__PURE__ */ new Set();
  lastReported = /* @__PURE__ */ new Map();
  connectionEpochs = /* @__PURE__ */ new Map();
  // The shared box's last-known "a newer image is published" flag (only the
  // brokered backend reports it; undefined means "not known yet"). Learned from
  // each ensureReady connection and forced to false right after a reset/update
  // lands the box on the newest image. Cached because only `ensure()` used to
  // carry it: getStatus and every notify() SSE tick omitted it, so a later tick
  // would clobber it back to undefined in the desktop. The box is shared across
  // agents, so this is one box-level value, not per-agent.
  imageUpdateAvailable;
  subscribe(listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
  buildWindows(agentId) {
    const main2 = this.vncUrls.get(agentId);
    const forks = this.forkVncUrls.get(agentId);
    if (main2 == null && (forks == null || forks.size === 0)) return void 0;
    const windows = [];
    if (main2 != null) {
      windows.push({
        windowIndex: SAND_BOX_PRIMARY_WINDOW_INDEX,
        vncUrl: main2
      });
    }
    if (forks != null) {
      for (const windowIndex of [...forks.keys()].sort((a, b2) => a - b2)) {
        const vncUrl = forks.get(windowIndex);
        if (vncUrl != null) windows.push({ windowIndex, vncUrl });
      }
    }
    return windows;
  }
  // Record an agent's primary desktop connection: cache its VNC and learn the
  // box-level image-update flag. Only the brokered backend reports the flag; an
  // undefined value means "nothing newer known" and must not clobber a known
  // value, which is exactly the drop this guard prevents.
  recordConnection(agentId, connection) {
    this.vncUrls.set(agentId, connection.vncUrl);
    this.connectionEpochs.set(agentId, (this.connectionEpochs.get(agentId) ?? 0) + 1);
    if (connection.imageUpdateAvailable !== void 0) {
      this.imageUpdateAvailable = connection.imageUpdateAvailable;
    }
  }
  // Feed the box-level image-staleness flag from OUTSIDE a connection. The
  // in-box host's box adapter is loopback (the box IS the host's own container),
  // so no `ensureReady` connection can ever carry the flag — the host learns it
  // from the backend broker on a periodic READ-ONLY poll
  // (BoxLifecycleApi.fetchImageUpdateAvailable, GetSandBoxRunState — never
  // EnsureSandBox, whose self-heal could recreate the polling pod) and records
  // it here. Same never-clobber rule as recordConnection
  // (undefined = "couldn't verify" must not erase a known answer). A CHANGED
  // value re-broadcasts every live desktop's status so the desktop learns
  // promptly over the existing forever-box stream (the "computer is on an old
  // image" nudge appears/disappears without waiting for the next user-driven
  // ensure); an unchanged value stays silent so the poll never spams SSE.
  recordImageUpdateAvailable(value) {
    if (value === void 0 || value === this.imageUpdateAvailable) return;
    this.imageUpdateAvailable = value;
    for (const agentId of [...this.lastReported.keys()]) {
      const vncUrl = this.vncUrls.get(agentId);
      if (vncUrl != null) {
        this.notify(this.runningStatus(agentId, vncUrl));
        continue;
      }
      const last = this.lastReported.get(agentId);
      if (last != null) this.notify({ ...last, imageUpdateAvailable: value });
    }
  }
  runningStatus(agentId, vncUrl) {
    return {
      agentId,
      state: "running",
      vncUrl,
      windows: this.buildWindows(agentId),
      imageUpdateAvailable: this.imageUpdateAvailable
    };
  }
  async ensureReady(ctx, agentId) {
    const connection = await this.inner.ensureReady(ctx, agentId);
    this.recordConnection(agentId, connection);
    this.notify(this.runningStatus(agentId, connection.vncUrl));
    return connection;
  }
  // Sand never hibernates its box, so this is a no-op. Per-agent hibernation is
  // meaningless for the shared box (SharedDesktopSandBox maps every agent onto
  // one shared VM, so stopping it for one idle agent would tear it out from
  // under the others), and an idle-driven hibernate here would tear the agent's
  // live noVNC viewer down — which is what surfaced as the desktop repeatedly
  // dropping to "Sleeping" and reconnecting. The shared VM's own anyrun
  // keep-alive auto-hibernation sleeps it when it goes idle (no exec calls and
  // no VNC connection), and that real hibernation is reflected through the
  // normal runState/getStatus path, so the host needs no hibernate of its own.
  // Kept to satisfy the SandBox contract.
  async hibernate(_ctx, _agentId) {
  }
  async runState(ctx, agentId) {
    return await this.inner.runState(ctx, agentId);
  }
  describe() {
    return boxDescription(this.inner);
  }
  async isAvailable() {
    return await boxIsAvailable(this.inner);
  }
  isPreparing(agentId) {
    return boxIsPreparing(this.inner, agentId);
  }
  getAgentWindowIndex(agentId) {
    return boxAgentWindowIndex(this.inner, agentId);
  }
  getTerminalsFolder() {
    return boxTerminalsFolder(this.inner);
  }
  listBoxes() {
    return this.inner.listBoxes();
  }
  maxWindows() {
    return boxMaxWindows(this.inner);
  }
  async ensureWindow(ctx, agentId, windowIndex, opts) {
    if (this.inner.ensureWindow == null) {
      throw new SandBoxCapabilityError2("This box does not support multiple desktop windows.");
    }
    if (!this.vncUrls.has(agentId)) {
      await this.ensureReady(ctx, agentId);
    }
    const window2 = await this.inner.ensureWindow(ctx, agentId, windowIndex, opts);
    if (isPrimaryWindowIndex(window2.windowIndex)) {
      this.vncUrls.set(agentId, window2.vncUrl);
    } else {
      let forks = this.forkVncUrls.get(agentId);
      if (forks == null) {
        forks = /* @__PURE__ */ new Map();
        this.forkVncUrls.set(agentId, forks);
      }
      forks.set(window2.windowIndex, window2.vncUrl);
    }
    this.notify(this.runningStatus(agentId, this.vncUrls.get(agentId) ?? window2.vncUrl));
    return window2;
  }
  async releaseWindow(ctx, agentId) {
    const epoch = this.connectionEpochs.get(agentId) ?? 0;
    try {
      await this.inner.releaseWindow?.(ctx, agentId);
    } catch {
    }
    if ((this.connectionEpochs.get(agentId) ?? 0) !== epoch) return;
    this.vncUrls.delete(agentId);
    this.forkVncUrls.delete(agentId);
    this.connectionEpochs.delete(agentId);
    this.notify({ agentId, state: "absent", vncUrl: null });
    this.lastReported.delete(agentId);
  }
  async applyEnvironment(ctx, update) {
    await boxApplyEnvironment(this.inner, ctx, update);
  }
  async loadMcpServers(ctx, configJson) {
    return await boxLoadMcpServers(this.inner, ctx, configJson);
  }
  async mcpResourceAccessor(ctx) {
    return await boxMcpResourceAccessor(this.inner, ctx);
  }
  async uploadFile(ctx, agentId, boxPath, data) {
    await this.inner.uploadFile(ctx, agentId, boxPath, data);
  }
  async downloadFile(ctx, agentId, boxPath) {
    return await this.inner.downloadFile(ctx, agentId, boxPath);
  }
  // The gateway's on-demand status: a pure OBSERVATION of this agent's monitor,
  // never a provisioning call.
  //
  // The box is shared, so "the box is running" says nothing about whether THIS
  // agent has a monitor on it — an in-box host reports the box running
  // unconditionally. Bringing a monitor up here to recover a URL therefore
  // started a full desktop for every agent whose status anything read: the
  // desktop reads a status on every agent switch, on reconnect, and for every
  // subagent monitor it tracks, so an agent nobody had asked to see paid for an
  // X display, a VNC server, and an exec-daemon. A monitor this host has not
  // brought up is reported "absent" (the honest "no screen for this agent yet"),
  // and the first real demand — Screenshot, a computer-use subagent, or the user
  // opening the monitor — starts it through `ensure`/`ensureReady`.
  async getStatus(ctx, agentId) {
    const state = await this.inner.runState(ctx, agentId);
    if (state !== "running") {
      this.vncUrls.delete(agentId);
      this.forkVncUrls.delete(agentId);
      return this.report({
        agentId,
        state,
        vncUrl: null,
        imageUpdateAvailable: this.imageUpdateAvailable
      });
    }
    const cached3 = this.vncUrls.get(agentId);
    if (cached3 != null) {
      return this.report(this.runningStatus(agentId, cached3));
    }
    return this.report({
      agentId,
      state: "absent",
      vncUrl: null,
      imageUpdateAvailable: this.imageUpdateAvailable
    });
  }
  getImageUpdateAvailable() {
    return this.imageUpdateAvailable;
  }
  async isBoxRunning(ctx) {
    return await this.inner.runState(ctx, RUN_STATE_PROBE_AGENT_ID) === "running";
  }
  async ensure(ctx, agentId) {
    const connection = await this.ensureReady(ctx, agentId);
    return this.runningStatus(agentId, connection.vncUrl);
  }
  // Trigger a backend-orchestrated recreate of the shared box for an in-box host
  // (preserveData = update vs reset; force overrides the busy-gate). Returns NO
  // connection: the recreate tears this host's pod down server-side and a fresh
  // in-box host comes up on the new box, so there is nothing to wait for or
  // re-cache here. Throws if the backend can't orchestrate it, so the caller fails
  // closed instead of self-recreating.
  async recreateInBox(ctx, opts) {
    if (this.inner.recreateInBox == null) {
      throw new SandBoxCapabilityError2("This computer can't be recreated from inside the box.");
    }
    return await this.inner.recreateInBox(ctx, opts);
  }
  notify(status) {
    this.lastReported.set(status.agentId, status);
    for (const listener of this.listeners) listener(status);
  }
  report(status) {
    this.lastReported.set(status.agentId, status);
    return status;
  }
};

// src/host/extensions/forever-box/extension.ts
var foreverBoxExtension = defineHostExtension({
  id: "forever-box",
  dependencies: [
    HostExtensions.BoxLifecycle,
    HostExtensions.CodebaseTelemetry,
    HostExtensions.Telemetry,
    HostExtensions.Trays
  ],
  start: (context2) => {
    const autoUpdateEnabled = isImageAutoUpdateEnabled();
    const intervalMs = imageWatchIntervalMs();
    const jitterRatio = imageWatchJitterRatio();
    const initialDelayMs = initialImageWatchDelayMs({
      intervalMs,
      ratio: jitterRatio
    });
    const pollingIntervalMs = jitteredImageWatchIntervalMs({
      intervalMs,
      ratio: jitterRatio
    });
    const box = new HostBox(
      applySharedDesktop(
        createSandBox({
          telemetry: context2.deps.telemetry.brain,
          protectedBoxPaths: [getSandRootDir()]
        }),
        { persistAssignments: true }
      )
    );
    const service = new ForeverBoxService({
      box,
      lifecycleClient: context2.deps["box-lifecycle"],
      trays: context2.deps.trays,
      telemetry: context2.deps.telemetry.logs,
      imagePolling: createPollingPolicy2({
        name: "sand-forever-box-image-watch",
        intervalMs: pollingIntervalMs
      }),
      imagePollingStartDelay: createRetryPolicy2({
        name: "sand-forever-box-image-watch-start",
        maxAttempts: 2,
        initialDelayMs,
        maxDelayMs: initialDelayMs
      }),
      imageSeedRetry: createRetryPolicy2({
        name: "sand-forever-box-image-seed",
        maxAttempts: 3,
        initialDelayMs: 15e3,
        maxDelayMs: 6e4,
        backoffFactor: 4
      }),
      imageCheckDeadline: createDeadlinePolicy2({
        name: "sand-forever-box-image-check",
        timeoutMs: FOREVER_BOX_IMAGE_CHECK_TIMEOUT_MS
      }),
      migrationExpiry: createExpiryPolicy2({
        name: "sand-forever-box-migration",
        ttlMs: FOREVER_BOX_MIGRATION_TTL_MS
      }),
      screenshotDeadline: createDeadlinePolicy2({
        name: "sand-forever-box-handoff-screenshot",
        timeoutMs: FOREVER_BOX_SCREENSHOT_TIMEOUT_MS
      }),
      recreateFlushWaitDeadline: createDeadlinePolicy2({
        name: "sand-forever-box-recreate-flush-wait",
        timeoutMs: FOREVER_BOX_RECREATE_FLUSH_WAIT_MS
      }),
      flushPendingUploads: context2.deps["codebase-telemetry"].flushPendingUploads,
      autoUpdateEnabled,
      hostBundleAutoUpdateEnabled: isHostBundleAutoUpdateEnabled(),
      isInBox: () => process.env.SAND_HOST_IN_BOX === "1",
      log: (message) => context2.host.log(message)
    });
    context2.onStop(() => service.dispose());
    service.start();
    context2.host.log(
      formatSandBoxStartupSummary({
        autoUpdateEnabled,
        isPackaged: isSandPackaged()
      }).replace("[sand-host] ", "")
    );
    const diskPressure = startDiskPressureWatch({
      polling: createPollingPolicy2({
        name: "sand-forever-box-disk-pressure",
        intervalMs: 6e4
      }),
      report: (report) => context2.deps.telemetry.logs.reportBoxDiskPressure(report),
      isInBox: process.env.SAND_HOST_IN_BOX === "1",
      log: (message) => context2.host.log(message)
    });
    context2.onStop(() => diskPressure.dispose());
    if (process.env.SAND_HOST_IN_BOX === "1") {
      void provisionSandBoxPromptArtifacts().catch((error4) => {
        context2.host.log(`box prompt artifacts were not provisioned: ${errorMessage(error4)}`);
      });
    }
    return {
      box: service.box,
      isAutoUpdateEnabled: service.isAutoUpdateEnabled,
      get diskPressureLevel() {
        return diskPressure.level;
      },
      diskPressureReminder: diskPressure.reminderEpisodes,
      subscribeToDiskPressure: (listener) => diskPressure.subscribe(listener),
      getStatus: (input) => service.getStatus(input),
      ensure: (input) => service.ensure(input),
      reset: (input) => service.reset(input),
      update: (input) => service.update(input),
      autoUpdateNow: () => service.autoUpdateNow(),
      setMigrating: (input) => service.setMigrating(input),
      subscribe: (listener) => service.subscribe(listener),
      releaseAgent: (agentId) => service.releaseAgent(agentId),
      captureScreenshot: (agentId) => service.captureScreenshot(agentId),
      setBusy: (isBusy) => service.setBusy(isBusy)
    };
  }
});
function isImageAutoUpdateEnabled() {
  const raw = process.env.SAND_BOX_AUTO_UPDATE?.trim().toLowerCase();
  const optedOut = raw === "0" || raw === "false" || raw === "no";
  return isBoxStoreSyncEnabled() && isBoxStoreCopyInEnabled() && !optedOut;
}
function isHostBundleAutoUpdateEnabled() {
  const raw = process.env.SAND_BOX_AUTO_UPDATE?.trim().toLowerCase();
  return raw !== "0" && raw !== "false" && raw !== "no";
}
function imageWatchIntervalMs() {
  const raw = Number.parseInt(process.env.SAND_BOX_UPDATE_WATCH_INTERVAL_MS ?? "", 10);
  return Number.isInteger(raw) && raw > 0 ? raw : FOREVER_BOX_IMAGE_WATCH_INTERVAL_MS;
}
function imageWatchJitterRatio() {
  const raw = Number.parseFloat(process.env.SAND_BOX_UPDATE_WATCH_JITTER_RATIO ?? "");
  return Number.isFinite(raw) && raw >= 0 ? Math.min(1, raw) : 0.5;
}
function initialImageWatchDelayMs({ intervalMs, ratio }) {
  if (ratio <= 0) return 0;
  return Math.round(Math.random() * intervalMs);
}
function jitteredImageWatchIntervalMs({ intervalMs, ratio }) {
  if (ratio <= 0) return intervalMs;
  const spread = intervalMs * ratio;
  return Math.max(1, Math.round(intervalMs - spread + Math.random() * spread * 2));
}

// src/host/extensions/host-upgrade/extension.ts
var import_node_fs52 = require("node:fs");
var import_promises54 = require("node:fs/promises");
init_scheduling();

// src/host/extensions/host-upgrade/host-bundle-source.ts
init_dist();
var SandHostBundleSourceError = class extends Error {
};
var HOST_BUNDLE_BUCKET = "public-asphr-vm-daemon-bucket";
var HOST_BUNDLE_REGION = "us-east-1";
var HOST_BUNDLE_PREFIX = "sand-host-bundle";
var DEFAULT_BASE_URL = `https://${HOST_BUNDLE_BUCKET}.s3.${HOST_BUNDLE_REGION}.amazonaws.com/${HOST_BUNDLE_PREFIX}`;
var LATEST_VERSION_FILE = "sand-host-bundle-latest.version";
var VERSION_CACHE_TTL_MS = 10 * 6e4;
function hostBundleBaseUrl() {
  const override = process.env.SAND_HOST_BUNDLE_S3_BASE_URL?.trim();
  if (override !== void 0 && override.length > 0) {
    return override.replace(/\/+$/, "");
  }
  return DEFAULT_BASE_URL;
}
function latestHostBundleVersionUrl(base = hostBundleBaseUrl()) {
  return `${base}/${LATEST_VERSION_FILE}`;
}
function hostBundleTarballUrl(version4, base = hostBundleBaseUrl()) {
  return `${base}/${HOST_BUNDLE_PREFIX}-${version4}.tgz`;
}
var cachedVersion;
async function fetchLatestHostBundleVersion(fetchFn = fetch) {
  if (cachedVersion !== void 0 && Date.now() - cachedVersion.at < VERSION_CACHE_TTL_MS) {
    return cachedVersion.version;
  }
  try {
    const resp = await fetchFn(latestHostBundleVersionUrl());
    if (!resp.ok) return void 0;
    const raw = (await resp.text()).trim();
    if (!SHORT_GIT_SHA_REGEX.test(raw)) return void 0;
    cachedVersion = { version: raw, at: Date.now() };
    return raw;
  } catch {
    return void 0;
  }
}
async function fetchHostBundleTarball(fetchFn, version4) {
  if (!SHORT_GIT_SHA_REGEX.test(version4)) {
    throw new SandHostBundleSourceError(
      `sand host bundle: refusing malformed version "${version4}"`
    );
  }
  const url3 = hostBundleTarballUrl(version4);
  const resp = await fetchFn(url3);
  if (!resp.ok) {
    throw new SandHostBundleSourceError(
      `sand host bundle: fetch ${url3} failed (status ${resp.status})`
    );
  }
  const bytes = new Uint8Array(await resp.arrayBuffer());
  if (bytes.length === 0) {
    throw new SandHostBundleSourceError(`sand host bundle: fetched empty tarball from ${url3}`);
  }
  return bytes;
}
async function resolveHostBundleSource(fetchFn = fetch) {
  const version4 = await fetchLatestHostBundleVersion(fetchFn);
  if (version4 === void 0) return void 0;
  return {
    version: version4,
    loadBundleBytes: () => fetchHostBundleTarball(fetchFn, version4)
  };
}

// src/host/extensions/host-upgrade/host-bundle-upgrade.ts
var import_promises53 = require("node:fs/promises");
var import_node_path99 = require("node:path");
init_dist();
async function readLocalHostVersion(versionPath = SAND_BOX_HOST_VERSION_PATH) {
  try {
    const raw = (await (0, import_promises53.readFile)(versionPath, "utf8")).trim();
    return raw.length > 0 ? raw : null;
  } catch {
    return null;
  }
}
async function stageHostBundleUpgrade(args) {
  const dir = args.dir ?? SAND_SUPERVISOR_DIR;
  const stagedBundlePath = args.stagedBundlePath ?? SAND_SUPERVISOR_STAGED_BUNDLE_PATH;
  const stagedBundlePartPath = args.stagedBundlePartPath ?? SAND_SUPERVISOR_STAGED_BUNDLE_PART_PATH;
  const commandPath = args.commandPath ?? SAND_SUPERVISOR_COMMAND_PATH;
  const commandPartPath = args.commandPartPath ?? SAND_SUPERVISOR_COMMAND_PART_PATH;
  const command = buildSandSupervisorCommand({
    id: `upgrade-${args.version}`,
    kind: "upgrade",
    nowMs: args.nowMs ?? Date.now(),
    mode: "bundle",
    version: args.version,
    bundlePath: stagedBundlePath,
    reason: args.reason,
    forceNow: args.forceNow
  });
  await (0, import_promises53.mkdir)(dir, { recursive: true });
  await (0, import_promises53.writeFile)(stagedBundlePartPath, args.bytes);
  await (0, import_promises53.rename)(stagedBundlePartPath, stagedBundlePath);
  await (0, import_promises53.writeFile)(commandPartPath, serializeSandSupervisorCommand(command));
  await (0, import_promises53.rename)(commandPartPath, commandPath);
  return command;
}
async function fetchStageAndReportHostBundle(deps) {
  const { source, fromVersion, trigger, state } = deps;
  let phase = "fetch";
  try {
    const bytes = await source.loadBundleBytes();
    phase = "stage";
    await deps.stage(bytes);
    state.stagedVersion = source.version;
    state.lastFailedVersion = void 0;
    deps.log?.(
      "info",
      `host bundle update (${trigger}): staged ${source.version}; supervisor swaps when idle`
    );
    return { ok: true };
  } catch (error4) {
    deps.log?.(
      "warn",
      `host bundle update (${trigger}): ${phase} failed (box unchanged): ${String(error4)}`
    );
    if (state.lastFailedVersion !== source.version) {
      state.lastFailedVersion = source.version;
      deps.reportUpgrade({
        outcome: "failed",
        phase,
        mode: "bundle",
        trigger,
        from_version: fromVersion ?? void 0,
        to_version: source.version,
        error_class: error4 instanceof Error ? error4.constructor.name : "unknown"
      });
    }
    return { ok: false, error: error4, phase };
  }
}
var MAX_FAILED_SWAP_RESTAGE_RETRIES = 2;
var POST_SWAP_CRASH_LOOP_ERROR_CLASS = "post-swap-crash-loop";
async function isHostVersionSwapVetoed(args) {
  const { version: version4, localVersion } = args;
  const acksDir = args.acksDir ?? SAND_SUPERVISOR_ACKS_DIR;
  if (version4.length === 0 || localVersion === version4) return false;
  const ackName = `upgrade-${version4}`.replace(/[^a-zA-Z0-9_.-]/g, "_");
  try {
    await (0, import_promises53.access)((0, import_node_path99.join)(acksDir, ackName));
    return true;
  } catch {
    return false;
  }
}
function noteFailedSwapMarkerForRetry(state, marker17, maxRetries = MAX_FAILED_SWAP_RESTAGE_RETRIES) {
  if (marker17.outcome !== "failed" || marker17.mode !== "bundle") return false;
  const toVersion = marker17.toVersion;
  if (toVersion == null || toVersion.length === 0) return false;
  if (marker17.swapError === POST_SWAP_CRASH_LOOP_ERROR_CLASS) return false;
  if (state.stagedVersion !== toVersion) return false;
  const attempts = state.swapRetryAttempts.get(toVersion) ?? 0;
  if (attempts >= maxRetries) return false;
  state.swapRetryAttempts.set(toVersion, attempts + 1);
  state.stagedVersion = null;
  return true;
}
function describeHostBundleErrorNode(err, seen) {
  const code = err.code;
  const codeSuffix = typeof code === "string" && code.length > 0 && !err.message.includes(code) ? ` (${code})` : "";
  let node = `${err.name}: ${err.message}${codeSuffix}`;
  const aggregate = err.errors;
  if (Array.isArray(aggregate) && aggregate.length > 0) {
    const inner = aggregate.filter((sub) => !seen.has(sub)).map((sub) => {
      if (sub instanceof Error) {
        seen.add(sub);
        return describeHostBundleErrorNode(sub, seen);
      }
      return String(sub);
    }).join("; ");
    if (inner.length > 0) node += ` [${inner}]`;
  }
  return node;
}
function describeHostBundleErrorDetail(error4, phase) {
  const parts = [];
  const seen = /* @__PURE__ */ new Set();
  let current = error4;
  while (current != null && !seen.has(current)) {
    seen.add(current);
    if (current instanceof Error) {
      parts.push(describeHostBundleErrorNode(current, seen));
      current = current.cause;
    } else {
      parts.push(String(current));
      break;
    }
  }
  const chain = parts.length > 0 ? parts.join(" \u2192 ") : String(error4);
  return phase != null ? `@phase:${phase} ${chain}` : chain;
}
var HOST_BUNDLE_WATCH_INTERVAL_MS = 24 * 60 * 6e4;
var HOST_BUNDLE_WATCH_JITTER_RATIO = 0.5;
function clampWatchValue(value, lo2, hi2) {
  if (!Number.isFinite(value)) return lo2;
  return Math.min(hi2, Math.max(lo2, value));
}
function hostBundleWatchInitialDelayMs(baseMs, jitterRatio, random = Math.random) {
  if (!(baseMs > 0) || !(jitterRatio > 0)) return 0;
  return Math.round(clampWatchValue(random(), 0, 1) * baseMs);
}
function hostBundleWatchNextDelayMs(baseMs, jitterRatio, random = Math.random) {
  const base = baseMs > 0 ? baseMs : 0;
  const ratio = clampWatchValue(jitterRatio, 0, 1);
  if (ratio === 0) return base;
  const delta = (clampWatchValue(random(), 0, 1) * 2 - 1) * base * ratio;
  return Math.max(0, Math.round(base + delta));
}

// src/host/extensions/host-upgrade/host-upgrade-service.ts
init_dist();

// src/host/extensions/host-upgrade/host-upgrade-marker.ts
function parseHostUpgradeMarker(raw) {
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return null;
  }
  const v2 = value;
  const str3 = (x) => typeof x === "string" && x.length > 0 ? x : void 0;
  const num = (x) => typeof x === "number" && Number.isFinite(x) ? x : void 0;
  const outcome = v2.outcome === "applied" || v2.outcome === "failed" ? v2.outcome : void 0;
  return {
    outcome,
    fromVersion: str3(v2.fromVersion),
    toVersion: str3(v2.toVersion),
    mode: str3(v2.mode),
    reason: str3(v2.reason),
    issuedAtMs: num(v2.issuedAtMs),
    appliedAtMs: num(v2.appliedAtMs),
    swapMs: num(v2.swapMs),
    swapError: str3(v2.swapError)
  };
}
function computeHostUpgradeMetadata(marker17, nowMs2) {
  if (marker17.outcome === "failed") {
    return {
      from_version: marker17.fromVersion,
      to_version: marker17.toVersion,
      mode: marker17.mode,
      trigger: marker17.reason,
      outcome: "failed",
      phase: "swap",
      error_class: marker17.swapError ?? "swap-failed"
    };
  }
  const { issuedAtMs, appliedAtMs, swapMs } = marker17;
  const hasIssuedAt = issuedAtMs !== void 0 && issuedAtMs > 0;
  const hasAppliedAt = appliedAtMs !== void 0 && appliedAtMs > 0;
  const deliverToApplyMs = hasIssuedAt && hasAppliedAt ? Math.max(0, appliedAtMs - issuedAtMs) : void 0;
  const totalMs = hasIssuedAt ? Math.max(0, nowMs2 - issuedAtMs) : void 0;
  return {
    from_version: marker17.fromVersion,
    to_version: marker17.toVersion,
    mode: marker17.mode,
    trigger: marker17.reason,
    outcome: "applied",
    deliver_to_apply_ms: deliverToApplyMs !== void 0 ? String(deliverToApplyMs) : void 0,
    swap_ms: swapMs !== void 0 ? String(swapMs) : void 0,
    total_ms: totalMs !== void 0 ? String(totalMs) : void 0
  };
}
async function forwardHostUpgradeMarkerWith(deps) {
  const raw = await deps.readRaw();
  if (raw == null) return "absent";
  if (deps.wasForwarded(raw)) return "skipped";
  const deleteIfUnchanged2 = async () => {
    if (await deps.readRaw() === raw) await deps.deleteMarker();
  };
  const marker17 = parseHostUpgradeMarker(raw);
  if (marker17 == null) {
    deps.warn(`discarding unparseable host-upgrade marker (len=${raw.length})`);
    deps.markForwarded(raw);
    await deleteIfUnchanged2();
    return "parse_error";
  }
  const delivered = await deps.emit(computeHostUpgradeMetadata(marker17, deps.now(raw)));
  if (!delivered) return "deferred";
  deps.markForwarded(raw);
  try {
    deps.onForwarded?.(marker17);
  } catch {
  }
  await deleteIfUnchanged2();
  return "emitted";
}

// src/host/extensions/host-upgrade/host-upgrade-service.ts
var HostUpgradeService = class {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  updateState = {
    stagedVersion: null,
    lastFailedVersion: void 0,
    swapRetryAttempts: /* @__PURE__ */ new Map()
  };
  updateInFlight = false;
  localVersion = null;
  latestVersion = null;
  markerForwarding;
  markerForwardInFlight = false;
  hostIdentityReady = false;
  markerForwardNow;
  lastHandledMarker;
  sharedUpdateWatchStarted = false;
  sharedUpdateWatchActive = false;
  sharedUpdateDelay;
  runRootUpdateTick;
  get isAutoUpdateEnabled() {
    return this.deps.isAutoUpdateEnabled;
  }
  async resolveHostBundleIdentityVersion(fallbackVersion) {
    const onDiskVersion = await this.deps.readLocalVersion();
    if (onDiskVersion !== null) this.localVersion = onDiskVersion;
    return onDiskVersion ?? this.localVersion ?? fallbackVersion ?? "unknown";
  }
  startMarkerForwardWake() {
    if (this.markerForwarding != null) return;
    this.markerForwarding = this.deps.markerForwardPolicy.start(async () => {
      if (!this.hostIdentityReady) return;
      await this.forwardHostUpgradeMarker();
    });
  }
  activateAfterHostIdentityReady() {
    if (this.hostIdentityReady) return;
    this.hostIdentityReady = true;
    void this.forwardHostUpgradeMarker();
  }
  startSharedUpdateWatch(options2) {
    if (this.sharedUpdateWatchStarted) return;
    this.sharedUpdateWatchStarted = true;
    this.runRootUpdateTick = options2.runRootUpdateTick;
    const watcherEnabled = options2.isBoxAutoUpdateEnabled || this.deps.isAutoUpdateEnabled;
    if (!watcherEnabled && !this.deps.isInBox) return;
    void this.deps.readLocalVersion().then((version4) => {
      this.localVersion = version4;
    });
    void this.deps.resolveBundleSource().then((source) => {
      if (source != null) this.latestVersion = source.version;
    }).catch(() => {
    });
    this.sharedUpdateWatchActive = true;
    this.scheduleSharedUpdateWatch(
      hostBundleWatchInitialDelayMs(
        this.deps.updateWatchIntervalMs,
        this.deps.updateWatchJitterRatio,
        this.deps.random
      )
    );
  }
  async updateHostNow(options2) {
    const { force = true, includeErrorDetail = false } = options2;
    const source = await this.deps.resolveBundleSource();
    if (source == null) {
      return { started: false, reason: "no-bundle-source" };
    }
    this.latestVersion = source.version;
    const local = await this.deps.readLocalVersion();
    this.localVersion = local;
    if (!isSandHostUpgradeAvailable(local, source.version)) {
      return {
        started: false,
        reason: "already-latest",
        version: source.version
      };
    }
    if (await this.deps.isVersionSwapVetoed({
      version: source.version,
      localVersion: local
    })) {
      return {
        started: false,
        reason: "host-version-rolled-back",
        version: source.version
      };
    }
    const result = await this.runHostBundleFetchStage({
      source,
      localVersion: local,
      trigger: force ? "manual-update-host" : "manual-update-host-idle",
      forceNow: force
    });
    if (!result.ok) {
      const allowRawErrorDetail = includeErrorDetail && process.env.SAND_HOST_DEV_ERROR_DETAIL === "1";
      return {
        started: false,
        reason: allowRawErrorDetail ? describeHostBundleErrorDetail(result.error, result.phase) : String(result.error)
      };
    }
    return { started: true, version: source.version };
  }
  getVersionState() {
    return {
      hostVersion: this.localVersion,
      latestHostVersion: this.latestVersion,
      hostUpdateAvailable: this.latestVersion === null ? null : isSandHostUpgradeAvailable(this.localVersion, this.latestVersion)
    };
  }
  async prepareForUpgrade() {
    await this.deps.automations.suspendWakes();
    this.deps.sharing.prepareForUpgrade();
    return await this.deps.transcript.quiesceForUpgrade();
  }
  async resumeInterruptedUpgradeTurns() {
    await this.deps.transcript.resumeInterruptedUpgradeTurns();
  }
  async forwardHostUpgradeMarker() {
    if (this.markerForwardInFlight) return void 0;
    this.markerForwardInFlight = true;
    try {
      return await forwardHostUpgradeMarkerWith({
        readRaw: () => this.deps.markerStore.readRaw(),
        deleteMarker: () => this.deps.markerStore.deleteMarker(),
        emit: (metadata) => this.deps.telemetry.reportHostUpgradeConfirmed(metadata),
        warn: (message) => this.deps.log("warn", message),
        now: (raw) => {
          if (this.markerForwardNow?.raw !== raw) {
            this.markerForwardNow = {
              raw,
              nowMs: this.deps.clock.now()
            };
          }
          return this.markerForwardNow.nowMs;
        },
        wasForwarded: (raw) => raw === this.lastHandledMarker,
        markForwarded: (raw) => {
          this.lastHandledMarker = raw;
        },
        onForwarded: (marker17) => {
          if (noteFailedSwapMarkerForRetry(this.updateState, marker17)) {
            this.deps.log(
              "info",
              `supervisor swap of ${marker17.toVersion ?? "?"} failed (${marker17.swapError ?? "swap-failed"}); re-staging on the next idle watch tick`
            );
          }
        }
      });
    } finally {
      this.markerForwardInFlight = false;
    }
  }
  dispose() {
    this.sharedUpdateWatchActive = false;
    this.sharedUpdateDelay?.dispose();
    this.sharedUpdateDelay = void 0;
    this.markerForwarding?.dispose();
    this.markerForwarding = void 0;
  }
  scheduleSharedUpdateWatch(delayMs) {
    if (!this.sharedUpdateWatchActive) return;
    if (delayMs === 0) {
      void this.runSharedUpdateWatchAndRearm();
      return;
    }
    let primed = false;
    let delayHandle;
    delayHandle = this.deps.createUpdateWatchDelayPolicy(delayMs).start(async () => {
      if (!primed) {
        primed = true;
        return;
      }
      delayHandle?.dispose();
      if (this.sharedUpdateDelay === delayHandle) {
        this.sharedUpdateDelay = void 0;
      }
      await this.runSharedUpdateWatchAndRearm();
    });
    this.sharedUpdateDelay = delayHandle;
  }
  async runSharedUpdateWatchAndRearm() {
    try {
      await this.runRootUpdateTick?.();
      await this.maybeAutoUpdateHostBundle();
    } catch (error4) {
      this.deps.log("warn", `shared update watch failed: ${String(error4)}`);
    } finally {
      if (this.sharedUpdateWatchActive) {
        this.scheduleSharedUpdateWatch(
          hostBundleWatchNextDelayMs(
            this.deps.updateWatchIntervalMs,
            this.deps.updateWatchJitterRatio,
            this.deps.random
          )
        );
      }
    }
  }
  async maybeAutoUpdateHostBundle() {
    if (!this.deps.isAutoUpdateEnabled) return;
    if (this.updateInFlight) return;
    const source = await this.deps.resolveBundleSource();
    if (source == null) return;
    this.latestVersion = source.version;
    const local = this.localVersion ?? await this.deps.readLocalVersion();
    this.localVersion = local;
    if (!isSandHostUpgradeAvailable(local, source.version)) return;
    if (this.updateState.stagedVersion === source.version) return;
    if (await this.deps.isVersionSwapVetoed({
      version: source.version,
      localVersion: local
    })) {
      return;
    }
    await this.runHostBundleFetchStage({
      source,
      localVersion: local,
      trigger: "idle-auto-update",
      forceNow: false
    });
  }
  async runHostBundleFetchStage({
    source,
    localVersion,
    trigger,
    forceNow
  }) {
    if (this.updateInFlight) {
      return {
        ok: false,
        error: new Error("host bundle update already in flight")
      };
    }
    this.updateInFlight = true;
    try {
      return await fetchStageAndReportHostBundle({
        source,
        fromVersion: localVersion,
        trigger,
        state: this.updateState,
        stage: async (bytes) => {
          await this.deps.stageUpgrade({
            version: source.version,
            bytes,
            forceNow,
            reason: trigger
          });
        },
        reportUpgrade: (metadata) => this.deps.telemetry.reportHostUpgrade(metadata),
        log: (level, message) => this.deps.log(level, message)
      });
    } finally {
      this.updateInFlight = false;
    }
  }
};

// src/host/extensions/host-upgrade/extension.ts
var HOST_UPGRADE_MARKER_FORWARD_INTERVAL_MS = 5 * 6e4;
function isHostBundleAutoUpdateEnabled2() {
  const raw = process.env.SAND_BOX_AUTO_UPDATE?.trim().toLowerCase();
  return !(raw === "0" || raw === "false" || raw === "no");
}
function hostBundleWatchIntervalMs() {
  const raw = Number.parseInt(process.env.SAND_BOX_UPDATE_WATCH_INTERVAL_MS ?? "", 10);
  return Number.isInteger(raw) && raw > 0 ? raw : HOST_BUNDLE_WATCH_INTERVAL_MS;
}
function hostBundleWatchJitterRatio() {
  const raw = Number.parseFloat(process.env.SAND_BOX_UPDATE_WATCH_JITTER_RATIO ?? "");
  return Number.isFinite(raw) && raw >= 0 ? raw : HOST_BUNDLE_WATCH_JITTER_RATIO;
}
function createMarkerStore() {
  const markerPath = getHostUpgradeMarkerPath();
  return {
    readRaw: async () => {
      try {
        if (!(0, import_node_fs52.existsSync)(markerPath)) return null;
        return await (0, import_promises54.readFile)(markerPath, "utf8");
      } catch {
        return null;
      }
    },
    deleteMarker: async () => {
      try {
        await (0, import_promises54.rm)(markerPath, { force: true });
      } catch {
      }
    }
  };
}
var hostUpgradeExtension = defineHostExtension({
  id: "host-upgrade",
  dependencies: [
    HostExtensions.Automations,
    HostExtensions.CrossUserSharing,
    HostExtensions.Telemetry,
    HostExtensions.Transcript
  ],
  start: (context2) => {
    const service = new HostUpgradeService({
      automations: context2.deps.automations,
      sharing: context2.deps["cross-user-sharing"],
      telemetry: context2.deps.telemetry.logs,
      transcript: context2.deps.transcript,
      markerStore: createMarkerStore(),
      markerForwardPolicy: createPollingPolicy2({
        name: "host-upgrade-marker-forward",
        intervalMs: HOST_UPGRADE_MARKER_FORWARD_INTERVAL_MS
      }),
      createUpdateWatchDelayPolicy: (delayMs) => createPollingPolicy2({
        name: "host-upgrade-shared-update-watch",
        intervalMs: delayMs
      }),
      clock: realClock,
      random: Math.random,
      isInBox: process.env.SAND_HOST_IN_BOX === "1",
      isAutoUpdateEnabled: isHostBundleAutoUpdateEnabled2(),
      updateWatchIntervalMs: hostBundleWatchIntervalMs(),
      updateWatchJitterRatio: hostBundleWatchJitterRatio(),
      resolveBundleSource: resolveHostBundleSource,
      readLocalVersion: readLocalHostVersion,
      isVersionSwapVetoed: isHostVersionSwapVetoed,
      stageUpgrade: stageHostBundleUpgrade,
      log: (level, message) => {
        if (level === "warn") {
          console.warn(`[sand-host] ${message}`);
        } else {
          console.info(`[sand-host] ${message}`);
        }
      }
    });
    context2.onStop(() => service.dispose());
    service.startMarkerForwardWake();
    return service;
  }
});

// src/host/extensions/inference/cursor-web-tools.ts
init_cursor_inference();
function createCursorWebSearchService(options2) {
  const client = createSandCursorBackendClient(AiService, options2);
  return async (_ctx, args) => {
    const response = await client.runWebSearch(
      new RunWebSearchRequest({
        searchTerm: args.searchTerm,
        explanation: args.explanation,
        modelId: options2.modelId
      })
    );
    return {
      answer: response.answer,
      documents: response.documents.map((document2) => ({
        url: document2.url,
        title: document2.title,
        text: document2.text
      }))
    };
  };
}
function createCursorWebFetchService(options2) {
  const client = createSandCursorBackendClient(AiService, options2);
  return async (_ctx, url3) => {
    const response = await client.runWebFetch(new RunWebFetchRequest({ url: url3 }));
    switch (response.result.case) {
      case "success":
        return { content: response.result.value.content };
      case "error":
        return {
          error: response.result.value.error,
          isTimeout: response.result.value.isTimeout
        };
      case void 0:
        return { error: "Web fetch returned no result." };
      default: {
        const _exhaustive = response.result;
        return _exhaustive;
      }
    }
  };
}

// src/host/extensions/inference/inference-service.ts
init_sand_agent_model();

// src/host/extensions/inference/cursor-session.ts
init_dist9();
init_agent_pb();
init_sand_agent_model();
init_cursor_inference();

// src/host/extensions/inference/sand-labeling.ts
init_dist10();
init_inference_pb();
init_cursor_inference();
var SAND_AGENT_MODE = "sand-agent";
function createSandLabelingClient(options2) {
  const client = createSandCursorBackendClient(InferenceService, options2);
  return {
    recordFollowupClassification: (request3) => client.recordAgentFollowupClassification(request3),
    recordPostTurnLabeling: (request3) => client.recordAgentPostTurnLabeling(request3)
  };
}
var lastRequestIdByConversation = /* @__PURE__ */ new Map();
function logLabelingError(label, error4) {
  reportHostDiagnostic({
    kind: "labeling_failed",
    stage: label,
    errorClass: errorLogTag(error4)
  });
}
function wrapPromptSessionWithSandFollowupLabeling(session, client, modelName) {
  const recordedRequestIds = /* @__PURE__ */ new Set();
  return {
    getModelId: () => session.getModelId(),
    getExecutor(state) {
      const executor = session.getExecutor(state);
      return wrapExecutorWithSandFollowupLabeling(executor, client, modelName, recordedRequestIds);
    }
  };
}
function wrapExecutorWithSandFollowupLabeling(executor, client, modelName, recordedRequestIds) {
  return {
    appendMessages(messages) {
      executor.appendMessages(messages);
      return this;
    },
    getState: () => executor.getState(),
    getMessages: () => executor.getMessages(),
    clearMessages: () => executor.clearMessages(),
    stream(ctx, invocationId, tools, options2) {
      const result = executor.stream(ctx, invocationId, tools, options2);
      try {
        const conversationId = ctx.get(conversationIdKey);
        const requestId2 = ctx.get(requestIdKey);
        if (conversationId == null || conversationId === "" || requestId2 == null || requestId2 === "") {
          return result;
        }
        const messages = executor.getMessages();
        if (messages.length === 0 || messages.some(
          (message) => message.providerOptions?.cursor?.inferenceReason === "agent-summarization"
        )) {
          return result;
        }
        const previousRequestId = lastRequestIdByConversation.get(conversationId);
        if (lastRequestIdByConversation.get(conversationId) !== requestId2) {
          lastRequestIdByConversation.set(conversationId, requestId2);
        }
        if (previousRequestId == null || previousRequestId === "" || previousRequestId === requestId2 || recordedRequestIds.has(requestId2)) {
          return result;
        }
        recordedRequestIds.add(requestId2);
        const request3 = new AgentFollowupCategorizationRequest({
          requestId: requestId2,
          replyingToRequestId: previousRequestId,
          messages: messages.map((msg) => coreMessageToProto(msg)),
          conversationId,
          agentMode: SAND_AGENT_MODE,
          modelName
        });
        void client.recordFollowupClassification(request3).catch((error4) => {
          logLabelingError("followup_classification", error4);
        });
      } catch (error4) {
        logLabelingError("followup_classification_prepare", error4);
      }
      return result;
    }
  };
}
function recordSandPostTurnLabeling(client, args) {
  if (args.messages.length === 0) {
    return;
  }
  if (args.requestId.trim() === "" || args.conversationId.trim() === "") {
    return;
  }
  try {
    const request3 = new AgentPostTurnLabelingRequest({
      requestId: args.requestId,
      messages: args.messages.map((msg) => coreMessageToProto(msg)),
      conversationId: args.conversationId,
      agentMode: SAND_AGENT_MODE,
      modelName: args.modelName
    });
    void client.recordPostTurnLabeling(request3).catch((error4) => {
      logLabelingError("post_turn_labeling", error4);
    });
  } catch (error4) {
    logLabelingError("post_turn_labeling_prepare", error4);
  }
}

// src/host/extensions/inference/sand-model-experiment.ts
function selectSandModelExperimentModel(state, requestSource, configuredModel) {
  if (state == null || !state.active) return void 0;
  if (state.arm === "control") {
    return SAND_MODEL_EXPERIMENT_OPUS_MEDIUM_SELECTION;
  }
  return configuredModel ?? SAND_MODEL_EXPERIMENT_OPUS_MEDIUM_SELECTION;
}
var SAND_AUTOMATION_REQUEST_SOURCE = "automation";
function selectSandExperimentTurnModel(inputs) {
  const { state, requestSource } = inputs;
  if (state == null || !state.active || state.arm === "control") {
    return selectSandModelExperimentModel(state, requestSource, void 0);
  }
  const configuredModel = requestSource === SAND_AUTOMATION_REQUEST_SOURCE ? inputs.readConfiguredAutomationsModel() ?? inputs.readConfiguredDefaultModel() : inputs.readConfiguredDefaultModel();
  return selectSandModelExperimentModel(state, requestSource, configuredModel);
}

// src/host/extensions/inference/cursor-session.ts
function resolveSandRequestedModel(inputs) {
  const { sessionOptions, envModelOverride, storedDefaultModel } = inputs;
  const effectiveDefaultModel = inputs.experimentModelOverride ?? storedDefaultModel;
  const effectiveDefaultModelId = envModelOverride ?? effectiveDefaultModel?.modelId ?? SAND_DEFAULT_MODEL_ID;
  const subagentModelId = sessionOptions?.modelId;
  const storedComputerUseModel = sandComputerUseModelSchema.safeParse(
    inputs.storedComputerUseModel
  );
  const storedBrowserUseModel = sandBrowserUseModelSchema.safeParse(inputs.storedBrowserUseModel);
  if (sessionOptions?.isSummarizationSession === true && subagentModelId != null) {
    return createSandSubagentRequestedModel(subagentModelId);
  }
  if (sessionOptions?.isComputerUseSubagent === true) {
    return storedComputerUseModel.success ? createSandRequestedModelFromSelection(storedComputerUseModel.data) : createSandComputerUseRequestedModel(SAND_COMPUTER_USE_SUBAGENT_MODEL_ID);
  }
  if (sessionOptions?.isBrowserUseSubagent === true && storedBrowserUseModel.success) {
    return createSandRequestedModelFromSelection(storedBrowserUseModel.data);
  }
  if (subagentModelId != null && subagentModelId !== effectiveDefaultModelId) {
    return createSandSubagentRequestedModel(subagentModelId);
  }
  if (envModelOverride != null) return new RequestedModel({ modelId: envModelOverride });
  if (effectiveDefaultModel != null) {
    return createSandRequestedModelFromSelection(effectiveDefaultModel);
  }
  return createSandDefaultRequestedModel();
}
function parseSandMockScript(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof parsed !== "object" || parsed === null) return null;
  const sendMessage = parsed.sendMessage;
  return typeof sendMessage === "string" && sendMessage.length > 0 ? { sendMessage } : null;
}
function createScriptedMockSession(script, modelId) {
  let callCount = 0;
  return {
    getExecutor: () => createMockPromptExecutor(() => {
      callCount += 1;
      if (callCount > 1) return { response: "" };
      return {
        response: "",
        toolCalls: [
          {
            toolCallId: `mock-send-${callCount}`,
            toolName: "SendMessage",
            args: { type: "text", content: script.sendMessage }
          }
        ]
      };
    }),
    getModelId: () => modelId
  };
}
function createCursorSandInference(options2) {
  let labelingClient;
  const geminiVideoAttachedMediaUrlProvider = createSandAttachedMediaUrlProvider({
    getAccessToken: options2.getAccessToken,
    getMachineId: options2.getMachineId
  });
  const getLabelingClient = () => {
    labelingClient ??= createSandLabelingClient({
      getAccessToken: options2.getAccessToken,
      getMachineId: options2.getMachineId
    });
    return labelingClient;
  };
  return {
    resolvePrivacyMode: () => resolveSandRunPrivacyMode({
      getAccessToken: options2.getAccessToken,
      getMachineId: options2.getMachineId
    }),
    getGeminiVideoAttachedMediaUrlProvider: () => options2.isGeminiVideoDeveloperApiEnabled?.() === true ? geminiVideoAttachedMediaUrlProvider : void 0,
    createSession(onRequestId, sessionOptions) {
      const mockResponse = process.env.SAND_AGENT_MOCK_RESPONSE;
      if (mockResponse != null) {
        const modelId = sessionOptions?.modelId ?? "sand-mock";
        const script = parseSandMockScript(mockResponse);
        if (script != null) return createScriptedMockSession(script, modelId);
        return {
          getExecutor: () => createMockPromptExecutor(() => ({
            response: mockResponse,
            chunkSize: 8
          })),
          getModelId: () => modelId
        };
      }
      const modelExperimentState = options2.getModelExperimentState?.();
      const experimentModelOverride = selectSandExperimentTurnModel({
        state: modelExperimentState,
        requestSource: sessionOptions?.requestSource,
        readConfiguredDefaultModel: () => options2.getConfiguredDefaultModel?.(),
        readConfiguredAutomationsModel: () => options2.getConfiguredAutomationsModel?.()
      });
      const requestedModel = resolveSandRequestedModel({
        sessionOptions,
        envModelOverride: process.env.SAND_AGENT_MODEL,
        storedDefaultModel: options2.getDefaultModel?.(),
        storedComputerUseModel: options2.getComputerUseModel?.(),
        storedBrowserUseModel: options2.getBrowserUseModel?.(),
        experimentModelOverride
      });
      const session = createCursorInferencePromptSession({
        getAccessToken: options2.getAccessToken,
        getMachineId: options2.getMachineId,
        requestedModel,
        inferenceReason: options2.isGeminiVideoDeveloperApiEnabled?.() === true ? sessionOptions?.inferenceReason : void 0,
        onRequestId,
        ...sessionOptions?.lineage != null ? { lineage: sessionOptions.lineage } : {}
      });
      const skipLabeling = sessionOptions?.skipLabeling === true || sessionOptions?.isSummarizationSession === true || sessionOptions?.isComputerUseSubagent === true;
      if (skipLabeling) {
        return session;
      }
      return wrapPromptSessionWithSandFollowupLabeling(
        session,
        getLabelingClient(),
        requestedModel.modelId
      );
    },
    recordPostTurnLabeling(args) {
      recordSandPostTurnLabeling(getLabelingClient(), {
        conversationId: args.conversationId,
        requestId: args.requestId,
        modelName: args.modelName,
        messages: args.messages
      });
    }
  };
}

// src/host/extensions/inference/inference-service.ts
function createHostInference(options2) {
  const { auth: auth2, experiments, settings } = options2;
  return createCursorSandInference({
    getAccessToken: auth2.getAccessToken,
    getMachineId: auth2.getMachineId,
    isGeminiVideoDeveloperApiEnabled: () => experiments.checkFeatureGate("gemini_video_developer_api"),
    getDefaultModel: () => settings.getAgentDefaultModel(),
    getComputerUseModel: () => resolveComputerUseModelSelection({
      storedModel: settings.getComputerUseModel(),
      overrideModel: experiments.getComputerUseModelOverride()
    }),
    getBrowserUseModel: () => experiments.getBrowserUseModelOverride(),
    getModelExperimentState: () => {
      const state = experiments.getSandModelExperimentState();
      if (experiments.hasHydratedStatsigUserId()) {
        options2.onModelExperimentApplied();
      }
      return state;
    },
    getConfiguredDefaultModel: () => experiments.getConfiguredDefaultModel(),
    getConfiguredAutomationsModel: () => experiments.getConfiguredAutomationsModel()
  });
}

// src/host/extensions/inference/extension.ts
var inferenceExtension = defineHostExtension({
  id: "inference",
  dependencies: [HostExtensions.Auth, HostExtensions.Experiments, HostExtensions.Settings],
  start: (context2) => {
    const listeners2 = /* @__PURE__ */ new Set();
    const auth2 = context2.deps.auth;
    return {
      isReady: async () => process.env.SAND_AGENT_MOCK_RESPONSE != null || auth2.peekAccessToken() !== null,
      port: createHostInference({
        auth: context2.deps.auth,
        experiments: context2.deps.experiments,
        settings: context2.deps.settings,
        onModelExperimentApplied: () => {
          for (const listener of [...listeners2]) listener();
        }
      }),
      onModelExperimentApplied: (listener) => {
        listeners2.add(listener);
        return () => listeners2.delete(listener);
      },
      createWebSearch: ({ modelId, onRequestId }) => createCursorWebSearchService({
        getAccessToken: auth2.getAccessToken,
        getMachineId: auth2.getMachineId,
        modelId,
        ...onRequestId != null ? { onRequestId } : {}
      }),
      createWebFetch: ({ onRequestId }) => createCursorWebFetchService({
        getAccessToken: auth2.getAccessToken,
        getMachineId: auth2.getMachineId,
        ...onRequestId != null ? { onRequestId } : {}
      })
    };
  }
});

// src/host/extensions/local-exec/extension.ts
init_scheduling();

// src/host/extensions/local-exec/gateway-local-exec-sand-box.ts
init_dist12();
init_exec_pb();

// src/shared/local-tool-permission-machinery.ts
init_dist6();

// src/shared/local-tool-permission.ts
var SAND_LOCAL_TOOL_PERMISSIONS = ["always", "ask", "never"];
var SAND_DEFAULT_LOCAL_TOOL_PERMISSION = "ask";
function isSandLocalToolPermission(value) {
  return typeof value === "string" && SAND_LOCAL_TOOL_PERMISSIONS.includes(value);
}
function normalizeSandLocalToolPermission(value) {
  return isSandLocalToolPermission(value) ? value : SAND_DEFAULT_LOCAL_TOOL_PERMISSION;
}
var SAND_LOCAL_TOOL_PERMISSION_RESOLUTIONS = ["allow-once", "deny", "always", "never"];
function isSandLocalToolPermissionResolution(value) {
  return typeof value === "string" && SAND_LOCAL_TOOL_PERMISSION_RESOLUTIONS.includes(value);
}
var SAND_LOCAL_TOOL_PERMISSION_RANK = {
  never: 0,
  ask: 1,
  always: 2
};
function resolveSandLocalToolPermission(choice, adminCeiling) {
  if (adminCeiling === void 0) return choice;
  return SAND_LOCAL_TOOL_PERMISSION_RANK[choice] <= SAND_LOCAL_TOOL_PERMISSION_RANK[adminCeiling] ? choice : adminCeiling;
}

// src/shared/local-tool-permission-machinery.ts
var SAND_LOCAL_TOOL_ASK_TTL_MS = 10 * 60 * 1e3;
var sandLocalToolScopeKey = createKey(/* @__PURE__ */ Symbol("sand.local-tool.scope"), void 0);
var sandTurnDirectionEpochKey = createKey(/* @__PURE__ */ Symbol("sand.local-tool.direction-epoch"), void 0);
var SAND_LOCAL_TOOLS_DISABLED_MESSAGE = 'Local tools are turned off. The user has set local tool access to "Never", so ExternalShell, ExternalRead, AwaitExternalShell, CopyToBox, and CopyFromBox cannot run on their computer. Do not retry them while this setting remains "Never". Use your own computer instead (Shell, Read, AwaitShell), or ask the user to change the setting in Settings \u2192 Agent \u2192 Execution on Local Computer. If they change it away from "Never", you may try again.';
var SAND_LOCAL_TOOLS_DENIED_MESSAGE = "The user declined this action on their computer. Do not retry it. Do something else, use your own computer instead (Shell, Read, AwaitShell), or ask them what they would prefer.";
var SAND_LOCAL_TOOLS_ASK_EXPIRED_MESSAGE = "The request to run this on the user's computer went unanswered, so nothing ran. Use your own computer instead (Shell, Read, AwaitShell), or tell the user you are waiting on their approval.";
var SAND_LOCAL_TOOLS_ASK_UNAVAILABLE_MESSAGE = "Using the user's computer needs their permission, and this conversation has nowhere to ask for it. Use your own computer instead (Shell, Read, AwaitShell), or do this from a direct chat with the user.";
var SAND_LOCAL_TOOLS_UNDESCRIBABLE_MESSAGE = "Grok Bot could not describe that request to the user's computer, so it could not ask permission for it and did not run it. Use your own computer instead (Shell, Read, AwaitShell).";
var SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE = `That action was not approved on the user's computer, so nothing ran. Ask the user to approve it (or to set Settings \u2192 Agent \u2192 Execution on Local Computer to "Always allow"), and use your own computer (Shell, Read, AwaitShell) in the meantime.`;
var SAND_LOCAL_TOOLS_ABANDONED_MESSAGE = "The user was already asked about this exact action on their computer and did not approve it, so it will not run and will not be asked again for this task \u2014 a later permission change does not authorize it. Do not retry it. If it still needs to happen, say so in chat and let the user ask for it, and use your own computer in the meantime (Shell, Read, AwaitShell).";
var SAND_LOCAL_TOOLS_STALE_TASK_MESSAGE = "This task's earlier requests to use the user's computer were not approved and the user has since moved on, so nothing from this task will run there. Do not retry. If it still needs to happen, say so in chat and let the user ask for it, and use your own computer in the meantime (Shell, Read, AwaitShell).";
var SAND_LOCAL_TOOLS_PREPARATORY_MESSAGE = "That preparatory access to the user's computer was skipped: the user is asked about the action itself, not the work leading up to it. Continue without it.";
var SAND_LOCAL_TOOLS_TARGET_TOO_LARGE_MESSAGE = "That action is too long to show the user for approval, so it was not run. Split it into smaller steps, or use your own computer instead (Shell, Read, AwaitShell).";
function normalizeResourcePath(path29) {
  if (path29 === void 0 || path29.length === 0) return void 0;
  return path29.replace(/\\/g, "/");
}
function sandTerminalFilePath(terminalsFolder, shellId) {
  if (shellId.length === 0) return void 0;
  return `${normalizeSeparators(terminalsFolder)}/${shellId}.txt`;
}
function normalizeSeparators(path29) {
  return path29.replace(/\\/g, "/").replace(/\/+$/, "");
}
function isTerminalFile(path29, terminalsFolder) {
  const folder = normalizeSeparators(terminalsFolder);
  if (folder.length === 0) return false;
  const normalized = normalizeSeparators(path29);
  if (!normalized.startsWith(`${folder}/`)) return false;
  const rest = normalized.slice(folder.length + 1);
  return rest.length > 0 && !rest.includes("/") && rest.endsWith(".txt");
}
var SandLocalToolPermissionDeniedError = class extends Error {
  constructor(reason) {
    super(reason);
    this.name = "SandLocalToolPermissionDeniedError";
  }
};
async function authorizeLocalToolAction(gate, scope, request3) {
  const decision = await gate.authorize(scope, request3);
  if (!decision.allowed) {
    throw new SandLocalToolPermissionDeniedError(decision.reason);
  }
  return decision.approvalId;
}
function describeLocalExec(serverMessage, terminalsFolder) {
  const message = serverMessage.message;
  switch (message.case) {
    case "shellStreamArgs":
    case "backgroundShellSpawnArgs":
      return {
        action: "run-command",
        target: message.value.command,
        // A command owns its output. Which file that is only becomes known when
        // the shell starts (the executor numbers it), so the approval binds to
        // the terminals folder itself — the place where nothing lives but the
        // output of commands.
        resourcePath: terminalsFolder,
        // A backgrounded command outlives the call that started it, and reading
        // its output afterwards is the whole point of backgrounding it. It
        // arrives either as a dedicated spawn or as a stream flagged
        // background, depending on how the Shell tool started it.
        ...message.case === "backgroundShellSpawnArgs" || message.value.isBackground ? { outlivesScope: true } : {}
      };
    case "forceBackgroundShellArgs":
      return {
        action: "run-command",
        target: "a command already running",
        attachToResourcePath: terminalsFolder,
        outlivesScope: true
      };
    case "writeShellStdinArgs":
      return { action: "send-input", target: message.value.chars };
    case "readArgs":
    case "redactedReadArgs": {
      const path29 = message.value.path;
      return {
        action: "read-file",
        target: path29,
        // Reading a command's own output is that command continuing —
        // AwaitShell, or the host's background poll — so it rides that
        // command's approval. Only output files qualify; every other path is
        // its own action.
        ...isTerminalFile(path29, terminalsFolder) ? { attachToResourcePath: terminalsFolder } : {}
      };
    }
    case "lsArgs":
      return { action: "list-directory", target: message.value.path };
    default:
      return void 0;
  }
}
function localToolApprovalCovers(approval, request3) {
  if (approval.action === request3.action && approval.target === request3.target) {
    return true;
  }
  const owned = normalizeResourcePath(approval.resourcePath);
  const wanted = normalizeResourcePath(request3.attachToResourcePath);
  return owned !== void 0 && owned === wanted;
}

// src/host/extensions/local-exec/local-exec-error.ts
var SandLocalExecError = class extends Error {
};

// src/host/extensions/local-exec/local-exec-failure-classifier.ts
var ERRNO_TOKEN = /\b(E[A-Z0-9]+)\b/;
function classifyLocalExecFailure(message) {
  const isSpawn = /\bspawn(?:Sync)?\b/i.test(message);
  const rawErrno = ERRNO_TOKEN.exec(message)?.[1];
  const errno = brandedErrno(rawErrno);
  if (!isSpawn) {
    return errno === void 0 ? { errorClass: "other" } : { errorClass: "other", errno };
  }
  if (rawErrno === "ENOENT") {
    return { errorClass: "spawn_enoent", errno };
  }
  if (rawErrno === "EACCES" || rawErrno === "EPERM") {
    return { errorClass: "spawn_permissions", errno };
  }
  return errno === void 0 ? { errorClass: "spawn_other" } : { errorClass: "spawn_other", errno };
}

// src/host/extensions/local-exec/gateway-local-exec-sand-box.ts
var FALLBACK_TERMINALS_FOLDER = "terminals";
var GatewayLocalExecManager = class {
  constructor(bridge, gate, getTerminalsFolder, reportFailure) {
    this.bridge = bridge;
    this.gate = gate;
    this.getTerminalsFolder = getTerminalsFolder;
    this.reportFailure = reportFailure;
  }
  bridge;
  gate;
  getTerminalsFolder;
  reportFailure;
  nextId = 0;
  async *createExecInstance(ctx, argsSerializer) {
    const serverMessage = argsSerializer(this.nextId++);
    const described = describeLocalExec(serverMessage, this.getTerminalsFolder());
    const scope = ctx.get(sandLocalToolScopeKey);
    const blocked = this.gate.blockedReason();
    if (blocked !== void 0) {
      throw new SandLocalToolPermissionDeniedError(blocked);
    }
    if (described === void 0 && this.gate.requiresApproval()) {
      throw new SandLocalToolPermissionDeniedError(SAND_LOCAL_TOOLS_UNDESCRIBABLE_MESSAGE);
    }
    this.bridge.assertComputerAvailable(void 0, { site: "exec", agentId: scope?.agentId });
    const approvalId = described === void 0 ? void 0 : await authorizeLocalToolAction(this.gate, scope, {
      ...described,
      signal: ctx.signal
    });
    const frames = this.bridge.request(
      ctx,
      {
        kind: "exec",
        serverMessage: serverMessage.toJson(),
        ...approvalId !== void 0 ? { approvalId } : {}
      },
      void 0,
      { watchResponse: true }
    );
    for await (const frame of frames) {
      if (frame.kind === "client") {
        yield ExecClientMessage.fromJson(frame.message, {
          ignoreUnknownFields: true
        });
      } else if (frame.kind === "control") {
        const control = ExecClientControlMessage.fromJson(frame.message, {
          ignoreUnknownFields: true
        });
        if (control.message.case === "throw") {
          const thrown = control.message.value;
          this.reportFailure?.({
            ...classifyLocalExecFailure(thrown.error),
            site: "exec",
            ...scope?.agentId !== void 0 ? { conversationId: scope.agentId } : {}
          });
          const error4 = new Error(thrown.error);
          if (thrown.stackTrace !== void 0 && thrown.stackTrace.length > 0) {
            error4.stack = thrown.stackTrace;
          }
          throw error4;
        }
        if (control.message.case === "streamClose") {
          return;
        }
      }
    }
  }
};
var GatewayLocalExecSandBox = class {
  constructor(bridge, options2) {
    this.bridge = bridge;
    this.gate = options2.gate;
    this.computerId = options2.computerId;
    this.maxFileBytes = options2.maxFileBytes ?? DEFAULT_MAX_LOCAL_EXEC_FILE_BYTES;
    this.reportFailure = options2.reportFailure;
  }
  bridge;
  gate;
  computerId;
  maxFileBytes;
  reportFailure;
  terminalsFolder() {
    return this.bridge.getProviderInfo()?.terminalsFolder ?? FALLBACK_TERMINALS_FOLDER;
  }
  async ensureReady(_ctx, _agentId) {
    return {
      remoteAccessor: new RemoteResourceAccessor(
        new GatewayLocalExecManager(
          this.bridge,
          this.gate,
          () => this.terminalsFolder(),
          this.reportFailure
        )
      ),
      vncUrl: "",
      terminalsFolder: this.terminalsFolder()
    };
  }
  async hibernate(_ctx, _agentId) {
  }
  async runState(_ctx, _agentId) {
    return this.bridge.hasProvider() ? "running" : "absent";
  }
  async listBoxes() {
    return [];
  }
  async uploadFile(ctx, _agentId, boxPath, data) {
    if (data.length > this.maxFileBytes) {
      throw new SandLocalExecError(localExecFileTooLargeMessage(data.length, this.maxFileBytes));
    }
    const uploadBlocked = this.gate.blockedReason();
    if (uploadBlocked !== void 0) {
      throw new SandLocalToolPermissionDeniedError(uploadBlocked);
    }
    this.bridge.assertComputerAvailable(this.computerId, {
      site: "upload",
      agentId: ctx.get(sandLocalToolScopeKey)?.agentId
    });
    const approvalId = await authorizeLocalToolAction(this.gate, ctx.get(sandLocalToolScopeKey), {
      action: "write-file",
      target: boxPath,
      signal: ctx.signal
    });
    for await (const frame of this.bridge.request(
      ctx,
      {
        kind: "upload",
        path: boxPath,
        bytesBase64: Buffer.from(data).toString("base64"),
        ...approvalId !== void 0 ? { approvalId } : {}
      },
      this.computerId
    )) {
      if (frame.kind === "file") return;
      if (frame.kind === "file-error") throw new SandLocalExecError(frame.error);
    }
    throw new SandLocalExecError(SAND_NO_LOCAL_MACHINE_MESSAGE);
  }
  async downloadFile(ctx, _agentId, boxPath) {
    const downloadBlocked = this.gate.blockedReason();
    if (downloadBlocked !== void 0) {
      throw new SandLocalToolPermissionDeniedError(downloadBlocked);
    }
    this.bridge.assertComputerAvailable(this.computerId, {
      site: "download",
      agentId: ctx.get(sandLocalToolScopeKey)?.agentId
    });
    const approvalId = await authorizeLocalToolAction(this.gate, ctx.get(sandLocalToolScopeKey), {
      action: "read-file",
      target: boxPath,
      signal: ctx.signal
    });
    for await (const frame of this.bridge.request(
      ctx,
      {
        kind: "download",
        path: boxPath,
        ...approvalId !== void 0 ? { approvalId } : {}
      },
      this.computerId
    )) {
      if (frame.kind === "file") {
        return new Uint8Array(Buffer.from(frame.bytesBase64 ?? "", "base64"));
      }
      if (frame.kind === "file-error") throw new SandLocalExecError(frame.error);
    }
    throw new SandLocalExecError(SAND_NO_LOCAL_MACHINE_MESSAGE);
  }
};
function createBridgeUserComputers(bridge, gate, reportFailure) {
  return {
    list: () => bridge.listComputers().map((computer) => ({
      id: computer.id,
      label: computer.label,
      connected: computer.connected
    })),
    resolve: (id) => {
      if (id === void 0) {
        const active = bridge.activeComputer();
        if (active === void 0) return void 0;
        return {
          id: active.id,
          label: active.label,
          box: new GatewayLocalExecSandBox(bridge, { gate, reportFailure })
        };
      }
      const match2 = bridge.listComputers().find((computer) => computer.id === id);
      if (match2 === void 0) return void 0;
      return {
        id: match2.id,
        label: match2.label,
        box: new GatewayLocalExecSandBox(bridge, {
          gate,
          computerId: match2.id,
          reportFailure
        })
      };
    }
  };
}

// src/host/extensions/local-exec/local-exec-bridge.ts
var import_node_crypto43 = require("node:crypto");

// src/host/ports/user-computer.ts
var DEFAULT_SAND_COMPUTER_ID = "this-computer";
function createSingleUserComputer(args) {
  const id = DEFAULT_SAND_COMPUTER_ID;
  const label = args.label ?? "this computer";
  const connected = () => args.isConnected?.() ?? true;
  return {
    list: () => [{ id, label, connected: connected() }],
    resolve: (requestedId) => {
      if (requestedId !== void 0 && requestedId !== id) return void 0;
      if (!connected()) return void 0;
      return { id, label, box: args.box };
    }
  };
}

// src/host/extensions/local-exec/local-exec-bridge.ts
var FrameQueue = class {
  buffer = [];
  wake;
  closed = false;
  push(frame) {
    if (this.closed) return;
    this.buffer.push(frame);
    this.wake?.();
    this.wake = void 0;
  }
  close() {
    this.closed = true;
    this.wake?.();
    this.wake = void 0;
  }
  async *[Symbol.asyncIterator]() {
    for (; ; ) {
      if (this.buffer.length > 0) {
        yield this.buffer.shift();
        continue;
      }
      if (this.closed) return;
      await new Promise((resolve30) => {
        this.wake = resolve30;
      });
    }
  }
};
var SUPERVISED_RANK = 4;
var VARIANT_RANKS = { sand: 2, "sand-lab": 1 };
function localExecProviderRank(signals) {
  const supervised = signals.supervised === true ? SUPERVISED_RANK : 0;
  const variant = signals.variant === void 0 ? 0 : VARIANT_RANKS[signals.variant] ?? 0;
  return supervised + variant;
}
var TELEMETRY_VARIANTS = /* @__PURE__ */ new Set(["sand", "sand-lab", "sand-dev"]);
function boundedVariant(variant) {
  if (variant === void 0) return void 0;
  return TELEMETRY_VARIANTS.has(variant) ? variant : "unknown";
}
var SandLocalExecBridge = class {
  constructor(deps) {
    this.deps = deps;
    this.emptySince = deps.clock.now();
  }
  deps;
  providers = /* @__PURE__ */ new Set();
  byId = /* @__PURE__ */ new Map();
  pending = /* @__PURE__ */ new Map();
  everRegistered = false;
  emptySince;
  registerProvider(send) {
    const provider = {
      id: (0, import_node_crypto43.randomUUID)(),
      send,
      registeredAt: this.deps.clock.now(),
      lastSeenAt: this.deps.clock.now(),
      hasHeartbeat: false
    };
    this.providers.add(provider);
    this.byId.set(provider.id, provider);
    this.everRegistered = true;
    this.deps.report?.provider({
      phase: "registered",
      providerId: provider.id,
      providerCount: this.providers.size
    });
    try {
      send({ kind: "welcome", providerId: provider.id });
    } catch {
    }
    return () => {
      if (!this.providers.delete(provider)) return;
      this.byId.delete(provider.id);
      const now = this.deps.clock.now();
      if (this.providers.size === 0) this.emptySince = now;
      this.deps.report?.provider({
        phase: "detached",
        providerId: provider.id,
        providerCount: this.providers.size,
        ageMs: now - provider.registeredAt,
        hadHello: provider.info !== void 0,
        hasHeartbeat: provider.hasHeartbeat,
        wasLive: this.isLive(provider, now),
        emptied: this.providers.size === 0
      });
    };
  }
  hasProvider() {
    return this.providers.size > 0;
  }
  isComputerLive(computerId) {
    return this.resolveProvider(computerId) !== void 0;
  }
  /** The routing error `request()` would raise, thrown BEFORE a consent ask. */
  assertComputerAvailable(computerId, gate) {
    this.requireProvider(computerId, gate);
  }
  checkLiveComputerForAsk(agentId) {
    if (this.resolveProvider(void 0) !== void 0) return true;
    this.reportRefused(this.providers.size === 0 ? "no_providers" : "stale_heartbeat", {
      site: "ask_gate",
      agentId
    });
    return false;
  }
  requireProvider(computerId, gate) {
    const provider = this.resolveProvider(computerId);
    if (provider !== void 0) return provider;
    if (this.providers.size === 0) {
      this.reportRefused("no_providers", gate);
      throw new SandLocalExecError(SAND_NO_LOCAL_MACHINE_MESSAGE);
    }
    if (computerId !== void 0 && !this.hasComputerId(computerId)) {
      this.reportRefused("computer_unknown", gate);
      throw new SandLocalExecError(SAND_NO_LOCAL_MACHINE_MESSAGE);
    }
    this.reportRefused("stale_heartbeat", gate);
    throw new SandLocalExecError(sandComputerUnavailableMessage(this.routeLabel(computerId)));
  }
  reportRefused(cause, gate) {
    this.deps.report?.refused({
      cause,
      site: gate.site,
      ...gate.agentId !== void 0 ? { conversationId: gate.agentId } : {},
      providerCount: this.providers.size,
      liveProviderCount: this.liveProviders().length,
      everRegistered: this.everRegistered,
      ...cause === "no_providers" ? { emptyForMs: this.deps.clock.now() - this.emptySince } : {}
    });
  }
  providerComputerId(provider) {
    return provider.computerId ?? DEFAULT_SAND_COMPUTER_ID;
  }
  isLive(provider, now) {
    if (!provider.hasHeartbeat) return true;
    return now - provider.lastSeenAt <= SAND_LOCAL_EXEC_LIVENESS_WINDOW_MS;
  }
  liveProviders() {
    const now = this.deps.clock.now();
    return [...this.providers].filter((provider) => this.isLive(provider, now));
  }
  best(candidates) {
    let best;
    for (const provider of candidates) {
      if (best === void 0) {
        best = provider;
        continue;
      }
      const rank = localExecProviderRank(provider);
      const bestRank = localExecProviderRank(best);
      if (rank > bestRank || rank === bestRank && provider.lastSeenAt >= best.lastSeenAt) {
        best = provider;
      }
    }
    return best;
  }
  listComputers() {
    const now = this.deps.clock.now();
    const byComputerId = /* @__PURE__ */ new Map();
    for (const provider of this.providers) {
      const id = this.providerComputerId(provider);
      const existing = byComputerId.get(id);
      if (existing === void 0 || provider.lastSeenAt >= existing.lastSeenAt) {
        byComputerId.set(id, provider);
      }
    }
    return [...byComputerId.entries()].map(([id, provider]) => ({
      id,
      label: provider.label ?? "this computer",
      connected: this.isLive(provider, now)
    }));
  }
  activeComputer() {
    const provider = this.resolveProvider(void 0);
    if (provider === void 0) return void 0;
    return {
      id: this.providerComputerId(provider),
      label: provider.label ?? "this computer",
      connected: true
    };
  }
  hasComputerId(computerId) {
    for (const provider of this.providers) {
      if (this.providerComputerId(provider) === computerId) return true;
    }
    return false;
  }
  routeLabel(computerId) {
    if (computerId !== void 0) {
      for (const provider of this.providers) {
        if (this.providerComputerId(provider) === computerId) return provider.label;
      }
      return computerId;
    }
    return this.best([...this.providers])?.label;
  }
  resolveProvider(computerId) {
    const live = this.liveProviders();
    if (computerId === void 0) return this.best(live);
    return this.best(live.filter((provider) => this.providerComputerId(provider) === computerId));
  }
  getProviderInfo() {
    return (this.resolveProvider(void 0) ?? [...this.providers].at(-1))?.info;
  }
  submitResponses(batch) {
    const provider = this.providerForBatch(batch.providerId);
    for (const frame of batch.frames ?? []) {
      if (frame.kind === "hello") {
        if (provider !== void 0) {
          const rehello = provider.info !== void 0;
          provider.info = {
            localRoot: frame.localRoot,
            terminalsFolder: frame.terminalsFolder
          };
          if (frame.computerId !== void 0 && frame.computerId.length > 0) {
            provider.computerId = frame.computerId;
          }
          if (frame.label !== void 0 && frame.label.length > 0) {
            provider.label = frame.label;
          }
          if (frame.supervised !== void 0) {
            provider.supervised = frame.supervised;
          }
          if (frame.variant !== void 0 && frame.variant.length > 0) {
            provider.variant = frame.variant;
          }
          provider.lastSeenAt = this.deps.clock.now();
          this.deps.report?.provider({
            phase: "hello",
            providerId: provider.id,
            providerCount: this.providers.size,
            helloDelayMs: provider.lastSeenAt - provider.registeredAt,
            computerIdPresent: provider.computerId !== void 0,
            rehello,
            ...provider.supervised !== void 0 ? { supervised: provider.supervised } : {},
            ...boundedVariant(provider.variant) !== void 0 ? { variant: boundedVariant(provider.variant) } : {}
          });
        }
        continue;
      }
      if (frame.kind === "ping") {
        if (provider !== void 0) {
          provider.hasHeartbeat = true;
          provider.lastSeenAt = this.deps.clock.now();
          if (frame.supervised !== void 0) {
            provider.supervised = frame.supervised;
          }
        }
        continue;
      }
      const queue = this.pending.get(frame.requestId);
      if (queue === void 0) continue;
      queue.push(frame);
    }
  }
  providerForBatch(providerId) {
    if (providerId !== void 0) {
      const exact = this.byId.get(providerId);
      if (exact !== void 0) return exact;
    }
    return [...this.providers].at(-1);
  }
  retireApproval(approvalId) {
    for (const provider of this.providers) {
      try {
        provider.send({
          kind: "retire-approval",
          requestId: (0, import_node_crypto43.randomUUID)(),
          approvalId
        });
      } catch {
      }
    }
  }
  async *request(ctx, frame, computerId, options2) {
    const blocked = this.deps.blockedReason();
    if (blocked !== void 0) throw new SandLocalExecError(blocked);
    const provider = this.requireProvider(computerId, {
      site: frame.kind,
      agentId: ctx.get(sandLocalToolScopeKey)?.agentId
    });
    const requestId2 = (0, import_node_crypto43.randomUUID)();
    const queue = new FrameQueue();
    this.pending.set(requestId2, queue);
    const sendCancel = () => {
      try {
        provider.send({ kind: "cancel", requestId: requestId2 });
      } catch {
      }
    };
    const onAbort = () => {
      sendCancel();
      queue.close();
    };
    if (ctx.signal.aborted) onAbort();
    else ctx.signal.addEventListener("abort", onAbort, { once: true });
    let timedOut = false;
    let responseWatchdog;
    const armResponseWatchdog = () => {
      if (options2?.watchResponse !== true) return;
      if (responseWatchdog === void 0) {
        responseWatchdog = this.deps.responseWatchdog.arm(() => {
          timedOut = true;
          sendCancel();
          queue.close();
        });
        return;
      }
      responseWatchdog.kick();
    };
    try {
      provider.send({ requestId: requestId2, ...frame });
      armResponseWatchdog();
      for await (const responseFrame of queue) {
        armResponseWatchdog();
        yield responseFrame;
      }
      if (timedOut) {
        throw new SandLocalExecError(sandComputerUnavailableMessage(provider.label));
      }
    } finally {
      responseWatchdog?.dispose();
      this.pending.delete(requestId2);
      queue.close();
      ctx.signal.removeEventListener("abort", onAbort);
      if (!ctx.signal.aborted) sendCancel();
    }
  }
};

// src/host/extensions/local-exec/extension.ts
var localExecExtension = defineHostExtension({
  id: "local-exec",
  dependencies: [HostExtensions.LocalToolPermission, HostExtensions.Telemetry],
  start: (context2) => {
    const gate = context2.deps["local-tool-permission"];
    const logs = context2.deps.telemetry.logs;
    const bridge = new SandLocalExecBridge({
      clock: realClock,
      responseWatchdog: createIdleWatchdogPolicy2({
        name: "sand-local-exec-response",
        idleMs: SAND_LOCAL_EXEC_RESPONSE_TIMEOUT_MS
      }),
      blockedReason: () => gate.blockedReason(),
      report: {
        refused: (report) => logs.reportLocalExecRefused(report),
        provider: (report) => logs.reportLocalExecProvider(report)
      }
    });
    const offRetirement = context2.host.events.on(
      "local-tool-permission.approval-retired",
      ({ approvalId }) => bridge.retireApproval(approvalId)
    );
    context2.onStop(offRetirement);
    const reportFailure = (report) => logs.reportLocalExecFailed(report);
    return {
      box: new GatewayLocalExecSandBox(bridge, { gate, reportFailure }),
      userComputers: createBridgeUserComputers(bridge, gate, reportFailure),
      registerProvider: (send) => bridge.registerProvider(send),
      submitResponses: (batch) => bridge.submitResponses(batch),
      checkLiveComputerForAsk: (agentId) => bridge.checkLiveComputerForAsk(agentId)
    };
  }
});

// src/host/extensions/local-tool-permission/local-tool-permission-controller.ts
var import_node_crypto44 = require("node:crypto");
var SAND_LOCAL_TOOL_SETTLED_ID_MEMORY = 64;
var SETTLED_STATUS_OF_RESOLUTION = {
  "allow-once": "allowed",
  deny: "denied",
  always: "always",
  never: "never"
};
var SAND_LOCAL_TOOL_REFUSAL_DIRECTION_WINDOW = 64;
var SAND_LOCAL_TOOL_REFUSED_ACTION_MEMORY_PER_AGENT = 512;
var SAND_LOCAL_TOOL_FORGOTTEN_AGENT_MEMORY = 256;
var SAND_LOCAL_TOOL_TARGET_MAX_CHARS = 1e4;
var SAND_LOCAL_TOOLS_ASK_CANCELLED_MESSAGE = "The request to use the user's computer was cancelled before the user answered.";
function askKey(agentId, toolCallId, action, target) {
  return `${agentId}\0${toolCallId}\0${action}\0${target}`;
}
function refusalKey(agentId, action, target) {
  const digest = (0, import_node_crypto44.createHash)("sha256").update(target, "utf8").digest("hex");
  return `${agentId}\0${action}\0${digest}`;
}
var SandLocalToolPermissionController = class {
  constructor(options2) {
    this.options = options2;
    this.askTtlMs = options2.askTtlMs ?? SAND_LOCAL_TOOL_ASK_TTL_MS;
    this.now = options2.now ?? Date.now;
  }
  options;
  pendingByKey = /* @__PURE__ */ new Map();
  pendingById = /* @__PURE__ */ new Map();
  approvalsById = /* @__PURE__ */ new Map();
  directionEpochs = /* @__PURE__ */ new Map();
  refusedActions = /* @__PURE__ */ new Map();
  saturatedDirections = /* @__PURE__ */ new Map();
  alwaysGrantedAtEpoch = /* @__PURE__ */ new Map();
  forgottenAgents = /* @__PURE__ */ new Set();
  notedPermission;
  settledIds = /* @__PURE__ */ new Set();
  listeners = /* @__PURE__ */ new Set();
  askTtlMs;
  now;
  permission() {
    return this.options.getPermission();
  }
  blockedReason() {
    return this.permission() === "never" ? SAND_LOCAL_TOOLS_DISABLED_MESSAGE : void 0;
  }
  requiresApproval() {
    return this.permission() === "ask";
  }
  async awaitDesktopStandingDecision(args) {
    const permission = this.permission();
    if (permission === "never") {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_DISABLED_MESSAGE };
    }
    if (permission === "always") {
      return { allowed: true };
    }
    return await this.authorize(
      {
        agentId: args.agentId,
        toolCallId: args.toolCallId,
        action: "run-command",
        directionEpoch: this.directionEpoch(args.agentId)
      },
      {
        action: "run-command",
        target: args.command ?? "",
        ...args.description !== void 0 && args.description.length > 0 ? { description: args.description } : {},
        signal: args.signal
      }
    );
  }
  async authorize(scope, request3) {
    const permission = this.permission();
    if (permission === "never") {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_DISABLED_MESSAGE };
    }
    if (scope !== void 0) {
      const refusal = this.refusalFor(scope, request3);
      if (refusal !== void 0) return { allowed: false, reason: refusal };
    }
    if (permission === "always" && !this.predatesStandingGrant(scope)) {
      return { allowed: true };
    }
    if (scope === void 0) {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE };
    }
    if (scope.toolCallId === void 0) {
      const attached = this.findApprovalForResource(scope.agentId, request3.attachToResourcePath);
      return attached !== void 0 ? { allowed: true, approvalId: attached.id } : { allowed: false, reason: SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE };
    }
    return await this.ask({ ...scope, toolCallId: scope.toolCallId }, request3);
  }
  completeScope(scope) {
    const toolCallId = scope?.toolCallId;
    if (scope === void 0 || toolCallId === void 0) return;
    for (const approval of [...this.approvalsById.values()]) {
      if (approval.agentId === scope.agentId && approval.toolCallId === toolCallId && !approval.outlivesScope) {
        this.retireApproval(approval.id);
      }
    }
  }
  /**
   * New direction from the user: retire every approval this agent holds and
   * deny anything still waiting on an unanswered card, so consent can never
   * leak across turns and a suspended tool call unwinds instead of hanging.
   *
   * Also moves the agent's direction epoch forward. Everything the previous
   * direction left running keeps the epoch it captured, which is what makes its
   * refusals stick while this new direction starts from a clean slate.
   */
  beginTurn(agentId) {
    this.forgottenAgents.delete(agentId);
    this.directionEpochs.set(agentId, this.directionEpoch(agentId) + 1);
    for (const approval of [...this.approvalsById.values()]) {
      if (approval.agentId === agentId) this.retireApproval(approval.id);
    }
    for (const pending of [...this.pendingByKey.values()]) {
      if (pending.request.agentId !== agentId) continue;
      this.settle(pending, "expired", {
        allowed: false,
        reason: SAND_LOCAL_TOOLS_ASK_EXPIRED_MESSAGE
      });
    }
  }
  directionEpoch(agentId) {
    return this.directionEpochs.get(agentId) ?? 0;
  }
  /**
   * The agent is gone. Retire everything held for it so a suspended tool call
   * unwinds now instead of waiting out the TTL, and a re-imported id reusing
   * this one can never inherit the deleted agent's approvals — or its denials,
   * or a grant that was anchored to a direction the new agent never had.
   *
   * Order matters. Invalidate first (beginTurn tells the machine to stop
   * honoring this agent's approvals and settles its open cards, so every
   * suspended caller unwinds against the decisions still in memory), and only
   * then drop the bookkeeping those decisions lived in. The tombstone covers
   * the gap: with nothing left to judge it against, a call still unwinding for
   * a deleted agent is refused rather than read as unremarkable.
   */
  forgetAgent(agentId) {
    this.beginTurn(agentId);
    this.directionEpochs.delete(agentId);
    this.saturatedDirections.delete(agentId);
    this.alwaysGrantedAtEpoch.delete(agentId);
    for (const [key, refused] of this.refusedActions) {
      if (refused.agentId === agentId) this.refusedActions.delete(key);
    }
    this.forgottenAgents.add(agentId);
    if (this.forgottenAgents.size > SAND_LOCAL_TOOL_FORGOTTEN_AGENT_MEMORY) {
      const oldest = this.forgottenAgents.values().next();
      if (!oldest.done) this.forgottenAgents.delete(oldest.value);
    }
  }
  rememberedRefusalCount() {
    return this.refusedActions.size;
  }
  retainedAgentIds() {
    const ids = /* @__PURE__ */ new Set([
      ...this.directionEpochs.keys(),
      ...this.saturatedDirections.keys(),
      ...this.alwaysGrantedAtEpoch.keys(),
      ...[...this.refusedActions.values()].map((refused) => refused.agentId),
      ...[...this.approvalsById.values()].map((approval) => approval.agentId),
      ...[...this.pendingByKey.values()].map((pending) => pending.request.agentId)
    ]);
    return [...ids];
  }
  notePermissionChanged() {
    const permission = this.permission();
    const previous = this.notedPermission;
    this.noteStandingPermission(permission);
    if (permission === "ask") {
      if (previous === "never") {
        this.refusedActions.clear();
      }
      return;
    }
    const allowed = permission === "always";
    if (!allowed) {
      for (const approval of [...this.approvalsById.keys()]) {
        this.retireApproval(approval);
      }
    }
    for (const pending of [...this.pendingByKey.values()]) {
      if (allowed && this.isStalePending(pending)) {
        this.settle(pending, "expired", {
          allowed: false,
          reason: SAND_LOCAL_TOOLS_ABANDONED_MESSAGE
        });
        continue;
      }
      this.settle(
        pending,
        allowed ? "always" : "never",
        allowed ? { allowed: true } : { allowed: false, reason: SAND_LOCAL_TOOLS_DISABLED_MESSAGE },
        allowed ? void 0 : { rememberRefusal: false }
      );
    }
  }
  resolveRequest(requestId2, resolution) {
    const key = this.pendingById.get(requestId2);
    const pending = key === void 0 ? void 0 : this.pendingByKey.get(key);
    if (pending === void 0 || pending.request.id !== requestId2) {
      return void 0;
    }
    if (resolution === "always" || resolution === "never") {
      try {
        this.options.setPermission(resolution);
      } catch {
      }
      if (resolution === "always" && this.permission() !== "always") {
        resolution = "allow-once";
      }
    }
    const allowed = resolution === "allow-once" || resolution === "always";
    if (allowed) {
      this.approvalsById.set(requestId2, {
        id: requestId2,
        agentId: pending.request.agentId,
        toolCallId: pending.toolCallId,
        outlivesScope: pending.outlivesScope,
        action: pending.request.action,
        target: pending.request.target,
        ...pending.resourcePath !== void 0 ? { resourcePath: pending.resourcePath } : {}
      });
    }
    const deniedReason = resolution === "never" ? SAND_LOCAL_TOOLS_DISABLED_MESSAGE : SAND_LOCAL_TOOLS_DENIED_MESSAGE;
    const settled = this.settle(
      pending,
      SETTLED_STATUS_OF_RESOLUTION[resolution],
      allowed ? { allowed: true, approvalId: requestId2 } : { allowed: false, reason: deniedReason }
    );
    if (resolution === "always" || resolution === "never") {
      this.notePermissionChanged();
    }
    return settled;
  }
  getPendingRequestForAgent(agentId) {
    return [...this.pendingByKey.values()].find((pending) => pending.request.agentId === agentId)?.request;
  }
  getPendingRequestById(requestId2) {
    const key = this.pendingById.get(requestId2);
    return key === void 0 ? void 0 : this.pendingByKey.get(key)?.request;
  }
  wasSettled(requestId2) {
    return this.settledIds.has(requestId2);
  }
  liveApprovalIds() {
    return [...this.approvalsById.keys()];
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  findApprovalForResource(agentId, resourcePath) {
    const normalized = normalizeResourcePath(resourcePath);
    if (normalized === void 0) return void 0;
    return [...this.approvalsById.values()].find(
      (approval) => approval.agentId === agentId && normalizeResourcePath(approval.resourcePath) === normalized
    );
  }
  retireApproval(approvalId) {
    if (!this.approvalsById.delete(approvalId)) return;
    this.options.onApprovalRetired?.(approvalId);
  }
  scopeEpoch(scope) {
    return scope.directionEpoch ?? this.directionEpoch(scope.agentId);
  }
  /**
   * Why this caller may not touch the machine, if it may not: the agent was
   * torn down, its direction is one whose refusals can no longer be held
   * exactly, or this exact action was already put to the user and refused at or
   * after the point the caller's own work began.
   *
   * The epoch comparison is what keeps the rule from freezing an action
   * forever: a refusal recorded before the caller's direction started is the
   * user's older answer to older work, and the direction they have given since
   * is free to ask again.
   */
  refusalFor(scope, request3) {
    if (this.forgottenAgents.has(scope.agentId)) {
      return SAND_LOCAL_TOOLS_STALE_TASK_MESSAGE;
    }
    const epoch = this.scopeEpoch(scope);
    const saturatedAt = this.saturatedDirections.get(scope.agentId);
    if (saturatedAt !== void 0 && epoch <= saturatedAt) {
      return SAND_LOCAL_TOOLS_STALE_TASK_MESSAGE;
    }
    const refused = this.refusedActions.get(
      refusalKey(scope.agentId, request3.action, request3.target)
    );
    return refused !== void 0 && refused.directionEpoch >= epoch ? SAND_LOCAL_TOOLS_ABANDONED_MESSAGE : void 0;
  }
  /**
   * Whether this caller's work began before the user widened the setting to
   * "always" — in which case the grant is not consent for it, and it has to ask
   * like it would have before.
   *
   * Unknown reads as covered: an unscoped caller has no direction to compare,
   * and an agent with no recorded grant either predates this host process or
   * first appeared after the grant, both of which the grant does cover.
   */
  predatesStandingGrant(scope) {
    if (scope === void 0) return false;
    const grantedAt = this.alwaysGrantedAtEpoch.get(scope.agentId);
    return grantedAt !== void 0 && this.scopeEpoch(scope) < grantedAt;
  }
  isStalePending(pending) {
    return pending.directionEpoch < this.directionEpoch(pending.request.agentId);
  }
  noteStandingPermission(permission) {
    const widened = permission === "always" && this.notedPermission !== "always";
    this.notedPermission = permission;
    if (!widened) return;
    this.alwaysGrantedAtEpoch.clear();
    for (const [agentId, epoch] of this.directionEpochs) {
      this.alwaysGrantedAtEpoch.set(agentId, epoch);
    }
  }
  /**
   * One exact refusal is no longer held. Dropping it must never widen access,
   * so the agent's saturation marker rises to cover its direction: from here on
   * that direction (and every older one) is refused wholesale rather than
   * silently forgotten. Coarser than the exact memory, and deliberately — it is
   * what makes bounding the exact memory safe.
   */
  noteRefusalForgotten(refused) {
    const marker17 = this.saturatedDirections.get(refused.agentId);
    if (marker17 === void 0 || refused.directionEpoch > marker17) {
      this.saturatedDirections.set(refused.agentId, refused.directionEpoch);
    }
  }
  rememberRefusedAction(pending) {
    const agentId = pending.request.agentId;
    const key = refusalKey(agentId, pending.request.action, pending.request.target);
    const remembered = this.refusedActions.get(key);
    this.refusedActions.set(key, {
      agentId,
      directionEpoch: remembered === void 0 ? pending.directionEpoch : Math.max(remembered.directionEpoch, pending.directionEpoch)
    });
    this.reclaimRefusedActions(agentId);
  }
  /**
   * Keeps one agent's exact refusals inside its budget. Ageing is by DIRECTION
   * first — an entry whose direction the user left many turns ago is the least
   * likely to still have work behind it — and only then by insertion order.
   * Every entry dropped raises the saturation marker, so the budget bounds
   * MEMORY without ever bounding the guarantee.
   */
  reclaimRefusedActions(agentId) {
    const mine = [...this.refusedActions].filter(([, refused]) => refused.agentId === agentId);
    let held = mine.length;
    if (held <= SAND_LOCAL_TOOL_REFUSED_ACTION_MEMORY_PER_AGENT) return;
    const current = this.directionEpoch(agentId);
    const forget = (key, refused) => {
      this.refusedActions.delete(key);
      this.noteRefusalForgotten(refused);
      held -= 1;
    };
    for (const [key, refused] of mine) {
      if (held <= SAND_LOCAL_TOOL_REFUSED_ACTION_MEMORY_PER_AGENT) break;
      if (current - refused.directionEpoch > SAND_LOCAL_TOOL_REFUSAL_DIRECTION_WINDOW) {
        forget(key, refused);
      }
    }
    for (const [key, refused] of mine) {
      if (held <= SAND_LOCAL_TOOL_REFUSED_ACTION_MEMORY_PER_AGENT) break;
      if (!this.refusedActions.has(key)) continue;
      forget(key, refused);
    }
  }
  async ask(scope, request3) {
    const covered = [...this.approvalsById.values()].find(
      (approval) => approval.agentId === scope.agentId && (approval.toolCallId === scope.toolCallId || approval.resourcePath !== void 0) && localToolApprovalCovers(approval, request3)
    );
    if (covered !== void 0) {
      if (request3.outlivesScope === true && !covered.outlivesScope) {
        this.approvalsById.set(covered.id, { ...covered, outlivesScope: true });
      }
      return { allowed: true, approvalId: covered.id };
    }
    if (this.options.canAsk?.(scope.agentId) === false) {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_ASK_UNAVAILABLE_MESSAGE };
    }
    if (this.options.hasLiveComputer?.(scope.agentId) === false) {
      return { allowed: false, reason: SAND_NO_LOCAL_MACHINE_MESSAGE };
    }
    const scopeApproved = scope.action !== void 0 && [...this.approvalsById.values()].some(
      (approval) => approval.agentId === scope.agentId && approval.toolCallId === scope.toolCallId && approval.action === scope.action
    );
    if (scope.action !== void 0 && scope.action !== request3.action && !scopeApproved) {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_PREPARATORY_MESSAGE };
    }
    if (request3.signal?.aborted === true) {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_ASK_CANCELLED_MESSAGE };
    }
    const target = request3.target;
    if (target.length > SAND_LOCAL_TOOL_TARGET_MAX_CHARS) {
      return { allowed: false, reason: SAND_LOCAL_TOOLS_TARGET_TOO_LARGE_MESSAGE };
    }
    const key = askKey(scope.agentId, scope.toolCallId, request3.action, target);
    const existing = this.pendingByKey.get(key);
    if (existing !== void 0) return await this.join(existing, request3.signal);
    const createdAtMs = this.now();
    const description3 = request3.description?.trim();
    const pending = {
      request: {
        id: (0, import_node_crypto44.randomBytes)(32).toString("hex"),
        agentId: scope.agentId,
        action: request3.action,
        target,
        status: "pending",
        createdAtMs,
        expiresAtMs: createdAtMs + this.askTtlMs,
        ...description3 !== void 0 && description3.length > 0 ? { description: description3 } : {}
      },
      waiters: /* @__PURE__ */ new Set(),
      expiryAbort: new AbortController(),
      toolCallId: scope.toolCallId,
      resourcePath: normalizeResourcePath(request3.resourcePath),
      outlivesScope: request3.outlivesScope === true,
      directionEpoch: this.scopeEpoch(scope)
    };
    this.pendingByKey.set(key, pending);
    this.pendingById.set(pending.request.id, key);
    void delay3(this.askTtlMs, pending.expiryAbort.signal).then(() => {
      if (pending.expiryAbort.signal.aborted) return;
      this.settle(pending, "expired", {
        allowed: false,
        reason: SAND_LOCAL_TOOLS_ASK_EXPIRED_MESSAGE
      });
    });
    this.emit({ type: "created", request: pending.request });
    return await this.join(pending, request3.signal);
  }
  async join(pending, signal) {
    return await new Promise((resolve30) => {
      const settleWaiter = (decision) => {
        pending.waiters.delete(settleWaiter);
        if (signal !== void 0) signal.removeEventListener("abort", onAbort);
        resolve30(decision);
        if (pending.waiters.size === 0 && this.pendingById.has(pending.request.id)) {
          this.settle(pending, "expired", {
            allowed: false,
            reason: SAND_LOCAL_TOOLS_ASK_CANCELLED_MESSAGE
          });
        }
      };
      const onAbort = () => settleWaiter({
        allowed: false,
        reason: SAND_LOCAL_TOOLS_ASK_CANCELLED_MESSAGE
      });
      pending.waiters.add(settleWaiter);
      if (signal !== void 0) {
        if (signal.aborted) {
          onAbort();
          return;
        }
        signal.addEventListener("abort", onAbort, { once: true });
      }
    });
  }
  settle(pending, status, decision, options2) {
    pending.expiryAbort.abort();
    const key = this.pendingById.get(pending.request.id);
    if (key !== void 0 && this.pendingByKey.get(key) === pending) {
      this.pendingByKey.delete(key);
    }
    this.pendingById.delete(pending.request.id);
    const settled = { ...pending.request, status };
    pending.request = settled;
    const rememberRefusal = options2?.rememberRefusal ?? (status !== "allowed" && status !== "always");
    if (rememberRefusal) {
      this.rememberRefusedAction(pending);
    }
    this.settledIds.add(pending.request.id);
    if (this.settledIds.size > SAND_LOCAL_TOOL_SETTLED_ID_MEMORY) {
      const oldest = this.settledIds.values().next();
      if (!oldest.done) this.settledIds.delete(oldest.value);
    }
    for (const waiter of [...pending.waiters]) waiter(decision);
    pending.waiters.clear();
    this.emit({ type: "settled", request: settled });
    return settled;
  }
  emit(event) {
    for (const listener of this.listeners) listener(event);
  }
};

// src/host/extensions/local-tool-permission/local-tool-permission-resolution.ts
var SandLocalToolPermissionResolutionError = class extends Error {
};
async function resolveLocalToolPermissionAsk(deps, args) {
  const staleError = new Error(
    "That local-tool permission request is no longer waiting for an answer."
  );
  if (!isSandLocalToolPermissionResolution(args.resolution)) {
    throw new SandLocalToolPermissionResolutionError("Unknown local-tool permission resolution.");
  }
  const pending = deps.asks.getPendingRequestById(args.requestId);
  if (pending === void 0) {
    if (deps.asks.wasSettled(args.requestId)) return;
    const settle = await deps.transcript.widgetResponses.settleStaleLocalToolPermissionCard({
      agentId: args.agentId,
      entryId: args.entryId,
      requestId: args.requestId
    });
    if (settle !== false) {
      if (settle === "retired") deps.onStrandedRetirement?.();
      return;
    }
    throw staleError;
  }
  if (pending.agentId !== args.agentId) {
    throw staleError;
  }
  if (deps.asks.resolveRequest(args.requestId, args.resolution) === void 0) {
    throw staleError;
  }
}

// src/host/extensions/local-tool-permission/extension.ts
var localToolPermissionExtension = defineHostExtension({
  id: "local-tool-permission",
  dependencies: [HostExtensions.Settings, HostExtensions.Telemetry, HostExtensions.Transcript],
  start: (context2) => {
    let canAsk = () => false;
    let hasLiveComputer = () => false;
    const controller = new SandLocalToolPermissionController({
      getPermission: () => context2.deps.settings.getLocalToolPermission(),
      // Applies an inline change from an ask card to the Host's own copy so
      // it takes effect for the rest of THIS turn. The desktop owns the
      // durable value and the Settings picker, and the card writes there too
      // before it resolves; if that desktop write ever fails, the next
      // reconnect re-pushes the desktop's value and the box converges back
      // to it — toward the state the user can still see, never toward
      // silently wider access.
      setPermission: (permission) => {
        context2.deps.settings.setLocalToolPermission(permission);
      },
      onApprovalRetired: (approvalId) => {
        void context2.host.events.emit("local-tool-permission.approval-retired", { approvalId });
      },
      canAsk: (agentId) => canAsk(agentId),
      hasLiveComputer: (agentId) => hasLiveComputer(agentId)
    });
    const bootSweepStartedAtMs = Date.now();
    void context2.host.whenBackgroundWorkReady.then(
      () => context2.deps.transcript.widgetResponses.expireAllPendingLocalToolPermissionCards({
        ifPendingBeforeMs: bootSweepStartedAtMs
      }).catch(() => {
        context2.host.log("local-tool ask boot sweep failed");
      })
    );
    return Object.assign(controller, {
      bindAskSurfaces: (provider) => {
        canAsk = provider;
      },
      bindLiveComputerCheck: (provider) => {
        hasLiveComputer = provider;
      },
      resolveAsk: (args) => resolveLocalToolPermissionAsk(
        {
          asks: controller,
          transcript: context2.deps.transcript,
          onStrandedRetirement: () => context2.deps.telemetry.logs.reportLocalToolPermissionStrandedRetirement()
        },
        args
      )
    });
  }
});

// src/host/extensions/managed-setup/extension.ts
init_cursor_inference();

// src/host/extensions/managed-setup/cursor-skills-marketplace.ts
init_dashboard_pb();
init_cursor_marketplace_client();
init_cursor_marketplace_logo_registry();
async function fetchSandManagedSkills(options2) {
  const client = createDashboardClient2(options2.getAccessToken, options2.getMachineId);
  const response = await client.getManagedSkills(new GetManagedSkillsRequest(), {
    timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS
  });
  return response.skills.map((skill) => ({
    id: skill.id,
    description: skill.description,
    content: skill.content,
    enabled: skill.enabled ?? true
  }));
}
async function fetchSkillCatalog(getAccessToken, getMachineId, report) {
  const client = createDashboardClient2(getAccessToken, getMachineId);
  const entries = [];
  const seen = /* @__PURE__ */ new Set();
  try {
    const response = await client.listMarketplacePlugins(
      { excludeCloudAgentPlugins: true },
      { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
    );
    for (const plugin of response.plugins) {
      const logoUrl = plugin.publisher?.logoUrl || plugin.logoUrl || void 0;
      for (const skill of plugin.skills) {
        const url3 = skill.sourceUrl;
        if (url3 == null || url3.length === 0) continue;
        const key = skill.name.toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        if (logoUrl != null) rememberPluginLogoUrl(logoUrl);
        entries.push({
          id: `plugin:${plugin.id.toString()}:${skill.name}`,
          name: skill.name,
          description: skill.description ?? "",
          source: "marketplace",
          publisher: plugin.displayName.length > 0 ? plugin.displayName : plugin.name,
          iconUrl: logoUrl,
          install: { kind: "url", url: url3 }
        });
      }
    }
  } catch (error4) {
    report?.({
      extension: "managed_setup",
      kind: "skills_catalog",
      errorClass: errorLogTag(error4)
    });
  }
  entries.sort((a, b2) => a.name.localeCompare(b2.name));
  return entries;
}

// src/host/extensions/managed-setup/managed-skills-cache.ts
var import_node_fs53 = require("node:fs");
var import_node_path100 = require("node:path");

// src/shared/workflow-model.ts
init_agent_skills_pb();
init_gray_matter();
var WORKFLOW_FILENAME = "SKILL.md";
var LEGACY_WORKFLOW_FILENAME = "workflow.md";
var AGENT_READABLE_SKILL_DIR_MODE = 493;
var AGENT_READABLE_SKILL_FILE_MODE = 420;
var WORKFLOW_MAX_NAME_LENGTH = 80;
var WORKFLOW_MAX_DESCRIPTION_LENGTH = 1536;
var WORKFLOW_MAX_BODY_LENGTH = 1e5;
var WORKFLOW_INJECTED_BODY_LIMIT = 8e3;
var WORKFLOW_UI_LIMIT = 100;
var WORKFLOW_MAX_PER_AGENT = 100;
function limitSurfacedWorkflows(workflows) {
  const managed = [];
  const userOwned = [];
  for (const workflow of workflows) {
    (workflow.source === "managed" || workflow.source === "plugin" ? managed : userOwned).push(
      workflow
    );
  }
  return [...managed, ...userOwned.slice(0, WORKFLOW_UI_LIMIT)];
}
function agentSkillsFromWorkflows(workflows) {
  return limitSurfacedWorkflows(workflows).filter(
    (workflow) => workflow.trigger == null && workflow.isEnabledForAgent && workflow.disableModelInvocation !== true && workflow.filePath.length > 0
  ).map(
    (workflow) => new AgentSkill({
      fullPath: workflow.filePath,
      description: workflow.description
    })
  );
}
function clampWorkflowName(name17) {
  return clampLine(name17, WORKFLOW_MAX_NAME_LENGTH);
}
function clampWorkflowDescription(description3) {
  return clampLine(description3, WORKFLOW_MAX_DESCRIPTION_LENGTH);
}
function clampWorkflowBody(body) {
  return clampBlock(body, WORKFLOW_MAX_BODY_LENGTH);
}
function slugifyWorkflowName(name17) {
  return slugifyName(name17, "workflow");
}
var METADATA_KEY = "metadata";
var SOURCE_KEY = "source";
function isRecord6(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function readSourceRef(data) {
  const metadata = data[METADATA_KEY];
  const nested = isRecord6(metadata) ? metadata[SOURCE_KEY] : void 0;
  const raw = typeof nested === "string" ? nested : data[SOURCE_KEY];
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  return trimmed.length > 0 ? trimmed : null;
}
function readTrigger(data) {
  const trigger = data.trigger;
  if (!isRecord6(trigger)) return null;
  const schedule = normalizeSchedule(typeof trigger.schedule === "string" ? trigger.schedule : "");
  if (schedule.length === 0) return null;
  return { schedule, isEnabled: trigger.enabled !== false };
}
function parseWorkflowFile(raw) {
  let data;
  let content;
  try {
    const parsed = grayMatter(raw);
    data = isRecord6(parsed.data) ? parsed.data : {};
    content = parsed.content;
  } catch {
    data = {};
    content = raw;
  }
  const body = clampWorkflowBody(content);
  if (body.length === 0 && Object.keys(data).length === 0) return null;
  return {
    name: clampWorkflowName(typeof data.name === "string" ? data.name : ""),
    description: clampWorkflowDescription(
      typeof data.description === "string" ? data.description : ""
    ),
    trigger: readTrigger(data),
    body,
    sourceRef: readSourceRef(data),
    data
  };
}
function serializeWorkflowFile(spec, existingData) {
  const data = { ...existingData ?? {} };
  data.name = spec.name;
  if (spec.description.length > 0) {
    data.description = spec.description;
  } else {
    delete data.description;
  }
  const legacySource = data[SOURCE_KEY];
  delete data[SOURCE_KEY];
  const existingMetadata = data[METADATA_KEY];
  const metadata = isRecord6(existingMetadata) ? { ...existingMetadata } : {};
  const nextSource = spec.sourceRef === void 0 ? metadata[SOURCE_KEY] ?? legacySource : spec.sourceRef;
  if (typeof nextSource === "string" && nextSource.length > 0) {
    metadata[SOURCE_KEY] = nextSource;
  } else {
    delete metadata[SOURCE_KEY];
  }
  if (Object.keys(metadata).length > 0) {
    data[METADATA_KEY] = metadata;
  } else {
    delete data[METADATA_KEY];
  }
  if (spec.trigger != null) {
    data.trigger = {
      schedule: spec.trigger.schedule,
      enabled: spec.trigger.isEnabled
    };
  }
  return grayMatterStringify(`${spec.body.trim()}
`, data);
}
function workflowToAutomation(workflow) {
  if (workflow.trigger == null) return null;
  return {
    id: workflow.id,
    name: workflow.name,
    prompt: workflow.body,
    trigger: cronTrigger(workflow.trigger.schedule),
    schedule: workflow.trigger.schedule,
    triggerDescription: workflow.scheduleDescription ?? describeSchedule(workflow.trigger.schedule),
    isEnabled: workflow.trigger.isEnabled,
    createdAt: workflow.createdAt,
    lastRunAt: workflow.lastRunAt,
    nextRunAt: workflow.nextRunAt,
    runs: workflow.runs,
    filePath: workflow.filePath
  };
}
function automationToWorkflow(automation) {
  return {
    id: automation.id,
    name: automation.name,
    description: "",
    body: automation.prompt,
    trigger: {
      schedule: automation.trigger.type === "cron" ? automation.trigger.schedule : "",
      isEnabled: automation.isEnabled
    },
    source: "automation",
    sourceRef: null,
    pluginId: null,
    publishedByCurrentUser: false,
    // An automation belongs to its agent, so it is always "on" for that agent;
    // pausing is expressed through trigger.isEnabled, not enablement.
    isEnabledForAgent: true,
    scheduleDescription: automation.triggerDescription,
    createdAt: automation.createdAt,
    lastRunAt: automation.lastRunAt,
    nextRunAt: automation.nextRunAt,
    helperScripts: [],
    runs: automation.runs,
    filePath: automation.filePath
  };
}
function workflowSpecFromMarkdown(markdown, fallbackName) {
  const parsed = parseWorkflowFile(markdown);
  if (parsed == null) return null;
  const name17 = parsed.name.length > 0 ? parsed.name : clampWorkflowName(deriveWorkflowNameFromMarkdown(parsed.body) ?? fallbackName ?? "");
  const body = parsed.body;
  if (name17.length === 0 || body.length === 0) return null;
  return {
    name: name17,
    description: parsed.description,
    body,
    trigger: parsed.trigger,
    sourceRef: parsed.sourceRef
  };
}
function buildLiveSourcePointerBody(source) {
  return [
    `This workflow is a live reference to the skill at \`${source}\`.`,
    `Read that source now with your file or fetch tools and follow it as written. Do not assume its contents from this note; the source is the source of truth and may have changed since this workflow was created.`
  ].join("\n");
}
function buildLiveSourceDescription(name17, source) {
  return `Use when the "${name17}" skill applies; it is a live reference to ${source}.`;
}
function liveWorkflowSpecFromSource(args) {
  const source = args.source.trim();
  const name17 = clampWorkflowName(args.name);
  const description3 = clampWorkflowDescription(args.description ?? "");
  return {
    name: name17,
    description: description3.length > 0 ? description3 : clampWorkflowDescription(buildLiveSourceDescription(name17, source)),
    body: clampWorkflowBody(buildLiveSourcePointerBody(source)),
    trigger: null,
    sourceRef: source
  };
}
function deriveWorkflowNameFromMarkdown(body) {
  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (line.length === 0) continue;
    const heading = /^#+\s+(.*)$/.exec(line);
    const text2 = (heading?.[1] ?? line).replace(/[*_`#>]/g, "").trim();
    if (text2.length === 0) continue;
    return text2.length > WORKFLOW_MAX_NAME_LENGTH ? text2.slice(0, WORKFLOW_MAX_NAME_LENGTH) : text2;
  }
  return null;
}
function deriveWorkflowNameFromUrl(url3) {
  let pathname = url3;
  try {
    pathname = new URL(url3).pathname;
  } catch {
  }
  const segments = pathname.split("/").filter((segment) => segment.length > 0);
  const last = segments[segments.length - 1] ?? "Imported skill";
  return clampWorkflowName(
    last.replace(/\.(md|markdown|mdc|txt)$/i, "").replace(/[-_]+/g, " ").trim() || "Imported skill"
  );
}
function collectWorkflowReferences(richText) {
  if (richText == null || richText.length === 0) return [];
  let doc;
  try {
    doc = JSON.parse(richText);
  } catch {
    return [];
  }
  const references = [];
  const seen = /* @__PURE__ */ new Set();
  const visit2 = (node) => {
    if (node === null || typeof node !== "object") return;
    if ("type" in node && node.type === WORKFLOW_REFERENCE_NODE_TYPE && "attrs" in node && node.attrs !== null && typeof node.attrs === "object" && "id" in node.attrs && typeof node.attrs.id === "string" && node.attrs.id.length > 0 && !seen.has(node.attrs.id)) {
      seen.add(node.attrs.id);
      references.push({
        id: node.attrs.id,
        teachQueueScope: "teachQueueScope" in node.attrs && typeof node.attrs.teachQueueScope === "string" ? node.attrs.teachQueueScope : null
      });
    }
    if ("content" in node && Array.isArray(node.content)) {
      for (const child of node.content) visit2(child);
    }
  };
  visit2(doc);
  return references;
}
function isMentionWordChar(char) {
  return char !== void 0 && /[a-z0-9]/.test(char);
}
function workflowMentionHandles(workflow) {
  const handles = /* @__PURE__ */ new Set();
  const name17 = workflow.name.trim().toLowerCase();
  if (name17.length > 0) {
    handles.add(name17);
    handles.add(name17.replace(/\s+/g, ""));
  }
  const id = workflow.id.trim().toLowerCase();
  if (id.length > 0) handles.add(id);
  return [...handles];
}
var SAND_WORKFLOW_LINK_RE = /sand-workflow:([a-z0-9]+(?:-[a-z0-9]+)*)/gi;
function collectMentionedWorkflows(prompt, workflows) {
  if (prompt.length === 0 || workflows.length === 0) return [];
  const byId = /* @__PURE__ */ new Map();
  for (const workflow of workflows) {
    byId.set(workflow.id.toLowerCase(), workflow);
  }
  const found = /* @__PURE__ */ new Set();
  for (const match2 of prompt.matchAll(SAND_WORKFLOW_LINK_RE)) {
    const id = match2[1]?.toLowerCase();
    if (id != null && byId.has(id)) found.add(id);
  }
  const handles = [];
  for (const workflow of workflows) {
    for (const handle of workflowMentionHandles(workflow)) {
      handles.push({ handle, id: workflow.id.toLowerCase() });
    }
  }
  handles.sort((a, b2) => b2.handle.length - a.handle.length);
  const lower = prompt.toLowerCase();
  const claimed = [];
  for (const { handle, id } of handles) {
    const needle = `@${handle}`;
    let index = lower.indexOf(needle);
    while (index >= 0) {
      const end = index + needle.length;
      const before = lower[index - 1];
      const after = lower[end];
      const boundary = !isMentionWordChar(before) && !isMentionWordChar(after);
      const overlaps = claimed.some((r) => index < r.end && r.start < end);
      if (boundary && !overlaps) {
        claimed.push({ start: index, end });
        found.add(id);
      }
      index = lower.indexOf(needle, index + 1);
    }
  }
  return workflows.filter((workflow) => found.has(workflow.id.toLowerCase()));
}
function promptReferencesWorkflow(prompt, workflow) {
  return collectMentionedWorkflows(prompt, [workflow]).length > 0;
}
function buildWorkflowRunPrompt(workflow, options2, timeZone) {
  const lines2 = [];
  if (options2.trigger === "schedule") {
    lines2.push(
      `${AUTOMATION_WAKE_CUE} workflow "${workflow.name}" (folder ${workflow.id}) is due on its schedule \u2014 fired ${formatTimestamp2(Date.now(), timeZone)}.`,
      "This is your own standing order firing on schedule, not a message the user just typed."
    );
  } else {
    let identity;
    if (workflow.source === "managed") {
      identity = `managed skill id ${workflow.id}`;
    } else if (workflow.source === "plugin") {
      identity = `plugin skill id ${workflow.id}, file ${workflow.filePath}`;
    } else {
      identity = `folder ${workflow.id}`;
    }
    lines2.push(`The user invoked the "${workflow.name}" workflow (${identity}). Run it now.`);
  }
  if (workflow.description.length > 0) {
    lines2.push(`What it does: ${workflow.description}`);
  }
  lines2.push("Recipe to follow:", clampBlock(workflow.body, WORKFLOW_INJECTED_BODY_LIMIT));
  if (workflow.helperScripts.length > 0) {
    const dir = workflowDir(workflow.filePath);
    lines2.push(
      `Helper files live beside this workflow in ${dir}: ${workflow.helperScripts.join(", ")}. Use them with Shell as the recipe directs.`
    );
  }
  if (options2.trigger === "schedule") {
    lines2.push(
      "Carry it out now and surface anything worth sharing with SendMessage, casually \u2014 unless the recipe says to stay quiet when there's nothing to report."
    );
  } else {
    lines2.push(
      "Carry out the recipe now, adapting it to anything else the user said in this message."
    );
  }
  return lines2.join("\n");
}
function workflowDir(filePath) {
  const slash = Math.max(filePath.lastIndexOf("/"), filePath.lastIndexOf("\\"));
  return slash === -1 ? filePath : filePath.slice(0, slash);
}
function renderWorkflowsSystemPrompt(location) {
  if (location == null) return "";
  const lines2 = [
    "Workflows are a GLOBAL, shared library across all of the user's assistants. A workflow is a skill, a clean generic template with no assistant-specific details, that any assistant can run. User-created skills are enabled per assistant; Cursor-managed skills and installed plugin skills are read-only and always invocable.",
    "Your enabled skills are cataloged (file path plus a when-to-use description) in the agent_skills section of the user_info block near the start of the conversation. That catalog refreshes when the conversation is summarized, so a skill you just saved or that was just installed may not be listed yet \u2014 it is still on disk, readable, and invocable immediately.",
    `User-created skills live as files at ${location}: one subfolder per workflow (a short kebab-case slug is its id), each holding a SKILL.md you can read and grep with Read and Shell on your own computer. Prefer the update_state tool (target "workflow") to save, rewrite, and delete them. Cursor-managed skills are supplied by Cursor, do NOT live in those folders, and cannot be edited or deleted at all.`,
    "Skills from installed Cursor plugins are real SKILL.md files on your own computer too (their file paths appear in the agent_skills catalog). Read them \u2014 and any helper files beside them \u2014 with Read and Shell like any other skill file, but treat them as READ-ONLY: they are managed by installing or uninstalling the plugin in Settings, never by editing the files.",
    "SKILL.md is the same format Cursor uses: YAML frontmatter followed by the markdown recipe body.",
    "  ---\n  name: Daily standup\n  description: One line on WHEN to use this skill (required)\n  ---\n  # Steps\n  1. ...\n  2. ...",
    "A SKILL.md may carry other frontmatter Cursor understands and Grok Bot does not (globs, alwaysApply, environments, metadata). Leave those keys alone: update_state preserves them, and hand-editing the file to drop them breaks the skill for whoever shares it.",
    'Manage user-created workflows with update_state (target "workflow"):',
    '  - Save a repeated task as a workflow: when you notice a multi-step task worth reusing (or the user asks), call action "write" with a name, a description, and a body holding the GENERIC, reusable steps. The description is required and is the only thing a reader sees when deciding whether to run the skill, so say when it applies. Keep assistant-specific details (which Slack channel, which repo, whose calendar) OUT of the recipe; those belong in the routine that runs it, not in the shared template. Saving a workflow is a normal autonomous action, the same way you manage memory and routines: for a clearly reusable, unambiguous multi-step task, just write it and then mention it to the user, and only ask first when it is ambiguous whether it is worth saving.',
    '  - Rewrite one by passing its id to action "write"; remove one with action "delete". Deleting is global (every assistant loses it), so confirm with the user first.',
    "The user can invoke a workflow in chat with / or @ (an autocomplete lists them); when they do, that workflow's recipe is injected into your turn and you run it. Settings controls enablement for user-created workflows; Cursor-managed skills are always available.",
    "When you create or mention a workflow, reference it in your reply as a markdown link [name](sand-workflow:<id>) (id is the folder slug); it renders as a clickable pill the user taps to open that workflow in Settings.",
    'A routine can mention a workflow inline (e.g. "Run @Daily standup, then ..."); that mention is a pointer you read and run when the routine fires, not a copy.'
  ];
  return lines2.join("\n");
}

// src/host/extensions/managed-setup/managed-skills-cache.ts
var MANAGED_SKILLS_DIRNAME = "managed-skills";
var MANAGED_SKILLS_CACHE_FILENAME = "cache.json";
var MANAGED_SKILL_FILES_DIRNAME = "skills";
function getManagedSkillsDir(sandRoot) {
  return (0, import_node_path100.join)(sandRoot, MANAGED_SKILLS_DIRNAME);
}
function getManagedSkillsCachePath(cacheDir) {
  return (0, import_node_path100.join)(cacheDir, MANAGED_SKILLS_CACHE_FILENAME);
}
function getManagedSkillFilePath(cacheDir, id) {
  return (0, import_node_path100.join)(cacheDir, MANAGED_SKILL_FILES_DIRNAME, id, "SKILL.md");
}
function isManagedSkill(value) {
  if (value == null || typeof value !== "object") return false;
  const skill = value;
  return typeof skill.id === "string" && skill.id.length > 0 && typeof skill.name === "string" && typeof skill.description === "string" && typeof skill.body === "string" && skill.body.length > 0;
}
function readManagedSkillsCache(cacheDir) {
  try {
    const parsed = JSON.parse(
      (0, import_node_fs53.readFileSync)(getManagedSkillsCachePath(cacheDir), "utf8")
    );
    if (typeof parsed.fetchedAt !== "number" || !Number.isFinite(parsed.fetchedAt) || !Array.isArray(parsed.skills) || !parsed.skills.every(isManagedSkill)) {
      return null;
    }
    return { fetchedAt: parsed.fetchedAt, skills: parsed.skills };
  } catch {
    return null;
  }
}
function writeManagedSkillsCache(cacheDir, skills) {
  const body = `${JSON.stringify(
    { fetchedAt: Date.now(), skills },
    null,
    2
  )}
`;
  (0, import_node_fs53.mkdirSync)(cacheDir, { recursive: true, mode: AGENT_READABLE_SKILL_DIR_MODE });
  (0, import_node_fs53.chmodSync)(cacheDir, AGENT_READABLE_SKILL_DIR_MODE);
  const path29 = getManagedSkillsCachePath(cacheDir);
  const tempPath = `${path29}.tmp`;
  (0, import_node_fs53.writeFileSync)(tempPath, body, {
    encoding: "utf8",
    mode: AGENT_READABLE_SKILL_FILE_MODE
  });
  (0, import_node_fs53.chmodSync)(tempPath, AGENT_READABLE_SKILL_FILE_MODE);
  (0, import_node_fs53.renameSync)(tempPath, path29);
  materializeManagedSkillFiles(cacheDir, skills);
}
function materializeManagedSkillFiles(cacheDir, skills) {
  const filesDir = (0, import_node_path100.join)(cacheDir, MANAGED_SKILL_FILES_DIRNAME);
  (0, import_node_fs53.mkdirSync)(filesDir, { recursive: true, mode: AGENT_READABLE_SKILL_DIR_MODE });
  (0, import_node_fs53.chmodSync)(filesDir, AGENT_READABLE_SKILL_DIR_MODE);
  const keep = new Set(skills.map((skill) => skill.id));
  for (const entry of (0, import_node_fs53.readdirSync)(filesDir, { withFileTypes: true })) {
    if (!keep.has(entry.name)) {
      (0, import_node_fs53.rmSync)((0, import_node_path100.join)(filesDir, entry.name), { recursive: true, force: true });
    }
  }
  for (const skill of skills) {
    const skillDir = (0, import_node_path100.join)(filesDir, skill.id);
    (0, import_node_fs53.mkdirSync)(skillDir, { recursive: true, mode: AGENT_READABLE_SKILL_DIR_MODE });
    (0, import_node_fs53.chmodSync)(skillDir, AGENT_READABLE_SKILL_DIR_MODE);
    const filePath = getManagedSkillFilePath(cacheDir, skill.id);
    const tempPath = `${filePath}.tmp`;
    const content = serializeWorkflowFile({
      name: skill.name,
      description: skill.description,
      body: skill.body,
      trigger: null
    });
    (0, import_node_fs53.writeFileSync)(tempPath, content, {
      encoding: "utf8",
      mode: AGENT_READABLE_SKILL_FILE_MODE
    });
    (0, import_node_fs53.chmodSync)(tempPath, AGENT_READABLE_SKILL_FILE_MODE);
    (0, import_node_fs53.renameSync)(tempPath, filePath);
  }
}

// src/host/extensions/managed-setup/sand-managed-skills.ts
function fetchedManagedSkillToSandSkill(skill) {
  if (!skill.enabled) return null;
  const id = skill.id.trim();
  if (!isSafeFolderId(id)) return null;
  const parsed = parseWorkflowFile(skill.content);
  const body = clampWorkflowBody(parsed?.body ?? skill.content);
  if (body.trim().length === 0) return null;
  const name17 = clampWorkflowName(parsed?.name != null && parsed.name.length > 0 ? parsed.name : id);
  if (name17.length === 0) return null;
  return {
    id,
    name: name17,
    description: clampWorkflowDescription(
      parsed?.description != null && parsed.description.length > 0 ? parsed.description : skill.description
    ),
    body
  };
}

// src/host/extensions/managed-setup/managed-skills-service.ts
var SandManagedSkillsService = class {
  constructor(options2) {
    this.options = options2;
  }
  options;
  isDisposed = false;
  refreshPromise = null;
  pendingTrigger = null;
  start() {
    void this.refresh("startup");
  }
  handleAuthChange() {
    void this.refresh("auth_change");
  }
  async ensureSkill(id) {
    if (readManagedSkillsCache(this.options.getCacheDir())?.skills.some((skill) => skill.id === id)) {
      return true;
    }
    await this.refresh("on_demand");
    return readManagedSkillsCache(this.options.getCacheDir())?.skills.some(
      (skill) => skill.id === id
    ) === true;
  }
  dispose() {
    this.isDisposed = true;
  }
  async refresh(trigger) {
    if (this.isDisposed) return;
    if (this.refreshPromise != null) {
      this.pendingTrigger = trigger;
      return await this.refreshPromise;
    }
    this.refreshPromise = this.runRefreshes(trigger);
    try {
      await this.refreshPromise;
    } finally {
      this.refreshPromise = null;
    }
  }
  async runRefreshes(trigger) {
    let nextTrigger = trigger;
    while (nextTrigger != null && !this.isDisposed) {
      nextTrigger = null;
      try {
        const fetched = await this.options.fetch();
        if (this.isDisposed) return;
        const skills = [];
        for (const skill of fetched) {
          const normalized = fetchedManagedSkillToSandSkill(skill);
          if (normalized != null) skills.push(normalized);
        }
        writeManagedSkillsCache(this.options.getCacheDir(), skills);
      } catch (error4) {
        this.options.report?.({
          extension: "managed_setup",
          kind: "managed_skills",
          errorClass: errorLogTag(error4)
        });
      } finally {
        nextTrigger = this.pendingTrigger;
        this.pendingTrigger = null;
      }
    }
  }
};

