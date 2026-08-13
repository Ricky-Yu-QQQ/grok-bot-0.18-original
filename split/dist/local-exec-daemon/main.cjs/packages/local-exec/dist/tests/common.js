// ../packages/local-exec/dist/tests/common.js
var MockIgnoreService = class {
  isCursorIgnored(_filePath) {
    return Promise.resolve(false);
  }
  isGitIgnored(_filePath) {
    return Promise.resolve(false);
  }
  isIgnoredByAny(_filePath) {
    return Promise.resolve(false);
  }
  listCursorIgnoreFilesByRoot(_root) {
    return Promise.resolve([]);
  }
  isRepoBlocked(_filePath) {
    return Promise.resolve(false);
  }
  getCursorIgnoreMapping() {
    return Promise.resolve({});
  }
  getGitIgnoreMapping() {
    return Promise.resolve({});
  }
  getRepoBlockExcludeGlobs(_rootDirectory) {
    return Promise.resolve([]);
  }
};
var MockPermissionsService = class {
  constructor() {
    this._shouldBlockShellCommandImpl = async (_ctx, _cmd, _opts, requestedPolicy) => ({
      kind: "allow",
      policy: requestedPolicy ?? { type: "insecure_none" }
    });
    this._shouldEnforceShellInvariantBlocksImpl = async () => ({ kind: "allow" });
    this._isShellCommandFullyAllowlistedImpl = async () => false;
    this._isMcpFullyAllowlistedImpl = async () => false;
  }
  shouldBlockRead(_filePath) {
    return Promise.resolve(false);
  }
  shouldBlockWrite(_ctx, _filePath, _newContents) {
    return Promise.resolve(false);
  }
  shouldBlockShellCommand(ctx, command, options, requestedPolicy) {
    return this._shouldBlockShellCommandImpl(ctx, command, options, requestedPolicy);
  }
  shouldEnforceShellInvariantBlocks(ctx, options, requestedPolicy) {
    return this._shouldEnforceShellInvariantBlocksImpl(ctx, options, requestedPolicy);
  }
  setShouldEnforceShellInvariantBlocks(impl) {
    this._shouldEnforceShellInvariantBlocksImpl = impl;
  }
  isShellCommandFullyAllowlisted(ctx, command, options) {
    return this._isShellCommandFullyAllowlistedImpl(ctx, command, options);
  }
  setIsShellCommandFullyAllowlisted(impl) {
    this._isShellCommandFullyAllowlistedImpl = impl;
  }
  shouldBlockMcp(_ctx, _args) {
    return Promise.resolve(false);
  }
  isMcpFullyAllowlisted(ctx, options) {
    return this._isMcpFullyAllowlistedImpl(ctx, options);
  }
  isWebFetchFullyAllowlisted(_ctx, _options) {
    return Promise.resolve(false);
  }
  setIsMcpFullyAllowlisted(impl) {
    this._isMcpFullyAllowlistedImpl = impl;
  }
  addToAllowList(_ctx, _kind, _value) {
    return Promise.resolve();
  }
  addToDenyList(_ctx, _kind, _value) {
    return Promise.resolve();
  }
  setShouldBlockShellCommand(impl) {
    this._shouldBlockShellCommandImpl = impl;
  }
};

// src/host/local-exec/local-exec-machine.ts
init_dist4();
init_dist2();
var SandLocalExecPathError = class extends Error {
};
async function statOrUndefined(path13) {
  try {
    return await (0, import_promises20.stat)(path13);
  } catch {
    return void 0;
  }
}
async function regularFileSizeBytes(path13) {
  const stats = await statOrUndefined(path13);
  return stats?.isFile() ? stats.size : void 0;
}
function resolveLocalExecRoot(env = process.env) {
  const configured = env.SAND_LOCAL_EXEC_ROOT?.trim() || env.SAND_AGENT_PROJECT_DIR?.trim();
  return configured != null && configured.length > 0 ? configured : (0, import_node_os12.homedir)();
}
async function isDirectory(path13) {
  return (await statOrUndefined(path13))?.isDirectory() ?? false;
}
async function resolveShellWorkingDirectory(args) {
  const requested = args.requested.trim();
  if (requested.length === 0) {
    return { workingDirectory: requested, fellBackToRoot: false };
  }
  const resolved = resolvePath(requested, args.root);
  if (await isDirectory(resolved)) {
    return { workingDirectory: resolved, fellBackToRoot: false };
  }
  return { workingDirectory: args.root, fellBackToRoot: true };
}
function missingWorkingDirectoryNotice(args) {
  return `working directory ${args.requested} does not exist on this machine; running in ${args.root} instead
`;
}
function escapesRoot(base, target) {
  const rel = (0, import_node_path37.relative)(base, target);
  return rel !== "" && (rel.startsWith("..") || (0, import_node_path37.isAbsolute)(rel));
}
async function containPath(args) {
  const { root, path: p2 } = args;
  const resolved = (0, import_node_path37.isAbsolute)(p2) ? (0, import_node_path37.resolve)(p2) : (0, import_node_path37.resolve)(root, p2);
  if (escapesRoot(root, resolved)) {
    throw new SandLocalExecPathError(
      `Path is outside the allowed local-exec root and was refused: ${p2}`
    );
  }
  let realRoot;
  try {
    realRoot = await (0, import_promises20.realpath)(root);
  } catch {
    return resolved;
  }
  const realResolved = await realpathNearestExisting(resolved);
  if (escapesRoot(realRoot, realResolved)) {
    throw new SandLocalExecPathError(
      `Path resolves through a symlink to outside the allowed local-exec root and was refused: ${p2}`
    );
  }
  return resolved;
}
function buildLocalExecManager(root, maxFileBytes) {
  const permissionsService = new MockPermissionsService();
  const ignoreService = new MockIgnoreService();
  const terminalExecutor = createDefaultTerminalExecutor({
    env: { CURSOR_AGENT: "1", SAND_AGENT: "1" }
  }).clone(root);
  const shellCoreExecutor = new BaseShellCoreExecutor(terminalExecutor, root, root);
  const backgroundShellExecutor = new LocalBackgroundShellExecutor(
    permissionsService,
    shellCoreExecutor,
    ignoreService,
    root,
    void 0,
    void 0
  );
  const shellStreamExecutor = new LocalShellStreamExecutor(
    permissionsService,
    shellCoreExecutor,
    ignoreService,
    backgroundShellExecutor.getManager()
  );
  const readExecutor = new LocalReadExecutor(permissionsService, root);
  const lsExecutor = new LocalLsExecutor(permissionsService, ignoreService, root);
  const registry3 = new RegistryResourceAccessor();
  registry3.register(shellStreamExecutorResource, {
    execute: (ctx, args) => (async function* () {
      const requested = args.workingDirectory;
      const resolution = await resolveShellWorkingDirectory({
        root,
        requested
      });
      args.workingDirectory = resolution.workingDirectory;
      if (resolution.fellBackToRoot) {
        yield new ShellStream({
          event: {
            case: "stderr",
            value: new ShellStreamStderr({
              data: missingWorkingDirectoryNotice({ requested, root })
            })
          }
        });
      }
      yield* shellStreamExecutor.execute(ctx, args);
    })()
  });
  registry3.register(backgroundShellExecutorResource, {
    execute: async (ctx, args) => {
      const resolution = await resolveShellWorkingDirectory({
        root,
        requested: args.workingDirectory
      });
      args.workingDirectory = resolution.workingDirectory;
      return await backgroundShellExecutor.execute(ctx, args);
    }
  });
  registry3.register(readExecutorResource, {
    execute: async (ctx, args) => {
      const resolved = await containPath({ root, path: args.path });
      const sizeBytes = await regularFileSizeBytes(resolved);
      if (sizeBytes !== void 0 && sizeBytes > maxFileBytes) {
        return new ReadResult({
          result: {
            case: "error",
            value: new ReadError({
              path: resolved,
              error: localExecFileTooLargeMessage(sizeBytes, maxFileBytes)
            })
          }
        });
      }
      return await readExecutor.execute(ctx, args);
    }
  });
  registry3.register(lsExecutorResource, {
    execute: async (ctx, args) => {
      await containPath({ root, path: args.path });
      return await lsExecutor.execute(ctx, args);
    }
  });
  return SimpleControlledExecManager.fromResources(registry3);
}

// src/host/local-exec/local-exec-provider.ts
var SandLocalExecStreamError = class extends Error {
};
var SSE_RECONNECT_MIN_MS = 1e3;
var SSE_RECONNECT_MAX_MS = 1e4;
var SSE_STALL_TIMEOUT_MS = 35e3;
var STALE_CONNECTION_FAILURE_THRESHOLD = 3;
var RESPONSE_POST_RETRIES = 3;
var RESPONSE_POST_RETRY_DELAY_MS = 200;
function withAuth(headers, connection) {
  const merged = { ...headers, ...connection.headers };
  if (connection.token != null && connection.token.length > 0) {
    merged.authorization = `${GATEWAY_AUTH_SCHEME} ${connection.token}`;
  }
  return merged;
}
function isSameConnection(a, b2) {
  return a.baseUrl === b2.baseUrl && a.token === b2.token && JSON.stringify(a.headers ?? {}) === JSON.stringify(b2.headers ?? {});
}
var SandLocalExecProvider = class {
  constructor(options) {
    this.options = options;
    this.root = options.root ?? resolveLocalExecRoot();
    this.terminalsFolder = (0, import_node_path38.join)(this.root, "terminals");
    const host = (0, import_node_os13.hostname)().trim();
    this.computerId = options.computerId?.trim() || (host.length > 0 ? host : DEFAULT_SAND_COMPUTER_ID);
    this.computerLabel = options.computerLabel?.trim() || (host.length > 0 ? host : "this computer");
    this.maxFileBytes = options.maxFileBytes ?? DEFAULT_MAX_LOCAL_EXEC_FILE_BYTES;
    this.maxUploadFrameBytes = maxLocalExecUploadFrameBytes(this.maxFileBytes);
    this.execManager = buildLocalExecManager(this.root, this.maxFileBytes);
  }
  options;
  closed = false;
  abortController;
  root;
  terminalsFolder;
  computerId;
  computerLabel;
  maxFileBytes;
  maxUploadFrameBytes;
  execManager;
  dataPostDeadline = createDeadlinePolicy2({
    name: "local-exec-data-post",
    timeoutMs: SAND_LOCAL_EXEC_DATA_POST_TIMEOUT_MS
  });
  controlPostDeadline = createDeadlinePolicy2({
    name: "local-exec-control-post",
    timeoutMs: SAND_LOCAL_EXEC_CONTROL_POST_TIMEOUT_MS
  });
  postRetry = createRetryPolicy2({
    name: "local-exec-response-post",
    maxAttempts: RESPONSE_POST_RETRIES,
    initialDelayMs: RESPONSE_POST_RETRY_DELAY_MS,
    maxDelayMs: RESPONSE_POST_RETRY_DELAY_MS
  });
  reconnectBackoff = createRetryPolicy2({
    name: "local-exec-sse-reconnect",
    maxAttempts: Number.MAX_SAFE_INTEGER,
    initialDelayMs: SSE_RECONNECT_MIN_MS,
    maxDelayMs: SSE_RECONNECT_MAX_MS
  });
  stallWatchdog = createIdleWatchdogPolicy2({
    name: "local-exec-sse-stall",
    idleMs: SSE_STALL_TIMEOUT_MS
  });
  heartbeat = createPollingPolicy2({
    name: "local-exec-heartbeat",
    intervalMs: SAND_LOCAL_EXEC_HEARTBEAT_INTERVAL_MS
  });
  baseCtx = createContext().with(loggerKey, {
    log: () => {
    }
  });
  nextExecId = 1;
  inflight = /* @__PURE__ */ new Map();
  outbox = [];
  flushing = false;
  providerId;
  start() {
    void this.runLoop();
  }
  close() {
    this.closed = true;
    this.abortController?.abort();
  }
  enqueue(frame) {
    this.outbox.push(frame);
    void this.flush();
  }
  async postBatch(frames, deadline) {
    try {
      return await this.postRetry.runWithRetry(async () => {
        const connection = await this.options.resolveConnection();
        const response = await deadline.run(
          (signal) => fetch(`${connection.baseUrl}${GATEWAY_LOCAL_EXEC_RESPONSES_PATH}`, {
            method: "POST",
            headers: withAuth({ "content-type": "application/json" }, connection),
            body: JSON.stringify({ providerId: this.providerId, frames }),
            signal
          })
        );
        if (!response.ok) {
          const failure = new Error("response POST failed");
          failure.code = `http_${response.status}`;
          throw failure;
        }
        return true;
      });
    } catch (error4) {
      console.error(
        `[local-exec-provider] dropping ${frames.length}-frame response batch after ${RESPONSE_POST_RETRIES} failed POSTs: ${errorLogTag(error4)}`
      );
      return false;
    }
  }
  async flush() {
    if (this.flushing) return;
    this.flushing = true;
    try {
      while (this.outbox.length > 0 && !this.closed) {
        const frames = this.outbox.slice();
        const isPosted = await this.postBatch(frames, this.dataPostDeadline);
        this.outbox.splice(0, frames.length);
        if (!isPosted) break;
      }
    } finally {
      this.flushing = false;
    }
  }
  async runLoop() {
    let reconnectAttempt = 1;
    let consecutiveFailures = 0;
    while (!this.closed) {
      try {
        await this.streamRequests(() => {
          reconnectAttempt = 1;
          consecutiveFailures = 0;
        });
      } catch {
        consecutiveFailures += 1;
      }
      if (this.closed) break;
      if (consecutiveFailures >= STALE_CONNECTION_FAILURE_THRESHOLD && this.options.onConnectionStale != null) {
        consecutiveFailures = 0;
        try {
          await this.options.onConnectionStale();
        } catch (error4) {
          console.error(
            `[local-exec-provider] stale-connection re-resolve failed: ${errorLogTag(error4)}`
          );
        }
      }
      const backoff = this.reconnectBackoff.schedule(reconnectAttempt);
      try {
        await backoff.elapsed;
      } finally {
        backoff.dispose();
      }
      reconnectAttempt += 1;
    }
  }
  async dialedConnectionState(dialed) {
    try {
      const fresh = await this.options.resolveConnection();
      return isSameConnection(fresh, dialed) ? "same" : "moved";
    } catch {
      return "unreadable";
    }
  }
  async currentSupervised() {
    return await this.options.isSupervised?.();
  }
  async streamRequests(resetBackoff) {
    const connection = await this.options.resolveConnection();
    const controller = new AbortController();
    this.abortController = controller;
    const response = await fetch(`${connection.baseUrl}${GATEWAY_LOCAL_EXEC_REQUESTS_PATH}`, {
      headers: withAuth({ accept: "text/event-stream" }, connection),
      signal: controller.signal
    });
    if (!response.ok || response.body == null) {
      throw new SandLocalExecStreamError(`local-exec requests stream failed: ${response.status}`);
    }
    resetBackoff();
    void this.currentSupervised().then(
      (supervised) => this.postBatch(
        [
          {
            kind: "hello",
            localRoot: this.root,
            terminalsFolder: this.terminalsFolder,
            computerId: this.computerId,
            label: this.computerLabel,
            ...supervised !== void 0 ? { supervised } : {},
            ...this.options.variant !== void 0 ? { variant: this.options.variant } : {}
          }
        ],
        this.controlPostDeadline
      )
    );
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    const stall = this.stallWatchdog.arm(() => controller.abort());
    const heartbeatTicks = this.heartbeat.start(async () => {
      const supervised = await this.currentSupervised();
      void this.postBatch(
        [{ kind: "ping", ...supervised !== void 0 ? { supervised } : {} }],
        this.controlPostDeadline
      );
      if (await this.dialedConnectionState(connection) === "moved") {
        controller.abort();
      }
    });
    try {
      let droppingOversizedFrame = false;
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) break;
        stall.kick();
        buffer += decoder.decode(value, { stream: true });
        if (droppingOversizedFrame) {
          const boundary = buffer.indexOf("\n\n");
          if (boundary < 0) {
            buffer = buffer.slice(-1);
            continue;
          }
          buffer = buffer.slice(boundary + 2);
          droppingOversizedFrame = false;
        }
        let separator = buffer.indexOf("\n\n");
        while (separator >= 0) {
          if (separator > this.maxUploadFrameBytes) {
            this.rejectOversizedFrame(buffer);
          } else {
            this.dispatchEventBlock(buffer.slice(0, separator));
          }
          buffer = buffer.slice(separator + 2);
          separator = buffer.indexOf("\n\n");
        }
        if (buffer.length > this.maxUploadFrameBytes) {
          this.rejectOversizedFrame(buffer);
          buffer = buffer.slice(-1);
          droppingOversizedFrame = true;
        }
      }
    } finally {
      stall.dispose();
      heartbeatTicks.dispose();
      this.providerId = void 0;
    }
  }
  rejectOversizedFrame(framePrefix) {
    const head = framePrefix.length > 4096 ? framePrefix.slice(0, 4096) : framePrefix;
    const match3 = /"requestId"\s*:\s*"([^"\\]+)"/.exec(head);
    if (match3 === null) return;
    this.enqueue({
      kind: "file-error",
      requestId: match3[1],
      error: localExecUploadFrameTooLargeMessage(this.maxFileBytes)
    });
  }
  dispatchEventBlock(block) {
    const dataLines = block.split("\n").filter((line) => line.startsWith("data:")).map((line) => line.slice("data:".length).trim());
    if (dataLines.length === 0) return;
    let frame;
    try {
      frame = JSON.parse(dataLines.join("\n"));
    } catch (error4) {
      console.error(
        `[local-exec-provider] dropping unparseable request frame: ${errorLogTag(error4)}`
      );
      return;
    }
    void this.handleRequest(frame);
  }
  async handleRequest(frame) {
    if (frame.kind === "retire-approval") {
      await this.options.onApprovalRetired?.(frame.approvalId);
      return;
    }
    if (frame.kind === "exec" || frame.kind === "upload" || frame.kind === "download") {
      const blocked = await this.options.isLocalUseBlocked?.({
        approvalId: frame.approvalId,
        describes: this.describeFrame(frame),
        terminalsFolder: this.terminalsFolder
      });
      if (blocked !== void 0) {
        this.refuse(frame.requestId, frame.kind, blocked);
        return;
      }
    }
    switch (frame.kind) {
      case "welcome":
        this.providerId = frame.providerId;
        return;
      case "exec":
        return this.handleExec(frame.requestId, frame.serverMessage);
      case "upload":
        return this.handleUpload(frame.requestId, frame.path, frame.bytesBase64);
      case "download":
        return this.handleDownload(frame.requestId, frame.path);
      case "cancel":
        return this.handleCancel(frame.requestId);
    }
  }
  describeFrame(frame) {
    switch (frame.kind) {
      case "exec":
        try {
          return describeLocalExec(
            ExecServerMessage.fromJson(frame.serverMessage, {
              ignoreUnknownFields: true
            }),
            this.terminalsFolder
          );
        } catch {
          return void 0;
        }
      case "upload":
        return { action: "write-file", target: frame.path };
      case "download":
        return {
          action: "read-file",
          target: frame.path,
          attachToResourcePath: frame.path
        };
    }
  }
  refuse(requestId, kind, reason) {
    if (kind === "exec") {
      this.enqueue({
        kind: "control",
        requestId,
        message: new ExecClientControlMessage({
          message: {
            case: "throw",
            value: new ExecClientThrow({ id: 0, error: reason })
          }
        }).toJson()
      });
      return;
    }
    this.enqueue({ kind: "file-error", requestId, error: reason });
  }
  async handleExec(requestId, serverMessageJson) {
    let serverMessage;
    try {
      serverMessage = ExecServerMessage.fromJson(serverMessageJson, {
        ignoreUnknownFields: true
      });
    } catch (error4) {
      this.enqueue({
        kind: "control",
        requestId,
        message: new ExecClientControlMessage({
          message: {
            case: "throw",
            value: new ExecClientThrow({ id: 0, error: errorMessage(error4) })
          }
        }).toJson()
      });
      return;
    }
    const execId = this.nextExecId++;
    serverMessage.id = execId;
    const [ctx, cancel] = this.baseCtx.withCancel();
    this.inflight.set(requestId, { execId, cancel });
    this.options.onInflightChange?.(this.inflight.size);
    try {
      for await (const message of this.execManager.handle(ctx, serverMessage)) {
        if (message instanceof ExecClientMessage) {
          this.enqueue({ kind: "client", requestId, message: message.toJson() });
        } else {
          this.enqueue({ kind: "control", requestId, message: message.toJson() });
        }
      }
    } finally {
      this.inflight.delete(requestId);
      this.options.onInflightChange?.(this.inflight.size);
    }
  }
  handleCancel(requestId) {
    const entry = this.inflight.get(requestId);
    if (entry === void 0) return;
    this.execManager.handleControlMessage(
      new ExecServerControlMessage({
        message: { case: "abort", value: new ExecServerAbort({ id: entry.execId }) }
      })
    );
    entry.cancel();
  }
  async handleUpload(requestId, path13, bytesBase64) {
    try {
      const approxBytes = Math.floor(bytesBase64.length * 3 / 4);
      if (approxBytes > this.maxFileBytes) {
        this.enqueue({
          kind: "file-error",
          requestId,
          error: localExecFileTooLargeMessage(approxBytes, this.maxFileBytes)
        });
        return;
      }
      const target = await containPath({ root: this.root, path: path13 });
      await writeFileAtomic(target, Buffer.from(bytesBase64, "base64"));
      this.enqueue({ kind: "file", requestId });
    } catch (error4) {
      this.enqueue({ kind: "file-error", requestId, error: errorMessage(error4) });
    }
  }
  async handleDownload(requestId, path13) {
    try {
      const target = await containPath({ root: this.root, path: path13 });
      const sizeBytes = await regularFileSizeBytes(target);
      if (sizeBytes !== void 0 && sizeBytes > this.maxFileBytes) {
        this.enqueue({
          kind: "file-error",
          requestId,
          error: localExecFileTooLargeMessage(sizeBytes, this.maxFileBytes)
        });
        return;
      }
      const data = await (0, import_promises21.readFile)(target);
      this.enqueue({
        kind: "file",
        requestId,
        bytesBase64: data.toString("base64")
      });
    } catch (error4) {
      this.enqueue({ kind: "file-error", requestId, error: errorMessage(error4) });
    }
  }
};

// src/host/local-exec/local-tool-approvals.ts
var import_promises22 = require("node:fs/promises");
var import_node_path39 = require("node:path");
var LOCAL_TOOL_APPROVALS_FILENAME = "local-tool-approvals.json";
var LOCAL_TOOL_RETIREMENTS_FILENAME = "local-tool-retirements.json";
var writeQueues = /* @__PURE__ */ new Map();
async function serializeWrite(path13, mutate) {
  const prior = writeQueues.get(path13) ?? Promise.resolve();
  const next = prior.then(mutate, mutate);
  const settled = next.then(
    () => void 0,
    () => void 0
  );
  writeQueues.set(path13, settled);
  void settled.then(() => {
    if (writeQueues.get(path13) === settled) writeQueues.delete(path13);
  });
  return await next;
}
function getLocalToolApprovalsPath() {
  return (0, import_node_path39.join)(getSandRootDir(), LOCAL_TOOL_APPROVALS_FILENAME);
}
function getLocalToolRetirementsPath() {
  return (0, import_node_path39.join)(getSandRootDir(), LOCAL_TOOL_RETIREMENTS_FILENAME);
}
function parseApproval(value) {
  if (typeof value !== "object" || value === null) return void 0;
  const record3 = value;
  const id = record3.id;
  const action = record3.action;
  const target = record3.target;
  if (typeof id !== "string" || id.length === 0 || !isSandLocalToolAction(action) || typeof target !== "string") {
    return void 0;
  }
  return {
    id,
    action,
    target,
    ...typeof record3.resourcePath === "string" ? { resourcePath: record3.resourcePath } : {}
  };
}
async function readLocalToolApprovals(path13 = getLocalToolApprovalsPath()) {
  try {
    const parsed = JSON.parse(await (0, import_promises22.readFile)(path13, "utf-8"));
    const entries = parsed?.approvals;
    if (!Array.isArray(entries)) return /* @__PURE__ */ new Map();
    const approvals = /* @__PURE__ */ new Map();
    for (const entry of entries) {
      const approval = parseApproval(entry);
      if (approval !== void 0) approvals.set(approval.id, approval);
    }
    return approvals;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}
async function readRetirements(path13) {
  try {
    const parsed = JSON.parse(await (0, import_promises22.readFile)(path13, "utf-8"));
    const ids = parsed?.retiredIds;
    if (!Array.isArray(ids)) return /* @__PURE__ */ new Set();
    return new Set(ids.filter((id) => typeof id === "string"));
  } catch {
    return /* @__PURE__ */ new Set();
  }
}
async function retireLocalToolApproval(approvalId, approvalsPath = getLocalToolApprovalsPath(), retirementsPath = getLocalToolRetirementsPath()) {
  await serializeWrite(retirementsPath, async () => {
    const approvals = await readLocalToolApprovals(approvalsPath);
    const retired = new Set(await readRetirements(retirementsPath));
    if (retired.has(approvalId)) return;
    retired.add(approvalId);
    for (const id of [...retired]) {
      if (!approvals.has(id)) retired.delete(id);
    }
    if (retired.size === 0) {
      await (0, import_promises22.rm)(retirementsPath, { force: true });
      return;
    }
    await writeFileAtomic(
      retirementsPath,
      new Uint8Array(Buffer.from(JSON.stringify({ retiredIds: [...retired] })))
    );
  });
}
async function readLiveLocalToolApprovals(approvalsPath = getLocalToolApprovalsPath(), retirementsPath = getLocalToolRetirementsPath()) {
  const approvals = await readLocalToolApprovals(approvalsPath);
  const retired = await readRetirements(retirementsPath);
  if (retired.size === 0) return approvals;
  const live = new Map(approvals);
  for (const id of retired) live.delete(id);
  return live;
}

// src/host/local-exec/local-exec-daemon.ts
var SandLocalExecConnectionError = class extends Error {
};
var NO_CONNECTION_MESSAGE = "local-exec daemon has no gateway connection yet (waiting for the desktop to hand one off)";
var LOCAL_EXEC_CONNECTION_PATH = "/sand-box/local-exec-connection";
async function resolveLocalExecConnectionFromBackend(args) {
  const fetchImpl = args.fetchImpl ?? fetch;
  let response;
  try {
    response = await fetchImpl(new URL(LOCAL_EXEC_CONNECTION_PATH, args.backendUrl).toString(), {
      method: "POST",
      headers: {
        "content-type": "application/json",
        ...getSandBackendClientHeaders()
      },
      body: JSON.stringify({ credential: args.credential })
    });
  } catch {
    return null;
  }
  if (!response.ok) return null;
  let parsed;
  try {
    parsed = await response.json();
  } catch {
    return null;
  }
  const baseUrl = typeof parsed.baseUrl === "string" ? parsed.baseUrl : "";
  if (baseUrl.length === 0) return null;
  const token = typeof parsed.token === "string" && parsed.token.length > 0 ? parsed.token : void 0;
  const networkToken = typeof parsed.networkToken === "string" ? parsed.networkToken : "";
  return {
    baseUrl,
    token,
    headers: networkToken.length > 0 ? { [GATEWAY_NETWORK_TOKEN_HEADER]: networkToken } : void 0
  };
}
async function runLocalExecDaemon(options = {}) {
  const connectionPath = options.connectionPath ?? getLocalExecDaemonConnectionPath();
  const credentialPath = options.credentialPath ?? getLocalExecDaemonCredentialPath();
  const supervisorHeartbeatPath = options.supervisorHeartbeatPath ?? getLocalExecSupervisorHeartbeatPath();
  const publishDiscovery = options.publishDiscovery !== false;
  const resolveConnectionFromBackend = options.resolveConnectionFromBackend ?? ((args) => resolveLocalExecConnectionFromBackend(args));
  const startedAt = Date.now();
  let lastInflightCount = 0;
  let isPublishing = false;
  let isPublishPending = false;
  const publishDaemonDiscovery = async () => {
    isPublishPending = true;
    if (isPublishing) return;
    isPublishing = true;
    try {
      while (isPublishPending) {
        isPublishPending = false;
        await writeLocalExecDaemonDiscovery(
          { pid: process.pid, startedAt, inflightCount: lastInflightCount },
          options.discoveryPath
        ).catch((error4) => {
          console.error(
            `[local-exec-daemon] discovery publish failed (previous record stands): ${errorLogTag(error4)}`
          );
        });
      }
    } finally {
      isPublishing = false;
    }
  };
  const settingsStore = options.settingsStore ?? new SandSettingsStore((0, import_node_path40.join)(getSandRootDir(), "settings.json"));
  const approvalsPath = options.approvalsPath ?? getLocalToolApprovalsPath();
  const retirementsPath = options.retirementsPath ?? getLocalToolRetirementsPath();
  const provider = new SandLocalExecProvider({
    resolveConnection: async () => {
      const connection = await readLocalExecDaemonConnection(connectionPath);
      if (connection == null) throw new SandLocalExecConnectionError(NO_CONNECTION_MESSAGE);
      return connection;
    },
    // Self-heal the box-recreate-while-desktop-quit strand: after repeated
    // connect failures the descriptor likely points at a dead box and — with the
    // desktop closed — nothing is refreshing it. Use the desktop-handed,
    // box-bound credential to re-resolve the recreated box's connection straight
    // from the backend (no desktop), and rewrite the descriptor so the next
    // reconnect dials the live box. A missing credential (e.g. the desktop never
    // handed one off, or a dev env-descriptor box that can't recreate) or a
    // rejected exchange leaves the descriptor as-is and the loop keeps retrying.
    onConnectionStale: async () => {
      const handoff = await readLocalExecDaemonCredential(credentialPath);
      if (handoff == null) return;
      const fresh = await resolveConnectionFromBackend({
        backendUrl: handoff.backendUrl,
        credential: handoff.credential
      });
      if (fresh == null) return;
      await writeLocalExecDaemonConnection(fresh, connectionPath);
    },
    isLocalUseBlocked: async ({ approvalId, describes, terminalsFolder }) => {
      const permission = settingsStore.getLocalToolPermission();
      if (permission === "never") return SAND_LOCAL_TOOLS_DISABLED_MESSAGE;
      if (permission === "always") return void 0;
      if (approvalId == null || approvalId.length === 0 || describes == null) {
        return SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE;
      }
      const approval = (await readLiveLocalToolApprovals(approvalsPath, retirementsPath)).get(
        approvalId
      );
      if (approval == null) return SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE;
      return localToolApprovalCovers(
        {
          ...approval,
          ...approval.action === "run-command" ? { resourcePath: terminalsFolder } : {}
        },
        describes
      ) ? void 0 : SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE;
    },
    onApprovalRetired: async (approvalId) => {
      await retireLocalToolApproval(approvalId, approvalsPath, retirementsPath).catch(
        (error4) => {
          console.error(
            `[local-exec-daemon] failed to retire approval ${approvalId}: ${errorLogTag(error4)}`
          );
        }
      );
    },
    onInflightChange: publishDiscovery ? (count) => {
      lastInflightCount = count;
      void publishDaemonDiscovery();
    } : void 0,
    isSupervised: async () => {
      const heartbeat = await readLocalExecSupervisorHeartbeat(supervisorHeartbeatPath);
      return Date.now() - heartbeat.at <= SAND_LOCAL_EXEC_SUPERVISED_WINDOW_MS;
    },
    variant: getSandVariant()
  });
  provider.start();
  if (publishDiscovery) {
    await publishDaemonDiscovery();
  }
  return {
    close: async () => {
      provider.close();
      if (publishDiscovery) {
        await clearLocalExecDaemonDiscovery(options.discoveryPath).catch((error4) => {
          console.error(
            `[local-exec-daemon] failed to clear discovery record on close: ${errorLogTag(error4)}`
          );
        });
      }
    }
  };
}

