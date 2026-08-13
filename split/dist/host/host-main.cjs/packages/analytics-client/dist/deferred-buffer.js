// ../packages/analytics-client/dist/deferred-buffer.js
var __awaiter71 = function(thisArg, _arguments, P2, generator) {
  function adopt(value) {
    return value instanceof P2 ? value : new P2(function(resolve30) {
      resolve30(value);
    });
  }
  return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject2(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject2(e);
      }
    }
    function step(result) {
      result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var DeferredAnalyticsBuffer = class {
  constructor() {
    this.events = [];
  }
  track(eventName, props, timestamp2) {
    this.events.push({ eventName, props, timestamp: timestamp2 });
  }
  flush(_timeoutMs) {
    return __awaiter71(this, void 0, void 0, function* () {
    });
  }
  getEvents() {
    return this.events;
  }
  clear() {
    this.events = [];
  }
};

// src/shared/node/analytics/product-analytics.ts
init_cursor_inference();
init_sand_variant();
var SAND_PRODUCT_ANALYTICS_GATE = "sand_product_analytics";
function isAnalyticsOptedOut() {
  return process.env.SAND_DISABLE_TELEMETRY === "1" || process.env.SAND_DISABLE_ANALYTICS === "1";
}
function isAnalyticsDebug() {
  return process.env.SAND_ANALYTICS_DEBUG === "1";
}
var MAX_DEFERRED_EVENTS = 256;
var SandProductAnalytics = class {
  state;
  activated = false;
  isEvaluating = false;
  gate;
  unsubscribeGate;
  baseProps;
  options;
  debug = isAnalyticsDebug();
  lastActiveDayKeys = /* @__PURE__ */ new Map();
  constructor(options2) {
    this.options = options2;
    this.baseProps = {
      client: "sand",
      sand_version: getSandClientVersion(),
      flavor: getSandVariant(),
      os: process.platform,
      arch: process.arch,
      host_in_box: options2.hostInBox
    };
    this.state = isAnalyticsOptedOut() ? { kind: "disabled" } : { kind: "deferred", buffer: new DeferredAnalyticsBuffer() };
  }
  async activate(gate) {
    if (this.activated) return;
    this.activated = true;
    if (this.state.kind === "disabled") return;
    this.gate = gate;
    try {
      this.unsubscribeGate = gate.subscribe(() => {
        void this.evaluateGate();
      });
    } catch {
      this.unsubscribeGate = void 0;
    }
    await this.evaluateGate();
  }
  async evaluateGate() {
    const gate = this.gate;
    if (gate == null) return;
    if (this.state.kind === "active" || this.state.kind === "disabled") {
      this.teardownGateSubscription();
      return;
    }
    if (this.isEvaluating) return;
    this.isEvaluating = true;
    try {
      if (isAnalyticsOptedOut()) {
        this.disable("opted_out");
        return;
      }
      let enabled = false;
      try {
        enabled = await gate.checkGate(SAND_PRODUCT_ANALYTICS_GATE);
      } catch {
        enabled = false;
      }
      if (!enabled) {
        if (this.debug) {
          console.info(
            `[sand-analytics] gate ${SAND_PRODUCT_ANALYTICS_GATE} off; buffering until a later refresh`
          );
        }
        return;
      }
      this.goLive();
    } finally {
      this.isEvaluating = false;
    }
  }
  goLive() {
    const deferredBuffer = this.state.kind === "deferred" ? this.state.buffer : void 0;
    try {
      const createClient2 = this.options.createClient ?? (() => createSandCursorBackendClient(AnalyticsService, {
        getAccessToken: this.options.getAccessToken,
        getMachineId: this.options.getMachineId
      }));
      const buffer = new AnalyticsBuffer({
        client: createClient2(),
        tokenProvider: {
          getAccessToken: async () => {
            try {
              const token = await this.options.getAccessToken({
                backendUrl: getSandInferenceBackendUrl()
              });
              return token.length > 0 ? token : null;
            } catch {
              return null;
            }
          }
        },
        onDebug: this.debug ? (tag, payload) => console.info(`[sand-analytics] ${tag}`, payload) : void 0
      });
      if (deferredBuffer != null) {
        for (const event of deferredBuffer.getEvents()) {
          buffer.track(event.eventName, event.props, event.timestamp);
        }
        deferredBuffer.clear();
      }
      this.state = { kind: "active", buffer };
      this.teardownGateSubscription();
      if (this.debug) {
        console.info("[sand-analytics] enabled");
      }
    } catch (error4) {
      if (this.debug) {
        console.info("[sand-analytics] failed to enable; disabling", error4);
      }
      this.disable("error");
    }
  }
  disable(reason) {
    if (this.state.kind === "deferred") {
      this.state.buffer.clear();
    }
    this.state = { kind: "disabled" };
    this.teardownGateSubscription();
    if (this.debug) {
      console.info(`[sand-analytics] disabled (${reason})`);
    }
  }
  teardownGateSubscription() {
    if (this.unsubscribeGate != null) {
      try {
        this.unsubscribeGate();
      } catch {
      }
      this.unsubscribeGate = void 0;
    }
  }
  trackEvent(event, props) {
    if (this.state.kind !== "deferred" && this.state.kind !== "active") return;
    if (this.state.kind === "deferred" && this.state.buffer.getEvents().length >= MAX_DEFERRED_EVENTS) {
      return;
    }
    const enriched = this.enrich(props);
    if (this.debug) {
      console.info(`[sand-analytics] track ${event}`, enriched);
    }
    this.state.buffer.track(event, enriched);
  }
  markActive(reason) {
    if (!this.canRecordEvents()) return;
    const dayKey = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    if (this.lastActiveDayKeys.get(reason) === dayKey) return;
    this.lastActiveDayKeys.set(reason, dayKey);
    this.trackEvent("sand.app.active", { reason });
  }
  canRecordEvents() {
    return this.state.kind === "deferred" || this.state.kind === "active";
  }
  async flush(timeoutMs = 2500) {
    if (this.state.kind !== "active") return;
    try {
      await this.state.buffer.flush(timeoutMs);
    } catch {
    }
  }
  async dispose() {
    this.teardownGateSubscription();
    await this.flush();
  }
  enrich(props) {
    return { ...this.baseProps, ...props };
  }
};

// src/host/extensions/telemetry/host-telemetry-service.ts
init_cursor_inference();

// src/host/ports/sand-analytics-types.ts
function sandMessageLengthBucket(length) {
  if (length <= 0) return "empty";
  if (length < 20) return "xs";
  if (length < 100) return "s";
  if (length < 500) return "m";
  if (length < 2e3) return "l";
  return "xl";
}

// src/host/extensions/telemetry/analytics-service.ts
function withAutomationRunAnalytics(telemetry, analytics) {
  return {
    startTurn: (start) => telemetry.startTurn(start),
    reportToolCallError: (report) => telemetry.reportToolCallError(report),
    reportToolCallStalled: (report) => telemetry.reportToolCallStalled(report),
    reportToolCallStarted: (report) => telemetry.reportToolCallStarted(report),
    reportAgentError: (report) => telemetry.reportAgentError(report),
    reportBotBlock: (report) => telemetry.reportBotBlock(report),
    reportDaemonPing: (report) => telemetry.reportDaemonPing(report),
    reportBoxBootStage: (report) => telemetry.reportBoxBootStage(report),
    reportExecDaemonRestart: (report) => telemetry.reportExecDaemonRestart(report),
    reportSupervisorRestart: (report) => telemetry.reportSupervisorRestart(report),
    reportTurnInterrupt: (report) => telemetry.reportTurnInterrupt(report),
    reportTurnAwait: (report) => telemetry.reportTurnAwait(report),
    reportTurnRetry: (report) => telemetry.reportTurnRetry(report),
    reportUserMessageReceived: (report) => telemetry.reportUserMessageReceived(report),
    reportClosingSendNudge: (report) => telemetry.reportClosingSendNudge(report),
    reportSubagentRevival: (report) => telemetry.reportSubagentRevival(report),
    reportShellRevival: (report) => telemetry.reportShellRevival(report),
    reportComputerUseUsage: (report) => telemetry.reportComputerUseUsage(report),
    reportTtft: (report) => telemetry.reportTtft(report),
    reportSendDispatch: (report) => telemetry.reportSendDispatch(report),
    reportQueueAccepted: (report) => telemetry.reportQueueAccepted(report),
    reportQueueDequeued: (report) => telemetry.reportQueueDequeued(report),
    reportQueueWatchdog: (report) => telemetry.reportQueueWatchdog(report),
    reportAckObligation: (report) => telemetry.reportAckObligation(report),
    reportPendingWake: (report) => telemetry.reportPendingWake(report),
    reportTurnUsage: (report) => telemetry.reportTurnUsage(report),
    reportTurnEmptyDelivery: (report) => telemetry.reportTurnEmptyDelivery(report),
    reportJournalOutcome: (report) => telemetry.reportJournalOutcome(report),
    reportAutoReviewExpireSweepFailed: (report) => telemetry.reportAutoReviewExpireSweepFailed(report),
    reportAutomationLifecycle: (report) => telemetry.reportAutomationLifecycle(report),
    reportAutomationFireDropped: (report) => telemetry.reportAutomationFireDropped(report),
    reportAutomationRun: (report) => {
      analytics.trackEvent("sand.automation.run", {
        agent_id: report.conversationId,
        automation_id: report.automationId,
        trigger: report.trigger,
        outcome: report.outcome,
        is_group: report.isGroup,
        ...report.sentMessageCount != null ? { sent_message_count: report.sentMessageCount } : {}
      });
      telemetry.reportAutomationRun(report);
    }
  };
}

// src/host/extensions/telemetry/box-log-shipper.ts
var import_promises68 = require("node:fs/promises");
var import_node_path137 = require("node:path");
init_zod();
var DEFAULT_LOG_DIR = "/tmp";
var BOX_LOG_SHIP_INTERVAL_MS = 2e3;
var BOX_LOG_SHIP_PROGRESS_INTERVAL_MS = 5 * 6e4;
var DEFAULT_MAX_BYTES_PER_READ = 256 * 1024;
var DEFAULT_MAX_LINES_PER_POLL = 1e3;
var DEFAULT_MAX_LAG_BYTES = 16 * 1024 * 1024;
var DEFAULT_MAX_LINE_BYTES = 64 * 1024;
var OFFSETS_FILE_NAME = "sand-log-shipper.offsets.json";
var LOG_SUFFIX = ".log";
var BOX_TELEMETRY_SOURCE = "sand-box-telemetry";
var NEWLINE3 = 10;
var DEFAULT_SUBDIR_PATTERN = /^sand-window-/;
var DEFAULT_EXCLUDED_SOURCE_PREFIXES = ["sand-notify-injector"];
var offsetsSchema = external_exports.record(external_exports.string(), external_exports.number().nonnegative());
var boxInfrastructureEventSchema = external_exports.discriminatedUnion("kind", [
  external_exports.object({
    kind: external_exports.literal("boot_stage"),
    stage: external_exports.enum(SAND_BOX_BOOT_STAGES),
    durationMs: external_exports.number().int().nonnegative()
  }),
  external_exports.object({
    kind: external_exports.literal("boot_failure"),
    stage: external_exports.enum(SAND_BOX_BOOT_FAILURE_STAGES),
    reason: external_exports.enum(SAND_BOX_BOOT_FAILURE_REASONS),
    durationMs: external_exports.number().int().nonnegative()
  }),
  external_exports.object({
    kind: external_exports.literal("egress_tunnel"),
    outcome: external_exports.enum(SAND_EGRESS_TUNNEL_OUTCOMES),
    attempt: external_exports.number().int().positive(),
    exitStatus: external_exports.number().int().optional(),
    runtimeS: external_exports.number().int().nonnegative().optional()
  }),
  external_exports.object({
    kind: external_exports.literal("host_boot_fetch"),
    outcome: external_exports.enum(SAND_HOST_BOOT_FETCH_OUTCOMES),
    reason: external_exports.enum(SAND_HOST_BOOT_FETCH_REASONS),
    durationMs: external_exports.number().int().nonnegative(),
    swapMs: external_exports.number().int().nonnegative().optional(),
    fromVersion: external_exports.string().regex(/^[0-9a-f]{7,40}$/).optional(),
    toVersion: external_exports.string().regex(/^[0-9a-f]{7,40}$/).optional()
  }),
  external_exports.object({
    kind: external_exports.literal("exec_daemon_restart"),
    restartAttempt: external_exports.number().int().positive(),
    runtimeS: external_exports.number().int().nonnegative(),
    cause: external_exports.enum(SAND_EXEC_DAEMON_RESTART_CAUSES),
    exitStatus: external_exports.number().int()
  }),
  external_exports.object({
    kind: external_exports.literal("supervisor_restart"),
    restartAttempt: external_exports.number().int().positive(),
    runtimeS: external_exports.number().int().nonnegative(),
    cause: external_exports.enum(SAND_SUPERVISOR_RESTART_CAUSES),
    exitStatus: external_exports.number().int()
  }),
  external_exports.object({
    kind: external_exports.literal("cookie_persist"),
    phase: external_exports.enum(SAND_COOKIE_PERSIST_PHASES),
    outcome: external_exports.enum(SAND_COOKIE_PERSIST_OUTCOMES),
    seedCookies: external_exports.number().int().nonnegative(),
    injected: external_exports.number().int().nonnegative().optional(),
    missingAfter: external_exports.number().int().nonnegative().optional(),
    attempts: external_exports.number().int().nonnegative().optional()
  }),
  external_exports.object({
    kind: external_exports.literal("process_crash"),
    binary: external_exports.enum(SAND_PROCESS_CRASH_BINARIES),
    signal: external_exports.enum(SAND_PROCESS_CRASH_SIGNALS),
    count: external_exports.number().int().positive().max(1e4)
  })
]);
var BoxLogShipper = class {
  reportBatch;
  reportBoxLogShip;
  skip;
  excludeSourcePrefixes;
  logDir;
  subdirPattern;
  polling;
  clock;
  maxBytesPerReadPerFile;
  maxLinesPerPoll;
  maxLagBytes;
  maxLineBytes;
  offsetsPath;
  writeOffsets;
  offsets = /* @__PURE__ */ new Map();
  pendingDeliveryWindows = /* @__PURE__ */ new Map();
  pendingWindowStartedAtMs = /* @__PURE__ */ new Map();
  statFailedPaths = /* @__PURE__ */ new Set();
  pollingHandle;
  activePoll;
  hasLoadedOffsets = false;
  isDisposed = false;
  isOffsetsDirty = false;
  offsetsRevision = 0;
  lastProgressReportAtMs;
  offsetSaveFailure;
  constructor(deps) {
    this.reportBatch = deps.reportBatch;
    this.reportBoxLogShip = deps.reportBoxLogShip;
    this.logDir = deps.logDir ?? DEFAULT_LOG_DIR;
    this.skip = new Set(deps.skipPaths ?? []);
    this.excludeSourcePrefixes = deps.excludeSourcePrefixes ?? DEFAULT_EXCLUDED_SOURCE_PREFIXES;
    this.subdirPattern = deps.subdirPattern ?? DEFAULT_SUBDIR_PATTERN;
    this.polling = deps.polling;
    this.clock = deps.clock;
    this.maxBytesPerReadPerFile = deps.maxBytesPerReadPerFile ?? DEFAULT_MAX_BYTES_PER_READ;
    this.maxLinesPerPoll = deps.maxLinesPerPoll ?? DEFAULT_MAX_LINES_PER_POLL;
    this.maxLagBytes = deps.maxLagBytes ?? DEFAULT_MAX_LAG_BYTES;
    this.maxLineBytes = deps.maxLineBytes ?? DEFAULT_MAX_LINE_BYTES;
    this.offsetsPath = deps.offsetsPath ?? (0, import_node_path137.join)(this.logDir, OFFSETS_FILE_NAME);
    this.writeOffsets = deps.writeOffsets ?? writeFileAtomic;
  }
  async start() {
    await this.loadOffsets();
    this.hasLoadedOffsets = true;
    let first = true;
    let resolveFirst = () => {
    };
    const firstPoll = new Promise((resolve30) => {
      resolveFirst = resolve30;
    });
    this.pollingHandle = this.polling.start(async () => {
      try {
        await this.poll();
      } catch (error4) {
        console.error("[sand-log-shipper] poll failed:", error4);
      } finally {
        if (first) {
          first = false;
          resolveFirst();
        }
      }
    });
    await firstPoll;
  }
  async dispose() {
    await this.stopPolling();
    await this.saveOffsets();
  }
  async checkpointOffsets() {
    await this.saveOffsets(true);
  }
  async stopPolling() {
    this.isDisposed = true;
    this.pollingHandle?.dispose();
    this.pollingHandle = void 0;
    await this.activePoll;
  }
  async poll() {
    if (this.activePoll !== void 0 || this.isDisposed) return;
    const activePoll = this.pollOnce();
    this.activePoll = activePoll;
    try {
      await activePoll;
    } finally {
      if (this.activePoll === activePoll) {
        this.activePoll = void 0;
      }
    }
  }
  async pollOnce() {
    const listing = await this.listLogFiles();
    const snapshot = await this.snapshotLogFileSizes(listing);
    this.reconcileTruncatedOffsets(snapshot.files);
    let budget = this.maxLinesPerPoll;
    for (const file2 of snapshot.files) {
      if (budget <= 0) break;
      try {
        budget -= await this.pumpFile(file2, budget);
      } catch {
      }
    }
    if (this.isOffsetsDirty) await this.saveOffsets();
    if (snapshot.complete) this.maybeReportProgress(snapshot.files);
    this.maybeRetryOffsetSaveFailure();
  }
  async listLogFiles() {
    const files = [];
    let complete = true;
    let entries;
    try {
      entries = await (0, import_promises68.readdir)(this.logDir, { withFileTypes: true });
    } catch {
      return { files, complete: false };
    }
    for (const entry of entries) {
      if (entry.isFile() && entry.name.endsWith(LOG_SUFFIX)) {
        const path29 = (0, import_node_path137.join)(this.logDir, entry.name);
        const source = toSourceName(entry.name);
        if (!this.skip.has(path29) && !this.isExcludedSource(source)) {
          files.push({ path: path29, source });
        }
      } else if (entry.isDirectory() && this.subdirPattern.test(entry.name)) {
        const subdir = (0, import_node_path137.join)(this.logDir, entry.name);
        let subEntries;
        try {
          subEntries = await (0, import_promises68.readdir)(subdir, { withFileTypes: true });
        } catch {
          complete = false;
          continue;
        }
        for (const sub of subEntries) {
          if (!sub.isFile() || !sub.name.endsWith(LOG_SUFFIX)) continue;
          const path29 = (0, import_node_path137.join)(subdir, sub.name);
          const leaf = toSourceName(sub.name);
          if (this.skip.has(path29) || this.isExcludedSource(leaf)) continue;
          files.push({ path: path29, source: `${entry.name}/${leaf}` });
        }
      }
    }
    return { files, complete };
  }
  async snapshotLogFileSizes(listing) {
    const files = [];
    let complete = listing.complete;
    for (const file2 of listing.files) {
      let fileStat;
      try {
        fileStat = await (0, import_promises68.stat)(file2.path);
      } catch (error4) {
        complete = false;
        if (findSystemErrno(error4) !== "ENOENT" && !this.statFailedPaths.has(file2.path)) {
          this.statFailedPaths.add(file2.path);
          console.error(
            `[sand-log-shipper] stat failed for ${file2.source} (${errorLogTag(error4)})`
          );
        }
        continue;
      }
      this.statFailedPaths.delete(file2.path);
      if (fileStat.isFile()) {
        files.push({ ...file2, size: fileStat.size });
      }
    }
    return { files, complete };
  }
  isExcludedSource(leaf) {
    return this.excludeSourcePrefixes.some((prefix) => leaf.startsWith(prefix));
  }
  reconcileTruncatedOffsets(files) {
    for (const file2 of files) {
      const offset = this.offsets.get(file2.path);
      if (offset !== void 0 && file2.size < offset) {
        const pending = this.pendingDeliveryWindows.get(file2.path);
        if (pending === void 0) {
          this.pendingWindowStartedAtMs.delete(file2.path);
        } else {
          pending.invalidated = true;
        }
        this.setOffset(file2.path, 0);
      }
    }
  }
  async pumpFile(file2, budget) {
    const { path: path29, source, size } = file2;
    if (this.pendingDeliveryWindows.has(path29)) return 0;
    let from2 = this.offsets.get(path29) ?? 0;
    if (size <= from2) {
      this.pendingWindowStartedAtMs.delete(path29);
      return 0;
    }
    let processed = 0;
    let candidateEndOffset = from2;
    const records = [];
    if (size - from2 > this.maxLagBytes) {
      const jumped = size - this.maxBytesPerReadPerFile;
      records.push({
        kind: "log",
        source,
        line: `[sand-log-shipper] skipped ${jumped - from2} bytes (too far behind)`
      });
      processed += 1;
      from2 = jumped;
      candidateEndOffset = jumped;
    }
    const length = Math.min(size - from2, this.maxBytesPerReadPerFile);
    const buffer = Buffer.alloc(length);
    let bytesRead = 0;
    const handle = await (0, import_promises68.open)(path29, "r");
    try {
      ({ bytesRead } = await handle.read(buffer, 0, length, from2));
    } finally {
      await handle.close();
    }
    if (bytesRead <= 0) {
      this.reportDeliveryWindow(path29, candidateEndOffset, records);
      return processed;
    }
    const chunk = buffer.subarray(0, bytesRead);
    const lastNewline = chunk.lastIndexOf(NEWLINE3);
    if (lastNewline === -1) {
      if (from2 + bytesRead < size) {
        const record3 = this.toTelemetryRecord({
          source,
          line: chunk.subarray(0, this.maxLineBytes).toString("utf8")
        });
        if (record3 !== void 0) records.push(record3);
        candidateEndOffset = from2 + bytesRead;
        processed += 1;
      }
      this.reportDeliveryWindow(path29, candidateEndOffset, records);
      return processed;
    }
    let cursor = 0;
    while (processed < budget) {
      const newline = chunk.indexOf(NEWLINE3, cursor);
      if (newline === -1 || newline > lastNewline) break;
      let line = chunk.subarray(cursor, newline).toString("utf8");
      cursor = newline + 1;
      if (line.endsWith("\r")) line = line.slice(0, -1);
      if (line.length > 0) {
        const record3 = this.toTelemetryRecord({ source, line });
        if (record3 !== void 0) records.push(record3);
        processed += 1;
      }
    }
    candidateEndOffset = from2 + cursor;
    this.reportDeliveryWindow(path29, candidateEndOffset, records);
    return processed;
  }
  toTelemetryRecord(entry) {
    if (entry.source !== BOX_TELEMETRY_SOURCE) {
      return { kind: "log", ...entry };
    }
    let value;
    try {
      value = JSON.parse(entry.line);
    } catch {
      return;
    }
    const parsed = boxInfrastructureEventSchema.safeParse(value);
    return parsed.success ? { kind: "infrastructure", event: parsed.data } : void 0;
  }
  reportDeliveryWindow(path29, candidateEndOffset, records) {
    if (records.length === 0) {
      this.setOffset(path29, candidateEndOffset);
      return;
    }
    const window2 = {
      candidateEndOffset,
      unsettledRecordCount: records.length,
      didDropRecord: false,
      invalidated: false
    };
    if (!this.pendingWindowStartedAtMs.has(path29)) {
      this.pendingWindowStartedAtMs.set(path29, this.clock.monotonicNow());
    }
    this.pendingDeliveryWindows.set(path29, window2);
    this.reportBatch(records, (settlement) => this.settleDeliveryWindow(path29, window2, settlement));
  }
  settleDeliveryWindow(path29, window2, settlement) {
    window2.unsettledRecordCount -= 1;
    if (settlement === "dropped") {
      window2.didDropRecord = true;
    }
    if (window2.unsettledRecordCount > 0) return;
    this.pendingDeliveryWindows.delete(path29);
    if (!window2.didDropRecord && !window2.invalidated) {
      this.setOffset(path29, window2.candidateEndOffset);
    }
  }
  setOffset(path29, offset) {
    const previous = this.offsets.get(path29);
    if (previous === offset) return;
    this.offsets.set(path29, offset);
    if (offset > (previous ?? 0)) {
      this.pendingWindowStartedAtMs.delete(path29);
    }
    this.isOffsetsDirty = true;
    this.offsetsRevision += 1;
  }
  async loadOffsets() {
    const raw = await (0, import_promises68.readFile)(this.offsetsPath, "utf8").catch((error4) => {
      if (findSystemErrno(error4) !== "ENOENT") {
        console.error(`[sand-log-shipper] offsets read failed (${errorLogTag(error4)})`);
      }
      return null;
    });
    if (raw === null) return;
    let parsed;
    try {
      parsed = offsetsSchema.safeParse(JSON.parse(raw));
    } catch {
      return;
    }
    if (!parsed.success) return;
    for (const [path29, offset] of Object.entries(parsed.data)) {
      this.offsets.set(path29, offset);
    }
  }
  async saveOffsets(force = false) {
    if (!this.hasLoadedOffsets || !force && !this.isOffsetsDirty) return;
    const revision = this.offsetsRevision;
    const record3 = {};
    for (const [path29, offset] of this.offsets) record3[path29] = offset;
    try {
      await this.writeOffsets(this.offsetsPath, Buffer.from(JSON.stringify(record3)));
      if (this.offsetsRevision === revision) {
        this.isOffsetsDirty = false;
        this.noteOffsetSaveSucceeded();
      }
    } catch (error4) {
      this.isOffsetsDirty = true;
      this.noteOffsetSaveFailed(error4);
    }
  }
  maybeReportProgress(files) {
    const now = this.clock.monotonicNow();
    if (this.lastProgressReportAtMs !== void 0 && now - this.lastProgressReportAtMs < BOX_LOG_SHIP_PROGRESS_INTERVAL_MS) {
      return;
    }
    let bytesWritten = 0;
    let bytesDelivered = 0;
    for (const file2 of files) {
      bytesWritten = saturatingAdd(bytesWritten, file2.size);
      bytesDelivered = saturatingAdd(
        bytesDelivered,
        Math.min(file2.size, this.offsets.get(file2.path) ?? 0)
      );
    }
    let oldestPendingWindowAgeMs = 0;
    for (const startedAtMs of this.pendingWindowStartedAtMs.values()) {
      oldestPendingWindowAgeMs = Math.max(
        oldestPendingWindowAgeMs,
        toNonnegativeSafeInteger(now - startedAtMs)
      );
    }
    this.lastProgressReportAtMs = now;
    this.reportBoxLogShip({
      kind: "progress",
      bytesWritten,
      bytesDelivered,
      pendingWindowCount: toNonnegativeSafeInteger(this.pendingWindowStartedAtMs.size),
      oldestPendingWindowAgeMs
    });
  }
  maybeRetryOffsetSaveFailure() {
    const failure2 = this.offsetSaveFailure;
    if (failure2?.reportState.kind === "waiting_for_retry" && this.clock.monotonicNow() >= failure2.reportState.retryAtMs) {
      this.reportOffsetSaveFailure(failure2);
    }
  }
  noteOffsetSaveFailed(error4) {
    const errorClass = classifyOffsetSaveError(error4);
    const failure2 = this.offsetSaveFailure;
    if (failure2 !== void 0) {
      failure2.errorClass = errorClass;
      failure2.failureCount = saturatingAdd(failure2.failureCount, 1);
      return;
    }
    const next = {
      errorClass,
      failureCount: 1,
      reportState: { kind: "in_flight" }
    };
    this.offsetSaveFailure = next;
    this.reportOffsetSaveFailure(next);
  }
  reportOffsetSaveFailure(failure2) {
    failure2.reportState = { kind: "in_flight" };
    this.reportBoxLogShip(
      {
        kind: "save_failed",
        errorClass: failure2.errorClass,
        failureCount: failure2.failureCount
      },
      (settlement) => {
        if (this.offsetSaveFailure !== failure2 || failure2.reportState.kind !== "in_flight") {
          return;
        }
        failure2.reportState = settlement === "delivered" ? { kind: "delivered" } : {
          kind: "waiting_for_retry",
          retryAtMs: this.clock.monotonicNow() + BOX_LOG_SHIP_PROGRESS_INTERVAL_MS
        };
      }
    );
  }
  noteOffsetSaveSucceeded() {
    const failure2 = this.offsetSaveFailure;
    if (failure2 === void 0) return;
    this.offsetSaveFailure = void 0;
    this.reportBoxLogShip({
      kind: "save_recovered",
      errorClass: failure2.errorClass,
      failureCount: failure2.failureCount
    });
  }
};
function isBoxLogShippingEnabled(env = process.env) {
  if (env.SAND_HOST_IN_BOX !== "1") return false;
  const disabled = env.SAND_BOX_LOG_SHIP_DISABLED?.trim().toLowerCase();
  return !(disabled === "1" || disabled === "true" || disabled === "yes");
}
function toSourceName(fileName) {
  return fileName.endsWith(LOG_SUFFIX) ? fileName.slice(0, -LOG_SUFFIX.length) : fileName;
}
function classifyOffsetSaveError(error4) {
  switch (findSystemErrno(error4)) {
    case "ENOSPC":
    case "EDQUOT":
      return "no_space";
    case "EACCES":
    case "EPERM":
      return "permission_denied";
    case "EROFS":
      return "read_only";
    case "ENOENT":
      return "missing_parent";
    case void 0:
      return "unknown";
    default:
      return "io";
  }
}
function saturatingAdd(total, value) {
  const boundedValue = toNonnegativeSafeInteger(value);
  return total >= Number.MAX_SAFE_INTEGER - boundedValue ? Number.MAX_SAFE_INTEGER : total + boundedValue;
}
function toNonnegativeSafeInteger(value) {
  if (!Number.isFinite(value)) return Number.MAX_SAFE_INTEGER;
  return Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.round(value)));
}

// src/host/extensions/telemetry/desktop-health-forwarder.ts
var DESKTOP_COMPONENT_NAME_PATTERN = /^(d[1-9][0-9]*|shared)\/(xvfb|xfwm4|picom|x11vnc|websockify|dock|fork-websockify|fork-router|egress-proxy)$/;
var DESKTOP_COMPONENT_KIND_BY_VALUE = {
  xvfb: "xvfb",
  xfwm4: "xfwm4",
  picom: "picom",
  x11vnc: "x11vnc",
  websockify: "websockify",
  dock: "dock",
  "fork-websockify": "fork-websockify",
  "fork-router": "fork-router",
  "egress-proxy": "egress-proxy"
};
var DESKTOP_DOWN_REASON_BY_VALUE = {
  "port-in-use": "port-in-use",
  "x-server-active": "x-server-active",
  "already-running": "already-running",
  "no-display": "no-display",
  oom: "oom",
  glx: "glx",
  "x-io-error": "x-io-error",
  "fatal-server": "fatal-server",
  "awaiting-dependency": "awaiting-dependency",
  "compositor-disabled": "compositor-disabled",
  "port-not-listening": "port-not-listening",
  "listener-procfs-unavailable": "listener-procfs-unavailable",
  unknown: "unknown"
};
var MAX_DOWN_DETAIL_LENGTH = 256;
var MAX_COMPONENT_RESTARTS = 1e4;
function normalizeDesktopComponentName(value) {
  if (typeof value !== "string") return void 0;
  const match2 = DESKTOP_COMPONENT_NAME_PATTERN.exec(value);
  const group = match2?.[1];
  const kind = DESKTOP_COMPONENT_KIND_BY_VALUE[match2?.[2] ?? ""];
  if (group === void 0 || kind === void 0) return void 0;
  let scope = "fork";
  if (group === "d1") scope = "primary";
  if (group === "shared") scope = "shared";
  return `${scope}/${kind}`;
}
function normalizeDesktopDownReason(value) {
  if (typeof value !== "string" || value.length === 0) return void 0;
  const exact = DESKTOP_DOWN_REASON_BY_VALUE[value];
  if (exact !== void 0) return exact;
  if (/^signal-SIG[A-Z0-9]+$/.test(value)) return "signal";
  if (/^exit--?[0-9]+$/.test(value)) return "exit";
  return "unknown";
}
function normalizeCount(value) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    return 0;
  }
  return Math.min(value, MAX_COMPONENT_RESTARTS);
}
function mergeDesktopComponentHealth(current, next) {
  const up = current.up && next.up;
  const currentReason = current.downReason;
  const nextReason = next.downReason;
  let downReason = nextReason ?? currentReason ?? "unknown";
  if (currentReason !== void 0 && nextReason !== void 0 && currentReason !== nextReason) {
    downReason = "multiple";
  }
  return {
    name: current.name,
    up,
    crashloop: current.crashloop || next.crashloop,
    restartsInWindow: Math.min(
      MAX_COMPONENT_RESTARTS,
      current.restartsInWindow + next.restartsInWindow
    ),
    ...!up ? { downReason } : {}
  };
}
function parseDesktopHealthSnapshot(raw) {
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
  if (typeof v2.revision !== "number" || !Number.isSafeInteger(v2.revision) || v2.revision < 0 || typeof v2.updatedAtMs !== "number" || !Number.isSafeInteger(v2.updatedAtMs) || v2.updatedAtMs < 0) {
    return null;
  }
  if (!Array.isArray(v2.components)) return null;
  const componentsByName = /* @__PURE__ */ new Map();
  for (const entry of v2.components) {
    if (typeof entry !== "object" || entry === null) continue;
    const e = entry;
    const name17 = normalizeDesktopComponentName(e.name);
    if (name17 === void 0) continue;
    const downReason = normalizeDesktopDownReason(e.downReason);
    const component = {
      name: name17,
      up: e.up === true,
      crashloop: e.crashloop === true,
      restartsInWindow: normalizeCount(e.restartsInWindow),
      ...downReason !== void 0 ? { downReason } : {}
    };
    const current = componentsByName.get(name17);
    componentsByName.set(
      name17,
      current === void 0 ? component : mergeDesktopComponentHealth(current, component)
    );
  }
  const components = [...componentsByName.values()];
  const total = components.length;
  const up = components.filter((c) => c.up).length;
  const crashlooping = components.filter((c) => c.crashloop).length;
  const restartsInWindow = components.reduce((n, c) => n + c.restartsInWindow, 0);
  return {
    updatedAtMs: v2.updatedAtMs,
    revision: v2.revision,
    supervisionEnabled: v2.supervisionEnabled === true,
    total,
    up,
    down: Math.max(0, total - up),
    crashlooping,
    restartsInWindow,
    components
  };
}
function desktopHealthOverall(snapshot) {
  if (snapshot.crashlooping > 0) return "crashloop";
  if (snapshot.down > 0) return "degraded";
  return "healthy";
}
function desktopHealthLevel(overall) {
  return overall === "healthy" ? "info" : "warn";
}
function computeDesktopHealthMetadata(snapshot) {
  const overall = desktopHealthOverall(snapshot);
  const problems = snapshot.components.filter((c) => !c.up || c.crashloop);
  const downDetail = problems.length > 0 ? problems.map((c) => c.crashloop ? `${c.name}(crashloop)` : c.name).join(",").slice(0, MAX_DOWN_DETAIL_LENGTH) : void 0;
  const withReason = problems.filter(
    (c) => typeof c.downReason === "string" && c.downReason.length > 0
  );
  const downReason = withReason.length > 0 ? withReason.map((c) => `${c.name}=${c.downReason}`).join(",").slice(0, MAX_DOWN_DETAIL_LENGTH) : void 0;
  return {
    supervision_enabled: String(snapshot.supervisionEnabled),
    overall,
    total: String(snapshot.total),
    up: String(snapshot.up),
    down: String(snapshot.down),
    crashlooping: String(snapshot.crashlooping),
    restarts_window: String(snapshot.restartsInWindow),
    down_detail: downDetail,
    down_reason: downReason
  };
}
function decideDesktopHealthForward(args) {
  if (args.lastForwardedRevision === null || args.lastForwardedAtMs === null) {
    return true;
  }
  if (args.revision !== args.lastForwardedRevision) return true;
  return args.nowMs - args.lastForwardedAtMs >= args.heartbeatMs;
}
async function forwardDesktopHealthWith(deps) {
  const raw = await deps.readRaw();
  if (raw == null) return "absent";
  const snapshot = parseDesktopHealthSnapshot(raw);
  if (snapshot == null) return "parse_error";
  const last = deps.getLast();
  const nowMs2 = deps.now();
  if (!decideDesktopHealthForward({
    revision: snapshot.revision,
    lastForwardedRevision: last.revision,
    lastForwardedAtMs: last.atMs,
    nowMs: nowMs2,
    heartbeatMs: deps.heartbeatMs
  })) {
    return "skipped";
  }
  const metadata = computeDesktopHealthMetadata(snapshot);
  deps.emit(desktopHealthLevel(desktopHealthOverall(snapshot)), metadata);
  deps.setLast(snapshot.revision, nowMs2);
  return "emitted";
}

// src/host/extensions/telemetry/host-lifecycle-progress.ts
var HostLifecycleProgress = class {
  constructor(options2) {
    this.options = options2;
    this.phaseStartedAt = options2.startedAt;
    this.armWatchdog();
  }
  options;
  phaseIndex = 0;
  phaseStartedAt;
  watchdogHandle;
  complete(completion) {
    const phase = this.currentPhase();
    invariant(
      phase === completion.phase,
      `Host lifecycle phase ${completion.phase} completed while ${phase ?? "none"} was active`
    );
    this.watchdogHandle?.dispose();
    this.watchdogHandle = void 0;
    this.options.report({
      ...completion,
      outcome: "completed",
      durationMs: this.elapsedMs()
    });
    this.phaseIndex += 1;
    this.phaseStartedAt = this.options.now();
    this.armWatchdog();
  }
  fail() {
    const phase = this.currentPhase();
    if (phase === void 0) return;
    this.watchdogHandle?.dispose();
    this.watchdogHandle = void 0;
    this.options.report({
      phase,
      outcome: "failed",
      durationMs: this.elapsedMs(),
      error: SandError.hostLifecycleFailed()
    });
  }
  armWatchdog() {
    const phase = this.currentPhase();
    if (phase === void 0) return;
    this.watchdogHandle = this.options.watchdog.arm(() => {
      this.options.report({
        phase,
        outcome: "stuck",
        durationMs: this.elapsedMs(),
        error: SandError.hostLifecycleStalled()
      });
    });
  }
  currentPhase() {
    return SAND_HOST_LIFECYCLE_PHASES[this.phaseIndex];
  }
  elapsedMs() {
    return Math.max(0, Math.round(this.options.now() - this.phaseStartedAt));
  }
};

// src/host/extensions/telemetry/host-tracing.ts
var import_node_os25 = __toESM(require("node:os"), 1);
var import_core71 = __toESM(require_src4(), 1);
var import_exporter_trace_otlp_proto = __toESM(require_src14(), 1);
var import_resources = __toESM(require_src5(), 1);
var import_sdk_trace_node3 = __toESM(require_src7(), 1);
init_sand_client_metadata();

// src/host/extensions/telemetry/send-trace-sampler.ts
var import_sdk_trace_node2 = __toESM(require_src7(), 1);
function createSendTraceSampler() {
  return new import_sdk_trace_node2.ParentBasedSampler({ root: new import_sdk_trace_node2.AlwaysOffSampler() });
}

// src/host/extensions/telemetry/host-tracing.ts
var initialized = false;
var hostTracing;
var NOOP_HOST_TRACING = {
  flush: () => {
  },
  dispose: async () => {
  }
};
var TokenRefreshingSpanExporter = class {
  constructor(url3, getToken, baseHeaders, insecure) {
    this.url = url3;
    this.getToken = getToken;
    this.baseHeaders = baseHeaders;
    this.insecure = insecure;
  }
  url;
  getToken;
  baseHeaders;
  insecure;
  delegate;
  delegateToken;
  resolveDelegate() {
    let token = null;
    try {
      token = this.getToken();
    } catch {
      token = null;
    }
    if (token == null || token.length === 0) {
      return this.delegate;
    }
    if (this.delegate === void 0 || token !== this.delegateToken) {
      const previous = this.delegate;
      this.delegate = new import_exporter_trace_otlp_proto.OTLPTraceExporter({
        url: this.url,
        headers: { ...this.baseHeaders, authorization: `Bearer ${token}` },
        ...this.insecure ? { httpAgentOptions: { rejectUnauthorized: false } } : {}
      });
      this.delegateToken = token;
      if (previous !== void 0) {
        void previous.shutdown().catch((error4) => {
          console.warn(`[sand-tracing] replaced exporter shutdown failed (${errorLogTag(error4)})`);
        });
      }
    }
    return this.delegate;
  }
  export(spans, resultCallback) {
    let delegate;
    try {
      delegate = this.resolveDelegate();
    } catch {
      delegate = void 0;
    }
    if (delegate === void 0) {
      resultCallback({ code: import_core71.ExportResultCode.FAILED });
      return;
    }
    try {
      delegate.export(spans, resultCallback);
    } catch {
      resultCallback({ code: import_core71.ExportResultCode.FAILED });
    }
  }
  async shutdown() {
    try {
      await this.delegate?.shutdown();
    } catch {
    }
  }
  async forceFlush() {
    try {
      await this.delegate?.forceFlush?.();
    } catch {
    }
  }
};
function initSandHostTracing(options2) {
  if (initialized) return hostTracing ?? NOOP_HOST_TRACING;
  try {
    const traceUrl = `${options2.backendUrl.replace(/\/+$/, "")}/v1/traces`;
    const exporter = new TokenRefreshingSpanExporter(
      traceUrl,
      options2.getToken,
      {
        // The backend derives ghost/privacy mode from the authenticated user
        // server-side and ignores this header (see ghostModeMiddleware), so its
        // value is inert; kept to mirror the other in-box trace exporters.
        "x-ghost-mode": "false",
        "x-cursor-client-type": SAND_CLIENT_TYPE,
        "x-cursor-client-version": "sand-host"
      },
      options2.insecure ?? false
    );
    const provider = new import_sdk_trace_node3.NodeTracerProvider({
      resource: (0, import_resources.resourceFromAttributes)({
        "service.name": "sand-host",
        "service.version": options2.serviceVersion ?? "unknown",
        "host.name": import_node_os25.default.hostname(),
        "os.type": import_node_os25.default.platform(),
        "process.runtime.name": "node",
        "process.runtime.version": process.version,
        "deployment.environment": "box"
      }),
      sampler: createSendTraceSampler(),
      spanProcessors: [new import_sdk_trace_node3.BatchSpanProcessor(exporter)]
    });
    provider.register();
    let disposed = false;
    const shutdown = () => {
      void tracing.dispose();
    };
    const tracing = {
      flush: () => {
        try {
          void provider.forceFlush().catch((error4) => {
            console.warn(`[sand-tracing] span flush failed (${errorLogTag(error4)})`);
          });
        } catch {
          return;
        }
      },
      dispose: async () => {
        if (disposed) return;
        disposed = true;
        process.off("SIGTERM", shutdown);
        process.off("SIGINT", shutdown);
        process.off("beforeExit", shutdown);
        try {
          await provider.shutdown();
        } catch {
          return;
        }
      }
    };
    process.once("SIGTERM", shutdown);
    process.once("SIGINT", shutdown);
    process.once("beforeExit", shutdown);
    hostTracing = tracing;
    initialized = true;
    return tracing;
  } catch {
    return NOOP_HOST_TRACING;
  }
}

// src/host/extensions/telemetry/model-experiment-exposure.ts
var HYDRATION_WAIT_MS = 6e4;
function createModelExperimentExposureLatch(deps) {
  let logged = false;
  async function flush() {
    if (logged) return;
    const envOverride = readSandModelExperimentEnvOverride();
    if (envOverride == null && !deps.experiments.hasHydratedStatsigUserId()) {
      const ready2 = await deps.experiments.waitForHydratedStatsigUserId(HYDRATION_WAIT_MS);
      if (logged) return;
      if (!ready2) return;
    }
    const state = envOverride ?? deps.experiments.getSandModelExperimentState();
    if (state == null || !state.active) return;
    const sdkExposed = deps.experiments.logSandModelExperimentExposure();
    if (!sdkExposed) {
      if (envOverride == null) return;
      if (!deps.analytics.canRecordEvents()) return;
    }
    logged = true;
    if (deps.analytics.canRecordEvents()) {
      deps.analytics.trackEvent("sand.model_experiment.exposure", {
        arm: state.arm
      });
    }
  }
  return {
    note: () => {
      if (logged) return;
      void flush();
    }
  };
}

// src/host/extensions/telemetry/pressure-cpu-profiler.ts
var import_node_fs80 = require("node:fs");
var import_promises69 = require("node:inspector/promises");
var import_node_path138 = require("node:path");
var SandProfilerCaptureError = class extends Error {
};
var DEFAULT_PROFILE_DURATION_MS = 15e3;
var DEFAULT_MIN_INTERVAL_MS = 6 * 60 * 6e4;
var DEFAULT_MAX_RETAINED_PROFILES = 3;
var DEFAULT_SUSTAINED_PRESSURE_WINDOW_MS = 15e4;
var PROFILER_SAMPLING_INTERVAL_US = 1e4;
var PRESSURE_CPU_PROFILE_PREFIX = "sand-host-pressure-";
var PRESSURE_CPU_PROFILE_DIR = "/tmp/sand-host-profiles";
function createInspectorBackend() {
  let session;
  return {
    start: async () => {
      const starting = new import_promises69.Session();
      starting.connect();
      try {
        await starting.post("Profiler.enable");
        await starting.post("Profiler.setSamplingInterval", {
          interval: PROFILER_SAMPLING_INTERVAL_US
        });
        await starting.post("Profiler.start");
      } catch (error4) {
        try {
          starting.disconnect();
        } catch {
        }
        throw error4;
      }
      session = starting;
    },
    stop: async () => {
      const active = session;
      invariant(active != null, "profiler session not started");
      try {
        const { profile } = await active.post("Profiler.stop");
        if (profile == null) throw new SandProfilerCaptureError("profiler returned no profile");
        return JSON.stringify(profile);
      } finally {
        active.disconnect();
        session = void 0;
      }
    },
    dispose: () => {
      session?.disconnect();
      session = void 0;
    }
  };
}
function createPressureCpuProfiler(options2) {
  const directory = options2.directory ?? PRESSURE_CPU_PROFILE_DIR;
  const backend = options2.backend ?? createInspectorBackend();
  const now = options2.now ?? Date.now;
  const knobs = () => {
    let live;
    try {
      live = options2.overrides?.();
    } catch {
      live = void 0;
    }
    return {
      sustainedPressureWindowMs: live?.sustainedPressureWindowMs ?? options2.sustainedPressureWindowMs ?? DEFAULT_SUSTAINED_PRESSURE_WINDOW_MS,
      profileDurationMs: live?.profileDurationMs ?? options2.profileDurationMs ?? DEFAULT_PROFILE_DURATION_MS,
      minIntervalMs: live?.minIntervalMs ?? options2.minIntervalMs ?? DEFAULT_MIN_INTERVAL_MS,
      maxRetainedProfiles: Math.max(
        1,
        live?.maxRetainedProfiles ?? options2.maxRetainedProfiles ?? DEFAULT_MAX_RETAINED_PROFILES
      )
    };
  };
  let state = "idle";
  let captureDeadlineMs = 0;
  let lastCaptureStartedAtMs;
  let previousPressureAtMs;
  let disposed = false;
  const pruneOldProfiles = (maxRetainedProfiles) => {
    const profiles = (0, import_node_fs80.readdirSync)(directory).filter((name17) => name17.startsWith(PRESSURE_CPU_PROFILE_PREFIX)).sort();
    for (const name17 of profiles.slice(0, Math.max(0, profiles.length - maxRetainedProfiles))) {
      (0, import_node_fs80.rmSync)((0, import_node_path138.join)(directory, name17), { force: true });
    }
  };
  const finishCapture = async () => {
    state = "stopping";
    try {
      const profileJson = await backend.stop();
      if (disposed) return;
      (0, import_node_fs80.mkdirSync)(directory, { recursive: true });
      const path29 = (0, import_node_path138.join)(directory, `${PRESSURE_CPU_PROFILE_PREFIX}${now()}.cpuprofile`);
      (0, import_node_fs80.writeFileSync)(path29, profileJson);
      pruneOldProfiles(knobs().maxRetainedProfiles);
      console.warn(`[sand-host] pressure CPU profile written: ${path29}`);
      options2.onCaptured?.(path29);
    } catch (error4) {
      console.warn("[sand-host] pressure CPU profile capture failed:", error4);
    } finally {
      state = "idle";
    }
  };
  return {
    onPressure: () => {
      if (disposed || state !== "idle") return;
      const nowMs2 = now();
      const effective = knobs();
      if (lastCaptureStartedAtMs != null && nowMs2 - lastCaptureStartedAtMs < effective.minIntervalMs) {
        return;
      }
      const sustained = previousPressureAtMs != null && nowMs2 - previousPressureAtMs <= effective.sustainedPressureWindowMs;
      if (!sustained) {
        previousPressureAtMs = nowMs2;
        return;
      }
      previousPressureAtMs = void 0;
      state = "starting";
      lastCaptureStartedAtMs = nowMs2;
      void backend.start().then(() => {
        if (disposed) {
          backend.dispose();
          state = "idle";
          return;
        }
        if (state === "starting") {
          captureDeadlineMs = now() + effective.profileDurationMs;
          state = "profiling";
        }
      }).catch((error4) => {
        console.warn("[sand-host] pressure CPU profile start failed:", error4);
        state = "idle";
        lastCaptureStartedAtMs = void 0;
      });
    },
    onTick: () => {
      if (disposed || state !== "profiling") return;
      if (now() < captureDeadlineMs) return;
      void finishCapture();
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      if (state === "starting" || state === "profiling") {
        backend.dispose();
      }
      state = "idle";
    }
  };
}

// src/host/extensions/telemetry/host-telemetry-service.ts
var SUPERVISOR_LOG_PATH = "/tmp/sand-supervisor.log";
var DESKTOP_HEALTH_FORWARD_INTERVAL_MS = 3e4;
var DESKTOP_HEALTH_HEARTBEAT_MS = 5 * 6e4;
function subscribeToCredentialRenewalTelemetry(auth2, logs) {
  const reportRenewal = (result) => {
    logs.reportInferenceCredentialRenewal(result.outcome === "failed" ? "error" : "info", {
      outcome: result.outcome,
      consecutive_failures: String(result.consecutiveFailures),
      duration_ms: String(result.durationMs),
      // Failed cycles only: the redacted exchange error (an HTTP status,
      // "fetch failed", ...), already URL-/path-/id-stripped by the renewer
      // (redactRenewalErrorForReport), so the queryable event distinguishes
      // a permanent 401 denial from a network blip.
      error_summary: result.errorSummary
    });
  };
  const unsubscribe = auth2.subscribeToRenewal(reportRenewal);
  const missedRenewal = auth2.getLastRenewalEvent();
  if (missedRenewal !== null) reportRenewal(missedRenewal);
  return unsubscribe;
}
var HostTelemetryService = class {
  constructor(options2) {
    this.options = options2;
    this.tracing = initSandHostTracing({
      getToken: options2.auth.peekAccessToken,
      backendUrl: getSandInferenceBackendUrl(),
      serviceVersion: getSandClientVersion()
    });
    this.logs = new SandStructuredLogTelemetry({
      getAccessToken: options2.auth.getAccessToken,
      getMachineId: options2.auth.getMachineId,
      identityTags: options2.identityTags,
      holdFlushForHostBundleIdentity: true,
      flushPolling: options2.flushPolling,
      submitDeadline: options2.submitDeadline,
      identityHoldExpiry: options2.identityHoldExpiry
    });
    this.analytics = new SandProductAnalytics({
      getAccessToken: options2.auth.getAccessToken,
      getMachineId: options2.auth.getMachineId,
      hostInBox: true
    });
    this.brain = withAutomationRunAnalytics(this.logs, this.analytics);
    this.modelExperimentExposure = createModelExperimentExposureLatch({
      experiments: options2.experiments,
      analytics: this.analytics
    });
  }
  options;
  logs;
  analytics;
  brain;
  tracing;
  modelExperimentExposure;
  eventLoop;
  pressureProfiler;
  boxLogShipper;
  desktopHealthPolling;
  unsubscribeEvents;
  restoreConsole;
  hostCrashMarkerForwarding;
  lastHandledHostCrashMarker;
  lastForwardedDesktopHealthRevision = null;
  lastForwardedDesktopHealthAtMs = null;
  async start() {
    this.restoreConsole = this.installConsoleForwarding();
    const unsubscribeRenewal = subscribeToCredentialRenewalTelemetry(this.options.auth, this.logs);
    const unsubscribeModelExperiment = this.options.inference.onModelExperimentApplied(
      () => this.modelExperimentExposure.note()
    );
    this.unsubscribeEvents = () => {
      unsubscribeRenewal();
      unsubscribeModelExperiment();
    };
    const telemetryEnabled = process.env.SAND_DISABLE_TELEMETRY !== "1";
    if (telemetryEnabled) {
      this.pressureProfiler = createPressureCpuProfiler({
        overrides: () => this.options.experiments.getDynamicConfig("sand_pressure_cpu_profiler_config")
      });
      this.eventLoop = createEventLoopTelemetry({
        report: (summary, trigger) => {
          this.logs.reportHostEventLoop({ trigger, ...summary });
          if (trigger === "pressure" && this.options.experiments.checkFeatureGate("sand_enable_pressure_cpu_profiler")) {
            this.pressureProfiler?.onPressure();
          }
        }
      });
      this.logs.setFlushTickListener(() => {
        this.eventLoop?.onTick();
        this.pressureProfiler?.onTick();
      });
      this.desktopHealthPolling = this.options.desktopHealthPolling.start(
        () => this.forwardDesktopHealth()
      );
    }
    if (isBoxLogShippingEnabled() && telemetryEnabled) {
      const hostLogFile = process.env.SAND_HOST_LOG_FILE?.trim();
      const skipPaths = hostLogFile != null && hostLogFile.length > 0 ? [hostLogFile] : [SUPERVISOR_LOG_PATH];
      this.boxLogShipper = new BoxLogShipper({
        reportBatch: (records, onEntrySettled) => this.logs.reportBoxLogBatch(records, onEntrySettled),
        reportBoxLogShip: (report, onSettled) => this.logs.reportBoxLogShip(report, onSettled),
        skipPaths,
        polling: this.options.boxLogPolling,
        clock: this.options.clock
      });
    }
    void this.analytics.activate(this.options.experiments).then(() => this.analytics.markActive("host_startup")).catch((error4) => {
      console.warn(`[sand-telemetry] analytics activation failed (${errorLogTag(error4)})`);
    });
  }
  api() {
    return {
      logs: this.logs,
      brain: this.brain,
      analytics: this.analytics,
      createHostLifecycleProgress: (startedAt) => new HostLifecycleProgress({
        startedAt,
        now: () => this.options.clock.monotonicNow(),
        watchdog: this.options.hostLifecycleWatchdog,
        report: (report) => this.logs.reportHostLifecycle(report)
      }),
      setHostBundleIdentity: (identity) => this.setHostBundleIdentity(identity),
      flushTracing: () => this.tracing.flush(),
      flushForFatalExit: () => this.flushForFatalExit(),
      reportMessageSent: (report) => this.reportMessageSent(report),
      noteSandModelExperimentActive: () => this.modelExperimentExposure.note()
    };
  }
  async setHostBundleIdentity(identity) {
    setTurnTraceHostBundleVersion(identity.hostBundleVersion);
    this.logs.setHostBundleIdentity(identity);
    this.startHostCrashMarkerForwarding();
    await this.boxLogShipper?.start();
  }
  reportMessageSent(report) {
    const text2 = typeof report.prompt === "string" ? report.prompt.trim() : "";
    const charCount = text2.length;
    this.analytics.markActive("user_action");
    this.analytics.trackEvent("sand.message.sent", {
      agent_id: report.agentId,
      char_count: charCount,
      length_bucket: sandMessageLengthBucket(charCount),
      attachment_count: Array.isArray(report.attachmentPaths) ? report.attachmentPaths.length : 0,
      has_rich_text: typeof report.richText === "string" && report.richText.length > 0,
      is_fork: report.isFork === true,
      source: report.source ?? "desktop",
      is_group_room: report.isGroupRoom
    });
  }
  async dispose() {
    const boxLogShipper = this.boxLogShipper;
    await boxLogShipper?.stopPolling();
    await boxLogShipper?.checkpointOffsets();
    this.boxLogShipper = void 0;
    this.unsubscribeEvents?.();
    this.unsubscribeEvents = void 0;
    this.hostCrashMarkerForwarding?.dispose();
    this.hostCrashMarkerForwarding = void 0;
    this.desktopHealthPolling?.dispose();
    this.desktopHealthPolling = void 0;
    this.logs.setFlushTickListener(void 0);
    this.eventLoop?.dispose();
    this.eventLoop = void 0;
    this.pressureProfiler?.dispose();
    this.pressureProfiler = void 0;
    this.restoreConsole?.();
    this.restoreConsole = void 0;
    await this.analytics.dispose();
    await this.logs.dispose();
    await boxLogShipper?.dispose();
    await this.tracing.dispose();
  }
  startHostCrashMarkerForwarding() {
    if (this.hostCrashMarkerForwarding !== void 0) return;
    this.hostCrashMarkerForwarding = this.options.hostCrashMarkerPolling.start(async () => {
      const result = await forwardHostCrashMarkerWith({
        store: this.options.hostCrashMarkerStore,
        emit: (marker17) => this.logs.reportHostProcessExitConfirmed(marker17),
        wasForwarded: (raw) => raw === this.lastHandledHostCrashMarker,
        markForwarded: (raw) => {
          this.lastHandledHostCrashMarker = raw;
        }
      });
      if (result === "absent" || result === "delivered" || result === "parse_error") {
        this.hostCrashMarkerForwarding?.dispose();
        this.hostCrashMarkerForwarding = void 0;
      }
    });
  }
  async flushForFatalExit() {
    try {
      await this.options.fatalFlushDeadline.run(async () => {
        const boxLogShipper = this.boxLogShipper;
        await boxLogShipper?.stopPolling();
        await boxLogShipper?.checkpointOffsets();
        await this.logs.dispose();
        await boxLogShipper?.dispose();
      });
    } catch {
    }
  }
  async forwardDesktopHealth() {
    try {
      await forwardDesktopHealthWith({
        heartbeatMs: DESKTOP_HEALTH_HEARTBEAT_MS,
        readRaw: async () => {
          try {
            if (!(0, import_node_fs81.existsSync)(SAND_SUPERVISOR_DESKTOP_HEALTH_PATH)) return null;
            return await (0, import_promises70.readFile)(SAND_SUPERVISOR_DESKTOP_HEALTH_PATH, "utf8");
          } catch {
            return null;
          }
        },
        emit: (level, metadata) => this.logs.reportDesktopHealth(level, metadata),
        now: () => Date.now(),
        getLast: () => ({
          revision: this.lastForwardedDesktopHealthRevision,
          atMs: this.lastForwardedDesktopHealthAtMs
        }),
        setLast: (revision, atMs) => {
          this.lastForwardedDesktopHealthRevision = revision;
          this.lastForwardedDesktopHealthAtMs = atMs;
        }
      });
    } catch {
    }
  }
  installConsoleForwarding() {
    const originalLog = console.log;
    const originalInfo = console.info;
    const originalWarn = console.warn;
    const originalError = console.error;
    let forwarding = false;
    const wrap2 = (original, level) => (...args) => {
      original(...args);
      if (forwarding) return;
      forwarding = true;
      try {
        this.logs.reportHostLog(level, (0, import_node_util11.format)(...args));
      } catch {
      } finally {
        forwarding = false;
      }
    };
    const wrappedLog = wrap2(originalLog, "info");
    const wrappedInfo = wrap2(originalInfo, "info");
    const wrappedWarn = wrap2(originalWarn, "warn");
    const wrappedError = wrap2(originalError, "error");
    console.log = wrappedLog;
    console.info = wrappedInfo;
    console.warn = wrappedWarn;
    console.error = wrappedError;
    return () => {
      if (console.log === wrappedLog) console.log = originalLog;
      if (console.info === wrappedInfo) console.info = originalInfo;
      if (console.warn === wrappedWarn) console.warn = originalWarn;
      if (console.error === wrappedError) console.error = originalError;
    };
  }
};

// src/host/extensions/telemetry/extension.ts
var FATAL_TELEMETRY_FLUSH_TIMEOUT_MS = 2e3;
var HOST_CRASH_MARKER_FORWARD_INTERVAL_MS = 5 * 6e4;
var HOST_LIFECYCLE_STUCK_MS = 5 * 6e4;
var telemetryExtension = defineHostExtension({
  id: "telemetry",
  dependencies: [HostExtensions.Auth, HostExtensions.Experiments, HostExtensions.Inference],
  start: async (context2) => {
    const service = new HostTelemetryService({
      auth: context2.deps.auth,
      experiments: context2.deps.experiments,
      inference: context2.deps.inference,
      identityTags: {
        ...resolveSandBoxIdentityTags(),
        store_backend: getBoxStoreBackendPolicy().kind
      },
      flushPolling: createPollingPolicy2({
        name: "sand-host-structured-log-flush",
        intervalMs: TELEMETRY_FLUSH_TICK_MS
      }),
      submitDeadline: createDeadlinePolicy2({
        name: "sand-host-structured-log-submit",
        timeoutMs: STRUCTURED_LOG_SUBMIT_DEADLINE_MS
      }),
      identityHoldExpiry: createExpiryPolicy2({
        name: "sand-host-telemetry-identity-hold",
        ttlMs: HOST_IDENTITY_HOLD_BACKSTOP_MS
      }),
      boxLogPolling: createPollingPolicy2({
        name: "sand-box-log-shipping",
        intervalMs: BOX_LOG_SHIP_INTERVAL_MS
      }),
      desktopHealthPolling: createPollingPolicy2({
        name: "sand-desktop-health-forwarding",
        intervalMs: DESKTOP_HEALTH_FORWARD_INTERVAL_MS
      }),
      hostCrashMarkerStore: createHostCrashMarkerStore(),
      hostCrashMarkerPolling: createPollingPolicy2({
        name: "sand-host-crash-marker-forward",
        intervalMs: HOST_CRASH_MARKER_FORWARD_INTERVAL_MS
      }),
      fatalFlushDeadline: createDeadlinePolicy2({
        name: "sand-host-fatal-telemetry-flush",
        timeoutMs: FATAL_TELEMETRY_FLUSH_TIMEOUT_MS
      }),
      clock: realClock,
      hostLifecycleWatchdog: createIdleWatchdogPolicy2({
        name: "sand-host-lifecycle",
        idleMs: HOST_LIFECYCLE_STUCK_MS
      })
    });
    context2.onStop(() => service.dispose());
    await service.start();
    const api = service.api();
    pinExperimentsDiagnosticsReporter(
      (diagnostic) => api.logs.reportExperimentsDiagnostic(diagnostic)
    );
    return api;
  }
});

// src/host/extensions/transcript/extension.ts
init_scheduling();

// src/host/extensions/transcript/prompt-acceptance-ledger.ts
var import_node_crypto51 = require("node:crypto");
var import_node_fs82 = require("node:fs");
var import_node_path139 = require("node:path");
init_scheduling();

// src/shared/send-acceptance.ts
var NONCE_DIGEST_MISMATCH = "send/nonce-digest-mismatch";
var HOST_ACCOUNT_SLOT = "host";
var DISABLE_SEND_ACCEPT_RETURN_ENV = "SAND_DISABLE_SEND_ACCEPT_RETURN";

// src/host/extensions/transcript/prompt-acceptance-ledger.ts
var PromptAcceptanceRejectedError = class extends Error {
};
var SAND_SEND_ACCEPTANCE_FILE_NAME = "send-acceptance.json";
var MAX_RECORDS = 256;
function canonicalSendInput(input) {
  return JSON.stringify([
    input.agentId ?? null,
    input.prompt,
    input.richText ?? null,
    input.replyToId ?? null,
    input.isFork === true,
    [...input.attachmentPaths ?? []],
    [...input.attachmentNames ?? []]
  ]);
}
function sendInputDigest(input) {
  return (0, import_node_crypto51.createHash)("sha256").update(canonicalSendInput(input), "utf8").digest("hex");
}
var PromptAcceptanceDigestMismatchError = class extends Error {
  code = NONCE_DIGEST_MISMATCH;
  constructor(clientNonce) {
    super(
      `${NONCE_DIGEST_MISMATCH}: clientNonce ${clientNonce} was already accepted with a different input digest`
    );
  }
};
var MAX_DEGRADED_WINDOWS = 8;
var EMPTY_GAPS = {
  evictionHorizonMs: null,
  degradedWindows: [],
  corruptResetAtMs: null
};
function withEvictionHorizon(gaps, acceptedAtMs) {
  const base = gaps ?? EMPTY_GAPS;
  return {
    ...base,
    evictionHorizonMs: Math.max(base.evictionHorizonMs ?? acceptedAtMs, acceptedAtMs)
  };
}
function withDegradedWindow(gaps, window2) {
  const base = gaps ?? EMPTY_GAPS;
  if (base.degradedWindows.length >= MAX_DEGRADED_WINDOWS) {
    const kept = base.degradedWindows.slice(0, -1);
    const last = base.degradedWindows[base.degradedWindows.length - 1];
    return {
      ...base,
      degradedWindows: [
        ...kept,
        {
          fromMs: Math.min(last.fromMs, window2.fromMs),
          toMs: Math.max(last.toMs, window2.toMs)
        }
      ]
    };
  }
  return { ...base, degradedWindows: [...base.degradedWindows, window2] };
}
function withCorruptReset(gaps, atMs) {
  const base = gaps ?? EMPTY_GAPS;
  return {
    ...base,
    corruptResetAtMs: Math.max(base.corruptResetAtMs ?? atMs, atMs)
  };
}
var STATUSES = ["accepted", "rejected", "pending"];
function parseSendAcceptanceFile(raw) {
  if (raw == null) return { records: [], gaps: null, damaged: false };
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return { records: [], gaps: null, damaged: true };
  }
  if (typeof value !== "object" || value === null) {
    return { records: [], gaps: null, damaged: true };
  }
  const rawRecords = value.records;
  if (!Array.isArray(rawRecords)) {
    return { records: [], gaps: null, damaged: true };
  }
  let damaged = false;
  const records = [];
  for (const entry of rawRecords) {
    const record3 = coerceRecord(entry);
    if (record3 == null) {
      damaged = true;
    } else {
      records.push(record3);
    }
  }
  const gapsField = value.historyGaps;
  const gaps = coerceGaps(gapsField);
  if (gaps === "malformed") {
    return { records, gaps: null, damaged: true };
  }
  return { records, gaps, damaged };
}
function coerceGaps(value) {
  if (value === void 0 || value === null) return null;
  if (typeof value !== "object") return "malformed";
  const v2 = value;
  const horizon = v2.evictionHorizonMs ?? null;
  if (horizon !== null && !isFiniteNumber(horizon)) return "malformed";
  const reset = v2.corruptResetAtMs ?? null;
  if (reset !== null && !isFiniteNumber(reset)) return "malformed";
  if (!Array.isArray(v2.degradedWindows)) return "malformed";
  const windows = [];
  for (const entry of v2.degradedWindows) {
    if (typeof entry !== "object" || entry === null) return "malformed";
    const w2 = entry;
    if (!isFiniteNumber(w2.fromMs) || !isFiniteNumber(w2.toMs)) {
      return "malformed";
    }
    windows.push({ fromMs: w2.fromMs, toMs: w2.toMs });
  }
  return {
    evictionHorizonMs: horizon,
    degradedWindows: windows,
    corruptResetAtMs: reset
  };
}
function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}
function coerceRecord(entry) {
  if (typeof entry !== "object" || entry === null) return null;
  const e = entry;
  if (typeof e.accountSlot !== "string" || e.accountSlot.length === 0) {
    return null;
  }
  if (typeof e.clientNonce !== "string" || e.clientNonce.length === 0) {
    return null;
  }
  if (typeof e.inputDigest !== "string" || e.inputDigest.length === 0) {
    return null;
  }
  if (typeof e.agentId !== "string") return null;
  const status = STATUSES.find((candidate) => candidate === e.status);
  if (status == null) return null;
  if (typeof e.acceptedAtMs !== "number" || !Number.isFinite(e.acceptedAtMs)) {
    return null;
  }
  return {
    accountSlot: e.accountSlot,
    clientNonce: e.clientNonce,
    inputDigest: e.inputDigest,
    status,
    acceptedAtMs: e.acceptedAtMs,
    agentId: e.agentId,
    echoEntryId: typeof e.echoEntryId === "string" ? e.echoEntryId : null,
    rejectionCode: typeof e.rejectionCode === "string" ? e.rejectionCode : null
  };
}
function recordKey(accountSlot, clientNonce) {
  return `${accountSlot}\0${clientNonce}`;
}
var PromptAcceptanceLedger = class {
  constructor(rootDir, nowMs2 = () => Date.now(), flipPersistPolicy = createDebouncePolicy2({
    name: "sand-send-acceptance-flip-persist",
    delayMs: 0
  })) {
    this.nowMs = nowMs2;
    this.filePath = rootDir == null ? null : (0, import_node_path139.join)(rootDir, SAND_SEND_ACCEPTANCE_FILE_NAME);
    this.persistDeferredFlip = flipPersistPolicy.wrap(() => {
      if (this.hasDeferredFlip) this.persist();
    });
  }
  nowMs;
  filePath;
  loaded = null;
  degradedSinceMs = null;
  markerMayExist = false;
  hasDeferredFlip = false;
  persistDeferredFlip;
  dispose() {
    if (this.hasDeferredFlip) this.persist();
    this.persistDeferredFlip.dispose();
  }
  lookup(args) {
    const loaded = this.load();
    const record3 = loaded.records.get(recordKey(args.accountSlot, args.clientNonce));
    if (record3 != null) return { outcome: "found", record: record3 };
    if (loaded.gaps != null || this.degradedSinceMs != null) {
      return { outcome: "unknown-durability" };
    }
    return { outcome: "not-found" };
  }
  // Decide one send attempt against the durable table, per the idempotency
  // contract (shared/send-acceptance.ts): an unknown nonce dispatches; the
  // exact digest replays the recorded outcome; a different digest is the
  // NONCE_DIGEST_MISMATCH protocol failure. A pure read: admission never
  // creates a record. An unknown-durability miss ALSO dispatches — the Host
  // cannot tell a brand-new nonce from one whose record it lost, and a
  // restored Client must resolve through the status method before
  // dispatching, never blind-retry.
  admitSend(args) {
    const found = this.lookup(args);
    if (found.outcome !== "found") return { kind: "dispatch" };
    if (found.record.inputDigest !== args.inputDigest) {
      throw new PromptAcceptanceDigestMismatchError(args.clientNonce);
    }
    if (found.record.status === "rejected") {
      throw new PromptAcceptanceRejectedError(
        `send rejected: ${found.record.rejectionCode ?? "unknown"} (replaying the nonce's original outcome)`
      );
    }
    return { kind: "duplicate", record: found.record };
  }
  // Durably admit one send under its nonce, BEFORE its echo is emitted.
  // Idempotent for the exact digest (the stored record is the outcome); a
  // different digest is the NONCE_DIGEST_MISMATCH protocol failure and the
  // stored record stays untouched. `acceptedAtMs` is stamped here — the
  // durable-acceptance instant — and never rewritten by the later flip.
  recordPending(input) {
    const key = recordKey(input.accountSlot, input.clientNonce);
    const existing = this.load().records.get(key);
    if (existing != null) {
      if (existing.inputDigest !== input.inputDigest) {
        throw new PromptAcceptanceDigestMismatchError(input.clientNonce);
      }
      return existing;
    }
    const record3 = {
      accountSlot: input.accountSlot,
      clientNonce: input.clientNonce,
      inputDigest: input.inputDigest,
      status: "pending",
      acceptedAtMs: this.nowMs(),
      agentId: input.agentId,
      echoEntryId: input.echoEntryId,
      rejectionCode: null
    };
    this.load().records.set(key, record3);
    this.evictPastCap();
    this.persist();
    return record3;
  }
  markAccepted(args) {
    const key = recordKey(args.accountSlot, args.clientNonce);
    const existing = this.load().records.get(key);
    if (existing == null || existing.status !== "pending") return;
    this.load().records.set(key, { ...existing, status: "accepted" });
    this.hasDeferredFlip = true;
    this.persistDeferredFlip();
  }
  markRejected(args) {
    const key = recordKey(args.accountSlot, args.clientNonce);
    const existing = this.load().records.get(key);
    if (existing == null || existing.status !== "pending") return;
    this.load().records.set(key, {
      ...existing,
      status: "rejected",
      rejectionCode: args.rejectionCode
    });
    this.persist();
  }
  clear(args) {
    const deleted = this.load().records.delete(recordKey(args.accountSlot, args.clientNonce));
    if (deleted) this.persist();
  }
  clearUnlessAccepted(args) {
    const record3 = this.load().records.get(recordKey(args.accountSlot, args.clientNonce));
    if (record3 == null || record3.status === "accepted") return;
    this.clear(args);
  }
  evictPastCap() {
    const loaded = this.load();
    if (loaded.records.size <= MAX_RECORDS) return;
    let oldestPending = null;
    let oldestCompleted = null;
    for (const [key, record3] of loaded.records) {
      if (record3.status === "pending") {
        oldestPending ??= key;
      } else {
        oldestCompleted ??= key;
        break;
      }
    }
    const evict = oldestCompleted ?? oldestPending;
    if (evict == null) return;
    const evicted = loaded.records.get(evict);
    loaded.records.delete(evict);
    if (evicted != null) {
      loaded.gaps = withEvictionHorizon(loaded.gaps, evicted.acceptedAtMs);
    }
  }
  markerPath() {
    return this.filePath == null ? null : `${this.filePath}.degraded`;
  }
  load() {
    if (this.loaded != null) return this.loaded;
    let raw = null;
    if (this.filePath != null) {
      try {
        raw = (0, import_node_fs82.readFileSync)(this.filePath, "utf8");
      } catch {
        raw = null;
      }
    }
    const parsed = parseSendAcceptanceFile(raw);
    let gaps = parsed.gaps;
    let repairNeeded = false;
    if (parsed.damaged && this.filePath != null) {
      try {
        (0, import_node_fs82.copyFileSync)(this.filePath, `${this.filePath}.corrupt-${this.nowMs()}`);
      } catch {
      }
      gaps = withCorruptReset(gaps, this.nowMs());
      repairNeeded = true;
    }
    const markerSinceMs = this.readDegradedMarker();
    if (markerSinceMs != null) {
      gaps = withDegradedWindow(gaps, {
        fromMs: markerSinceMs,
        toMs: this.nowMs()
      });
      this.markerMayExist = true;
      repairNeeded = true;
    }
    this.loaded = {
      records: new Map(
        parsed.records.map((record3) => [recordKey(record3.accountSlot, record3.clientNonce), record3])
      ),
      gaps
    };
    if (repairNeeded) this.persist();
    return this.loaded;
  }
  readDegradedMarker() {
    const markerPath = this.markerPath();
    if (markerPath == null) return null;
    let raw;
    try {
      raw = (0, import_node_fs82.readFileSync)(markerPath, "utf8");
    } catch {
      return null;
    }
    try {
      const value = JSON.parse(raw);
      if (isFiniteNumber(value.sinceMs)) return value.sinceMs;
    } catch {
    }
    return 0;
  }
  persist() {
    this.hasDeferredFlip = false;
    const loaded = this.loaded;
    if (this.filePath == null || loaded == null) return;
    const nowMs2 = this.nowMs();
    const gaps = this.degradedSinceMs == null ? loaded.gaps : withDegradedWindow(loaded.gaps, {
      fromMs: this.degradedSinceMs,
      toMs: nowMs2
    });
    const file2 = {
      version: 1,
      records: [...loaded.records.values()],
      ...gaps == null ? {} : { historyGaps: gaps }
    };
    const partPath = `${this.filePath}.part`;
    try {
      (0, import_node_fs82.mkdirSync)((0, import_node_path139.dirname)(this.filePath), { recursive: true });
      (0, import_node_fs82.writeFileSync)(partPath, JSON.stringify(file2));
      (0, import_node_fs82.renameSync)(partPath, this.filePath);
    } catch (error4) {
      this.enterDegraded(nowMs2, error4);
      return;
    }
    loaded.gaps = gaps;
    this.degradedSinceMs = null;
    this.removeDegradedMarker();
  }
  enterDegraded(nowMs2, error4) {
    this.degradedSinceMs ??= nowMs2;
    reportHostDiagnostic({
      kind: "send_ledger_degraded",
      errorClass: errorLogTag(error4)
    });
    if (this.markerMayExist) return;
    const markerPath = this.markerPath();
    if (markerPath == null) return;
    try {
      (0, import_node_fs82.writeFileSync)(markerPath, JSON.stringify({ version: 1, sinceMs: this.degradedSinceMs }));
      this.markerMayExist = true;
    } catch {
    }
  }
  removeDegradedMarker() {
    if (!this.markerMayExist) return;
    const markerPath = this.markerPath();
    if (markerPath == null) return;
    try {
      (0, import_node_fs82.rmSync)(markerPath, { force: true });
      this.markerMayExist = false;
    } catch {
    }
  }
};

// src/host/extensions/transcript/roster-projection.ts
var import_node_events3 = require("node:events");
init_scheduling();

// src/shared/agents/subagents.ts
var SAND_SUBAGENT_ID_PREFIX = "sand-subagent-";
function isSandSubagentId(id) {
  return id.startsWith(SAND_SUBAGENT_ID_PREFIX);
}

// src/shared/ordering.ts
var ROSTER_REPLICA_KEY = "roster";
function transcriptReplicaKey(agentId) {
  return `transcript:${agentId}`;
}
var ORDERED_REPLICAS_V1 = "orderedReplicasV1";

// src/host/extensions/transcript/async-task-union.ts
var LEDGER_ONLY_DETAIL = "from the durable pending-wake ledger";
function markerLabel(marker17) {
  if (marker17.title != null && marker17.title.length > 0) return marker17.title;
  switch (marker17.kind) {
    case "cloud-agent":
      return `Cloud agent ${marker17.workId}`;
    case "shell":
      return `Background command ${marker17.workId}`;
    case "subagent":
      return `Background task ${marker17.workId}`;
  }
}
function pendingWakeMarkerToAsyncTask(marker17) {
  const kind = marker17.kind;
  const detail = marker17.subagentType != null && marker17.subagentType.length > 0 ? `${marker17.subagentType} \xB7 ${LEDGER_ONLY_DETAIL}` : LEDGER_ONLY_DETAIL;
  return {
    kind,
    id: marker17.workId,
    label: markerLabel(marker17),
    status: "running",
    // The marker's stamp is (re-)arm time — the same clock the live view's
    // watch bookkeeping uses.
    startedAtMs: marker17.markedAtMs,
    detail
  };
}
function mergeAsyncTasks(liveTasks, ledgerMarkers) {
  const seen = new Set(liveTasks.map((task) => `${task.kind}\0${task.id}`));
  const merged = [...liveTasks];
  for (const marker17 of ledgerMarkers) {
    if (seen.has(`${marker17.kind}\0${marker17.workId}`)) continue;
    merged.push(pendingWakeMarkerToAsyncTask(marker17));
  }
  return merged.sort((a, b2) => a.startedAtMs - b2.startedAtMs || a.id.localeCompare(b2.id));
}

// src/host/extensions/transcript/profile-watch.ts
var import_node_fs83 = require("node:fs");
var import_node_path140 = require("node:path");
var PROFILE_WATCH_DEBOUNCE_MS = 50;
var ProfileWatch = class {
  constructor(tm, emitter, rosterEmit) {
    this.tm = tm;
    this.emitter = emitter;
    this.rosterEmit = rosterEmit;
  }
  tm;
  emitter;
  rosterEmit;
  // Watches the active agent's directory for profile.json edits so name and
  // description changes the agent makes with Shell surface live, not just at
  // the next turn boundary. Only the active agent is watched; a switch
  // detaches the prior watcher.
  profileWatcher;
  profileWatchTimer;
  watchedProfileAgentId;
  // The last name we observed for each agent, so a profile.json change can be
  // diffed into a "name-changed" timeline event. Seeded when an agent becomes
  // active (and on the first-message name seed) so the first real rename has a
  // previous value to compare against.
  lastKnownAgentNames = /* @__PURE__ */ new Map();
  // The reusable identity-change signal. Every path that changes an agent's
  // name/description/title/avatar funnels through here so subscribers — the
  // running agent's revive, and host-side consumers like the connector-hub
  // bot-profile sync — all key off one event instead of each re-deriving when
  // identity changed.
  emitProfileChanged(agentId) {
    this.recordNameChangeEvent(agentId);
    this.emitter.emit("profile-changed", {
      agentId
    });
  }
  // Diffs the agent's current name against the last one we saw and, when it
  // actually changed, emits a "name-changed" timeline event. profile-changed
  // also fires for description/avatar edits, so a no-op name is the
  // common case and is ignored. The first observation only seeds the cache (no
  // event), so seedKnownAgentName primes it when an agent opens and the
  // first-message seed updates it, giving a real rename a value to compare to.
  recordNameChangeEvent(agentId) {
    const profile = this.tm.sessionStore.getAgentProfileText(agentId);
    const currentName = profile?.name.trim() ?? "";
    if (currentName.length === 0) return;
    const previousName = this.lastKnownAgentNames.get(agentId);
    this.lastKnownAgentNames.set(agentId, currentName);
    if (previousName == null || previousName === currentName) return;
    this.tm.emitTimelineEvent(agentId, {
      type: "name-changed",
      from: previousName,
      to: currentName
    });
  }
  seedKnownAgentName(agentId) {
    if (this.lastKnownAgentNames.has(agentId)) return;
    const profile = this.tm.sessionStore.getAgentProfileText(agentId);
    const name17 = profile?.name.trim() ?? "";
    if (name17.length > 0) this.lastKnownAgentNames.set(agentId, name17);
  }
  subscribeProfileChanged(listener) {
    this.emitter.on("profile-changed", listener);
    return () => {
      this.emitter.off("profile-changed", listener);
    };
  }
  // Watches the active agent's directory so an edit to profile.json (the agent
  // renaming itself or rewriting its description),
  // settings.json (the agent changing its preferences), or a
  // conventional avatar.* image (the agent setting/clearing its own picture —
  // the avatar is derived from that file, so profile.json never changes with
  // it) with Shell refreshes the sidebar/header immediately. The agent
  // dir also holds frequently-written files (store.db), so only these config
  // files schedule a refresh; the rest are ignored. Only the active agent is
  // watched, so a switch detaches the prior watcher.
  watchSessionProfile(session) {
    if (this.watchedProfileAgentId === session.id) return;
    this.stopWatchingProfile();
    this.watchedProfileAgentId = session.id;
    this.seedKnownAgentName(session.id);
    try {
      this.profileWatcher = (0, import_node_fs83.watch)((0, import_node_path140.dirname)(session.dbPath), (_event, filename) => {
        if (filename !== SAND_PROFILE_FILENAME && filename !== SAND_SETTINGS_FILENAME && (filename == null || !isConventionalAvatarFilename(filename))) {
          return;
        }
        this.scheduleProfileEmit();
      });
    } catch {
    }
  }
  scheduleProfileEmit() {
    if (this.profileWatchTimer != null) return;
    this.profileWatchTimer = this.tm.clock.schedule(PROFILE_WATCH_DEBOUNCE_MS, () => {
      this.profileWatchTimer = void 0;
      const agentId = this.watchedProfileAgentId;
      if (agentId != null) {
        const active = this.tm.sessions.activeSession;
        if (active != null && active.id === agentId) {
          invalidateAvatarDataUrlCache((0, import_node_path140.dirname)(active.dbPath));
        }
        void this.rosterEmit.emitAgentUpdate(agentId);
        this.emitProfileChanged(agentId);
      } else {
        void this.rosterEmit.emitAgents();
      }
    });
  }
  stopWatchingProfile() {
    this.profileWatcher?.close();
    this.profileWatcher = void 0;
    this.profileWatchTimer?.dispose();
    this.profileWatchTimer = void 0;
    this.watchedProfileAgentId = void 0;
  }
  // The live display profile for share links and remote-turn identity.
  async getAgentDisplayProfile(agentId) {
    const dir = this.tm.sessionStore.getAgentDir(agentId);
    if (!(0, import_node_fs83.existsSync)(dir)) return null;
    const profile = readSandProfileFile(getSandProfilePath(dir));
    return {
      name: profile != null && profile.name.trim().length > 0 ? profile.name.trim() : SAND_DEFAULT_AGENT_NAME,
      description: profile?.description ?? ""
    };
  }
  // The profile config file is the single source of truth for the active
  // agent's identity; openSession migrates any pre-profile.json agent into it.
  resolveAgentProfile(session) {
    const filePath = getSandProfilePath((0, import_node_path140.dirname)(session.dbPath));
    const fileProfile = readSandProfileFile(filePath);
    const name17 = fileProfile != null && fileProfile.name.trim().length > 0 ? fileProfile.name : SAND_DEFAULT_AGENT_NAME;
    const description3 = fileProfile?.description ?? "";
    const settingsFilePath = getSandSettingsPath((0, import_node_path140.dirname)(session.dbPath));
    return { name: name17, description: description3, filePath, settingsFilePath };
  }
};

// src/host/extensions/transcript/replica-writer.ts
var import_node_crypto52 = require("node:crypto");
var HostReplicaWriter = class {
  epoch;
  sequences = /* @__PURE__ */ new Map();
  constructor(epoch = (0, import_node_crypto52.randomUUID)()) {
    this.epoch = epoch;
  }
  get processEpoch() {
    return this.epoch;
  }
  /**
   * Reserves the next sequence for one replica key. THE ORDERING INVARIANT
   * (inherited from the roster's per-row stamps): reserve BEFORE reading the
   * content the stamp describes, so a slower build stamped later can never
   * carry fresher content under an older sequence.
   */
  nextStamp(replicaKey) {
    const next = (this.sequences.get(replicaKey) ?? 0) + 1;
    this.sequences.set(replicaKey, next);
    return { replicaKey, epoch: this.epoch, sequence: next };
  }
  /** The last reserved sequence for a key; 0 before any reservation. */
  lastSequence(replicaKey) {
    return this.sequences.get(replicaKey) ?? 0;
  }
  /**
   * Captures a snapshot envelope at the current position of one replica.
   * `throughSequence` is the last reserved sequence, so a snapshot whose
   * content was read after reserving stamp N covers everything through N.
   */
  captureSnapshot(replicaKey, coverage, value) {
    return {
      replicaKey,
      epoch: this.epoch,
      throughSequence: this.lastSequence(replicaKey),
      coverage,
      value
    };
  }
};

// src/host/extensions/transcript/roster-emit.ts
var RosterEmit = class {
  constructor(tm, emitter) {
    this.tm = tm;
    this.emitter = emitter;
  }
  tm;
  emitter;
  cachedAgentSummaries = [];
  // One host generation for summary-snapshot ordering: a fresh epoch per
  // process plus a per-build sequence, so the renderer can order snapshots
  // within a generation and treat a new generation as a cache reset.
  snapshotEpoch = crypto.randomUUID();
  snapshotSeq = 0;
  // The target-architecture ordering authority: stamps the
  // additive ordered envelope onto roster emissions. Shares the legacy
  // generation identity so the per-row stamps and the envelope can never
  // disagree about which Host process produced a build.
  replicaWriter = new HostReplicaWriter(this.snapshotEpoch);
  // Whether cachedAgentSummaries holds the COMPLETE roster (a full listAgents
  // build has run) rather than a partial set grown from single-agent deltas.
  // listAgentsSync() is used as the authoritative roster by host bookkeeping
  // (notify-me settings, busy/running, @-mention targets, the agent
  // directory), so an incremental delta must only ever patch a seeded roster —
  // never define it from empty (which would hide agents that haven't emitted a
  // delta yet after a host restart). emitAgentUpdate falls back to a full emit
  // until this is set.
  rosterCacheSeeded = false;
  // Serializes every roster emit (full + incremental) so their read-modify-write
  // of cachedAgentSummaries can never interleave: each emit's build + cache
  // patch + event runs to completion before the next starts, so a full emit's
  // overwrite can't race a concurrent single-agent delta (or two deltas clobber
  // each other from a stale snapshot). Failures are swallowed so one failed emit
  // never wedges the rest.
  emitChain = Promise.resolve();
  // Roster emits requested but not yet flushed (the next-tick coalescer). A
  // burst of state changes within one event-loop turn — a run beginning while a
  // send-message streams in, subagents flipping, N background agents marking
  // activity — folds into ONE flush: one full rebuild when any full emit was
  // requested, else one delta per DISTINCT changed agent. Each summary is built
  // at flush time, so a same-tick begin+end pair collapses into its final state
  // (already true today for emits queued behind a busy chain — withRunStates
  // reads live state at build time, not at enqueue time).
  pendingFullEmit = false;
  pendingDeltaAgentIds = /* @__PURE__ */ new Set();
  // The in-flight coalesced flush, shared by every emit requested before its
  // body drains the pending sets; null when nothing is scheduled. Cleared at
  // body start so a change landing mid-flush schedules the next one.
  pendingEmitFlush = null;
  // Runs one emit body after all previously-queued emits, so their
  // read-modify-writes of cachedAgentSummaries never interleave. Returns the
  // promise for THIS emit (so `await this.emitAgents()` still waits for it);
  // the chain itself swallows failures so one failed emit can't wedge the queue.
  enqueueEmit(work) {
    const run = this.emitChain.then(work, work);
    this.emitChain = run.then(
      () => void 0,
      () => void 0
    );
    return run;
  }
  emitAgents() {
    this.pendingFullEmit = true;
    return this.scheduleCoalescedEmit();
  }
  // Coalesces every roster emit requested in the current event-loop turn into
  // one flush on the next macrotask. Without this, a burst of state changes at
  // high agent counts (each send / unread / run transition / subagent flip
  // requesting its own emit) queues N sequential summary rebuilds on the emit
  // chain and starves the main process — the send/ack lag this fast path
  // exists to fix. Returns the flush promise, which resolves once the emit
  // covering this request has run, so `await emitAgents()` still means "the
  // roster event fired". The flush body swallows and logs failures: with many
  // requests sharing one flush, one caller's failed rebuild must not reject an
  // unrelated caller's await (the renderer's error refetch recovers the UI).
  scheduleCoalescedEmit() {
    const scheduled = this.pendingEmitFlush;
    if (scheduled != null) return scheduled;
    const flush = (async () => {
      await this.tm.taskBoundary.settled();
      await this.enqueueEmit(async () => {
        this.pendingEmitFlush = null;
        const full = this.pendingFullEmit;
        const agentIds = [...this.pendingDeltaAgentIds];
        this.pendingFullEmit = false;
        this.pendingDeltaAgentIds.clear();
        try {
          if (full) {
            await this.runEmitAgents();
            return;
          }
          for (const agentId of agentIds) {
            const outcome = await this.runEmitAgentUpdate(agentId);
            if (outcome === "full") return;
          }
        } catch (error4) {
          console.error("[transcript-manager] coalesced roster emit failed:", error4);
        }
      });
    })();
    this.pendingEmitFlush = flush;
    return flush;
  }
  // INVARIANT: a stamp is reserved BEFORE the snapshot content is read; a later stamp read no earlier.
  reserveSnapshotStamp() {
    return {
      snapshotEpoch: this.snapshotEpoch,
      snapshotSeq: ++this.snapshotSeq
    };
  }
  // Applies a reserved stamp to one build's rows (a full build is one coherent
  // snapshot, so its rows share the stamp). Runs at the wire/caching boundary,
  // after withRunStates, so the reconcile paths' referential-identity change
  // detection still sees reused row objects.
  applySnapshotStamp(agents, stamp) {
    return agents.map((agent) => ({ ...agent, ...stamp }));
  }
  // Finalizes ONE summary for an RPC response: applies the live run flags and
  // the caller's stamp — reserved BEFORE the summary was read (see
  // reserveSnapshotStamp) — so every summary that leaves the host is a
  // complete, ordered snapshot: a seed built from a slow response can never
  // regress a fresher streamed row.
  finalizeSummaryForRpc(summary, stamp) {
    const [finalized] = this.applySnapshotStamp(
      this.tm.runLifecycle.withRunStates([summary]),
      stamp
    );
    return finalized ?? summary;
  }
  async runEmitAgents() {
    if (this.tm.disposed) return;
    const session = await this.tm.sessions.tryEnsureSession();
    const announcedId = this.tm.sessions.getAnnouncedActiveAgentId() ?? session?.id;
    const stamp = this.reserveSnapshotStamp();
    const agents = this.applySnapshotStamp(
      this.tm.runLifecycle.withRunStates(await this.tm.sessionStore.listAgents(announcedId)),
      stamp
    );
    this.cachedAgentSummaries = agents;
    this.rosterCacheSeeded = true;
    this.emitter.emit("agents", {
      // "" is the wire's established no-active-agent sentinel (the roster
      // store reads `activeAgentId.length > 0`), which is what an account at
      // the cap with nothing adoptable has.
      activeAgentId: announcedId ?? "",
      agents,
      ordered: this.replicaWriter.nextStamp(ROSTER_REPLICA_KEY),
      coverage: { kind: "complete-roster" }
    });
  }
  // Builds ONE agent's up-to-date summary, applying live run/composing state.
  // Prefers a live (in-memory) session's open db handle when the agent has one,
  // falling back to a pooled read off disk otherwise — and if the live handle is
  // mid-teardown (a background run just retired it), it falls through to the disk
  // read rather than failing. Returns null only when the agent has no store.db
  // (deleted / not yet an agent), the cue for the caller to do a full re-list.
  async buildAgentSummary(agentId) {
    const activeId = this.tm.sessions.activeSession?.id;
    const announcedId = this.tm.sessions.getAnnouncedActiveAgentId() ?? void 0;
    const live = activeId === agentId ? this.tm.sessions.activeSession : this.tm.sessions.liveSessions.get(agentId) ?? null;
    let summary = null;
    if (live != null) {
      try {
        summary = await this.tm.sessionStore.summarizeSession(live, announcedId);
      } catch {
        summary = null;
      }
    }
    if (summary == null) {
      summary = await this.tm.sessionStore.summarizeAgentById(agentId, announcedId);
    }
    if (summary == null) return null;
    return this.tm.runLifecycle.withRunStates([summary])[0] ?? summary;
  }
  // Incremental emit: ship only the given agent's updated summary instead of
  // re-listing every agent and re-broadcasting the whole roster. Patches the
  // cached roster in place (so listAgentsSync consumers and a later full emit
  // stay correct) and emits an `agent-upserted` delta the renderer upserts by
  // id. Fail-safe: any error — or an agent that no longer has a db — falls back
  // to a full emitAgents so the renderer can never be left with a dropped or
  // stale row. Callers use it for single-agent state changes; roster-wide
  // changes (create/import/delete/group membership) still call emitAgents.
  emitAgentUpdate(agentId) {
    this.pendingDeltaAgentIds.add(agentId);
    return this.scheduleCoalescedEmit();
  }
  // Builds and emits one agent's delta, reporting what actually shipped so the
  // coalesced flush can stop early once a fallback full emit covered every
  // pending agent: "delta" (this agent's row was patched + broadcast), "full"
  // (a successful full re-list ran instead), or "failed" (nothing usable went
  // out — both the delta and its full-emit fallback failed; the renderer's own
  // error refetch recovers). Never rejects.
  async runEmitAgentUpdate(agentId) {
    if (this.tm.disposed) return "failed";
    try {
      if (!this.rosterCacheSeeded) {
        await this.runEmitAgents();
        return "full";
      }
      const session = await this.tm.sessions.tryEnsureSession();
      if (session == null) {
        await this.runEmitAgents();
        return "full";
      }
      const stamp = this.reserveSnapshotStamp();
      const summary = await this.buildAgentSummary(agentId);
      if (summary == null) {
        await this.runEmitAgents();
        return "full";
      }
      const patched = upsertAgentSummary(this.cachedAgentSummaries, summary);
      const reconciled = this.tm.runLifecycle.withRunStates(patched);
      const siblingRunFlagChanged = reconciled.some(
        (agent, index) => agent.id !== agentId && agent !== patched[index]
      );
      if (siblingRunFlagChanged) {
        await this.runEmitAgents();
        return "full";
      }
      const [stamped] = this.applySnapshotStamp(
        [reconciled.find((agent) => agent.id === agentId) ?? summary],
        stamp
      );
      const emitted = stamped ?? summary;
      this.cachedAgentSummaries = upsertAgentSummary(reconciled, emitted);
      this.emitter.emit("agent-upserted", {
        activeAgentId: this.tm.sessions.getAnnouncedActiveAgentId() ?? session.id,
        agent: emitted,
        ordered: this.replicaWriter.nextStamp(ROSTER_REPLICA_KEY)
      });
      return "delta";
    } catch (error4) {
      console.error(
        `[transcript-manager] incremental emit failed for ${agentId}; falling back to full emit:`,
        error4
      );
      try {
        await this.runEmitAgents();
        return "full";
      } catch {
        return "failed";
      }
    }
  }
};

// src/host/extensions/transcript/transcript-store.ts
var cache;
function getTranscript() {
  return cache ?? [];
}
function setTranscript(entries) {
  cache = [...entries];
}
function appendEntry(entry) {
  cache = [...cache ?? [], entry];
}
function updateEntry(id, update) {
  const current = cache ?? [];
  let updated = null;
  const next = current.map((entry) => {
    if (entry.id !== id) return entry;
    updated = update(entry);
    return updated;
  });
  if (updated == null) return null;
  cache = next;
  return updated;
}
function removeEntry(id) {
  const current = cache ?? [];
  const next = current.filter((entry) => entry.id !== id);
  if (next.length === current.length) return false;
  cache = next;
  return true;
}
function clearTranscript() {
  cache = [];
}

// src/host/extensions/transcript/roster-search.ts
var RosterSearch = class {
  constructor(tm) {
    this.tm = tm;
  }
  tm;
  // Cross-conversation content search (tier 2 sidebar search): the matching
  // MESSAGES across every agent's transcript, newest first, capped at `limit`
  // — one result per matching message (iMessage/Spotlight-style), each tagged
  // with its agent id, entry id, author role, timestamp, and a snippet.
  //
  // Served by the global FTS5 search index (ONE indexed MATCH over
  // <sandRoot>/search-index.db) when it is ready; results are filtered
  // against the live on-disk roster so a just-deleted agent can never
  // surface. The ACTIVE agent is still answered from its in-memory
  // transcript (the index reflects committed writes only), so its freshest
  // entries stay searchable exactly as before. While the index is
  // unavailable (first boot mid-backfill, an index rebuild, or a runtime
  // without FTS5) the legacy O(agents x transcript) linear scan preserves
  // the exact old behavior.
  async searchAgents(query, limit = this.tm.contentSearch.maxResults) {
    const normalized = query.trim().toLowerCase();
    if (normalized.length === 0) return [];
    if (this.tm.contentSearch.isSearchReady) {
      const indexed = await this.tm.contentSearch.searchMessages({
        query: normalized,
        limit: limit + this.tm.contentSearch.maxMatchesPerAgent
      });
      if (indexed != null) {
        const liveAgentId = this.tm.sessions.inMemoryTranscriptAgentId;
        const results = indexed.filter(
          (match2) => match2.agentId !== liveAgentId && this.tm.sessionStore.agentExists(match2.agentId)
        );
        if (liveAgentId != null) {
          const entries = getTranscript();
          const newestLiveMs = entries.reduce((newest, entry) => Math.max(newest, entry.timestampMs ?? 0), 0) || Date.now();
          for (const match2 of this.tm.contentSearch.findTranscriptMatches(entries, normalized)) {
            results.push({
              agentId: liveAgentId,
              entryId: match2.entryId,
              role: match2.role,
              timestampMs: match2.timestampMs > 0 ? match2.timestampMs : newestLiveMs,
              snippet: match2.snippet
            });
          }
        }
        return results.sort((a, b2) => b2.timestampMs - a.timestampMs).slice(0, limit);
      }
    }
    return this.searchAgentsByLinearScan(normalized, limit);
  }
  // The pre-index fallback: scan every agent's transcript body. The active
  // agent's freshest entries live in the in-memory transcript, so it is read
  // from there; every other agent is read straight off its store.db. Entries
  // lacking a timestamp fall back to the agent's last-activity time so
  // results still order sensibly across agents.
  async searchAgentsByLinearScan(normalized, limit) {
    const activeId = this.tm.getActiveAgentId();
    const agents = await this.tm.sessionStore.listAgents(activeId ?? void 0);
    const results = [];
    for (const agent of agents) {
      const entries = activeId != null && agent.id === activeId ? getTranscript() : this.tm.sessionStore.readAgentTranscriptEntries(agent.id);
      for (const match2 of this.tm.contentSearch.findTranscriptMatches(entries, normalized)) {
        results.push({
          agentId: agent.id,
          entryId: match2.entryId,
          role: match2.role,
          timestampMs: match2.timestampMs > 0 ? match2.timestampMs : agent.updatedAt,
          snippet: match2.snippet
        });
      }
    }
    results.sort((a, b2) => b2.timestampMs - a.timestampMs);
    return results.slice(0, limit);
  }
  // Cross-conversation media/file search for global search's Files results,
  // served exclusively by the FTS5 index (there is no legacy scan for media:
  // the feature simply reports no results until the index is ready). An
  // empty query browses the newest files; a non-empty query matches
  // filenames. Results are roster-filtered like searchAgents.
  async searchMedia(query, limit = this.tm.contentSearch.maxResults) {
    if (!this.tm.contentSearch.isSearchReady) return [];
    const matches = await this.tm.contentSearch.searchMedia({
      query: query.trim(),
      limit
    });
    if (matches == null) return [];
    return matches.filter((match2) => this.tm.sessionStore.agentExists(match2.agentId));
  }
};

// src/host/extensions/transcript/roster-projection.ts
var OUTLINE_STREAM_COALESCE_MS = 250;
var RosterProjection = class {
  constructor(tm) {
    this.tm = tm;
    this.rosterEmit = new RosterEmit(tm, this.emitter);
    this.profileWatch = new ProfileWatch(tm, this.emitter, this.rosterEmit);
    this.search = new RosterSearch(tm);
    this.lastKnownAgentNames = this.profileWatch.lastKnownAgentNames;
  }
  tm;
  emitter = new import_node_events3.EventEmitter();
  search;
  profileWatch;
  rosterEmit;
  lastKnownAgentNames;
  subagentWorkSources = /* @__PURE__ */ new Map();
  reportedSubagentParents = /* @__PURE__ */ new Set();
  // The last live async-task list EACH RUNNER emitted, per agent (the
  // runner's own registries, pre-ledger-merge). Kept per runner because an
  // agent can transiently have more than one: a retired or evicted runner is
  // dropped from `runners` while its uncancellable watch closures keep
  // running (and keep emitting through the wired handler), and a fresh
  // runner minted afterward reports only its OWN registries — so a single
  // last-emit slot (or the cached runner's read alone) would let one
  // runner's list mask the other's still-live wakes whose marker write
  // failed. Reads union every runner's snapshot; each emit replaces exactly
  // the emitting runner's entry (an empty emit removes it, so a fully
  // settled runner's entry — and the runner itself — become collectable).
  // The whole agent entry drops on deletion.
  lastRunnerAsyncTasks = /* @__PURE__ */ new Map();
  // Full-conversation outline (thinking + assistant text + tool calls +
  // SendMessage) for the active agent, kept in sync with the live update stream.
  outline = [];
  outlineAgentId = null;
  streamingAssistantOutlineId;
  streamingThinkingOutlineId;
  activeOutlineLoad = null;
  activeOutlineGeneration = 0;
  // Latest-wins buffer for streamed-text outline updates. Coalescing is
  // lossless for consumers: an "updated" event replaces the whole item by
  // id. While the flush is null (tests, pre-boot) emission stays immediate.
  pendingStreamOutlineUpdate = null;
  streamOutlineFlush = null;
  streamOutlineClock = realClock;
  lastStreamOutlineFlushAtMs = 0;
  get cachedAgentSummaries() {
    return this.rosterEmit.cachedAgentSummaries;
  }
  set cachedAgentSummaries(agents) {
    this.rosterEmit.cachedAgentSummaries = agents;
  }
  setOutlineStreamCoalescing(policy, clock = realClock) {
    this.streamOutlineFlush?.dispose();
    this.streamOutlineFlush = policy.wrap(() => this.flushStreamOutlineUpdate());
    this.streamOutlineClock = clock;
    this.lastStreamOutlineFlushAtMs = clock.monotonicNow();
  }
  stopOutlineStreamCoalescing() {
    this.streamOutlineFlush?.dispose();
    this.streamOutlineFlush = null;
    this.pendingStreamOutlineUpdate = null;
  }
  flushStreamOutlineUpdate() {
    const pending = this.pendingStreamOutlineUpdate;
    if (pending == null) return;
    this.pendingStreamOutlineUpdate = null;
    this.lastStreamOutlineFlushAtMs = this.streamOutlineClock.monotonicNow();
    this.emitter.emit("outline", {
      type: "updated",
      agentId: pending.agentId,
      item: pending.item
    });
  }
  async listAgents() {
    const session = await this.tm.sessions.tryEnsureSession();
    const announcedId = this.tm.sessions.getAnnouncedActiveAgentId() ?? session?.id;
    const stamp = this.rosterEmit.reserveSnapshotStamp();
    const agents = this.rosterEmit.applySnapshotStamp(
      this.tm.runLifecycle.withRunStates(await this.tm.sessionStore.listAgents(announcedId)),
      stamp
    );
    await this.rosterEmit.enqueueEmit(async () => {
      if (!this.rosterEmit.rosterCacheSeeded) {
        this.rosterEmit.cachedAgentSummaries = agents;
        this.rosterEmit.rosterCacheSeeded = true;
      }
    });
    return agents;
  }
  // A non-creating peek for the first-run gate: how many agents exist on disk,
  // without ensuring (and thereby lazily creating) an active session. Blank
  // auto-created placeholders are pruned by the store's listing, so a genuinely
  // fresh install reports zero even if a placeholder session already exists.
  async countAgentsOnDisk() {
    return (await this.tm.sessionStore.listAgents()).length;
  }
  // Whether the account is out of agent slots. Exposed for callers that must
  // refuse work BEFORE it has an irreversible remote half (creating a shared
  // room on the relay); the store's mint boundary stays the authority.
  //
  // Not a raw record count: the store reclaims the blank placeholders the
  // roster prunes before it answers yes, so this can only refuse over agents
  // the user can actually see and delete.
  async isAgentCapReached() {
    return await this.tm.sessionStore.isAgentCapReached();
  }
  searchAgents(...args) {
    return this.search.searchAgents(...args);
  }
  searchMedia(...args) {
    return this.search.searchMedia(...args);
  }
  listAgentsSync() {
    return this.rosterEmit.cachedAgentSummaries;
  }
  subscribeAgents(listener) {
    this.emitter.on("agents", listener);
    return () => {
      this.emitter.off("agents", listener);
    };
  }
  subscribeAgentUpserted(listener) {
    this.emitter.on("agent-upserted", listener);
    return () => {
      this.emitter.off("agent-upserted", listener);
    };
  }
  emitProfileChanged(...args) {
    return this.profileWatch.emitProfileChanged(...args);
  }
  subscribeProfileChanged(...args) {
    return this.profileWatch.subscribeProfileChanged(...args);
  }
  watchSessionProfile(...args) {
    return this.profileWatch.watchSessionProfile(...args);
  }
  stopWatchingProfile(...args) {
    return this.profileWatch.stopWatchingProfile(...args);
  }
  getAgentDisplayProfile(...args) {
    return this.profileWatch.getAgentDisplayProfile(...args);
  }
  resolveAgentProfile(...args) {
    return this.profileWatch.resolveAgentProfile(...args);
  }
  emitAgents(...args) {
    return this.rosterEmit.emitAgents(...args);
  }
  emitAgentUpdate(...args) {
    return this.rosterEmit.emitAgentUpdate(...args);
  }
  reserveSnapshotStamp(...args) {
    return this.rosterEmit.reserveSnapshotStamp(...args);
  }
  finalizeSummaryForRpc(...args) {
    return this.rosterEmit.finalizeSummaryForRpc(...args);
  }
  subscribe(listener) {
    this.emitter.on("event", listener);
    return () => {
      this.emitter.off("event", listener);
    };
  }
  subscribeOutline(listener) {
    this.emitter.on("outline", listener);
    return () => {
      this.emitter.off("outline", listener);
    };
  }
  subscribeSubagents(listener) {
    this.emitter.on("subagents", listener);
    return () => {
      this.emitter.off("subagents", listener);
    };
  }
  subscribeAsyncTasks(listener) {
    this.emitter.on("async-tasks", listener);
    return () => {
      this.emitter.off("async-tasks", listener);
    };
  }
  // Every subagent a parent agent has dispatched (running and finished). Read
  // from the parent's live runner if it exists; an agent that never ran (or
  // never dispatched a subagent) simply has none. Does not create a runner.
  async getSubagents(parentAgentId) {
    return this.tm.runnerRegistry.runners.get(parentAgentId)?.listSubagents() ?? [];
  }
  // The async work currently in progress for a parent agent — its pending-wake
  // set (running subagents, backgrounded shells, watched cloud agents), for
  // the dev-facing async-tasks panel. Unions the live runner's registries
  // (the watchers whose settles fire the revival) with the agent's durable
  // pending-wake markers, de-duplicated by (kind, workId): the ledger covers
  // the wakes a cached-runner read alone would miss — a retired background
  // agent's runner is evicted from `this.tm.runnerRegistry.runners` while its watch closures
  // keep running, and a completion queued for revival has already left the
  // live registries but not yet delivered its wake (see async-task-union.ts).
  // Does not create a runner.
  async getAsyncTasks(parentAgentId) {
    return this.mergedAsyncTasks(parentAgentId);
  }
  mergedAsyncTasks(parentAgentId) {
    if (this.tm.sessions.deletedAgentIds.has(parentAgentId)) return [];
    const cachedRunner = this.tm.runnerRegistry.runners.get(parentAgentId);
    const liveUnion = [...cachedRunner?.listAsyncTasks() ?? []];
    const seen = new Set(liveUnion.map((task) => `${task.kind}\0${task.id}`));
    for (const [runner, tasks] of this.lastRunnerAsyncTasks.get(parentAgentId) ?? []) {
      if (runner === cachedRunner) continue;
      for (const task of tasks) {
        const key = `${task.kind}\0${task.id}`;
        if (seen.has(key)) continue;
        seen.add(key);
        liveUnion.push(task);
      }
    }
    return mergeAsyncTasks(
      liveUnion,
      this.tm.pendingWakeStore?.listPending().filter((marker17) => marker17.agentId === parentAgentId) ?? []
    );
  }
  // Returns the full-conversation outline for a given agent. The active agent's
  // outline is served from the live in-memory copy; a background subagent is
  // served from the parent runner that owns it (its transcript is mirrored under
  // its own id, but it has no sidebar session/db to read); other agents are read
  // from their persisted conversation state.
  async getConversationOutline(agentId) {
    if (isSandSubagentId(agentId)) {
      let items2 = [];
      for (const runner of this.tm.runnerRegistry.runners.values()) {
        if (runner.hasSubagent(agentId)) {
          try {
            items2 = await runner.getSubagentOutline(agentId);
          } catch {
            items2 = [];
          }
          break;
        }
      }
      this.emitOutline({ type: "snapshot", agentId, items: items2 });
      return items2;
    }
    const session = await this.tm.sessions.ensureSession();
    if (session.id === agentId) {
      const generation = this.activeOutlineGeneration;
      const items2 = await this.loadActiveOutline(session);
      if (this.activeOutlineGeneration === generation) {
        this.emitOutline({ type: "snapshot", agentId, items: items2 });
      }
      return items2;
    }
    let items = [];
    try {
      items = await this.tm.sessionStore.getAgentOutline(agentId);
    } catch {
      items = [];
    }
    this.emitOutline({ type: "snapshot", agentId, items });
    return items;
  }
  async loadActiveOutline(session) {
    if (this.outlineAgentId === session.id) {
      return this.activeOutlineLoad == null ? this.outline : await this.activeOutlineLoad;
    }
    this.outline = [];
    this.outlineAgentId = session.id;
    this.streamingAssistantOutlineId = void 0;
    this.streamingThinkingOutlineId = void 0;
    const generation = this.activeOutlineGeneration;
    const promise2 = (async () => {
      const items2 = await this.tm.sessionStore.getSessionOutline(session).then(
        (items3) => items3,
        () => []
      );
      if (this.activeOutlineGeneration === generation && this.tm.sessions.activeSession?.id === session.id && this.outlineAgentId === session.id) {
        this.outline = [...items2, ...this.outline];
        return this.outline;
      }
      return items2;
    })();
    this.activeOutlineLoad = promise2;
    const items = await promise2;
    if (this.activeOutlineLoad === promise2) this.activeOutlineLoad = null;
    return items;
  }
  invalidateActiveOutline() {
    this.flushStreamOutlineUpdate();
    this.activeOutlineGeneration += 1;
    this.activeOutlineLoad = null;
    this.outline = [];
    this.outlineAgentId = null;
    this.streamingAssistantOutlineId = void 0;
    this.streamingThinkingOutlineId = void 0;
  }
  appendOutlineItem(item) {
    this.outline = [...this.outline, item];
    if (this.outlineAgentId != null) {
      this.emitOutline({ type: "appended", agentId: this.outlineAgentId, item });
    }
  }
  updateOutlineItem(id, update, options2) {
    let updated = null;
    this.outline = this.outline.map((item) => {
      if (item.id !== id) return item;
      updated = update(item);
      return updated;
    });
    if (updated != null && this.outlineAgentId != null) {
      if (options2?.coalesce === true && this.streamOutlineFlush != null) {
        if (this.pendingStreamOutlineUpdate != null && this.pendingStreamOutlineUpdate.item.id !== id) {
          this.flushStreamOutlineUpdate();
        }
        this.pendingStreamOutlineUpdate = {
          agentId: this.outlineAgentId,
          item: updated
        };
        if (this.streamOutlineClock.monotonicNow() - this.lastStreamOutlineFlushAtMs >= OUTLINE_STREAM_COALESCE_MS) {
          this.flushStreamOutlineUpdate();
        } else {
          this.streamOutlineFlush();
        }
        return updated;
      }
      this.emitOutline({
        type: "updated",
        agentId: this.outlineAgentId,
        item: updated
      });
    }
    return updated;
  }
  applyAgentUpdateToOutline(update) {
    if (this.outlineAgentId == null) return;
    switch (update.type) {
      case "text-delta": {
        if (update.text.length === 0) return;
        this.streamingThinkingOutlineId = void 0;
        const existingId = this.streamingAssistantOutlineId;
        if (existingId != null) {
          const updated = this.updateOutlineItem(
            existingId,
            (item2) => item2.kind === "assistant-text" ? { ...item2, text: `${item2.text}${update.text}` } : item2,
            { coalesce: true }
          );
          if (updated != null) return;
        }
        const item = {
          kind: "assistant-text",
          id: crypto.randomUUID(),
          text: update.text
        };
        this.streamingAssistantOutlineId = item.id;
        this.appendOutlineItem(item);
        return;
      }
      case "thinking-delta": {
        if (update.text.length === 0) return;
        this.streamingAssistantOutlineId = void 0;
        const existingId = this.streamingThinkingOutlineId;
        if (existingId != null) {
          const updated = this.updateOutlineItem(
            existingId,
            (item2) => item2.kind === "thinking" ? { ...item2, text: `${item2.text}${update.text}` } : item2,
            { coalesce: true }
          );
          if (updated != null) return;
        }
        const item = {
          kind: "thinking",
          id: crypto.randomUUID(),
          text: update.text
        };
        this.streamingThinkingOutlineId = item.id;
        this.appendOutlineItem(item);
        return;
      }
      case "tool-call": {
        if (update.name === SEND_MESSAGE_TOOL_CALL_OUTLINE_NAME) return;
        this.streamingAssistantOutlineId = void 0;
        this.streamingThinkingOutlineId = void 0;
        const updated = this.updateOutlineItem(
          update.id,
          (item) => item.kind === "tool-call" ? {
            ...item,
            name: update.name,
            status: update.status,
            summary: update.summary ?? item.summary
          } : item
        );
        if (updated != null) return;
        this.appendOutlineItem({
          kind: "tool-call",
          id: update.id,
          name: update.name,
          status: update.status,
          summary: update.summary
        });
        return;
      }
      case "send-message": {
        this.streamingAssistantOutlineId = void 0;
        this.streamingThinkingOutlineId = void 0;
        this.appendOutlineItem({
          kind: "send-message",
          id: crypto.randomUUID(),
          message: update.message,
          timestampMs: update.timestampMs
        });
        return;
      }
      case "turn-ended": {
        this.streamingAssistantOutlineId = void 0;
        this.streamingThinkingOutlineId = void 0;
        return;
      }
      default:
        return;
    }
  }
  emit(event, owningAgentId) {
    this.emitter.emit("event", this.withOrderedStamp(this.withOwningAgentId(event, owningAgentId)));
  }
  // Stamp each transcript emission with the additive ordered
  // envelope for ITS OWNING transcript replica (`transcript:<agentId>`), so a
  // reader can reject strictly-late events per agent without trusting its own
  // routing fallbacks. Sequences are reserved at emit time, so reservation
  // order IS emit order and per-key contiguity holds (a skipped reservation
  // reads as a gap and forces a resync). The default append path emits before
  // its persist commits, so a stamp can describe an entry a dying Host never
  // persisted; the epoch rotates with the process, so no such sequence
  // survives a restart. When no owner is resolvable (pre-load delta with an
  // empty pointer) the event ships unstamped, exactly like an older Host.
  withOrderedStamp(event) {
    const agentId = event.type === "snapshot" ? event.activeAgentId : event.agentId;
    if (agentId == null || agentId.length === 0) return event;
    const ordered = this.rosterEmit.replicaWriter.nextStamp(transcriptReplicaKey(agentId));
    if (event.type !== "snapshot") return { ...event, ordered };
    return {
      ...event,
      ordered,
      coverage: {
        kind: "transcript-live-range",
        fromSequence: 1,
        throughSequence: ordered.sequence
      }
    };
  }
  // Stamps the owning agent id onto every non-snapshot transcript delta so the
  // desktop can route it to that agent's transcript cache by id instead of its
  // laggy active-session pointer (see the TranscriptEvent doc comment for the
  // gray-bubble bug this prevents). Most deltas mutate the active in-memory
  // transcript; an id-addressed send can explicitly name its off-screen owner.
  // The snapshot already carries `activeAgentId`; when no owner is known the
  // field is omitted and the desktop falls back to its pointer.
  withOwningAgentId(event, owningAgentId) {
    if (event.type === "snapshot") return event;
    const agentId = owningAgentId ?? this.tm.sessions.inMemoryTranscriptAgentId;
    if (agentId == null || agentId.length === 0) return event;
    return { ...event, agentId };
  }
  emitOutline(event) {
    this.flushStreamOutlineUpdate();
    this.emitter.emit("outline", event);
  }
  // Fan a runner's live pending-wake change to subscribers, merged with the
  // agent's durable markers so the streamed view matches getAsyncTasks (a
  // settled watch whose revival has not yet taken delivery ownership stays
  // visible as a ledger row until clearSettledPendingWake emits the drop).
  emitAsyncTasks(runner, event) {
    if (this.tm.sessions.deletedAgentIds.has(event.parentAgentId)) return;
    const perRunner = this.lastRunnerAsyncTasks.get(event.parentAgentId) ?? /* @__PURE__ */ new Map();
    if (event.tasks.length === 0) {
      perRunner.delete(runner);
    } else {
      perRunner.set(runner, event.tasks);
    }
    if (perRunner.size === 0) {
      this.lastRunnerAsyncTasks.delete(event.parentAgentId);
    } else {
      this.lastRunnerAsyncTasks.set(event.parentAgentId, perRunner);
    }
    this.emitter.emit("async-tasks", {
      parentAgentId: event.parentAgentId,
      tasks: this.mergedAsyncTasks(event.parentAgentId)
    });
  }
  // The marker-clear counterpart: a durable pending wake just ended (its
  // revival took delivery ownership, or it was deliberately disarmed), which
  // changes the merged view without any runner-side registry change.
  emitAsyncTasksForAgent(agentId) {
    this.emitter.emit("async-tasks", {
      parentAgentId: agentId,
      tasks: this.mergedAsyncTasks(agentId)
    });
  }
  emitSubagents(source, event) {
    const parentAgentId = event.parentAgentId;
    const sources = this.subagentWorkSources.get(parentAgentId) ?? /* @__PURE__ */ new Set();
    sources.add(source);
    this.subagentWorkSources.set(parentAgentId, sources);
    const hasRunningSubagent = this.liveSubagentParentIds().has(parentAgentId);
    const hadRunningSubagent = this.reportedSubagentParents.has(parentAgentId);
    if (hasRunningSubagent) {
      this.reportedSubagentParents.add(parentAgentId);
    } else {
      this.reportedSubagentParents.delete(parentAgentId);
    }
    try {
      this.emitter.emit("subagents", event);
    } catch (error4) {
      this.tm.productAnalytics.trackEvent("sand.subagent.fanout_failed", {
        agent_id: parentAgentId,
        error_type: error4 instanceof Error ? error4.name : "unknown"
      });
    }
    if (hasRunningSubagent === hadRunningSubagent) return;
    void this.emitAgentUpdate(parentAgentId);
  }
  liveSubagentParentIds() {
    const parents = /* @__PURE__ */ new Set();
    for (const [agentId, sources] of this.subagentWorkSources) {
      for (const source of sources) {
        if (source.hasRunningSubagents()) {
          parents.add(agentId);
        } else {
          sources.delete(source);
        }
      }
      if (sources.size === 0) this.subagentWorkSources.delete(agentId);
    }
    return parents;
  }
  forgetAgentSubagentWork(agentId) {
    this.subagentWorkSources.delete(agentId);
    this.reportedSubagentParents.delete(agentId);
  }
};

// src/host/extensions/transcript/sand-ack-obligation-store.ts
var import_node_fs84 = require("node:fs");
var import_node_path141 = require("node:path");
function parseAckObligationsFile(raw) {
  if (raw == null) return [];
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return [];
  }
  if (typeof value !== "object" || value === null) return [];
  const pending = value.pending;
  if (!Array.isArray(pending)) return [];
  const obligations = [];
  for (const entry of pending) {
    const obligation = coerceObligation(entry);
    if (obligation != null) obligations.push(obligation);
  }
  return obligations;
}
function finiteNumber(value, fallback2) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback2;
}
function coerceObligation(entry) {
  if (typeof entry !== "object" || entry === null) return null;
  const e = entry;
  if (typeof e.agentId !== "string" || e.agentId.length === 0) return null;
  const createdAtMs = finiteNumber(e.createdAtMs, 0);
  return {
    agentId: e.agentId,
    createdAtMs,
    lastSendAtMs: finiteNumber(e.lastSendAtMs, createdAtMs),
    ...typeof e.lastInterruptAtMs === "number" && Number.isFinite(e.lastInterruptAtMs) ? { lastInterruptAtMs: e.lastInterruptAtMs } : {},
    coalescedCount: Math.max(1, finiteNumber(e.coalescedCount, 1)),
    redriveAttempts: Math.max(0, finiteNumber(e.redriveAttempts, 0))
  };
}
var SandAckObligationStore = class {
  filePath;
  cache = null;
  constructor(rootDir) {
    this.filePath = (0, import_node_path141.join)(rootDir, SAND_ACK_OBLIGATIONS_FILE_NAME);
  }
  get(agentId) {
    return this.readPending().find((entry) => entry.agentId === agentId);
  }
  list() {
    return this.readPending();
  }
  // Record a fresh obligation, or fold a follow-up send into the existing one.
  // Returns the stored record plus whether it was newly created.
  recordSend(agentId, send) {
    const existing = this.get(agentId);
    const obligation = existing == null ? {
      agentId,
      createdAtMs: send.atMs,
      lastSendAtMs: send.atMs,
      coalescedCount: 1,
      redriveAttempts: 0
    } : {
      ...existing,
      lastSendAtMs: send.atMs,
      coalescedCount: existing.coalescedCount + 1
    };
    this.upsert(obligation);
    return { obligation, created: existing == null };
  }
  // Stamp the interrupt anchor onto an existing obligation. No-op when none
  // is outstanding: an anchor alone must never resurrect a fulfilled record.
  recordInterrupt(agentId, atMs) {
    const existing = this.get(agentId);
    if (existing == null) return;
    this.upsert({ ...existing, lastInterruptAtMs: atMs });
  }
  // Record that one more re-drive attempt was spent. Persisted BEFORE the
  // re-drive turn runs, so a crash loop can never re-drive unboundedly.
  recordRedriveAttempt(agentId) {
    const existing = this.get(agentId);
    if (existing == null) return void 0;
    const next = {
      ...existing,
      redriveAttempts: existing.redriveAttempts + 1
    };
    this.upsert(next);
    return next;
  }
  // Drop one agent's obligation (fulfilled, lost, or the agent was deleted).
  clear(agentId) {
    try {
      const remaining = this.readPending().filter((entry) => entry.agentId !== agentId);
      if (remaining.length === this.readPending().length) return;
      this.write(remaining);
    } catch {
    }
  }
  upsert(obligation) {
    try {
      this.write([
        ...this.readPending().filter((entry) => entry.agentId !== obligation.agentId),
        obligation
      ]);
    } catch {
    }
  }
  readPending() {
    if (this.cache != null) return this.cache;
    let raw;
    try {
      raw = (0, import_node_fs84.readFileSync)(this.filePath, "utf8");
    } catch {
      raw = null;
    }
    this.cache = parseAckObligationsFile(raw);
    return this.cache;
  }
  // Persist THEN cache, so the in-memory view can never run ahead of the disk:
  // a failed write throws to the caller's best-effort catch with the cache
  // still holding the persisted (stale) state — this process and the next boot
  // then agree, and the bounded re-drive self-heals the stale record (one extra
  // nudge at worst) instead of a fulfilled-in-memory-only obligation silently
  // resurrecting after a restart. An empty list is written as an empty file
  // (same atomic-rename path), never a delete with its own failure mode.
  write(pending) {
    const file2 = { version: 1, pending };
    const partPath = `${this.filePath}.part`;
    try {
      (0, import_node_fs84.mkdirSync)((0, import_node_path141.dirname)(this.filePath), { recursive: true });
    } catch {
    }
    (0, import_node_fs84.writeFileSync)(partPath, JSON.stringify(file2));
    (0, import_node_fs84.renameSync)(partPath, this.filePath);
    this.cache = pending;
  }
};

// src/host/extensions/transcript/sand-pending-wake-store.ts
var import_node_fs85 = require("node:fs");
var import_node_path142 = require("node:path");
var PENDING_WAKE_KINDS = ["cloud-agent", "subagent", "shell"];
function parsePendingWakeFile(raw) {
  if (raw == null) return [];
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return [];
  }
  if (typeof value !== "object" || value === null) return [];
  return coercePendingWakeMarkers(value.pending);
}
function coercePendingWakeMarkers(value) {
  if (!Array.isArray(value)) return [];
  const markers = [];
  for (const entry of value) {
    const marker17 = coerceMarker(entry);
    if (marker17 != null) markers.push(marker17);
  }
  return markers;
}
function coerceMarker(entry) {
  if (typeof entry !== "object" || entry === null) return null;
  const e = entry;
  if (typeof e.agentId !== "string" || e.agentId.length === 0) return null;
  if (typeof e.workId !== "string" || e.workId.length === 0) return null;
  if (!PENDING_WAKE_KINDS.includes(e.kind)) return null;
  const quietOrigin = coerceQuietOrigin(e.quietOrigin);
  return {
    agentId: e.agentId,
    kind: e.kind,
    workId: e.workId,
    markedAtMs: typeof e.markedAtMs === "number" && Number.isFinite(e.markedAtMs) ? e.markedAtMs : 0,
    ...quietOrigin != null ? { quietOrigin } : {},
    ...typeof e.title === "string" && e.title.length > 0 ? { title: e.title } : {},
    ...typeof e.subagentType === "string" && e.subagentType.length > 0 ? { subagentType: e.subagentType } : {},
    ...e.interruptedByRecreate === true ? { interruptedByRecreate: true } : {}
  };
}
function coerceQuietOrigin(value) {
  if (typeof value !== "object" || value === null) return null;
  const automation = value.automation;
  if (automation == null) return {};
  if (typeof automation !== "object") return {};
  const a = automation;
  if (typeof a.id === "string" && a.id.length > 0 && typeof a.name === "string") {
    return { automation: { id: a.id, name: a.name } };
  }
  return {};
}
function markerKeyMatches(marker17, agentId, kind, workId) {
  return marker17.agentId === agentId && marker17.kind === kind && marker17.workId === workId;
}
function upsertPendingWakeMarker(existing, marker17) {
  return [
    ...existing.filter(
      (entry) => !markerKeyMatches(entry, marker17.agentId, marker17.kind, marker17.workId)
    ),
    marker17
  ];
}
var SandPendingWakeStore = class {
  filePath;
  constructor(rootDir) {
    this.filePath = (0, import_node_path142.join)(rootDir, SAND_PENDING_WAKE_FILE_NAME);
  }
  // Record (or refresh) that an agent is owed a wake for this work. Best-effort
  // — a failed write must never break the arming turn — but the failure is
  // REPORTED (false) so the caller's telemetry can say persist_failed instead
  // of a false "persisted" that would mask the very silent-drop this store
  // exists to prevent.
  markPending(marker17) {
    try {
      this.write(upsertPendingWakeMarker(this.readPending(), marker17));
      return true;
    } catch {
      return false;
    }
  }
  // Every wake currently pending. Empty on a clean boot.
  listPending() {
    return this.readPending();
  }
  // Whether one wake's marker is currently pending. The pod-recreate carry uses
  // this as its "does THIS host still own the wake locally?" check: on the OLD
  // box (an abandoned roll) the marker never left this file and the in-memory
  // watcher is still live, so a carried-back wake must be skipped, while the
  // NEW pod boots without the file (denylisted from the per-box store) and
  // re-arms it.
  hasPending(agentId, kind, workId) {
    return this.readPending().some((entry) => markerKeyMatches(entry, agentId, kind, workId));
  }
  // Drop one wake's marker (its completion fired, or its re-arm was consumed).
  // Returns whether a marker was actually removed, so the caller's settle
  // telemetry only fires for wakes that were durably tracked. Best-effort: a
  // failed write reads as "nothing removed".
  clearOne(agentId, kind, workId) {
    try {
      const existing = this.readPending();
      const remaining = existing.filter((entry) => !markerKeyMatches(entry, agentId, kind, workId));
      if (remaining.length === existing.length) return false;
      if (remaining.length === 0) {
        this.deleteFile();
      } else {
        this.write(remaining);
      }
      return true;
    } catch {
      return false;
    }
  }
  // Drop every marker owed to one agent (it was deleted — a gone agent must
  // never be revived, so its wakes have nothing left to re-arm). Best-effort.
  clearAgent(agentId) {
    try {
      const existing = this.readPending();
      const remaining = existing.filter((entry) => entry.agentId !== agentId);
      if (remaining.length === existing.length) return;
      if (remaining.length === 0) {
        this.deleteFile();
      } else {
        this.write(remaining);
      }
    } catch {
    }
  }
  // Drop all markers.
  clearAll() {
    this.deleteFile();
  }
  // Drop every marker whose last arm is older than `maxAgeMs`, returning the
  // pruned markers so the caller can report them. Keeps the file bounded when a
  // wake can never settle (its agent long gone, a watcher that keeps failing to
  // re-arm across boots). Best-effort: a failed write prunes nothing.
  pruneStale(maxAgeMs, nowMs2 = Date.now()) {
    try {
      const existing = this.readPending();
      const pruned = existing.filter((entry) => nowMs2 - entry.markedAtMs > maxAgeMs);
      if (pruned.length === 0) return [];
      const remaining = existing.filter((entry) => nowMs2 - entry.markedAtMs <= maxAgeMs);
      if (remaining.length === 0) {
        this.deleteFile();
      } else {
        this.write(remaining);
      }
      return pruned;
    } catch {
      return [];
    }
  }
  readPending() {
    let raw;
    try {
      raw = (0, import_node_fs85.readFileSync)(this.filePath, "utf8");
    } catch {
      raw = null;
    }
    return parsePendingWakeFile(raw);
  }
  write(pending) {
    const file2 = { version: 1, pending };
    const partPath = `${this.filePath}.part`;
    try {
      (0, import_node_fs85.mkdirSync)((0, import_node_path142.dirname)(this.filePath), { recursive: true });
    } catch {
    }
    (0, import_node_fs85.writeFileSync)(partPath, JSON.stringify(file2));
    (0, import_node_fs85.renameSync)(partPath, this.filePath);
  }
  deleteFile() {
    try {
      (0, import_node_fs85.rmSync)(this.filePath, { force: true });
    } catch {
    }
  }
};

// src/host/extensions/transcript/sand-upgrade-resume-store.ts
var import_node_fs86 = require("node:fs");
var import_node_path143 = require("node:path");
function parseUpgradeResumeFile(raw) {
  if (raw == null) return [];
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return [];
  }
  if (typeof value !== "object" || value === null) return [];
  const pending = value.pending;
  if (!Array.isArray(pending)) return [];
  const markers = [];
  for (const entry of pending) {
    const marker17 = coerceMarker2(entry);
    if (marker17 != null) markers.push(marker17);
  }
  return markers;
}
function coerceMarker2(entry) {
  if (typeof entry !== "object" || entry === null) return null;
  const e = entry;
  if (typeof e.agentId !== "string" || e.agentId.length === 0) return null;
  return {
    agentId: e.agentId,
    markedAtMs: typeof e.markedAtMs === "number" && Number.isFinite(e.markedAtMs) ? e.markedAtMs : 0,
    ...typeof e.source === "string" ? { source: e.source } : {},
    ...typeof e.automationId === "string" ? { automationId: e.automationId } : {},
    ...typeof e.automationRunId === "string" ? { automationRunId: e.automationRunId } : {}
  };
}
function upsertResumeMarker(existing, marker17) {
  return [...existing.filter((entry) => entry.agentId !== marker17.agentId), marker17];
}
var SandUpgradeResumeStore = class {
  filePath;
  constructor(rootDir) {
    this.filePath = (0, import_node_path143.join)(rootDir, SAND_UPGRADE_RESUME_FILE_NAME);
  }
  // Record (or refresh) that an agent owes a continuation. Best-effort.
  markPending(marker17) {
    try {
      const next = upsertResumeMarker(this.readPending(), marker17);
      this.write(next);
    } catch {
    }
  }
  // Every agent currently pending resume. Empty on a clean (non-interrupted) boot.
  listPending() {
    return this.readPending();
  }
  // Drop one agent's marker once its resume has been kicked off, so a later
  // restart never re-resumes the same turn. Best-effort.
  clear(agentId) {
    try {
      const remaining = this.readPending().filter((entry) => entry.agentId !== agentId);
      if (remaining.length === 0) {
        this.deleteFile();
      } else {
        this.write(remaining);
      }
    } catch {
    }
  }
  // Drop all markers (e.g. after the boot resume pass has consumed them).
  clearAll() {
    this.deleteFile();
  }
  readPending() {
    let raw;
    try {
      raw = (0, import_node_fs86.readFileSync)(this.filePath, "utf8");
    } catch {
      raw = null;
    }
    return parseUpgradeResumeFile(raw);
  }
  write(pending) {
    const file2 = { version: 1, pending };
    const partPath = `${this.filePath}.part`;
    try {
      (0, import_node_fs86.mkdirSync)((0, import_node_path143.dirname)(this.filePath), { recursive: true });
    } catch {
    }
    (0, import_node_fs86.writeFileSync)(partPath, JSON.stringify(file2));
    (0, import_node_fs86.renameSync)(partPath, this.filePath);
  }
  deleteFile() {
    try {
      (0, import_node_fs86.rmSync)(this.filePath, { force: true });
    } catch {
    }
  }
};

// src/host/extensions/transcript/transcript-manager.ts
var import_node_path154 = require("node:path");
var import_node_url14 = require("node:url");
init_scheduling();

// src/host/ports/product-analytics.ts
function createNoopSandProductAnalytics() {
  return { trackEvent: () => {
  } };
}

// src/host/extensions/transcript/ack-obligations.ts
var import_node_crypto53 = require("node:crypto");

// src/host/extensions/transcript/turn-runtime.ts
init_dist6();
init_esm2();

// src/shared/message-reference.ts
var MESSAGE_ADDRESS_EXACT = /^t(?:\d+u(?:a\d+)?|(?:\d+|b)[as]\d+)$/;
function isMessageAddress(value) {
  return MESSAGE_ADDRESS_EXACT.test(value);
}

