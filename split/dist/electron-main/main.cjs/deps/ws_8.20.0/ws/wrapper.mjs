// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/ws@8.20.0/node_modules/ws/wrapper.mjs
var import_stream2 = __toESM(require_stream(), 1);
var import_extension = __toESM(require_extension(), 1);
var import_permessage_deflate = __toESM(require_permessage_deflate2(), 1);
var import_receiver = __toESM(require_receiver3(), 1);
var import_sender = __toESM(require_sender2(), 1);
var import_subprotocol = __toESM(require_subprotocol(), 1);
var import_websocket = __toESM(require_websocket3(), 1);
var import_websocket_server = __toESM(require_websocket_server(), 1);

// src/shared/node/egress-tunnel/exit-client.ts
var KIND_OPEN = 1;
var KIND_DATA = 2;
var KIND_CLOSE = 3;
var SOCKET_HIGH_WATER_MARK = 1 << 20;
var RECONNECT_INITIAL_DELAY_MS = 2e3;
var RECONNECT_MAX_DELAY_MS = 3e4;
function isSharedCgnat(octets) {
  return octets[0] === 100 && (octets[1] & 192) === 64;
}
function isReservedV4(octets) {
  return octets[0] === 192 && octets[1] === 0 && octets[2] === 0 || octets[0] === 198 && (octets[1] & 254) === 18 || octets[0] >= 240;
}
function expandV6(ip) {
  let s3 = ip.split("%")[0].toLowerCase();
  let tail2 = [];
  const dotted = s3.match(/^(.*:)(\d+\.\d+\.\d+\.\d+)$/);
  if (dotted != null) {
    const q2 = dotted[2].split(".").map((n) => Number.parseInt(n, 10));
    if (q2.some((x) => Number.isNaN(x) || x < 0 || x > 255)) return null;
    tail2 = [q2[0] << 8 | q2[1], q2[2] << 8 | q2[3]];
    s3 = dotted[1];
  }
  const halves = s3.split("::");
  if (halves.length > 2) return null;
  const groups = (part) => part.split(":").filter((x) => x !== "").map((h) => Number.parseInt(h, 16));
  const head = groups(halves[0] ?? "");
  const back = halves.length === 2 ? groups(halves[1] ?? "") : [];
  if (head.some(Number.isNaN) || back.some(Number.isNaN)) return null;
  if (halves.length === 2) {
    const pad = 8 - (head.length + back.length + tail2.length);
    if (pad < 0) return null;
    return [...head, ...Array(pad).fill(0), ...back, ...tail2];
  }
  const all = [...head, ...tail2];
  return all.length === 8 ? all : null;
}
function embeddedV4(seg) {
  const tail2 = () => [seg[6] >> 8, seg[6] & 255, seg[7] >> 8, seg[7] & 255];
  if (seg.slice(0, 5).every((x) => x === 0) && seg[5] === 65535) return tail2();
  if (seg[0] === 100 && seg[1] === 65435 && seg.slice(2, 6).every((x) => x === 0)) return tail2();
  if (seg.slice(0, 6).every((x) => x === 0) && !(seg[6] === 0 && seg[7] <= 1)) return tail2();
  return null;
}
function isBlockedV6(ip) {
  const seg = expandV6(ip);
  if (seg == null) return true;
  const embedded = embeddedV4(seg);
  if (embedded != null) return isBlockedV4(embedded);
  const head = seg[0];
  const isLoopback = seg.slice(0, 7).every((x) => x === 0) && seg[7] === 1;
  const isUnspecified = seg.every((x) => x === 0);
  const isMulticast = (head & 65280) === 65280;
  const isUla = (head & 65024) === 64512;
  const isLinkLocal = (head & 65472) === 65152;
  return isLoopback || isUnspecified || isMulticast || isUla || isLinkLocal;
}
function isBlockedV4(octets) {
  const [a, b2] = octets;
  const isPrivate = a === 10 || a === 172 && b2 >= 16 && b2 <= 31 || a === 192 && b2 === 168;
  const isLoopback = a === 127;
  const isLinkLocal = a === 169 && b2 === 254;
  const isBroadcast = octets.every((o) => o === 255);
  const isDocumentation = a === 192 && b2 === 0 && octets[2] === 2 || a === 198 && b2 === 51 && octets[2] === 100 || a === 203 && b2 === 0 && octets[2] === 113;
  const isUnspecified = octets.every((o) => o === 0);
  const isMulticast = a >= 224 && a <= 239;
  return isPrivate || isLoopback || isLinkLocal || isBroadcast || isDocumentation || isUnspecified || isMulticast || isSharedCgnat(octets) || isReservedV4(octets);
}
function isBlockedIp(ip) {
  const kind = (0, import_node_net2.isIP)(ip);
  if (kind === 4) {
    return isBlockedV4(ip.split(".").map((part) => Number.parseInt(part, 10)));
  }
  if (kind === 6) {
    return isBlockedV6(ip);
  }
  return true;
}
function decodeFrame(bytes) {
  if (bytes.length < 5) return null;
  const kind = bytes[0];
  const streamId = bytes.readUInt32BE(1);
  if (kind === KIND_OPEN) {
    if (bytes.length < 7) return null;
    const port = bytes.readUInt16BE(5);
    const host = bytes.toString("utf8", 7);
    return { kind, streamId, host, port };
  }
  if (kind === KIND_DATA) {
    return { kind, streamId, payload: bytes.subarray(5) };
  }
  if (kind === KIND_CLOSE) {
    return { kind, streamId };
  }
  return null;
}
function encodeData(streamId, payload) {
  const out = Buffer.allocUnsafe(5 + payload.length);
  out[0] = KIND_DATA;
  out.writeUInt32BE(streamId >>> 0, 1);
  payload.copy(out, 5);
  return out;
}
function encodeClose(streamId) {
  const out = Buffer.allocUnsafe(5);
  out[0] = KIND_CLOSE;
  out.writeUInt32BE(streamId >>> 0, 1);
  return out;
}
async function resolveChecked(host, allowPrivate) {
  if ((0, import_node_net2.isIP)(host) !== 0) {
    return allowPrivate || !isBlockedIp(host) ? host : null;
  }
  let addrs;
  try {
    addrs = await (0, import_promises14.lookup)(host, { all: true });
  } catch {
    return null;
  }
  for (const { address } of addrs) {
    if (allowPrivate || !isBlockedIp(address)) return address;
  }
  return null;
}
var EgressTunnelExitClient = class {
  config;
  onStatus;
  log;
  ws = null;
  streams = /* @__PURE__ */ new Map();
  reconnectPolicy = createRetryPolicy2({
    name: "sand-egress-tunnel-reconnect",
    maxAttempts: 1e6,
    initialDelayMs: RECONNECT_INITIAL_DELAY_MS,
    maxDelayMs: RECONNECT_MAX_DELAY_MS
  });
  reconnectAttempt = 0;
  reconnectAbort = null;
  stopped = true;
  state = "off";
  relayedStreams = 0;
  lastError;
  constructor(options) {
    this.config = options.config;
    this.onStatus = options.onStatus;
    this.log = options.log ?? (() => {
    });
  }
  start() {
    if (!this.stopped) return;
    this.stopped = false;
    this.connect();
  }
  stop() {
    this.stopped = true;
    if (this.reconnectAbort != null) {
      this.reconnectAbort.abort();
      this.reconnectAbort = null;
    }
    const ws2 = this.ws;
    this.ws = null;
    if (ws2 != null) {
      ws2.removeAllListeners();
      try {
        ws2.close();
      } catch {
        ws2.terminate();
      }
    }
    for (const entry of this.streams.values()) entry.socket?.destroy();
    this.streams.clear();
    this.setState("off");
  }
  getStatus() {
    return {
      state: this.state,
      relayedStreams: this.relayedStreams,
      activeStreams: this.streams.size,
      lastError: this.lastError
    };
  }
  setState(state) {
    this.state = state;
    this.onStatus(this.getStatus());
  }
  emitStatus() {
    this.onStatus(this.getStatus());
  }
  connect() {
    if (this.stopped) return;
    this.setState("connecting");
    const headers = {
      ...this.config.headers,
      authorization: `Bearer ${this.config.bearer}`
    };
    const ws2 = new import_websocket.default(this.config.url, { headers });
    this.ws = ws2;
    ws2.binaryType = "nodebuffer";
    ws2.on("open", () => {
      this.lastError = void 0;
      this.reconnectAttempt = 0;
      this.log(`egress-tunnel: attached to ${this.config.url}`);
      this.setState("connected");
    });
    ws2.on("message", (data, isBinary2) => {
      if (isBinary2) this.handleFrame(toBuffer(data));
    });
    ws2.on("error", (error6) => {
      this.lastError = error6.message;
      this.log(`egress-tunnel: socket error: ${error6.message}`);
    });
    ws2.on("close", () => {
      if (this.ws === ws2) this.ws = null;
      for (const entry of this.streams.values()) entry.socket?.destroy();
      this.streams.clear();
      this.scheduleReconnect();
    });
  }
  scheduleReconnect() {
    if (this.stopped) {
      this.setState("off");
      return;
    }
    this.setState("connecting");
    this.log("egress-tunnel: detached; scheduling reconnect");
    const abort = new AbortController();
    this.reconnectAbort = abort;
    this.reconnectAttempt += 1;
    const delay4 = this.reconnectPolicy.schedule(this.reconnectAttempt, abort.signal);
    delay4.elapsed.then(
      () => {
        if (this.stopped || this.reconnectAbort !== abort) return;
        this.reconnectAbort = null;
        this.connect();
      },
      () => {
      }
    );
  }
  send(frame) {
    const ws2 = this.ws;
    if (ws2 != null && ws2.readyState === import_websocket.default.OPEN) ws2.send(frame);
  }
  handleFrame(bytes) {
    const frame = decodeFrame(bytes);
    if (frame == null) return;
    if (frame.kind === KIND_OPEN && frame.host != null && frame.port != null) {
      void this.openStream(frame.streamId, frame.host, frame.port);
      return;
    }
    if (frame.kind === KIND_DATA && frame.payload != null) {
      const entry = this.streams.get(frame.streamId);
      if (entry == null) return;
      if (entry.socket != null) entry.socket.write(frame.payload);
      else entry.pending.push(frame.payload);
      return;
    }
    if (frame.kind === KIND_CLOSE) {
      const entry = this.streams.get(frame.streamId);
      if (entry == null) return;
      if (entry.socket != null) {
        this.streams.delete(frame.streamId);
        entry.socket.end();
      } else {
        entry.closedByPeer = true;
      }
    }
  }
  async openStream(streamId, host, port) {
    if (this.streams.has(streamId)) {
      this.send(encodeClose(streamId));
      return;
    }
    const entry = { socket: null, pending: [], closedByPeer: false };
    this.streams.set(streamId, entry);
    const address = await resolveChecked(host, this.config.allowPrivateTargets === true);
    if (address == null || this.stopped || this.streams.get(streamId) !== entry || this.ws == null || this.ws.readyState !== import_websocket.default.OPEN) {
      if (address == null) {
        this.log(`egress-tunnel: refused stream ${streamId} (unresolvable or blocked)`);
      }
      this.streams.delete(streamId);
      this.send(encodeClose(streamId));
      return;
    }
    const socket = (0, import_node_net2.createConnection)({ host: address, port });
    entry.socket = socket;
    this.relayedStreams += 1;
    this.log(`egress-tunnel: relaying stream ${streamId}`);
    this.emitStatus();
    socket.on("data", (chunk) => {
      const ws2 = this.ws;
      if (ws2 == null || ws2.readyState !== import_websocket.default.OPEN) return;
      ws2.send(encodeData(streamId, chunk), () => {
        if (socket.isPaused() && (this.ws?.bufferedAmount ?? 0) <= SOCKET_HIGH_WATER_MARK) {
          socket.resume();
        }
      });
      if (ws2.bufferedAmount > SOCKET_HIGH_WATER_MARK) socket.pause();
    });
    socket.on("error", () => this.teardownStream(streamId, socket));
    socket.on("close", () => this.teardownStream(streamId, socket));
    for (const chunk of entry.pending) socket.write(chunk);
    entry.pending = [];
    if (entry.closedByPeer) socket.end();
  }
  teardownStream(streamId, socket) {
    const entry = this.streams.get(streamId);
    if (entry == null || entry.socket !== socket) return;
    this.streams.delete(streamId);
    socket.destroy();
    this.send(encodeClose(streamId));
    this.emitStatus();
  }
};
function toBuffer(data) {
  if (Buffer.isBuffer(data)) return data;
  if (Array.isArray(data)) return Buffer.concat(data);
  return Buffer.from(data);
}

// src/shared/node/egress-tunnel/egress-tunnel-controller.ts
var OFF_STATUS = {
  state: "off",
  relayedStreams: 0,
  activeStreams: 0
};
function configsEqual(a, b2) {
  if (a === b2) return true;
  if (a == null || b2 == null) return false;
  return a.url === b2.url && a.bearer === b2.bearer && a.allowPrivateTargets === b2.allowPrivateTargets && JSON.stringify(a.headers ?? {}) === JSON.stringify(b2.headers ?? {});
}
var ANYRUN_NETWORK_TOKEN_HEADER = "x-anyrun-network-token";
function configFromEnv() {
  const url3 = process.env.SAND_EGRESS_TUNNEL_URL;
  const bearer = process.env.SAND_EGRESS_TUNNEL_BEARER;
  if (url3 == null || url3 === "" || bearer == null || bearer === "") return null;
  const networkToken = process.env.SAND_EGRESS_TUNNEL_NETWORK_TOKEN;
  return {
    url: url3,
    bearer,
    ...networkToken != null && networkToken !== "" ? { headers: { [ANYRUN_NETWORK_TOKEN_HEADER]: networkToken } } : {},
    allowPrivateTargets: process.env.SAND_EGRESS_TUNNEL_ALLOW_PRIVATE === "1"
  };
}
var EgressTunnelController = class {
  onStatus;
  log;
  enabled = false;
  boxConfig = null;
  activeConfig = null;
  client = null;
  lastStatus = OFF_STATUS;
  constructor(options) {
    this.onStatus = options.onStatus;
    this.log = options.log ?? (() => {
    });
  }
  setEnabled(enabled) {
    if (this.enabled === enabled) return;
    this.enabled = enabled;
    this.reconcile();
  }
  setBoxConnection(config3) {
    this.boxConfig = config3;
    this.reconcile();
  }
  getStatus() {
    return this.lastStatus;
  }
  dispose() {
    this.enabled = false;
    this.reconcile();
  }
  resolveConfig() {
    return configFromEnv() ?? this.boxConfig;
  }
  reconcile() {
    const desired = this.enabled ? this.resolveConfig() : null;
    if (desired == null) {
      if (this.client != null) {
        this.client.stop();
        this.client = null;
      }
      this.activeConfig = null;
      this.publish(OFF_STATUS);
      return;
    }
    if (this.client != null && configsEqual(desired, this.activeConfig)) return;
    if (this.client != null) {
      this.client.stop();
      this.client = null;
    }
    this.activeConfig = desired;
    this.client = new EgressTunnelExitClient({
      config: desired,
      onStatus: (status) => this.publish(status),
      log: this.log
    });
    this.client.start();
  }
  publish(status) {
    this.lastStatus = status;
    this.onStatus(status);
  }
};

// src/electron-main/box/egress-tunnel-wiring.ts
function createEgressTunnelWiring(deps) {
  const controller = new EgressTunnelController({
    onStatus: (status) => deps.broadcastStatus(status)
  });
  deps.observer.attach(
    (info2) => controller.setBoxConnection(info2 != null ? boxConnectionToEgressConfig(info2) : null)
  );
  controller.setEnabled(deps.isEnabled());
  return controller;
}

// src/electron-main/box/gateway-descriptor-store.ts
var import_node_path41 = __toESM(require("node:path"), 1);
var import_electron31 = require("electron");
init_secret_store();
function createDesktopGatewayDescriptorFastPath(options) {
  return {
    store: createPersistedGatewayDescriptorStore({
      filePath: import_node_path41.default.join(import_electron31.app.getPath("userData"), "gateway-descriptor.json"),
      codec: {
        isAvailable: isEncryptedStorageAvailable,
        encrypt: (plaintext) => import_electron31.safeStorage.encryptString(plaintext).toString("base64"),
        decrypt: (stored) => import_electron31.safeStorage.decryptString(Buffer.from(stored, "base64"))
      }
    }),
    getAccountScope: options.getAccountScope
  };
}

// src/electron-main/box/remote-connector-egress.ts
function createEgressConnectionObserver() {
  let consumer = () => {
  };
  let epoch = 0;
  const dropObservedConnection = () => {
    epoch += 1;
    consumer(null);
  };
  return {
    wrap: (base) => ({
      connect: async () => {
        const epochAtDispatch = epoch;
        try {
          const connection = await base.connect();
          if (epoch === epochAtDispatch) consumer(connection);
          return connection;
        } catch (error6) {
          if (epoch === epochAtDispatch) consumer(null);
          throw error6;
        }
      },
      recreate: base.recreate?.bind(base),
      forceRecreate: base.forceRecreate?.bind(base),
      issueLocalExecDaemonCredential: base.issueLocalExecDaemonCredential?.bind(base)
    }),
    attach: (next) => {
      consumer = next;
    },
    noteAccountDeparted: dropObservedConnection,
    dropObservedConnection
  };
}

// src/electron-main/coordinator/coordinator-account-runtime.ts
init_auth6();
init_async();
var SandCoordinatorExitTimeoutError = class extends Error {
};
var LOGGED_OUT = { kind: "logged-out" };
function createCoordinatorAccountRuntime(deps) {
  const exitTimeoutMs = deps.exitTimeoutMs ?? 1e4;
  let state = { kind: "unstarted" };
  let requester = null;
  let settledStatus = LOGGED_OUT;
  let observedVersion = 0;
  let chain = Promise.resolve();
  let startWork = Promise.resolve();
  let releaseStart = () => {
  };
  const startArrived = new Promise((resolve14) => {
    releaseStart = resolve14;
  });
  const isDisposed = () => state.kind === "disposed";
  const accountSlot = () => {
    switch (state.kind) {
      case "unstarted":
        return void 0;
      case "inactive":
        return null;
      case "active":
      case "blocked":
        return state.slot;
      case "disposed":
        return void 0;
    }
  };
  const revokeActiveRendererPortRequest = () => {
    if (state.kind !== "active" || state.rendererRequestRevoked) return;
    state.session.revokeRendererPortRequest();
    state = { ...state, rendererRequestRevoked: true };
  };
  const detachActive = () => {
    if (state.kind !== "active") return void 0;
    const previous = state.session;
    deps.revokeMainDataPort();
    state = { kind: "inactive" };
    return previous;
  };
  const activateSession = (args) => {
    state = {
      kind: "active",
      slot: args.slot,
      session: args.session,
      appliedVersion: args.version,
      rendererRequestRevoked: false
    };
    if (requester != null) args.session.requestRendererPort(requester);
  };
  const stop = async (previous, onEventualExit) => {
    if (previous == null) return true;
    const deadlineController = new AbortController();
    const exit = previous.dispose();
    let timedOut = false;
    try {
      await Promise.race([
        exit,
        delay2(exitTimeoutMs, deadlineController.signal).then(() => {
          if (!deadlineController.signal.aborted) {
            timedOut = true;
            throw new SandCoordinatorExitTimeoutError(
              `coordinator exit timed out after ${exitTimeoutMs}ms`
            );
          }
        })
      ]);
      return true;
    } catch (error6) {
      deps.onProblem(`coordinator exit could not be confirmed: ${String(error6)}`);
      if (timedOut) deps.onExitTimeout?.(exitTimeoutMs);
      if (timedOut && onEventualExit != null) {
        void exit.then(onEventualExit, (eventualError) => {
          deps.onProblem(`coordinator exit remained unconfirmed: ${String(eventualError)}`);
        });
      }
      return false;
    } finally {
      deadlineController.abort();
    }
  };
  const startForAccount = async (slot, context2, version4) => {
    let authorized = false;
    try {
      authorized = await deps.authorizeAccount(slot, context2);
    } catch (error6) {
      deps.onProblem(`account authorization for coordinator failed: ${String(error6)}`);
    }
    if (version4 !== observedVersion) return { kind: "superseded" };
    if (!authorized) {
      deps.onProblem("coordinator kept unavailable because the host is not bound to this account");
      let status = LOGGED_OUT;
      try {
        const revocation = await deps.revokeRefusedAccount();
        if (revocation.kind === "failed") {
          deps.onProblem(
            `refused account credentials could not be removed: ${String(revocation.error)}`
          );
        }
        status = revocation.status;
      } catch (error6) {
        deps.onProblem(`refused account credentials could not be removed: ${String(error6)}`);
      }
      if (version4 !== observedVersion) return { kind: "superseded" };
      return { kind: "refused", status };
    }
    if (isDisposed()) return { kind: "disposed" };
    let session3;
    try {
      session3 = deps.createRuntime();
    } catch (error6) {
      deps.onProblem(`coordinator launch failed: ${String(error6)}`);
      return { kind: "launch-failed" };
    }
    activateSession({ slot, session: session3, version: version4 });
    return { kind: "accepted" };
  };
  const applyClaim = async (nextSlot, status, isStartup, version4, settle) => {
    if (isDisposed()) return;
    const previousSlot = accountSlot();
    if (state.kind === "blocked") {
      state = { ...state, slot: nextSlot };
      settle(status);
      return;
    }
    if (nextSlot === previousSlot) {
      if (state.kind === "active") {
        state = { ...state, appliedVersion: version4 };
      }
      settle(status);
      return;
    }
    revokeActiveRendererPortRequest();
    if (previousSlot != null) {
      try {
        await deps.prepareAccountTransition({ previousSlot, nextSlot });
      } catch (error6) {
        deps.onProblem(`account transition preparation failed: ${String(error6)}`);
      }
    }
    if (isDisposed()) return;
    const stopping = stop(detachActive(), enqueueReplacementRecovery);
    if (previousSlot !== void 0) {
      try {
        deps.resetAccountState();
      } catch (error6) {
        deps.onProblem(`account state reset failed: ${String(error6)}`);
      }
    }
    if (nextSlot == null) {
      state = { kind: "inactive" };
      settle(status);
      if (!await stopping && !isDisposed()) {
        state = { kind: "blocked", slot: null, previousSlot };
      }
      return;
    }
    if (!await stopping) {
      if (!isDisposed()) {
        state = { kind: "blocked", slot: nextSlot, previousSlot };
        settle(status);
      }
      return;
    }
    const outcome = await startForAccount(nextSlot, { isStartup, previousSlot }, version4);
    if (isDisposed() || outcome.kind === "disposed") return;
    if (outcome.kind === "accepted") {
      settle(status);
      return;
    }
    state = { kind: "inactive" };
    if (outcome.kind === "superseded") return;
    settle(outcome.kind === "refused" ? outcome.status : status);
  };
  const deliver = (status) => {
    try {
      deps.deliverStatus(status);
    } catch (error6) {
      deps.onProblem(`auth status delivery failed: ${String(error6)}`);
    }
  };
  const settleObservedStatus = (status) => {
    settledStatus = status;
    deliver(status);
  };
  function enqueueReplacementRecovery() {
    chain = chain.then(async () => {
      if (state.kind !== "blocked") return;
      const blocked = state;
      const version4 = observedVersion;
      const nextSlot = cursorAccountSlot(settledStatus);
      if (nextSlot == null || nextSlot !== blocked.slot) {
        state = { kind: "inactive" };
        return;
      }
      const outcome = await startForAccount(
        nextSlot,
        {
          isStartup: false,
          previousSlot: blocked.previousSlot
        },
        version4
      );
      if (isDisposed() || outcome.kind === "disposed") return;
      if (outcome.kind === "accepted") return;
      state = { kind: "inactive" };
      if (outcome.kind === "refused") settleObservedStatus(outcome.status);
    });
  }
  const waitForIdle = async () => {
    await startWork;
    while (true) {
      const pending = chain;
      await pending;
      if (pending === chain) return settledStatus;
    }
  };
  return {
    start: async (status) => {
      if (state.kind !== "unstarted") return;
      startWork = (async () => {
        try {
          await applyClaim(cursorAccountSlot(status), status, true, 0, (settled) => {
            settledStatus = settled;
          });
        } finally {
          releaseStart();
        }
      })();
      await startWork;
    },
    observe: (status) => {
      if (isDisposed()) return;
      const version4 = ++observedVersion;
      const nextSlot = cursorAccountSlot(status);
      if (nextSlot !== accountSlot()) {
        revokeActiveRendererPortRequest();
      }
      chain = chain.then(async () => {
        await startArrived;
        if (isDisposed()) return;
        await applyClaim(nextSlot, status, false, version4, settleObservedStatus);
      });
    },
    whenIdle: waitForIdle,
    requestRendererPort: (sink2) => {
      requester = sink2;
      if (state.kind === "active" && state.appliedVersion === observedVersion) {
        state.session.requestRendererPort(sink2);
        state = { ...state, rendererRequestRevoked: false };
      }
    },
    restart: () => state.kind === "active" && state.appliedVersion === observedVersion ? state.session.restart() : Promise.resolve(),
    dispose: () => {
      if (isDisposed()) return Promise.resolve();
      releaseStart();
      const stopping = stop(detachActive());
      state = { kind: "disposed" };
      return Promise.all([
        stopping,
        startWork.catch((error6) => {
          deps.onProblem(`coordinator startup failed during disposal: ${String(error6)}`);
        }),
        chain.catch((error6) => {
          deps.onProblem(`coordinator transition failed during disposal: ${String(error6)}`);
        })
      ]).then(() => void 0);
    }
  };
}

// src/electron-main/coordinator/coordinator-executors.ts
var import_node_crypto14 = require("node:crypto");
var import_electron32 = require("electron");
init_rpc_tracing();

// src/electron-main/local-exec/local-exec-native.ts
var import_node_child_process10 = require("node:child_process");
var import_node_fs22 = require("node:fs");
var import_promises15 = require("node:fs/promises");
var import_node_path43 = require("node:path");
var import_node_url2 = require("node:url");
init_dist3();

// src/host/local-exec/local-exec-daemon-protocol.ts
var import_node_fs21 = require("node:fs");
var import_node_path42 = require("node:path");
init_zod();

// src/shared/local-exec-daemon.ts
var LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME = "local-exec-daemon.json";

// src/host/local-exec/local-exec-daemon-protocol.ts
init_system_errno();
init_host_paths();
var connectionSchema = external_exports.object({
  baseUrl: external_exports.string().min(1),
  token: external_exports.string().optional(),
  headers: external_exports.record(external_exports.string()).optional()
});
var discoverySchema = external_exports.object({
  pid: external_exports.number().int().positive(),
  startedAt: external_exports.number(),
  inflightCount: external_exports.number().int().nonnegative().optional()
});
var supervisorHeartbeatSchema = external_exports.object({
  pid: external_exports.number().int().positive(),
  at: external_exports.number()
});
var credentialSchema = external_exports.object({
  credential: external_exports.string().min(1),
  backendUrl: external_exports.string().min(1),
  // Informational expiry; the daemon uses it until the backend rejects it.
  expiresAtMs: external_exports.number().optional()
});
function getLocalExecDaemonDiscoveryPath(homeDir) {
  return (0, import_node_path42.join)(getSandRootDir(homeDir), LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME);
}
async function readDaemonJsonFile(path19, schema2) {
  let raw;
  try {
    raw = await import_node_fs21.promises.readFile(path19, "utf8");
  } catch (error6) {
    if (findSystemErrno(error6) === "ENOENT") return null;
    throw error6;
  }
  try {
    const parsed2 = schema2.safeParse(JSON.parse(raw));
    return parsed2.success ? parsed2.data : null;
  } catch {
    return null;
  }
}
function readLocalExecDaemonDiscovery(path19 = getLocalExecDaemonDiscoveryPath()) {
  return readDaemonJsonFile(path19, discoverySchema);
}

// src/electron-main/local-exec/local-exec-native.ts
init_async();
init_system_errno();
init_desktop_edge_failures();

// src/electron-main/local-exec/local-exec-lifecycle-telemetry.ts
init_bounded();
init_registry();

// src/electron-main/telemetry/renderer-lifecycle-telemetry.ts
init_bounded();
init_registry();
var DESKTOP_CHILD_GONE_REASONS = [
  "clean_exit",
  "abnormal_exit",
  "killed",
  "crashed",
  "oom",
  "launch_failed",
  "integrity_failure",
  "unknown"
];
function classifyChildGoneReason(reason) {
  const normalized = reason.replace(/-/g, "_");
  return DESKTOP_CHILD_GONE_REASONS.includes(normalized) ? normalized : "unknown";
}
function classifyWebContentsKind(type2) {
  if (type2 === "window") return "window";
  if (type2 === "webview") return "webview";
  return "renderer_other";
}
function classifyChildProcessKind(details, isCoordinatorService) {
  switch (details.type) {
    case "Utility":
      return isCoordinatorService(details.serviceName) ? "utility_coordinator" : "utility_other";
    case "GPU":
      return "gpu";
    case "Zygote":
      return "zygote";
    case "Sandbox helper":
      return "sandbox_helper";
    case "Pepper Plugin":
    case "Pepper Plugin Broker":
      return "pepper";
    default:
      return "unknown";
  }
}
function classifyExitCode(exitCode) {
  if (exitCode === void 0) return "unknown";
  return exitCode === 0 ? "zero" : "nonzero";
}
function childGoneTelemetry(gone) {
  const abnormal = gone.reason !== "clean_exit" && gone.reason !== "killed";
  const metadata = {
    state: "gone",
    process: gone.process,
    reason: gone.reason,
    exit_code: gone.exitCode === void 0 ? void 0 : String(gone.exitCode),
    exit_code_class: classifyExitCode(gone.exitCode),
    ...abnormal ? sandErrorTags(
      SandError.desktopChildProcessGone({
        process: brandLiteralEnum(gone.process),
        reason: brandLiteralEnum(gone.reason)
      })
    ) : {}
  };
  if (abnormal) return { level: "error", metadata };
  if (gone.reason === "killed") return { level: "warn", metadata };
  return { level: "info", metadata };
}
function installDesktopChildGoneTelemetry(deps) {
  deps.app.on("render-process-gone", (_event, webContents2, details) => {
    const { level, metadata } = childGoneTelemetry({
      process: classifyWebContentsKind(webContents2.getType()),
      reason: classifyChildGoneReason(details.reason),
      exitCode: details.exitCode
    });
    deps.report(level, metadata);
  });
  deps.app.on("child-process-gone", (_event, details) => {
    const { level, metadata } = childGoneTelemetry({
      process: classifyChildProcessKind(details, deps.isCoordinatorService),
      reason: classifyChildGoneReason(details.reason),
      exitCode: details.exitCode
    });
    deps.report(level, metadata);
  });
}
function installWindowResponsivenessTelemetry(deps) {
  let unresponsiveSince;
  deps.contents.on("unresponsive", () => {
    if (unresponsiveSince !== void 0) return;
    unresponsiveSince = deps.monotonicNow();
    deps.report("warn", { state: "unresponsive", process: "window" });
  });
  deps.contents.on("responsive", () => {
    if (unresponsiveSince === void 0) return;
    const unresponsiveMs = Math.round(deps.monotonicNow() - unresponsiveSince);
    unresponsiveSince = void 0;
    deps.report("info", {
      state: "responsive",
      process: "window",
      unresponsive_ms: String(unresponsiveMs)
    });
  });
}

// src/electron-main/local-exec/local-exec-lifecycle-telemetry.ts
var sink;
function installLocalExecLifecycleReporter(next) {
  sink = next;
}
function reportLocalExecSpawned(pid) {
  sink?.("info", {
    phase: "spawned",
    // Not `pid`: that key collides with the backend logger's own binding.
    daemon_pid: pid === void 0 ? void 0 : String(pid)
  });
}
function reportLocalExecSpawnFailed(error6) {
  sink?.("error", {
    phase: "spawn_failed",
    ...sandErrorTags(
      SandError.desktopLocalExecSpawnFailed({
        errno: brandedErrno(error6?.code ?? void 0)
      })
    )
  });
}
var EXIT_SIGNALS = /* @__PURE__ */ new Set([
  "SIGTERM",
  "SIGKILL",
  "SIGINT",
  "SIGHUP",
  "SIGQUIT",
  "SIGABRT",
  "SIGSEGV",
  "SIGBUS",
  "SIGILL",
  "SIGFPE",
  "SIGPIPE",
  "SIGTRAP"
]);
function boundedSignal(signal) {
  if (signal === null) return void 0;
  return EXIT_SIGNALS.has(signal) ? signal : "SIG_OTHER";
}
function reportLocalExecExited(exit) {
  sink?.("warn", {
    phase: "exited",
    daemon_pid: exit.pid === void 0 ? void 0 : String(exit.pid),
    exit_code: exit.exitCode === null ? void 0 : String(exit.exitCode),
    exit_code_class: exit.signal !== null ? "signal" : classifyExitCode(exit.exitCode ?? void 0),
    signal: boundedSignal(exit.signal),
    uptime_ms: String(Math.round(exit.uptimeMs))
  });
}

// src/electron-main/local-exec/local-exec-native.ts
function daemonMainPath() {
  const here = (0, import_node_path43.dirname)((0, import_node_url2.fileURLToPath)(__import_meta_url));
  return (0, import_node_path43.join)(here, "..", "local-exec-daemon", "main.cjs");
}
function isProcessAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error6) {
    return findSystemErrno(error6) === "EPERM";
  }
}
function readProcessCommand(pid) {
  const procCmdline = attemptSync(() => (0, import_node_fs22.readFileSync)(`/proc/${pid}/cmdline`, "utf8"));
  if (procCmdline.ok && procCmdline.value.length > 0) {
    return procCmdline.value.replaceAll("\0", " ").trim();
  }
  const queried = attemptSync(
    () => process.platform === "win32" ? (0, import_node_child_process10.execFileSync)(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        `(Get-CimInstance Win32_Process -Filter 'ProcessId = ${pid}').CommandLine`
      ],
      { encoding: "utf8", timeout: 5e3 }
    ) : (0, import_node_child_process10.execFileSync)("ps", ["-p", String(pid), "-o", "command="], {
      encoding: "utf8",
      timeout: 2e3
    })
  );
  if (!queried.ok) return null;
  const command = queried.value.trim();
  return command.length > 0 ? command : null;
}
function isLocalExecDaemonProcess(pid) {
  const command = readProcessCommand(pid);
  return command != null && command.includes("local-exec-daemon");
}
async function waitForProcessExit(pid) {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (!isProcessAlive(pid)) return;
    await delay2(100);
  }
}
async function terminateProcess(pid) {
  try {
    process.kill(pid, "SIGTERM");
  } catch (error6) {
    if (error6.code !== "ESRCH") {
      reportDesktopEdgeFailure("local-exec", "terminate-signal", error6);
    }
    return;
  }
  await waitForProcessExit(pid);
}
async function spawnLocalExecDaemon(args) {
  await (0, import_promises15.mkdir)((0, import_node_path43.dirname)(args.logPath), { recursive: true });
  const logFd = (0, import_node_fs22.openSync)(args.logPath, "a");
  const child = (0, import_node_child_process10.spawn)(process.execPath, [daemonMainPath()], {
    detached: true,
    stdio: ["ignore", logFd, logFd],
    env: {
      ...process.env,
      ...args.env
    }
  });
  const spawnedAt = performance.now();
  let spawnSucceeded = false;
  child.once("error", (error6) => reportLocalExecSpawnFailed(error6));
  child.once("spawn", () => {
    spawnSucceeded = true;
    reportLocalExecSpawned(child.pid);
  });
  child.once("exit", (exitCode, signal) => {
    if (!spawnSucceeded) return;
    reportLocalExecExited({
      pid: child.pid,
      exitCode,
      signal,
      uptimeMs: performance.now() - spawnedAt
    });
  });
  child.unref();
}
async function killLocalExecDaemon(discoveryPath, isDaemonProcess = isLocalExecDaemonProcess) {
  const existing = await readLocalExecDaemonDiscovery(discoveryPath);
  if (existing == null || !isProcessAlive(existing.pid)) return;
  if (!isDaemonProcess(existing.pid)) return;
  await terminateProcess(existing.pid);
}

// src/electron-main/coordinator/coordinator-executors.ts
function createCoordinatorControlExecutors(deps) {
  const { connector } = deps;
  return {
    resolveGatewayConnection: () => connector.connect(),
    async mintLocalExecDaemonCredential() {
      return await connector.issueLocalExecDaemonCredential?.() ?? null;
    },
    requestWebAuthnConsent: (args) => requestWebAuthnConsent(args),
    requestWebAuthnPin: (args) => requestWebAuthnPin(args),
    updateWebAuthnConsent: ({ status }) => updateWebAuthnConsent(status),
    finishWebAuthnConsent: () => finishWebAuthnConsent(),
    spawnLocalExecDaemon: (args) => spawnLocalExecDaemon(args),
    terminateProcess: ({ pid }) => terminateProcess(pid),
    isProcessAlive: ({ pid }) => isProcessAlive(pid),
    getRpcTraceWindowTraceparent: () => getSandRpcTraceWindowTraceparent() ?? null,
    reportTransportStage(report) {
      if (report.traceparent == null) return;
      deps.recordSendStage({
        name: report.stage,
        traceparent: report.traceparent,
        clientNonce: report.clientNonce,
        startEpochMs: report.startEpochMs,
        durationMs: report.durationMs,
        attributes: { "sand.attempt": report.attempt },
        isError: report.isError
      });
    },
    reportGatewayCommandSpan(report) {
      deps.recordGatewayCommandSpan(report);
    },
    reportGatewayReachability(report) {
      deps.onReachability(report);
    },
    reportGatewayDnsDiagnostic(report) {
      deps.onDnsDiagnostic(report);
    },
    reportProcessCrash(report) {
      deps.onProcessCrash(report);
    }
  };
}
function windowsDialogParentHandle(window2) {
  if (process.platform !== "win32" || window2.isDestroyed()) return void 0;
  const handle = window2.getNativeWindowHandle();
  return handle.length >= 8 ? Number(handle.readBigUInt64LE(0)) : handle.readUInt32LE(0);
}
function renderPrompt(origin, rpId) {
  const safeOrigin = JSON.stringify(origin);
  const safeRpId = JSON.stringify(rpId);
  return `<!doctype html>
<meta charset="utf-8" />
<style>
	:root {
		--sand-bg-base: #fcfcfc;
		--sand-bg-subtle: #f7f7f7;
		--sand-text-primary: #141414;
		--sand-text-secondary: #14141499;
		--sand-text-on-primary: #fcfcfc;
		--sand-border-default: #14141426;
		--sand-border-strong: #1414144d;
		--sand-fill-primary: #070707;
		--sand-fill-primary-hover: #2f2f2f;
		--sand-radius: 6px;
	}
	* { box-sizing: border-box; }
	body {
		margin: 0;
		padding: 20px;
		background: var(--sand-bg-base);
		color: var(--sand-text-primary);
		font-family: Inter, -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
		font-size: 13px;
		line-height: 1.45;
		-webkit-font-smoothing: antialiased;
		user-select: none;
	}
	h1 { font-size: 14px; font-weight: 600; margin: 0 0 6px; letter-spacing: -0.01em; }
	.origin {
		font-weight: 600;
		word-break: break-all;
		padding: 8px 10px;
		border: 1px solid var(--sand-border-default);
		border-radius: var(--sand-radius);
		background: var(--sand-bg-subtle);
	}
	p { color: var(--sand-text-secondary); margin: 10px 0 16px; }
	input {
		width: 100%;
		padding: 8px 10px;
		font: inherit;
		color: var(--sand-text-primary);
		background: var(--sand-bg-base);
		border: 1px solid var(--sand-border-default);
		border-radius: var(--sand-radius);
		user-select: text;
	}
	input:focus { outline: none; border-color: var(--sand-border-strong); }
	.row { display: flex; gap: 8px; justify-content: flex-end; margin-top: 16px; }
	button {
		padding: 7px 14px;
		font: inherit;
		font-weight: 500;
		border-radius: var(--sand-radius);
		border: 1px solid var(--sand-border-default);
		background: var(--sand-bg-base);
		color: var(--sand-text-primary);
	}
	button:hover { background: var(--sand-bg-subtle); }
	button.primary {
		background: var(--sand-fill-primary);
		border-color: var(--sand-fill-primary);
		color: var(--sand-text-on-primary);
	}
	.spinner {
		width: 18px; height: 18px; margin-top: 4px;
		border: 2px solid var(--sand-border-default);
		border-top-color: var(--sand-text-primary);
		border-radius: 50%;
		animation: spin 0.7s linear infinite;
	}
	@keyframes spin { to { transform: rotate(360deg); } }
	button.primary:hover {
		background: var(--sand-fill-primary-hover);
		border-color: var(--sand-fill-primary-hover);
	}
</style>
<div id="prompt">
	<h1>Use your security key?</h1>
	<div class="origin" id="origin"></div>
	<p id="detail"></p>
	<div class="row">
		<button id="deny">Deny</button>
		<button id="allow" class="primary">Approve</button>
	</div>
</div>
<div id="working" hidden>
	<h1>Waiting for your security key</h1>
	<div class="origin" id="origin-working"></div>
	<p id="status"></p>
	<div class="spinner"></div>
</div>
<div id="pin-prompt" hidden>
	<h1>Enter your security key PIN</h1>
	<div class="origin" id="origin-pin"></div>
	<p id="pin-detail"></p>
	<input id="pin" type="password" />
	<div class="row">
		<button id="pin-cancel">Cancel</button>
		<button id="pin-submit" class="primary">Continue</button>
	</div>
</div>
<script>
	const origin = ${safeOrigin};
	const rpId = ${safeRpId};
	for (const id of ["origin", "origin-working", "origin-pin"]) {
		document.getElementById(id).textContent = origin;
	}
	document.getElementById("detail").textContent =
		"A browser in your Grok Bot box is asking to sign in to " + rpId +
		" with the security key plugged into this computer. Approve only if you started this.";

	const panels = ["prompt", "working", "pin-prompt"];
	function show(name) {
		for (const panel of panels) {
			document.getElementById(panel).hidden = panel !== name;
		}
	}
	// Approving switches to a working state rather than closing: the key can take
	// seconds to reach its touch prompt, and a vanished window reads as a hang.
	// The coordinator drives the text from there via window.__sandStatus.
	let answerPin;
	function working(text) {
		document.getElementById("status").textContent = text;
		// An outstanding PIN prompt owns the window: progress text that stole it
		// would leave the user no field to answer, and the ceremony would stall.
		if (answerPin === undefined) show("working");
	}
	window.__sandStatus = working;

	window.__sandRequestPin = request => {
		const field = document.getElementById("pin");
		field.value = "";
		document.getElementById("pin-detail").textContent = request.invalid
			? "That PIN was not accepted." + (request.retries == null
				? " Try again."
				: " " + request.retries + " attempts left before the key locks itself.")
			: "Your security key is protected by a PIN. Enter it to sign in to " + rpId + ".";
		show("pin-prompt");
		field.focus();
		return new Promise(resolve => { answerPin = resolve; });
	};
	function settlePin(answer, status) {
		const resolve = answerPin;
		answerPin = undefined;
		working(status);
		resolve?.(answer);
	}
	function submitPin() {
		const pin = document.getElementById("pin").value;
		// Sending "" spends one of the key's few attempts on nothing.
		if (pin === "") return;
		settlePin({ pin }, "Checking your PIN\u2026");
	}
	function cancelPin() {
		settlePin({ pin: null }, "Cancelling\u2026");
	}
	document.getElementById("pin-submit").onclick = submitPin;
	document.getElementById("pin-cancel").onclick = cancelPin;

	const answer = new Promise(resolve => {
		document.getElementById("allow").onclick = () => {
			working("Waking your security key\u2026");
			resolve({ approved: true });
		};
		document.getElementById("deny").onclick = () => resolve({ approved: false });
		document.addEventListener("keydown", event => {
			const pinning = !document.getElementById("pin-prompt").hidden;
			if (event.key === "Enter") {
				if (pinning) submitPin();
				else document.getElementById("allow").click();
			}
			if (event.key === "Escape") {
				if (pinning) cancelPin();
				else resolve({ approved: false });
			}
		});
	});
	window.__sandConsent = answer;
</script>`;
}
var openPrompt;
var openPromptId;
function updateWebAuthnConsent(status) {
  if (openPrompt === void 0 || openPrompt.isDestroyed()) return;
  void openPrompt.webContents.executeJavaScript(`window.__sandStatus?.(${JSON.stringify(status)})`, true).catch(() => finishWebAuthnConsent());
}
async function requestWebAuthnPin(request3) {
  if (openPrompt === void 0 || openPrompt.isDestroyed()) return { pin: null };
  if (request3.promptId !== openPromptId) return { pin: null };
  const answer = await openPrompt.webContents.executeJavaScript(`window.__sandRequestPin?.(${JSON.stringify(request3)})`, true).catch(() => ({ pin: null }));
  return { pin: answer?.pin ?? null };
}
function finishWebAuthnConsent() {
  if (openPrompt !== void 0 && !openPrompt.isDestroyed()) {
    openPrompt.destroy();
  }
  openPrompt = void 0;
  openPromptId = void 0;
}
async function requestWebAuthnConsent(args) {
  finishWebAuthnConsent();
  const promptId = (0, import_node_crypto14.randomUUID)();
  const window2 = new import_electron32.BrowserWindow({
    width: 420,
    height: 300,
    resizable: false,
    minimizable: false,
    maximizable: false,
    alwaysOnTop: true,
    title: "Security key request",
    webPreferences: { nodeIntegration: false, contextIsolation: true }
  });
  try {
    await window2.loadURL(
      `data:text/html;charset=utf-8,${encodeURIComponent(renderPrompt(args.origin, args.rpId))}`
    );
    const dismissed = new Promise((resolve14) => {
      window2.once("closed", () => resolve14({ approved: false }));
    });
    const answered = window2.webContents.executeJavaScript("window.__sandConsent", true);
    openPrompt = window2;
    openPromptId = promptId;
    const answer = await Promise.race([answered, dismissed]);
    if (!answer.approved) {
      finishWebAuthnConsent();
      return { approved: false, promptId: null };
    }
    return { approved: true, promptId, windowHandle: windowsDialogParentHandle(window2) };
  } catch (error6) {
    if (!window2.isDestroyed()) {
      window2.destroy();
    }
    if (openPrompt === window2) {
      openPrompt = void 0;
      openPromptId = void 0;
    }
    throw error6;
  }
}

// src/electron-main/coordinator/coordinator-handoff-telemetry.ts
init_bounded();
init_registry();
function createCoordinatorHandoffTelemetry(report) {
  return {
    requested() {
      report("info", { phase: "requested" });
    },
    adopted(leg) {
      report("info", { phase: "adopted", leg });
    },
    invokeFailed(leg) {
      report("warn", {
        phase: "invoke_failed",
        ...sandErrorTags(SandError.desktopCoordinatorHandoffFailed({ leg: brandLiteralEnum(leg) }))
      });
    },
    exitTimeout(timeoutMs) {
      report("warn", {
        phase: "timeout",
        ...sandErrorTags(SandError.desktopCoordinatorExitTimeout({ timeoutMs }))
      });
    }
  };
}

// src/shared/rpc/coordinator-port.ts
var COORDINATOR_PROTOCOL_VERSION = 1;
function reject2(detail) {
  return { accepted: false, rejection: { code: "malformed-frame", detail } };
}
function accept(frame) {
  return { accepted: true, frame };
}
function isRecord5(value) {
  return typeof value === "object" && value !== null;
}
function isNonEmptyString(value) {
  return typeof value === "string" && value.length > 0;
}
function parseCoordinatorFrame(value) {
  if (!isRecord5(value)) return reject2("frame must be an object");
  switch (value.kind) {
    case "lifecycle":
      return parseLifecycle(value);
    case "request": {
      if (!isNonEmptyString(value.requestId)) {
        return reject2("request.requestId must be a non-empty string");
      }
      if (!isNonEmptyString(value.method)) {
        return reject2("request.method must be a non-empty string");
      }
      if (!("args" in value)) return reject2("request.args is missing");
      return accept({
        kind: "request",
        requestId: value.requestId,
        method: value.method,
        args: value.args
      });
    }
    case "cancel": {
      if (!isNonEmptyString(value.requestId)) {
        return reject2("cancel.requestId must be a non-empty string");
      }
      return accept({ kind: "cancel", requestId: value.requestId });
    }
    case "reply": {
      if (!isNonEmptyString(value.requestId)) {
        return reject2("reply.requestId must be a non-empty string");
      }
      const outcome = parseReplyOutcome(value.outcome);
      if (outcome == null) return reject2("reply.outcome is not a valid outcome");
      return accept({ kind: "reply", requestId: value.requestId, outcome });
    }
    case "event": {
      if (!isNonEmptyString(value.family)) {
        return reject2("event.family must be a non-empty string");
      }
      if (!("payload" in value)) return reject2("event.payload is missing");
      return accept({ kind: "event", family: value.family, payload: value.payload });
    }
    default:
      return reject2("frame.kind must be lifecycle, request, cancel, reply, or event");
  }
}
function parseLifecycle(value) {
  switch (value.phase) {
    case "hello":
    case "ready": {
      if (typeof value.protocolVersion !== "number") {
        return reject2(`lifecycle.${value.phase}.protocolVersion must be a number`);
      }
      return accept({
        kind: "lifecycle",
        phase: value.phase,
        protocolVersion: value.protocolVersion
      });
    }
    case "shutdown": {
      if (value.reason !== "requested" && value.reason !== "protocol-error") {
        return reject2("lifecycle.shutdown.reason must be requested or protocol-error");
      }
      if (value.reason === "protocol-error") {
        if (typeof value.detail !== "string" || value.detail.length === 0) {
          return reject2(
            "lifecycle.shutdown.detail must name the breach for a protocol-error shutdown"
          );
        }
      } else if (value.detail !== null) {
        return reject2("lifecycle.shutdown.detail must be null for a requested shutdown");
      }
      return accept({
        kind: "lifecycle",
        phase: "shutdown",
        reason: value.reason,
        detail: value.detail
      });
    }
    default:
      return reject2("lifecycle.phase must be hello, ready, or shutdown");
  }
}
function parseReplyOutcome(value) {
  if (!isRecord5(value)) return null;
  if (value.status === "ok") {
    if (!("value" in value)) return null;
    return { status: "ok", value: value.value };
  }
  if (value.status === "failed") {
    if (!isRecord5(value.failure)) return null;
    const { code, message, transportKind } = value.failure;
    if (!isNonEmptyString(code) || typeof message !== "string") return null;
    return {
      status: "failed",
      failure: {
        code,
        message,
        ...isNonEmptyString(transportKind) ? { transportKind } : {}
      }
    };
  }
  return null;
}

// src/electron-main/coordinator/coordinator-control-server.ts
init_desktop_edge_failures();
var EVENT_FAMILY_DECLARED = {
  "transport-connected": true,
  "transport-down": true,
  "agents-event": true,
  "agents-roster-seed": true
};
var EVENT_FAMILIES = new Set(Object.keys(EVENT_FAMILY_DECLARED));
function createCoordinatorControlServer(options) {
  const { post, executors, onEvent, onProblem } = options;
  let helloObserved = false;
  let settlement = null;
  let settle;
  const settled = new Promise((resolve14) => {
    settle = resolve14;
  });
  const finish = (value) => {
    if (settlement != null) return;
    settlement = value;
    settle(value);
  };
  const breach = (detail) => {
    onProblem(detail);
    if (settlement != null) return;
    try {
      post({ kind: "lifecycle", phase: "shutdown", reason: "protocol-error", detail });
    } catch (error6) {
      reportDesktopEdgeFailure("coordinator-port", "breach-post", error6);
    }
    finish({ outcome: "protocol-breach", detail });
  };
  const dispatch = (requestId, method, args) => {
    const executor = executors[method];
    void (async () => {
      if (executor == null) {
        return {
          status: "failed",
          failure: {
            code: "main-unknown-command",
            message: `no control command named ${method}`
          }
        };
      }
      try {
        const value = await executor(args) ?? null;
        return { status: "ok", value };
      } catch (error6) {
        return {
          status: "failed",
          failure: {
            code: "main-execution-failure",
            message: error6 instanceof Error ? error6.message : String(error6)
          }
        };
      }
    })().then((outcome) => {
      if (settlement != null) return;
      post({ kind: "reply", requestId, outcome });
    });
  };
  const handleFrame = (frame) => {
    if (frame.kind === "lifecycle" && frame.phase === "hello") {
      if (helloObserved) {
        breach("coordinator repeated hello on the control port");
        return;
      }
      helloObserved = true;
      post({ kind: "lifecycle", phase: "ready", protocolVersion: COORDINATOR_PROTOCOL_VERSION });
      return;
    }
    if (frame.kind === "lifecycle" && frame.phase === "shutdown") {
      finish({ outcome: "clean", reason: "shutdown" });
      return;
    }
    if (frame.kind === "lifecycle") {
      breach("coordinator posted a main-direction ready frame");
      return;
    }
    if (frame.kind === "reply") {
      breach("coordinator posted a main-direction reply frame");
      return;
    }
    if (!helloObserved) {
      breach(`coordinator posted a ${frame.kind} frame before hello`);
      return;
    }
    if (frame.kind === "request") {
      dispatch(frame.requestId, frame.method, frame.args);
      return;
    }
    if (frame.kind === "event") {
      if (!EVENT_FAMILIES.has(frame.family)) {
        onProblem(`coordinator emitted an undeclared control event family: ${frame.family}`);
        return;
      }
      const consumer = onEvent[frame.family];
      consumer(frame.payload);
      return;
    }
  };
  return {
    handleMessage(value) {
      if (settlement != null) return;
      const intake = parseCoordinatorFrame(value);
      if (!intake.accepted) {
        breach(`coordinator posted a malformed control frame: ${intake.rejection.detail}`);
        return;
      }
      handleFrame(intake.frame);
    },
    handlePortClosed() {
      finish({ outcome: "clean", reason: "port-closed" });
    },
    dispose() {
      if (settlement != null) return;
      try {
        post({ kind: "lifecycle", phase: "shutdown", reason: "requested", detail: null });
      } catch (error6) {
        reportDesktopEdgeFailure("coordinator-port", "dispose-post", error6);
      }
      finish({ outcome: "clean", reason: "disposed" });
    },
    settled
  };
}

// src/electron-main/coordinator/coordinator-launcher.ts
var COORDINATOR_SERVICE_NAME = "sand-node-agent-coordinator";
function launchCoordinator(deps) {
  const child = deps.fork(deps.artifactPath, { serviceName: COORDINATOR_SERVICE_NAME });
  const controlChannel = deps.createChannel();
  const dataChannel = deps.createChannel();
  const mainDataChannel = deps.createChannel();
  const server = createCoordinatorControlServer({
    post: (frame) => controlChannel.port2.postMessage(frame),
    executors: deps.executors,
    onEvent: deps.onEvent,
    onProblem: deps.onProblem
  });
  controlChannel.port2.on("message", (event) => server.handleMessage(event.data));
  controlChannel.port2.on("close", () => server.handlePortClosed());
  controlChannel.port2.start();
  child.postMessage({ bootstrap: { processConfig: deps.processConfig } }, [
    controlChannel.port1,
    dataChannel.port1,
    mainDataChannel.port1
  ]);
  let exited = false;
  const { promise: processExited, resolve: resolveExited } = Promise.withResolvers();
  let controlSettlementObserved = false;
  void server.settled.then(() => {
    controlSettlementObserved = true;
  });
  child.on("exit", (code) => {
    if (exited) return;
    exited = true;
    resolveExited({ code });
    server.handlePortClosed();
    controlChannel.port2.close();
    dataChannel.port2.close();
    mainDataChannel.port2.close();
  });
  let disposeRequested = false;
  return {
    rendererDataPort: dataChannel.port2,
    mainDataPort: mainDataChannel.port2,
    controlSettled: server.settled,
    processExited,
    dispose() {
      if (disposeRequested || exited) return;
      disposeRequested = true;
      server.dispose();
      if (controlSettlementObserved) {
        child.kill();
        return;
      }
      void server.settled.then(() => {
        if (!exited) child.kill();
      });
    }
  };
}

// dune/src/internal/rpc/contract.ts
function declareRpcContract(edge, ...events) {
  return { edge, hasEvents: events.length > 0 };
}

// dune/src/internal/rpc/edge.ts
function edgeFamily() {
  return (trust, methods2) => {
    const stamped = {};
    for (const [name, run] of Object.entries(methods2)) {
      stamped[name] = { trust, run };
    }
    return stamped;
  };
}
var EDGE_UNTRUSTED_SENDER = "edge/untrusted-sender";
var EDGE_HANDLER_FAILED = "edge/handler-failed";
var EdgeCallFailure = class extends Error {
  code;
  detail;
  constructor(failure) {
    super(`${failure.code}: ${failure.detail}`);
    this.name = "EdgeCallFailure";
    this.code = failure.code;
    this.detail = failure.detail;
  }
};
var EdgeTrustPolicyMissingError = class extends Error {
  constructor(claim) {
    super(
      `serveEdge(${claim.edge}): "${claim.method}" names undeclared trust policy "${claim.trust}".`
    );
    this.name = "EdgeTrustPolicyMissingError";
  }
};
function methodChannel(edge, method) {
  return `sand-rpc:${edge}:m:${method}`;
}
function eventChannel(edge, event) {
  return `sand-rpc:${edge}:e:${event}`;
}
function serveEdge(contract, table, options) {
  const handlers2 = options.handlers;
  const channels = [];
  for (const method of Object.keys(table)) {
    const handler = handlers2[method];
    if (handler == null) {
      throw new EdgeTrustPolicyMissingError({
        edge: contract.edge,
        method,
        trust: "<missing handler>"
      });
    }
    const policy = options.trust[handler.trust];
    if (policy == null) {
      throw new EdgeTrustPolicyMissingError({ edge: contract.edge, method, trust: handler.trust });
    }
    const channel3 = methodChannel(contract.edge, method);
    channels.push(channel3);
    options.transport.handle(channel3, async (sender, payload) => {
      if (policy.kind === "require" && !policy.test(sender)) {
        options.report?.({ method, trust: handler.trust });
        return {
          ok: false,
          failure: { code: EDGE_UNTRUSTED_SENDER, detail: policy.denial }
        };
      }
      try {
        return { ok: true, value: await handler.run(payload, sender) };
      } catch (error6) {
        if (error6 instanceof EdgeCallFailure) {
          return { ok: false, failure: { code: error6.code, detail: error6.detail } };
        }
        const detail = error6 instanceof Error ? error6.message : String(error6);
        return { ok: false, failure: { code: EDGE_HANDLER_FAILED, detail } };
      }
    });
  }
  let disposed = false;
  return {
    emit: (event, payload) => {
      options.transport.broadcast(eventChannel(contract.edge, event), payload);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      for (const channel3 of channels) {
        options.transport.removeHandler(channel3);
      }
    }
  };
}

// src/shared/rpc/coordinator-main.ts
var coordinatorMainRpcContract = declareRpcContract("coordinator-main");
var COORDINATOR_MAIN_METHOD_TABLE = {
  uploadAttachment: { args: "object" },
  readAttachmentImage: { args: "object" },
  readAttachmentText: { args: "object" },
  readAttachmentChunk: { args: "object" },
  getHostSettings: { args: "none" },
  setHostSettings: { args: "object" },
  setBoxSecrets: { args: "object" },
  refreshMcp: { args: "object" },
  listBoxMcpServers: { args: "object" },
  updateForeverBox: { args: "object" },
  setWindowFocused: { args: "object" },
  getHostStatus: { args: "none" },
  // DEV-ONLY rows: the agent-data legs behind the control-sand driver's
  // sandDev capability. They exist so the driver's setup capability
  // survives the bridge deletion — main.cts registers the sand:dev-*
  // handlers onto the legs facade only under its unpackaged +
  // SAND_DEV_CAPABILITY dual gate, and preload-sand-dev.cts is their only
  // caller, so packaged builds never expose the callers. Each row is ALSO
  // a renderer-table member (the renderer's own roster/outline/subagent
  // reads are these same gateway methods): the one sanctioned overlap
  // between the two data-port tables, pinned by coordinator-main.test.ts.
  listAgents: { args: "none" },
  createAgent: { args: "object" },
  deleteAgents: { args: "object" },
  getConversationOutline: { args: "object" },
  getSubagents: { args: "object" },
  setDevGatewayOffline: { args: "object" },
  setGatewayPaused: { args: "object" }
};

// src/electron-main/coordinator/coordinator-main-legs.ts
init_desktop_edge_failures();

// src/electron-main/coordinator/coordinator-main-port-client.ts
var CoordinatorMainPortCallError = class extends Error {
  code;
  constructor(code, message) {
    super(`${code}: ${message}`);
    this.name = "CoordinatorMainPortCallError";
    this.code = code;
  }
};
function createCoordinatorMainPortClient(endpoint) {
  let phase = "awaiting-ready";
  let nextRequestId = 0;
  const pending = /* @__PURE__ */ new Map();
  const { promise: settled, resolve: resolveSettled } = Promise.withResolvers();
  const settle = (settlement) => {
    if (phase === "settled") return;
    phase = "settled";
    for (const call2 of pending.values()) {
      call2.reject(
        new Error(
          `coordinator main data port settled (${settlement.outcome}) before the ${call2.method} reply`
        )
      );
    }
    pending.clear();
    endpoint.close();
    resolveSettled(settlement);
  };
  const breach = (detail) => {
    if (phase === "settled") return;
    endpoint.post({ kind: "lifecycle", phase: "shutdown", reason: "protocol-error", detail });
    settle({ outcome: "protocol-breach", detail });
  };
  endpoint.post({
    kind: "lifecycle",
    phase: "hello",
    protocolVersion: COORDINATOR_PROTOCOL_VERSION
  });
  const call = (method, args) => {
    if (phase === "settled") {
      return Promise.reject(
        new Error(`coordinator main data port settled before ${method} was posted`)
      );
    }
    nextRequestId += 1;
    const requestId = `m-${nextRequestId}`;
    const outcome = new Promise((resolve14, reject3) => {
      pending.set(requestId, { method, resolve: resolve14, reject: reject3 });
    });
    endpoint.post({ kind: "request", requestId, method, args });
    return outcome;
  };
  const settleReply = (requestId, outcome) => {
    const waiting = pending.get(requestId);
    if (waiting == null) return;
    pending.delete(requestId);
    if (outcome.status === "ok") {
      waiting.resolve(outcome.value);
      return;
    }
    waiting.reject(new CoordinatorMainPortCallError(outcome.failure.code, outcome.failure.message));
  };
  const handleFrame = (frame) => {
    if (frame.kind === "lifecycle" && frame.phase === "shutdown") {
      settle(
        frame.reason === "requested" ? { outcome: "coordinator-shutdown" } : { outcome: "protocol-breach", detail: frame.detail ?? "peer reported a breach" }
      );
      return;
    }
    if (frame.kind === "lifecycle" && frame.phase === "ready") {
      if (phase !== "awaiting-ready") {
        breach("ready repeated on a live main-data session");
        return;
      }
      if (frame.protocolVersion !== COORDINATOR_PROTOCOL_VERSION) {
        breach(
          `ready.protocolVersion ${frame.protocolVersion} is not the supported ${COORDINATOR_PROTOCOL_VERSION}`
        );
        return;
      }
      phase = "serving";
      return;
    }
    if (frame.kind === "reply") {
      settleReply(frame.requestId, frame.outcome);
      return;
    }
    if (frame.kind === "event") {
      return;
    }
    breach(`coordinator posted a client-direction ${frame.kind} frame`);
  };
  const methods2 = {};
  for (const name of Object.keys(COORDINATOR_MAIN_METHOD_TABLE)) {
    const wire = COORDINATOR_MAIN_METHOD_TABLE[name];
    methods2[name] = wire.args === "none" ? () => call(name, {}) : (first) => call(name, first);
  }
  const legs = methods2;
  return {
    legs,
    handleMessage(value) {
      if (phase === "settled") return;
      const intake = parseCoordinatorFrame(value);
      if (!intake.accepted) {
        breach(intake.rejection.detail);
        return;
      }
      handleFrame(intake.frame);
    },
    handlePortClosed() {
      settle({ outcome: "port-closed" });
    },
    dispose() {
      if (phase === "settled") return;
      endpoint.post({ kind: "lifecycle", phase: "shutdown", reason: "requested", detail: null });
      settle({ outcome: "shutdown-requested" });
    },
    settled
  };
}

// src/electron-main/coordinator/coordinator-main-legs.ts
function createCoordinatorMainLegs(options) {
  let current = null;
  let disposed = false;
  const legUnavailable = (leg) => Promise.reject(
    new Error(
      `Sand coordinator main-data leg "${leg}" has no live coordinator session (coordinator not launched).`
    )
  );
  const methods2 = {};
  for (const name of Object.keys(COORDINATOR_MAIN_METHOD_TABLE)) {
    methods2[name] = (first) => {
      const session3 = current;
      if (session3 == null) return legUnavailable(name);
      return session3.legs[name](first);
    };
  }
  const legs = methods2;
  const revokeCurrent = () => {
    const previous = current;
    current = null;
    previous?.dispose();
  };
  return {
    legs,
    adoptPort(port) {
      if (disposed) return;
      const previous = current;
      const client = createCoordinatorMainPortClient({
        post: (frame) => {
          try {
            port.postMessage(frame);
          } catch (error6) {
            reportDesktopEdgeFailure("coordinator-port", "leg-post", error6);
          }
        },
        close: () => {
          try {
            port.close();
          } catch (error6) {
            reportDesktopEdgeFailure("coordinator-port", "close", error6);
          }
        }
      });
      current = client;
      previous?.dispose();
      void client.settled.then((settlement) => {
        if (settlement.outcome !== "protocol-breach") return;
        options.onProblem(`main-data session breach: ${settlement.detail}`);
      });
      port.on("message", (event) => client.handleMessage(event.data));
      port.on("close", () => client.handlePortClosed());
      port.start();
    },
    revoke() {
      if (disposed) return;
      revokeCurrent();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      revokeCurrent();
    }
  };
}

// src/electron-main/coordinator/coordinator-resync.ts
init_desktop_edge_failures();
function unionDisabledTools(a, b2) {
  const merged = { ...a };
  for (const [serverId, toolNames] of Object.entries(b2)) {
    merged[serverId] = [.../* @__PURE__ */ new Set([...merged[serverId] ?? [], ...toolNames])];
  }
  return merged;
}
function createCoordinatorResyncChain(deps) {
  const { legs } = deps;
  const monotonicNow = deps.monotonicNow ?? (() => performance.now());
  const reconcileMcpCustomInstructions = async () => {
    const hostSettings = await legs.getHostSettings();
    const accountScope = deps.getMcpCustomInstructionsAccountScope();
    if (accountScope == null) {
      return;
    }
    const desktopInstructions = deps.getMcpCustomInstructionsByServerId();
    const desktopDisabledTools = deps.getMcpDisabledToolsByServerId();
    if (deps.getMcpCustomInstructionsAccountScope() !== accountScope) {
      return;
    }
    if (hostSettings.mcpCustomInstructionsAccountScope == null) {
      await legs.setHostSettings({
        mcpCustomInstructionsAccountScope: accountScope,
        mcpCustomInstructions: {},
        mcpCustomInstructionsByServerId: desktopInstructions,
        mcpDisabledToolsByServerId: desktopDisabledTools
      });
      if (deps.getMcpCustomInstructionsAccountScope() !== accountScope) {
        await pushCurrentMcpCustomInstructions();
      }
      return;
    }
    if (hostSettings.mcpCustomInstructionsAccountScope !== accountScope) {
      return;
    }
    const merged = {
      ...desktopInstructions,
      ...hostSettings.mcpCustomInstructionsByServerId ?? {}
    };
    const mergedDisabledTools = unionDisabledTools(
      desktopDisabledTools,
      hostSettings.mcpDisabledToolsByServerId ?? {}
    );
    await legs.setHostSettings({
      mcpCustomInstructionsAccountScope: accountScope,
      mcpCustomInstructionsByServerId: merged,
      mcpDisabledToolsByServerId: mergedDisabledTools
    });
    if (deps.getMcpCustomInstructionsAccountScope() !== accountScope) {
      await pushCurrentMcpCustomInstructions();
      return;
    }
    deps.setMcpCustomInstructionsByServerId(merged);
    deps.setMcpDisabledToolsByServerId(mergedDisabledTools);
  };
  const pushCurrentMcpCustomInstructions = async () => {
    const accountScope = deps.getMcpCustomInstructionsAccountScope();
    await legs.setHostSettings({
      mcpCustomInstructionsAccountScope: accountScope ?? null,
      mcpCustomInstructions: {},
      mcpCustomInstructionsByServerId: accountScope == null ? {} : deps.getMcpCustomInstructionsByServerId(),
      mcpDisabledToolsByServerId: accountScope == null ? {} : deps.getMcpDisabledToolsByServerId()
    });
  };
  const runOnce = async () => {
    const startedAtMs = monotonicNow();
    const failedSteps = [];
    const bestEffortStep = async (name, push) => {
      try {
        await push();
      } catch (error6) {
        failedSteps.push(name);
        reportDesktopEdgeFailure("coordinator-resync", "step", error6);
      }
    };
    await bestEffortStep(
      "notifications",
      () => legs.setHostSettings({ notifications: { isEnabled: false } })
    );
    await bestEffortStep("timezone", () => {
      const userTimeZone = deps.detectTimeZone();
      return legs.setHostSettings({
        ...userTimeZone != null ? { userTimeZone } : {},
        userTimeZoneOverride: deps.getUserTimeZoneOverride() ?? ""
      });
    });
    await bestEffortStep(
      "computer_use_model",
      () => legs.setHostSettings({ computerUseModel: deps.getComputerUseModel() ?? null })
    );
    await bestEffortStep(
      "auto_review",
      () => legs.setHostSettings({ autoReviewInstructions: deps.getAutoReviewInstructions() })
    );
    await bestEffortStep(
      "local_tool_permission",
      () => legs.setHostSettings({ localToolPermission: deps.getLocalToolPermission() })
    );
    await bestEffortStep(
      "webauthn_proxy",
      () => legs.setHostSettings({ webauthnProxyEnabled: deps.getWebauthnProxyEnabled() })
    );
    await bestEffortStep(
      "feature_flags",
      () => legs.setHostSettings({ featureFlagOverrides: deps.getFeatureFlagOverrides() })
    );
    await bestEffortStep("mcp_merge", reconcileMcpCustomInstructions);
    await bestEffortStep("box_secrets", deps.pushBoxSecrets);
    await bestEffortStep("window_focus", deps.syncWindowFocused);
    deps.onCompleted?.({
      failedSteps,
      durationMs: Math.max(0, Math.round(monotonicNow() - startedAtMs))
    });
  };
  let chain = Promise.resolve();
  return {
    onTransportConnected() {
      const run = chain.then(runOnce);
      chain = run;
      return run;
    },
    pushHostSettings(update) {
      const push = chain.then(async () => {
        try {
          const payload = update.localToolPermission !== void 0 ? {
            ...update,
            localToolPermission: deps.getLocalToolPermission()
          } : update;
          return await legs.setHostSettings(payload);
        } catch {
          return null;
        }
      });
      chain = push.then(() => void 0);
      return push;
    }
  };
}

// src/electron-main/coordinator/coordinator-runtime.ts
var import_node_path44 = require("node:path");
var import_node_url3 = require("node:url");

// src/electron-main/coordinator/coordinator-telemetry.ts
init_scheduling();
init_registry();

// src/electron-main/telemetry/agents-unreachable-telemetry.ts
var VALID_PHASES = /* @__PURE__ */ new Set([
  "entered",
  "retry",
  "recovered"
]);
function isOptionalNonNegativeFinite(value) {
  return value === void 0 || typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isValidAgentsUnreachableReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.phase === "string" && VALID_PHASES.has(report.phase) && typeof report.isManual === "boolean" && (report.errorClass === void 0 || typeof report.errorClass === "string") && isOptionalNonNegativeFinite(report.msSinceLastReachedMs);
}
function agentsUnreachableReportToTelemetry(report) {
  return {
    level: report.phase === "entered" ? "warn" : "info",
    metadata: {
      phase: report.phase,
      is_manual: String(report.isManual),
      error_class: report.errorClass,
      ms_since_last_reached: report.msSinceLastReachedMs !== void 0 ? String(Math.round(report.msSinceLastReachedMs)) : void 0
    }
  };
}

// src/electron-main/telemetry/gateway-reachability-telemetry.ts
function reachabilityReportToTelemetry(report) {
  return {
    level: report.outcome === "ok" ? "info" : "warn",
    metadata: {
      outcome: report.outcome,
      method: report.method,
      latency_ms: String(Math.round(report.latencyMs)),
      base_url_kind: report.baseUrlKind,
      http_status: report.httpStatus !== void 0 ? String(report.httpStatus) : void 0,
      cause: report.causeSummary
    }
  };
}
function dnsDiagnosticReportToTelemetry(report) {
  return {
    cluster: report.cluster,
    trigger: report.trigger,
    diagnosis: report.diagnosis,
    system_exact: report.systemExact,
    independent_exact: report.independentExact,
    independent_wildcard: report.independentWildcard,
    independent_general: report.independentGeneral
  };
}

// src/electron-main/telemetry/rebuild-lifecycle-telemetry.ts
var REBUILD_KINDS = /* @__PURE__ */ new Set(["update", "reset", "recover", "reconnecting"]);
var ESCALATIONS = /* @__PURE__ */ new Set(["taking-longer", "unreachable"]);
var ESCALATION_ACTIONS = /* @__PURE__ */ new Set(["shown", "keep_waiting", "retry"]);
function isFiniteElapsed(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isValidRebuildLifecycleReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  if (typeof report.rebuildKind !== "string" || !REBUILD_KINDS.has(report.rebuildKind) || !isFiniteElapsed(report.elapsedMs)) {
    return false;
  }
  if (report.kind === "escalation") {
    return typeof report.action === "string" && ESCALATION_ACTIONS.has(report.action) && typeof report.escalation === "string" && ESCALATIONS.has(report.escalation);
  }
  if (report.kind === "pending_stall") {
    return typeof report.hasAck === "boolean" && typeof report.streamAttached === "boolean";
  }
  return false;
}
function rebuildLifecycleToTelemetry(report) {
  if (report.kind === "escalation") {
    return {
      event: "escalation",
      // `shown` is the exact user-pain marker (the audit's U2), so it is
      // the alertable edge; the follow-up choices ride info.
      level: report.action === "shown" ? "warn" : "info",
      metadata: {
        action: report.action,
        escalation: report.escalation,
        kind: report.rebuildKind,
        elapsed_ms: String(Math.round(report.elapsedMs))
      }
    };
  }
  return {
    event: "pending_stall",
    level: "warn",
    metadata: {
      kind: report.rebuildKind,
      has_ack: String(report.hasAck),
      stream_attached: String(report.streamAttached),
      elapsed_ms: String(Math.round(report.elapsedMs))
    }
  };
}

// src/electron-main/telemetry/reconciliation-telemetry.ts
var REPLICAS = /* @__PURE__ */ new Set(["roster", "transcript"]);
var RESYNC_OUTCOMES = /* @__PURE__ */ new Set(["covered", "superseded", "abandoned"]);
var RESTORE_OUTCOMES = /* @__PURE__ */ new Set(["dispatched", "retired", "parked", "failed"]);
var RESTORE_PHASES = /* @__PURE__ */ new Set(["queued", "prepared", "dispatching", "accepted-awaiting-echo"]);
var REPLICA_RESYNC_WARN_DURATION_MS = 6e4;
function isFiniteCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isValidReconciliationReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  if (report.kind === "replica_resync") {
    return typeof report.replica === "string" && REPLICAS.has(report.replica) && typeof report.outcome === "string" && RESYNC_OUTCOMES.has(report.outcome) && isFiniteCount(report.attempts) && isFiniteCount(report.durationMs) && typeof report.bufferOverflowed === "boolean" && typeof report.epochChanged === "boolean";
  }
  if (report.kind === "send_journal_restore") {
    return typeof report.outcome === "string" && RESTORE_OUTCOMES.has(report.outcome) && typeof report.phase === "string" && RESTORE_PHASES.has(report.phase) && isFiniteCount(report.ageMs) && isFiniteCount(report.recordCount);
  }
  return false;
}
function reconciliationReportToTelemetry(report) {
  if (report.kind === "replica_resync") {
    const unhealthy = report.outcome === "abandoned" || report.durationMs > REPLICA_RESYNC_WARN_DURATION_MS;
    return {
      event: "replica_resync",
      level: unhealthy ? "warn" : "info",
      metadata: {
        replica: report.replica,
        outcome: report.outcome,
        attempts: String(Math.round(report.attempts)),
        duration_ms: String(Math.round(report.durationMs)),
        buffer_overflowed: String(report.bufferOverflowed),
        epoch_changed: String(report.epochChanged)
      }
    };
  }
  return {
    event: "send_journal_restore",
    // parked never drains without another cue and failed lost the send:
    // both are the SAND-1216 tripwire edges.
    level: report.outcome === "parked" || report.outcome === "failed" ? "warn" : "info",
    metadata: {
      outcome: report.outcome,
      phase: report.phase,
      age_ms: String(Math.round(report.ageMs)),
      record_count: String(Math.round(report.recordCount))
    }
  };
}
function resyncCompletedTelemetry(summary) {
  return {
    level: summary.failedSteps.length > 0 ? "warn" : "info",
    metadata: {
      failed_steps: String(summary.failedSteps.length),
      ...summary.failedSteps.length === 0 ? {} : { failed_step_names: summary.failedSteps.join(",") },
      duration_ms: String(Math.round(summary.durationMs))
    }
  };
}

// src/electron-main/telemetry/recovery-action-telemetry.ts
var VALID_ACTIONS = /* @__PURE__ */ new Set([
  "retry",
  "recover",
  "reset",
  "relaunch"
]);
var BOUNDED_FAILURE_CLASS = /^[a-z0-9_]{1,64}$/i;
var RECOVERY_FUTILITY_WARN_AT = 3;
function isValidRecoveryActionReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.action === "string" && VALID_ACTIONS.has(report.action) && typeof report.failureClass === "string" && BOUNDED_FAILURE_CLASS.test(report.failureClass) && typeof report.consecutiveIdentical === "number" && Number.isInteger(report.consecutiveIdentical) && report.consecutiveIdentical >= 1;
}
function recoveryActionReportToTelemetry(report) {
  return {
    level: report.consecutiveIdentical >= RECOVERY_FUTILITY_WARN_AT ? "warn" : "info",
    metadata: {
      action: report.action,
      failure_class: report.failureClass.toLowerCase(),
      consecutive_identical: String(report.consecutiveIdentical)
    }
  };
}

// src/electron-main/telemetry/transport-stream-telemetry.ts
init_bounded();
init_registry();
var LIFECYCLE_REASONS = {
  "stream-ended": "stream_ended",
  "stall-timeout": "stall_timeout",
  "forced-reconnect": "forced_reconnect"
};
var FAILURE_REASONS = /* @__PURE__ */ new Set([
  "refused",
  "dns",
  "timeout",
  "network",
  "no_storage",
  "access_denied",
  "box_blocked",
  "http_5xx"
]);
var ERRNO_TOKEN = /^[A-Z][A-Z0-9_]*$/;
function errnoFromCauseSummary(cause) {
  const token = cause?.split("/").at(-1);
  return token !== void 0 && ERRNO_TOKEN.test(token) ? brandedErrno(token) : void 0;
}
function gatewayOutcomeError(outcome, detail) {
  const errno = errnoFromCauseSummary(detail.causeSummary);
  switch (outcome) {
    case "refused":
      return SandError.gatewayRefused({ errno });
    case "dns":
      return SandError.gatewayDns({ errno });
    case "timeout":
      return SandError.gatewayTimeout({ errno });
    case "network":
      return SandError.gatewayNetwork({ errno });
    case "no_storage":
      return SandError.boxAccessDenied();
    case "access_denied":
      return SandError.gatewayAccessDenied({ httpStatus: detail.httpStatus });
    case "http_5xx":
      return detail.httpStatus === void 0 ? null : SandError.gatewayHttp5xx({ httpStatus: detail.httpStatus });
    default:
      return null;
  }
}
function streamDownError(reason, cause) {
  if (reason === "stall-timeout") return SandError.streamStalled();
  return gatewayOutcomeError(reason, { causeSummary: cause ?? void 0 });
}
function streamDownTelemetry(payload, streamLifetimeMs) {
  const normalized = LIFECYCLE_REASONS[payload.reason];
  const reason = normalized ?? (FAILURE_REASONS.has(payload.reason) ? payload.reason : "unknown");
  const error6 = streamDownError(payload.reason, payload.cause);
  return {
    level: payload.reason === "stall-timeout" ? "warn" : "info",
    metadata: {
      reason,
      cause: payload.cause ?? void 0,
      generation: String(payload.generation),
      stream_lifetime_ms: streamLifetimeMs === void 0 ? void 0 : String(Math.round(streamLifetimeMs)),
      ...error6 === null ? {} : sandErrorTags(error6)
    }
  };
}
function createTransportStreamTelemetry(deps) {
  let connected = null;
  return {
    onConnected: ({ generation }) => {
      connected = { generation, atMs: deps.monotonicNow() };
    },
    onDown: (payload) => {
      if (payload.generation === 0) return;
      const lifetimeMs = connected !== null && connected.generation === payload.generation ? deps.monotonicNow() - connected.atMs : void 0;
      connected = null;
      const { level, metadata } = streamDownTelemetry(payload, lifetimeMs);
      deps.report(level, metadata);
    }
  };
}

// src/electron-main/coordinator/desktop-connectivity.ts
var import_electron33 = require("electron");
var RECENT_WAKE_WINDOW_MS = 6e4;
function createDesktopConnectivity(deps) {
  let lastResumeAtMs;
  deps.onResume(() => {
    lastResumeAtMs = deps.monotonicNow();
  });
  return {
    isOnline: () => deps.isOnline(),
    recentWake: () => lastResumeAtMs !== void 0 && deps.monotonicNow() - lastResumeAtMs < RECENT_WAKE_WINDOW_MS
  };
}
function createElectronDesktopConnectivity() {
  return createDesktopConnectivity({
    isOnline: () => import_electron33.net.isOnline(),
    onResume: (listener) => {
      import_electron33.powerMonitor.on("resume", listener);
    },
    monotonicNow: () => performance.now()
  });
}
function connectivityStamps(connectivity) {
  return {
    client_online: String(connectivity.isOnline()),
    recent_wake: String(connectivity.recentWake())
  };
}

// src/electron-main/coordinator/coordinator-telemetry.ts
var RECENT_FAILURE_WINDOW_MS = 3e4;
var HEALTHY_COORDINATOR_UPTIME_MS = 3e4;
function createCoordinatorRelaunchBackoff() {
  return createRetryPolicy2({
    name: "sand-coordinator-relaunch",
    initialDelayMs: 250,
    backoffFactor: 2,
    maxDelayMs: 1e4,
    maxAttempts: Number.MAX_SAFE_INTEGER
  });
}
function classifyCoordinatorExitCode(code) {
  switch (code) {
    case 0:
      return "clean";
    case 1:
      return "breach";
    case 2:
      return "bootstrap";
    case null:
      return "signal";
    default:
      return "other";
  }
}
function coordinatorLifecycleTelemetry(event) {
  if (event.outcome === "exited") {
    return {
      level: event.uptimeMs < HEALTHY_COORDINATOR_UPTIME_MS ? "error" : "warn",
      metadata: {
        outcome: "exited",
        exit_code_class: event.exitCodeClass,
        uptime_ms: String(Math.round(event.uptimeMs)),
        relaunch_seq: String(event.relaunchSeq)
      }
    };
  }
  return {
    level: "info",
    metadata: {
      outcome: "relaunched",
      delay_ms: String(Math.round(event.delayMs)),
      relaunch_seq: String(event.relaunchSeq)
    }
  };
}
function createCoordinatorTelemetrySinks(deps) {
  const { getUploader, connectivity } = deps;
  const monotonicNow = deps.monotonicNow ?? (() => performance.now());
  let lastFailure;
  const recentFailure = () => lastFailure !== void 0 && monotonicNow() - lastFailure.atMs < RECENT_FAILURE_WINDOW_MS ? lastFailure.report : void 0;
  const disconnectCause = () => {
    if (deps.isQuitting()) return "user_quit";
    if (!connectivity.isOnline()) return "client_offline";
    if (deps.isRebuildInFlight()) return "host_restarting";
    const failure = recentFailure();
    if (failure === void 0) return "unknown";
    return failure.baseUrlKind === "unknown" ? "backend_unreachable" : "host_unreachable";
  };
  const causeTags = () => {
    const failure = recentFailure();
    const error6 = failure === void 0 ? null : gatewayOutcomeError(failure.outcome, {
      causeSummary: failure.causeSummary,
      httpStatus: failure.httpStatus
    });
    return {
      cause: disconnectCause(),
      ...error6 === null ? {} : sandErrorTags(error6)
    };
  };
  return {
    reportBoxReachability: (report) => {
      if (report.outcome !== "ok") {
        lastFailure = { report, atMs: monotonicNow() };
      }
      const { level, metadata } = reachabilityReportToTelemetry(report);
      getUploader()?.reportBoxReachability(level, {
        ...metadata,
        ...connectivityStamps(connectivity)
      });
    },
    reportBoxDnsDiagnostic: (report) => {
      getUploader()?.reportBoxDnsDiagnostic(dnsDiagnosticReportToTelemetry(report));
    },
    transportStream: createTransportStreamTelemetry({
      monotonicNow,
      report: (level, metadata) => getUploader()?.reportTransportStreamDown(level, {
        ...metadata,
        ...connectivityStamps(connectivity)
      })
    }),
    coordinatorLifecycle: (event) => {
      const { level, metadata } = coordinatorLifecycleTelemetry(event);
      getUploader()?.reportCoordinatorLifecycle(level, metadata);
    },
    recoveryAction: (report) => {
      const { level, metadata } = recoveryActionReportToTelemetry(report);
      getUploader()?.reportRecoveryAction(level, metadata);
    },
    boxMigrationWatch: (report) => {
      const isAlert = report.phase === "watch_exhausted" || report.phase === "dropped" && report.consecutiveFailures >= 5;
      getUploader()?.reportBoxMigrationWatch(isAlert ? "warn" : "info", {
        phase: report.phase,
        error_class: report.errorClass,
        consecutive_failures: String(report.consecutiveFailures)
      });
    },
    rebuildLifecycle: (report) => {
      const { event, level, metadata } = rebuildLifecycleToTelemetry(report);
      if (event === "escalation") {
        getUploader()?.reportBoxRebuildEscalation(level, metadata);
      } else {
        getUploader()?.reportBoxRebuildPendingStall(metadata);
      }
    },
    reconciliation: (report) => {
      const { event, level, metadata } = reconciliationReportToTelemetry(report);
      if (event === "replica_resync") {
        getUploader()?.reportReplicaResync(level, metadata);
      } else {
        getUploader()?.reportSendJournalRestore(level, metadata);
      }
    },
    resyncCompleted: (summary) => {
      const { level, metadata } = resyncCompletedTelemetry(summary);
      getUploader()?.reportResyncCompleted(level, metadata);
    },
    agentsUnreachable: (report) => {
      const { level, metadata } = agentsUnreachableReportToTelemetry(report);
      getUploader()?.reportAgentsUnreachable(level, {
        ...metadata,
        ...connectivityStamps(connectivity),
        ...report.phase === "retry" ? {} : causeTags()
      });
    }
  };
}

// src/electron-main/coordinator/coordinator-runtime.ts
function resolveCoordinatorArtifactPath() {
  const here = (0, import_node_path44.dirname)((0, import_node_url3.fileURLToPath)(__import_meta_url));
  return (0, import_node_path44.join)(here, "..", "node-agent-coordinator", "main.cjs");
}
var COORDINATOR_PORT_REQUEST_CHANNEL = "sand:coordinator-port-request";
var COORDINATOR_PORT_CHANNEL = "sand:coordinator-port";
function fenceStaleGenerations(consumer) {
  let highestGeneration = 0;
  const passes = (generation) => {
    if (generation < highestGeneration) return false;
    highestGeneration = generation;
    return true;
  };
  return {
    ...consumer,
    "transport-connected": (payload) => {
      if (!passes(payload.generation)) return;
      consumer["transport-connected"](payload);
    },
    "transport-down": (payload) => {
      if (!passes(payload.generation)) return;
      consumer["transport-down"](payload);
    }
  };
}
function createCoordinatorRuntime(deps) {
  let disposed = false;
  let current;
  const launchedHandles = /* @__PURE__ */ new Set();
  let disposeCompletion;
  let launchedAtMs = 0;
  let relaunchSeq = 0;
  let fastExitAttempt = 0;
  let pendingRelaunch;
  const cancelPendingRelaunch = () => {
    pendingRelaunch?.dispose();
    pendingRelaunch = void 0;
  };
  let portTransferred = false;
  let requester = null;
  const serveRequester = () => {
    if (requester == null || portTransferred || disposed) return;
    portTransferred = true;
    try {
      requester(current.rendererDataPort);
    } catch (error6) {
      deps.onProblem(`renderer port transfer failed: ${String(error6)}`);
      requester = null;
    }
  };
  const launch = () => {
    const handle = launchCoordinator({
      fork: deps.fork,
      createChannel: deps.createChannel,
      executors: deps.executors,
      // A fresh fence per launch: a restarted coordinator's generations
      // begin at 1 again and must not be swallowed by the old high-water
      // mark. Events from the OLD launch cannot leak here — its control
      // server stops dispatching once its session settles on exit.
      onEvent: fenceStaleGenerations(deps.onEvent),
      onProblem: deps.onProblem,
      processConfig: deps.processConfig,
      artifactPath: deps.artifactPath
    });
    current = handle;
    launchedHandles.add(handle);
    portTransferred = false;
    launchedAtMs = deps.monotonicNow();
    try {
      deps.onMainDataPort(handle.mainDataPort);
    } catch (error6) {
      deps.onProblem(`main data port handoff failed: ${String(error6)}`);
    }
    void handle.processExited.then(({ code }) => {
      launchedHandles.delete(handle);
      if (disposed || current !== handle) return;
      const uptimeMs = deps.monotonicNow() - launchedAtMs;
      relaunchSeq += 1;
      fastExitAttempt = uptimeMs < HEALTHY_COORDINATOR_UPTIME_MS ? fastExitAttempt + 1 : 1;
      deps.onLifecycle({
        outcome: "exited",
        exitCodeClass: classifyCoordinatorExitCode(code),
        uptimeMs,
        relaunchSeq
      });
      deps.onProblem(`coordinator exited (code ${String(code)}); relaunching`);
      const scheduledAtMs = deps.monotonicNow();
      const delay4 = deps.relaunchBackoff.schedule(fastExitAttempt);
      pendingRelaunch = delay4;
      void delay4.elapsed.then(
        () => {
          if (disposed || pendingRelaunch !== delay4) return;
          pendingRelaunch = void 0;
          deps.onLifecycle({
            outcome: "relaunched",
            delayMs: deps.monotonicNow() - scheduledAtMs,
            relaunchSeq
          });
          launch();
          serveRequester();
        },
        () => {
        }
      );
    });
  };
  launch();
  return {
    requestRendererPort(sink2) {
      requester = sink2;
      if (disposed) return;
      if (pendingRelaunch != null) {
        cancelPendingRelaunch();
        launch();
        serveRequester();
        return;
      }
      if (!portTransferred) {
        serveRequester();
        return;
      }
      const previous = current;
      launch();
      previous.dispose();
      serveRequester();
    },
    revokeRendererPortRequest() {
      requester = null;
    },
    restart() {
      if (disposed) return Promise.resolve();
      cancelPendingRelaunch();
      const previous = current;
      launch();
      previous.dispose();
      serveRequester();
      return previous.processExited.then(() => void 0);
    },
    dispose() {
      if (disposeCompletion != null) return disposeCompletion;
      disposed = true;
      cancelPendingRelaunch();
      current.dispose();
      disposeCompletion = Promise.all(
        [...launchedHandles].map((handle) => handle.processExited)
      ).then(() => void 0);
      return disposeCompletion;
    }
  };
}

// src/electron-main/deep-link/deep-link-controller.ts
var SAND_DEEP_LINK_PENDING_MAX = 16;
var SAND_DEEP_LINK_DEDUPE_WINDOW_MS = 2e3;
var HTTPS_CANDIDATE_PREFIX = `${SAND_HTTPS_DEEP_LINK_ORIGIN}${SAND_HTTPS_DEEP_LINK_PATH_PREFIX}`.toLowerCase();
function extractDeepLinkCandidatesFromArgv(argv) {
  const candidates = [];
  for (const arg of argv) {
    const lower = arg.toLowerCase();
    if (lower.startsWith(`${SAND_DEEP_LINK_SCHEME}:`) || lower.startsWith(HTTPS_CANDIDATE_PREFIX)) {
      candidates.push(arg);
    }
  }
  return candidates;
}
function describeRejectedCandidate(raw) {
  if (typeof raw !== "string") return `<non-string:${typeof raw}>`;
  const colonIndex = raw.indexOf(":");
  const scheme = colonIndex > 0 && colonIndex <= 16 ? raw.slice(0, colonIndex) : "<none>";
  return `<scheme=${scheme} length=${raw.length}>`;
}
var SandDeepLinkController = class {
  dispatch;
  focusWindow;
  log;
  now;
  parse;
  isRendererReady = false;
  pending = [];
  recentlyAccepted = /* @__PURE__ */ new Map();
  constructor(options) {
    this.dispatch = options.dispatch;
    this.focusWindow = options.focusWindow;
    this.log = options.log;
    this.now = options.now ?? (() => Date.now());
    this.parse = options.parse ?? parseSandDeepLink;
  }
  // Returns true when the candidate was accepted (dispatched or queued).
  // Invalid candidates are logged and produce NO side effects — no focus, no
  // queue entry, nothing crosses to the renderer.
  handleCandidate(raw, origin) {
    const parsed2 = this.parse(raw);
    if (parsed2 == null) {
      this.log(
        `deep-link: ignored invalid candidate from ${origin}: ${describeRejectedCandidate(raw)}`
      );
      return false;
    }
    if (this.isDuplicate(parsed2.canonicalUrl)) {
      this.log(`deep-link: deduped ${parsed2.canonicalUrl} from ${origin} (already accepted)`);
      return false;
    }
    if (!this.isRendererReady && this.pending.length >= SAND_DEEP_LINK_PENDING_MAX) {
      this.log(`deep-link: dropped ${parsed2.canonicalUrl} from ${origin} (pending queue full)`);
      return false;
    }
    this.recentlyAccepted.set(parsed2.canonicalUrl, this.now());
    this.focusWindow();
    if (this.isRendererReady) {
      this.log(`deep-link: dispatching ${parsed2.canonicalUrl} from ${origin}`);
      this.dispatch(parsed2);
    } else {
      this.log(`deep-link: queued ${parsed2.canonicalUrl} from ${origin} (renderer not ready)`);
      this.pending.push(parsed2);
    }
    return true;
  }
  handleArgv(argv, origin) {
    for (const candidate of extractDeepLinkCandidatesFromArgv(argv)) {
      this.handleCandidate(candidate, origin);
    }
  }
  hasPendingActivation() {
    return this.pending.length > 0;
  }
  // Called by the renderer (over IPC) AFTER its listener is installed, so a
  // flush can never race the subscription. Flushes the queue in arrival order.
  markReady() {
    this.isRendererReady = true;
    if (this.pending.length === 0) return;
    const links = this.pending.splice(0, this.pending.length);
    this.log(`deep-link: renderer ready, flushing ${links.length} pending`);
    for (const parsed2 of links) {
      this.dispatch(parsed2);
    }
  }
  // A main-frame (re)load or window teardown invalidates the renderer's
  // listener; links arriving until the fresh renderer reports ready are
  // queued, not lost. Dedupe records for links already DISPATCHED are dropped
  // too: they went to a document that no longer exists, so re-opening the
  // same link during the reload must count as a fresh activation. Records
  // backing still-queued entries stay, so the queue itself never doubles up.
  markNotReady() {
    this.isRendererReady = false;
    const pendingKeys = new Set(this.pending.map((entry) => entry.canonicalUrl));
    for (const key of this.recentlyAccepted.keys()) {
      if (!pendingKeys.has(key)) {
        this.recentlyAccepted.delete(key);
      }
    }
  }
  isDuplicate(canonicalUrl) {
    const now = this.now();
    for (const [key, acceptedAt] of this.recentlyAccepted) {
      if (now - acceptedAt > SAND_DEEP_LINK_DEDUPE_WINDOW_MS) {
        this.recentlyAccepted.delete(key);
      }
    }
    if (this.pending.some((entry) => entry.canonicalUrl === canonicalUrl)) {
      return true;
    }
    return this.recentlyAccepted.has(canonicalUrl);
  }
};

// src/electron-main/dev/dev-attach-prod-box.ts
var import_node_fs23 = require("node:fs");
var import_node_os13 = require("node:os");
var import_node_path45 = require("node:path");
var ATTACH_PROD_BOX_PREFS_PATH = (0, import_node_path45.join)(
  (0, import_node_os13.homedir)(),
  ".cursor",
  "sand-dev",
  "attach-prod-box.json"
);
var DEFAULT_PREFS = {
  enabled: false,
  updatedAtMs: 0
};
function readAttachProdBoxPrefs() {
  try {
    const raw = (0, import_node_fs23.readFileSync)(ATTACH_PROD_BOX_PREFS_PATH, "utf8");
    const parsed2 = JSON.parse(raw);
    if (parsed2 == null || typeof parsed2 !== "object" || !("enabled" in parsed2) || typeof parsed2.enabled !== "boolean") {
      return DEFAULT_PREFS;
    }
    const updatedAtMs = "updatedAtMs" in parsed2 && typeof parsed2.updatedAtMs === "number" ? parsed2.updatedAtMs : 0;
    return {
      enabled: parsed2.enabled,
      updatedAtMs
    };
  } catch {
    return DEFAULT_PREFS;
  }
}
function writeAttachProdBoxPrefs(enabled) {
  const prefs = {
    enabled,
    updatedAtMs: Date.now()
  };
  (0, import_node_fs23.mkdirSync)((0, import_node_path45.dirname)(ATTACH_PROD_BOX_PREFS_PATH), { recursive: true });
  (0, import_node_fs23.writeFileSync)(ATTACH_PROD_BOX_PREFS_PATH, `${JSON.stringify(prefs, null, 2)}
`, "utf8");
  return prefs;
}
function resolveAttachProdBoxPreferred(env = process.env) {
  const raw = env.SAND_ATTACH_PROD_BOX?.trim();
  if (raw === "1") return true;
  if (raw === "0") return false;
  return readAttachProdBoxPrefs().enabled;
}
function isAttachProdBoxActive(env = process.env) {
  return env.SAND_ATTACH_PROD_BOX === "1";
}
function getAttachProdBoxStatus(env = process.env) {
  const prefs = readAttachProdBoxPrefs();
  return {
    preferred: resolveAttachProdBoxPreferred(env),
    active: isAttachProdBoxActive(env),
    prefsPath: ATTACH_PROD_BOX_PREFS_PATH,
    updatedAtMs: prefs.updatedAtMs
  };
}

// src/electron-main/dev/dev-box-recreate-plane.ts
var import_node_child_process11 = require("node:child_process");
var import_node_crypto15 = require("node:crypto");
var import_promises16 = require("node:fs/promises");
var import_node_http = __toESM(require("node:http"), 1);
var import_node_path46 = __toESM(require("node:path"), 1);
init_dist3();
init_host_paths();
init_async();
init_desktop_edge_failures();

// src/electron-main/dev/dev-controls-gate.ts
function isDevControlsEnabled(options) {
  return !options.isPackaged;
}
var DEFAULT_DEV_CONTROL_PORT = 62150;
function resolveDevControlPort(env = process.env) {
  const port = Number(env.SAND_DEV_CONTROL_PORT);
  return Number.isInteger(port) && port > 0 && port <= 65535 ? port : DEFAULT_DEV_CONTROL_PORT;
}

// src/electron-main/dev/dev-box-recreate-plane.ts
var SandDevBoxRecreateError = class extends Error {
};
var PROD_BOX_IMAGE = "public.ecr.aws/k0i0n2g5/cursorenvironments/universal:sand-box-latest";
function isCloudVm(env) {
  const truthy = (value) => value != null && ["1", "true", "yes", "on"].includes(value.toLowerCase());
  return truthy(env.IS_CLOUD_AGENT) || truthy(env.EVERYSPHERE_DEV_IN_CLOUD) || truthy(env.SAND_DEV_BOX_CGROUPNS_HOST);
}
function isPullableImageReference(image2) {
  const firstSegment = image2.split("/")[0];
  return image2.includes("/") && (firstSegment.includes(".") || firstSegment.includes(":") || firstSegment === "localhost");
}
function resolveDevBoxControlPlaneConfig(env, options = {}) {
  if (!isDevControlsEnabled({ isPackaged: options.isPackaged ?? false })) return null;
  if (env.SAND_DEV_BOX_CONTROL_PLANE === "0") return null;
  const gatewayUrl = env.SAND_HOST_GATEWAY_URL?.trim() ?? "";
  if (gatewayUrl.length === 0) return null;
  let gatewayHost;
  try {
    gatewayHost = new URL(gatewayUrl).hostname;
  } catch {
    return null;
  }
  if (gatewayHost !== "127.0.0.1" && gatewayHost !== "localhost") return null;
  const image2 = env.SAND_BOX_IMAGE ?? (isCloudVm(env) ? PROD_BOX_IMAGE : "sand-box:local");
  return {
    containerName: env.SAND_DEV_BOX_CONTAINER ?? "sand-dev-box",
    image: image2,
    imageIsPullable: isPullableImageReference(image2),
    gatewayUrl,
    // Follows the --user-data-dir / SAND_USER_DATA_DIR override exactly like
    // the dev-box loop's devBoxRoot (scripts/dev-box-docker.mjs) and the
    // dev-controls panel do.
    devBoxRoot: options.devBoxRoot ?? import_node_path46.default.join(getSandRootDir(), "dev-box"),
    dockerSocketPath: env.SAND_DEV_BOX_DOCKER_SOCKET ?? "/var/run/docker.sock"
  };
}
function createPullProgressAggregator() {
  const layers = /* @__PURE__ */ new Map();
  let lastPercent = 0;
  return {
    ingest(event) {
      if (event.status === "Downloading" && event.id != null) {
        const detail = event.progressDetail;
        if (detail?.total != null && detail.total > 0) {
          layers.set(event.id, {
            current: Math.min(detail.current ?? 0, detail.total),
            total: detail.total
          });
        }
      } else if ((event.status === "Download complete" || event.status === "Pull complete") && event.id != null) {
        const layer = layers.get(event.id);
        if (layer != null) layer.current = layer.total;
      } else {
        return null;
      }
      let current = 0;
      let total = 0;
      for (const layer of layers.values()) {
        current += layer.current;
        total += layer.total;
      }
      if (total <= 0) return null;
      const percent = Math.max(1, Math.min(100, Math.floor(current / total * 100)));
      if (percent <= lastPercent) return null;
      lastPercent = percent;
      return percent;
    }
  };
}
var GATEWAY_PROBE_TIMEOUT_MS = 3e3;
var FLUSH_TIMEOUT_MS = 3e4;
var COPY_IN_OUTCOME_TIMEOUT_MS = 9e4;
var COPY_IN_OUTCOME_POLL_MS = 2e3;
function runCommand(command, args, options = {}) {
  return new Promise((resolve14) => {
    const child = (0, import_node_child_process11.spawn)(command, [...args], {
      cwd: options.cwd,
      env: options.env ?? process.env,
      stdio: ["ignore", "pipe", "pipe"]
    });
    let output = "";
    const append = (chunk) => {
      output += chunk.toString();
      if (output.length > 2e5) output = output.slice(output.length - 2e5);
    };
    child.stdout?.on("data", append);
    child.stderr?.on("data", append);
    child.on("error", (error6) => {
      resolve14({ isOk: false, output: `${output}
${String(error6)}`.trim() });
    });
    child.on("close", (code) => {
      resolve14({ isOk: code === 0, output: output.trim() });
    });
  });
}
function createDevBoxRecreateOps(options) {
  const { config: config3, log: log8 } = options;
  const sandDir = import_node_path46.default.resolve(__dirname, "..", "..");
  const devBoxScript = import_node_path46.default.join(sandDir, "scripts", "dev-box-docker.mjs");
  const runDevBoxScript = async (subcommand) => {
    const result = await runCommand(process.execPath, [devBoxScript, subcommand], {
      cwd: sandDir,
      env: { ...process.env, ELECTRON_RUN_AS_NODE: "1" }
    });
    log8(
      `dev-box-docker ${subcommand}: ${result.isOk ? "ok" : "FAILED"}
` + tail(result.output, 2e3)
    );
    return result;
  };
  const readGatewayToken = async () => {
    const fromEnv = process.env.SAND_HOST_GATEWAY_TOKEN?.trim();
    if (fromEnv != null && fromEnv.length > 0) return fromEnv;
    try {
      const parsed2 = JSON.parse(
        await (0, import_promises16.readFile)(import_node_path46.default.join(config3.devBoxRoot, "gateway.json"), "utf8")
      );
      return parsed2.gatewayToken ?? null;
    } catch {
      return null;
    }
  };
  return {
    async probeGateway() {
      try {
        const response = await withTimeout(
          fetch(`${config3.gatewayUrl}/health`),
          GATEWAY_PROBE_TIMEOUT_MS
        );
        if (!response.ok) return { isReachable: false, isBusy: false };
        let isBusy = false;
        try {
          const body = await response.json();
          isBusy = body.isBusy === true;
        } catch (error6) {
          reportDesktopEdgeFailure("dev-box", "health-body", error6);
        }
        return { isReachable: true, isBusy };
      } catch {
        return { isReachable: false, isBusy: false };
      }
    },
    async flushBoxStore() {
      const token = await readGatewayToken();
      if (token == null) return "unavailable";
      try {
        const response = await withTimeout(
          fetch(`${config3.gatewayUrl}/api/snapshotBoxStoreNow`, {
            method: "POST",
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json"
            },
            // includeIdleOnly=true ALSO flushes the idle-only trees (the
            // Chrome profile; the host's snapshotBoxStoreNow contract),
            // matching the backend's pre-recreate flushes — reset destroys
            // the live tree, so the store must carry those too.
            body: JSON.stringify({ includeIdleOnly: true })
          }),
          FLUSH_TIMEOUT_MS
        );
        return response.ok ? "flushed" : "unavailable";
      } catch {
        return "unavailable";
      }
    },
    async isStoreEnabled() {
      try {
        const id = (await (0, import_promises16.readFile)(import_node_path46.default.join(config3.devBoxRoot, "box-store-id"), "utf8")).trim();
        return id.length > 0;
      } catch {
        return false;
      }
    },
    async removeContainer() {
      try {
        await (0, import_promises16.writeFile)(
          import_node_path46.default.join(config3.devBoxRoot, "recreate-intent.json"),
          JSON.stringify({ writtenAtMs: Date.now() })
        );
      } catch (error6) {
        reportDesktopEdgeFailure("dev-box", "recreate-intent", error6);
      }
      const result = await runCommand("docker", ["rm", "-f", config3.containerName]);
      if (!result.isOk && !/no such container/i.test(result.output)) {
        throw new SandDevBoxRecreateError(
          `docker rm -f ${config3.containerName} failed: ${result.output}`
        );
      }
    },
    async imageExists() {
      const result = await runCommand("docker", ["image", "inspect", config3.image]);
      return result.isOk;
    },
    async pullImage(onPercent) {
      if (!config3.imageIsPullable) {
        throw new SandDevBoxRecreateError(
          `box image ${config3.image} is local-only and absent; rebuild it with \`pnpm --filter sand dev:box\` first.`
        );
      }
      log8(`pulling ${config3.image}\u2026`);
      try {
        await pullImageViaEngine(config3, onPercent);
        log8(`pull of ${config3.image} complete.`);
        return;
      } catch (error6) {
        log8(
          `engine pull stream unavailable (${String(error6)}); falling back to \`docker pull\` (no live progress).`
        );
      }
      const result = await runCommand("docker", ["pull", config3.image]);
      if (!result.isOk) {
        throw new SandDevBoxRecreateError(
          `docker pull ${config3.image} failed: ${tail(result.output, 2e3)}`
        );
      }
    },
    async wipeSandData() {
      const result = await runDevBoxScript("wipe-data");
      if (!result.isOk) {
        throw new SandDevBoxRecreateError(`wiping sand-data failed: ${tail(result.output, 2e3)}`);
      }
    },
    async clearStore() {
      const result = await runDevBoxScript("clear-store");
      if (!result.isOk) {
        throw new SandDevBoxRecreateError(
          `clearing the box store failed: ${tail(result.output, 2e3)}`
        );
      }
    },
    async recreateContainer(options2) {
      const result = await runDevBoxScript(
        options2?.hydrateFromStore === true ? "recreate-from-store" : "recreate"
      );
      if (!result.isOk) {
        throw new SandDevBoxRecreateError(
          `recreating the container failed: ${tail(result.output, 2e3)}`
        );
      }
    },
    async hasSandData() {
      try {
        const dataDir = import_node_path46.default.join(config3.devBoxRoot, "sand-data");
        if (!(await (0, import_promises16.stat)(dataDir)).isDirectory()) return false;
        return (await (0, import_promises16.readdir)(dataDir)).length > 0;
      } catch {
        return false;
      }
    },
    async readCopyInOutcome() {
      const deadline = Date.now() + COPY_IN_OUTCOME_TIMEOUT_MS;
      while (Date.now() < deadline) {
        const result = await runCommand("docker", [
          "exec",
          config3.containerName,
          "sh",
          "-c",
          "cat /tmp/sand-copy-in.log 2>/dev/null || true"
        ]);
        if (result.isOk) {
          const matches = [...result.output.matchAll(/\[box-copy-in\] result outcome=(\S+)/g)];
          if (matches.length > 0) return matches[matches.length - 1][1];
        }
        await delay2(COPY_IN_OUTCOME_POLL_MS);
      }
      return null;
    }
  };
}
function pullImageViaEngine(config3, onPercent) {
  const [imageName, tag = "latest"] = splitImageReference(config3.image);
  return new Promise((resolve14, reject3) => {
    const request3 = import_node_http.default.request(
      {
        socketPath: config3.dockerSocketPath,
        method: "POST",
        path: `/images/create?fromImage=${encodeURIComponent(imageName)}&tag=${encodeURIComponent(tag)}`,
        headers: { "Content-Type": "application/json" }
      },
      (response) => {
        if (response.statusCode !== 200) {
          response.resume();
          reject3(new Error(`engine pull returned HTTP ${response.statusCode}`));
          return;
        }
        const aggregator = createPullProgressAggregator();
        let buffered3 = "";
        let failure = null;
        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          buffered3 += chunk;
          const lines2 = buffered3.split("\n");
          buffered3 = lines2.pop() ?? "";
          for (const line of lines2) {
            if (line.trim().length === 0) continue;
            let event;
            try {
              event = JSON.parse(line);
            } catch (error6) {
              reportDesktopEdgeFailure("dev-box", "pull-progress-line", error6);
              continue;
            }
            if (typeof event.error === "string" && event.error.length > 0) {
              failure = new Error(event.error);
              continue;
            }
            const percent = aggregator.ingest(event);
            if (percent != null) onPercent(percent);
          }
        });
        response.on("end", () => {
          if (failure != null) {
            reject3(failure);
            return;
          }
          onPercent(100);
          resolve14();
        });
        response.on("error", reject3);
      }
    );
    request3.on("error", reject3);
    request3.end();
  });
}
function splitImageReference(image2) {
  const lastColon = image2.lastIndexOf(":");
  if (lastColon > image2.lastIndexOf("/")) {
    return [image2.slice(0, lastColon), image2.slice(lastColon + 1)];
  }
  return [image2, void 0];
}
function tail(text, maxLength) {
  return text.length <= maxLength ? text : text.slice(text.length - maxLength);
}
function actionFailureMessage(action, reason) {
  return `Couldn't ${action} the computer (${reason}). It is unchanged.`;
}
var DevBoxRecreatePlane = class {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  isRecreateInFlight = false;
  // Reset/update the LOCAL dev box through real container lifecycle ops,
  // mirroring RecreateSandBox's contract: ack `started` with a trackable
  // operation id, run the work detached, and report progress + the terminal
  // through the migration event plane. preserveData=true is the product
  // Update (the durable store is flushed and the mounted data tree carries
  // across the recreate); preserveData=false is the full wipe (store + data),
  // matching the backend's reset tail.
  async recreate({
    preserveData,
    force = false
  }) {
    const action = preserveData ? "update" : "reset";
    if (this.isRecreateInFlight) {
      throw new SandDevBoxRecreateError(
        actionFailureMessage(action, "another recreate is in flight")
      );
    }
    this.isRecreateInFlight = true;
    if (preserveData && !force) {
      try {
        const gateway = await this.deps.ops.probeGateway();
        if (gateway.isBusy) {
          throw new SandDevBoxRecreateError(actionFailureMessage(action, "an agent is working"));
        }
      } catch (error6) {
        this.isRecreateInFlight = false;
        throw error6;
      }
    }
    const operationId = { value: (0, import_node_crypto15.randomUUID)() };
    if (preserveData) {
      this.runDetached(operationId, action, async (emit) => {
        emit("backing-up", "flushing the durable box store");
        const flush2 = await this.deps.ops.flushBoxStore();
        if (flush2 !== "flushed") {
          this.deps.log("store flush unavailable; the mounted sand-data tree is the carrier.");
        }
        emit("creating", "refreshing the box image");
        await this.ensureImage();
        emit("creating", "swapping in a fresh container");
        await this.deps.ops.removeContainer();
        await this.deps.ops.recreateContainer();
        emit("moving", "verifying the preserved data tree and the new gateway");
        if (!await this.deps.ops.hasSandData()) {
          throw new SandDevBoxRecreateError("sand-data is missing after the recreate");
        }
        const gateway = await this.deps.ops.probeGateway();
        if (!gateway.isReachable) {
          throw new SandDevBoxRecreateError("the recreated container's gateway did not come up");
        }
      });
      return { status: "started", operationId };
    }
    this.runDetached(operationId, action, async (emit) => {
      await this.ensureImage();
      emit("cleaning-up", "tearing down the old container");
      await this.deps.ops.removeContainer();
      emit("wiping", "wiping sand-data and the durable box store");
      await this.deps.ops.wipeSandData();
      await this.deps.ops.clearStore();
      emit("creating", "booting a fresh container");
      await this.deps.ops.recreateContainer();
    });
    return { status: "started", operationId };
  }
  // Recover the dev box like the backend's force recreate: best-effort flush,
  // kill the container (the live tree dies with it, as a pod's would), boot a
  // fresh one on the current image, and let the boot copy-in hydrate from the
  // durable store — with the same default-deny completion gate: only an
  // affirmative `hydrated` copy-in outcome publishes done.
  async forceRecreate() {
    if (this.isRecreateInFlight) {
      return {
        status: "rejected",
        reason: actionFailureMessage("reset", "another recreate is in flight")
      };
    }
    this.isRecreateInFlight = true;
    const operationId = { value: (0, import_node_crypto15.randomUUID)() };
    let storeEnabled;
    try {
      storeEnabled = await this.deps.ops.isStoreEnabled();
    } catch (error6) {
      this.isRecreateInFlight = false;
      throw error6;
    }
    this.runDetached(operationId, "reset", async (emit) => {
      await this.ensureImage();
      const flush2 = await this.deps.ops.flushBoxStore();
      if (flush2 !== "flushed") {
        this.deps.log(
          "pre-reset flush unavailable (box unreachable); restoring from the last snapshot."
        );
      }
      emit("cleaning-up", "tearing down the old container and its live data");
      await this.deps.ops.removeContainer();
      await this.deps.ops.wipeSandData();
      emit("creating", "booting a fresh container from the durable store");
      await this.deps.ops.recreateContainer({
        hydrateFromStore: storeEnabled
      });
      if (storeEnabled) {
        const outcome = await this.deps.ops.readCopyInOutcome();
        if (outcome !== "hydrated") {
          throw new SandDevBoxRecreateError(
            `restore incomplete: boot copy-in outcome=${outcome ?? "unknown"}`
          );
        }
      } else {
        this.deps.log("box store disabled (SAND_DEV_BOX_NO_STORE); skipping the copy-in gate.");
      }
    });
    return { status: "started", operationId };
  }
  // Ensure the image the recreate boots from, mirroring prod's move-to-latest:
  // a registry-served image is always pulled (a real freshness check — instant
  // when current, a full download with live percent when the local copy is
  // absent or stale); the locally built sand-box:local has no registry, so it
  // is only pulled — which throws with the rebuild instruction — when missing.
  // Runs BEFORE teardown in every flow (make-before-break: a failed pull
  // leaves the old box serving), with the pull's real percent forwarded live
  // over dev-box-pull-progress.
  async ensureImage() {
    if (this.deps.imageIsPullable || !await this.deps.ops.imageExists()) {
      await this.deps.ops.pullImage((percent) => this.deps.emitPullProgress(percent));
    }
  }
  runDetached(operationId, action, work) {
    this.isRecreateInFlight = true;
    const emit = (phase, detail) => {
      this.deps.log(`${action} ${operationId.value.slice(0, 8)}: ${phase} \u2014 ${detail}`);
      this.deps.emitMigration({ operationId, phase, detail });
    };
    void (async () => {
      try {
        await work(emit);
        emit("done", "");
      } catch (error6) {
        emit("failed", error6 instanceof Error ? error6.message : String(error6));
      } finally {
        this.isRecreateInFlight = false;
      }
    })();
  }
};
function wrapRemoteHostConnectorWithDevBoxPlane(base, deps) {
  const config3 = resolveDevBoxControlPlaneConfig(deps.env ?? process.env, {
    isPackaged: deps.isPackaged
  });
  if (config3 == null) return base;
  if (base.recreate != null || base.forceRecreate != null) return base;
  const plane = new DevBoxRecreatePlane({
    ops: deps.ops ?? createDevBoxRecreateOps({ config: config3, log: deps.log }),
    imageIsPullable: config3.imageIsPullable,
    emitMigration: deps.emitMigration,
    emitPullProgress: deps.emitPullProgress,
    log: deps.log
  });
  deps.log(
    `dev box recreate/reset control plane armed (container ${config3.containerName}, image ${config3.image}).`
  );
  return {
    connect: () => base.connect(),
    // Forward the base's optional capabilities explicitly: every
    // RemoteHostConnector member is optional, so a hand-built literal that
    // omitted one would silently strip it with no type error.
    issueLocalExecDaemonCredential: base.issueLocalExecDaemonCredential?.bind(base),
    recreate: (args) => plane.recreate(args),
    forceRecreate: () => plane.forceRecreate()
  };
}

// src/electron-main/dev/dev-capability.ts
var SAND_DEV_CAPABILITY_ENV = "SAND_DEV_CAPABILITY";
var SAND_DEV_PRELOAD_FILENAME = "preload-sand-dev.cjs";
var SAND_PRIMARY_PRELOAD_FILENAME = "preload.cjs";
function resolveSandMainWindowPreload({
  isPackaged,
  env = process.env
}) {
  if (!isPackaged && env[SAND_DEV_CAPABILITY_ENV] === "1") {
    return SAND_DEV_PRELOAD_FILENAME;
  }
  return SAND_PRIMARY_PRELOAD_FILENAME;
}

// src/electron-main/dev/dev-gateway-offline.ts
function createDevGatewayOfflineControl(applyToCoordinator) {
  let induced = false;
  let chain = Promise.resolve();
  const serialize = (operation) => {
    const run = chain.then(operation);
    chain = Promise.allSettled([run]);
    return run;
  };
  return {
    isInduced: () => induced,
    apply: (next) => serialize(async () => {
      const applied = await applyToCoordinator(next);
      induced = applied.induced;
      return applied;
    }),
    reapplyAfterCoordinatorLaunch: () => serialize(async () => {
      if (!induced) return { induced };
      try {
        induced = (await applyToCoordinator(true)).induced;
      } catch {
        induced = false;
      }
      return { induced };
    })
  };
}

// src/electron-main/dev/dev-wiring.ts
init_scheduling();
init_errors2();

// src/electron-main/dev/dev-control-server.ts
var import_node_http2 = __toESM(require("node:http"), 1);

// src/electron-main/dev/dev-network-latency.ts
var SIMULATED_GATEWAY_LATENCY_MAX_MS = 1e4;
var simulatedLatencyMs = 0;
function getSimulatedGatewayLatencyMs() {
  return simulatedLatencyMs;
}
function setSimulatedGatewayLatencyMs(ms2) {
  simulatedLatencyMs = Number.isFinite(ms2) && ms2 > 0 ? Math.min(Math.floor(ms2), SIMULATED_GATEWAY_LATENCY_MAX_MS) : 0;
  return simulatedLatencyMs;
}

// src/electron-main/dev/dev-control-server.ts
function startDevControlServer(deps) {
  const port = resolveDevControlPort();
  const server = import_node_http2.default.createServer((req, res) => {
    if (req.method === "GET" && req.url != null && req.url.startsWith("/network-latency")) {
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ ms: getSimulatedGatewayLatencyMs() }));
      return;
    }
    if (req.method === "GET" && req.url === "/gateway-offline") {
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ induced: deps.isGatewayOfflineInduced() }));
      return;
    }
    if (req.method === "GET" && req.url === "/theme") {
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(deps.themeController.getState()));
      return;
    }
    if ((req.method === "GET" || req.method === "POST") && req.url === "/skip-onboarding") {
      deps.skipOnboarding();
      res.writeHead(204).end();
      return;
    }
    if (req.method !== "POST") {
      res.writeHead(405).end();
      return;
    }
    if (req.url != null && req.url.startsWith("/network-latency")) {
      const raw = Number(new URL(req.url, "http://127.0.0.1").searchParams.get("ms"));
      const applied = setSimulatedGatewayLatencyMs(raw);
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify({ ms: applied }));
      return;
    }
    if (req.url != null && req.url.startsWith("/gateway-offline")) {
      const induced = new URL(req.url, "http://127.0.0.1").searchParams.get("induced") === "1";
      deps.applyGatewayOffline(induced).then(
        (applied) => res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(applied)),
        (error6) => res.writeHead(500, { "content-type": "application/json" }).end(
          JSON.stringify({
            error: error6 instanceof Error ? error6.message : String(error6)
          })
        )
      );
      return;
    }
    if (req.url != null && req.url.startsWith("/theme")) {
      const preference = new URL(req.url, "http://127.0.0.1").searchParams.get("preference");
      if (!isSandThemePreference(preference)) {
        res.writeHead(400, { "content-type": "application/json" }).end(JSON.stringify({ error: `not a theme preference: ${String(preference)}` }));
        return;
      }
      res.writeHead(200, { "content-type": "application/json" }).end(JSON.stringify(deps.themeController.setPreference(preference)));
      return;
    }
    if (req.url === "/reload") {
      deps.reloadMainWindow();
      res.writeHead(204).end();
      return;
    }
    if (req.url === "/restart" && deps.restartExitCode != null) {
      res.writeHead(204).end();
      deps.exitForDevRestart(deps.restartExitCode);
      return;
    }
    if (req.url === "/box-rebuild-start") {
      deps.emitDevBoxRebuild();
      res.writeHead(204).end();
      return;
    }
    if (req.url != null && req.url.startsWith("/widget-gallery")) {
      const isOn = new URL(req.url, "http://127.0.0.1").searchParams.get("on") === "1";
      deps.broadcast("sand:dev-widget-gallery", { isOn });
      res.writeHead(204).end();
      return;
    }
    if (req.url === "/restart-onboarding") {
      deps.restartOnboarding();
      res.writeHead(204).end();
      return;
    }
    res.writeHead(404).end();
  });
  server.on("error", (error6) => deps.onBindError(port, error6));
  server.listen(port, "127.0.0.1");
}

// src/electron-main/dev/dev-wiring.ts
async function maybeDevLoginFromEnv(service) {
  const tier = process.env.SAND_DEV_LOGIN;
  const email4 = process.env.SAND_DEV_LOGIN_EMAIL;
  const requested = tier != null && tier.length > 0 || email4 != null && email4.length > 0;
  if (!requested) return;
  try {
    const status = await service.devLogin({ tier, email: email4 });
    const who = status.kind === "logged-in" && status.email != null ? ` as ${status.email}` : "";
    console.log(`[sand] dev-login: ${status.kind}${who}`);
  } catch (error6) {
    console.error(`[sand] dev-login failed: ${errorMessage(error6)}`);
  }
}
function parseRestartExitCode(raw) {
  if (raw == null || raw.length === 0) return void 0;
  const parsed2 = Number.parseInt(raw, 10);
  return Number.isFinite(parsed2) ? parsed2 : void 0;
}
function createDevRestartExit(exitApp) {
  const devRestartExitBoundary = createTaskBoundaryPolicy2({
    name: "dev-restart-exit"
  });
  return (restartExitCode) => {
    void devRestartExitBoundary.settled().then(() => exitApp(restartExitCode));
  };
}
function registerDevWiring(deps) {
  const { ipcMain: ipcMain7, skipOnboarding, exitForDevRestart: exitForDevRestart2 } = deps;
  if (!deps.isPackaged && process.env[SAND_DEV_CAPABILITY_ENV] === "1") {
    ipcMain7.handle("sand:dev-skip-onboarding", () => {
      skipOnboarding();
    });
    ipcMain7.handle("sand:dev-agents-list", async () => {
      return await deps.legs.listAgents();
    });
    ipcMain7.handle(
      "sand:dev-agents-create",
      async (_event, request3) => {
        return await deps.legs.createAgent({
          name: request3.name,
          description: request3.description,
          origin: "dev"
        });
      }
    );
    ipcMain7.handle(
      "sand:dev-agents-delete-many",
      async (_event, request3) => {
        return await deps.legs.deleteAgents({ ids: request3.ids });
      }
    );
    ipcMain7.handle("sand:dev-conversation-outline-get", async (_event, request3) => {
      return await deps.legs.getConversationOutline({
        id: request3.id
      });
    });
    ipcMain7.handle("sand:dev-subagents-get", async (_event, request3) => {
      return await deps.legs.getSubagents({ id: request3.id });
    });
  }
  if (!deps.isPackaged) {
    ipcMain7.handle("sand:attach-prod-box-status", () => getAttachProdBoxStatus());
    ipcMain7.handle(
      "sand:attach-prod-box-set-enabled",
      (_event, request3) => {
        writeAttachProdBoxPrefs(request3.enabled === true);
        const status = getAttachProdBoxStatus();
        const restartExitCode2 = parseRestartExitCode(process.env.SAND_RESTART_EXIT_CODE);
        if (request3.isRestartMainApp !== false && restartExitCode2 != null) {
          exitForDevRestart2(restartExitCode2);
        }
        return status;
      }
    );
  }
  const restartExitCode = parseRestartExitCode(process.env.SAND_RESTART_EXIT_CODE);
  if (restartExitCode != null) {
    ipcMain7.handle("sand:dev-restart", () => {
      exitForDevRestart2(restartExitCode);
    });
  }
  if (!deps.isPackaged) {
    startDevControlServer({
      restartExitCode,
      reloadMainWindow: deps.reloadMainWindow,
      isGatewayOfflineInduced: deps.isGatewayOfflineInduced,
      applyGatewayOffline: deps.applyGatewayOffline,
      skipOnboarding,
      restartOnboarding: () => {
        deps.clearHasSeenOnboarding();
        deps.emitForceOnboarding();
      },
      themeController: deps.themeController,
      broadcast: deps.broadcast,
      emitDevBoxRebuild: deps.emitDevBoxRebuild,
      exitForDevRestart: exitForDevRestart2,
      onBindError: (port, error6) => console.warn(`[sand] dev control server failed to bind :${port}:`, error6)
    });
  }
}

// src/electron-main/devtools-gate.ts
function createDevToolsMembershipResolver(deps) {
  let latestAttempt = 0;
  const refresh = async () => {
    deps.setMembership("pending");
    const attempt = ++latestAttempt;
    try {
      const status = await deps.getStatus();
      if (attempt !== latestAttempt) return;
      deps.setMembership(
        status.kind === "logged-in" && status.isAnysphereUser === true ? "allowed" : "denied"
      );
    } catch (error6) {
      if (attempt !== latestAttempt) return;
      deps.setMembership("denied");
      deps.onError(error6);
    }
  };
  return { refresh };
}
function createDevToolsGate(options) {
  let membership = "pending";
  const listeners = /* @__PURE__ */ new Set();
  const isAllowed = () => options.isDevBuild || membership === "allowed";
  const shouldCloseOpenDevTools = () => !options.isDevBuild && membership === "denied";
  const setMembership = (next) => {
    if (membership === next) return;
    const wasAllowed = isAllowed();
    const couldClose = shouldCloseOpenDevTools();
    membership = next;
    if (wasAllowed === isAllowed() && couldClose === shouldCloseOpenDevTools()) return;
    for (const listener of listeners) listener();
  };
  const subscribe2 = (listener) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  return { isAllowed, shouldCloseOpenDevTools, setMembership, subscribe: subscribe2 };
}

// src/electron-main/downloads/download-path.ts
var import_node_path47 = require("node:path");
function resolveDefaultDownloadDir(params) {
  const configured2 = params.configuredDir?.trim();
  if (configured2 != null && configured2.length > 0 && (0, import_node_path47.isAbsolute)(configured2)) {
    return configured2;
  }
  return params.osDownloadsDir;
}
function resolveDefaultDownloadPath(params) {
  return (0, import_node_path47.join)(
    resolveDefaultDownloadDir({
      configuredDir: params.configuredDir,
      osDownloadsDir: params.osDownloadsDir
    }),
    // `basename` keeps a suggested name from steering the save out of the dir.
    (0, import_node_path47.basename)(params.fileName)
  );
}
function resolveSuggestedDownloadName(params) {
  const sourceName = (0, import_node_path47.basename)(params.sourcePath);
  const fallback2 = sourceName.length > 0 && sourceName !== "." && sourceName !== ".." ? sourceName : "download";
  if (typeof params.suggestedName !== "string") return fallback2;
  const candidate = (0, import_node_path47.basename)(params.suggestedName.trim());
  if (candidate.length === 0 || candidate === "." || candidate === "..") {
    return fallback2;
  }
  const sourceExtension = (0, import_node_path47.extname)(sourceName).toLowerCase();
  const candidateExtension = (0, import_node_path47.extname)(candidate).toLowerCase();
  if (candidateExtension === sourceExtension) return candidate;
  if (sourceExtension === ".bin" && candidateExtension.length === 0) {
    return candidate;
  }
  return fallback2;
}

// src/electron-main/experiments/experiments-ipc.ts
function registerExperimentsIpc(deps) {
  deps.ipcMain.on("sand:experiments-snapshot-sync", (event) => {
    const service = deps.getExperimentService();
    if (service == null) {
      event.returnValue = null;
      return;
    }
    event.returnValue = service.getSnapshot();
  });
}

// src/electron-main/experiments/experiments-runtime.ts
init_desktop_edge_failures();
function createExperimentsRuntime(deps) {
  let experimentService;
  async function ensureExperimentService2() {
    if (experimentService != null) return experimentService;
    const { SandExperimentService: SandExperimentService2 } = await Promise.resolve().then(() => (init_cursor_experiments(), cursor_experiments_exports));
    const authService = await deps.ensureCursorAuthService();
    const service = new SandExperimentService2({
      getAccessToken: (options) => authService.getValidAccessToken(options),
      getMachineId: deps.getMachineId,
      getCacheDir: deps.getCacheDir,
      // The 30s poll cadence, and an unconditional feature-flag menu for a build
      // running from source. SAND_PACKAGED is set from app.isPackaged before any
      // service starts, so this process and the host never disagree about
      // dev-ness. On a packaged build the menu comes from the team read below.
      isDevBuild: deps.isDevBuild
    });
    experimentService = service;
    let lastPushedOverridesKey = null;
    service.subscribe((snapshot) => {
      deps.emitSnapshotChanged(snapshot);
      const overrides = service.getFeatureFlagOverridesRecord();
      const key = JSON.stringify(Object.entries(overrides).sort());
      if (key === lastPushedOverridesKey) return;
      void deps.pushFeatureFlagOverrides(overrides).then((result) => {
        if (result == null) return;
        lastPushedOverridesKey = key;
        deps.emitSnapshotChanged(service.getSnapshot());
      });
    });
    const resolveAnysphereMembership = async () => {
      try {
        const status = await authService.getStatus();
        service.setIsAnysphereUser(status.kind === "logged-in" && status.isAnysphereUser === true);
      } catch (error6) {
        reportDesktopEdgeFailure("cursor-auth", "anysphere-membership", error6);
      }
    };
    authService.subscribe(() => {
      service.handleAuthChange();
      void resolveAnysphereMembership();
    });
    service.start();
    void resolveAnysphereMembership();
    return service;
  }
  return {
    ensureExperimentService: ensureExperimentService2,
    getExperimentService: () => experimentService,
    dispose: () => {
      void experimentService?.dispose();
      experimentService = void 0;
    }
  };
}

// src/electron-main/feedback/feedback-report.ts
init_scheduling();
init_feedback();
init_cursor_inference();
init_cursor_token();
init_sentry2();
var feedbackRequestDeadline = createDeadlinePolicy2({
  name: "sand-feedback-submit",
  timeoutMs: 15e3
});
var UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function boundedSentryEventIds(deps) {
  const ids = (deps.recentSentryEventIds ?? recentSandSentryEventIds)();
  return ids.filter((id) => typeof id === "string" && SAND_FEEDBACK_SENTRY_EVENT_ID_PATTERN.test(id)).slice(0, SAND_FEEDBACK_SENTRY_EVENT_ID_MAX_COUNT);
}
function feedbackSubmitArgsOf(value) {
  if (typeof value !== "object" || value == null || !("message" in value)) return null;
  if (typeof value.message !== "string") return null;
  const message = value.message.trim();
  if (message.length === 0 || message.length > SAND_FEEDBACK_MESSAGE_MAX_CHARS) return null;
  if (!("accountSlot" in value) || typeof value.accountSlot !== "string") return null;
  const accountSlot = value.accountSlot.trim();
  if (accountSlot.length === 0 || accountSlot.length > SAND_FEEDBACK_ACCOUNT_SLOT_MAX_CHARS) {
    return null;
  }
  if (!("submissionId" in value) || typeof value.submissionId !== "string" || !UUID_PATTERN.test(value.submissionId)) {
    return null;
  }
  const submissionId = value.submissionId;
  if (!("conversationId" in value) || value.conversationId === void 0) {
    return { accountSlot, message, submissionId };
  }
  if (typeof value.conversationId !== "string") return null;
  const conversationId = value.conversationId.trim();
  if (conversationId.length === 0) return { accountSlot, message, submissionId };
  if (conversationId.length > SAND_FEEDBACK_CONVERSATION_ID_MAX_CHARS) return null;
  return { accountSlot, message, conversationId, submissionId };
}
async function submitFeedbackReport(deps, payload) {
  const feedback = feedbackSubmitArgsOf(payload);
  if (feedback == null) return { ok: false, code: "invalid-feedback" };
  const submitTimeSentryEventIds = boundedSentryEventIds(deps);
  const backendUrl = getConfiguredBackendUrl();
  let accessToken;
  try {
    accessToken = await deps.getAccessToken({ backendUrl });
  } catch {
    return { ok: false, code: "not-signed-in" };
  }
  const accessTokenPayload = parseJwtPayload(accessToken);
  const accountSlot = accessTokenPayload?.sub ?? accessTokenPayload?.email;
  if (accountSlot !== feedback.accountSlot) {
    return { ok: false, code: "not-signed-in" };
  }
  try {
    const headers = new Headers({
      "content-type": "application/json",
      authorization: `Bearer ${accessToken}`,
      "x-cursor-checksum": createCursorChecksum(await deps.getMachineId()),
      ...getSandBackendClientHeaders()
    });
    const fetchImpl = deps.fetchImpl ?? fetch;
    const response = await feedbackRequestDeadline.run(async (signal) => {
      return await fetchImpl(new URL("/sand/feedback", backendUrl), {
        method: "POST",
        headers,
        body: JSON.stringify({
          message: feedback.message,
          submissionId: feedback.submissionId,
          appVersion: deps.appVersion,
          platform: deps.platform,
          osVersion: deps.osVersion,
          conversationId: feedback.conversationId,
          sentryEventIds: submitTimeSentryEventIds
        }),
        signal
      });
    });
    if (response.status === 400) return { ok: false, code: "invalid-feedback" };
    if (response.status === 402) return { ok: false, code: "subscription-required" };
    if (response.status === 403) return { ok: false, code: "access-denied" };
    if (response.status === 429) return { ok: false, code: "rate-limited" };
    if (!response.ok) {
      return { ok: false, code: "unavailable" };
    }
    return { ok: true };
  } catch {
    return { ok: false, code: "unavailable" };
  }
}

// src/electron-main/window-shortcuts.ts
function classifyWindowShortcut(input, platform2) {
  if (input.type !== "keyDown") return null;
  const key = input.key.toLowerCase();
  if (key === "f11") return "fullscreen";
  const isMac = platform2 === "darwin";
  if (isMac && input.meta && input.control && key === "f") return "fullscreen";
  if (key === "f12") return "toggledevtools";
  if (isMac && input.meta && input.alt && key === "i") return "toggledevtools";
  if (!isMac && input.control && input.shift && !input.alt && !input.meta && key === "i") {
    return "toggledevtools";
  }
  const mod = isMac ? input.meta : input.control;
  if (!mod || input.alt) return null;
  if (key === "r" && !input.shift) return "reload";
  if (key === "q") return "quit";
  return null;
}

// src/electron-main/host-window-chords.ts
var ZOOM_FACTOR_MIN = 0.5;
var ZOOM_FACTOR_MAX = 3;
var ZOOM_FACTOR_STEP = 0.1;
function classifyZoomInput(input) {
  if (input.type !== "keyDown") return null;
  const mod = process.platform === "darwin" ? input.meta : input.control;
  if (!mod || input.alt) return null;
  switch (input.key) {
    case "=":
    case "+":
      return "in";
    case "-":
      return "out";
    case "0":
      return "reset";
    default:
      return null;
  }
}
function createHostWindowChords(deps) {
  function applyHostZoom2(direction) {
    const contents = deps.getMainWindow()?.webContents;
    if (contents == null || contents.isDestroyed()) return;
    let factor = 1;
    if (direction !== "reset") {
      const delta = direction === "in" ? ZOOM_FACTOR_STEP : -ZOOM_FACTOR_STEP;
      const next = Math.min(
        ZOOM_FACTOR_MAX,
        Math.max(ZOOM_FACTOR_MIN, contents.getZoomFactor() + delta)
      );
      factor = Math.round(next * 100) / 100;
    }
    contents.setZoomFactor(factor);
    deps.emitZoomFactorChanged(contents.getZoomFactor());
  }
  function applyWindowShortcut2(shortcut) {
    switch (shortcut) {
      case "reload": {
        const contents = deps.getMainWindow()?.webContents;
        if (contents != null && !contents.isDestroyed()) contents.reload();
        return;
      }
      case "fullscreen": {
        const window2 = deps.getMainWindow();
        if (window2 == null || window2.isDestroyed()) return;
        window2.setFullScreen(!window2.isFullScreen());
        return;
      }
      case "toggledevtools": {
        if (!deps.canUseDevTools()) return;
        const contents = deps.getMainWindow()?.webContents;
        if (contents != null) {
          toggleHostDevTools(contents, {
            useWindowControlsOverlay: process.platform === "win32"
          });
        }
        return;
      }
      case "quit":
        deps.quitApp();
        return;
    }
  }
  function enforceDevToolsGate() {
    if (!deps.shouldCloseOpenDevTools()) return;
    const contents = deps.getMainWindow()?.webContents;
    if (contents == null || contents.isDestroyed()) return;
    if (contents.isDevToolsOpened()) contents.closeDevTools();
  }
  function attachChordForwarding2(contents) {
    contents.on("before-input-event", (event, input) => {
      const direction = classifyZoomInput(input);
      if (direction != null) {
        event.preventDefault();
        applyHostZoom2(direction);
        return;
      }
      const shortcut = classifyWindowShortcut(input, process.platform);
      if (shortcut != null) {
        event.preventDefault();
        applyWindowShortcut2(shortcut);
      }
    });
  }
  function routeHostInput2(input) {
    const direction = classifyZoomInput(input);
    if (direction != null) {
      applyHostZoom2(direction);
      return true;
    }
    const shortcut = classifyWindowShortcut(input, process.platform);
    if (shortcut != null) {
      applyWindowShortcut2(shortcut);
      return true;
    }
    return false;
  }
  return {
    applyHostZoom: applyHostZoom2,
    applyWindowShortcut: applyWindowShortcut2,
    attachChordForwarding: attachChordForwarding2,
    enforceDevToolsGate,
    routeHostInput: routeHostInput2
  };
}

// src/electron-main/main-edge-wiring.ts
var import_electron34 = require("electron");

// src/shared/rpc/main.ts
var mainRpcContract = declareRpcContract("main", "events");
var MAIN_METHOD_TABLE = {
  openExternal: { args: "object" },
  submitFeedback: { args: "object" },
  getDesktopEnvironment: { args: "none" },
  getWindowState: { args: "none" },
  minimizeWindow: { args: "none" },
  toggleMaximizeWindow: { args: "none" },
  closeWindow: { args: "none" },
  resizeWindowWidth: { args: "object" },
  setTitleBarOverlayTone: { args: "object" },
  getThemeState: { args: "none" },
  setThemePreference: { args: "object" },
  getEgressTunnelEnabled: { args: "none" },
  setEgressTunnelEnabled: { args: "object" },
  getEgressTunnelStatus: { args: "none" },
  getWebauthnProxyEnabled: { args: "none" },
  setWebauthnProxyEnabled: { args: "object" },
  getUpdateStatus: { args: "none" },
  checkForUpdates: { args: "none" },
  setUpdateTrack: { args: "object" },
  quitAndInstallUpdate: { args: "none" },
  setAutoUpdateWhenIdleOptIn: { args: "object" },
  getBoxMigrationStatus: { args: "none" },
  markDeepLinksReady: { args: "none" },
  getOnboardingSeen: { args: "none" },
  setOnboardingSeen: { args: "object" },
  getTimeZone: { args: "none" },
  setTimeZoneOverride: { args: "object" },
  getAutoReviewInstructions: { args: "none" },
  setAutoReviewInstructions: { args: "object" },
  getLocalToolPermission: { args: "none" },
  getLocalToolPermissionCeiling: { args: "none" },
  setLocalToolPermission: { args: "object" },
  recordLocalToolApproval: { args: "object" },
  clearLocalToolApprovals: { args: "none" },
  getSidebarCollapsed: { args: "none" },
  setSidebarCollapsed: { args: "object" },
  pickAvatarSource: { args: "none" },
  pickAvatarFile: { args: "none" },
  generateAgentAvatarImage: { args: "object" },
  resolveAttachmentMedia: { args: "object" },
  readAttachmentText: { args: "object" },
  readAttachmentBytes: { args: "object" },
  stageAttachmentBytes: { args: "object" },
  downloadAttachment: { args: "object" },
  commitStagedAttachments: { args: "object" },
  discardStagedAttachment: { args: "object" },
  forceRecreateComputer: { args: "none" },
  updateComputer: { args: "object" },
  forceReconnectGateway: { args: "none" },
  getExperimentsSnapshot: { args: "none" },
  applyFeatureFlagOverride: { args: "object" },
  refreshFeatureFlags: { args: "none" },
  startRpcTraceWindow: { args: "none" },
  getAgentDefaultModel: { args: "none" },
  setAgentDefaultModel: { args: "object" },
  getComputerUseModel: { args: "none" },
  setComputerUseModel: { args: "object" },
  getHostPinnedAgents: { args: "none" },
  setHostPinnedAgents: { args: "object" },
  getHostSidebarSections: { args: "none" },
  setHostSidebarSections: { args: "object" },
  getAvailableModels: { args: "none" },
  transcribeAudio: { args: "object" },
  getCursorAuthStatus: { args: "none" },
  loginCursor: { args: "none" },
  cancelCursorLogin: { args: "none" },
  logoutCursor: { args: "none" },
  updateCursorAccountName: { args: "object" },
  getCursorAvatar: { args: "none" },
  getCursorWeeklyUsage: { args: "none" },
  getCursorUsageSummary: { args: "none" },
  getCursorPrReviewPreferences: { args: "none" },
  getCursorPrivacyModeEnabled: { args: "none" },
  getSandAccess: { args: "none" },
  getSandAccessFresh: { args: "none" },
  invokeCursorDashboardAction: { args: "object" },
  cancelCursorSandTrial: { args: "none" },
  reportAgentLoad: { args: "object" },
  reportAccessBlocked: { args: "object" },
  reportAgentsUnreachable: { args: "object" },
  reportRecoveryAction: { args: "object" },
  reportRebuildLifecycle: { args: "object" },
  reportReconciliation: { args: "object" },
  reportBoxVisibility: { args: "object" },
  reportSendLatency: { args: "object" },
  reportSendAck: { args: "object" },
  reportReactionAck: { args: "object" },
  reportRenderTtfr: { args: "object" },
  reportRenderStream: { args: "object" },
  reportVncSession: { args: "object" },
  reportVncLiveness: { args: "object" },
  reportOpenComputer: { args: "object" },
  reportUpdatePrompt: { args: "object" },
  reportSigninGate: { args: "object" },
  reportOnboardingStep: { args: "object" },
  reportClientFailure: { args: "object" },
  openCloudAgent: { args: "object" },
  getLinkMetadata: { args: "object" },
  listSecrets: { args: "none" },
  revealSecret: { args: "object" },
  upsertSecrets: { args: "object" },
  removeSecrets: { args: "object" },
  getMcpState: { args: "none" },
  getEffectivePlugins: { args: "none" },
  getMcpCatalog: { args: "none" },
  getMcpTeamPopularity: { args: "none" },
  getMcpPluginLogo: { args: "object" },
  installEntry: { args: "object" },
  updatePluginInstall: { args: "object" },
  removeMcpServer: { args: "object" },
  uninstallPlugin: { args: "object" },
  authenticateMcpServer: { args: "object" },
  renameMcpAccount: { args: "object" },
  removeMcpAccount: { args: "object" },
  setMcpCustomInstructions: { args: "object" },
  listMcpServerTools: { args: "object" },
  toggleMcpToolDisabled: { args: "object" }
};

// src/electron-main/main-edge.ts
init_sand_agent_model();
init_invariant();
init_async();
init_timezone();
init_desktop_edge_failures();
function createMainEdgeTrust() {
  return {
    appWindow: {
      kind: "require",
      test: (sender) => sender.isAppWindowTopFrame,
      denial: "The main edge is only accessible from the Sand app window's top frame."
    }
  };
}
var family = edgeFamily();
var MAIN_EDGE_UNSERVED = "main/unserved-method";
var MAIN_EDGE_UPDATE_UNAVAILABLE = "main/update-unavailable";
var MAIN_EDGE_THEME_UNAVAILABLE = "main/theme-unavailable";
var MAIN_EDGE_EGRESS_TUNNEL_UNAVAILABLE = "main/egress-tunnel-unavailable";
var unserved = () => {
  throw new EdgeCallFailure({
    code: MAIN_EDGE_UNSERVED,
    detail: "This method still rides its hand-wired preload channel."
  });
};
function requireUpdateService(deps) {
  const service = deps.readLiveUpdateService();
  if (service == null) {
    throw new EdgeCallFailure({
      code: MAIN_EDGE_UPDATE_UNAVAILABLE,
      detail: "The update service is not running."
    });
  }
  return service;
}
function requireThemeController(deps) {
  const controller = deps.readThemeController();
  if (controller == null) {
    throw new EdgeCallFailure({
      code: MAIN_EDGE_THEME_UNAVAILABLE,
      detail: "The theme controller is not running."
    });
  }
  return controller;
}
function requireEgressTunnelController(deps) {
  const controller = deps.readEgressTunnelController();
  if (controller == null) {
    throw new EdgeCallFailure({
      code: MAIN_EDGE_EGRESS_TUNNEL_UNAVAILABLE,
      detail: "The egress tunnel controller is not running."
    });
  }
  return controller;
}
var SandHostSettingsUnreachableError = class extends Error {
};
async function requireBoxSettingsEcho(deps, field, value, label) {
  const echo = await deps.syncHostSettingsToBox({ [field]: value });
  if (echo == null) {
    throw new SandHostSettingsUnreachableError(`Couldn't reach the computer to save ${label}.`);
  }
  return echo[field] ?? null;
}
function getComputerUseModelForDisplay(deps) {
  return resolveComputerUseModelSelection({
    storedModel: deps.agentPrefsStore.getComputerUseModel(),
    overrideModel: deps.getComputerUseModelOverride()
  }) ?? null;
}
function createMainEdgeHandlers(deps) {
  return {
    ...family("appWindow", {
      getUpdateStatus: () => requireUpdateService(deps).getStatus(),
      checkForUpdates: () => requireUpdateService(deps).checkForUpdates({ trigger: "explicit" }),
      setUpdateTrack: ({ track }) => {
        const service = requireUpdateService(deps);
        if (track === null) return service.setTrackOverride(null);
        if (!isSandUpdateTrack(track)) return service.getStatus();
        return service.setTrackOverride(track);
      },
      quitAndInstallUpdate: () => {
        requireUpdateService(deps).quitAndInstall();
      },
      setAutoUpdateWhenIdleOptIn: ({ enabled }) => requireUpdateService(deps).setAutoUpdateWhenIdleOptIn(enabled === true)
    }),
    // Settings → Agent → Timezone. The zone is auto-detected from this machine
    // (never hand-entered); the override is the user's explicit choice, which
    // wins everywhere the agent resolves the user's zone. Both live in the
    // desktop's settings.json (source of truth) and are mirrored to the in-box
    // host: immediately on change here, and on every (re)connect by the
    // transport-connected resync chain.
    ...family("appWindow", {
      getTimeZone: () => ({
        detectedTimeZone: detectTimeZone() ?? null,
        overrideTimeZone: deps.settingsStore.getUserTimeZoneOverride() ?? null
      }),
      setTimeZoneOverride: ({ timeZone }) => {
        if (timeZone === null) {
          deps.settingsStore.setUserTimeZoneOverride(void 0);
        } else if (typeof timeZone === "string" && isValidIanaTimeZone(timeZone)) {
          deps.settingsStore.setUserTimeZoneOverride(timeZone);
        }
        const detectedZone = detectTimeZone();
        void deps.syncHostSettingsToBox({
          ...detectedZone != null ? { userTimeZone: detectedZone } : {},
          userTimeZoneOverride: deps.settingsStore.getUserTimeZoneOverride() ?? ""
        });
        return {
          detectedTimeZone: detectTimeZone() ?? null,
          overrideTimeZone: deps.settingsStore.getUserTimeZoneOverride() ?? null
        };
      },
      getAutoReviewInstructions: () => deps.settingsStore.getAutoReviewInstructions(),
      setAutoReviewInstructions: async ({ instructions }) => {
        const normalized = normalizeSandAutoReviewInstructions(instructions);
        deps.settingsStore.setAutoReviewInstructions(normalized);
        try {
          await deps.syncHostSettingsToBox({ autoReviewInstructions: normalized });
        } catch (error6) {
          reportDesktopEdgeFailure("host-settings", "auto-review", error6);
        }
        return deps.settingsStore.getAutoReviewInstructions();
      },
      getLocalToolPermission: () => deps.settingsStore.getLocalToolPermission(),
      getLocalToolPermissionCeiling: () => deps.settingsStore.getLocalToolPermissionCeiling() ?? null,
      setLocalToolPermission: async (request3) => {
        deps.settingsStore.setLocalToolPermission(
          normalizeSandLocalToolPermission(request3.permission)
        );
        for (let attempt = 0; attempt < 3; attempt++) {
          const permission = deps.settingsStore.getLocalToolPermission();
          try {
            const applied = await deps.syncHostSettingsToBox({
              localToolPermission: permission
            });
            if (applied?.localToolPermission === permission) break;
          } catch (error6) {
            reportDesktopEdgeFailure("host-settings", "local-tool-retry", error6);
          }
          await delay2(250 * (attempt + 1));
        }
        return deps.settingsStore.getLocalToolPermission();
      },
      recordLocalToolApproval: async ({ approvalId, action, target }) => {
        invariant(
          typeof approvalId === "string" && approvalId.length > 0 && isSandLocalToolAction(action) && typeof target === "string",
          "A local-tool approval needs its request id and action."
        );
        await deps.recordLocalToolApproval({
          id: approvalId,
          action,
          target
        });
      },
      clearLocalToolApprovals: async () => {
        await deps.clearLocalToolApprovals().catch((error6) => reportDesktopEdgeFailure("local-tool-approvals", "clear", error6));
      }
    }),
    ...family("appWindow", {
      getThemeState: () => requireThemeController(deps).getState(),
      setThemePreference: ({ preference }) => {
        const controller = requireThemeController(deps);
        if (!isSandThemePreference(preference)) {
          return controller.getState();
        }
        return controller.setPreference(preference);
      }
    }),
    ...family("appWindow", {
      getAgentDefaultModel: async () => {
        const settings = await deps.readHostSettingsFromBox();
        deps.agentPrefsStore.setAgentDefaultModel(settings.agentDefaultModel);
        return settings.agentDefaultModel ?? null;
      },
      setAgentDefaultModel: async ({ model }) => {
        const parsed2 = sandAgentDefaultModelSchema.safeParse(model);
        if (!parsed2.success) {
          return deps.agentPrefsStore.getAgentDefaultModel() ?? null;
        }
        const echo = await deps.syncHostSettingsToBox({ agentDefaultModel: parsed2.data });
        if (echo == null) {
          throw new SandHostSettingsUnreachableError(
            "Couldn't reach the computer to save the default model."
          );
        }
        deps.agentPrefsStore.setAgentDefaultModel(echo.agentDefaultModel);
        return echo.agentDefaultModel ?? null;
      },
      getComputerUseModel: () => getComputerUseModelForDisplay(deps),
      setComputerUseModel: ({ model }) => {
        const parsed2 = sandComputerUseModelSchema.nullable().safeParse(model);
        if (parsed2.success) {
          deps.agentPrefsStore.setComputerUseModel(parsed2.data ?? void 0);
          void deps.syncHostSettingsToBox({
            computerUseModel: deps.agentPrefsStore.getComputerUseModel() ?? null
          });
        }
        return getComputerUseModelForDisplay(deps);
      },
      getHostPinnedAgents: async () => {
        const settings = await deps.readHostSettingsFromBox();
        return settings.pinnedAgentIds ?? null;
      },
      setHostPinnedAgents: ({ pinnedAgentIds }) => requireBoxSettingsEcho(deps, "pinnedAgentIds", pinnedAgentIds, "pinned agents"),
      getHostSidebarSections: async () => {
        const settings = await deps.readHostSettingsFromBox();
        return settings.sidebarSections ?? null;
      },
      setHostSidebarSections: ({ sections }) => requireBoxSettingsEcho(deps, "sidebarSections", sections, "sidebar sections"),
      getAvailableModels: () => deps.fetchAvailableModels()
    }),
    ...family("appWindow", {
      getEgressTunnelEnabled: () => deps.boxToggleStore.getEgressTunnelEnabled(),
      setEgressTunnelEnabled: ({ enabled: rawEnabled }) => {
        const controller = requireEgressTunnelController(deps);
        const enabled = rawEnabled === true;
        deps.boxToggleStore.setEgressTunnelEnabled(enabled);
        controller.setEnabled(enabled);
        deps.emitEgressTunnelChanged(enabled);
        return enabled;
      },
      getEgressTunnelStatus: () => requireEgressTunnelController(deps).getStatus(),
      getWebauthnProxyEnabled: () => deps.boxToggleStore.getWebauthnProxyEnabled(),
      setWebauthnProxyEnabled: async ({ enabled: rawEnabled }) => {
        const enabled = rawEnabled === true;
        deps.boxToggleStore.setWebauthnProxyEnabled(enabled);
        deps.emitWebauthnProxyChanged(enabled);
        const mirrored = sandWebauthnProxyMirroredEnablement(enabled, deps.platform);
        for (let attempt = 0; attempt < 3; attempt++) {
          const applied = await deps.syncHostSettingsToBox({
            webauthnProxyEnabled: mirrored
          });
          if (applied?.webauthnProxyEnabled === mirrored) break;
          await delay2(250 * (attempt + 1));
        }
        return deps.boxToggleStore.getWebauthnProxyEnabled();
      }
    }),
    ...family("appWindow", {
      getOnboardingSeen: async () => await deps.onboardingSeen.reconcile() === true,
      setOnboardingSeen: ({ seen }) => {
        if (typeof seen !== "boolean") return;
        void deps.onboardingSeen.apply(seen);
      }
    }),
    ...family("appWindow", {
      openExternal: ({ url: url3 }) => deps.shell.openExternalUrl(url3),
      openCloudAgent: async ({ bcId: rawBcId }) => {
        const bcId = typeof rawBcId === "string" ? rawBcId.trim() : "";
        if (bcId.length === 0) return;
        const baseUrl = process.env.SAND_CURSOR_WEBSITE_URL?.trim() || process.env.CURSOR_WEBSITE_URL?.trim() || "https://cursor.com";
        const webUrl = new URL(`/agents/${encodeURIComponent(bcId)}`, baseUrl).toString();
        await deps.shell.openInSystemBrowser(webUrl);
      },
      submitFeedback: (request3) => deps.shell.submitFeedback(request3),
      markDeepLinksReady: () => {
        deps.shell.markDeepLinksReady();
      }
    }),
    ...family("appWindow", {
      getBoxMigrationStatus: () => deps.boxRecovery.readBoxMigrationStatus(),
      // Manual recovery for the sidebar's "Can't reach your computer" Retry. This
      // rebuilds the gateway stream; it does not recreate the healthy box.
      forceReconnectGateway: () => {
        deps.boxRecovery.restartCoordinator();
      },
      forceRecreateComputer: () => {
        return deps.boxRecovery.forceRecreateComputer();
      },
      updateComputer: async ({ id, force: rawForce }) => {
        invariant(typeof id === "string", "A computer update names the agent by its string id.");
        const force = rawForce === true;
        const recreate = await deps.boxRecovery.recreateComputer({
          preserveData: true,
          force
        });
        if (recreate.status !== "dev-fallback") return recreate;
        await deps.boxRecovery.updateForeverBox({ id, force });
        return { status: "dev-fallback-finished" };
      }
    }),
    ...family("appWindow", {
      getWindowState: () => deps.windowChrome.getWindowState(),
      minimizeWindow: () => {
        deps.windowChrome.minimize();
      },
      toggleMaximizeWindow: () => {
        deps.windowChrome.toggleMaximize();
      },
      closeWindow: () => {
        deps.windowChrome.close();
      },
      setTitleBarOverlayTone: ({ isOverlayTone }) => {
        deps.windowChrome.setTitleBarOverlayTone(isOverlayTone === true);
      },
      resizeWindowWidth: ({ deltaWidth }) => {
        if (typeof deltaWidth !== "number" || !Number.isFinite(deltaWidth) || deltaWidth === 0) {
          return 0;
        }
        return deps.windowChrome.resizeWidth(deltaWidth);
      }
    }),
    ...family("appWindow", {
      pickAvatarSource: () => deps.avatarImages.pickSource(),
      pickAvatarFile: () => deps.avatarImages.pickFile(),
      generateAgentAvatarImage: ({ description }) => deps.avatarImages.generateImage(description)
    }),
    ...family("appWindow", {
      resolveAttachmentMedia: ({ source }) => deps.attachments.resolveMedia(source),
      readAttachmentText: ({ path: path19 }) => deps.attachments.readText(path19),
      readAttachmentBytes: ({ path: path19, maxBytes }) => deps.attachments.readBytes(path19, maxBytes),
      stageAttachmentBytes: ({ filename, bytes }) => deps.attachments.stageBytes(filename, bytes),
      downloadAttachment: ({ path: path19, suggestedName }) => deps.attachments.download(path19, suggestedName),
      commitStagedAttachments: ({ paths, filenames }) => deps.attachments.commitStaged(paths, filenames),
      discardStagedAttachment: ({ path: path19 }) => deps.attachments.discardStaged(path19),
      getLinkMetadata: ({ url: url3 }) => deps.attachments.getLinkMetadata(url3)
    }),
    ...family("appWindow", {
      getCursorAuthStatus: () => deps.cursorAccount.getAuthStatus(),
      loginCursor: () => deps.cursorAccount.login(),
      cancelCursorLogin: () => deps.cursorAccount.cancelLogin(),
      logoutCursor: () => deps.cursorAccount.logout(),
      updateCursorAccountName: ({ name }) => deps.cursorAccount.updateAccountName(name),
      getCursorAvatar: () => deps.cursorAccount.getAvatar(),
      getCursorWeeklyUsage: () => deps.cursorAccount.getWeeklyUsage(),
      getCursorUsageSummary: () => deps.cursorAccount.getUsageSummary(),
      getCursorPrReviewPreferences: () => deps.cursorAccount.getPrReviewPreferences(),
      getCursorPrivacyModeEnabled: () => deps.cursorAccount.getPrivacyModeEnabled(),
      getSandAccess: () => deps.cursorAccount.getSandAccess(),
      getSandAccessFresh: () => deps.cursorAccount.getSandAccessFresh(),
      invokeCursorDashboardAction: (request3) => deps.cursorAccount.invokeDashboardAction(request3),
      cancelCursorSandTrial: () => deps.cursorAccount.cancelTrial(),
      transcribeAudio: async (request3) => {
        let audio;
        if (request3.audio instanceof Uint8Array) {
          audio = request3.audio;
        } else if (request3.audio instanceof ArrayBuffer) {
          audio = new Uint8Array(request3.audio);
        }
        invariant(
          audio != null && audio.length > 0,
          "transcribeAudio requires non-empty audio bytes."
        );
        const mimeType = typeof request3.mimeType === "string" && request3.mimeType.length > 0 ? request3.mimeType : "audio/webm";
        const language = typeof request3.language === "string" && request3.language.length > 0 ? request3.language : void 0;
        const manager = await deps.ensureTranscriptionManager();
        return await manager.transcribe({ audio, mimeType, language });
      }
    }),
    ...family("appWindow", {
      getExperimentsSnapshot: async () => {
        const service = await deps.experiments.ensureService();
        return service.getSnapshot();
      },
      applyFeatureFlagOverride: async ({ command }) => {
        const service = await deps.experiments.ensureService();
        service.applyFeatureFlagOverrideCommand(command);
      },
      refreshFeatureFlags: async () => {
        const service = await deps.experiments.ensureService();
        await service.refreshNow();
      },
      startRpcTraceWindow: async () => {
        const service = await deps.experiments.ensureService();
        if (service.getSnapshot().featureFlags == null) return false;
        if (deps.experiments.isTelemetryDisabled()) return false;
        return deps.experiments.startRpcTraceWindow();
      }
    }),
    ...family("appWindow", {
      getDesktopEnvironment: unserved,
      getSidebarCollapsed: unserved,
      setSidebarCollapsed: unserved,
      reportAgentLoad: unserved,
      reportAccessBlocked: unserved,
      reportAgentsUnreachable: unserved,
      reportRecoveryAction: unserved,
      reportRebuildLifecycle: unserved,
      reportReconciliation: unserved,
      reportBoxVisibility: unserved,
      reportSendLatency: unserved,
      reportSendAck: unserved,
      reportReactionAck: unserved,
      reportRenderTtfr: unserved,
      reportRenderStream: unserved,
      reportVncSession: unserved,
      reportVncLiveness: unserved,
      reportOpenComputer: unserved,
      reportUpdatePrompt: unserved,
      reportSigninGate: unserved,
      reportOnboardingStep: unserved,
      reportClientFailure: unserved,
      listSecrets: unserved,
      revealSecret: unserved,
      upsertSecrets: unserved,
      removeSecrets: unserved,
      getMcpState: unserved,
      getEffectivePlugins: unserved,
      getMcpCatalog: unserved,
      getMcpTeamPopularity: unserved,
      getMcpPluginLogo: unserved,
      installEntry: unserved,
      updatePluginInstall: unserved,
      removeMcpServer: unserved,
      uninstallPlugin: unserved,
      authenticateMcpServer: unserved,
      renameMcpAccount: unserved,
      removeMcpAccount: unserved,
      setMcpCustomInstructions: unserved,
      listMcpServerTools: unserved,
      toggleMcpToolDisabled: unserved
    })
  };
}

// src/electron-main/main-edge-wiring.ts
function mainEdgeTransport(deps) {
  return {
    handle: (channel3, run) => {
      import_electron34.ipcMain.handle(channel3, (event, payload) => {
        const contents = deps.getTrustedContents();
        return run(
          {
            isAppWindowTopFrame: contents != null && event.sender === contents && event.senderFrame === contents.mainFrame
          },
          payload
        );
      });
    },
    removeHandler: (channel3) => {
      import_electron34.ipcMain.removeHandler(channel3);
    },
    broadcast: (channel3, payload) => {
      deps.broadcast(channel3, payload);
    }
  };
}
function serveMainEdge(deps) {
  return serveEdge(mainRpcContract, MAIN_METHOD_TABLE, {
    transport: mainEdgeTransport(deps),
    trust: createMainEdgeTrust(),
    handlers: createMainEdgeHandlers(deps)
  });
}

// src/electron-main/mcp/mcp-desktop.ts
var import_electron35 = require("electron");
init_external_url_policy();
init_mcp6();
init_mcp_diagnostics();
function createDesktopMcpOAuthLoopbackFactory(deps) {
  return async () => {
    const [{ createSandMcpOAuthLoopback: createSandMcpOAuthLoopback2 }, { createDashboardSandBackendMcpExec: createDashboardSandBackendMcpExec2 }] = await Promise.all([
      Promise.resolve().then(() => (init_mcp_oauth_loopback(), mcp_oauth_loopback_exports)),
      Promise.resolve().then(() => (init_backend_mcp_exec(), backend_mcp_exec_exports))
    ]);
    const backendMcpExec = createDashboardSandBackendMcpExec2({
      getAccessToken: deps.getAccessToken,
      getMachineId: deps.getMachineId
    });
    return createSandMcpOAuthLoopback2({
      completeOAuth: (args) => backendMcpExec.completeOAuth(args),
      log: deps.log,
      ...deps.onConnectorAuth == null ? {} : { onCallback: deps.onConnectorAuth }
    });
  };
}
function registerMcpDesktopIpc(deps) {
  const reportEdgeFailure = (leg, error6) => {
    deps.onEdgeFailure({ leg, errorClass: mcpErrorClassOf(error6) });
  };
  let mcpOAuthLoopback;
  let mcpOAuthLoopbackInit;
  function ensureMcpOAuthLoopback() {
    if (mcpOAuthLoopbackInit == null) {
      mcpOAuthLoopbackInit = (async () => {
        const loopback = await deps.createOAuthLoopback();
        mcpOAuthLoopback = loopback;
        return loopback;
      })();
    }
    return mcpOAuthLoopbackInit;
  }
  async function catchMcpOAuthLoopbackAuthorization(args) {
    if (!args.url.includes("redirect_uri=") || !args.url.includes("state=")) {
      return;
    }
    try {
      const loopback = await ensureMcpOAuthLoopback();
      await loopback.registerPendingAuthFromUrl({
        authorizationUrl: args.url,
        serverName: args.serverName
      });
    } catch (error6) {
      reportEdgeFailure("loopback-catch", error6);
    }
  }
  async function openAllowedExternalUrl(value) {
    const url3 = parseAllowedExternalUrl(value);
    if (url3 == null) return;
    await catchMcpOAuthLoopbackAuthorization({ url: url3 });
    await import_electron35.shell.openExternal(url3);
  }
  async function fillCatalogCacheBeforeRendererReads() {
    try {
      const manager = await deps.getManager();
      await manager.getCatalog(deps.peekAccessToken);
    } catch (error6) {
      reportEdgeFailure("catalog-warm", error6);
    }
  }
  async function refreshHostMcp(completion) {
    try {
      await deps.refreshMcp(completion == null ? {} : { completion });
    } catch (error6) {
      reportEdgeFailure("refresh", error6);
    }
  }
  import_electron35.ipcMain.handle("sand:mcp-list", async () => {
    const manager = await deps.getManager();
    return await manager.listServers();
  });
  import_electron35.ipcMain.handle("sand:mcp-effective-plugins", async () => {
    const manager = await deps.getManager();
    return await manager.listEffectivePlugins();
  });
  import_electron35.ipcMain.handle("sand:mcp-catalog", async () => {
    const manager = await deps.getManager();
    return await manager.getCatalog(deps.peekAccessToken);
  });
  import_electron35.ipcMain.handle("sand:mcp-team-popularity", async () => {
    const popularity = await deps.fetchTeamPopularity();
    return Object.fromEntries(popularity);
  });
  import_electron35.ipcMain.handle(
    "sand:mcp-plugin-logo",
    async (_event, request3) => {
      if (typeof request3.url !== "string") return null;
      const manager = await deps.getManager();
      return await manager.resolvePluginLogo(request3.url);
    }
  );
  import_electron35.ipcMain.handle("sand:mcp-install", async (_event, request3) => {
    const manager = await deps.getManager();
    const state = await manager.installEntry(request3, deps.peekAccessToken);
    void refreshHostMcp();
    return state;
  });
  import_electron35.ipcMain.handle(
    "sand:mcp-update-plugin-install",
    async (_event, request3) => {
      const manager = await deps.getManager();
      const state = await manager.updatePluginInstall(request3, deps.peekAccessToken);
      void refreshHostMcp();
      return state;
    }
  );
  async function syncSettingsAfterRemoval() {
    const accountScope = deps.settings.getMcpCustomInstructionsAccountScope();
    await deps.syncHostSettings({
      ...accountScope != null ? { mcpCustomInstructionsAccountScope: accountScope } : {},
      mcpCustomInstructionsByServerId: deps.settings.getMcpCustomInstructionsByServerId(),
      mcpCustomInstructions: deps.settings.getMcpCustomInstructions(),
      mcpDisabledToolsByServerId: deps.settings.getMcpDisabledToolsByServerId()
    });
  }
  import_electron35.ipcMain.handle("sand:mcp-remove", async (_event, request3) => {
    const manager = await deps.getManager();
    const result = await manager.removeServer(request3.serverId);
    if (result.removed) await syncSettingsAfterRemoval();
    void refreshHostMcp();
    return result;
  });
  import_electron35.ipcMain.handle("sand:mcp-uninstall-plugin", async (_event, request3) => {
    const manager = await deps.getManager();
    const result = await manager.uninstallPlugin(request3.pluginId);
    if (result.removed) await syncSettingsAfterRemoval();
    void refreshHostMcp();
    return result;
  });
  import_electron35.ipcMain.handle(
    "sand:mcp-auth",
    async (_event, request3) => {
      const manager = await deps.getManager();
      const result = await manager.authenticateServer(
        request3.serverId,
        request3.accountKey ?? DEFAULT_MCP_ACCOUNT_KEY,
        request3.trigger === "connector_card" ? "connector_card" : void 0
      );
      const completionObserverWillNotFire = result.status === "already-authenticated";
      if (completionObserverWillNotFire) {
        void refreshHostMcp();
      }
      if (result.status === "started" && result.authorizationUrl != null) {
        await catchMcpOAuthLoopbackAuthorization({
          url: result.authorizationUrl,
          serverName: result.serverName
        });
      }
      return result;
    }
  );
  import_electron35.ipcMain.handle(
    "sand:mcp-rename-account",
    async (_event, request3) => {
      const manager = await deps.getManager();
      const state = await manager.renameAccount({
        serverId: request3.serverId,
        accountKey: request3.accountKey,
        newAccountKey: request3.newAccountKey
      });
      void refreshHostMcp();
      return state;
    }
  );
  import_electron35.ipcMain.handle(
    "sand:mcp-remove-account",
    async (_event, request3) => {
      const manager = await deps.getManager();
      const state = await manager.removeAccount({
        serverId: request3.serverId,
        accountKey: request3.accountKey
      });
      void refreshHostMcp();
      return state;
    }
  );
  import_electron35.ipcMain.handle(
    "sand:mcp-set-instructions",
    async (_event, request3) => {
      const manager = await deps.getManager();
      const state = await manager.setServerCustomInstructions(request3);
      const accountScope = deps.settings.getMcpCustomInstructionsAccountScope();
      const syncedSettings = await deps.syncHostSettings({
        ...accountScope != null ? { mcpCustomInstructionsAccountScope: accountScope } : {},
        mcpCustomInstructionsByServerId: deps.settings.getMcpCustomInstructionsByServerId()
      });
      if (syncedSettings != null && syncedSettings.mcpCustomInstructionsByServerId === void 0) {
        await deps.syncHostSettings({
          mcpCustomInstructions: deps.settings.getMcpCustomInstructions()
        });
      }
      return state;
    }
  );
  import_electron35.ipcMain.handle("sand:mcp-list-server-tools", async (_event, request3) => {
    const manager = await deps.getManager();
    return await manager.listServerTools(request3.serverId);
  });
  import_electron35.ipcMain.handle(
    "sand:mcp-toggle-tool-disabled",
    async (_event, request3) => {
      const manager = await deps.getManager();
      const tools = await manager.toggleMcpToolDisabled(request3);
      for (let attempt = 0; attempt < 3; attempt++) {
        const accountScope = deps.settings.getMcpCustomInstructionsAccountScope();
        const disabledToolsByServerId = deps.settings.getMcpDisabledToolsByServerId();
        const wantDisabled = disabledToolsByServerId[request3.serverId]?.includes(request3.toolName) ?? false;
        try {
          const applied = await deps.syncHostSettings({
            ...accountScope != null ? { mcpCustomInstructionsAccountScope: accountScope } : {},
            mcpDisabledToolsByServerId: disabledToolsByServerId
          });
          const appliedDisabled = applied?.mcpDisabledToolsByServerId?.[request3.serverId]?.includes(request3.toolName) ?? false;
          if (applied != null && appliedDisabled === wantDisabled) break;
        } catch (error6) {
          reportEdgeFailure("toggle-sync", error6);
        }
        await deps.wait(250 * (attempt + 1));
      }
      return tools;
    }
  );
  void fillCatalogCacheBeforeRendererReads();
  return {
    openExternalUrl: openAllowedExternalUrl,
    catchLoopbackAuthorization: catchMcpOAuthLoopbackAuthorization,
    refreshHostMcp,
    disposeLoopback: () => {
      void mcpOAuthLoopback?.dispose();
      mcpOAuthLoopback = void 0;
      mcpOAuthLoopbackInit = void 0;
    }
  };
}

// src/electron-main/mcp/mcp-runtime.ts
init_desktop_edge_failures();

// src/electron-main/mcp/desktop-mcp-manager.ts
init_mcp_diagnostics();
init_desktop_edge_failures();
async function createSandDesktopMcpManager(options) {
  pinMcpDiagnosticsReporter(options.onMcpDiagnostic);
  const { SandMcpManager: SandMcpManager2 } = await Promise.resolve().then(() => (init_mcp_manager(), mcp_manager_exports));
  const {
    backfillUserPluginInstalls: backfillUserPluginInstalls2,
    fetchAccountMcpServers: fetchAccountMcpServers2,
    fetchEffectiveUserPlugins: fetchEffectiveUserPlugins2,
    createAccountMcpWriter: createAccountMcpWriter2
  } = await Promise.resolve().then(() => (init_account_mcp(), account_mcp_exports));
  const { createDashboardSandBackendMcpExec: createDashboardSandBackendMcpExec2 } = await Promise.resolve().then(() => (init_backend_mcp_exec(), backend_mcp_exec_exports));
  const accountMcpDeps = {
    getAccessToken: options.getAccessToken,
    getMachineId: options.getMachineId
  };
  const backendMcpExec = createDashboardSandBackendMcpExec2(accountMcpDeps);
  const manager = new SandMcpManager2({
    settingsStore: options.settingsStore,
    onAccountScopeApplied: options.onAccountScopeApplied,
    accountServersProvider: () => fetchAccountMcpServers2(accountMcpDeps),
    accountMcpWriter: createAccountMcpWriter2(accountMcpDeps),
    effectivePluginsProvider: () => fetchEffectiveUserPlugins2(accountMcpDeps),
    getMachineId: options.getMachineId,
    backendMcpExec,
    onConnectorAuth: options.onConnectorAuth
    // Stdio servers run in the box. The desktop reads status through the
  });
  const { createMcpToolsDiscovery: createMcpToolsDiscovery2 } = await Promise.resolve().then(() => (init_tools_discovery(), tools_discovery_exports));
  const discovery = createMcpToolsDiscovery2(
    {
      definitionSource: manager.definitionSourceView(),
      lastAccountDisplayConfig: () => manager.lastAccountDisplayConfigView(),
      settingsStore: () => manager.settingsStoreView(),
      backendMcpExec
    },
    {
      boxMcpExec: {
        loadServers: async () => {
        },
        listTools: async (serverIdentifiers) => {
          const servers = await options.listBoxMcpServers(serverIdentifiers);
          return servers.map((server) => ({ ...server, tools: [] }));
        },
        executeTool: async (args) => {
          const { McpError: McpError3, McpResult: McpResult2 } = await Promise.resolve().then(() => (init_mcp_exec_pb(), mcp_exec_pb_exports));
          return new McpResult2({
            result: {
              case: "error",
              value: new McpError3({
                error: `MCP tools run on Grok Bot's computer, not the desktop app (tool "${args.name}").`
              })
            }
          });
        }
      }
    }
  );
  manager.setBoxRuntime(discovery);
  let hasKickedInstallBackfill = false;
  const kickInstallBackfillOnce = () => {
    if (hasKickedInstallBackfill) return;
    hasKickedInstallBackfill = true;
    void backfillUserPluginInstalls2(accountMcpDeps).catch(
      (error6) => reportDesktopEdgeFailure("mcp-manager", "install-backfill", error6)
    );
  };
  return {
    listServers: () => {
      kickInstallBackfillOnce();
      return manager.listServers();
    },
    listEffectivePlugins: () => manager.listEffectivePlugins(),
    getCatalog: (getAccessToken) => manager.getCatalog(getAccessToken),
    resolvePluginLogo: (url3) => manager.resolvePluginLogo(url3),
    installEntry: (request3, getAccessToken) => manager.installEntry(request3, getAccessToken),
    updatePluginInstall: (request3, getAccessToken) => manager.updatePluginInstall(request3, getAccessToken),
    removeServer: (serverId) => manager.removeServer(serverId),
    uninstallPlugin: (pluginId) => manager.uninstallPlugin(pluginId),
    authenticateServer: (serverId, accountKey2, trigger) => manager.authenticateServer(serverId, accountKey2, null, false, trigger ?? null),
    renameAccount: (args) => manager.renameAccount(args.serverId, args.accountKey, args.newAccountKey),
    removeAccount: (args) => manager.removeAccount(args.serverId, args.accountKey),
    setServerCustomInstructions: (request3) => manager.setServerCustomInstructions(request3),
    listServerTools: (serverId) => manager.listServerTools(serverId),
    toggleMcpToolDisabled: (request3) => manager.toggleMcpToolDisabled(request3),
    setAuthCompletionObserver: (observer) => manager.setAuthCompletionObserver(observer),
    dispose: () => manager.dispose()
  };
}

// src/electron-main/mcp/mcp-runtime.ts
function createMcpRuntime(deps) {
  let mcpManager;
  async function ensureMcpManager2() {
    if (mcpManager != null) return mcpManager;
    const manager = await createSandDesktopMcpManager({
      settingsStore: deps.settingsStore,
      onAccountScopeApplied: () => void deps.pushBoxSecrets(),
      getAccessToken: async ({ backendUrl }) => {
        const service = await deps.ensureCursorAuthService();
        return await service.getValidAccessToken({ backendUrl });
      },
      getMachineId: deps.getMachineId,
      listBoxMcpServers: deps.listBoxMcpServers,
      onConnectorAuth: (report) => deps.reportConnectorAuth(report),
      onMcpDiagnostic: (failure) => reportDesktopEdgeFailureClass("mcp-manager", failure.leg, failure.errorClass)
    });
    mcpManager = manager;
    void Promise.resolve().then(() => (init_mcp_auth_cleanup(), mcp_auth_cleanup_exports)).then((m2) => m2.cleanupLegacyMcpAuthCredentials(deps.sandRootDir())).catch((error6) => reportDesktopEdgeFailure("mcp-auth-cleanup", "startup-scrub", error6));
    manager.setAuthCompletionObserver((completion) => {
      deps.broadcast("sand:mcp-auth-event", completion);
      deps.refreshHostMcp(completion);
    });
    return manager;
  }
  async function resetMcpManager2() {
    const manager = mcpManager;
    mcpManager = void 0;
    await manager?.dispose();
  }
  return {
    ensureMcpManager: ensureMcpManager2,
    resetMcpManager: resetMcpManager2,
    dispose: () => {
      void mcpManager?.dispose();
      mcpManager = void 0;
    }
  };
}

// src/electron-main/mcp/mcp-team-popularity.ts
init_dashboard_connect();
init_dashboard_pb();
init_cursor_inference();
var REQUEST_TIMEOUT_MS = 12e3;
async function fetchTeamPluginPopularity(getAccessToken, getMachineId) {
  try {
    const client = createSandCursorBackendClient(DashboardService, {
      getAccessToken,
      getMachineId
    });
    const me2 = await client.getMe(new GetMeRequest({}), {
      timeoutMs: REQUEST_TIMEOUT_MS
    });
    if (me2.teamId == null) return /* @__PURE__ */ new Map();
    const response = await client.getTeamPluginPopularity(
      new GetTeamPluginPopularityRequest({ teamId: me2.teamId }),
      { timeoutMs: REQUEST_TIMEOUT_MS }
    );
    const counts = /* @__PURE__ */ new Map();
    for (const entry of response.counts) {
      counts.set(entry.pluginId.toString(), entry.memberInstallCount);
    }
    return counts;
  } catch {
    return /* @__PURE__ */ new Map();
  }
}

// src/electron-main/media/avatar-images.ts
var import_node_fs29 = require("node:fs");
var import_node_path52 = __toESM(require("node:path"), 1);
init_dist();
var import_electron36 = require("electron");
init_external_url_policy();

// src/shared/media/avatar-image.ts
var AVATAR_SOURCE_MAX_BYTES = 25 * 1024 * 1024;
function avatarSourceSizeError(byteLength) {
  return byteLength > AVATAR_SOURCE_MAX_BYTES ? "Choose an image smaller than 25 MB." : null;
}
var AVATAR_EXTENSION_MIME = /* @__PURE__ */ new Map([
  [".png", "image/png"],
  [".jpg", "image/jpeg"],
  [".jpeg", "image/jpeg"],
  [".webp", "image/webp"],
  [".gif", "image/gif"],
  [".bmp", "image/bmp"],
  [".avif", "image/avif"],
  [".svg", "image/svg+xml"]
]);
function avatarMimeHintForExtension(extension2) {
  return AVATAR_EXTENSION_MIME.get(extension2.toLowerCase()) ?? "application/octet-stream";
}

// src/electron-main/media/avatar-images.ts
init_cursor_inference();
var AvatarInputError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "AvatarInputError";
  }
};
function errorClassOf3(error6) {
  if (!(error6 instanceof Error)) return typeof error6;
  if (error6.name.length === 0) return "Error";
  return error6.name;
}
var MAX_AVATAR_DECODE_DIMENSION = 4096;
var AVATAR_CROP_SOURCE_MAX_DIMENSION = 1024;
var IMAGE_MIME_EXTENSIONS = /* @__PURE__ */ new Map([
  ["image/png", "png"],
  ["image/jpeg", "jpg"],
  ["image/jpg", "jpg"],
  ["image/gif", "gif"],
  ["image/webp", "webp"],
  ["image/svg+xml", "svg"],
  ["image/bmp", "bmp"],
  ["image/avif", "avif"]
]);
function extensionForImageMime(mime2) {
  return IMAGE_MIME_EXTENSIONS.get(mime2.toLowerCase()) ?? "png";
}
function decodeImageDataUrl(dataUrl) {
  const comma = dataUrl.indexOf(",");
  if (comma === -1) return null;
  const header = dataUrl.slice("data:".length, comma);
  const payload = dataUrl.slice(comma + 1);
  const isBase64 = header.endsWith(";base64");
  const mime2 = (isBase64 ? header.slice(0, -";base64".length) : header).split(";")[0] || "image/png";
  try {
    const bytes = isBase64 ? Buffer.from(payload, "base64") : Buffer.from(decodeURIComponent(payload), "utf8");
    if (bytes.byteLength === 0) return null;
    return { mime: mime2, bytes };
  } catch {
    return null;
  }
}
function createAvatarImageEdgePort(deps) {
  const { getMainWindow, onEdgeFailure } = deps;
  const reportEdgeFailure = (leg, error6) => {
    onEdgeFailure({ leg, errorClass: errorClassOf3(error6) });
  };
  async function decodeImageBytesWithChromium(sourcePath) {
    const window2 = getMainWindow();
    if (window2 == null || window2.isDestroyed()) return null;
    let bytes;
    try {
      bytes = await import_node_fs29.promises.readFile(sourcePath);
    } catch (error6) {
      reportEdgeFailure("decode-read", error6);
      return null;
    }
    if (bytes.byteLength === 0 || avatarSourceSizeError(bytes.byteLength) != null) {
      return null;
    }
    const mime2 = avatarMimeHintForExtension(import_node_path52.default.extname(sourcePath));
    const dataUrl = `data:${mime2};base64,${bytes.toString("base64")}`;
    let pngDataUrl;
    try {
      pngDataUrl = await window2.webContents.executeJavaScript(
        `(async () => {
        try {
          const image = new Image();
          image.src = ${JSON.stringify(dataUrl)};
          await image.decode();
          const naturalWidth = image.naturalWidth;
          const naturalHeight = image.naturalHeight;
          if (naturalWidth <= 0 || naturalHeight <= 0) return null;
          const scale = Math.min(1, ${MAX_AVATAR_DECODE_DIMENSION} / Math.max(naturalWidth, naturalHeight));
          const width = Math.max(1, Math.round(naturalWidth * scale));
          const height = Math.max(1, Math.round(naturalHeight * scale));
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext("2d");
          if (context == null) return null;
          context.drawImage(image, 0, 0, width, height);
          return canvas.toDataURL("image/png");
        } catch {
          return null;
        }
      })()`,
        true
      );
    } catch (error6) {
      reportEdgeFailure("decode-render", error6);
      return null;
    }
    if (typeof pngDataUrl !== "string") return null;
    const decoded = decodeImageDataUrl(pngDataUrl);
    if (decoded == null) return null;
    const image2 = import_electron36.nativeImage.createFromBuffer(decoded.bytes);
    return image2.isEmpty() ? null : image2;
  }
  async function loadPickedAvatarImage(sourcePath) {
    let original = import_electron36.nativeImage.createFromPath(sourcePath);
    if (original.isEmpty()) {
      const decoded = await decodeImageBytesWithChromium(sourcePath);
      if (decoded != null) original = decoded;
    }
    if (original.isEmpty()) {
      throw new AvatarInputError("Selected file is not a valid image.");
    }
    return original;
  }
  function avatarSourceDataUrl(image2) {
    const { width, height } = image2.getSize();
    const longest = Math.max(width, height);
    const sized = longest > AVATAR_CROP_SOURCE_MAX_DIMENSION ? image2.resize({
      width: Math.max(1, Math.round(width / longest * AVATAR_CROP_SOURCE_MAX_DIMENSION)),
      height: Math.max(1, Math.round(height / longest * AVATAR_CROP_SOURCE_MAX_DIMENSION)),
      quality: "best"
    }) : image2;
    return `data:image/png;base64,${sized.toPNG().toString("base64")}`;
  }
  async function pickAvatarSourceFile() {
    const window2 = getMainWindow();
    const result = await import_electron36.dialog.showOpenDialog(window2 ?? new import_electron36.BrowserWindow({ show: false }), {
      title: "Choose an avatar image",
      properties: ["openFile"],
      filters: [
        {
          name: "Images",
          extensions: ["png", "jpg", "jpeg", "webp", "gif", "bmp"]
        }
      ]
    });
    if (result.canceled || result.filePaths.length === 0) return null;
    const sourcePath = result.filePaths[0];
    if (sourcePath == null) return null;
    const image2 = await loadPickedAvatarImage(sourcePath);
    return {
      dataUrl: avatarSourceDataUrl(image2),
      fileName: import_node_path52.default.basename(sourcePath)
    };
  }
  async function pickAvatarSourceDataUrl() {
    const picked = await pickAvatarSourceFile();
    return picked?.dataUrl ?? null;
  }
  let avatarImageGenerator;
  function ensureAvatarImageGenerator() {
    if (avatarImageGenerator != null) return avatarImageGenerator;
    avatarImageGenerator = createCursorGenerateImageService({
      getAccessToken: (options) => deps.getAccessToken(options),
      getMachineId: () => deps.getMachineId(),
      modelId: process.env.SAND_AGENT_MODEL ?? SAND_DEFAULT_MODEL_ID
    });
    return avatarImageGenerator;
  }
  async function generateAvatarImageDataUrl(description) {
    const generate = ensureAvatarImageGenerator();
    const generated = await generate(
      createContext().with(loggerKey, { log: () => {
      } }),
      description
    );
    const image2 = import_electron36.nativeImage.createFromBuffer(Buffer.from(generated.imageData, "base64"));
    if (image2.isEmpty()) {
      return `data:${generated.mimeType};base64,${generated.imageData}`;
    }
    return avatarSourceDataUrl(image2);
  }
  return {
    pickSource: () => pickAvatarSourceDataUrl(),
    pickFile: () => pickAvatarSourceFile(),
    generateImage: async (description) => {
      if (typeof description !== "string" || description.trim().length === 0) {
        throw new AvatarInputError("Describe the avatar to generate first.");
      }
      return await generateAvatarImageDataUrl(description.trim());
    }
  };
}
function registerImageContextMenu(deps) {
  const { onEdgeFailure } = deps;
  const reportEdgeFailure = (leg, error6) => {
    onEdgeFailure({ leg, errorClass: errorClassOf3(error6) });
  };
  function copyImageFromContextMenu(contents, params) {
    if (params.srcURL.startsWith("data:")) {
      const image2 = import_electron36.nativeImage.createFromDataURL(params.srcURL);
      if (!image2.isEmpty()) {
        import_electron36.clipboard.writeImage(image2);
        return;
      }
    }
    contents.copyImageAt(params.x, params.y);
  }
  async function saveImageFromContextMenu(contents, params) {
    try {
      const srcURL = params.srcURL;
      let mime2;
      let bytes;
      if (srcURL.startsWith("data:")) {
        const decoded = decodeImageDataUrl(srcURL);
        if (decoded == null) return;
        mime2 = decoded.mime;
        bytes = decoded.bytes;
      } else if (isHttpExternalUrl(srcURL)) {
        const response = await contents.session.fetch(srcURL);
        if (!response.ok) return;
        bytes = Buffer.from(await response.arrayBuffer());
        if (bytes.byteLength === 0) return;
        mime2 = response.headers.get("content-type")?.split(";")[0]?.trim() || "image/png";
      } else {
        contents.copyImageAt(params.x, params.y);
        const image2 = import_electron36.clipboard.readImage();
        if (image2.isEmpty()) return;
        bytes = image2.toPNG();
        mime2 = "image/png";
      }
      const extension2 = extensionForImageMime(mime2);
      const win = import_electron36.BrowserWindow.fromWebContents(contents) ?? void 0;
      const options = {
        defaultPath: `image.${extension2}`,
        filters: [
          {
            name: "Images",
            extensions: ["png", "jpg", "jpeg", "gif", "webp", "svg", "bmp", "avif"]
          }
        ]
      };
      const result = win ? await import_electron36.dialog.showSaveDialog(win, options) : await import_electron36.dialog.showSaveDialog(options);
      if (result.canceled || result.filePath == null || result.filePath.length === 0) {
        return;
      }
      await import_node_fs29.promises.writeFile(result.filePath, bytes);
    } catch (error6) {
      reportEdgeFailure("save", error6);
    }
  }
  function buildImageContextMenu(contents, params) {
    const menu = new import_electron36.Menu();
    const sections = [];
    const linkUrl = params.linkURL;
    const hasLink = linkUrl.length > 0;
    const mediaUrl = params.srcURL;
    const hasImage = params.mediaType === "image";
    const selectionText = params.selectionText;
    const hasSelection = selectionText.length > 0;
    const isEditable = params.isEditable;
    const editFlags = params.editFlags;
    if (hasLink) {
      sections.push([
        new import_electron36.MenuItem({
          label: "Open link",
          click: () => void deps.openExternalUrl(linkUrl)
        }),
        new import_electron36.MenuItem({
          label: "Copy link address",
          click: () => import_electron36.clipboard.writeText(linkUrl)
        })
      ]);
    }
    if (hasImage) {
      const imageItems = [
        new import_electron36.MenuItem({
          label: "Copy image",
          click: () => copyImageFromContextMenu(contents, params)
        }),
        new import_electron36.MenuItem({
          label: "Save image\u2026",
          click: () => void saveImageFromContextMenu(contents, params)
        })
      ];
      if (mediaUrl.length > 0) {
        imageItems.push(
          new import_electron36.MenuItem({
            label: "Copy image address",
            click: () => import_electron36.clipboard.writeText(mediaUrl)
          })
        );
      }
      sections.push(imageItems);
    }
    if (isEditable) {
      sections.push([
        new import_electron36.MenuItem({
          label: "Undo",
          accelerator: "CmdOrCtrl+Z",
          enabled: editFlags.canUndo,
          click: () => contents.undo()
        }),
        new import_electron36.MenuItem({
          label: "Redo",
          accelerator: "Shift+CmdOrCtrl+Z",
          enabled: editFlags.canRedo,
          click: () => contents.redo()
        }),
        new import_electron36.MenuItem({
          label: "Cut",
          accelerator: "CmdOrCtrl+X",
          enabled: editFlags.canCut,
          click: () => contents.cut()
        }),
        new import_electron36.MenuItem({
          label: "Copy",
          accelerator: "CmdOrCtrl+C",
          enabled: editFlags.canCopy,
          click: () => contents.copy()
        }),
        new import_electron36.MenuItem({
          label: "Paste",
          accelerator: "CmdOrCtrl+V",
          enabled: editFlags.canPaste,
          click: () => contents.paste()
        }),
        new import_electron36.MenuItem({
          label: "Select All",
          accelerator: "CmdOrCtrl+A",
          enabled: editFlags.canSelectAll,
          click: () => contents.selectAll()
        })
      ]);
    } else if (hasSelection) {
      sections.push([
        new import_electron36.MenuItem({
          label: "Copy",
          accelerator: "CmdOrCtrl+C",
          click: () => contents.copy()
        })
      ]);
    }
    for (let i = 0; i < sections.length; i++) {
      if (i > 0) menu.append(new import_electron36.MenuItem({ type: "separator" }));
      for (const item of sections[i]) menu.append(item);
    }
    return menu;
  }
  import_electron36.app.on("web-contents-created", (_event, contents) => {
    const isMainWindowContents = contents.getType() === "window";
    if (!isMainWindowContents) return;
    contents.on("context-menu", (_e2, params) => {
      const menu = buildImageContextMenu(contents, params);
      if (menu.items.length === 0) return;
      const owner = import_electron36.BrowserWindow.fromWebContents(contents) ?? void 0;
      menu.popup({ window: owner });
    });
  });
}

// src/electron-main/media/media-protocol.ts
var import_node_fs30 = require("node:fs");
var import_node_stream2 = require("node:stream");
var import_electron37 = require("electron");
init_host_paths();
var SAND_MEDIA_SCHEME = "sand-media";
var MEDIA_HOST = "attachment";
var remoteReader = null;
function setSandMediaRemoteReader(reader) {
  remoteReader = reader;
}
var remoteMetaCache = /* @__PURE__ */ new Map();
var REMOTE_MEDIA_CHUNK_BYTES = 4 * 1024 * 1024;
async function resolveRemoteMeta(reader, rawPath, videoPlayback) {
  const cached3 = videoPlayback ? void 0 : remoteMetaCache.get(rawPath);
  if (cached3 != null) return cached3;
  const probe = await reader.readChunk(rawPath, 0, 0, videoPlayback);
  if (probe == null || probe.mime == null || probe.totalSize <= 0) return null;
  const meta3 = { size: probe.totalSize, mime: probe.mime };
  if (!videoPlayback) remoteMetaCache.set(rawPath, meta3);
  return meta3;
}
async function handleRemoteMediaRequest(reader, rawPath, request3) {
  const videoPlayback = videoMimeFromPath(rawPath) != null;
  const meta3 = await resolveRemoteMeta(reader, rawPath, videoPlayback);
  if (meta3 == null) return notFound();
  const { size, mime: mime2 } = meta3;
  const range2 = parseRangeHeader(request3.headers.get("range"), size);
  const start = range2?.start ?? 0;
  const requestedEnd = range2?.end ?? size - 1;
  const length = Math.min(requestedEnd - start + 1, REMOTE_MEDIA_CHUNK_BYTES);
  const chunk = await reader.readChunk(rawPath, start, length, videoPlayback);
  if (chunk == null) return notFound();
  const responseSize = chunk.totalSize;
  const responseMime = chunk.mime ?? mime2;
  if (responseSize <= 0 || start >= responseSize || chunk.data.length === 0) {
    return new Response(null, {
      status: 416,
      headers: {
        "accept-ranges": "bytes",
        "content-range": `bytes */${Math.max(0, responseSize)}`
      }
    });
  }
  const end = start + chunk.data.length - 1;
  const isPartial = range2 != null || end < responseSize - 1 || start > 0;
  const headers = new Headers({
    "content-type": responseMime,
    "content-length": String(chunk.data.length),
    "accept-ranges": "bytes",
    "cache-control": "no-cache"
  });
  if (isPartial) {
    headers.set("content-range", `bytes ${start}-${end}/${responseSize}`);
  }
  return new Response(new Uint8Array(chunk.data), {
    status: isPartial ? 206 : 200,
    headers
  });
}
function registerSandMediaScheme() {
  import_electron37.protocol.registerSchemesAsPrivileged([
    {
      scheme: SAND_MEDIA_SCHEME,
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        stream: true
      }
    }
  ]);
}
function buildSandMediaUrl(filePath) {
  return `${SAND_MEDIA_SCHEME}://${MEDIA_HOST}/${encodeURIComponent(filePath)}`;
}
function parseSandMediaUrl(rawUrl) {
  let url3;
  try {
    url3 = new URL(rawUrl);
  } catch {
    return null;
  }
  if (url3.protocol !== `${SAND_MEDIA_SCHEME}:`) return null;
  const segment = url3.pathname.replace(/^\/+/, "");
  if (segment.length === 0) return null;
  try {
    return decodeURIComponent(segment);
  } catch {
    return null;
  }
}
function parseRangeHeader(header, size) {
  if (header == null) return null;
  const match2 = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (match2 == null) return null;
  const startRaw = match2[1];
  const endRaw = match2[2];
  if (startRaw.length === 0 && endRaw.length === 0) return null;
  let start;
  let end;
  if (startRaw.length === 0) {
    const suffix = Number.parseInt(endRaw, 10);
    if (!Number.isFinite(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number.parseInt(startRaw, 10);
    end = endRaw.length > 0 ? Number.parseInt(endRaw, 10) : size - 1;
  }
  if (!Number.isFinite(start) || !Number.isFinite(end)) return null;
  if (start > end || start < 0 || start >= size) return null;
  return { start, end: Math.min(end, size - 1) };
}
function notFound() {
  return new Response(null, { status: 404 });
}
async function serveLocalMedia(rawPath, request3) {
  const filePath = reanchorSandPath(rawPath);
  const mime2 = videoMimeFromPath(filePath) ?? audioMimeFromPath(filePath);
  if (mime2 == null) return null;
  let size;
  try {
    const stat6 = await import_node_fs30.promises.stat(filePath);
    if (!stat6.isFile()) return null;
    size = stat6.size;
  } catch {
    return null;
  }
  const range2 = parseRangeHeader(request3.headers.get("range"), size);
  const start = range2?.start ?? 0;
  const end = range2?.end ?? size - 1;
  const contentLength = end - start + 1;
  const headers = new Headers({
    "content-type": mime2,
    "content-length": String(contentLength),
    "accept-ranges": "bytes",
    "cache-control": "no-cache"
  });
  if (range2 != null) {
    headers.set("content-range", `bytes ${start}-${end}/${size}`);
  }
  const nodeStream = (0, import_node_fs30.createReadStream)(filePath, { start, end });
  const body = import_node_stream2.Readable.toWeb(nodeStream);
  return new Response(body, {
    status: range2 != null ? 206 : 200,
    headers
  });
}
async function handleSandMediaRequest(request3) {
  const rawPath = parseSandMediaUrl(request3.url);
  if (rawPath == null) return new Response(null, { status: 400 });
  const local = await serveLocalMedia(rawPath, request3);
  if (local != null) return local;
  if (remoteReader != null) {
    return await handleRemoteMediaRequest(remoteReader, rawPath, request3);
  }
  return notFound();
}
function registerSandMediaProtocol() {
  import_electron37.protocol.handle(SAND_MEDIA_SCHEME, handleSandMediaRequest);
}

// src/electron-main/models/cursor-model-catalog.ts
init_aiserver_connect();
init_aiserver_pb();
init_cursor_inference();
async function fetchSandAvailableModels(options) {
  const client = createSandCursorBackendClient(AiService, options);
  return await client.availableModels(
    new AvailableModelsRequest({
      useModelParameters: true,
      scope: AvailableModelsScope.USER_AVAILABLE
    })
  );
}

// src/electron-main/notifications/agents-control-feed.ts
function isAgentsEvent(value) {
  return typeof value === "object" && value != null && "agents" in value && "activeAgentId" in value;
}
function isAgentUpsertedEvent(value) {
  return typeof value === "object" && value != null && "agent" in value && "activeAgentId" in value;
}
function createAgentsControlFeed(deps) {
  return {
    "agents-event": (payload) => {
      if (typeof payload !== "object" || payload == null) return;
      if (payload.kind === "agents" && isAgentsEvent(payload.event)) {
        deps.osNotifications.handleAgentsEvent(payload.event);
        deps.dockBadge.handleAgentsEvent(payload.event);
        return;
      }
      if (payload.kind === "agent-upserted" && isAgentUpsertedEvent(payload.event)) {
        deps.osNotifications.handleAgentUpsertedEvent(payload.event);
        deps.dockBadge.handleAgentUpsertedEvent(payload.event);
      }
    },
    "agents-roster-seed": (payload) => {
      if (typeof payload !== "object" || payload == null) return;
      if (!Array.isArray(payload.agents)) return;
      deps.osNotifications.seedBaseline(payload.agents);
      deps.dockBadge.seedRoster(payload.agents);
    }
  };
}

// src/electron-main/notifications/dock-badge-manager.ts
init_desktop_edge_failures();

// src/electron-main/notifications/dock-badge.ts
function computeDockBadgeTotal(agents) {
  let total = 0;
  for (const agent of agents) {
    if (!agent.hasUnread || agent.isHiddenFromSidebar) continue;
    total += Math.max(Math.floor(agent.unreadCount ?? 1), 1);
  }
  return total;
}

// src/electron-main/notifications/dock-badge-manager.ts
var SandDockBadgeManager = class {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  agents = /* @__PURE__ */ new Map();
  // Last count actually handed to the OS, so an unrelated roster churn (typing
  // indicators, presence) doesn't re-badge the Dock every event.
  projectedTotal = null;
  /** A full roster event replaces the tracked set (covers create/delete/import). */
  handleAgentsEvent(event) {
    this.applyRoster(event.agents);
  }
  /** A single-agent delta (send, unread flip, hide toggle) patches in place. */
  handleAgentUpsertedEvent(event) {
    const tracked = this.agents.get(event.agent.id);
    if (tracked != null && isStaleRow(tracked, event.agent)) return;
    this.agents.set(event.agent.id, toTrackedAgent(event.agent));
    this.project();
  }
  /**
   * Seeds from a getAgents roster: a desktop reload hydrates the sidebar this
   * way without a full `agents` stream event, so without it the badge would sit
   * stale (or empty) until the next unrelated roster emit. Merged with the same
   * per-row ordering as stream rosters, so a slow response that raced the live
   * stream can never roll a fresher unread flip back.
   */
  seedRoster(agents) {
    this.applyRoster(agents);
  }
  /** Drops a deleted agent so its unread can't strand a badge. */
  forget(agentId) {
    if (!this.agents.delete(agentId)) return;
    this.project();
  }
  reset() {
    this.agents.clear();
    this.project();
  }
  // Applies a full host-built roster snapshot (stream event or getAgents
  // response), mirroring the renderer cache's ordering rules so the badge can
  // never disagree with the sidebar for long:
  //  - An EMPTY roster over a tracked non-empty one is dropped: it is the
  //    boot-transient a dying/booting host pushes during a computer rebuild
  //    (the renderer freezes its cache for the same reason). A real
  //    delete-everything still clears via the delete handlers' forget calls.
  //  - Per row, a snapshot built BEFORE the row we hold (same host generation,
  //    lower sequence — e.g. a slow getAgents response racing the stream) is
  //    dropped in favor of the tracked row.
  //  - A tracked row the snapshot LACKS is kept only when it provably
  //    postdates the snapshot (same generation, higher sequence), so a late
  //    snapshot can't blink a just-created agent's unread out; otherwise
  //    membership follows the snapshot (that's how deletions land).
  applyRoster(agents) {
    if (agents.length === 0 && this.agents.size > 0) return;
    let stampEpoch = "";
    let stampSeq = 0;
    for (const agent of agents) {
      if ((agent.snapshotSeq ?? 0) > stampSeq) {
        stampSeq = agent.snapshotSeq ?? 0;
        stampEpoch = agent.snapshotEpoch ?? "";
      }
    }
    const next = /* @__PURE__ */ new Map();
    for (const agent of agents) {
      const tracked = this.agents.get(agent.id);
      next.set(
        agent.id,
        tracked != null && isStaleRow(tracked, agent) ? tracked : toTrackedAgent(agent)
      );
    }
    for (const [id, tracked] of this.agents) {
      if (next.has(id)) continue;
      if (tracked.epoch === stampEpoch && tracked.seq > stampSeq) {
        next.set(id, tracked);
      }
    }
    this.agents = next;
    this.project();
  }
  project() {
    const total = computeDockBadgeTotal(
      [...this.agents.values()].map((tracked) => tracked.snapshot)
    );
    if (total === this.projectedTotal) return;
    try {
      this.deps.setBadgeCount(total);
      this.projectedTotal = total;
    } catch (error6) {
      reportDesktopEdgeFailure("dock-badge", "set-count", error6);
    }
  }
};
function isStaleRow(tracked, incoming) {
  return tracked.epoch === (incoming.snapshotEpoch ?? "") && (incoming.snapshotSeq ?? 0) < tracked.seq;
}
function toTrackedAgent(agent) {
  return {
    snapshot: toDockBadgeSnapshot(agent),
    epoch: agent.snapshotEpoch ?? "",
    seq: agent.snapshotSeq ?? 0
  };
}
function toDockBadgeSnapshot(agent) {
  return {
    id: agent.id,
    hasUnread: agent.hasUnread,
    unreadCount: agent.unreadCount ?? null,
    // Optional on the wire: an older host omits it and the agent reads as
    // visible, the same default `isAgentHiddenFromSidebar` applies.
    isHiddenFromSidebar: agent.isHiddenFromSidebar === true
  };
}

// src/electron-main/notifications/os-notification-manager.ts
var import_electron38 = require("electron");

// src/shared/os-notification.ts
function toNotificationSnapshot(agent) {
  return {
    id: agent.id,
    name: agent.name,
    isRunning: agent.isRunning,
    awaitingReason: agent.awaitingUserResponse?.reason ?? null,
    notifyEnabled: agent.notifyOnUpdatesEnabled,
    isHiddenFromSidebar: agent.isHiddenFromSidebar === true,
    lastMessageId: agent.lastMessageId,
    lastMessagePreview: agent.lastMessagePreview ?? null
  };
}
var SAND_OS_NOTIFICATION_THROTTLE_MS = 5e3;
var MAX_NOTIFICATION_BODY_LENGTH = 140;
function diffAgentNotificationTransitions(previous, next) {
  const transitions = [];
  for (const agent of next) {
    const before = previous.get(agent.id);
    if (before == null) continue;
    const becameAwaiting = agent.awaitingReason != null && before.awaitingReason == null;
    if (becameAwaiting) {
      transitions.push({
        agentId: agent.id,
        agentName: agent.name,
        kind: "agent-needs-input",
        reason: agent.awaitingReason,
        notifyEnabled: agent.notifyEnabled,
        isHiddenFromSidebar: agent.isHiddenFromSidebar,
        lastMessageId: agent.lastMessageId,
        lastMessagePreview: agent.lastMessagePreview
      });
      continue;
    }
    const finishedTurn = before.isRunning && !agent.isRunning && agent.awaitingReason == null;
    if (finishedTurn) {
      transitions.push({
        agentId: agent.id,
        agentName: agent.name,
        kind: "agent-done",
        reason: null,
        notifyEnabled: agent.notifyEnabled,
        isHiddenFromSidebar: agent.isHiddenFromSidebar,
        lastMessageId: agent.lastMessageId,
        lastMessagePreview: agent.lastMessagePreview
      });
    }
  }
  return transitions;
}
function shouldNotify(input) {
  if (input.isHidden) return false;
  if (!input.notifyEnabled) return false;
  if (input.isWindowFocused) return false;
  if (input.lastNotifiedAtMs != null && input.nowMs - input.lastNotifiedAtMs < input.throttleWindowMs) {
    return false;
  }
  return true;
}
function buildNotificationContent(transition) {
  const name = transition.agentName.trim().length > 0 ? transition.agentName.trim() : "Your agent";
  if (transition.kind === "agent-needs-input") {
    const reason = transition.reason?.trim() ?? "";
    return {
      title: `${name} needs you`,
      body: reason.length > 0 ? truncate2(reason) : "Waiting for your input."
    };
  }
  const summary = transition.lastMessagePreview?.trim() ?? "";
  return {
    title: name,
    body: summary.length > 0 ? truncate2(summary) : "Open Grok Bot to see what it did."
  };
}
function truncate2(text) {
  const collapsed = text.replace(/\s+/g, " ").trim();
  if (collapsed.length <= MAX_NOTIFICATION_BODY_LENGTH) return collapsed;
  return `${collapsed.slice(0, MAX_NOTIFICATION_BODY_LENGTH - 1).trimEnd()}\u2026`;
}
var SandOsNotificationDecider = class {
  constructor(throttleWindowMs = SAND_OS_NOTIFICATION_THROTTLE_MS) {
    this.throttleWindowMs = throttleWindowMs;
  }
  throttleWindowMs;
  previous = /* @__PURE__ */ new Map();
  lastNotifiedAtMs = /* @__PURE__ */ new Map();
  accountedMessageId = /* @__PURE__ */ new Map();
  decide(input) {
    const out = this.gateTransitions(
      diffAgentNotificationTransitions(this.previous, input.agents),
      input
    );
    const nextPrevious = /* @__PURE__ */ new Map();
    for (const agent of input.agents) {
      if (!this.accountedMessageId.has(agent.id)) {
        this.accountedMessageId.set(agent.id, agent.lastMessageId);
      }
      nextPrevious.set(agent.id, agent);
    }
    this.previous = nextPrevious;
    return out;
  }
  /** Seeds missing baselines without detecting transitions or overwriting live ones. */
  seedBaseline(agents) {
    for (const agent of agents) {
      if (!this.previous.has(agent.id)) {
        this.previous.set(agent.id, agent);
      }
      if (!this.accountedMessageId.has(agent.id)) {
        this.accountedMessageId.set(agent.id, agent.lastMessageId);
      }
    }
  }
  /** Detects transitions for one agent without replacing other baselines. */
  decideAgent(agent, input) {
    const out = this.gateTransitions(
      diffAgentNotificationTransitions(this.previous, [agent]),
      input
    );
    if (!this.accountedMessageId.has(agent.id)) {
      this.accountedMessageId.set(agent.id, agent.lastMessageId);
    }
    this.previous.set(agent.id, agent);
    return out;
  }
  /** Advances one baseline and message cursor without emitting transitions. */
  observeAgent(agent) {
    if (!this.accountedMessageId.has(agent.id)) {
      this.accountedMessageId.set(agent.id, agent.lastMessageId);
    }
    this.previous.set(agent.id, agent);
  }
  gateTransitions(transitions, input) {
    const out = [];
    for (const transition of transitions) {
      const accounted = this.accountedMessageId.get(transition.agentId) ?? null;
      if (transition.kind === "agent-done" && (transition.lastMessageId == null || transition.lastMessageId === accounted)) {
        continue;
      }
      this.accountedMessageId.set(transition.agentId, transition.lastMessageId);
      const key = throttleKey(transition.agentId, transition.kind);
      const passes = shouldNotify({
        notifyEnabled: transition.notifyEnabled,
        isHidden: transition.isHiddenFromSidebar,
        isWindowFocused: input.isWindowFocused,
        nowMs: input.nowMs,
        lastNotifiedAtMs: this.lastNotifiedAtMs.get(key) ?? null,
        throttleWindowMs: this.throttleWindowMs
      });
      if (passes) {
        this.lastNotifiedAtMs.set(key, input.nowMs);
        out.push(transition);
      }
    }
    return out;
  }
  forget(agentId) {
    this.previous.delete(agentId);
    this.accountedMessageId.delete(agentId);
    this.lastNotifiedAtMs.delete(throttleKey(agentId, "agent-done"));
    this.lastNotifiedAtMs.delete(throttleKey(agentId, "agent-needs-input"));
  }
};
function throttleKey(agentId, kind) {
  return `${agentId}:${kind}`;
}

// src/electron-main/notifications/os-notification-manager.ts
var SandOsNotificationManager = class {
  constructor(deps) {
    this.deps = deps;
  }
  deps;
  decider = new SandOsNotificationDecider();
  // Holds live notifications so they are not garbage-collected before the user
  // interacts with them (the same guard Glass keeps in its main-process service).
  active = /* @__PURE__ */ new Set();
  // Baseline seeding (from the roster list) and delta processing (agent-upserted)
  // race on startup/reload: the decider is fresh, and a run-end delta can arrive
  // over the event stream BEFORE getAgents hydrates the baseline. Diffing such a
  // delta against an empty baseline would mistake it for a first sighting and
  // SUPPRESS the finished/needs-you toast. So until the first baseline exists we
  // BUFFER deltas and replay them once it lands (against the seeded baseline),
  // making the outcome deterministic regardless of arrival order.
  hasSeededBaseline = false;
  preSeedDeltas = [];
  handleAgentsEvent(event) {
    const window2 = this.deps.getWindow();
    if (window2 == null || !import_electron38.Notification.isSupported()) return;
    const transitions = this.decider.decide({
      agents: event.agents.map(toNotificationSnapshot),
      isWindowFocused: window2.isFocused(),
      nowMs: (this.deps.now ?? Date.now)()
    });
    this.flushPreSeedDeltas();
    for (const transition of transitions) {
      this.show(transition);
    }
  }
  // The incremental sibling of handleAgentsEvent: run-end ("finished") and
  // awaiting-input ("needs you") transitions now ship as single-agent
  // `agent-upserted` deltas, so without this the native notification would be
  // missed until an unrelated full roster emit happened. Diffs just this agent
  // (leaving other agents' baselines intact), reusing the same decider gate so
  // dedupe/focus behavior is identical to a full event.
  handleAgentUpsertedEvent(event) {
    if (!this.hasSeededBaseline) {
      this.preSeedDeltas.push(event);
      return;
    }
    this.processDelta(event);
  }
  // Runs a single-agent delta through the decider once a baseline exists. When
  // there is no window we still ADVANCE the baseline (observeAgent) so a finished
  // run can't leave a stuck "running" baseline a later event misreads; the toast
  // is intentionally dropped (no window to show it against, and no window means
  // the user isn't watching a running app to interrupt). Only when a window
  // exists do we detect + show the transition.
  processDelta(event) {
    const snapshot = toNotificationSnapshot(event.agent);
    const window2 = this.deps.getWindow();
    if (window2 == null || !import_electron38.Notification.isSupported()) {
      this.decider.observeAgent(snapshot);
      return;
    }
    const transitions = this.decider.decideAgent(snapshot, {
      isWindowFocused: window2.isFocused(),
      nowMs: (this.deps.now ?? Date.now)()
    });
    for (const transition of transitions) {
      this.show(transition);
    }
  }
  // Seeds the decider's baseline from a roster hydrated via getAgents. A desktop
  // reload fills the sidebar this way (seeding the host roster cache) WITHOUT a
  // full `agents` stream event, so without this a first `agent-upserted` delta
  // after reload would be diffed against nothing and suppressed as a first
  // sighting — dropping the finished/needs-you toast. Baseline-only: never shows
  // a notification and never overwrites an existing baseline. Also releases any
  // deltas that arrived before this first seed, replaying them against it.
  seedBaseline(agents) {
    this.decider.seedBaseline(agents.map(toNotificationSnapshot));
    this.flushPreSeedDeltas();
  }
  // Marks the baseline seeded and replays deltas buffered before it, in arrival
  // order, so each is diffed against the seeded baseline. Idempotent: only the
  // first seed (whichever of getAgents hydration or a full event lands first)
  // flushes; later calls are no-ops.
  flushPreSeedDeltas() {
    if (this.hasSeededBaseline) return;
    this.hasSeededBaseline = true;
    const buffered3 = this.preSeedDeltas;
    this.preSeedDeltas = [];
    for (const event of buffered3) {
      this.processDelta(event);
    }
  }
  forget(agentId) {
    this.decider.forget(agentId);
  }
  reset() {
    this.decider = new SandOsNotificationDecider();
    this.hasSeededBaseline = false;
    this.preSeedDeltas = [];
    for (const notification of this.active) notification.close();
    this.active.clear();
  }
  show(transition) {
    const { title, body } = buildNotificationContent(transition);
    const notification = new import_electron38.Notification({
      title,
      body,
      // A finished turn is informational (silent); a block needs attention.
      silent: transition.kind === "agent-done",
      urgency: transition.kind === "agent-needs-input" ? "critical" : "normal"
    });
    notification.on("click", () => this.focusAgent(transition.agentId));
    notification.once("close", () => this.active.delete(notification));
    this.active.add(notification);
    notification.show();
  }
  focusAgent(agentId) {
    const window2 = this.deps.getWindow();
    if (window2 != null) {
      if (window2.isMinimized()) window2.restore();
      window2.show();
      window2.focus();
    }
    this.deps.openAgent(agentId);
  }
};

// src/shared/write-epoch.ts
var WriteEpoch = class {
  pending = 0;
  epoch = 0;
  generation = 0;
  begin() {
    this.epoch += 1;
    this.pending += 1;
    const generation = this.generation;
    let isSettled = false;
    return () => {
      if (isSettled || generation !== this.generation) return;
      isSettled = true;
      this.pending -= 1;
      if (this.pending === 0) this.epoch += 1;
    };
  }
  snapshot() {
    return this.epoch;
  }
  isStale(snapshotAtStart) {
    return this.pending > 0 || this.epoch !== snapshotAtStart;
  }
  reset() {
    this.generation += 1;
    this.pending = 0;
    this.epoch += 1;
  }
};

// src/shared/host-settings-field.ts
var BoxSettingsField = class {
  constructor(port, field, mirror) {
    this.port = port;
    this.field = field;
    this.mirror = mirror;
  }
  port;
  field;
  mirror;
  writes = new WriteEpoch();
  answeredThisSession = false;
  sentToBox;
  async reconcile() {
    if (this.mirror === void 0) return this.resolve(await this.port.read());
    const readAt = this.writes.snapshot();
    const settings = await this.readOrNull();
    if (settings === null || this.writes.isStale(readAt)) return this.mirror.read() ?? null;
    return this.resolve(settings);
  }
  async apply(value) {
    this.mirror?.write(value);
    this.answeredThisSession = true;
    const settle = this.writes.begin();
    try {
      const echo = await this.port.write({ [this.field]: value });
      if (echo === null) return { status: "unreachable" };
      this.sentToBox = value;
      return { status: "persisted", value: this.boxValue(echo) };
    } finally {
      settle();
    }
  }
  async absorbFromBox() {
    if (this.mirror === void 0) return "none";
    const readAt = this.writes.snapshot();
    const settings = await this.readOrNull();
    if (settings === null || this.writes.isStale(readAt)) return "none";
    const onBox = this.boxValue(settings);
    if (onBox === null) {
      return await this.giveAnUnwrittenBoxThisSessionsAnswer();
    }
    const local = this.mirror.read();
    if (onBox === local) return "none";
    this.mirror.write(onBox);
    return local === void 0 ? "backfilled" : "repainted";
  }
  async giveAnUnwrittenBoxThisSessionsAnswer() {
    if (!this.answeredThisSession) {
      if (this.mirror?.read() === void 0 || this.mirror.clear === void 0) return "none";
      this.mirror.clear();
      return "cleared";
    }
    const local = this.mirror?.read();
    if (local !== void 0 && local !== this.sentToBox) await this.apply(local);
    return "none";
  }
  abandonInFlight() {
    this.writes.reset();
    this.answeredThisSession = false;
    this.sentToBox = void 0;
  }
  async readOrNull() {
    if (!this.port.isReadable()) return null;
    const [read] = await Promise.allSettled([this.port.read()]);
    return read?.status === "fulfilled" ? read.value : null;
  }
  resolve(settings) {
    if (!this.answeredThisSession) return this.boxValue(settings);
    return this.boxValue(settings) ?? this.mirror?.read() ?? null;
  }
  boxValue(settings) {
    return settings[this.field] ?? null;
  }
};

// src/electron-main/prefs/host-settings-fields.ts
function createDesktopHostSettingsFields(options) {
  let isBoxStreamLive = false;
  const port = {
    isReadable: () => isBoxStreamLive,
    read: options.read,
    write: options.write
  };
  const onboardingSeen = new BoxSettingsField(port, "hasSeenOnboarding", {
    read: () => options.store.getHasSeenOnboarding(),
    write: (value) => options.store.setHasSeenOnboarding(value),
    clear: () => options.store.clearHasSeenOnboarding()
  });
  return {
    onboardingSeen,
    onTransportConnected: () => {
      isBoxStreamLive = true;
      void onboardingSeen.absorbFromBox().then((effect) => {
        if (effect !== "repainted") return;
        options.reportPersistence({
          kind: "client_persistence",
          op: "writeback",
          outcome: "ok",
          slice: "host-settings.onboarding"
        });
      });
    },
    setBoxStreamLive: (live) => {
      isBoxStreamLive = live;
    },
    onAccountDeparted: () => {
      onboardingSeen.abandonInFlight();
      options.store.clearHasSeenOnboarding();
    }
  };
}

// src/electron-main/prefs/settings-ipc.ts
function registerSettingsIpc(deps) {
  const { ipcMain: ipcMain7, settingsStore, themeController, egressTunnelController: egressTunnelController2 } = deps;
  ipcMain7.on("sand:theme-get-sync", (event) => {
    event.returnValue = themeController.getState();
  });
  ipcMain7.on("sand:egress-tunnel-get-sync", (event) => {
    event.returnValue = settingsStore.getEgressTunnelEnabled();
  });
  ipcMain7.on("sand:egress-tunnel-status-get-sync", (event) => {
    event.returnValue = egressTunnelController2.getStatus();
  });
  ipcMain7.on("sand:webauthn-proxy-get-sync", (event) => {
    event.returnValue = settingsStore.getWebauthnProxyEnabled();
  });
}

// src/electron-main/prefs/theme-controller.ts
var import_electron39 = require("electron");
var WINDOW_BACKGROUND_BY_THEME = {
  light: "#FCFCFC",
  dark: "#0B0B0B"
};
function windowBackgroundColorForResolvedTheme(theme) {
  return WINDOW_BACKGROUND_BY_THEME[theme];
}
var SandThemeController = class {
  constructor(settingsStore, broadcastState) {
    this.settingsStore = settingsStore;
    this.broadcastState = broadcastState;
    import_electron39.nativeTheme.themeSource = this.settingsStore.getThemePreference();
    import_electron39.nativeTheme.on("updated", this.handleNativeThemeUpdated);
  }
  settingsStore;
  broadcastState;
  getState() {
    return {
      preference: this.settingsStore.getThemePreference(),
      resolved: this.resolveTheme()
    };
  }
  setPreference(preference) {
    this.settingsStore.setThemePreference(preference);
    import_electron39.nativeTheme.themeSource = preference;
    return this.getState();
  }
  getWindowBackgroundColor() {
    return windowBackgroundColorForResolvedTheme(this.resolveTheme());
  }
  handleNativeThemeUpdated = () => {
    this.broadcastState(this.getState());
  };
  resolveTheme() {
    return import_electron39.nativeTheme.shouldUseDarkColors ? "dark" : "light";
  }
};

// src/electron-main/process-metrics/desktop-metrics-runtime.ts
var import_node_os14 = require("node:os");
init_aiserver_connect();
init_cursor_inference();

// src/electron-main/process-metrics/collector.ts
init_scheduling();
init_desktop_edge_failures();

// src/electron-main/process-metrics/sampler.ts
var import_node_crypto16 = require("node:crypto");
var ProcessMetricsSampler = class {
  now;
  sessionId;
  processTrackers = /* @__PURE__ */ new Map();
  sampleSeqno = 0;
  // Contiguous window boundary, advances to each sample's last observation.
  windowStartMs;
  windowLastSeenMs = 0;
  windowSubsampleCount = 0;
  windowGeneration = 0;
  samplePeakTotalMemMb = -1;
  samplePeakTotalCpuUtilPct = -1;
  constructor(options = {}) {
    this.now = options.now ?? (() => Date.now());
    this.sessionId = options.sessionId ?? (0, import_node_crypto16.randomUUID)();
  }
  recordSubsample(tuples) {
    if (tuples.length === 0) {
      return;
    }
    const currentTime = this.now();
    if (this.windowStartMs === void 0) {
      this.windowStartMs = currentTime;
    }
    this.windowLastSeenMs = currentTime;
    this.windowSubsampleCount++;
    let totalMemThisSubsample = 0;
    let totalCpuUtilThisSubsample = 0;
    const trackersThisSubsample = [];
    for (const tuple2 of tuples) {
      const [pid, ppid, name, , cpuTimeMsCumulative, memoryMB] = tuple2;
      let tracker = this.processTrackers.get(pid);
      if (!tracker) {
        tracker = {
          pid,
          ppid,
          name,
          cpuBaselineMs: void 0,
          cpuLastMs: void 0,
          memSumMb: 0,
          memCount: 0,
          memPeakMb: 0,
          sessionPeakMemMB: memoryMB,
          lastSeenGeneration: this.windowGeneration,
          lastSampleTimeMs: void 0,
          lastCpuMsForUtil: void 0,
          latestMemMb: memoryMB,
          latestCpuUtilPct: 0,
          memoryAtSamplePeakMb: 0,
          cpuUtilAtSamplePeakPct: 0
        };
        this.processTrackers.set(pid, tracker);
      }
      tracker.ppid = ppid;
      tracker.name = name;
      tracker.lastSeenGeneration = this.windowGeneration;
      tracker.latestMemMb = memoryMB;
      if (memoryMB > tracker.sessionPeakMemMB) {
        tracker.sessionPeakMemMB = memoryMB;
      }
      if (tracker.cpuBaselineMs === void 0) {
        tracker.cpuBaselineMs = cpuTimeMsCumulative;
      }
      tracker.cpuLastMs = cpuTimeMsCumulative;
      tracker.memSumMb += memoryMB;
      tracker.memCount++;
      if (memoryMB > tracker.memPeakMb) {
        tracker.memPeakMb = memoryMB;
      }
      let cpuUtilPct = 0;
      if (tracker.lastSampleTimeMs !== void 0 && tracker.lastCpuMsForUtil !== void 0) {
        const elapsedMs = currentTime - tracker.lastSampleTimeMs;
        if (elapsedMs > 0) {
          const deltaCpuMs = Math.max(0, cpuTimeMsCumulative - tracker.lastCpuMsForUtil);
          cpuUtilPct = deltaCpuMs / elapsedMs * 100;
        }
      }
      tracker.latestCpuUtilPct = cpuUtilPct;
      tracker.lastSampleTimeMs = currentTime;
      tracker.lastCpuMsForUtil = cpuTimeMsCumulative;
      totalMemThisSubsample += memoryMB;
      totalCpuUtilThisSubsample += cpuUtilPct;
      trackersThisSubsample.push(tracker);
    }
    if (totalMemThisSubsample > this.samplePeakTotalMemMb) {
      this.samplePeakTotalMemMb = totalMemThisSubsample;
      for (const tracker of this.processTrackers.values()) {
        tracker.memoryAtSamplePeakMb = 0;
      }
      for (const tracker of trackersThisSubsample) {
        tracker.memoryAtSamplePeakMb = tracker.latestMemMb;
      }
    }
    if (totalCpuUtilThisSubsample > this.samplePeakTotalCpuUtilPct) {
      this.samplePeakTotalCpuUtilPct = totalCpuUtilThisSubsample;
      for (const tracker of this.processTrackers.values()) {
        tracker.cpuUtilAtSamplePeakPct = 0;
      }
      for (const tracker of trackersThisSubsample) {
        tracker.cpuUtilAtSamplePeakPct = tracker.latestCpuUtilPct;
      }
    }
  }
  createSample() {
    if (this.windowSubsampleCount === 0) {
      return null;
    }
    const sampleStartMs = this.windowStartMs ?? this.windowLastSeenMs;
    const sampleEndMs = this.windowLastSeenMs;
    const numSubsamples = this.windowSubsampleCount;
    const rows = [];
    for (const tracker of this.processTrackers.values()) {
      if (tracker.memCount === 0 || tracker.cpuBaselineMs === void 0 || tracker.cpuLastMs === void 0) {
        continue;
      }
      const cpuTimeMsSample = Math.max(0, tracker.cpuLastMs - tracker.cpuBaselineMs);
      const sampleAvgMemMb = tracker.memSumMb / tracker.memCount;
      const samplePeakMemMb = tracker.memPeakMb;
      rows.push({
        pid: tracker.pid,
        ppid: tracker.ppid,
        name: tracker.name,
        cpuTimeMsSample,
        sampleAvgMemMb,
        samplePeakMemMb,
        sessionPeakMemMb: tracker.sessionPeakMemMB,
        memoryDuringPeakMb: tracker.memoryAtSamplePeakMb,
        cpuDuringPeakPct: tracker.cpuUtilAtSamplePeakPct
      });
    }
    this.windowStartMs = this.windowLastSeenMs;
    this.windowLastSeenMs = 0;
    this.windowSubsampleCount = 0;
    this.resetSampleAggregates();
    this.evictUnseen();
    this.windowGeneration++;
    return {
      sample_start: sampleStartMs,
      sample_end: sampleEndMs,
      num_subsamples: numSubsamples,
      sample_seqno: this.sampleSeqno++,
      session_id: this.sessionId,
      rows
    };
  }
  evictUnseen() {
    for (const [pid, tracker] of this.processTrackers) {
      if (tracker.lastSeenGeneration !== this.windowGeneration) {
        this.processTrackers.delete(pid);
      }
    }
  }
  // Clears all trackers and window state, session id and sample_seqno persist.
  reset() {
    this.processTrackers.clear();
    this.windowStartMs = void 0;
    this.windowLastSeenMs = 0;
    this.windowSubsampleCount = 0;
    this.windowGeneration = 0;
    this.samplePeakTotalMemMb = -1;
    this.samplePeakTotalCpuUtilPct = -1;
  }
  resetSampleAggregates() {
    for (const tracker of this.processTrackers.values()) {
      if (tracker.cpuLastMs !== void 0) {
        tracker.cpuBaselineMs = tracker.cpuLastMs;
      }
      tracker.memSumMb = 0;
      tracker.memCount = 0;
      tracker.memPeakMb = 0;
      tracker.memoryAtSamplePeakMb = 0;
      tracker.cpuUtilAtSamplePeakPct = 0;
    }
    this.samplePeakTotalMemMb = -1;
    this.samplePeakTotalCpuUtilPct = -1;
  }
};

// src/electron-main/process-metrics/collector.ts
var MIN_SUBSAMPLE_RATE_SEC = 1;
var MAX_SUBSAMPLE_RATE_SEC = 300;
var DEFAULT_SUBSAMPLE_RATE_SEC = 10;
var MIN_SAMPLE_RATE_MIN = 1;
var MAX_SAMPLE_RATE_MIN = 30;
var DEFAULT_SAMPLE_RATE_MIN = 5;
var DEFAULT_INIT_DELAY_MS = 1e4;
function clampRate(value, min, max, fallback2) {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return fallback2;
  }
  return Math.min(max, Math.max(min, value));
}
function defaultKillSwitch() {
  return process.env.SAND_DISABLE_TELEMETRY === "1";
}
var SandProcessMetricsCollector = class {
  constructor(options) {
    this.options = options;
    this.sampler = new ProcessMetricsSampler({
      now: options.now,
      sessionId: options.sessionId
    });
    this.now = options.now ?? (() => Date.now());
    this.isKillSwitchOn = options.isKillSwitchOn ?? defaultKillSwitch;
  }
  options;
  sampler;
  isKillSwitchOn;
  tickPolling;
  initArm;
  unsubscribe;
  now;
  appliedSubsampleMs = 0;
  appliedSampleMs = 0;
  nextSampleAt = 0;
  schedulerGeneration = 0;
  started = false;
  initialized = false;
  disposed = false;
  isScanning = false;
  isReporting = false;
  collectionGeneration = 0;
  reportAbort;
  // Arms the timers after a short init delay so startup is not perturbed, then
  // subscribes to live config changes.
  start() {
    if (this.started || this.disposed) {
      return;
    }
    this.started = true;
    const delay4 = this.options.initDelayMs ?? DEFAULT_INIT_DELAY_MS;
    this.initArm = realClock.schedule(delay4, () => {
      this.initArm = void 0;
      this.initialized = true;
      try {
        this.applyConfig();
      } catch (error6) {
        this.safeLog("process-metrics init failed", error6);
      }
    });
    if (this.options.onConfigChange != null) {
      this.unsubscribe = this.options.onConfigChange(() => {
        if (this.initialized) {
          try {
            this.applyConfig();
          } catch (error6) {
            this.safeLog("process-metrics applyConfig failed", error6);
          }
        }
      });
    }
  }
  isEnabled(config3) {
    if (this.isKillSwitchOn()) {
      return false;
    }
    return config3.local_enabled === true;
  }
  // Reconciles the timers with the current config. Public so config-change handling
  // and tests can drive it directly.
  applyConfig() {
    if (this.disposed) {
      return;
    }
    const config3 = this.options.getConfig();
    if (!this.isEnabled(config3)) {
      this.stopTimers();
      this.sampler.reset();
      this.collectionGeneration += 1;
      this.reportAbort?.abort();
      return;
    }
    const subsampleMs = clampRate(
      config3.subsample_polling_rate_sec,
      MIN_SUBSAMPLE_RATE_SEC,
      MAX_SUBSAMPLE_RATE_SEC,
      DEFAULT_SUBSAMPLE_RATE_SEC
    ) * 1e3;
    const sampleMs = clampRate(
      config3.sample_polling_rate_min,
      MIN_SAMPLE_RATE_MIN,
      MAX_SAMPLE_RATE_MIN,
      DEFAULT_SAMPLE_RATE_MIN
    ) * 60 * 1e3;
    if (sampleMs !== this.appliedSampleMs) {
      this.appliedSampleMs = sampleMs;
      this.nextSampleAt = this.now() + sampleMs;
    }
    if (this.tickPolling == null || subsampleMs !== this.appliedSubsampleMs) {
      this.appliedSubsampleMs = subsampleMs;
      this.restartTickTimer(subsampleMs);
    }
  }
  // Rearms the scan loop and bumps the scheduler generation, so a tick still
  // awaiting its scan cannot advance the new schedule.
  restartTickTimer(subsampleMs) {
    this.tickPolling?.dispose();
    this.schedulerGeneration += 1;
    const generation = this.schedulerGeneration;
    let isFirstTick = true;
    const polling = createPollingPolicy2({
      name: "process-metrics-scan",
      intervalMs: subsampleMs
    });
    this.tickPolling = polling.start(async () => {
      if (isFirstTick) {
        isFirstTick = false;
        await this.subsampleTick();
        return;
      }
      await this.tick(generation);
    });
  }
  // One interval drives both cadences, closing a sample when its wall-clock deadline
  // passes, so scan and report timing share a single main-process timer.
  async tick(generation) {
    await this.subsampleTick();
    if (this.disposed || generation !== this.schedulerGeneration) {
      return;
    }
    if (this.now() >= this.nextSampleAt) {
      do {
        this.nextSampleAt += this.appliedSampleMs;
      } while (this.now() >= this.nextSampleAt);
      void this.sampleTick();
    }
  }
  // One native scan folded into the current window. Never throws.
  async subsampleTick() {
    try {
      if (this.disposed || !this.isEnabled(this.options.getConfig())) {
        return;
      }
      if (this.isScanning) {
        return;
      }
      this.isScanning = true;
      const generation = this.collectionGeneration;
      try {
        const tuples = await this.options.scan();
        if (this.disposed || this.collectionGeneration !== generation || !this.isEnabled(this.options.getConfig())) {
          return;
        }
        if (tuples.length > 0) {
          this.sampler.recordSubsample(tuples);
        }
      } finally {
        this.isScanning = false;
      }
    } catch (error6) {
      this.safeLog("process-metrics subsample scan failed", error6);
    }
  }
  // Closes the current window and, if reporting is enabled, sends it. Aggregation
  // still runs when reporting is off. Never throws.
  async sampleTick() {
    try {
      if (this.disposed) {
        return;
      }
      const config3 = this.options.getConfig();
      if (!this.isEnabled(config3)) {
        return;
      }
      if (this.isReporting) {
        return;
      }
      const sample = this.sampler.createSample();
      if (sample == null) {
        return;
      }
      if (config3.backend_reporting_enabled !== true) {
        return;
      }
      this.isReporting = true;
      const abort = new AbortController();
      this.reportAbort = abort;
      try {
        await this.options.reporter.report(sample, abort.signal);
      } finally {
        this.isReporting = false;
        this.reportAbort = void 0;
      }
    } catch (error6) {
      this.safeLog("process-metrics sample tick failed", error6);
    }
  }
  // Logging must never throw, so a misbehaving injected logger cannot break a tick.
  safeLog(message, error6) {
    try {
      this.options.logger?.error?.(message, error6);
    } catch (loggerError) {
      reportDesktopEdgeFailure("process-metrics", "logger", loggerError);
    }
  }
  stopTimers() {
    this.tickPolling?.dispose();
    this.tickPolling = void 0;
    this.schedulerGeneration += 1;
    this.appliedSubsampleMs = 0;
    this.appliedSampleMs = 0;
    this.nextSampleAt = 0;
  }
  dispose() {
    if (this.disposed) {
      return;
    }
    this.disposed = true;
    this.collectionGeneration += 1;
    this.reportAbort?.abort();
    this.initArm?.dispose();
    this.initArm = void 0;
    this.stopTimers();
    if (this.unsubscribe != null) {
      try {
        this.unsubscribe();
      } catch (error6) {
        reportDesktopEdgeFailure("process-metrics", "unsubscribe", error6);
      }
      this.unsubscribe = void 0;
    }
  }
};

// src/shared/observability/heap-metrics.ts
function ownDataValue(value, key) {
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  return descriptor !== void 0 && "value" in descriptor ? descriptor.value : void 0;
}
function isMetricCount(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0;
}
function parseHeapMetricsReport(value) {
  if (typeof value !== "object" || value === null) {
    return null;
  }
  try {
    const proto = Object.getPrototypeOf(value);
    if (proto !== Object.prototype && proto !== null) {
      return null;
    }
    const usedBytes = ownDataValue(value, "usedBytes");
    const limitBytes = ownDataValue(value, "limitBytes");
    const loadedAgents = ownDataValue(value, "loadedAgents");
    const loadedTranscriptEntries = ownDataValue(value, "loadedTranscriptEntries");
    const idleMinutesLast15m = ownDataValue(value, "idleMinutesLast15m");
    if (typeof usedBytes !== "number" || !Number.isFinite(usedBytes) || usedBytes < 0) {
      return null;
    }
    if (typeof limitBytes !== "number" || !Number.isFinite(limitBytes) || limitBytes <= 0) {
      return null;
    }
    const sample = { usedBytes: usedBytes === 0 ? 0 : usedBytes, limitBytes };
    return {
      ...sample,
      ...isMetricCount(loadedAgents) ? { loadedAgents } : {},
      ...isMetricCount(loadedTranscriptEntries) ? { loadedTranscriptEntries } : {},
      ...isMetricCount(idleMinutesLast15m) ? { idleMinutesLast15m } : {}
    };
  } catch {
    return null;
  }
}

// src/electron-main/process-metrics/heap-metrics-ingest.ts
init_desktop_edge_failures();
var SAND_HEAP_USED_METRIC = "sand.heap.used";
var SAND_HEAP_LIMIT_METRIC = "sand.heap.limit";
var SAND_LOADED_AGENTS_METRIC = "sand.loaded_agents.count";
var SAND_LOADED_TRANSCRIPT_ENTRIES_METRIC = "sand.loaded_transcript_entries.total";
var SAND_IDLE_MINUTES_METRIC = "sand.idleMinutes.last15m";
function ingestHeapMetricsReport(report, sink2) {
  const parsed2 = parseHeapMetricsReport(report);
  if (parsed2 == null) {
    return false;
  }
  sink2.report(SAND_HEAP_USED_METRIC, parsed2.usedBytes);
  sink2.report(SAND_HEAP_LIMIT_METRIC, parsed2.limitBytes);
  if (parsed2.loadedAgents !== void 0) {
    sink2.report(SAND_LOADED_AGENTS_METRIC, parsed2.loadedAgents);
  }
  if (parsed2.loadedTranscriptEntries !== void 0) {
    sink2.report(SAND_LOADED_TRANSCRIPT_ENTRIES_METRIC, parsed2.loadedTranscriptEntries);
  }
  if (parsed2.idleMinutesLast15m !== void 0) {
    sink2.report(SAND_IDLE_MINUTES_METRIC, parsed2.idleMinutesLast15m);
  }
  return true;
}
function createFlushCoalescer(flush2) {
  let inFlight = false;
  let pending = false;
  const run = () => {
    inFlight = true;
    void flush2().catch((error6) => reportDesktopEdgeFailure("heap-metrics", "flush", error6)).finally(() => {
      inFlight = false;
      if (pending) {
        pending = false;
        run();
      }
    });
  };
  return () => {
    if (inFlight) {
      pending = true;
      return;
    }
    run();
  };
}

// src/electron-main/process-metrics/native-scan.ts
var import_node_module = require("node:module");
var nodeRequire = (0, import_node_module.createRequire)(__import_meta_url);
function loadCursorProclist(requireFn = nodeRequire) {
  try {
    const mod = requireFn("cursor-proclist");
    if (typeof mod?.cursor_proclist_scan_async !== "function") {
      return null;
    }
    return mod;
  } catch {
    return null;
  }
}
function createNativeProcessScan(native = loadCursorProclist()) {
  return async (roots) => {
    if (native == null) {
      return [];
    }
    try {
      const result = await native.cursor_proclist_scan_async(roots);
      return Array.isArray(result) ? result : [];
    } catch {
      return [];
    }
  };
}

// src/electron-main/process-metrics/redaction.ts
var import_node_crypto17 = require("node:crypto");
function hashProcessName(name) {
  return (0, import_node_crypto17.createHash)("sha256").update(name, "utf8").digest("hex");
}
var HELPER_NAME = /^Grok Bot(?: Lab)? Helper(?: \((?:GPU|Plugin|Renderer)\))?$/;
function basename11(value) {
  const slash = Math.max(value.lastIndexOf("/"), value.lastIndexOf("\\"));
  return slash >= 0 ? value.slice(slash + 1) : value;
}
function sanitizeProcessName(name) {
  const nameHash = hashProcessName(name);
  const label = basename11(name).trim();
  if (HELPER_NAME.test(label)) {
    return { name: label, nameHash };
  }
  const [firstToken] = label.split(/\s+/);
  return { name: firstToken, nameHash };
}

// src/electron-main/process-metrics/transport.ts
var REPORT_TIMEOUT_MS = 3e4;
function toWireBigInt(value) {
  if (!Number.isFinite(value) || value <= 0) {
    return BigInt(0);
  }
  return BigInt(Math.trunc(value));
}
function buildSandProcessMetricsRequest(sample, meta3) {
  const rows = sample.rows.map((row) => {
    const { name, nameHash } = sanitizeProcessName(row.name);
    return {
      pid: row.pid,
      ppid: row.ppid,
      processName: name,
      processNameHash: nameHash,
      sampleCpuTimeMs: toWireBigInt(Math.round(row.cpuTimeMsSample)),
      sampleAvgMemMb: row.sampleAvgMemMb,
      samplePeakMemMb: row.samplePeakMemMb,
      sessionPeakMemMb: row.sessionPeakMemMb,
      memoryDuringSamplePeakMb: row.memoryDuringPeakMb,
      cpuDuringSamplePeakPct: row.cpuDuringPeakPct
    };
  });
  return {
    sampleStart: toWireBigInt(Math.trunc(sample.sample_start)),
    sampleEnd: toWireBigInt(Math.trunc(sample.sample_end)),
    numSubsamples: sample.num_subsamples,
    sampleSeqno: toWireBigInt(sample.sample_seqno),
    sessionId: sample.session_id,
    rows,
    os: meta3.os,
    osVersion: meta3.osVersion,
    arch: meta3.arch,
    clientVersion: meta3.clientVersion,
    clientId: meta3.clientId
  };
}
var SandProcessMetricsReporter = class {
  constructor(options) {
    this.options = options;
  }
  options;
  async report(sample, signal) {
    const request3 = buildSandProcessMetricsRequest(sample, this.options.meta);
    await this.options.client.reportSandProcessMetrics(request3, {
      timeoutMs: REPORT_TIMEOUT_MS,
      signal
    });
  }
};

// src/electron-main/process-metrics/wiring.ts
async function resolveScanRoots(mainPid, readDaemonDiscovery, isProcessAlive2) {
  const roots = [mainPid];
  let daemonPid;
  try {
    daemonPid = (await readDaemonDiscovery())?.pid;
  } catch {
    return roots;
  }
  if (typeof daemonPid === "number" && daemonPid > 0 && daemonPid !== mainPid && isProcessAlive2(daemonPid)) {
    roots.push(daemonPid);
  }
  return roots;
}

// src/electron-main/process-metrics/desktop-metrics-runtime.ts
function createDesktopMetricsRuntime(deps) {
  let clientNumericMetricsManager;
  let clientNumericMetricsManagerInit;
  let requestHeapMetricsFlush;
  let sandProcessMetricsCollector;
  async function ensureClientNumericMetricsManager2() {
    if (clientNumericMetricsManagerInit == null) {
      clientNumericMetricsManagerInit = (async () => {
        const { SandClientNumericMetricsManager: SandClientNumericMetricsManager2 } = await Promise.resolve().then(() => (init_cursor_client_numeric_metrics(), cursor_client_numeric_metrics_exports));
        const authService = await deps.ensureCursorAuthService();
        const experiments = await deps.ensureExperimentService();
        const manager = new SandClientNumericMetricsManager2({
          getCursorAccessToken: (options) => authService.getValidAccessToken(options),
          getMachineId: () => deps.getMachineId(),
          clientVersion: deps.getClientVersion(),
          isFlushEnabled: () => experiments.checkFeatureGate("client_numeric_metrics")
        });
        if (deps.isQuitting()) {
          manager.dispose();
          return manager;
        }
        clientNumericMetricsManager = manager;
        requestHeapMetricsFlush = createFlushCoalescer(() => manager.flush());
        return manager;
      })();
      clientNumericMetricsManagerInit.catch(() => {
        clientNumericMetricsManagerInit = void 0;
      });
    }
    return clientNumericMetricsManagerInit;
  }
  function ensureSandProcessMetricsCollector2(experiments) {
    if (sandProcessMetricsCollector != null) {
      return;
    }
    let nativeScan;
    let reporterInstance;
    const collector = new SandProcessMetricsCollector({
      // Off by default, rates of 0 fall back to the collector's built-in cadence.
      getConfig: () => experiments.getDynamicConfig("sand_process_metrics"),
      // Loaded on first scan so a disabled config never pays the native addon cost.
      // Roots union main with a live local-exec daemon that may outlive the desktop.
      scan: async () => {
        nativeScan ??= createNativeProcessScan();
        return nativeScan(
          await resolveScanRoots(process.pid, () => readLocalExecDaemonDiscovery(), isProcessAlive)
        );
      },
      // Built on first report so a disabled config never reads the machine id or
      // opens a backend client.
      reporter: {
        report: async (sample, signal) => {
          if (reporterInstance == null) {
            reporterInstance = new SandProcessMetricsReporter({
              client: createSandCursorBackendClient(AiService, {
                getAccessToken: async (options) => (await deps.ensureCursorAuthService()).getValidAccessToken(options),
                getMachineId: () => deps.getMachineId()
              }),
              meta: {
                os: process.platform,
                osVersion: (0, import_node_os14.release)(),
                arch: process.arch,
                clientVersion: deps.getClientVersion(),
                clientId: await deps.getMachineId()
              }
            });
          }
          return reporterInstance.report(sample, signal);
        }
      },
      onConfigChange: (listener) => experiments.subscribe(() => listener()),
      sessionId: crypto.randomUUID()
    });
    if (deps.isQuitting()) {
      collector.dispose();
      return;
    }
    collector.start();
    sandProcessMetricsCollector = collector;
  }
  return {
    ensureClientNumericMetricsManager: ensureClientNumericMetricsManager2,
    ensureSandProcessMetricsCollector: ensureSandProcessMetricsCollector2,
    disposeProcessMetricsCollector: () => {
      sandProcessMetricsCollector?.dispose();
      sandProcessMetricsCollector = void 0;
    },
    takeClientNumericMetricsManager: () => {
      const manager = clientNumericMetricsManager;
      clientNumericMetricsManager = void 0;
      requestHeapMetricsFlush = void 0;
      return manager;
    },
    requestHeapMetricsFlush: () => requestHeapMetricsFlush?.()
  };
}

// src/electron-main/main.cts
init_secret_store();

// src/electron-main/secrets/secrets-ipc.ts
var import_node_fs32 = require("node:fs");
var path12 = __toESM(require("node:path"), 1);

// src/shared/client-persistence-store.ts
init_invariant();
var ALLOWED_KEY_PREFIX = "sand.";
var CLIENT_PERSISTENCE_MAX_VALUE_BYTES = 8 * 1024 * 1024;
var CLIENT_PERSISTENCE_MAX_TOTAL_BYTES = 256 * 1024 * 1024;
var FILE_NAME_ALPHABET = "abcdefghijklmnopqrstuvwxyz234567";
var FILE_NAME_SUFFIX = ".blob";
var MAX_FILE_NAME_LENGTH = 240;
var MIGRATION_MARKER_FILENAME = ".migrated-from-local-storage";
var TEMP_FILE_SUFFIX = ".tmp";
var textEncoder = new TextEncoder();
function fileNameFor(key) {
  if (!key.startsWith(ALLOWED_KEY_PREFIX)) return null;
  const name = encodeClientPersistenceFileName(key);
  if (name.length > MAX_FILE_NAME_LENGTH) return null;
  return name;
}
function encodedFileName(key) {
  const fileName = fileNameFor(key);
  invariant(
    fileName != null,
    () => `client persistence: key "${key}" is outside the "${ALLOWED_KEY_PREFIX}" namespace or too long to store`
  );
  return fileName;
}
function encodeClientPersistenceFileName(key) {
  const bytes = textEncoder.encode(key);
  let name = "";
  let buffer = 0;
  let bits = 0;
  for (const byte of bytes) {
    buffer = buffer << 8 | byte;
    bits += 8;
    while (bits >= 5) {
      name += FILE_NAME_ALPHABET[buffer >>> bits - 5 & 31];
      bits -= 5;
    }
  }
  if (bits > 0) name += FILE_NAME_ALPHABET[buffer << 5 - bits & 31];
  return `${name}${FILE_NAME_SUFFIX}`;
}
function decodeClientPersistenceFileName(name) {
  if (!name.endsWith(FILE_NAME_SUFFIX)) return null;
  const body = name.slice(0, -FILE_NAME_SUFFIX.length);
  if (body.length === 0) return null;
  const bytes = [];
  let buffer = 0;
  let bits = 0;
  for (const character of body) {
    const index = FILE_NAME_ALPHABET.indexOf(character);
    if (index < 0) return null;
    buffer = buffer << 5 | index;
    bits += 5;
    if (bits >= 8) {
      bytes.push(buffer >>> bits - 8 & 255);
      bits -= 8;
    }
  }
  if ((buffer & (1 << bits) - 1) !== 0) return null;
  let key;
  try {
    key = new TextDecoder("utf-8", { fatal: true }).decode(new Uint8Array(bytes));
  } catch {
    return null;
  }
  return key.startsWith(ALLOWED_KEY_PREFIX) ? key : null;
}
var ClientPersistenceCapError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "ClientPersistenceCapError";
  }
};
var SandClientPersistenceStore = class {
  constructor(dir, files, caps = {}) {
    this.dir = dir;
    this.files = files;
    this.maxValueBytes = caps.maxValueBytes ?? CLIENT_PERSISTENCE_MAX_VALUE_BYTES;
    this.maxTotalBytes = caps.maxTotalBytes ?? CLIENT_PERSISTENCE_MAX_TOTAL_BYTES;
  }
  dir;
  files;
  blobs;
  chain = Promise.resolve();
  maxValueBytes;
  maxTotalBytes;
  run(operation) {
    const result = this.chain.then(operation, operation);
    this.chain = result.then(
      () => void 0,
      () => void 0
    );
    return result;
  }
  async ledger() {
    if (this.blobs !== void 0) return this.blobs;
    const blobs = /* @__PURE__ */ new Map();
    let names3;
    try {
      names3 = await this.files.listFiles(this.dir);
    } catch {
      this.blobs = blobs;
      return blobs;
    }
    for (const name of names3) {
      if (name.endsWith(TEMP_FILE_SUFFIX)) {
        await this.files.removeFile(this.files.joinPath(this.dir, name));
        continue;
      }
      const key = decodeClientPersistenceFileName(name);
      if (key == null) continue;
      let size;
      try {
        size = await this.files.fileSize(this.files.joinPath(this.dir, name));
      } catch {
        size = null;
      }
      if (size != null) blobs.set(name, { key, size });
    }
    this.blobs = blobs;
    return blobs;
  }
  read(key) {
    const name = encodedFileName(key);
    return this.run(async () => {
      const blobs = await this.ledger();
      if (!blobs.has(name)) return null;
      try {
        return await this.files.readTextFile(this.files.joinPath(this.dir, name));
      } catch {
        return null;
      }
    });
  }
  write(key, value) {
    const name = encodedFileName(key);
    return this.run(async () => {
      await this.writeBlob({ blobs: await this.ledger(), name, key, value });
    });
  }
  async writeBlob(args) {
    const { blobs, name, key, value } = args;
    const size = textEncoder.encode(value).length;
    if (size > this.maxValueBytes) {
      throw new ClientPersistenceCapError("client persistence: value exceeds the per-key size cap");
    }
    let total = size;
    for (const [existing, fact] of blobs) {
      if (existing !== name) total += fact.size;
    }
    if (total > this.maxTotalBytes) {
      throw new ClientPersistenceCapError("client persistence: store exceeds its total size cap");
    }
    await this.files.ensureDir(this.dir);
    const tempPath = this.files.joinPath(this.dir, `${name}${TEMP_FILE_SUFFIX}`);
    await this.files.writeTextFile(tempPath, value);
    await this.files.rename(tempPath, this.files.joinPath(this.dir, name));
    blobs.set(name, { key, size });
  }
  remove(key) {
    const name = encodedFileName(key);
    return this.run(async () => {
      const blobs = await this.ledger();
      if (!blobs.has(name)) return;
      blobs.delete(name);
      await this.files.removeFile(this.files.joinPath(this.dir, name));
    });
  }
  listKeys(prefix) {
    return this.run(async () => {
      const blobs = await this.ledger();
      const keys = [];
      for (const fact of blobs.values()) {
        if (fact.key.startsWith(prefix)) keys.push(fact.key);
      }
      return keys;
    });
  }
  async hasCompletedOneShotMigration() {
    const markerPath = this.files.joinPath(this.dir, MIGRATION_MARKER_FILENAME);
    return this.files.fileSize(markerPath).then(
      (size) => size != null,
      () => false
    );
  }
  /** Marker-gated copy-if-absent import; true once marker present (purge cue). */
  migrateFromLocalStorage(entries) {
    return this.run(async () => {
      if (await this.hasCompletedOneShotMigration()) return true;
      const blobs = await this.ledger();
      for (const entry of entries) {
        const name = fileNameFor(entry.key);
        if (name == null || blobs.has(name)) continue;
        try {
          await this.writeBlob({ blobs, name, key: entry.key, value: entry.value });
        } catch (error6) {
          if (error6 instanceof ClientPersistenceCapError) continue;
          return false;
        }
      }
      await this.files.ensureDir(this.dir);
      await this.files.writeTextFile(
        this.files.joinPath(this.dir, MIGRATION_MARKER_FILENAME),
        (/* @__PURE__ */ new Date()).toISOString()
      );
      return true;
    });
  }
};

// src/electron-main/secrets/secrets-ipc.ts
init_invariant();

// src/shared/persistence.ts
var CLIENT_PERSISTENCE_CHANNELS = {
  read: "sand:client-persistence-read",
  write: "sand:client-persistence-write",
  remove: "sand:client-persistence-remove",
  listKeys: "sand:client-persistence-list-keys",
  migrate: "sand:client-persistence-migrate"
};

// src/electron-main/coordinator/coordinator-port-ipc-guard.ts
function isTrustedCoordinatorPortRequester(ctx) {
  if (ctx.trustedContents == null || ctx.trustedMainFrame == null) return false;
  return ctx.sender === ctx.trustedContents && ctx.senderFrame === ctx.trustedMainFrame;
}
var UNTRUSTED_COORDINATOR_PORT_REQUESTER_MESSAGE = "Coordinator access is only available from the Sand app window.";
var UntrustedCoordinatorPortRequesterError = class extends Error {
  constructor() {
    super(UNTRUSTED_COORDINATOR_PORT_REQUESTER_MESSAGE);
    this.name = "UntrustedCoordinatorPortRequesterError";
  }
};
function assertTrustedCoordinatorPortRequester(ctx) {
  if (!isTrustedCoordinatorPortRequester(ctx)) {
    throw new UntrustedCoordinatorPortRequesterError();
  }
}

// src/electron-main/telemetry/box-secrets-push-telemetry.ts
var import_node_crypto19 = require("node:crypto");
var import_promises18 = require("node:fs/promises");
var import_node_path53 = require("node:path");
var import_electron40 = require("electron");
init_zod();
init_desktop_edge_failures();
var BOX_SECRETS_PUSH_STATE_FILE_NAME = "box-secrets-push-state.v1.json";
var BOX_SECRETS_PUSH_COUNT_CAP = 999;
var ackedPushStateSchema = external_exports.object({
  version: external_exports.literal(1),
  ackedCount: external_exports.number().int().nonnegative().max(BOX_SECRETS_PUSH_COUNT_CAP),
  scopeHash: external_exports.string().optional()
});
function scopeHashOf(accountScope) {
  if (accountScope == null) return void 0;
  return (0, import_node_crypto19.createHash)("sha256").update(accountScope).digest("hex").slice(0, 16);
}
function cappedCountValue(count) {
  return Math.max(0, Math.min(Math.round(count), BOX_SECRETS_PUSH_COUNT_CAP));
}
function cappedCount(count) {
  return String(cappedCountValue(count));
}
function cappedDelta(delta) {
  return String(
    Math.max(-BOX_SECRETS_PUSH_COUNT_CAP, Math.min(Math.round(delta), BOX_SECRETS_PUSH_COUNT_CAP))
  );
}
function createBoxSecretsPushTelemetry(deps) {
  const statePath = deps.statePath ?? (0, import_node_path53.join)(import_electron40.app.getPath("userData"), BOX_SECRETS_PUSH_STATE_FILE_NAME);
  let state;
  let failureStreak = 0;
  let lastFailureClass;
  const load2 = async () => {
    let raw;
    try {
      raw = await (0, import_promises18.readFile)(statePath, "utf8");
    } catch (error6) {
      if (error6.code !== "ENOENT") {
        reportDesktopEdgeFailure("user-secrets", "marker-read", error6);
      }
      return;
    }
    try {
      state = ackedPushStateSchema.parse(JSON.parse(raw));
    } catch (error6) {
      reportDesktopEdgeFailure("user-secrets", "marker-read", error6);
    }
  };
  const save = async (next) => {
    try {
      await writeFileAtomic(statePath, new TextEncoder().encode(JSON.stringify(next)), {
        mode: 384
      });
    } catch (error6) {
      reportDesktopEdgeFailure("user-secrets", "marker-write", error6);
    }
  };
  const applyFailed = (attempt) => {
    if (failureStreak === 0 || attempt.errorClass !== lastFailureClass) {
      deps.report("warn", {
        outcome: "failed",
        trigger: attempt.trigger,
        error_class: attempt.errorClass,
        signed_in: String(deps.isSignedIn()),
        ...attempt.scope != null ? { scope_present: String(attempt.scope.accountScope != null) } : {},
        ...attempt.secretCount != null ? { key_count: cappedCount(attempt.secretCount) } : {},
        ...state != null ? { prev_count: cappedCount(state.ackedCount) } : {}
      });
    }
    failureStreak = Math.min(failureStreak + 1, BOX_SECRETS_PUSH_COUNT_CAP);
    lastFailureClass = attempt.errorClass;
  };
  const applyAcked = async (attempt) => {
    const scopeHash = scopeHashOf(attempt.accountScope);
    const previous = state;
    const delta = previous == null ? void 0 : attempt.secretCount - previous.ackedCount;
    const scopeChanged = scopeHash != null && previous?.scopeHash != null && scopeHash !== previous.scopeHash;
    const signedIn = deps.isSignedIn();
    const departed = attempt.accountScope == null && (attempt.departing || !signedIn);
    const recoveredAfter = failureStreak;
    failureStreak = 0;
    lastFailureClass = void 0;
    const isFirstBaseline = previous == null && attempt.secretCount > 0;
    if (recoveredAfter > 0 || isFirstBaseline || delta != null && delta !== 0) {
      const shrankOutsideEdit = delta != null && delta < 0 && attempt.trigger !== "edit" && !scopeChanged && !departed;
      deps.report(shrankOutsideEdit ? "warn" : "info", {
        outcome: "ok",
        trigger: attempt.trigger,
        key_count: cappedCount(attempt.secretCount),
        applied: String(attempt.applied),
        scope_present: String(attempt.accountScope != null),
        signed_in: String(signedIn),
        ...previous != null ? { prev_count: cappedCount(previous.ackedCount) } : {},
        ...delta != null ? { delta: cappedDelta(delta) } : {},
        ...scopeChanged ? { scope_changed: "true" } : {},
        ...departed ? { scope_departed: "true" } : {},
        ...recoveredAfter > 0 ? { recovered_after: cappedCount(recoveredAfter) } : {}
      });
    }
    const next = {
      version: 1,
      ackedCount: cappedCountValue(attempt.secretCount),
      ...scopeHash != null ? { scopeHash } : {}
    };
    if (previous == null || previous.ackedCount !== next.ackedCount || previous.scopeHash !== next.scopeHash) {
      state = next;
      await save(next);
    }
  };
  let chain = load2();
  return {
    record: (attempt) => {
      chain = chain.then(
        () => attempt.outcome === "failed" ? Promise.resolve(applyFailed(attempt)) : applyAcked(attempt)
      ).catch((error6) => {
        reportDesktopEdgeFailure("telemetry", "submit", error6);
      });
    },
    settled: () => chain
  };
}

// src/electron-main/secrets/secrets-ipc-guard.ts
function isTrustedSecretsSender(ctx) {
  if (ctx.trustedContents == null || ctx.trustedMainFrame == null) return false;
  return ctx.sender === ctx.trustedContents && ctx.senderFrame === ctx.trustedMainFrame;
}
var UNTRUSTED_SECRETS_SENDER_MESSAGE = "Secrets are only accessible from the Sand app window.";
var UntrustedSecretsSenderError = class extends Error {
  constructor() {
    super(UNTRUSTED_SECRETS_SENDER_MESSAGE);
    this.name = "UntrustedSecretsSenderError";
  }
};
function assertTrustedSecretsSender(ctx) {
  if (!isTrustedSecretsSender(ctx)) {
    throw new UntrustedSecretsSenderError();
  }
}
var UNTRUSTED_CLIENT_PERSISTENCE_SENDER_MESSAGE = "Client persistence is only accessible from the Sand app window.";
var UntrustedClientPersistenceSenderError = class extends Error {
  constructor() {
    super(UNTRUSTED_CLIENT_PERSISTENCE_SENDER_MESSAGE);
    this.name = "UntrustedClientPersistenceSenderError";
  }
};
function assertTrustedClientPersistenceSender(ctx) {
  if (!isTrustedSecretsSender(ctx)) {
    throw new UntrustedClientPersistenceSenderError();
  }
}

// src/electron-main/secrets/user-secrets-store.ts
var import_node_crypto20 = require("node:crypto");
var import_node_fs31 = require("node:fs");
var import_node_path54 = require("node:path");
var import_electron41 = require("electron");

// src/shared/env-file.ts
var ENV_NAME_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;

// src/shared/box-secrets.ts
var BOX_SECRET_REDACTION_NAMES_ENV_VAR = "CLOUD_AGENT_INJECTED_SECRET_NAMES";
var RESERVED_EXACT_NAMES = /* @__PURE__ */ new Set([
  "PATH",
  "HOME",
  "USER",
  "SHELL",
  "TERM",
  "PWD",
  "DISPLAY",
  BOX_SECRET_REDACTION_NAMES_ENV_VAR
]);
var RESERVED_NAME_PREFIXES = ["SAND_", "__CURSOR", "LD_"];
var CURSOR_SANDBOX_NAME_PATTERN = /CURSOR_SANDBOX/i;
var MAX_BOX_SECRET_COUNT = 100;
var MAX_BOX_SECRET_VALUE_LENGTH = 32 * 1024;
var MAX_BOX_SECRETS_TOTAL_LENGTH = 96 * 1024;
function validateBoxSecretKey(key) {
  if (!ENV_NAME_PATTERN.test(key)) {
    return `"${key}" is not a valid environment variable name`;
  }
  if (RESERVED_EXACT_NAMES.has(key)) {
    return `${key} is reserved by the box runtime`;
  }
  for (const prefix of RESERVED_NAME_PREFIXES) {
    if (key.startsWith(prefix)) {
      return `Names starting with ${prefix} are reserved by the box runtime`;
    }
  }
  if (CURSOR_SANDBOX_NAME_PATTERN.test(key)) {
    return `${key} is reserved by the box runtime`;
  }
  return null;
}
function validateBoxSecrets(secrets) {
  const keys = Object.keys(secrets);
  if (keys.length > MAX_BOX_SECRET_COUNT) {
    return `Too many secrets (max ${MAX_BOX_SECRET_COUNT})`;
  }
  let totalLength = 0;
  for (const key of keys) {
    const keyError = validateBoxSecretKey(key);
    if (keyError != null) return keyError;
    const value = secrets[key] ?? "";
    if (value.length > MAX_BOX_SECRET_VALUE_LENGTH) {
      return `The value of ${key} is too large (max ${MAX_BOX_SECRET_VALUE_LENGTH.toLocaleString()} characters)`;
    }
    totalLength += key.length + value.length;
  }
  if (totalLength > MAX_BOX_SECRETS_TOTAL_LENGTH) {
    return "The combined size of all secrets is too large";
  }
  return null;
}

// src/electron-main/secrets/user-secrets-store.ts
init_desktop_edge_failures();
init_sentry2();
init_secret_store();
var USER_SECRETS_FILENAME = "user-secrets.json";
var LEGACY_ACCOUNT_SLOT = "legacy";
var SandSecureStorageUnavailableError = class extends Error {
  constructor() {
    super("OS secure storage is unavailable");
  }
};
var SandBoxSecretsValidationError = class extends Error {
};
var SandSecretsAccountRequiredError = class extends Error {
  constructor() {
    super("Box secrets can only change while an account is signed in");
  }
};
function isRecord6(value) {
  return typeof value === "object" && value != null && !Array.isArray(value);
}
function readEncryptedSecrets(value) {
  if (!isRecord6(value)) return void 0;
  const entries = [];
  for (const [key, encrypted] of Object.entries(value)) {
    if (typeof encrypted === "string") entries.push([key, encrypted]);
  }
  return Object.fromEntries(entries);
}
function readEncryptedSecretsByAccount(value) {
  if (!isRecord6(value)) return void 0;
  const entries = [];
  for (const [accountSlot, secretsValue] of Object.entries(value)) {
    const secrets = readEncryptedSecrets(secretsValue);
    if (secrets !== void 0) entries.push([accountSlot, secrets]);
  }
  return Object.fromEntries(entries);
}
function defaultStorePath() {
  return (0, import_node_path54.join)(import_electron41.app.getPath("userData"), USER_SECRETS_FILENAME);
}
var warnedInMemory2 = false;
function warnInMemoryOnce2() {
  if (warnedInMemory2) return;
  warnedInMemory2 = true;
  captureSandSentryWarning(
    "[sand] OS secure storage (keychain/keyring) is unavailable; box secrets are kept in memory for this session only and will NOT persist across restart."
  );
}
var SandUserSecretsStore = class {
  constructor(storePath = defaultStorePath(), getAccountScope = () => void 0) {
    this.storePath = storePath;
    this.getAccountScope = getAccountScope;
  }
  storePath;
  getAccountScope;
  // Encrypted values and session-only plaintext values, both keyed by account.
  diskCache;
  sessionSecrets = /* @__PURE__ */ new Map();
  isPersistent() {
    return isEncryptedStorageAvailable();
  }
  async listKeys() {
    const { disk, session: session3 } = await this.resolveCurrentSlot();
    return [.../* @__PURE__ */ new Set([...Object.keys(disk), ...session3.keys()])].sort();
  }
  // Decrypt one value for an explicit UI reveal/edit. Null when the key is
  // unknown or its value cannot be decrypted (e.g. the OS keychain changed).
  async reveal(key) {
    const { disk, session: session3 } = await this.resolveCurrentSlot();
    const sessionValue = session3.get(key);
    if (sessionValue != null) return sessionValue;
    const stored = disk[key];
    if (stored == null || !isEncryptedStorageAvailable()) return null;
    try {
      return import_electron41.safeStorage.decryptString(Buffer.from(stored, "base64"));
    } catch {
      return null;
    }
  }
  // The full decrypted map, for the sync push to the box. Throws when a stored
  // value cannot be decrypted (keychain unavailable or changed), so a partial
  // read can never silently REPLACE the box's env with a subset — the caller
  // skips the push and the box keeps its last-applied set.
  async exportSnapshot() {
    const accountScope = this.getAccountScope();
    const { disk, session: session3 } = await this.resolveSlot(accountScope);
    const secrets = {};
    const diskKeys = Object.keys(disk);
    if (diskKeys.length > 0 && !isEncryptedStorageAvailable()) {
      throw new SandSecureStorageUnavailableError();
    }
    for (const key of diskKeys) {
      secrets[key] = import_electron41.safeStorage.decryptString(Buffer.from(disk[key], "base64"));
    }
    for (const [key, value] of session3) {
      secrets[key] = value;
    }
    return { accountScope, secrets };
  }
  // Add or update entries. Validates the resulting FULL map (names, sizes,
  // count ceilings) before committing, so the store can never hold a set the
  // box would refuse. Values go to disk encrypted when the OS keychain works,
  // otherwise to the session map (never plaintext on disk).
  async upsert(entries) {
    if (this.getAccountScope() === void 0) {
      throw new SandSecretsAccountRequiredError();
    }
    const { diskByAccount, disk, session: session3 } = await this.resolveCurrentSlot();
    const resulting = {};
    if (isEncryptedStorageAvailable()) {
      for (const [key, blob] of Object.entries(disk)) {
        try {
          resulting[key] = import_electron41.safeStorage.decryptString(Buffer.from(blob, "base64"));
        } catch (error6) {
          reportDesktopEdgeFailure("user-secrets", "decrypt", error6);
        }
      }
    }
    for (const [key, value] of session3) resulting[key] = value;
    for (const [key, value] of Object.entries(entries)) resulting[key] = value;
    const validationError = validateBoxSecrets(resulting);
    if (validationError != null) {
      throw new SandBoxSecretsValidationError(validationError);
    }
    if (isEncryptedStorageAvailable()) {
      for (const [key, value] of Object.entries(entries)) {
        disk[key] = import_electron41.safeStorage.encryptString(value).toString("base64");
        session3.delete(key);
      }
      await this.persist(diskByAccount);
      return;
    }
    warnInMemoryOnce2();
    for (const [key, value] of Object.entries(entries)) {
      session3.set(key, value);
    }
  }
  async remove(keys) {
    if (this.getAccountScope() === void 0) {
      throw new SandSecretsAccountRequiredError();
    }
    const { diskByAccount, disk, session: session3 } = await this.resolveCurrentSlot();
    let diskChanged = false;
    for (const key of keys) {
      session3.delete(key);
      if (key in disk) {
        delete disk[key];
        diskChanged = true;
      }
    }
    if (diskChanged) await this.persist(diskByAccount);
  }
  async getDiskCache() {
    if (this.diskCache !== void 0) return this.diskCache;
    this.diskCache = await this.loadFromDisk();
    return this.diskCache;
  }
  resolveCurrentSlot() {
    return this.resolveSlot(this.getAccountScope());
  }
  async resolveSlot(accountSlot) {
    const diskByAccount = await this.getDiskCache();
    if (accountSlot === void 0) {
      return { diskByAccount, disk: {}, session: /* @__PURE__ */ new Map() };
    }
    const legacyDisk = diskByAccount[LEGACY_ACCOUNT_SLOT];
    if (legacyDisk !== void 0 && Object.keys(legacyDisk).length > 0) {
      diskByAccount[accountSlot] = {
        ...legacyDisk,
        ...diskByAccount[accountSlot] ?? {}
      };
      delete diskByAccount[LEGACY_ACCOUNT_SLOT];
      await this.persist(diskByAccount);
    }
    const disk = diskByAccount[accountSlot] ?? {};
    diskByAccount[accountSlot] = disk;
    let session3 = this.sessionSecrets.get(accountSlot);
    if (session3 === void 0) {
      session3 = /* @__PURE__ */ new Map();
      this.sessionSecrets.set(accountSlot, session3);
    }
    return { diskByAccount, disk, session: session3 };
  }
  async loadFromDisk() {
    let raw;
    try {
      raw = await import_node_fs31.promises.readFile(this.storePath, "utf8");
    } catch {
      return {};
    }
    try {
      const parsed2 = JSON.parse(raw);
      if (!isRecord6(parsed2)) return {};
      if (parsed2.version === 1) {
        const secrets = readEncryptedSecrets(parsed2.secrets);
        return secrets === void 0 ? {} : { [LEGACY_ACCOUNT_SLOT]: secrets };
      }
      if (parsed2.version !== 2) return {};
      return readEncryptedSecretsByAccount(parsed2.accounts) ?? {};
    } catch {
      return {};
    }
  }
  async persist(accounts) {
    const payload = { version: 2, accounts };
    await import_node_fs31.promises.mkdir((0, import_node_path54.dirname)(this.storePath), { recursive: true });
    const tempPath = `${this.storePath}.${process.pid}.${(0, import_node_crypto20.randomUUID)()}.tmp`;
    await import_node_fs31.promises.writeFile(tempPath, JSON.stringify(payload, null, 2), {
      encoding: "utf8",
      mode: 384
    });
    await import_node_fs31.promises.rename(tempPath, this.storePath);
  }
};

// src/electron-main/secrets/secrets-ipc.ts
function createSecretsStores(clientPersistenceDir, getAccountScope, push) {
  const userSecretsStore = new SandUserSecretsStore(void 0, getAccountScope);
  const clientPersistenceStore = new SandClientPersistenceStore(clientPersistenceDir, {
    joinPath: (dir, name) => path12.join(dir, name),
    ensureDir: async (dir) => {
      await import_node_fs32.promises.mkdir(dir, { recursive: true });
    },
    listFiles: (dir) => import_node_fs32.promises.readdir(dir),
    readTextFile: (filePath) => import_node_fs32.promises.readFile(filePath, "utf8"),
    writeTextFile: async (filePath, data) => {
      await import_node_fs32.promises.writeFile(filePath, data, { encoding: "utf8", mode: 384 });
    },
    rename: (from2, to3) => import_node_fs32.promises.rename(from2, to3),
    removeFile: async (filePath) => {
      await import_node_fs32.promises.rm(filePath, { force: true });
    },
    fileSize: async (filePath) => {
      const stats = await import_node_fs32.promises.stat(filePath);
      return stats.isFile() ? stats.size : null;
    }
  });
  const pushTelemetry = createBoxSecretsPushTelemetry({
    report: push.reportTelemetry,
    isSignedIn: push.isSignedIn
  });
  const pushBoxSecrets = createBoxSecretsPush({
    userSecretsStore,
    isAccountDeparting: push.isAccountDeparting,
    setBoxSecrets: push.setBoxSecrets,
    report: pushTelemetry.record
  });
  return { userSecretsStore, clientPersistenceStore, pushBoxSecrets, pushTelemetry };
}
var SandBoxSecretsPushQuiescedError = class extends Error {
  constructor() {
    super("Box secrets pushes are quiesced for quit");
  }
};
function createBoxSecretsPush(deps) {
  const attempt = async (trigger) => {
    const departing = deps.isAccountDeparting();
    let snapshot;
    try {
      snapshot = await deps.userSecretsStore.exportSnapshot();
    } catch (error6) {
      deps.report({
        outcome: "failed",
        trigger,
        errorClass: error6 instanceof SandSecureStorageUnavailableError ? "keychain_locked" : "other"
      });
      return { ok: false, error: error6 };
    }
    const sentCount = Object.keys(snapshot.secrets).length;
    try {
      const status = await deps.setBoxSecrets({ secrets: snapshot.secrets });
      deps.report({
        outcome: "ok",
        trigger,
        accountScope: snapshot.accountScope,
        departing,
        secretCount: sentCount,
        applied: status.isApplied === true
      });
      return { ok: true };
    } catch (error6) {
      deps.report({
        outcome: "failed",
        trigger,
        scope: { accountScope: snapshot.accountScope },
        errorClass: "host_unreachable",
        secretCount: sentCount
      });
      return { ok: false, error: error6 };
    }
  };
  let queue = Promise.resolve({ ok: true });
  let quiesced = false;
  const enqueue = (trigger) => {
    if (quiesced) {
      return Promise.resolve({ ok: false, error: new SandBoxSecretsPushQuiescedError() });
    }
    const run = queue.then(
      () => quiesced ? { ok: false, error: new SandBoxSecretsPushQuiescedError() } : attempt(trigger)
    );
    queue = run;
    return run;
  };
  return {
    push: async (trigger) => (await enqueue(trigger)).ok,
    pushOrThrow: async (trigger) => {
      const result = await enqueue(trigger);
      if (!result.ok) throw result.error;
    },
    quiesce: async () => {
      quiesced = true;
      await queue;
    }
  };
}
function createTrustedSenderGuards(getTrustedContents) {
  const guardContext = (event) => {
    const contents = getTrustedContents();
    return {
      sender: event.sender,
      senderFrame: event.senderFrame,
      trustedContents: contents ?? null,
      trustedMainFrame: contents?.mainFrame ?? null
    };
  };
  return {
    // The secrets IPCs move plaintext values across the bridge (a value in on
    // upsert, out on reveal), so restrict them to the trusted Sand app window's TOP
    // frame. The in-app browser and box-desktop webviews run in their own
    // WebContents with their own preloads (no `window.desktop`), and a nested iframe
    // is not the app UI — none of them should reach the secret store. The trust
    // decision lives in the pure, unit-tested `isTrustedSecretsSender`; this only
    // adapts the live event + mainWindow onto it. Throwing rejects the invoke,
    // which the renderer surfaces as an error rather than a leaked value.
    assertTrustedSecretsSender: (event) => {
      assertTrustedSecretsSender(guardContext(event));
    },
    assertTrustedClientPersistenceSender: (event) => {
      assertTrustedClientPersistenceSender(guardContext(event));
    },
    // The renderer coordinator port is the page's complete agent RPC capability,
    // including approval and secret methods. Bind its request to the same app
    // WebContents + top-frame identity as those sensitive IPC families before
    // the once-transferable port leaves main.
    assertTrustedCoordinatorPortRequester: (event) => {
      assertTrustedCoordinatorPortRequester(guardContext(event));
    }
  };
}
function parseSecretEntries(value) {
  if (typeof value !== "object" || value == null) return {};
  const entries = {};
  for (const [key, entryValue] of Object.entries(value)) {
    if (typeof entryValue === "string") entries[key] = entryValue;
  }
  return entries;
}
function registerSecretsIpc(deps) {
  const { ipcMain: ipcMain7, guards, pushBoxSecrets } = deps;
  const { userSecretsStore, clientPersistenceStore } = deps.stores;
  ipcMain7.handle("sand:secrets-list", async (event) => {
    guards.assertTrustedSecretsSender(event);
    return {
      keys: await userSecretsStore.listKeys(),
      isPersistent: userSecretsStore.isPersistent()
    };
  });
  ipcMain7.handle("sand:secrets-reveal", async (event, request3) => {
    guards.assertTrustedSecretsSender(event);
    if (typeof request3.key !== "string") return null;
    return await userSecretsStore.reveal(request3.key);
  });
  ipcMain7.handle(
    "sand:secrets-upsert",
    async (event, request3) => {
      guards.assertTrustedSecretsSender(event);
      const entries = parseSecretEntries(request3.entries);
      await userSecretsStore.upsert(entries);
      return { synced: await pushBoxSecrets() };
    }
  );
  ipcMain7.handle(
    "sand:secrets-delete",
    async (event, request3) => {
      guards.assertTrustedSecretsSender(event);
      const keys = Array.isArray(request3.keys) ? request3.keys.filter((key) => typeof key === "string") : [];
      await userSecretsStore.remove(keys);
      return { synced: await pushBoxSecrets() };
    }
  );
  ipcMain7.handle(
    CLIENT_PERSISTENCE_CHANNELS.read,
    async (event, request3) => {
      guards.assertTrustedClientPersistenceSender(event);
      if (typeof request3.key !== "string") return null;
      return await clientPersistenceStore.read(request3.key);
    }
  );
  ipcMain7.handle(
    CLIENT_PERSISTENCE_CHANNELS.write,
    async (event, request3) => {
      guards.assertTrustedClientPersistenceSender(event);
      invariant(
        typeof request3.key === "string" && typeof request3.value === "string",
        "client persistence: write needs a string key and value"
      );
      await clientPersistenceStore.write(request3.key, request3.value);
    }
  );
  ipcMain7.handle(
    CLIENT_PERSISTENCE_CHANNELS.remove,
    async (event, request3) => {
      guards.assertTrustedClientPersistenceSender(event);
      if (typeof request3.key !== "string") return;
      await clientPersistenceStore.remove(request3.key);
    }
  );
  ipcMain7.handle(
    CLIENT_PERSISTENCE_CHANNELS.listKeys,
    async (event, request3) => {
      guards.assertTrustedClientPersistenceSender(event);
      if (typeof request3.prefix !== "string") return [];
      return await clientPersistenceStore.listKeys(request3.prefix);
    }
  );
  ipcMain7.handle(
    CLIENT_PERSISTENCE_CHANNELS.migrate,
    async (event, request3) => {
      guards.assertTrustedClientPersistenceSender(event);
      const entries = Array.isArray(request3.entries) ? request3.entries.filter(
        (entry) => typeof entry === "object" && entry != null && typeof entry.key === "string" && typeof entry.value === "string"
      ) : [];
      return await clientPersistenceStore.migrateFromLocalStorage(entries);
    }
  );
}

// src/electron-main/startup/desktop-user-data-bootstrap.ts
var import_electron42 = require("electron");
init_host_paths();
init_desktop_edge_failures();

// src/electron-main/startup/startup-data-root-migration.ts
var import_node_fs34 = require("node:fs");
var import_node_os15 = require("node:os");
var import_node_path55 = require("node:path");
init_dist3();

// src/host/host-lock.ts
var import_node_child_process12 = require("node:child_process");
var import_node_fs33 = require("node:fs");
init_system_errno();
init_host_paths();
function readProcessCommand2(pid) {
  try {
    const cmdline = (0, import_node_fs33.readFileSync)(`/proc/${pid}/cmdline`, "utf8");
    if (cmdline.length > 0) return cmdline.replace(/\0/g, " ").trim();
  } catch {
  }
  try {
    return (0, import_node_child_process12.execFileSync)("ps", ["-p", String(pid), "-o", "command="], {
      encoding: "utf8",
      timeout: 2e3
    }).trim();
  } catch {
    return null;
  }
}
function isSandHostProcess(pid) {
  const command = readProcessCommand2(pid);
  return command != null && command.includes("host-main");
}

// src/electron-main/startup/startup-data-root-migration.ts
init_host_paths();
init_system_errno();
var DATA_ROOT_MARKER_FILENAME = ".grokbot-data-root-v1";
var LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME2 = "local-exec-daemon.json";
var HOST_LOCK_FILENAME = "host.lock";
var SAND_ROOT_SIGNATURE_ENTRIES = /* @__PURE__ */ new Set([
  DATA_ROOT_MARKER_FILENAME,
  LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME2,
  HOST_LOCK_FILENAME,
  "agents",
  "gateway.json",
  "host-secrets.json",
  "settings.json"
]);
function inspectDirectory(path19) {
  const inspected = attemptSync(() => (0, import_node_fs34.lstatSync)(path19));
  if (!inspected.ok) {
    return findSystemErrno(inspected.error) === "ENOENT" ? "absent" : "unsafe";
  }
  return inspected.value.isDirectory() && !inspected.value.isSymbolicLink() ? "directory" : "unsafe";
}
function defaultIsProcessAlive(pid) {
  const signaled = attemptSync(() => process.kill(pid, 0));
  return signaled.ok || findSystemErrno(signaled.error) === "EPERM";
}
function hasMarker(root) {
  const inspected = attemptSync(() => (0, import_node_fs34.lstatSync)((0, import_node_path55.join)(root, DATA_ROOT_MARKER_FILENAME)));
  return inspected.ok && inspected.value.isFile();
}
function markRoot(root) {
  const marked = attemptSync(() => {
    (0, import_node_fs34.mkdirSync)(root, { recursive: true, mode: 448 });
    (0, import_node_fs34.writeFileSync)((0, import_node_path55.join)(root, DATA_ROOT_MARKER_FILENAME), '{"version":1}\n', {
      flag: "wx",
      mode: 384
    });
  });
  return marked.ok || findSystemErrno(marked.error) === "EEXIST" && hasMarker(root);
}
function removeIfEmpty(root) {
  const removed = attemptSync(() => {
    if ((0, import_node_fs34.readdirSync)(root).length !== 0) return false;
    (0, import_node_fs34.rmdirSync)(root);
    return true;
  });
  return removed.ok && removed.value;
}
function isDiscoveryRecord(value) {
  return typeof value === "object" && value !== null && "pid" in value && typeof value.pid === "number" && Number.isInteger(value.pid) && value.pid > 0 && "startedAt" in value && typeof value.startedAt === "number" && (!("inflightCount" in value) || typeof value.inflightCount === "number" && Number.isInteger(value.inflightCount) && value.inflightCount >= 0);
}
function probeLegacyWriter(legacyRoot, isProcessAlive2) {
  const read = attemptSync(
    () => (0, import_node_fs34.readFileSync)((0, import_node_path55.join)(legacyRoot, LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME2), "utf8")
  );
  if (!read.ok) {
    return findSystemErrno(read.error) === "ENOENT" ? { kind: "absent" } : { kind: "unknown" };
  }
  const parsed2 = attemptSync(() => JSON.parse(read.value));
  if (!parsed2.ok || !isDiscoveryRecord(parsed2.value)) {
    return { kind: "unknown" };
  }
  const pid = parsed2.value.pid;
  const live = attemptSync(() => isProcessAlive2(pid));
  if (!live.ok) return { kind: "unknown" };
  return live.value ? {
    kind: "live",
    pid,
    inflightCount: parsed2.value.inflightCount ?? 0
  } : { kind: "absent" };
}
function probeLegacyHost(legacyRoot, isProcessAlive2, isSandHost) {
  const read = attemptSync(() => (0, import_node_fs34.readFileSync)((0, import_node_path55.join)(legacyRoot, HOST_LOCK_FILENAME), "utf8"));
  if (!read.ok) {
    return findSystemErrno(read.error) === "ENOENT" ? "absent" : "unknown";
  }
  const pid = Number.parseInt(read.value.trim(), 10);
  if (!Number.isInteger(pid) || pid <= 0) return "unknown";
  const live = attemptSync(() => isProcessAlive2(pid));
  if (!live.ok) return "unknown";
  if (!live.value) return "absent";
  const sandHost = attemptSync(() => isSandHost(pid));
  if (!sandHost.ok) return "unknown";
  return sandHost.value ? "live" : "absent";
}
function readCanonicalOccupancy(root) {
  const entries = attemptSync(() => (0, import_node_fs34.readdirSync)(root));
  if (!entries.ok) return "unreadable";
  if (entries.value.length === 0) return "empty";
  return entries.value.some((entry) => SAND_ROOT_SIGNATURE_ENTRIES.has(entry)) ? "sand" : "foreign";
}
function settleWithoutLegacy(legacyRoot, canonicalRoot) {
  const canonicalState = inspectDirectory(canonicalRoot);
  if (canonicalState === "directory") {
    if (!hasMarker(canonicalRoot)) {
      const occupancy = readCanonicalOccupancy(canonicalRoot);
      if (occupancy === "foreign" || occupancy === "unreadable") {
        return {
          route: "legacy",
          reason: "canonical-conflict",
          root: legacyRoot
        };
      }
      markRoot(canonicalRoot);
    }
    return {
      route: "canonical",
      reason: "canonical-existing",
      root: canonicalRoot
    };
  }
  if (canonicalState === "absent" && markRoot(canonicalRoot)) {
    return {
      route: "canonical",
      reason: "canonical-fresh",
      root: canonicalRoot
    };
  }
  return {
    route: "canonical",
    reason: "canonical-existing",
    root: canonicalRoot
  };
}
function migrateLegacyRoot(options) {
  if (!markRoot(options.legacyRoot)) {
    return {
      route: "legacy",
      reason: "migration-failed",
      root: options.legacyRoot
    };
  }
  const moved = attemptSync(() => options.rename(options.legacyRoot, options.canonicalRoot));
  if (moved.ok) {
    return {
      route: "canonical",
      reason: "migrated",
      root: options.canonicalRoot
    };
  }
  if (inspectDirectory(options.legacyRoot) === "absent" && inspectDirectory(options.canonicalRoot) === "directory" && hasMarker(options.canonicalRoot)) {
    return {
      route: "canonical",
      reason: "migrated-by-peer",
      root: options.canonicalRoot
    };
  }
  return {
    route: "legacy",
    reason: "migration-failed",
    root: options.legacyRoot
  };
}
function settleStartupDataRoot(options) {
  if (!options.isPackaged) {
    return { route: "unchanged", reason: "unpackaged" };
  }
  if (options.isLabBuild) {
    return { route: "unchanged", reason: "lab" };
  }
  if (options.hasDataRootOverride) {
    return { route: "unchanged", reason: "data-root-override" };
  }
  if (options.hasIsolatedUserData) {
    return { route: "unchanged", reason: "isolated-user-data" };
  }
  const legacyRoot = getLegacySandProductionRootDir(options.homeDir);
  const canonicalRoot = getSandProductionRootDir(options.homeDir);
  const legacyState = inspectDirectory(legacyRoot);
  if (legacyState === "absent") {
    return settleWithoutLegacy(legacyRoot, canonicalRoot);
  }
  if (legacyState === "unsafe" || inspectDirectory((0, import_node_path55.dirname)(legacyRoot)) !== "directory") {
    return { route: "legacy", reason: "legacy-unsafe", root: legacyRoot };
  }
  const isProcessAlive2 = options.isProcessAlive ?? defaultIsProcessAlive;
  const isSandHost = options.isSandHostProcess ?? isSandHostProcess;
  const hostState = probeLegacyHost(legacyRoot, isProcessAlive2, isSandHost);
  if (hostState === "live") {
    return { route: "legacy", reason: "live-legacy-host", root: legacyRoot };
  }
  if (hostState === "unknown") {
    return {
      route: "legacy",
      reason: "unknown-legacy-writer",
      root: legacyRoot
    };
  }
  const writerState = probeLegacyWriter(legacyRoot, isProcessAlive2);
  if (writerState.kind === "live" && writerState.inflightCount === 0) {
    return {
      route: "legacy",
      reason: "idle-legacy-writer",
      root: legacyRoot,
      pid: writerState.pid
    };
  }
  if (writerState.kind === "live") {
    return {
      route: "legacy",
      reason: "busy-legacy-writer",
      root: legacyRoot
    };
  }
  if (writerState.kind === "unknown") {
    return {
      route: "legacy",
      reason: "unknown-legacy-writer",
      root: legacyRoot
    };
  }
  const canonicalState = inspectDirectory(canonicalRoot);
  if (canonicalState === "directory" && hasMarker(canonicalRoot)) {
    return {
      route: "canonical",
      reason: "canonical-marked",
      root: canonicalRoot
    };
  }
  if (canonicalState === "directory" && !removeIfEmpty(canonicalRoot)) {
    return {
      route: "legacy",
      reason: "canonical-conflict",
      root: legacyRoot
    };
  }
  if (canonicalState === "unsafe") {
    return {
      route: "legacy",
      reason: "canonical-conflict",
      root: legacyRoot
    };
  }
  return migrateLegacyRoot({
    legacyRoot,
    canonicalRoot,
    rename: options.rename ?? import_node_fs34.renameSync
  });
}
function resolveExistingSandProductionRootDir(homeDir = (0, import_node_os15.homedir)()) {
  const canonicalRoot = getSandProductionRootDir(homeDir);
  if (inspectDirectory(canonicalRoot) === "directory") return canonicalRoot;
  const legacyRoot = getLegacySandProductionRootDir(homeDir);
  return inspectDirectory(legacyRoot) === "directory" ? legacyRoot : canonicalRoot;
}
function applyStartupDataRootMigration(options) {
  const env = options.env ?? process.env;
  const settlement = settleStartupDataRoot({
    isPackaged: options.isPackaged,
    isLabBuild: options.isLabBuild,
    hasDataRootOverride: resolveSandDataRootOverride(env) != null,
    hasIsolatedUserData: options.hasIsolatedUserData,
    homeDir: options.homeDir ?? (0, import_node_os15.homedir)(),
    isProcessAlive: options.isProcessAlive,
    isSandHostProcess: options.isSandHostProcess
  });
  if (settlement.route !== "unchanged") {
    env[SAND_DATA_ROOT_ENV] = settlement.root;
  }
  return settlement;
}

// src/electron-main/startup/windows-user-data-migration.ts
var import_node_fs35 = require("node:fs");
var import_node_path56 = require("node:path");
init_dist3();
init_system_errno();
var LEGACY_PROFILE_NAME = "Sand";
var CANONICAL_PROFILE_NAME = "Grok Bot";
var PROFILE_MARKER_FILENAME = ".grokbot-user-data-v1";
function isWindowsUpdatedLaunch(argv) {
  return argv.includes("--updated");
}
function resolveWindowsUserDataPaths(appDataDir, joinPath = import_node_path56.join) {
  return {
    legacy: joinPath(appDataDir, LEGACY_PROFILE_NAME),
    canonical: joinPath(appDataDir, CANONICAL_PROFILE_NAME)
  };
}
function inspectDirectory2(path19) {
  const inspected = attemptSync(() => (0, import_node_fs35.lstatSync)(path19));
  if (!inspected.ok) {
    return findSystemErrno(inspected.error) === "ENOENT" ? "absent" : "unsafe";
  }
  return inspected.value.isDirectory() && !inspected.value.isSymbolicLink() ? "directory" : "unsafe";
}
function hasMarker2(root) {
  const inspected = attemptSync(() => (0, import_node_fs35.lstatSync)((0, import_node_path56.join)(root, PROFILE_MARKER_FILENAME)));
  return inspected.ok && inspected.value.isFile();
}
function markRoot2(root) {
  const marked = attemptSync(() => {
    (0, import_node_fs35.mkdirSync)(root, { recursive: true, mode: 448 });
    (0, import_node_fs35.writeFileSync)((0, import_node_path56.join)(root, PROFILE_MARKER_FILENAME), '{"version":1}\n', {
      flag: "wx",
      mode: 384
    });
  });
  return marked.ok || findSystemErrno(marked.error) === "EEXIST" && hasMarker2(root);
}
function removeIfEmpty2(root) {
  const removed = attemptSync(() => {
    if ((0, import_node_fs35.readdirSync)(root).length !== 0) return false;
    (0, import_node_fs35.rmdirSync)(root);
    return true;
  });
  return removed.ok && removed.value;
}
function isDirectoryEmpty(root) {
  const entries = attemptSync(() => (0, import_node_fs35.readdirSync)(root));
  return entries.ok ? entries.value.length === 0 : null;
}
function samePath(left, right) {
  return (0, import_node_path56.resolve)(left).toLowerCase() === (0, import_node_path56.resolve)(right).toLowerCase();
}
function migrateLegacyProfile(options) {
  if (!markRoot2(options.legacy)) {
    return {
      route: "legacy",
      reason: "migration-failed",
      root: options.legacy
    };
  }
  const moved = attemptSync(() => options.rename(options.legacy, options.canonical));
  if (moved.ok) {
    return {
      route: "canonical",
      reason: "migrated",
      root: options.canonical
    };
  }
  if (inspectDirectory2(options.legacy) === "absent" && inspectDirectory2(options.canonical) === "directory" && hasMarker2(options.canonical)) {
    return {
      route: "canonical",
      reason: "migrated-by-peer",
      root: options.canonical
    };
  }
  return {
    route: "legacy",
    reason: "migration-failed",
    root: options.legacy
  };
}
function settleWindowsUserDataMigration(options) {
  if (options.platform !== "win32") {
    return { route: "unchanged", reason: "nonwindows" };
  }
  if (!options.isPackaged) {
    return { route: "unchanged", reason: "unpackaged" };
  }
  if (options.isLabBuild) {
    return { route: "unchanged", reason: "lab" };
  }
  if (options.hasIsolatedUserData) {
    return { route: "unchanged", reason: "isolated-user-data" };
  }
  const paths = resolveWindowsUserDataPaths(options.appDataDir);
  if (!samePath(paths.canonical, options.canonicalUserDataDir)) {
    return { route: "unchanged", reason: "nondefault-user-data" };
  }
  const legacyState = inspectDirectory2(paths.legacy);
  const canonicalState = inspectDirectory2(paths.canonical);
  if (legacyState === "absent") {
    if (canonicalState === "absent" && markRoot2(paths.canonical)) {
      return {
        route: "canonical",
        reason: "canonical-fresh",
        root: paths.canonical
      };
    }
    return {
      route: "canonical",
      reason: "canonical-existing",
      root: paths.canonical
    };
  }
  if (legacyState === "unsafe") {
    return {
      route: "legacy",
      reason: "legacy-unsafe",
      root: paths.legacy
    };
  }
  if (canonicalState === "directory" && hasMarker2(paths.canonical)) {
    return {
      route: "canonical",
      reason: "canonical-marked",
      root: paths.canonical
    };
  }
  if (canonicalState === "unsafe") {
    return {
      route: "legacy",
      reason: "canonical-unsafe",
      root: paths.legacy
    };
  }
  if (canonicalState === "directory") {
    const isEmpty = isDirectoryEmpty(paths.canonical);
    if (isEmpty == null) {
      return {
        route: "legacy",
        reason: "canonical-unsafe",
        root: paths.legacy
      };
    }
    if (!isEmpty) {
      return {
        route: "canonical",
        reason: "conflict-preserved",
        root: paths.canonical
      };
    }
    if (!options.isUpdatedLaunch) {
      return {
        route: "legacy",
        reason: "awaiting-update",
        root: paths.legacy
      };
    }
    if (!(options.removeEmpty ?? removeIfEmpty2)(paths.canonical)) {
      return {
        route: "legacy",
        reason: "canonical-unsafe",
        root: paths.legacy
      };
    }
  }
  if (!options.isUpdatedLaunch) {
    return {
      route: "legacy",
      reason: "awaiting-update",
      root: paths.legacy
    };
  }
  return migrateLegacyProfile({
    legacy: paths.legacy,
    canonical: paths.canonical,
    rename: options.rename ?? import_node_fs35.renameSync
  });
}
function applyWindowsUserDataMigration(options) {
  const settlement = settleWindowsUserDataMigration(options);
  if (settlement.route !== "unchanged") {
    options.setPath("userData", settlement.root);
    options.setPath("sessionData", settlement.root);
  }
  return settlement;
}

// src/electron-main/startup/desktop-user-data-bootstrap.ts
var STRANDED_USER_DATA_REASONS = /* @__PURE__ */ new Set([
  "canonical-marked",
  "canonical-unsafe",
  "conflict-preserved",
  "legacy-unsafe",
  "migration-failed"
]);
var STRANDED_DATA_ROOT_REASONS = /* @__PURE__ */ new Set([
  "canonical-conflict",
  "canonical-marked",
  "legacy-unsafe",
  "live-legacy-host",
  "migration-failed",
  "unknown-legacy-writer"
]);
function bootstrapDesktopUserData(options) {
  const isolatedUserDataDir = resolveSandUserDataDir(process.argv, process.env);
  if (isolatedUserDataDir != null) {
    process.env[SAND_USER_DATA_DIR_ENV] = isolatedUserDataDir;
    import_electron42.app.setPath("userData", isolatedUserDataDir);
    import_electron42.app.setPath("sessionData", isolatedUserDataDir);
    console.log(`[sand] using isolated user-data dir: ${isolatedUserDataDir}`);
    return isolatedUserDataDir;
  }
  const settlement = applyWindowsUserDataMigration({
    platform: process.platform,
    isPackaged: import_electron42.app.isPackaged,
    isLabBuild: options.isLabBuild,
    hasIsolatedUserData: false,
    isUpdatedLaunch: isWindowsUpdatedLaunch(process.argv),
    appDataDir: import_electron42.app.getPath("appData"),
    canonicalUserDataDir: import_electron42.app.getPath("userData"),
    setPath: (name, path19) => import_electron42.app.setPath(name, path19)
  });
  if (STRANDED_USER_DATA_REASONS.has(settlement.reason)) {
    reportDesktopEdgeFailureClass("startup", "user-data-settlement", settlement.reason);
  }
  return null;
}
function bootstrapDesktopDataRoot(options) {
  if (!options.isPrimaryInstance) return null;
  if (!import_electron42.app.isPackaged && process.env.SAND_ATTACH_PROD_BOX === "1" && !options.hasIsolatedUserData && resolveSandDataRootOverride() == null) {
    process.env[SAND_DATA_ROOT_ENV] = resolveExistingSandProductionRootDir();
    return null;
  }
  const settlement = applyStartupDataRootMigration({
    isPackaged: import_electron42.app.isPackaged,
    isLabBuild: options.isLabBuild,
    hasIsolatedUserData: options.hasIsolatedUserData
  });
  if (STRANDED_DATA_ROOT_REASONS.has(settlement.reason)) {
    reportDesktopEdgeFailureClass("startup", "data-root-settlement", settlement.reason);
  }
  return settlement;
}

// src/electron-main/startup/startup-move-check.ts
var import_electron43 = require("electron");
init_host_paths();
init_desktop_edge_failures();

// src/electron-main/startup/legacy-daemon-retirement.ts
init_dist3();
async function retireIdleLegacyDaemon(options) {
  const settlement = options.settlement;
  if (settlement == null || settlement.route !== "legacy" || settlement.reason !== "idle-legacy-writer" || options.hasPendingActivation()) {
    return "continue-bootstrap";
  }
  const discovery = await options.readDiscovery().then(
    (value) => ({ ok: true, value }),
    () => ({ ok: false })
  );
  if (!discovery.ok || discovery.value == null || discovery.value.pid !== settlement.pid || (discovery.value.inflightCount ?? 0) > 0 || options.hasPendingActivation()) {
    return "continue-bootstrap";
  }
  const identified = attemptSync(() => options.isDaemonProcess(settlement.pid));
  if (!identified.ok || !identified.value) return "continue-bootstrap";
  const terminated = await options.terminate(settlement.pid).then(
    () => true,
    () => false
  );
  if (!terminated || options.hasPendingActivation()) {
    return "continue-bootstrap";
  }
  const stillAlive = attemptSync(() => options.isProcessAlive(settlement.pid));
  if (!stillAlive.ok || stillAlive.value) return "continue-bootstrap";
  const scheduled = attemptSync(options.relaunch);
  if (!scheduled.ok) return "continue-bootstrap";
  options.exit();
  return "stop-bootstrap";
}

// src/electron-main/startup/move-to-applications-folder.ts
init_desktop_edge_failures();
async function moveToApplicationsFolderIfNeeded(options) {
  if (options.platform !== "darwin" || !options.app.isPackaged || options.isLabBuild) {
    return "continue-bootstrap";
  }
  try {
    if (options.app.isInApplicationsFolder()) {
      return "continue-bootstrap";
    }
    if (!await options.confirmMove()) {
      return "continue-bootstrap";
    }
    return options.app.moveToApplicationsFolder() ? "stop-bootstrap" : "continue-bootstrap";
  } catch (error6) {
    try {
      await options.reportFailure(error6);
    } catch (reportError) {
      reportDesktopEdgeFailure("startup", "move-report", reportError);
    }
    return "continue-bootstrap";
  }
}

// src/electron-main/startup/startup-move-check.ts
async function runStartupMoveCheck(args) {
  const daemonDisposition = await retireIdleLegacyDaemon({
    settlement: args.dataRootSettlement,
    hasPendingActivation: args.hasPendingActivation,
    readDiscovery: () => readLocalExecDaemonDiscovery(),
    isDaemonProcess: isLocalExecDaemonProcess,
    terminate: terminateProcess,
    isProcessAlive,
    relaunch: () => {
      const settledRoot = process.env[SAND_DATA_ROOT_ENV];
      delete process.env[SAND_DATA_ROOT_ENV];
      try {
        import_electron43.app.relaunch({ args: process.argv.slice(1) });
      } catch (error6) {
        if (settledRoot != null) process.env[SAND_DATA_ROOT_ENV] = settledRoot;
        throw error6;
      }
    },
    exit: () => {
      args.beforeExit();
      import_electron43.app.exit(0);
    }
  });
  if (daemonDisposition === "continue-bootstrap" && args.dataRootSettlement?.reason === "idle-legacy-writer") {
    reportDesktopEdgeFailureClass("local-exec", "legacy-retirement", "retirement-declined");
  }
  if (daemonDisposition === "stop-bootstrap") return "stop-bootstrap";
  const moveDisposition = await moveToApplicationsFolderIfNeeded({
    platform: process.platform,
    isLabBuild: args.isLabBuild,
    app: import_electron43.app,
    confirmMove: async () => {
      const result = await import_electron43.dialog.showMessageBox({
        type: "question",
        title: "Move Grok Bot to Applications",
        message: "Move Grok Bot to the Applications folder?",
        detail: "Grok Bot cannot install updates from its current location. It will reopen after moving.",
        buttons: ["Move to Applications", "Not Now"],
        defaultId: 0,
        cancelId: 1
      });
      return result.response === 0;
    },
    reportFailure: async (error6) => {
      reportDesktopEdgeFailure("startup", "move-to-applications", error6);
      await import_electron43.dialog.showMessageBox({
        type: "error",
        title: "Couldn't Move Grok Bot",
        message: "Grok Bot couldn't move to Applications",
        detail: "Move Grok Bot to the Applications folder manually, then reopen Grok Bot",
        buttons: ["OK"],
        defaultId: 0
      });
    }
  });
  if (moveDisposition === "stop-bootstrap") args.beforeExit();
  return moveDisposition;
}

// src/electron-main/telemetry/client-failure-telemetry.ts
init_bounded();
init_registry();

// src/shared/observability/connector-auth-telemetry.ts
init_bounded();
init_registry();
var KNOWN_CONNECTOR_TAGS = /* @__PURE__ */ new Set([
  "asana",
  "atlassian",
  "buildkite",
  "confluence",
  "context7",
  "databricks",
  "datadog",
  "deepwiki",
  "dock",
  "figma",
  "filesystem",
  "github",
  "gmail",
  "google",
  "googlecalendar",
  "googledocs",
  "googledrive",
  "googlesheets",
  "googleworkspace",
  "huggingface",
  "jira",
  "linear",
  "memory",
  "notion",
  "playwright",
  "salesforce",
  "sentry",
  "sequentialthinking",
  "slack",
  "stripe",
  "telegram",
  "todoist",
  "zoominfo"
]);
var OTHER_CONNECTOR_TAG = "other";
var UNKNOWN_CONNECTOR_TAG = "unknown";
function boundedConnectorTag(serverName) {
  if (serverName === void 0) return UNKNOWN_CONNECTOR_TAG;
  const normalized = serverName.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (normalized.length === 0) return UNKNOWN_CONNECTOR_TAG;
  return KNOWN_CONNECTOR_TAGS.has(normalized) ? normalized : OTHER_CONNECTOR_TAG;
}
function connectorAuthTelemetry(report, surface) {
  return {
    level: report.outcome === "failed" || report.outcome === "timeout" ? "warn" : "info",
    metadata: {
      phase: report.phase,
      connector: boundedConnectorTag(report.serverName),
      outcome: report.outcome,
      surface,
      server_id: brandedId(report.serverId),
      reauth: report.reauth === void 0 ? void 0 : String(report.reauth),
      ...report.error === void 0 ? {} : sandErrorTags(report.error)
    }
  };
}

// src/shared/observability/telemetry.ts
var SAND_ACCESS_BLOCKED_CAUSES = [
  "wrong_account_suspected",
  "seat_revoked",
  "plan_expired",
  "no_plan",
  "unknown"
];
var SAND_ONBOARDING_STEP_NAMES = [
  "meet",
  "computer-demo",
  "jobs",
  "tools",
  "create",
  "hand-off"
];
var SAND_QUEUED_FLUSH_CAUSE_CODES = {
  nonceMismatch: "SAND-E0703",
  capabilityUnavailable: "SAND-E0704",
  hostRejected: "SAND-E0705",
  superseded: "SAND-E0706",
  ackExpired: "SAND-E0707"
};
var SAND_CLIENT_PERSISTENCE_SLICES = [
  "client-meta.account-slot",
  "composer-drafts",
  "host-settings.onboarding",
  "roster.agent-avatars",
  "roster.last-roster",
  "selection.last-agent",
  "send-journal",
  "sidebar.last-sections",
  "transcript.replicas",
  "ui-agent-refs",
  "ui-layout",
  "other"
];
var SAND_CLIENT_PERSISTENCE_SLICE_SET = new Set(
  SAND_CLIENT_PERSISTENCE_SLICES
);
function isSandClientPersistenceSlice(value) {
  return typeof value === "string" && SAND_CLIENT_PERSISTENCE_SLICE_SET.has(value);
}

// src/electron-main/telemetry/client-failure-telemetry.ts
var BOUNDED_TOKEN2 = /^[0-9A-Za-z._/:|-]{1,64}$/;
var RESOURCE_STATES = /* @__PURE__ */ new Set(["failed", "recovered"]);
var UNHANDLED_KINDS = /* @__PURE__ */ new Set(["error", "unhandledrejection"]);
var RENDERER_BOUNDARIES = /* @__PURE__ */ new Set([
  "app",
  "chat_screen",
  "info_pane",
  "transcript_row",
  "mermaid",
  "other"
]);
var ENTRYPOINT_SURFACES = /* @__PURE__ */ new Set(["workspace", "overlay", "critical"]);
var ENTRYPOINT_PHASES = /* @__PURE__ */ new Set(["chunk_load", "render"]);
var QUEUED_FLUSH_FAILURE_CAUSES = /* @__PURE__ */ new Set([
  SAND_QUEUED_FLUSH_CAUSE_CODES.nonceMismatch,
  SAND_QUEUED_FLUSH_CAUSE_CODES.capabilityUnavailable,
  SAND_QUEUED_FLUSH_CAUSE_CODES.hostRejected
]);
var IO_ERRNO_TAGS = /* @__PURE__ */ new Set([
  ...SAND_ERRNO_TAGS,
  SAND_ERRNO_FALLBACK
]);
function isBoundedToken(value) {
  return typeof value === "string" && BOUNDED_TOKEN2.test(value);
}
function isOptionalBoundedToken(value) {
  return value === void 0 || isBoundedToken(value);
}
function isNonNegativeFinite(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOptionalNonNegativeFinite2(value) {
  return value === void 0 || isNonNegativeFinite(value);
}
function hasErrorCode(value, code) {
  return typeof value === "object" && value !== null && Reflect.get(value, "code") === code;
}
function isBoundedIoError(value) {
  if (!hasErrorCode(value, "SAND-E0701")) return false;
  const errno = Reflect.get(value, "errno");
  return errno === void 0 || typeof errno === "string" && IO_ERRNO_TAGS.has(errno);
}
function isPositiveInteger(value) {
  return typeof value === "number" && Number.isInteger(value) && value >= 1;
}
function isValidClientResource(report) {
  return isBoundedToken(report.domain) && isBoundedToken(report.operation) && typeof report.state === "string" && RESOURCE_STATES.has(report.state) && isBoundedToken(report.failureCode) && isBoundedToken(report.boundary) && isOptionalBoundedToken(report.retryOwner) && isOptionalBoundedToken(report.transportKind) && isOptionalNonNegativeFinite2(report.failedMs);
}
function isValidRendererUnhandled(report) {
  return typeof report.handler === "string" && UNHANDLED_KINDS.has(report.handler) && isBoundedToken(report.errorClass) && isPositiveInteger(report.occurrence);
}
function isValidRendererBoundaryCaught(report) {
  return typeof report.boundary === "string" && RENDERER_BOUNDARIES.has(report.boundary) && isBoundedToken(report.errorClass) && isPositiveInteger(report.occurrence);
}
function isValidEntrypointError(report) {
  return isBoundedToken(report.entrypoint) && typeof report.surface === "string" && ENTRYPOINT_SURFACES.has(report.surface) && typeof report.phase === "string" && ENTRYPOINT_PHASES.has(report.phase) && isBoundedToken(report.errorClass);
}
function isValidSendQueuedFlush(report) {
  if (!isNonNegativeFinite(report.queuedMs) || !isNonNegativeFinite(report.queueDepth))
    return false;
  if (report.outcome === "delivered") return report.cause === void 0;
  if (report.outcome === "superseded") {
    return report.cause === SAND_QUEUED_FLUSH_CAUSE_CODES.superseded;
  }
  if (report.outcome === "expired") {
    return report.cause === SAND_QUEUED_FLUSH_CAUSE_CODES.ackExpired;
  }
  return report.outcome === "flush_failed" && typeof report.cause === "string" && QUEUED_FLUSH_FAILURE_CAUSES.has(report.cause);
}
var CONNECTOR_AUTH_CLICKED_SERVER_NAME_CAP = 256;
function isValidConnectorAuthClicked(report) {
  const serverNameOk = report.serverName === void 0 || typeof report.serverName === "string" && report.serverName.length <= CONNECTOR_AUTH_CLICKED_SERVER_NAME_CAP;
  return serverNameOk && isOptionalBoundedToken(report.serverId);
}
function isValidClientPersistence(report) {
  if (!isSandClientPersistenceSlice(report.slice) || !isOptionalNonNegativeFinite2(report.bytes)) {
    return false;
  }
  if (report.op === "writeback") {
    return report.outcome === "ok" && report.error === void 0 && report.bytes === void 0;
  }
  if (report.op === "load") {
    if (report.outcome === "ok") return report.error === void 0;
    if (report.outcome === "corrupt") return hasErrorCode(report.error, "SAND-E0700");
    return report.outcome === "io_error" && isBoundedIoError(report.error);
  }
  if (report.op !== "persist") return false;
  if (report.outcome === "quota") return hasErrorCode(report.error, "SAND-E0702");
  return report.outcome === "io_error" && isBoundedIoError(report.error);
}
function isValidClientFailureReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  if (report.kind === "client_resource") return isValidClientResource(report);
  if (report.kind === "renderer_unhandled") return isValidRendererUnhandled(report);
  if (report.kind === "renderer_boundary_caught") return isValidRendererBoundaryCaught(report);
  if (report.kind === "entrypoint_error") return isValidEntrypointError(report);
  if (report.kind === "send_queued_flush") return isValidSendQueuedFlush(report);
  if (report.kind === "client_persistence") return isValidClientPersistence(report);
  if (report.kind === "connector_auth_clicked") return isValidConnectorAuthClicked(report);
  return false;
}
function clientResourceToTelemetry(report) {
  return {
    event: CLIENT_RESOURCE_EVENT,
    level: report.state === "failed" ? "warn" : "info",
    metadata: {
      domain: report.domain,
      operation: report.operation,
      state: report.state,
      failure_code: report.failureCode,
      boundary: report.boundary,
      retry_owner: report.retryOwner,
      transport_kind: report.transportKind,
      failed_ms: report.failedMs === void 0 ? void 0 : String(Math.round(report.failedMs))
    }
  };
}
function rendererUnhandledToTelemetry(report) {
  return {
    event: RENDERER_UNHANDLED_EVENT,
    level: "error",
    metadata: {
      kind: report.handler,
      error_class: report.errorClass,
      occurrence: String(report.occurrence)
    }
  };
}
function rendererBoundaryCaughtToTelemetry(report) {
  return {
    event: RENDERER_BOUNDARY_CAUGHT_EVENT,
    level: "warn",
    metadata: {
      boundary: report.boundary,
      error_class: report.errorClass,
      occurrence: String(report.occurrence)
    }
  };
}
function entrypointErrorToTelemetry(report) {
  return {
    event: ENTRYPOINT_ERROR_EVENT,
    level: "warn",
    metadata: {
      entrypoint: report.entrypoint,
      surface: report.surface,
      phase: report.phase,
      error_class: report.errorClass
    }
  };
}
function sendQueuedFlushToTelemetry(report) {
  return {
    event: SEND_QUEUED_FLUSH_EVENT,
    level: report.outcome === "expired" || report.outcome === "flush_failed" ? "warn" : "info",
    metadata: {
      outcome: report.outcome,
      queued_ms: String(Math.round(report.queuedMs)),
      queue_depth: String(Math.round(report.queueDepth)),
      cause: report.cause
    }
  };
}
function connectorAuthClickedToTelemetry(report) {
  const { level, metadata } = connectorAuthTelemetry(
    {
      phase: "clicked",
      outcome: "ok",
      serverName: report.serverName,
      serverId: report.serverId
    },
    "desktop"
  );
  return { event: CONNECTOR_AUTH_EVENT, level, metadata };
}
function clientPersistenceToTelemetry(report) {
  return {
    event: CLIENT_PERSISTENCE_EVENT,
    level: report.outcome === "ok" ? "info" : "warn",
    metadata: {
      op: report.op,
      outcome: report.outcome,
      slice: report.slice,
      bytes: report.bytes === void 0 ? void 0 : String(Math.round(report.bytes)),
      ...report.error === void 0 ? {} : sandErrorTags(report.error)
    }
  };
}
function clientFailureReportToTelemetry(report) {
  if (report.kind === "client_resource") return clientResourceToTelemetry(report);
  if (report.kind === "renderer_unhandled") return rendererUnhandledToTelemetry(report);
  if (report.kind === "renderer_boundary_caught") return rendererBoundaryCaughtToTelemetry(report);
  if (report.kind === "send_queued_flush") return sendQueuedFlushToTelemetry(report);
  if (report.kind === "client_persistence") return clientPersistenceToTelemetry(report);
  if (report.kind === "connector_auth_clicked") return connectorAuthClickedToTelemetry(report);
  return entrypointErrorToTelemetry(report);
}

// src/electron-main/telemetry/desktop-event-loop-telemetry.ts
var import_node_perf_hooks = require("node:perf_hooks");
var EVENT_LOOP_RESOLUTION_MS = 20;
var WINDOW_MS = 6e4;
var PRESSURE_P95_MS = 100;
var SEVERE_P95_MS = 1e3;
var DELAY_REPORT_CAP_MS = 6e4;
function resolveDesktopEventLoopSeverity(p95Ms) {
  if (p95Ms >= SEVERE_P95_MS) return "severe";
  if (p95Ms >= PRESSURE_P95_MS) return "elevated";
  return void 0;
}
function desktopEventLoopPressureMetadata(summary, severity) {
  const cappedMs = (value) => String(Math.min(DELAY_REPORT_CAP_MS, Math.round(value)));
  return {
    trigger: "pressure",
    severity,
    p50_ms: cappedMs(summary.p50Ms),
    p95_ms: cappedMs(summary.p95Ms),
    max_ms: cappedMs(summary.maxMs),
    window_ms: String(Math.round(summary.windowMs))
  };
}
function createDesktopEventLoopTelemetry(options) {
  const windowMs = options.windowMs ?? WINDOW_MS;
  const now = options.now ?? Date.now;
  const monitor = (0, import_node_perf_hooks.monitorEventLoopDelay)({
    resolution: EVENT_LOOP_RESOLUTION_MS
  });
  monitor.enable();
  let windowStartedAtMs = now();
  let disposed = false;
  return {
    onTick: () => {
      if (disposed) return;
      const nowMs = now();
      const elapsedMs = nowMs - windowStartedAtMs;
      if (elapsedMs < windowMs) return;
      windowStartedAtMs = nowMs;
      const toMs = (ns2) => Math.max(0, ns2 / 1e6 - EVENT_LOOP_RESOLUTION_MS);
      const p50Ms = toMs(monitor.percentile(50));
      const p95Ms = toMs(monitor.percentile(95));
      const maxMs = toMs(monitor.max);
      monitor.reset();
      const severity = resolveDesktopEventLoopSeverity(p95Ms);
      if (severity === void 0) return;
      options.report({ p50Ms, p95Ms, maxMs, windowMs: elapsedMs }, severity);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      monitor.disable();
    }
  };
}

// src/electron-main/telemetry/desktop-lifecycle-telemetry.ts
var PRE_ATTACH_BUFFER_LIMIT = 100;
function createDesktopLifecycleReporter() {
  let attached;
  const buffered3 = [];
  const forward = (family3) => {
    return (level, metadata) => {
      if (attached == null) {
        if (buffered3.length >= PRE_ATTACH_BUFFER_LIMIT) buffered3.shift();
        buffered3.push({ family: family3, level, metadata });
        return;
      }
      attached[family3](level, metadata);
    };
  };
  return {
    attach(uploader) {
      attached = uploader;
      for (const record3 of buffered3.splice(0)) {
        uploader[record3.family](record3.level, record3.metadata);
      }
    },
    reportDesktopStartup: forward("reportDesktopStartup"),
    reportDesktopProcessCrash: forward("reportDesktopProcessCrash"),
    reportDesktopRendererLifecycle: forward("reportDesktopRendererLifecycle"),
    reportDesktopCoordinatorHandoff: forward("reportDesktopCoordinatorHandoff"),
    reportDesktopLocalExecLifecycle: forward("reportDesktopLocalExecLifecycle"),
    reportDesktopUncleanExit: forward("reportDesktopUncleanExit")
  };
}

// src/electron-main/telemetry/desktop-process-crash-telemetry.ts
init_registry();
var DESKTOP_PROCESS_CRASH_EVENT_CAP = 20;
function crashError(kind) {
  return kind === "uncaughtException" ? SandError.desktopUncaughtException() : SandError.desktopUnhandledRejection();
}
function createDesktopProcessCrashReporter(deps) {
  const cap = deps.eventCap ?? DESKTOP_PROCESS_CRASH_EVENT_CAP;
  let crashSeq = 0;
  return (error6, kind) => {
    crashSeq += 1;
    if (crashSeq <= cap) {
      deps.report("error", {
        kind,
        crash_seq: String(crashSeq),
        uptime_ms: String(Math.round(deps.monotonicNow())),
        capped: crashSeq === cap ? "true" : void 0,
        ...sandErrorTags(crashError(kind))
      });
    }
    deps.captureCrash(error6, kind);
  };
}

// src/electron-main/telemetry/desktop-send-trace.ts
init_esm2();
var import_core79 = __toESM(require_src4(), 1);
var import_exporter_trace_otlp_proto = __toESM(require_src18(), 1);
var import_resources2 = __toESM(require_src5(), 1);
var import_sdk_trace_node2 = __toESM(require_src7(), 1);
init_sand_client_metadata();

// src/shared/observability/send-trace.ts
var HEX_TRACE_ID = /^[0-9a-f]{32}$/;
var HEX_SPAN_ID = /^[0-9a-f]{16}$/;
var HEX_FLAGS = /^[0-9a-f]{2}$/;
var ZERO_TRACE_ID = "0".repeat(32);
var ZERO_SPAN_ID = "0".repeat(16);
function parseTraceparent(traceparent) {
  if (typeof traceparent !== "string") return void 0;
  const parts = traceparent.trim().split("-");
  if (parts.length !== 4) return void 0;
  const [version4 = "", traceId = "", spanId = "", flags = ""] = parts;
  if (version4 !== "00") return void 0;
  if (!HEX_TRACE_ID.test(traceId) || traceId === ZERO_TRACE_ID) return void 0;
  if (!HEX_SPAN_ID.test(spanId) || spanId === ZERO_SPAN_ID) return void 0;
  if (!HEX_FLAGS.test(flags)) return void 0;
  const traceFlags = Number.parseInt(flags, 16);
  if (Number.isNaN(traceFlags)) return void 0;
  return { traceId, spanId, traceFlags };
}

// src/electron-main/telemetry/desktop-send-trace.ts
init_desktop_edge_failures();
var AsyncTokenSpanExporter = class {
  constructor(url3, getToken) {
    this.url = url3;
    this.getToken = getToken;
  }
  url;
  getToken;
  delegate;
  delegateToken;
  export(spans, resultCallback) {
    void (async () => {
      let token;
      try {
        token = await this.getToken();
      } catch {
        token = "";
      }
      if (token.length === 0) {
        resultCallback({ code: import_core79.ExportResultCode.FAILED });
        return;
      }
      try {
        if (this.delegate === void 0 || token !== this.delegateToken) {
          const previous = this.delegate;
          this.delegate = new import_exporter_trace_otlp_proto.OTLPTraceExporter({
            url: this.url,
            headers: {
              // The backend derives ghost/privacy mode from the authenticated
              // user server-side and ignores this header (ghostModeMiddleware);
              // kept to mirror the other trace exporters.
              "x-ghost-mode": "false",
              "x-cursor-client-type": SAND_CLIENT_TYPE,
              "x-cursor-client-version": "sand-desktop",
              authorization: `Bearer ${token}`
            }
          });
          this.delegateToken = token;
          if (previous !== void 0) {
            void previous.shutdown().catch((error6) => reportDesktopEdgeFailure("send-trace", "delegate-shutdown", error6));
          }
        }
        this.delegate.export(spans, resultCallback);
      } catch {
        resultCallback({ code: import_core79.ExportResultCode.FAILED });
      }
    })();
  }
  async shutdown() {
    try {
      await this.delegate?.shutdown();
    } catch (error6) {
      reportDesktopEdgeFailure("send-trace", "shutdown", error6);
    }
  }
  async forceFlush() {
    try {
      await this.delegate?.forceFlush?.();
    } catch (error6) {
      reportDesktopEdgeFailure("send-trace", "force-flush", error6);
    }
  }
};
var randomIds = new import_sdk_trace_node2.RandomIdGenerator();
var presetNextSpanId;
var presetCapableIdGenerator = {
  generateTraceId: () => randomIds.generateTraceId(),
  generateSpanId: () => {
    if (presetNextSpanId !== void 0) {
      const id = presetNextSpanId;
      presetNextSpanId = void 0;
      return id;
    }
    return randomIds.generateSpanId();
  }
};
var sendProvider;
var sendTracer;
var rpcProvider;
var rpcTracer;
var shutdownHookRegistered = false;
var configuredOptions;
function shutdownProviders() {
  void Promise.allSettled([sendProvider?.shutdown(), rpcProvider?.shutdown()]);
}
function configureDesktopSendTracing(options) {
  configuredOptions = options;
}
function getDesktopRpcTracer(rootSampler) {
  if (configuredOptions === void 0) return void 0;
  if (rpcTracer !== void 0) return rpcTracer;
  const state = createTracer(
    configuredOptions,
    rootSampler,
    "sand-desktop-rpc",
    new import_sdk_trace_node2.RandomIdGenerator()
  );
  rpcProvider = state?.provider;
  rpcTracer = state?.tracer;
  return rpcTracer;
}
function ensureSendTracer(options) {
  if (sendTracer !== void 0) return sendTracer;
  const state = createTracer(
    options,
    new import_sdk_trace_node2.AlwaysOffSampler(),
    "sand-desktop-send",
    presetCapableIdGenerator
  );
  sendProvider = state?.provider;
  sendTracer = state?.tracer;
  return sendTracer;
}
function createTracer(options, rootSampler, instrumentationName, idGenerator) {
  try {
    const traceUrl = `${options.backendUrl.replace(/\/+$/, "")}/v1/traces`;
    const nextProvider = new import_sdk_trace_node2.NodeTracerProvider({
      resource: (0, import_resources2.resourceFromAttributes)({
        // The backend relay allowlists client service names and normalizes
        // unknown ones to `cursor-client` (traceSpansAllowlist.ts) — the same
        // coercion the in-box host's `sand-host` gets — so these spans query as
        // `service:cursor-client resource_name:sand.send.ack`.
        //
        // Deliberately NO `host.name` (unlike host-tracing.ts, where the
        // hostname is the box pod's, not a user machine): the desktop's
        // hostname is a user-derived device identifier and must not be
        // transmitted. Everything here is platform/version metadata only.
        "service.name": "sand-desktop",
        "service.version": options.appVersion ?? "unknown",
        "os.type": process.platform,
        "process.runtime.name": "node",
        "process.runtime.version": process.version,
        "deployment.environment": "desktop"
      }),
      sampler: new import_sdk_trace_node2.ParentBasedSampler({ root: rootSampler }),
      idGenerator,
      spanProcessors: [
        new import_sdk_trace_node2.BatchSpanProcessor(
          new AsyncTokenSpanExporter(
            traceUrl,
            () => options.getAccessToken({ backendUrl: options.backendUrl })
          )
        )
      ]
    });
    const nextTracer = nextProvider.getTracer(instrumentationName);
    if (!shutdownHookRegistered) {
      shutdownHookRegistered = true;
      process.once("beforeExit", shutdownProviders);
    }
    return { provider: nextProvider, tracer: nextTracer };
  } catch {
    return void 0;
  }
}
function recordSendStageSpan(stage) {
  try {
    const parsed2 = parseTraceparent(stage.traceparent);
    if (parsed2 === void 0) return;
    if (configuredOptions === void 0) return;
    const resolvedTracer = ensureSendTracer(configuredOptions);
    if (resolvedTracer === void 0) return;
    const parentCtx = trace.setSpanContext(context.active(), {
      traceId: parsed2.traceId,
      spanId: parsed2.spanId,
      traceFlags: parsed2.traceFlags,
      isRemote: true
    });
    const durationMs = Math.max(0, Math.round(stage.durationMs));
    const span = resolvedTracer.startSpan(
      stage.name,
      {
        kind: SpanKind.INTERNAL,
        startTime: new Date(stage.startEpochMs),
        attributes: {
          ...stage.clientNonce != null && stage.clientNonce.length > 0 ? { "sand.client_nonce": stage.clientNonce } : {},
          ...stage.attributes
        }
      },
      parentCtx
    );
    if (stage.isError === true) {
      span.setStatus({ code: SpanStatusCode.ERROR });
    }
    span.end(new Date(stage.startEpochMs + durationMs));
  } catch (error6) {
    reportDesktopEdgeFailure("send-trace", "gateway-span", error6);
  }
}
var CLIENT_SPAN_ID = /^[0-9a-f]{16}$/;
var ZERO_CLIENT_SPAN_ID = "0".repeat(16);
function recordGatewayCommandSpan(report) {
  const parsed2 = parseTraceparent(report.rootTraceparent);
  if (parsed2 === void 0) return;
  if (!CLIENT_SPAN_ID.test(report.spanId) || report.spanId === ZERO_CLIENT_SPAN_ID) {
    return;
  }
  if (configuredOptions === void 0) return;
  const resolvedTracer = ensureSendTracer(configuredOptions);
  if (resolvedTracer === void 0) return;
  const parentCtx = trace.setSpanContext(context.active(), {
    traceId: parsed2.traceId,
    spanId: parsed2.spanId,
    traceFlags: parsed2.traceFlags,
    isRemote: true
  });
  const durationMs = Math.max(0, Math.round(report.durationMs));
  presetNextSpanId = report.spanId;
  try {
    const span = resolvedTracer.startSpan(
      `sand.gateway_post.${report.method}`,
      {
        kind: SpanKind.CLIENT,
        startTime: new Date(report.startEpochMs)
      },
      parentCtx
    );
    if (report.isError) {
      span.setStatus({ code: SpanStatusCode.ERROR });
    }
    span.end(new Date(report.startEpochMs + durationMs));
  } finally {
    presetNextSpanId = void 0;
  }
}
function recordSendAckSpan(report, options) {
  try {
    const parsed2 = parseTraceparent(report.traceparent);
    if (parsed2 === void 0) return;
    const resolvedOptions = options ?? configuredOptions;
    if (resolvedOptions === void 0) return;
    const resolvedTracer = ensureSendTracer(resolvedOptions);
    if (resolvedTracer === void 0) return;
    const parentCtx = trace.setSpanContext(context.active(), {
      traceId: parsed2.traceId,
      spanId: parsed2.spanId,
      traceFlags: parsed2.traceFlags,
      isRemote: true
    });
    const startTime = new Date(report.enterEpochMs);
    const span = resolvedTracer.startSpan(
      "sand.send.ack",
      {
        kind: SpanKind.INTERNAL,
        startTime,
        attributes: {
          "sand.ack_ms": Math.round(report.ackMs),
          "sand.ack_outcome": report.outcome,
          "sand.is_fork": report.isFork,
          "sand.attachment_count": report.attachmentCount,
          ...report.clientNonce != null && report.clientNonce.length > 0 ? { "sand.client_nonce": report.clientNonce } : {},
          ...report.conversationId !== void 0 ? { "sand.conversation_id": report.conversationId } : {}
        }
      },
      parentCtx
    );
    if (report.outcome === "failed" || report.outcome === "timeout") {
      span.setStatus({ code: SpanStatusCode.ERROR, message: report.outcome });
    }
    span.end(new Date(report.enterEpochMs + Math.round(report.ackMs)));
    if (report.commitOffsetMs !== void 0 && report.commitMs !== void 0) {
      recordSendStageSpan({
        name: "commit-attachments",
        traceparent: report.traceparent,
        clientNonce: report.clientNonce,
        startEpochMs: report.enterEpochMs + Math.round(report.commitOffsetMs),
        durationMs: report.commitMs,
        attributes: { "sand.attachment_count": report.attachmentCount }
      });
    }
  } catch (error6) {
    reportDesktopEdgeFailure("send-trace", "send-span", error6);
  }
}

// src/electron-main/telemetry/desktop-startup-telemetry.ts
init_bounded();
init_registry();
var DESKTOP_STARTUP_STUCK_MS = 12e4;
function resolveDesktopTranslated(args) {
  if (args.platform !== "darwin") return "unknown";
  return args.runningUnderArm64Translation() ? "true" : "false";
}
function createDesktopStartupTracker(deps) {
  const startedAt = deps.monotonicNow();
  let phase = "app_ready_wait";
  let phaseStartedAt = startedAt;
  let windowStartedAt;
  let settled;
  let watchdogArmed = false;
  deps.report("info", { outcome: "start", phase, translated: deps.translated });
  const elapsedMs = () => String(Math.round(deps.monotonicNow() - startedAt));
  return {
    markPhase(next) {
      if (settled != null) return;
      phase = next;
      phaseStartedAt = deps.monotonicNow();
      if (next === "window") windowStartedAt = phaseStartedAt;
    },
    armStuckWatchdog() {
      if (watchdogArmed || settled != null) return;
      watchdogArmed = true;
      deps.scheduleStuck(() => {
        if (settled != null) return;
        deps.report("warn", {
          outcome: "stuck",
          translated: deps.translated,
          elapsed_ms: elapsedMs(),
          phase_elapsed_ms: String(Math.round(deps.monotonicNow() - phaseStartedAt)),
          ...sandErrorTags(SandError.desktopStartupStuck({ phase: brandLiteralEnum(phase) }))
        });
      });
    },
    noteReady() {
      if (settled != null) return;
      settled = "ready";
      const now = deps.monotonicNow();
      deps.report("info", {
        outcome: "ready",
        phase,
        translated: deps.translated,
        duration_ms: String(Math.round(now - startedAt)),
        window_ms: windowStartedAt === void 0 ? void 0 : String(Math.round(now - windowStartedAt))
      });
    },
    noteFailed(error6) {
      if (settled != null) return;
      settled = "failed";
      deps.report("error", {
        outcome: "failed",
        translated: deps.translated,
        duration_ms: elapsedMs(),
        ...sandErrorTags(SandError.desktopStartupFailed({ phase: brandLiteralEnum(phase) }))
      });
      deps.captureFailure(error6, phase);
    },
    cancel() {
      if (settled != null) return;
      settled = "cancelled";
    }
  };
}

// src/electron-main/telemetry/desktop-structured-log-spill.ts
var import_node_crypto21 = require("node:crypto");
var import_promises19 = require("node:fs/promises");
init_zod();
init_auth6();
init_cursor_token();

// src/shared/observability/structured-log-spill.ts
var DESKTOP_STRUCTURED_LOG_SPILL_MAX_ENTRIES = 1e3;

// src/electron-main/telemetry/desktop-structured-log-spill.ts
var DESKTOP_STRUCTURED_LOG_SPILL_MAX_BYTES = 1024 * 1024;
var DESKTOP_STRUCTURED_LOG_SPILL_MAX_AGE_MS = 18 * 60 * 60 * 1e3;
var DESKTOP_STRUCTURED_LOG_SPILL_FILE_NAME = "desktop-structured-log-spill.v1.json";
var DESKTOP_STRUCTURED_LOG_SPILL_EVENTS = [
  ACCESS_BLOCKED_EVENT,
  AGENT_LOAD_EVENT,
  AGENTS_UNREACHABLE_EVENT,
  ATTACHMENT_EDGE_FAILED_EVENT,
  BOX_DNS_DIAGNOSTIC_EVENT,
  BOX_REACHABILITY_EVENT,
  BOX_MIGRATION_WATCH_EVENT,
  BOX_REBUILD_ESCALATION_EVENT,
  BOX_REBUILD_PENDING_STALL_EVENT,
  BOX_REBUILD_STAGE_EVENT,
  BOX_RECREATE_VISIBLE_EVENT,
  BOX_SECRETS_PUSH_EVENT,
  BOX_SETUP_VISIBLE_EVENT,
  CONNECTOR_AUTH_EVENT,
  DESKTOP_COORDINATOR_LIFECYCLE_EVENT,
  DESKTOP_EDGE_FAILED_EVENT,
  DESKTOP_EVENT_LOOP_EVENT,
  DESKTOP_STARTUP_EVENT,
  DESKTOP_PROCESS_CRASH_EVENT,
  DESKTOP_RENDERER_LIFECYCLE_EVENT,
  DESKTOP_COORDINATOR_HANDOFF_EVENT,
  DESKTOP_LOCAL_EXEC_LIFECYCLE_EVENT,
  DESKTOP_SESSION_EVENT,
  DESKTOP_UNCLEAN_EXIT_EVENT,
  IMAGE_EDGE_FAILED_EVENT,
  MCP_DESKTOP_EDGE_FAILED_EVENT,
  REACTION_ACK_EVENT,
  RECOVERY_ACTION_EVENT,
  RENDER_STREAM_EVENT,
  RENDER_TTFR_EVENT,
  REPLICA_RESYNC_EVENT,
  RESYNC_COMPLETED_EVENT,
  SEND_ACK_EVENT,
  SEND_EVENT,
  SEND_JOURNAL_RESTORE_EVENT,
  TELEMETRY_SINK_EDGE_FAILED_EVENT,
  TRANSPORT_STREAM_DOWN_EVENT,
  UPDATE_APPLY_EVENT,
  UPDATE_CHECK_EVENT,
  UPDATE_OUTCOME_EVENT,
  UPDATE_PROMPT_EVENT,
  VNC_LIVENESS_EVENT
];
var DESKTOP_STRUCTURED_LOG_SPILL_EVENT_SET = new Set(
  DESKTOP_STRUCTURED_LOG_SPILL_EVENTS
);
var dropCounterSchema = external_exports.object({
  observed: external_exports.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  acknowledgedThrough: external_exports.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER)
}).strict().refine((counter) => counter.acknowledgedThrough <= counter.observed);
var dropCountersSchema = external_exports.object({
  ship_failed: dropCounterSchema,
  overflow_evicted: dropCounterSchema,
  replay_expired: dropCounterSchema,
  backend_dropped: dropCounterSchema,
  account_rotated: dropCounterSchema
}).strip();
var structuredLogRecordSchema = external_exports.object({
  level: external_exports.enum(["debug", "info", "warn", "error"]),
  message: external_exports.string().min(1).max(128),
  metadata: external_exports.record(external_exports.string()),
  timestamp: external_exports.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER)
}).strip();
var spillFileSchema = external_exports.object({
  version: external_exports.literal(1),
  accountSlot: external_exports.string().min(1).max(128),
  checkpoint: external_exports.object({
    counterId: external_exports.string().min(1).max(128),
    counters: dropCountersSchema,
    records: external_exports.array(structuredLogRecordSchema).max(DESKTOP_STRUCTURED_LOG_SPILL_MAX_ENTRIES)
  }).strip()
}).strip();
function errorCodeOf(error6) {
  if (error6 == null || typeof error6 !== "object" || !("code" in error6)) return void 0;
  return typeof error6.code === "string" ? error6.code : void 0;
}
function errorClassOf4(error6) {
  if (!(error6 instanceof Error)) return typeof error6;
  return error6.name.length > 0 ? error6.name : "Error";
}
function addCount(left, right) {
  return Math.min(Number.MAX_SAFE_INTEGER, left + right);
}
function mutableDropCounters(counters) {
  return {
    ship_failed: { ...counters.ship_failed },
    overflow_evicted: { ...counters.overflow_evicted },
    replay_expired: { ...counters.replay_expired },
    backend_dropped: { ...counters.backend_dropped },
    account_rotated: { ...counters.account_rotated }
  };
}
function recordDrop(counters, reason, count) {
  counters[reason].observed = addCount(counters[reason].observed, count);
}
function hasPendingDrops(counters) {
  return TELEMETRY_DROP_REASONS.some(
    (reason) => counters[reason].observed > counters[reason].acknowledgedThrough
  );
}
function spillPrefix({ accountSlot, counterId, counters }) {
  return `{"version":1,"accountSlot":${JSON.stringify(accountSlot)},"checkpoint":{"counterId":${JSON.stringify(counterId)},"counters":${JSON.stringify(counters)},"records":[`;
}
function normalizeState(state, nowMs) {
  const counters = mutableDropCounters(state.checkpoint.counters);
  const ageEligible = [];
  for (const entry of state.checkpoint.records) {
    if (!DESKTOP_STRUCTURED_LOG_SPILL_EVENT_SET.has(entry.message)) continue;
    if (nowMs - entry.timestamp > DESKTOP_STRUCTURED_LOG_SPILL_MAX_AGE_MS) {
      recordDrop(counters, "replay_expired", 1);
      continue;
    }
    ageEligible.push(entry);
  }
  const countStart = Math.max(0, ageEligible.length - DESKTOP_STRUCTURED_LOG_SPILL_MAX_ENTRIES);
  recordDrop(counters, "overflow_evicted", countStart);
  const candidates = ageEligible.slice(countStart);
  const encodedRecords = candidates.map((entry) => JSON.stringify(entry));
  let encodedRecordBytes = encodedRecords.reduce(
    (total, entry) => total + Buffer.byteLength(entry, "utf8"),
    0
  );
  let byteStart = 0;
  while (byteStart < encodedRecords.length) {
    const prefixBytes = Buffer.byteLength(
      spillPrefix({
        accountSlot: state.accountSlot,
        counterId: state.checkpoint.counterId,
        counters
      }),
      "utf8"
    );
    const commaBytes = Math.max(0, encodedRecords.length - byteStart - 1);
    if (prefixBytes + encodedRecordBytes + commaBytes + Buffer.byteLength("]}}\n") <= DESKTOP_STRUCTURED_LOG_SPILL_MAX_BYTES) {
      break;
    }
    encodedRecordBytes -= Buffer.byteLength(encodedRecords[byteStart] ?? "", "utf8");
    byteStart += 1;
    recordDrop(counters, "overflow_evicted", 1);
  }
  const normalized = {
    accountSlot: state.accountSlot,
    checkpoint: {
      counterId: state.checkpoint.counterId,
      counters,
      records: candidates.slice(byteStart)
    }
  };
  const encoded = spillPrefix({
    accountSlot: normalized.accountSlot,
    counterId: normalized.checkpoint.counterId,
    counters: normalized.checkpoint.counters
  }) + encodedRecords.slice(byteStart).join(",") + "]}}\n";
  return { state: normalized, encoded };
}
function desktopStructuredLogAccountSlot(status) {
  if (status.kind === "logging-in") return void 0;
  const slot = cursorAccountSlot(status);
  if (slot == null) return "logged-out";
  return (0, import_node_crypto21.createHash)("sha256").update(slot).digest("hex");
}
function desktopStructuredLogAccountSlotForToken(accessToken) {
  const authId = parseJwtPayload(accessToken)?.sub;
  if (authId == null || authId.length === 0) return void 0;
  return desktopStructuredLogAccountSlot({ kind: "logged-in", authId });
}
function fanOutCursorAuthAccountSlot(status, tracker, telemetry) {
  const accountSlot = desktopStructuredLogAccountSlot(status);
  tracker?.noteAccountSlot(accountSlot);
  void telemetry?.setAccountSlot(accountSlot);
}
var FileDesktopStructuredLogSpill = class {
  constructor(options) {
    this.options = options;
  }
  options;
  operationChain = Promise.resolve();
  load(accountSlot) {
    return this.enqueue(() => this.loadNow(accountSlot));
  }
  replace(state) {
    return this.enqueue(() => this.replaceNow(state));
  }
  clear() {
    return this.enqueue(() => this.clearNow());
  }
  enqueue(operation) {
    const result = this.operationChain.then(operation);
    this.operationChain = result.then(
      () => void 0,
      () => void 0
    );
    return result;
  }
  failure(operation, errorClass) {
    const failure = { operation, errorClass };
    this.options.onFailure?.(failure);
    return { kind: "failed", failure };
  }
  loadFailure(errorClass, preservesFile) {
    const failure = {
      operation: "load",
      errorClass
    };
    this.options.onFailure?.(failure);
    return { kind: "failed", failure, preservesFile };
  }
  async loadNow(accountSlot) {
    let size;
    try {
      size = (await (0, import_promises19.stat)(this.options.path)).size;
    } catch (error6) {
      if (errorCodeOf(error6) === "ENOENT") return { kind: "empty" };
      return this.loadFailure(errorClassOf4(error6), true);
    }
    if (size > DESKTOP_STRUCTURED_LOG_SPILL_MAX_BYTES) {
      await this.discardInvalidFile();
      return this.loadFailure("SpillFileOversize", false);
    }
    let raw;
    try {
      raw = await (0, import_promises19.readFile)(this.options.path, "utf8");
    } catch (error6) {
      return this.loadFailure(errorClassOf4(error6), true);
    }
    let parsed2;
    try {
      parsed2 = JSON.parse(raw);
    } catch (error6) {
      await this.discardInvalidFile();
      return this.loadFailure(errorClassOf4(error6), false);
    }
    const intake = spillFileSchema.safeParse(parsed2);
    if (!intake.success) {
      await this.discardInvalidFile();
      return this.loadFailure("SpillFileInvalid", false);
    }
    if (intake.data.accountSlot !== accountSlot) {
      return this.loadResultAfterClear(await this.clearNow());
    }
    const normalized = normalizeState(intake.data, (this.options.now ?? Date.now)());
    if (normalized.state.checkpoint.records.length === 0 && !hasPendingDrops(normalized.state.checkpoint.counters)) {
      return this.loadResultAfterClear(await this.clearNow());
    }
    if (normalized.encoded !== raw) {
      const stored = await this.writeState(normalized);
      if (stored.kind === "failed") {
        return { kind: "loaded", state: normalized.state };
      }
    }
    return { kind: "loaded", state: normalized.state };
  }
  loadResultAfterClear(result) {
    if (result.kind === "empty") return result;
    return { ...result, preservesFile: false };
  }
  async replaceNow(state) {
    const normalized = normalizeState(state, (this.options.now ?? Date.now)());
    if (normalized.state.checkpoint.records.length === 0 && !hasPendingDrops(normalized.state.checkpoint.counters)) {
      return this.clearNow();
    }
    return this.writeState(normalized);
  }
  async writeState(normalized) {
    try {
      await writeFileAtomic(this.options.path, Buffer.from(normalized.encoded, "utf8"), {
        mode: 384
      });
      return { kind: "stored", state: normalized.state };
    } catch (error6) {
      return this.failure("replace", errorClassOf4(error6));
    }
  }
  async clearNow() {
    try {
      await (0, import_promises19.unlink)(this.options.path);
      return { kind: "empty" };
    } catch (error6) {
      if (errorCodeOf(error6) === "ENOENT") return { kind: "empty" };
      return this.failure("clear", errorClassOf4(error6));
    }
  }
  async discardInvalidFile() {
    try {
      await (0, import_promises19.unlink)(this.options.path);
    } catch (error6) {
      if (errorCodeOf(error6) === "ENOENT") return;
      this.options.onFailure?.({
        operation: "clear",
        errorClass: errorClassOf4(error6)
      });
    }
  }
};
function createDesktopStructuredLogSpill(options) {
  return new FileDesktopStructuredLogSpill(options);
}

// src/electron-main/telemetry/desktop-structured-log-telemetry.ts
init_scheduling();
var DESKTOP_TELEMETRY_FLUSH_TICK_MS = 3e3;
var DesktopStructuredLogAccountIdentityError = class extends Error {
  constructor() {
    super("Desktop telemetry account identity is unavailable.");
    this.name = "DesktopStructuredLogAccountIdentityError";
  }
};
function requireDesktopStructuredLogAccessToken(options) {
  if (options.currentAccountSlot == null || desktopStructuredLogAccountSlotForToken(options.accessToken) !== options.currentAccountSlot) {
    throw new DesktopStructuredLogAccountIdentityError();
  }
  return options.accessToken;
}
function createDesktopStructuredLogAccessTokenResolver(options) {
  return async (request3) => requireDesktopStructuredLogAccessToken({
    accessToken: await options.getAccessToken(request3),
    currentAccountSlot: options.currentAccountSlot()
  });
}
var SandDesktopStructuredLogTelemetry = class _SandDesktopStructuredLogTelemetry {
  accountTransport;
  anonymousSigninTransport;
  spill;
  spillWritable;
  spillOnDisk;
  spillRevision = 0;
  flushChain = Promise.resolve(true);
  accountSlot;
  accountTransition = Promise.resolve();
  accountTransitionGeneration = 0;
  accountTransitionEntries = [];
  accountTransitionOverflow = 0;
  accountTransitionPriorOverflow = 0;
  accountTransitionDiscarded = 0;
  accountReady = true;
  static async create(options) {
    if (process.env.SAND_DISABLE_TELEMETRY === "1") {
      await options.spill?.clear();
      return new _SandDesktopStructuredLogTelemetry(options);
    }
    let loaded = { kind: "empty" };
    if (options.spill != null && options.accountSlot != null) {
      loaded = await options.spill.load(options.accountSlot);
    }
    const telemetry = new _SandDesktopStructuredLogTelemetry(
      options,
      loaded.kind === "loaded" ? loaded.state : void 0,
      loaded.kind !== "failed" || !loaded.preservesFile,
      loaded.kind === "loaded" || loaded.kind === "failed" && loaded.preservesFile
    );
    if (loaded.kind === "loaded") {
      void telemetry.flushNow();
    }
    return telemetry;
  }
  constructor(options, loaded, spillWritable = true, spillOnDisk = false) {
    this.spill = options.spill;
    this.spillWritable = spillWritable;
    this.spillOnDisk = spillOnDisk;
    this.accountSlot = options.accountSlot;
    const platformTags = {
      client: "sand",
      "client.type": "sand",
      "client.machine_id": options.machineId,
      client_version: options.clientVersion,
      app_version: options.appVersion ?? (true ? "0.18.0" : "unknown"),
      arch: process.arch,
      platform: process.platform
    };
    this.accountTransport = new StructuredLogTransport({
      key: SAND_LOG_KEY,
      platformTags,
      createClient: options.createClient,
      polling: createPollingPolicy2({
        name: "sand-desktop-structured-log-flush",
        intervalMs: DESKTOP_TELEMETRY_FLUSH_TICK_MS
      }),
      submitDeadline: createDeadlinePolicy2({
        name: "sand-desktop-structured-log-submit",
        timeoutMs: STRUCTURED_LOG_SUBMIT_DEADLINE_MS
      }),
      disabled: process.env.SAND_DISABLE_TELEMETRY === "1",
      initialCheckpoint: loaded?.checkpoint,
      retainUndeliveredOnDispose: true
    });
    this.accountTransport.setFlushSettledListener(() => this.syncSpillAfterTransportFlush());
    this.anonymousSigninTransport = new StructuredLogTransport({
      key: SAND_LOG_KEY,
      platformTags,
      createClient: options.createAnonymousClient,
      polling: createPollingPolicy2({
        name: "sand-desktop-signin-flush",
        intervalMs: DESKTOP_TELEMETRY_FLUSH_TICK_MS
      }),
      submitDeadline: createDeadlinePolicy2({
        name: "sand-desktop-signin-submit",
        timeoutMs: STRUCTURED_LOG_SUBMIT_DEADLINE_MS
      }),
      disabled: process.env.SAND_DISABLE_TELEMETRY === "1"
    });
  }
  reportAgentLoad(level, metadata) {
    this.enqueue(level, AGENT_LOAD_EVENT, metadata);
  }
  reportBoxSetupVisible(level, metadata) {
    this.enqueue(level, BOX_SETUP_VISIBLE_EVENT, metadata);
  }
  reportBoxRecreateVisible(level, metadata) {
    this.enqueue(level, BOX_RECREATE_VISIBLE_EVENT, metadata);
  }
  reportBoxRebuildStage(level, metadata) {
    this.enqueue(level, BOX_REBUILD_STAGE_EVENT, metadata);
  }
  reportBoxRebuildEscalation(level, metadata) {
    this.enqueue(level, BOX_REBUILD_ESCALATION_EVENT, metadata);
  }
  reportBoxRebuildPendingStall(metadata) {
    this.enqueue("warn", BOX_REBUILD_PENDING_STALL_EVENT, metadata);
  }
  reportBoxMigrationWatch(level, metadata) {
    this.enqueue(level, BOX_MIGRATION_WATCH_EVENT, metadata);
  }
  reportBoxSecretsPush(level, metadata) {
    this.enqueue(level, BOX_SECRETS_PUSH_EVENT, metadata);
  }
  reportReplicaResync(level, metadata) {
    this.enqueue(level, REPLICA_RESYNC_EVENT, metadata);
  }
  reportSendJournalRestore(level, metadata) {
    this.enqueue(level, SEND_JOURNAL_RESTORE_EVENT, metadata);
  }
  reportResyncCompleted(level, metadata) {
    this.enqueue(level, RESYNC_COMPLETED_EVENT, metadata);
  }
  reportBoxReachability(level, metadata) {
    this.enqueue(level, BOX_REACHABILITY_EVENT, metadata);
  }
  reportBoxDnsDiagnostic(metadata) {
    this.enqueue("warn", BOX_DNS_DIAGNOSTIC_EVENT, metadata);
  }
  reportAgentsUnreachable(level, metadata) {
    this.enqueue(level, AGENTS_UNREACHABLE_EVENT, metadata);
  }
  reportAccessBlocked(level, metadata) {
    this.enqueue(level, ACCESS_BLOCKED_EVENT, metadata);
  }
  reportTransportStreamDown(level, metadata) {
    this.enqueue(level, TRANSPORT_STREAM_DOWN_EVENT, metadata);
  }
  reportCoordinatorLifecycle(level, metadata) {
    this.enqueue(level, DESKTOP_COORDINATOR_LIFECYCLE_EVENT, metadata);
  }
  reportRecoveryAction(level, metadata) {
    this.enqueue(level, RECOVERY_ACTION_EVENT, metadata);
  }
  reportVncSession(level, metadata) {
    this.enqueue(level, VNC_SESSION_EVENT, metadata);
  }
  reportVncLiveness(level, metadata) {
    this.enqueue(level, VNC_LIVENESS_EVENT, metadata);
  }
  reportVncAssetFail(metadata) {
    this.enqueue("warn", VNC_ASSET_FAIL_EVENT, metadata);
  }
  reportAttachmentEdgeFailure(failure) {
    this.enqueue("warn", ATTACHMENT_EDGE_FAILED_EVENT, {
      leg: failure.leg,
      error_class: failure.errorClass
    });
  }
  reportImageEdgeFailure(failure) {
    this.enqueue("warn", IMAGE_EDGE_FAILED_EVENT, {
      leg: failure.leg,
      error_class: failure.errorClass
    });
  }
  reportMcpDesktopEdgeFailure(failure) {
    this.enqueue("warn", MCP_DESKTOP_EDGE_FAILED_EVENT, {
      leg: failure.leg,
      error_class: failure.errorClass
    });
  }
  reportConnectorAuth(report) {
    const { level, metadata } = connectorAuthTelemetry(report, "desktop");
    this.enqueue(level, CONNECTOR_AUTH_EVENT, metadata);
  }
  reportTelemetrySinkEdgeFailure(failure) {
    this.enqueue("warn", TELEMETRY_SINK_EDGE_FAILED_EVENT, {
      sink: failure.sink,
      error_class: failure.errorClass
    });
  }
  reportDesktopEdgeFailure(failure) {
    this.enqueue("warn", DESKTOP_EDGE_FAILED_EVENT, {
      area: failure.area,
      leg: failure.leg,
      error_class: failure.errorClass
    });
  }
  reportDesktopStartup(level, metadata) {
    this.enqueue(level, DESKTOP_STARTUP_EVENT, metadata);
  }
  reportDesktopEventLoop(metadata) {
    this.enqueue("warn", DESKTOP_EVENT_LOOP_EVENT, metadata);
  }
  setFlushTickListener(listener) {
    this.accountTransport.setFlushTickListener(listener);
  }
  reportDesktopProcessCrash(level, metadata) {
    this.enqueue(level, DESKTOP_PROCESS_CRASH_EVENT, metadata);
  }
  reportDesktopRendererLifecycle(level, metadata) {
    this.enqueue(level, DESKTOP_RENDERER_LIFECYCLE_EVENT, metadata);
  }
  reportDesktopCoordinatorHandoff(level, metadata) {
    this.enqueue(level, DESKTOP_COORDINATOR_HANDOFF_EVENT, metadata);
  }
  reportDesktopLocalExecLifecycle(level, metadata) {
    this.enqueue(level, DESKTOP_LOCAL_EXEC_LIFECYCLE_EVENT, metadata);
  }
  reportDesktopUncleanExit(level, metadata) {
    this.enqueue(level, DESKTOP_UNCLEAN_EXIT_EVENT, metadata);
  }
  reportOpenComputer(level, metadata) {
    this.enqueue(level, OPEN_COMPUTER_EVENT, metadata);
  }
  reportSendLatency(level, metadata) {
    this.enqueue(level, SEND_EVENT, metadata);
  }
  reportSendAck(level, metadata) {
    this.enqueue(level, SEND_ACK_EVENT, metadata);
  }
  reportReactionAck(level, metadata) {
    this.enqueue(level, REACTION_ACK_EVENT, metadata);
  }
  reportRenderTtfr(level, metadata) {
    this.enqueue(level, RENDER_TTFR_EVENT, metadata);
  }
  reportRenderStream(level, metadata) {
    this.enqueue(level, RENDER_STREAM_EVENT, metadata);
  }
  reportUpdateOutcome(level, metadata) {
    this.enqueue(level, UPDATE_OUTCOME_EVENT, metadata);
  }
  reportUpdateCheck(level, metadata) {
    this.enqueue(level, UPDATE_CHECK_EVENT, metadata);
  }
  reportUpdatePrompt(level, metadata) {
    this.enqueue(level, UPDATE_PROMPT_EVENT, metadata);
  }
  reportUpdateApply(level, metadata) {
    this.enqueue(level, UPDATE_APPLY_EVENT, metadata);
  }
  reportDesktopSignin(level, metadata) {
    this.anonymousSigninTransport.enqueue(level, DESKTOP_SIGNIN_EVENT, metadata);
  }
  reportDesktopSession(level, metadata) {
    this.enqueue(level, DESKTOP_SESSION_EVENT, metadata);
  }
  reportClientFailure(failure) {
    this.enqueue(failure.level, failure.event, failure.metadata);
  }
  currentAccountSlot() {
    return this.accountSlot;
  }
  setAccountSlot(accountSlot) {
    if (accountSlot == null || this.spill == null || accountSlot === this.accountSlot) {
      return this.accountTransition;
    }
    this.accountSlot = accountSlot;
    this.spillRevision += 1;
    this.accountReady = false;
    this.accountTransitionDiscarded = Math.min(
      Number.MAX_SAFE_INTEGER,
      this.accountTransitionDiscarded + this.accountTransitionEntries.length
    );
    this.accountTransitionPriorOverflow = Math.min(
      Number.MAX_SAFE_INTEGER,
      this.accountTransitionPriorOverflow + this.accountTransitionOverflow
    );
    this.accountTransitionEntries = [];
    this.accountTransitionOverflow = 0;
    this.accountTransitionGeneration += 1;
    const generation = this.accountTransitionGeneration;
    const reset = async () => {
      await this.accountTransport.clearPending();
      if (this.spillWritable && this.spill != null) {
        const cleared = await this.spill.clear();
        if (cleared.kind === "empty") this.spillOnDisk = false;
      }
      if (generation !== this.accountTransitionGeneration) return;
      const entries = this.accountTransitionEntries;
      const overflowEvicted = Math.min(
        Number.MAX_SAFE_INTEGER,
        this.accountTransitionOverflow + this.accountTransitionPriorOverflow
      );
      const accountRotated = this.accountTransitionDiscarded;
      this.accountTransitionEntries = [];
      this.accountTransitionOverflow = 0;
      this.accountTransitionPriorOverflow = 0;
      this.accountTransitionDiscarded = 0;
      if (overflowEvicted > 0) {
        this.accountTransport.recordDropped("overflow_evicted", overflowEvicted);
      }
      if (accountRotated > 0) {
        this.accountTransport.recordDropped("account_rotated", accountRotated);
      }
      this.accountReady = true;
      for (const entry of entries) {
        this.accountTransport.enqueueAt(entry.level, entry.event, entry.metadata, entry.timestamp);
      }
    };
    this.accountTransition = this.accountTransition.then(reset, reset);
    return this.accountTransition;
  }
  flushNow() {
    const run = this.flushChain.then(
      () => this.flushOnce(),
      () => this.flushOnce()
    );
    this.flushChain = run;
    return run;
  }
  async flushOnce() {
    await this.accountTransition;
    const accountGeneration = this.accountTransitionGeneration;
    this.spillRevision += 1;
    const spillRevision = this.spillRevision;
    const [accountDrained, anonymousSigninDrained] = await Promise.all([
      this.accountTransport.flushNow(),
      this.anonymousSigninTransport.flushNow()
    ]);
    if (accountGeneration !== this.accountTransitionGeneration) {
      return this.flushOnce();
    }
    if (!this.spillWritable || this.spill == null || this.accountSlot == null) {
      return accountDrained && anonymousSigninDrained;
    }
    if (!accountDrained) {
      await this.spillPending();
      return false;
    }
    if (!this.spillOnDisk) return anonymousSigninDrained;
    if (spillRevision !== this.spillRevision) {
      await this.spillPending();
      return false;
    }
    const cleared = await this.spill.clear();
    if (cleared.kind === "empty") this.spillOnDisk = false;
    return cleared.kind === "empty" && anonymousSigninDrained;
  }
  async spillPending() {
    await this.accountTransition;
    this.spillRevision += 1;
    if (!this.spillWritable || this.spill == null || this.accountSlot == null) {
      return;
    }
    this.spillOnDisk = true;
    await this.replaceSpillWithCheckpoint();
  }
  async syncSpillAfterTransportFlush() {
    if (!this.spillOnDisk || !this.spillWritable || !this.accountReady || this.spill == null || this.accountSlot == null) {
      return;
    }
    await this.replaceSpillWithCheckpoint();
  }
  async replaceSpillWithCheckpoint() {
    if (this.spill == null || this.accountSlot == null) return;
    const result = await this.spill.replace({
      accountSlot: this.accountSlot,
      checkpoint: this.accountTransport.captureCheckpoint()
    });
    if (result.kind === "stored") this.spillOnDisk = true;
    if (result.kind === "empty") this.spillOnDisk = false;
  }
  async dispose() {
    await this.accountTransition;
    await this.flushChain;
    await this.spillPending();
    const spillRevision = this.spillRevision;
    const [accountDrained] = await Promise.all([
      this.accountTransport.dispose(),
      this.anonymousSigninTransport.dispose()
    ]);
    if (accountDrained && spillRevision === this.spillRevision && this.spillWritable && this.spill != null) {
      const cleared = await this.spill.clear();
      if (cleared.kind === "empty") this.spillOnDisk = false;
      return;
    }
    await this.spillPending();
  }
  enqueue(level, event, metadata) {
    if (this.spillWritable) this.spillRevision += 1;
    if (!this.accountReady) {
      this.accountTransitionEntries.push({
        level,
        event,
        metadata: { ...metadata },
        timestamp: Date.now()
      });
      if (this.accountTransitionEntries.length > DESKTOP_STRUCTURED_LOG_SPILL_MAX_ENTRIES) {
        this.accountTransitionEntries.shift();
        this.accountTransitionOverflow = Math.min(
          Number.MAX_SAFE_INTEGER,
          this.accountTransitionOverflow + 1
        );
      }
      return;
    }
    this.accountTransport.enqueue(level, event, metadata);
  }
};
function createDesktopStructuredLogAccountSlotProvider(initialAccountSlot) {
  let telemetry;
  return {
    currentAccountSlot: () => telemetry?.currentAccountSlot() ?? initialAccountSlot,
    attach: (value) => {
      telemetry = value;
    }
  };
}

// src/electron-main/telemetry/desktop-unclean-exit-telemetry.ts
var import_node_fs37 = require("node:fs");
init_zod();
init_registry();
init_desktop_edge_failures();

// src/electron-main/update/apply-marker.ts
var import_node_fs36 = require("node:fs");
init_zod();
init_bounded();
init_registry();
init_desktop_edge_failures();

// src/electron-main/update/update-telemetry.ts
init_registry();

// src/electron-main/update/update-feed.ts
init_zod();

// src/electron-main/update/update-version.ts
var RELEASE_PATTERN = /^(\d+)\.(\d+)\.(\d+)$/;
function parseVersion(version4) {
  const hyphenIndex = version4.indexOf("-");
  const releasePart = hyphenIndex === -1 ? version4 : version4.slice(0, hyphenIndex);
  const prereleasePart = hyphenIndex === -1 ? null : version4.slice(hyphenIndex + 1);
  const match2 = RELEASE_PATTERN.exec(releasePart);
  if (match2 == null) {
    return null;
  }
  const prerelease = prereleasePart == null ? [] : prereleasePart.split(".");
  if (prerelease.some((id) => id.length === 0)) {
    return null;
  }
  return {
    release: [Number(match2[1]), Number(match2[2]), Number(match2[3])],
    prerelease
  };
}
function compareIdentifiers(a, b2) {
  const aIsNumeric = /^\d+$/.test(a);
  const bIsNumeric = /^\d+$/.test(b2);
  if (aIsNumeric && bIsNumeric) {
    return Math.sign(Number(a) - Number(b2));
  }
  if (aIsNumeric) return -1;
  if (bIsNumeric) return 1;
  if (a < b2) return -1;
  if (a > b2) return 1;
  return 0;
}
var SandVersionCompareError = class extends Error {
};
function compareVersions(a, b2) {
  const parsedA = parseVersion(a);
  const parsedB = parseVersion(b2);
  if (parsedA == null || parsedB == null) {
    throw new SandVersionCompareError(`Cannot compare versions "${a}" and "${b2}"`);
  }
  for (let i = 0; i < 3; i++) {
    const diff = parsedA.release[i] - parsedB.release[i];
    if (diff !== 0) {
      return Math.sign(diff);
    }
  }
  if (parsedA.prerelease.length === 0 && parsedB.prerelease.length === 0) {
    return 0;
  }
  if (parsedA.prerelease.length === 0) return 1;
  if (parsedB.prerelease.length === 0) return -1;
  const length = Math.min(parsedA.prerelease.length, parsedB.prerelease.length);
  for (let i = 0; i < length; i++) {
    const diff = compareIdentifiers(parsedA.prerelease[i], parsedB.prerelease[i]);
    if (diff !== 0) {
      return diff;
    }
  }
  return Math.sign(parsedA.prerelease.length - parsedB.prerelease.length);
}
function isNewerVersion(candidate, current) {
  return compareVersions(candidate, current) > 0;
}
function isPrerelease(version4) {
  const parsed2 = parseVersion(version4);
  return parsed2 != null && parsed2.prerelease.length > 0;
}

// src/electron-main/update/update-feed.ts
var SAND_UPDATE_PLATFORM = "darwin-arm64";
var SAND_UPDATE_PLATFORM_DARWIN_X64 = "darwin-x64";
var SAND_UPDATE_PLATFORM_WIN32 = "win32-x64-user";
var SAND_UPDATE_PLATFORM_WIN32_ARM64 = "win32-arm64-user";
function resolveUpdatePlatform(platform2, arch2) {
  if (platform2 === "win32") {
    return arch2 === "arm64" ? SAND_UPDATE_PLATFORM_WIN32_ARM64 : SAND_UPDATE_PLATFORM_WIN32;
  }
  if (platform2 === "darwin" && arch2 === "x64") {
    return SAND_UPDATE_PLATFORM_DARWIN_X64;
  }
  return SAND_UPDATE_PLATFORM;
}
function updateResponseKind(platform2) {
  return platform2.startsWith("darwin") ? "squirrel" : "iupdate";
}
var DEFAULT_UPDATE_BASE_URL = "https://api2.cursor.sh/updates";
function appNameForTrack(track) {
  switch (track) {
    case "stable":
      return "sand";
    case "nightly":
      return "sand-nightly";
    case "dogfood":
      return "sand-dogfood";
  }
}
var squirrelResponseSchema = external_exports.object({
  url: external_exports.string().url(),
  name: external_exports.string().min(1)
});
var iUpdateResponseSchema = external_exports.object({
  url: external_exports.string().url(),
  version: external_exports.string().min(1),
  sha256hash: external_exports.string().min(1).optional()
});
var UpdateHttpStatusError = class extends Error {
  constructor(status, url3) {
    super(`Update server returned HTTP ${status} for ${url3}`);
    this.status = status;
    this.name = "UpdateHttpStatusError";
  }
  status;
};
var UpdateResponseFormatError = class extends Error {
  constructor(detail) {
    super(`Malformed update response: ${detail}`);
    this.name = "UpdateResponseFormatError";
  }
};
function buildUpdateRequestUrl(baseUrl, track, currentVersion, machineId, platform2 = SAND_UPDATE_PLATFORM) {
  const base = baseUrl.replace(/\/+$/, "");
  const app38 = appNameForTrack(track);
  const url3 = `${base}/api/update/${platform2}/${app38}/${currentVersion}/${machineId}/stable`;
  const currentTrack = parseVersion(currentVersion)?.prerelease[0] ?? "stable";
  return currentTrack === track ? url3 : `${url3}?trackChanged=1`;
}
function parseUpdateResponse(payload, kind = "squirrel") {
  if (kind === "iupdate") {
    const parsed3 = iUpdateResponseSchema.safeParse(payload);
    if (!parsed3.success) {
      throw new UpdateResponseFormatError(parsed3.error.message);
    }
    return {
      version: parsed3.data.version,
      url: parsed3.data.url,
      ...parsed3.data.sha256hash != null ? { sha256: parsed3.data.sha256hash } : {}
    };
  }
  const parsed2 = squirrelResponseSchema.safeParse(payload);
  if (!parsed2.success) {
    throw new UpdateResponseFormatError(parsed2.error.message);
  }
  return {
    version: parsed2.data.name,
    url: parsed2.data.url,
    name: `${SAND_PRODUCT_DISPLAY_NAME} ${parsed2.data.name}`
  };
}

// src/electron-main/update/update-telemetry.ts
function classifyUpdateCheckError(error6) {
  if (error6 instanceof UpdateHttpStatusError) {
    return SandError.updateFeedHttpStatus({ httpStatus: error6.status });
  }
  if (error6 instanceof UpdateResponseFormatError) return SandError.updateFeedMalformed();
  return SandError.updateFeedFetchFailed();
}
var UPDATE_DISABLED_ERRORS = {
  "disabled-by-env": SandError.updateDisabledByEnv,
  "lab-build": SandError.updateDisabledLabBuild,
  "not-packaged": SandError.updateDisabledNotPackaged,
  "unsupported-platform": SandError.updateDisabledUnsupportedPlatform
};
function updateDisabledError(reason) {
  return UPDATE_DISABLED_ERRORS[reason]();
}
var CHECK_CAUSE_BY_ERROR_NAME = {
  updateFeedFetchFailed: "fetch_throw",
  updateFeedHttpStatus: "http_non_ok",
  updateFeedMalformed: "malformed_body",
  updateCheckAborted: "aborted",
  updateDisabledByEnv: "disabled-by-env",
  updateDisabledLabBuild: "lab-build",
  updateDisabledNotPackaged: "not-packaged",
  updateDisabledUnsupportedPlatform: "unsupported-platform"
};
var checkCauseByErrorName = new Map(
  Object.entries(CHECK_CAUSE_BY_ERROR_NAME)
);
function updateCheckCauseForError(error6) {
  if (error6 === void 0) return void 0;
  return checkCauseByErrorName.get(SAND_ERROR_DEFINITIONS[sandErrorWireCode(error6)].name);
}
function updateDirection(targetVersion, currentVersion) {
  if (targetVersion === void 0 || parseVersion(targetVersion) == null || parseVersion(currentVersion) == null) {
    return "unknown";
  }
  const order = compareVersions(targetVersion, currentVersion);
  if (order > 0) return "upgrade";
  if (order < 0) return "downgrade";
  return "same";
}
function updateOutcomeToTelemetry(report) {
  return {
    level: report.outcome === "staged" ? "info" : "warn",
    metadata: {
      outcome: report.outcome,
      phase: report.phase,
      track: report.track,
      direction: updateDirection(report.targetVersion, report.currentVersion),
      target_version: report.targetVersion,
      error_class: report.errorClass
    }
  };
}
function updateCheckToTelemetry(report) {
  const cause = updateCheckCauseForError(report.error);
  return {
    level: report.result === "error" && cause !== "aborted" ? "warn" : "info",
    metadata: {
      action: report.action,
      check_seq: String(report.seq),
      trigger: report.trigger,
      track: report.track,
      result: report.result,
      cause,
      error_class: report.errorClass,
      direction: report.targetVersion === void 0 ? void 0 : updateDirection(report.targetVersion, report.currentVersion),
      target_version: report.targetVersion,
      duration_ms: report.durationMs === void 0 ? void 0 : String(Math.round(report.durationMs)),
      staged_version: report.stagedVersion,
      staged_age_ms: report.stagedAgeMs === void 0 ? void 0 : String(Math.round(report.stagedAgeMs)),
      flags_age_ms: report.flagsAgeMs === void 0 ? void 0 : String(Math.round(report.flagsAgeMs)),
      ...report.error === void 0 ? {} : sandErrorTags(report.error)
    }
  };
}
var APPLY_ALERT_OUTCOMES = /* @__PURE__ */ new Set([
  "confirmed_late",
  "stale_version"
]);
function updateApplyToTelemetry(report) {
  return {
    level: APPLY_ALERT_OUTCOMES.has(report.outcome) ? "warn" : "info",
    metadata: {
      outcome: report.outcome,
      mechanism: report.mechanism,
      target_version: report.targetVersion,
      from_version: report.fromVersion,
      phase: report.phase,
      duration_ms: report.durationMs === void 0 ? void 0 : String(Math.round(report.durationMs)),
      relaunch_gap_ms: report.relaunchGapBucketMs === void 0 ? void 0 : String(report.relaunchGapBucketMs),
      superseding_version: report.supersedingVersion,
      ...report.error === void 0 ? {} : sandErrorTags(report.error)
    }
  };
}
function createUpdateTelemetryRelay(cap = 64) {
  let attached = null;
  const pending = [];
  const deliver = (send) => {
    if (attached != null) {
      send(attached);
    } else if (pending.length < cap) {
      pending.push(send);
    }
  };
  return {
    reportOutcome: (report) => {
      const { level, metadata } = updateOutcomeToTelemetry(report);
      deliver((sink2) => sink2.reportUpdateOutcome(level, metadata));
    },
    reportCheck: (report) => {
      const { level, metadata } = updateCheckToTelemetry(report);
      deliver((sink2) => sink2.reportUpdateCheck(level, metadata));
    },
    reportApply: (report) => {
      const { level, metadata } = updateApplyToTelemetry(report);
      deliver((sink2) => sink2.reportUpdateApply(level, metadata));
    },
    attach: (sink2) => {
      attached = sink2;
      for (const send of pending.splice(0)) send(sink2);
    }
  };
}
var PROMPT_SURFACES = /* @__PURE__ */ new Set(["footer_pill", "account_menu", "palette", "settings", "blocker"]);
var PROMPT_ACTIONS = /* @__PURE__ */ new Set(["shown", "clicked", "confirmed", "canceled", "refused_superseded"]);
var PROMPT_KINDS = /* @__PURE__ */ new Set(["check", "progress", "ready", "error", "disabled"]);
var VERSION_SHAPE = /^[0-9A-Za-z.+-]{1,64}$/;
function isValidUpdatePromptReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.surface === "string" && PROMPT_SURFACES.has(report.surface) && typeof report.action === "string" && PROMPT_ACTIONS.has(report.action) && typeof report.kind === "string" && PROMPT_KINDS.has(report.kind) && (report.targetVersion === void 0 || typeof report.targetVersion === "string" && VERSION_SHAPE.test(report.targetVersion));
}
function updatePromptToTelemetry(report) {
  return {
    level: "info",
    metadata: {
      surface: report.surface,
      action: report.action,
      kind: report.kind,
      target_version: report.targetVersion
    }
  };
}

// src/electron-main/update/apply-marker.ts
var applyMarkerSchema = external_exports.object({
  version: external_exports.literal(1),
  phase: external_exports.enum(["staged", "requested", "spawned", "spawn_failed"]),
  mechanism: external_exports.enum(["squirrel", "nsis"]),
  targetVersion: external_exports.string().regex(VERSION_SHAPE),
  fromVersion: external_exports.string().regex(VERSION_SHAPE),
  stagedAtMs: external_exports.number(),
  requestedAtMs: external_exports.number().optional(),
  spawnErrno: external_exports.string().regex(/^[0-9A-Za-z._|:-]{1,64}$/).optional()
});
function errnoCodeOf(error6) {
  if (!(error6 instanceof Error)) return void 0;
  const code = error6.code;
  return typeof code === "string" ? code : void 0;
}
function createUpdateApplyMarkerStore(markerPath, nowMs = Date.now) {
  let current;
  const remove = () => {
    try {
      (0, import_node_fs36.rmSync)(markerPath, { force: true });
    } catch (error6) {
      reportDesktopEdgeFailure("update", "marker-clear", error6);
    }
  };
  const load2 = () => {
    let raw;
    try {
      raw = (0, import_node_fs36.readFileSync)(markerPath, "utf8");
    } catch (error6) {
      if (error6.code !== "ENOENT") {
        reportDesktopEdgeFailure("update", "marker-read", error6);
      }
      return null;
    }
    try {
      return applyMarkerSchema.parse(JSON.parse(raw));
    } catch (error6) {
      reportDesktopEdgeFailure("update", "marker-read", error6);
      remove();
      return null;
    }
  };
  const write = (marker) => {
    current = marker;
    try {
      (0, import_node_fs36.writeFileSync)(`${markerPath}.tmp`, JSON.stringify(marker), "utf8");
      (0, import_node_fs36.renameSync)(`${markerPath}.tmp`, markerPath);
    } catch (error6) {
      reportDesktopEdgeFailure("update", "marker-write", error6);
    }
  };
  const peek = () => {
    if (current === void 0) current = load2();
    return current;
  };
  return {
    peek,
    recordStaged: (input) => {
      write({ version: 1, phase: "staged", ...input, stagedAtMs: nowMs() });
    },
    recordRequested: (input) => {
      const staged = peek();
      const stagedAtMs = staged != null && staged.targetVersion === input.targetVersion ? staged.stagedAtMs : nowMs();
      write({
        version: 1,
        phase: "requested",
        ...input,
        stagedAtMs,
        requestedAtMs: nowMs()
      });
    },
    recordSpawned: () => {
      const marker = peek();
      if (marker != null) write({ ...marker, phase: "spawned" });
    },
    recordSpawnFailed: (error6) => {
      const marker = peek();
      if (marker == null) return;
      write({
        ...marker,
        phase: "spawn_failed",
        spawnErrno: brandedErrno(errnoCodeOf(error6) ?? "E_OTHER")
      });
    },
    clear: () => {
      current = null;
      remove();
    }
  };
}
var RELAUNCH_CONFIRM_WINDOW_MS = 5 * 60 * 1e3;
var MARKER_ORPHAN_BOUND_MS = 30 * 24 * 60 * 60 * 1e3;
var RELAUNCH_GAP_BUCKET_CEILINGS_MS = [
  6e4,
  3e5,
  18e5,
  216e5,
  864e5,
  MARKER_ORPHAN_BOUND_MS
];
function relaunchGapBucketMs(gapMs) {
  for (const ceiling of RELAUNCH_GAP_BUCKET_CEILINGS_MS) {
    if (gapMs < ceiling) return ceiling;
  }
  return MARKER_ORPHAN_BOUND_MS;
}
function decideUpdateApplySettlement(marker, runningVersion, nowMs) {
  const leg = {
    mechanism: marker.mechanism,
    targetVersion: marker.targetVersion,
    fromVersion: marker.fromVersion
  };
  const ageMs = Math.max(0, nowMs - (marker.requestedAtMs ?? marker.stagedAtMs));
  const terminal = { ...leg, phase: marker.phase, durationMs: ageMs };
  if (ageMs > MARKER_ORPHAN_BOUND_MS || runningVersion !== marker.fromVersion && runningVersion !== marker.targetVersion) {
    return [{ outcome: "marker_orphaned", ...terminal }];
  }
  const spawnedLeg = marker.phase === "spawned" ? [{ outcome: "spawned", ...leg }] : [];
  if (runningVersion === marker.targetVersion) {
    if (marker.phase === "staged") {
      return [{ outcome: "confirmed", ...terminal }];
    }
    const gapBucket = relaunchGapBucketMs(ageMs);
    if (ageMs <= RELAUNCH_CONFIRM_WINDOW_MS) {
      return [...spawnedLeg, { outcome: "confirmed", ...terminal, relaunchGapBucketMs: gapBucket }];
    }
    return [
      ...spawnedLeg,
      {
        outcome: "confirmed_late",
        ...terminal,
        relaunchGapBucketMs: gapBucket,
        error: SandError.updateAutoRelaunchFailed()
      }
    ];
  }
  if (marker.phase === "staged") {
    return marker.mechanism === "squirrel" ? [
      {
        outcome: "stale_version",
        ...terminal,
        error: SandError.updateStagedNotAdopted()
      }
    ] : [];
  }
  if (marker.phase === "spawn_failed") {
    return [
      {
        outcome: "stale_version",
        ...terminal,
        error: SandError.updateInstallerSpawnFailed({
          errno: brandedErrno(marker.spawnErrno)
        })
      }
    ];
  }
  return [
    ...spawnedLeg,
    {
      outcome: "stale_version",
      ...terminal,
      error: SandError.updateApplyIncomplete()
    }
  ];
}

// src/electron-main/telemetry/desktop-unclean-exit-telemetry.ts
var SESSION_MARKER_FILE_NAME = "sand-session-marker.json";
var SESSION_MARKER_HEARTBEAT_INTERVAL_MS = 6e4;
var sessionMarkerSchema = external_exports.object({
  version: external_exports.literal(1),
  pid: external_exports.number().int().nonnegative(),
  appVersion: external_exports.string().regex(VERSION_SHAPE),
  startedAtMs: external_exports.number(),
  aliveAtMs: external_exports.number(),
  crashSeen: external_exports.boolean()
});
function decideUncleanExitSettlement(marker, args) {
  if (args.markerPidAlive) return null;
  const aliveAtMs = Math.max(marker.startedAtMs, marker.aliveAtMs);
  const ageMs = Math.max(0, args.nowMs - aliveAtMs);
  return {
    kind: ageMs > MARKER_ORPHAN_BOUND_MS ? "marker_orphaned" : "unclean_exit",
    prevUptimeBucketMs: relaunchGapBucketMs(Math.max(0, aliveAtMs - marker.startedAtMs)),
    prevVersion: marker.appVersion,
    sameVersion: marker.appVersion === args.currentVersion,
    crashSeqSeen: marker.crashSeen,
    prevStartedAtMs: marker.startedAtMs
  };
}
function uncleanExitReport(settlement) {
  const metadata = {
    kind: settlement.kind,
    prev_uptime_ms: String(settlement.prevUptimeBucketMs),
    prev_version: settlement.prevVersion,
    same_version: String(settlement.sameVersion),
    crash_seq_seen: String(settlement.crashSeqSeen),
    prev_started_at_ms: String(settlement.prevStartedAtMs)
  };
  if (settlement.kind === "marker_orphaned") {
    return { level: "info", metadata };
  }
  return {
    level: "warn",
    metadata: { ...metadata, ...sandErrorTags(SandError.desktopUncleanExit()) }
  };
}
function settleUncleanExitOnSessionEnd(window2, controller) {
  window2.on("session-end", () => {
    controller.settleClean();
  });
}
function createDesktopUncleanExitSettlement(deps) {
  const nowMs = deps.nowMs ?? Date.now;
  let armed;
  let state = "idle";
  let crashSeenBeforeArm = false;
  let heartbeatHandle;
  const remove = () => {
    try {
      (0, import_node_fs37.rmSync)(deps.markerPath, { force: true });
    } catch (error6) {
      reportDesktopEdgeFailure("session-marker", "marker-clear", error6);
    }
  };
  const loadPrior = () => {
    let raw;
    try {
      raw = (0, import_node_fs37.readFileSync)(deps.markerPath, "utf8");
    } catch (error6) {
      if (error6.code !== "ENOENT") {
        reportDesktopEdgeFailure("session-marker", "marker-read", error6);
      }
      return null;
    }
    try {
      return sessionMarkerSchema.parse(JSON.parse(raw));
    } catch (error6) {
      reportDesktopEdgeFailure("session-marker", "marker-read", error6);
      remove();
      return null;
    }
  };
  const write = (marker) => {
    armed = marker;
    try {
      (0, import_node_fs37.writeFileSync)(`${deps.markerPath}.tmp`, JSON.stringify(marker), "utf8");
      (0, import_node_fs37.renameSync)(`${deps.markerPath}.tmp`, deps.markerPath);
    } catch (error6) {
      reportDesktopEdgeFailure("session-marker", "marker-write", error6);
    }
  };
  const heartbeat = () => {
    if (state !== "armed" || armed == null) return;
    write({ ...armed, aliveAtMs: nowMs() });
  };
  return {
    settlePriorSessionAndArm(currentVersion) {
      if (state !== "idle") return false;
      state = "armed";
      const prior = loadPrior();
      let emitted = false;
      if (prior != null) {
        const settlement = decideUncleanExitSettlement(prior, {
          currentVersion,
          nowMs: nowMs(),
          markerPidAlive: prior.pid !== deps.pid && deps.isPidAlive(prior.pid)
        });
        if (settlement != null) {
          const { level, metadata } = uncleanExitReport(settlement);
          deps.report(level, metadata);
          emitted = true;
        }
      }
      write({
        version: 1,
        pid: deps.pid,
        appVersion: VERSION_SHAPE.test(currentVersion) ? currentVersion : "unknown",
        startedAtMs: deps.startedAtMs,
        aliveAtMs: nowMs(),
        crashSeen: crashSeenBeforeArm
      });
      heartbeatHandle = deps.heartbeatPolicy.start(async () => {
        heartbeat();
      });
      return emitted;
    },
    heartbeat,
    noteCrashSeen() {
      crashSeenBeforeArm = true;
      if (state !== "armed" || armed == null || armed.crashSeen) return;
      write({ ...armed, aliveAtMs: nowMs(), crashSeen: true });
    },
    settleClean() {
      if (state !== "armed") return;
      state = "settled";
      armed = void 0;
      heartbeatHandle?.dispose();
      heartbeatHandle = void 0;
      remove();
    }
  };
}

// src/electron-main/telemetry/desktop-unclean-exit-wiring.ts
var path14 = __toESM(require("node:path"), 1);
init_scheduling();
var import_electron44 = require("electron");
function wireDesktopUncleanExitSettlement(report) {
  const controller = createDesktopUncleanExitSettlement({
    markerPath: path14.join(import_electron44.app.getPath("userData"), SESSION_MARKER_FILE_NAME),
    report,
    pid: process.pid,
    isPidAlive: isProcessAlive,
    startedAtMs: Math.round(performance.timeOrigin),
    heartbeatPolicy: createPollingPolicy2({
      name: "sand-desktop-session-marker",
      intervalMs: SESSION_MARKER_HEARTBEAT_INTERVAL_MS
    })
  });
  import_electron44.app.on("will-quit", () => {
    controller.settleClean();
  });
  return controller;
}

// src/electron-main/telemetry/quit-telemetry-flush.ts
function createQuitTelemetryFlush(deps) {
  let attempted = false;
  let inFlight = false;
  return {
    noteQuit: (flushWork) => {
      if (inFlight) return "flush-pending";
      if (attempted) return "proceed";
      attempted = true;
      inFlight = true;
      void deps.deadline.run(flushWork).catch(
        (error6) => deps.failurePreserveDeadline.run(async () => {
          deps.onFailure(error6);
          await deps.preserveOnFailure();
        }).catch((preserveError) => {
          deps.onFailure(preserveError);
        })
      ).finally(() => {
        inFlight = false;
        deps.onSettled();
      });
      return "flush-started";
    }
  };
}

// src/electron-main/main.cts
init_sentry2();

// src/shared/vnc-liveness.ts
var VNC_LIVENESS_PHASES = /* @__PURE__ */ new Set(["post_connect"]);
function isBoundedCount(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isValidVncLivenessReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.phase === "string" && VNC_LIVENESS_PHASES.has(report.phase) && isBoundedCount(report.stallMs) && isBoundedCount(report.keys) && isBoundedCount(report.clicks) && isBoundedCount(report.moves) && isBoundedCount(report.inBytes);
}

// src/electron-main/telemetry/telemetry-report-pipes.ts
init_signin_funnel_telemetry();

// src/electron-main/vnc/vnc-session-telemetry.ts
init_registry();
var VNC_SURFACES = /* @__PURE__ */ new Set(["preview", "interactive"]);
var VNC_PHASES = /* @__PURE__ */ new Set([
  "navigate",
  "dom_ready",
  "load_fail",
  "rfb_connect",
  "rfb_disconnect",
  "reconnect",
  "focus"
]);
var VNC_FOCUS_OWNERS = /* @__PURE__ */ new Set([
  "vnc",
  "composer",
  "pending"
]);
function isNonNegativeFinite2(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOptionalNonNegativeFinite3(value) {
  return value === void 0 || isNonNegativeFinite2(value);
}
function isOptionalString(value) {
  return value === void 0 || typeof value === "string";
}
function isOptionalBoolean(value) {
  return value === void 0 || typeof value === "boolean";
}
function isValidVncSessionReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.surface === "string" && VNC_SURFACES.has(report.surface) && typeof report.phase === "string" && VNC_PHASES.has(report.phase) && isOptionalString(report.vncHost) && isOptionalString(report.display) && isOptionalNonNegativeFinite3(report.durationMs) && isOptionalNonNegativeFinite3(report.sinceOpenMs) && isOptionalString(report.failCode) && isOptionalBoolean(report.clean) && (report.focusOwner === void 0 || typeof report.focusOwner === "string" && VNC_FOCUS_OWNERS.has(report.focusOwner)) && isOptionalBoolean(report.focusLanded);
}
function vncSessionLevel(report) {
  switch (report.phase) {
    case "load_fail":
    case "reconnect":
      return "warn";
    case "rfb_disconnect":
      return report.clean === false ? "warn" : "info";
    case "focus":
      return report.focusLanded === false ? "warn" : "info";
    default:
      return "info";
  }
}
function vncSessionReportToTelemetry(report, tokenInfo) {
  return {
    level: vncSessionLevel(report),
    metadata: {
      surface: report.surface,
      phase: report.phase,
      vnc_host: report.vncHost,
      display: report.display,
      duration_ms: report.durationMs !== void 0 ? String(Math.round(report.durationMs)) : void 0,
      since_open_ms: report.sinceOpenMs !== void 0 ? String(Math.round(report.sinceOpenMs)) : void 0,
      fail_code: report.failCode,
      clean: report.clean !== void 0 ? String(report.clean) : void 0,
      focus_owner: report.focusOwner,
      focus_landed: report.focusLanded !== void 0 ? String(report.focusLanded) : void 0,
      // Stamped by the main process from the token map it maintains where the
      // token is injected — only meaningful once vncHost is known.
      token_seeded: tokenInfo !== void 0 ? String(tokenInfo.seeded) : void 0,
      token_source: tokenInfo?.source
    }
  };
}
function vncLivenessReportToTelemetry(report) {
  return {
    level: "warn",
    metadata: {
      phase: report.phase,
      stall_ms: String(Math.round(report.stallMs)),
      keys: String(Math.round(report.keys)),
      clicks: String(Math.round(report.clicks)),
      moves: String(Math.round(report.moves)),
      in_bytes: String(Math.round(report.inBytes)),
      ...sandErrorTags(SandError.desktopVncLivenessStall())
    }
  };
}
var OPEN_COMPUTER_TRIGGERS = /* @__PURE__ */ new Set([
  "preview",
  "handoff",
  "teach"
]);
function isValidOpenComputerReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.trigger === "string" && OPEN_COMPUTER_TRIGGERS.has(report.trigger) && typeof report.hadVncUrl === "boolean" && typeof report.monitorFocused === "boolean";
}
function openComputerReportToTelemetry(report) {
  return {
    level: "info",
    metadata: {
      trigger: report.trigger,
      had_vnc_url: String(report.hadVncUrl),
      monitor_focused: String(report.monitorFocused)
    }
  };
}

// src/electron-main/telemetry/access-blocked-telemetry.ts
init_sand_access();
var VALID_EDGES = /* @__PURE__ */ new Set(["entered", "recovered"]);
var VALID_CAUSES = new Set(SAND_ACCESS_BLOCKED_CAUSES);
var ACCESS_BLOCKED_MS_BLOCKED_CAP_MS = 7 * 24 * 60 * 60 * 1e3;
function isValidAccessBlockedReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.edge === "string" && VALID_EDGES.has(report.edge) && typeof report.cause === "string" && VALID_CAUSES.has(report.cause) && isSandAccessBlockReason(report.accessReason) && (report.msBlocked === void 0 || typeof report.msBlocked === "number" && Number.isFinite(report.msBlocked) && report.msBlocked >= 0);
}
function isPagingAccessBlockedEdge(report) {
  return report.edge === "entered" && report.cause !== "no_plan";
}
function accessBlockedReportToTelemetry(report) {
  return {
    level: isPagingAccessBlockedEdge(report) ? "warn" : "info",
    metadata: {
      edge: report.edge,
      cause: report.cause,
      access_reason: report.accessReason,
      ms_blocked: report.msBlocked !== void 0 ? String(Math.min(Math.round(report.msBlocked), ACCESS_BLOCKED_MS_BLOCKED_CAP_MS)) : void 0
    }
  };
}

// src/electron-main/telemetry/agent-load-telemetry.ts
var VALID_OUTCOMES = /* @__PURE__ */ new Set([
  "ready",
  "superseded",
  "failed"
]);
var KNOWN_BOX_STATES = /* @__PURE__ */ new Set([
  "pulling",
  "starting",
  "running",
  "local",
  "sleeping",
  "off",
  "unknown"
]);
function isNonNegativeFinite3(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOptionalNonNegativeFinite4(value) {
  return value === void 0 || isNonNegativeFinite3(value);
}
function isOptionalBoolean2(value) {
  return value === void 0 || typeof value === "boolean";
}
function isValidAgentLoadReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return isNonNegativeFinite3(report.durationMs) && isOptionalNonNegativeFinite4(report.openRpcMs) && isOptionalNonNegativeFinite4(report.queueMs) && isOptionalNonNegativeFinite4(report.renderMs) && typeof report.cold === "boolean" && isOptionalBoolean2(report.stale) && typeof report.boxState === "string" && typeof report.outcome === "string" && VALID_OUTCOMES.has(report.outcome);
}
function agentLoadReportToTelemetry(report) {
  return {
    level: report.outcome === "failed" ? "warn" : "info",
    metadata: {
      duration_ms: String(Math.round(report.durationMs)),
      open_rpc_ms: report.openRpcMs !== void 0 ? String(Math.round(report.openRpcMs)) : void 0,
      queue_ms: report.queueMs !== void 0 ? String(Math.round(report.queueMs)) : void 0,
      render_ms: report.renderMs !== void 0 ? String(Math.round(report.renderMs)) : void 0,
      cold: String(report.cold),
      stale: report.stale !== void 0 ? String(report.stale) : void 0,
      box_state: KNOWN_BOX_STATES.has(report.boxState) ? report.boxState : "other",
      outcome: report.outcome
    }
  };
}

// src/electron-main/telemetry/onboarding-analytics.ts
var ONBOARDING_STEPS = new Set(SAND_ONBOARDING_STEP_NAMES);
var DIRECTIONS = /* @__PURE__ */ new Set(["forward", "back"]);
var MAX_STEP_INDEX = 16;
function isValidOnboardingStepReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.step === "string" && ONBOARDING_STEPS.has(report.step) && typeof report.stepIndex === "number" && Number.isInteger(report.stepIndex) && report.stepIndex >= 0 && report.stepIndex <= MAX_STEP_INDEX && typeof report.direction === "string" && DIRECTIONS.has(report.direction);
}
function onboardingStepReportToAnalytics(report) {
  return {
    step: report.step,
    step_index: report.stepIndex,
    direction: report.direction
  };
}

// src/electron-main/telemetry/reaction-ack-telemetry.ts
var OUTCOMES = /* @__PURE__ */ new Set(["landed", "timeout"]);
var REACTION_IDS = /* @__PURE__ */ new Map([
  ["\u{1F44D}", "thumbs_up"],
  ["\u{1F44E}", "thumbs_down"],
  ["\u2764\uFE0F", "heart"],
  ["\u{1F602}", "laugh"],
  ["\u{1F389}", "celebrate"],
  ["\u{1F62E}", "surprise"]
]);
function isNonNegativeFinite4(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isBoundedNonEmptyString(value, maxLength) {
  return typeof value === "string" && value.length > 0 && value.length <= maxLength;
}
function isValidReactionAckReport(value) {
  return typeof value === "object" && value !== null && "ackMs" in value && isNonNegativeFinite4(value.ackMs) && "outcome" in value && typeof value.outcome === "string" && OUTCOMES.has(value.outcome) && "conversationId" in value && isBoundedNonEmptyString(value.conversationId, 256) && "emoji" in value && isBoundedNonEmptyString(value.emoji, 64);
}
function reactionAckReportToTelemetry(report) {
  return {
    level: report.outcome === "timeout" ? "warn" : "info",
    metadata: {
      ack_ms: String(Math.round(report.ackMs)),
      outcome: report.outcome,
      conversation_id: report.conversationId,
      reaction_id: REACTION_IDS.get(report.emoji) ?? "other"
    }
  };
}

// src/electron-main/telemetry/render-telemetry.ts
var TTFR_OUTCOMES = /* @__PURE__ */ new Set(["rendered", "timeout", "switched"]);
var STREAM_OUTCOMES = /* @__PURE__ */ new Set(["turn_ended", "switched", "superseded", "timeout"]);
var CHUNK_TYPES = /* @__PURE__ */ new Set(["assistant_text", "send_message", "tool_call"]);
function isNonNegativeFinite5(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOptionalString2(value) {
  return value === void 0 || typeof value === "string";
}
function isValidRenderTtfrReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return isNonNegativeFinite5(report.ttfrMs) && typeof report.outcome === "string" && TTFR_OUTCOMES.has(report.outcome) && (report.chunkType === void 0 || typeof report.chunkType === "string" && CHUNK_TYPES.has(report.chunkType)) && isNonNegativeFinite5(report.enterEpochMs) && isOptionalString2(report.traceparent) && isOptionalString2(report.traceId) && isOptionalString2(report.spanId) && isOptionalString2(report.clientNonce) && isOptionalString2(report.conversationId) && typeof report.isFork === "boolean";
}
function isValidRenderStreamReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return typeof report.outcome === "string" && STREAM_OUTCOMES.has(report.outcome) && isNonNegativeFinite5(report.chunkCount) && isNonNegativeFinite5(report.maxGapMs) && isNonNegativeFinite5(report.stalledMs) && isNonNegativeFinite5(report.stallCount) && isNonNegativeFinite5(report.streamMs) && isOptionalString2(report.traceId) && isOptionalString2(report.spanId) && isOptionalString2(report.clientNonce) && isOptionalString2(report.conversationId) && typeof report.isFork === "boolean";
}
function renderTtfrReportToTelemetry(report) {
  return {
    level: report.outcome === "timeout" ? "warn" : "info",
    metadata: {
      render_ttfr_ms: String(Math.round(report.ttfrMs)),
      outcome: report.outcome,
      chunk_type: report.chunkType,
      is_fork: String(report.isFork),
      // trace_id + span_id: the backend maps these to dd.trace_id / dd.span_id
      // so a sampled send's log correlates to its APM waterfall.
      trace_id: report.traceId,
      span_id: report.spanId,
      // The per-send correlation key across sand.send_ack, sand.ttft, the
      // stage spans, and the host echo (a random client UUID — no content).
      client_nonce: report.clientNonce,
      conversation_id: report.conversationId
    }
  };
}
function renderStreamReportToTelemetry(report) {
  return {
    level: report.outcome === "timeout" ? "warn" : "info",
    metadata: {
      outcome: report.outcome,
      chunk_count: String(Math.round(report.chunkCount)),
      stream_gap_max_ms: String(Math.round(report.maxGapMs)),
      stream_stalled_ms: String(Math.round(report.stalledMs)),
      stall_count: String(Math.round(report.stallCount)),
      stream_ms: String(Math.round(report.streamMs)),
      is_fork: String(report.isFork),
      trace_id: report.traceId,
      span_id: report.spanId,
      client_nonce: report.clientNonce,
      conversation_id: report.conversationId
    }
  };
}

// src/electron-main/telemetry/send-ack-telemetry.ts
var OUTCOMES2 = /* @__PURE__ */ new Set(["acked", "failed", "timeout", "queued_offline"]);
function isNonNegativeFinite6(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOptionalNonNegativeFinite5(value) {
  return value === void 0 || isNonNegativeFinite6(value);
}
function isOptionalString3(value) {
  return value === void 0 || typeof value === "string";
}
function isOptionalBoolean3(value) {
  return value === void 0 || typeof value === "boolean";
}
function isValidSendAckReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return isNonNegativeFinite6(report.ackMs) && typeof report.outcome === "string" && OUTCOMES2.has(report.outcome) && isNonNegativeFinite6(report.enterEpochMs) && isOptionalString3(report.traceparent) && isOptionalString3(report.traceId) && isOptionalString3(report.spanId) && isOptionalString3(report.clientNonce) && isOptionalString3(report.conversationId) && typeof report.isFork === "boolean" && isNonNegativeFinite6(report.attachmentCount) && isOptionalNonNegativeFinite5(report.commitOffsetMs) && isOptionalNonNegativeFinite5(report.commitMs) && isOptionalBoolean3(report.clientOnlineAtTimeout);
}
function sendAckReportToTelemetry(report) {
  return {
    level: report.outcome === "timeout" ? "warn" : "info",
    metadata: {
      ack_ms: String(Math.round(report.ackMs)),
      outcome: report.outcome,
      client_online_at_timeout: report.clientOnlineAtTimeout === void 0 ? void 0 : String(report.clientOnlineAtTimeout),
      attachment_count: String(Math.round(report.attachmentCount)),
      is_fork: String(report.isFork),
      // trace_id + span_id: the backend maps these to dd.trace_id / dd.span_id
      // (span_id hex -> decimal) so a sampled send's log correlates to its span.
      trace_id: report.traceId,
      span_id: report.spanId,
      // The per-send correlation key across the log, the stage spans, and the
      // host echo (a random client UUID — no content).
      client_nonce: report.clientNonce,
      commit_ms: report.commitMs !== void 0 ? String(Math.round(report.commitMs)) : void 0,
      conversation_id: report.conversationId
    }
  };
}

// src/electron-main/telemetry/send-telemetry.ts
function isNonNegativeFinite7(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isOptionalNonNegativeFinite6(value) {
  return value === void 0 || isNonNegativeFinite7(value);
}
function isOptionalString4(value) {
  return value === void 0 || typeof value === "string";
}
function isValidSendLatencyReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  return isNonNegativeFinite7(report.durationMs) && isOptionalNonNegativeFinite6(report.commitMs) && isNonNegativeFinite7(report.attachmentCount) && typeof report.isFork === "boolean" && isOptionalString4(report.traceId) && isOptionalString4(report.spanId) && isOptionalString4(report.conversationId);
}
function sendLatencyReportToTelemetry(report) {
  return {
    level: "info",
    metadata: {
      duration_ms: String(Math.round(report.durationMs)),
      commit_ms: report.commitMs !== void 0 ? String(Math.round(report.commitMs)) : void 0,
      attachment_count: String(Math.round(report.attachmentCount)),
      is_fork: String(report.isFork),
      // trace_id + span_id: the backend maps these to dd.trace_id / dd.span_id
      // (span_id hex -> decimal) so a sampled send's log correlates to its span.
      trace_id: report.traceId,
      span_id: report.spanId,
      conversation_id: report.conversationId
    }
  };
}

// src/electron-main/telemetry/sentry-conversation.ts
init_sentry_scrub();
function isValidSentryConversationReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const agentId = value.agentId;
  return agentId === null || isSandSentryBoundedTagValue(agentId);
}

// src/electron-main/telemetry/telemetry-report-pipes.ts
init_sentry2();

// src/electron-main/telemetry/telemetry-report-sinks.ts
var import_electron45 = require("electron");
function reportPipe(isValid3, deliver) {
  return {
    ingest: (report) => {
      if (!isValid3(report)) return;
      deliver(report);
    }
  };
}
function errorClassOf5(error6) {
  if (!(error6 instanceof Error)) return typeof error6;
  return error6.name.length > 0 ? error6.name : "Error";
}
function registerTelemetryReportSinks(deps) {
  const channels = [
    ["sand:report-agent-load", deps.pipes.agentLoad],
    ["sand:report-agents-unreachable", deps.pipes.agentsUnreachable],
    ["sand:report-access-blocked", deps.pipes.accessBlocked],
    ["sand:report-recovery-action", deps.pipes.recoveryAction],
    ["sand:report-rebuild-lifecycle", deps.pipes.rebuildLifecycle],
    ["sand:report-reconciliation", deps.pipes.reconciliation],
    ["sand:report-send-latency", deps.pipes.sendLatency],
    ["sand:report-send-ack", deps.pipes.sendAck],
    ["sand:report-reaction-ack", deps.pipes.reactionAck],
    ["sand:report-vnc-session", deps.pipes.vncSession],
    ["sand:report-vnc-liveness", deps.pipes.vncLiveness],
    ["sand:report-open-computer", deps.pipes.openComputer],
    ["sand:report-render-ttfr", deps.pipes.renderTtfr],
    ["sand:report-render-stream", deps.pipes.renderStream],
    ["sand:report-update-prompt", deps.pipes.updatePrompt],
    ["sand:report-signin-gate", deps.pipes.signinGate],
    ["sand:report-onboarding-step", deps.pipes.onboardingStep],
    ["sand:report-client-failure", deps.pipes.clientFailure],
    ["sand:sentry-conversation", deps.pipes.sentryConversation]
  ];
  for (const [channel3, sink2] of channels) {
    import_electron45.ipcMain.on(channel3, (_event, report) => {
      sink2.ingest(report);
    });
  }
  const { heapMetrics } = deps;
  import_electron45.ipcMain.on("sand:report-heap-metrics", (_event, report) => {
    void (async () => {
      if (heapMetrics.isQuitting() || !await heapMetrics.isEnabled()) return;
      if (heapMetrics.isQuitting() || !await heapMetrics.ingest(report)) return;
      heapMetrics.requestFlush();
    })().catch((error6) => {
      deps.onSinkFailure({ sink: "heap-metrics", errorClass: errorClassOf5(error6) });
    });
  });
  import_electron45.ipcMain.on("sand:report-box-visibility", (event, report) => {
    if (event.sender.isDestroyed()) return;
    deps.handleBoxVisibilityReport({
      report,
      senderFrame: event.senderFrame,
      currentMainFrame: event.sender.mainFrame
    });
  });
}

// src/electron-main/telemetry/telemetry-report-pipes.ts
function buildTelemetryReportPipes(deps) {
  const { telemetry, productAnalytics, getVncTokenInfo, coordinatorTelemetry } = deps;
  return {
    agentLoad: reportPipe(isValidAgentLoadReport, (report) => {
      const { level, metadata } = agentLoadReportToTelemetry(report);
      telemetry()?.reportAgentLoad(level, metadata);
    }),
    agentsUnreachable: reportPipe(
      isValidAgentsUnreachableReport,
      coordinatorTelemetry.agentsUnreachable
    ),
    accessBlocked: reportPipe(isValidAccessBlockedReport, (report) => {
      const { level, metadata } = accessBlockedReportToTelemetry(report);
      telemetry()?.reportAccessBlocked(level, metadata);
    }),
    recoveryAction: reportPipe(isValidRecoveryActionReport, coordinatorTelemetry.recoveryAction),
    rebuildLifecycle: reportPipe(
      isValidRebuildLifecycleReport,
      coordinatorTelemetry.rebuildLifecycle
    ),
    reconciliation: reportPipe(isValidReconciliationReport, coordinatorTelemetry.reconciliation),
    sendLatency: reportPipe(isValidSendLatencyReport, (report) => {
      const { level, metadata } = sendLatencyReportToTelemetry(report);
      telemetry()?.reportSendLatency(level, metadata);
    }),
    // The ACK window ships as the sand.send_ack log measure AND as the
    // sand.send.ack APM span on the send's distributed trace.
    sendAck: reportPipe(isValidSendAckReport, (report) => {
      const { level, metadata } = sendAckReportToTelemetry(report);
      telemetry()?.reportSendAck(level, metadata);
      recordSendAckSpan(report);
    }),
    // Reactions have no send-trace context, so no span rides this one.
    reactionAck: reportPipe(isValidReactionAckReport, (report) => {
      const { level, metadata } = reactionAckReportToTelemetry(report);
      telemetry()?.reportReactionAck(level, metadata);
    }),
    // Enriched with the token status main observed for the edge's pod host; the renderer never sees the token.
    vncSession: reportPipe(isValidVncSessionReport, (report) => {
      const tokenInfo = report.vncHost != null ? getVncTokenInfo(report.vncHost) : void 0;
      const { level, metadata } = vncSessionReportToTelemetry(report, tokenInfo);
      telemetry()?.reportVncSession(level, metadata);
    }),
    vncLiveness: reportPipe(isValidVncLivenessReport, (report) => {
      const { level, metadata } = vncLivenessReportToTelemetry(report);
      telemetry()?.reportVncLiveness(level, metadata);
    }),
    openComputer: reportPipe(isValidOpenComputerReport, (report) => {
      const { level, metadata } = openComputerReportToTelemetry(report);
      telemetry()?.reportOpenComputer(level, metadata);
    }),
    // The first-render window ships as the sand.render_ttfr log measure AND
    // as the render-first-chunk stage span on the send's distributed trace.
    renderTtfr: reportPipe(isValidRenderTtfrReport, (report) => {
      const { level, metadata } = renderTtfrReportToTelemetry(report);
      telemetry()?.reportRenderTtfr(level, metadata);
      if (report.outcome === "rendered") {
        recordSendStageSpan({
          name: "render-first-chunk",
          traceparent: report.traceparent,
          clientNonce: report.clientNonce,
          startEpochMs: report.enterEpochMs,
          durationMs: report.ttfrMs,
          attributes: {
            "sand.render_ttfr_ms": Math.round(report.ttfrMs),
            ...report.chunkType != null ? { "sand.render_chunk_type": report.chunkType } : {},
            ...report.conversationId != null ? { "sand.conversation_id": report.conversationId } : {}
          }
        });
      }
    }),
    renderStream: reportPipe(isValidRenderStreamReport, (report) => {
      const { level, metadata } = renderStreamReportToTelemetry(report);
      telemetry()?.reportRenderStream(level, metadata);
    }),
    updatePrompt: reportPipe(isValidUpdatePromptReport, (report) => {
      const { level, metadata } = updatePromptToTelemetry(report);
      telemetry()?.reportUpdatePrompt(level, metadata);
    }),
    signinGate: reportPipe(isValidSigninGateReport, (report) => {
      const { level, metadata } = signinGateToTelemetry(report);
      telemetry()?.reportDesktopSignin(level, metadata);
    }),
    onboardingStep: reportPipe(isValidOnboardingStepReport, (report) => {
      productAnalytics()?.trackEvent(
        "sand.onboarding.step_viewed",
        onboardingStepReportToAnalytics(report)
      );
    }),
    clientFailure: reportPipe(isValidClientFailureReport, (report) => {
      telemetry()?.reportClientFailure(clientFailureReportToTelemetry(report));
    }),
    sentryConversation: reportPipe(isValidSentryConversationReport, (report) => {
      setSandSentryConversation(report.agentId);
    })
  };
}

// src/electron-main/update/release-metadata.ts
var import_electron46 = require("electron");

// src/electron-main/update/update-gate.ts
function computeUpdateDisabledReason(input) {
  if (input.envDisabled) {
    return "disabled-by-env";
  }
  if (input.isLabBuild) {
    return "lab-build";
  }
  if (input.hasDevFeedOverride) {
    return null;
  }
  if (!input.isPackaged) {
    return "not-packaged";
  }
  if (input.platform === "darwin" || input.platform === "win32") {
    return null;
  }
  return "unsupported-platform";
}

// src/electron-main/update/release-metadata.ts
function createReleaseMetadata(deps) {
  return {
    readAppReleaseMetadata: () => ({
      version: typeof deps.packageVersion === "string" ? deps.packageVersion : import_electron46.app.getVersion(),
      buildDefaultTrack: isSandUpdateTrack(deps.packageTrack) ? deps.packageTrack : null
    }),
    computeUpdateDisabledReasonLive: async () => computeUpdateDisabledReason({
      envDisabled: process.env.SAND_DISABLE_UPDATES === "1",
      isLabBuild: deps.isLabBuild,
      hasDevFeedOverride: process.env.SAND_UPDATE_FEED_BASE_URL != null && process.env.SAND_UPDATE_FEED_BASE_URL.length > 0,
      isPackaged: import_electron46.app.isPackaged,
      platform: process.platform
    })
  };
}

// src/electron-main/update/update-wiring.ts
var path15 = __toESM(require("node:path"), 1);
var import_electron48 = require("electron");

// src/electron-main/update/idle-relaunch-signals.ts
var import_node_child_process13 = require("node:child_process");
var import_electron47 = require("electron");
var MAC_SCREENSAVER_PROCESSES = [
  ["-x", "ScreenSaverEngine"],
  ["-f", "legacyScreenSaver.appex"]
];
async function isScreensaverRunning() {
  if (process.platform !== "darwin") {
    return false;
  }
  const probe = (args) => new Promise((resolve14) => {
    (0, import_node_child_process13.execFile)("pgrep", [...args], { timeout: 2e3 }, (error6) => {
      resolve14(error6 == null);
    });
  });
  const results = await Promise.all(MAC_SCREENSAVER_PROCESSES.map(probe));
  return results.some(Boolean);
}
function createIdleRelaunchSignals(deps) {
  return {
    getScreenLocked: () => import_electron47.powerMonitor.getSystemIdleState(1) === "locked",
    getScreensaverActive: () => isScreensaverRunning(),
    getSystemIdleSeconds: () => import_electron47.powerMonitor.getSystemIdleTime(),
    probeHostIdle: deps.probeHostIdle
  };
}

// src/electron-main/update/sand-update-service.ts
var import_promises21 = require("node:fs/promises");
var import_node_path57 = require("node:path");
init_scheduling();
init_desktop_edge_failures();
init_errors2();
init_registry();

// src/electron-main/update/safe-relaunch-gate.ts
function isHostConfirmedIdle(hostIdle) {
  return hostIdle.kind === "confirmed-idle";
}
function isUserAwayForSafeRelaunch(input) {
  return (input.screenLocked || input.screensaverActive) && input.systemIdleSeconds >= input.idleThresholdSeconds;
}
function isSafeToRelaunchForUpdate(input) {
  return input.optInEnabled && input.gateEnabled && input.updateStaged && isUserAwayForSafeRelaunch(input) && isHostConfirmedIdle(input.hostIdle);
}
var DEFAULT_AUTO_UPDATE_IDLE_SECONDS = 10 * 60;

// src/electron-main/update/idle-relaunch-apply.ts
async function tryApplyStagedWhenIdle(input) {
  if (!input.updateReady) {
    return "skipped";
  }
  const signals = input.signals;
  if (!input.optInEnabled || !input.gateEnabled || signals == null) {
    return "skipped";
  }
  const hostIdle = await signals.probeHostIdle();
  const screensaverActive = await signals.getScreensaverActive();
  if (!input.stillReady()) {
    return "skipped";
  }
  const safe = isSafeToRelaunchForUpdate({
    optInEnabled: input.optInEnabled,
    gateEnabled: input.gateEnabled,
    updateStaged: true,
    screenLocked: signals.getScreenLocked(),
    screensaverActive,
    systemIdleSeconds: signals.getSystemIdleSeconds(),
    idleThresholdSeconds: DEFAULT_AUTO_UPDATE_IDLE_SECONDS,
    hostIdle
  });
  if (!safe) {
    return "skipped";
  }
  input.log?.(
    "auto-update-when-idle: user away (screen locked or screensaver on) and host idle, relaunching to apply staged update"
  );
  return input.quitAndInstall() ? "relaunched" : "skipped";
}
async function runPeriodicIdleApplyTick(input) {
  try {
    await input.refreshFeed();
  } catch (err) {
    input.log?.(
      `auto-update-when-idle: periodic check failed: ${err instanceof Error ? err.message : String(err)}`
    );
  }
  if (input.isDisposed()) {
    return;
  }
  let tick = "skipped";
  try {
    tick = await input.applyWhenIdle();
  } catch (err) {
    input.log?.(
      `auto-update-when-idle: idle probe failed: ${err instanceof Error ? err.message : String(err)}`
    );
  }
  if (tick === "relaunched") {
    input.cancelRearm();
  }
}

// src/electron-main/update/squirrel-feed-server.ts
var import_node_fs38 = require("node:fs");
var import_node_http4 = require("node:http");
init_invariant();
function listeningAddress(server) {
  const address = server.address();
  invariant(
    address != null && typeof address !== "string",
    "Squirrel feed server has no bound TCP address."
  );
  return address;
}
var SquirrelFeedServer = class {
  server = null;
  /** Serve the given verified zip; resolves to the feed URL for Squirrel. */
  async start(options) {
    this.stop();
    const zipSize = (0, import_node_fs38.statSync)(options.zipPath).size;
    const server = (0, import_node_http4.createServer)((request3, response) => {
      const path19 = request3.url?.split("?")[0];
      if (request3.method !== "GET") {
        response.writeHead(405).end();
        return;
      }
      if (path19 === "/feed.json") {
        const address2 = listeningAddress(server);
        const feed = {
          url: `http://127.0.0.1:${address2.port}/update.zip`,
          name: options.releaseName ?? `${SAND_PRODUCT_DISPLAY_NAME} ${options.version}`,
          pub_date: options.pubDate ?? (/* @__PURE__ */ new Date()).toISOString()
        };
        response.writeHead(200, {
          "content-type": "application/json",
          "cache-control": "no-store"
        }).end(JSON.stringify(feed));
        return;
      }
      if (path19 === "/update.zip") {
        response.writeHead(200, {
          "content-type": "application/zip",
          "content-length": zipSize,
          "cache-control": "no-store"
        });
        const stream3 = (0, import_node_fs38.createReadStream)(options.zipPath);
        stream3.on("error", () => response.destroy());
        stream3.pipe(response);
        return;
      }
      response.writeHead(404).end();
    });
    this.server = server;
    await new Promise((resolve14, reject3) => {
      server.once("error", reject3);
      server.listen(0, "127.0.0.1", resolve14);
    });
    const address = listeningAddress(server);
    return `http://127.0.0.1:${address.port}/feed.json`;
  }
  stop() {
    this.server?.close();
    this.server = null;
  }
};

// src/electron-main/update/update-download.ts
var import_node_crypto22 = require("node:crypto");
var import_node_fs39 = require("node:fs");
var import_promises20 = require("node:fs/promises");
init_desktop_edge_failures();
var SandUpdateDownloadError = class extends Error {
};
async function downloadAndVerify(options) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const response = await fetchImpl(options.url, {
    redirect: "follow",
    signal: options.signal
  });
  if (!response.ok) {
    throw new SandUpdateDownloadError(
      `Update download failed: HTTP ${response.status} for ${options.url}`
    );
  }
  if (response.body == null) {
    throw new SandUpdateDownloadError(`Update download failed: empty response for ${options.url}`);
  }
  const contentLength = response.headers.get("content-length");
  const totalBytes = contentLength != null && /^\d+$/.test(contentLength) ? Number(contentLength) : null;
  const hash2 = options.sha256 != null ? (0, import_node_crypto22.createHash)("sha256") : null;
  let receivedBytes = 0;
  try {
    const file2 = (0, import_node_fs39.createWriteStream)(options.destinationPath);
    try {
      const reader = response.body.getReader();
      for (; ; ) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }
        const bytes = value;
        hash2?.update(bytes);
        receivedBytes += bytes.byteLength;
        options.onProgress?.({ receivedBytes, totalBytes });
        if (!file2.write(bytes)) {
          await new Promise((resolve14, reject3) => {
            file2.once("drain", resolve14);
            file2.once("error", reject3);
          });
        }
      }
      await new Promise((resolve14, reject3) => {
        file2.end((error6) => error6 == null ? resolve14() : reject3(error6));
      });
    } catch (error6) {
      file2.destroy();
      throw error6;
    }
    if (hash2 != null && options.sha256 != null) {
      const digest = hash2.digest("hex");
      if (digest !== options.sha256) {
        throw new SandUpdateDownloadError(
          `Update download failed integrity check: expected sha256 ${options.sha256}, got ${digest}`
        );
      }
    }
  } catch (error6) {
    await (0, import_promises20.rm)(options.destinationPath, { force: true }).catch(
      (cleanupError) => reportDesktopEdgeFailure("update", "download-cleanup", cleanupError)
    );
    throw error6;
  }
}

// src/electron-main/update/sand-update-service.ts
var DEFAULT_INITIAL_CHECK_DELAY_MS = 3e4;
var SandUpdateApplyError = class extends Error {
};
var DEFAULT_CHECK_INTERVAL_MS = 60 * 60 * 1e3;
var DEFAULT_CHECK_INTERVAL_JITTER_MS = 5 * 60 * 1e3;
var DEFAULT_STAGING_TIMEOUT_MS = 10 * 60 * 1e3;
var PROGRESS_EMIT_STEP = 0.01;
var SandUpdateService = class {
  constructor(options) {
    this.options = options;
    this.updatePlatform = resolveUpdatePlatform(
      options.platform ?? process.platform,
      options.arch ?? process.arch
    );
    this.responseKind = updateResponseKind(this.updatePlatform);
    this.state = options.disabledReason != null ? { type: "disabled", reason: options.disabledReason } : { type: "idle" };
    options.squirrel?.on("update-downloaded", () => {
      this.onSquirrelStaged();
    });
    options.squirrel?.on("error", (...args) => {
      const error6 = args[0];
      this.onSquirrelError(errorMessage(error6), "failed");
    });
    options.squirrel?.on("update-not-available", () => {
      this.onSquirrelError(
        "Squirrel declined the staged update (update-not-available)",
        "declined"
      );
    });
  }
  options;
  state;
  updatePlatform;
  responseKind;
  feedServer = new SquirrelFeedServer();
  checkAbort = null;
  /**
   * Track the in-flight attempt was started on. A track switch during staging
   * deliberately leaves that attempt running, so its outcome belongs to the
   * track that produced the build, not to whichever track is selected by the
   * time the Squirrel handoff or the staging timeout resolves.
   */
  attemptTrack = null;
  // Last effective track this service acted on; a policy-driven change re-targets.
  notedEffectiveTrack = null;
  stagedZipPath = null;
  /**
   * Version of the build Squirrel has fully staged (`ready`). It is the
   * comparison baseline for later checks — a staged build is only superseded
   * by a strictly newer release, never re-downloaded for the same one — and
   * the state to fall back to when a supersede attempt fails before the
   * Squirrel handoff. Cleared at the point of no return of the next handoff
   * (just before Squirrel is told to fetch the replacement feed), when the
   * staged build can no longer be trusted.
   */
  stagedVersion = null;
  stagedAtMs = null;
  checkSeq = 0;
  /**
   * Windows: the verified installer parked for `ready`, consumed (nulled)
   * when spawned so it can never run twice.
   */
  stagedInstallerPath = null;
  /**
   * Windows: set when the quit came from `quitAndInstall`, so the staged
   * installer relaunches the app.
   */
  forceRunOnQuit = false;
  initialArm = null;
  periodicArm = null;
  periodicTickInFlight = false;
  stagingArm = null;
  isDisposed = false;
  backendRequiresUpdate = false;
  /**
   * Private per-run directory each download is staged into, created lazily so a
   * disabled or never-updated session allocates nothing. Isolating downloads
   * keeps a predictable shared temp path from being pre-planted or shared
   * across runs.
   */
  stagingDir = null;
  // Set once a staged installer has been spawned on quit, so dispose never
  // deletes the staging dir out from under the detached installer.
  installerLaunched = false;
  /** Kick off the periodic background checks (launch + roughly hourly). */
  start() {
    this.settleApplyMarker();
    if (this.state.type === "disabled") {
      this.emitCheckReport({
        action: "result",
        seq: ++this.checkSeq,
        trigger: "startup",
        track: this.effectiveTrack(),
        result: "disabled",
        error: updateDisabledError(this.state.reason)
      });
      return;
    }
    this.initialArm = realClock.schedule(
      this.options.initialCheckDelayMs ?? DEFAULT_INITIAL_CHECK_DELAY_MS,
      () => {
        void this.checkForUpdates({ trigger: "startup" });
      }
    );
    this.scheduleNextPeriodicCheck();
  }
  /**
   * Re-evaluate whether updates are enabled after construction. The win32
   * rollout gate is only known once Statsig has bootstrapped the signed-in
   * user, so the launch-time reason is not final: a null reason enables a
   * previously disabled service and arms its checks, while a non-null reason
   * disables an active one and drops any staged build so nothing installs on a
   * later quit.
   */
  applyDisabledReason(reason) {
    if (this.isDisposed) {
      return;
    }
    if (reason != null) {
      if (this.state.type === "disabled" && this.state.reason === reason) {
        return;
      }
      this.stopChecks();
      this.discardStaged();
      this.setState({ type: "disabled", reason });
      this.emitCheckReport({
        action: "result",
        seq: ++this.checkSeq,
        trigger: "gate_change",
        track: this.effectiveTrack(),
        result: "disabled",
        error: updateDisabledError(reason)
      });
      return;
    }
    if (this.state.type !== "disabled") {
      return;
    }
    this.setState({ type: "idle" });
    this.start();
  }
  clearPeriodicArm() {
    this.periodicArm?.dispose();
    this.periodicArm = null;
  }
  stopChecks() {
    this.initialArm?.dispose();
    this.initialArm = null;
    this.clearPeriodicArm();
    this.checkAbort?.abort();
    this.checkAbort = null;
    this.cleanupStagingArtifacts();
  }
  discardStaged() {
    if (this.stagedInstallerPath != null) {
      void (0, import_promises21.rm)(this.stagedInstallerPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "staged-cleanup", error6)
      );
      this.stagedInstallerPath = null;
    }
    this.stagedVersion = null;
    this.stagedAtMs = null;
    this.forceRunOnQuit = false;
    this.options.applyMarker?.clear();
  }
  /**
   * Arm a single-shot timer for the next periodic check and re-arm it once that
   * check fires. A self-rearming one-shot arm (rather than a fixed-interval
   * loop) lets each tick carry its own jitter, so a fleet of clients
   * spreads its requests out instead of hammering the server on the same beat.
   */
  scheduleNextPeriodicCheck() {
    if (this.isDisposed || this.state.type === "disabled") {
      return;
    }
    this.clearPeriodicArm();
    this.periodicArm = realClock.schedule(this.nextPeriodicDelayMs(), () => {
      this.scheduleNextPeriodicCheck();
      if (this.periodicTickInFlight) {
        return;
      }
      this.periodicTickInFlight = true;
      void runPeriodicIdleApplyTick({
        isDisposed: () => this.isDisposed,
        refreshFeed: async () => {
          await this.checkForUpdates({ trigger: "periodic" });
        },
        applyWhenIdle: () => tryApplyStagedWhenIdle({
          updateReady: this.state.type === "ready",
          optInEnabled: this.options.getAutoUpdateWhenIdleOptIn?.() ?? false,
          gateEnabled: this.options.getAutoUpdateWhenIdleGateEnabled?.() ?? false,
          signals: this.options.idleRelaunchSignals,
          stillReady: () => this.state.type === "ready",
          quitAndInstall: () => this.quitAndInstall(),
          log: this.options.log
        }),
        cancelRearm: () => this.clearPeriodicArm(),
        log: this.options.log
      }).finally(() => {
        this.periodicTickInFlight = false;
      });
    });
  }
  nextPeriodicDelayMs() {
    const interval = this.options.checkIntervalMs ?? DEFAULT_CHECK_INTERVAL_MS;
    const jitterCeiling = this.options.checkIntervalJitterMs ?? DEFAULT_CHECK_INTERVAL_JITTER_MS;
    if (jitterCeiling <= 0) {
      return interval;
    }
    const random = this.options.random ?? Math.random;
    return interval + Math.floor(random() * jitterCeiling);
  }
  dispose() {
    this.isDisposed = true;
    this.initialArm?.dispose();
    this.clearPeriodicArm();
    this.clearStagingTimer();
    this.checkAbort?.abort();
    this.feedServer.stop();
    if (this.stagingDir != null && !this.installerLaunched && this.stagedInstallerPath == null && this.stagedZipPath == null) {
      void (0, import_promises21.rm)(this.stagingDir, { recursive: true, force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "staging-cleanup", error6)
      );
    }
  }
  getStatus() {
    const gate2 = this.releaseTrackGate();
    const currentTrack = this.effectiveTrack();
    return {
      state: this.state,
      currentVersion: this.options.currentVersion,
      currentTrack,
      trackOverride: this.options.getTrackOverride(),
      buildDefaultTrack: this.options.buildDefaultTrack,
      availableTracks: availableUpdateTracks({
        unlockInternalTracks: gate2.unlockInternalTracks,
        effectiveTrack: currentTrack
      }),
      isTrackManagedByPolicy: gate2.managedTrack != null,
      isBelowMinimumVersion: this.isBelowMinimumVersion(),
      autoUpdateWhenIdleOptIn: this.options.getAutoUpdateWhenIdleOptIn?.() ?? false,
      autoUpdateWhenIdleGateEnabled: this.options.getAutoUpdateWhenIdleGateEnabled?.() ?? false
    };
  }
  setAutoUpdateWhenIdleOptIn(enabled) {
    this.options.persistAutoUpdateWhenIdleOptIn?.(enabled);
    const status = this.getStatus();
    this.options.onStatusChange(status);
    return status;
  }
  /**
   * Fail-open by design: a disabled updater (which cannot update) and an
   * unset, wrong-typed, or unparseable minimum must never block anyone.
   */
  isBelowMinimumVersion() {
    if (this.state.type === "disabled") {
      return false;
    }
    if (this.backendRequiresUpdate) {
      return true;
    }
    const minimum = this.options.getMinimumVersion?.();
    if (typeof minimum !== "string" || minimum.length === 0) {
      return false;
    }
    if (parseVersion(minimum) == null || parseVersion(this.options.currentVersion) == null) {
      return false;
    }
    return compareVersions(this.options.currentVersion, minimum) < 0;
  }
  /**
   * Re-broadcasts the status after an experiment refresh, and kicks an
   * immediate check when the running build just became blocked.
   */
  noteMinimumVersionMayHaveChanged() {
    if (this.isDisposed || this.state.type === "disabled") {
      return;
    }
    this.emitStatus();
    if (this.isBelowMinimumVersion() && this.state.type === "idle") {
      void this.checkForUpdates({ trigger: "min_version" });
    }
  }
  noteBackendUpdateRequirement(required3) {
    if (this.isDisposed || this.state.type === "disabled") {
      return;
    }
    if (this.backendRequiresUpdate === required3) {
      return;
    }
    this.backendRequiresUpdate = required3;
    this.emitStatus();
    if (required3 && this.state.type === "idle") {
      void this.checkForUpdates({ trigger: "backend_gate" });
    }
  }
  /**
   * Applies release-track policy after an experiment refresh: drain a stranded
   * override (live bootstrap only, never while managed); re-target on change.
   */
  noteReleaseTrackGateMayHaveChanged() {
    if (this.isDisposed || this.state.type === "disabled") {
      return;
    }
    const gate2 = this.releaseTrackGate();
    const override = this.options.getTrackOverride();
    if (override != null && gate2.managedTrack == null && this.options.hasLiveExperimentBootstrap?.() === true && !selectableUpdateTracks(gate2.unlockInternalTracks).includes(override)) {
      void this.setTrackOverride("stable").catch((error6) => {
        this.options.log?.(`Release-track drain failed: ${errorMessage(error6)}`);
      });
      return;
    }
    const effective = this.effectiveTrack();
    const previous = this.notedEffectiveTrack;
    this.notedEffectiveTrack = effective;
    if (previous != null && previous !== effective) {
      void this.retargetForTrackChange().catch((error6) => {
        this.options.log?.(`Release-track re-target failed: ${errorMessage(error6)}`);
      });
      return;
    }
    this.emitStatus();
  }
  /**
   * Ask the update server about the current track and, when it points at a
   * version newer than the running one — or the staged one, when parked in
   * `ready` — drive download -> Squirrel staging end to end. Checks keep
   * running while an update is staged so a strictly newer release supersedes
   * it (Squirrel re-stages the newer build) and a single restart lands on the
   * actual latest; an equal or older offer leaves the staged build untouched.
   * A failure while staged keeps the staged build installable — explicit
   * checks record it on the `ready` state, background ones stay quiet.
   * No-ops while a check is already in flight or Squirrel is mid-staging.
   */
  async checkForUpdates(input) {
    if (this.checkAbort != null) {
      return this.getStatus();
    }
    if (this.state.type !== "idle" && this.state.type !== "ready") {
      return this.getStatus();
    }
    const abort = new AbortController();
    this.checkAbort = abort;
    const track = this.effectiveTrack();
    const isExplicit = input.trigger === "explicit";
    const seq2 = ++this.checkSeq;
    const checkStartedAtMs = Date.now();
    this.emitCheckReport({
      action: "started",
      seq: seq2,
      trigger: input.trigger,
      track
    });
    const emitCheckResult = (result) => {
      this.emitCheckReport({
        action: "result",
        seq: seq2,
        trigger: input.trigger,
        track,
        durationMs: Date.now() - checkStartedAtMs,
        ...result
      });
    };
    let resultEmitted = false;
    if (this.state.type === "idle") {
      this.setState({ type: "checking" });
    }
    let attemptedVersion;
    try {
      const manifest = await this.fetchUpdate(track, abort.signal);
      if (!abort.signal.aborted) {
        if (manifest == null || !this.shouldApplyOffer(manifest.version)) {
          emitCheckResult(
            manifest == null ? { result: "no_update" } : { result: "up_to_date", targetVersion: manifest.version }
          );
          resultEmitted = true;
          if (this.stagedVersion == null) {
            this.setState({
              type: "idle",
              lastCheck: { at: Date.now(), result: "up-to-date" }
            });
          } else if (this.state.type === "ready" && this.state.lastCheck != null) {
            this.setState({ type: "ready", version: this.stagedVersion });
          }
        } else {
          attemptedVersion = manifest.version;
          emitCheckResult({ result: "offer", targetVersion: manifest.version });
          resultEmitted = true;
          this.attemptTrack = track;
          this.setState({ type: "available", version: manifest.version });
          await this.downloadAndStage(manifest, track, abort.signal);
        }
      }
    } catch (error6) {
      if (!abort.signal.aborted) {
        const message = errorMessage(error6);
        this.options.log?.(
          `Update check failed (track: ${track}, trigger: ${input.trigger}): ${message}`
        );
        if (attemptedVersion !== void 0) {
          this.emitOutcome("failed", error6 instanceof Error ? error6.constructor.name : void 0);
        } else {
          emitCheckResult({
            result: "error",
            error: classifyUpdateCheckError(error6),
            errorClass: error6 instanceof Error ? error6.constructor.name : void 0
          });
          resultEmitted = true;
        }
        this.feedServer.stop();
        if (this.stagedVersion == null) {
          this.setState({
            type: "idle",
            lastCheck: {
              at: Date.now(),
              result: "error",
              errorMessage: message
            }
          });
        } else if (isExplicit) {
          this.setState({
            type: "ready",
            version: this.stagedVersion,
            lastCheck: {
              at: Date.now(),
              result: "error",
              errorMessage: message
            }
          });
        } else if (this.state.type !== "ready") {
          this.setState({ type: "ready", version: this.stagedVersion });
        }
      }
    } finally {
      if (abort.signal.aborted && !resultEmitted && attemptedVersion === void 0) {
        emitCheckResult({ result: "error", error: SandError.updateCheckAborted() });
      }
      if (this.checkAbort === abort) {
        this.checkAbort = null;
        if (abort.signal.aborted) {
          this.foldTransientStateToParked();
        }
      }
    }
    return this.getStatus();
  }
  foldTransientStateToParked() {
    if (this.state.type === "checking" || this.state.type === "available" || this.state.type === "downloading") {
      this.feedServer.stop();
      this.setState(this.parkedState());
    }
  }
  /**
   * Where the machine settles when no work is in flight: `ready` while a
   * Squirrel-staged build is still installable, `idle` otherwise.
   */
  parkedState() {
    return this.stagedVersion != null ? { type: "ready", version: this.stagedVersion } : { type: "idle" };
  }
  /**
   * Persist the user's track choice (null clears the override back to the
   * build default) and re-check against the new feed. A staging update is
   * left alone (Squirrel is mid-handoff); a staged (`ready`) build stays
   * installable while the new track is re-checked, and is superseded only
   * when that track offers a strictly newer build.
   */
  async setTrackOverride(track) {
    const previous = this.effectiveTrack();
    this.options.persistTrackOverride(track);
    if (this.state.type === "disabled" || this.effectiveTrack() === previous) {
      this.emitStatus();
      return this.getStatus();
    }
    return await this.retargetForTrackChange();
  }
  /** The tail of every effective-track change: abandon old-track work, re-check. */
  async retargetForTrackChange() {
    this.notedEffectiveTrack = this.effectiveTrack();
    if (this.state.type === "checking" || this.state.type === "available" || this.state.type === "downloading") {
      this.checkAbort?.abort();
      this.checkAbort = null;
      this.feedServer.stop();
      this.setState(this.parkedState());
    } else {
      if (this.state.type === "ready") {
        this.checkAbort?.abort();
        this.checkAbort = null;
      }
      this.emitStatus();
    }
    if (this.state.type === "idle" || this.state.type === "ready") {
      return await this.checkForUpdates({ trigger: "track_change" });
    }
    return this.getStatus();
  }
  /**
   * Restart into the staged update. Only meaningful from `ready`. The Windows
   * path spawns nothing here — the quit can be deferred while before-quit
   * work finishes, and the installer must never race a still-alive app — so
   * it latches the relaunch flag and requests the quit; `applyStagedOnQuit`
   * runs the installer on the way out.
   */
  quitAndInstall() {
    if (this.state.type !== "ready") {
      return false;
    }
    if (this.responseKind === "iupdate") {
      if (this.stagedInstallerPath == null || this.forceRunOnQuit) {
        return false;
      }
      this.recordApplyRequested(this.state.version);
      this.forceRunOnQuit = true;
      this.options.windows?.quit();
      return true;
    }
    if (this.options.squirrel == null) {
      return false;
    }
    this.recordApplyRequested(this.state.version);
    this.options.squirrel.quitAndInstall();
    return true;
  }
  applyMechanism() {
    return this.responseKind === "iupdate" ? "nsis" : "squirrel";
  }
  settleApplyMarker() {
    const marker = this.options.applyMarker?.peek();
    if (marker == null) return;
    const reports = decideUpdateApplySettlement(marker, this.options.currentVersion, Date.now());
    for (const report of reports) this.options.reportApply?.(report);
    this.options.applyMarker?.clear();
  }
  recordApplyRequested(targetVersion) {
    const mechanism = this.applyMechanism();
    this.options.applyMarker?.recordRequested({
      mechanism,
      targetVersion,
      fromVersion: this.options.currentVersion
    });
    this.options.reportApply?.({ outcome: "requested", mechanism, targetVersion });
  }
  /**
   * Run the staged Windows installer on explicit restart-to-update only.
   * A plain quit must not reinstall into a stale remembered directory. The
   * Squirrel path needs nothing here because a staged mac update installs on
   * relaunch.
   */
  applyStagedOnQuit() {
    if (this.stagedInstallerPath == null || !this.forceRunOnQuit) {
      return;
    }
    const installerPath = this.stagedInstallerPath;
    this.stagedInstallerPath = null;
    this.installerLaunched = true;
    this.options.applyMarker?.recordSpawned();
    this.options.windows?.installOnQuit(installerPath, {
      forceRun: true,
      onSpawnError: (error6) => this.options.applyMarker?.recordSpawnFailed(error6)
    });
  }
  /** True when an explicit restart-to-update will run the staged Windows installer. */
  willRunStagedInstallerOnQuit() {
    return this.stagedInstallerPath != null && this.forceRunOnQuit;
  }
  releaseTrackGate() {
    return this.options.getReleaseTrackGate?.() ?? {
      managedTrack: void 0,
      unlockInternalTracks: false
    };
  }
  effectiveTrack() {
    return resolveEffectiveTrack({
      managedTrack: this.releaseTrackGate().managedTrack,
      userOverride: this.options.getTrackOverride(),
      buildDefault: this.options.buildDefaultTrack
    });
  }
  /**
   * Whether an offered version should be downloaded and staged. Normally this
   * requires a strict version upgrade over the baseline — the staged build if
   * one is parked in `ready`, otherwise the running build — so an equal or
   * older offer is never applied and stable users are never downgraded.
   *
   * Beta-period exception (see NIGHTLY_UPDATE_TRACK_DISABLED in
   * update-track.ts): a machine running a Nightly PRERELEASE build is stranded
   * once Nightly is disabled, because a nightly prerelease sorts *above* the
   * current Stable offer, so the strict check rejects that Stable release as a
   * downgrade. To migrate such a machine back onto Stable we allow it to move
   * sideways/down from a nightly prerelease onto a stable release. This fires
   * only when nothing is staged yet and the running build is a prerelease, so
   * normal Stable users (whose running build is a release) never auto-downgrade,
   * and re-checks after the migration is staged fall back to strict upgrades.
   */
  shouldApplyOffer(offerVersion) {
    const baseline = this.stagedVersion ?? this.options.currentVersion;
    if (isNewerVersion(offerVersion, baseline)) {
      return true;
    }
    const offerTrack = parseVersion(offerVersion)?.prerelease[0];
    const currentTrack = parseVersion(this.options.currentVersion)?.prerelease[0];
    if (this.stagedVersion == null && offerVersion !== this.options.currentVersion && offerTrack != null && offerTrack !== currentTrack) {
      return true;
    }
    return NIGHTLY_UPDATE_TRACK_DISABLED && this.stagedVersion == null && isPrerelease(this.options.currentVersion) && !isPrerelease(offerVersion) && offerVersion !== this.options.currentVersion;
  }
  /**
   * Query the update server for the resolved track. Returns `null` on HTTP 204
   * (the server's "no update available" signal); otherwise parses the
   * platform's response shape into a manifest.
   */
  async fetchUpdate(track, signal) {
    const fetchImpl = this.options.fetchImpl ?? fetch;
    const url3 = buildUpdateRequestUrl(
      this.options.feedBaseUrl ?? DEFAULT_UPDATE_BASE_URL,
      track,
      this.options.currentVersion,
      this.options.machineId,
      this.updatePlatform
    );
    const response = await fetchImpl(url3, {
      redirect: "follow",
      signal,
      headers: { "cache-control": "no-cache" }
    });
    if (response.status === 204) {
      return null;
    }
    if (!response.ok) {
      throw new UpdateHttpStatusError(response.status, url3);
    }
    return parseUpdateResponse(await response.json(), this.responseKind);
  }
  async ensureStagingDir() {
    if (this.stagingDir == null) {
      this.stagingDir = await (0, import_promises21.mkdtemp)((0, import_node_path57.join)(this.options.tempDir, "sand-update-"));
    }
    return this.stagingDir;
  }
  async downloadAndStage(manifest, track, signal) {
    const downloadPath = (0, import_node_path57.join)(
      await this.ensureStagingDir(),
      `sand-update-${manifest.version}.${this.responseKind === "iupdate" ? "exe" : "zip"}`
    );
    let lastEmittedProgress = -1;
    this.setState({
      type: "downloading",
      version: manifest.version,
      progress: null
    });
    await downloadAndVerify({
      url: manifest.url,
      sha256: manifest.sha256,
      destinationPath: downloadPath,
      fetchImpl: this.options.fetchImpl,
      signal,
      onProgress: ({ receivedBytes, totalBytes }) => {
        if (totalBytes == null || signal.aborted) {
          return;
        }
        const progress = Math.min(receivedBytes / totalBytes, 1);
        if (progress - lastEmittedProgress >= PROGRESS_EMIT_STEP) {
          lastEmittedProgress = progress;
          this.setState({
            type: "downloading",
            version: manifest.version,
            progress
          });
        }
      }
    });
    if (signal.aborted || this.effectiveTrack() !== track) {
      await (0, import_promises21.rm)(downloadPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "download-cleanup", error6)
      );
      if (!signal.aborted) {
        this.setState(this.parkedState());
      }
      return;
    }
    if (this.responseKind === "iupdate") {
      await this.stageWindowsInstaller(manifest.version, downloadPath, signal, track);
      return;
    }
    if (this.options.squirrel == null) {
      await (0, import_promises21.rm)(downloadPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "download-cleanup", error6)
      );
      throw new SandUpdateApplyError(
        "Update downloaded and verified, but applying updates requires Squirrel.Mac (macOS only)."
      );
    }
    this.setState({ type: "staging", version: manifest.version });
    this.stagedZipPath = downloadPath;
    const feedUrl = await this.feedServer.start({
      version: manifest.version,
      zipPath: downloadPath,
      releaseName: manifest.name,
      pubDate: manifest.pubDate
    });
    this.options.squirrel.setFeedURL({ url: feedUrl });
    this.stagedVersion = null;
    this.stagedAtMs = null;
    this.invalidatePendingApply(manifest.version);
    this.options.squirrel.checkForUpdates();
    this.startStagingTimeout(manifest.version);
  }
  /**
   * Windows staging: the installer's signature is the integrity gate (the
   * update server returns no hash for this path), so a file that fails
   * verification is deleted and never executed. On success the installer is
   * parked for `ready`; a previously staged one is superseded and removed.
   */
  async stageWindowsInstaller(version4, installerPath, signal, track) {
    const windows = this.options.windows;
    if (windows == null) {
      await (0, import_promises21.rm)(installerPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "installer-cleanup", error6)
      );
      throw new SandUpdateApplyError(
        "Update downloaded, but no installer backend is available to apply it on this platform."
      );
    }
    this.setState({ type: "staging", version: version4 });
    try {
      await windows.verifySignature(installerPath);
    } catch (error6) {
      await (0, import_promises21.rm)(installerPath, { force: true }).catch(
        (cleanupError) => reportDesktopEdgeFailure("update", "installer-cleanup", cleanupError)
      );
      throw new SandUpdateApplyError(
        `Installer signature verification failed: ${errorMessage(error6)}`
      );
    }
    if (signal.aborted || this.effectiveTrack() !== track) {
      await (0, import_promises21.rm)(installerPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "installer-cleanup", error6)
      );
      if (!signal.aborted) {
        this.setState(this.parkedState());
      }
      return;
    }
    if (this.stagedInstallerPath != null && this.stagedInstallerPath !== installerPath) {
      void (0, import_promises21.rm)(this.stagedInstallerPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "staged-cleanup", error6)
      );
    }
    this.invalidatePendingApply(version4);
    this.stagedInstallerPath = installerPath;
    this.stagedVersion = version4;
    this.stagedAtMs = Date.now();
    this.recordApplyStaged(version4);
    this.emitOutcome("staged");
    this.setState({ type: "ready", version: version4 });
  }
  invalidatePendingApply(supersedingVersion) {
    const marker = this.options.applyMarker?.peek();
    if (marker != null && marker.phase !== "staged") {
      this.options.reportApply?.({
        outcome: "superseded_during_confirm",
        mechanism: marker.mechanism,
        targetVersion: marker.targetVersion,
        fromVersion: marker.fromVersion,
        phase: marker.phase,
        supersedingVersion
      });
    }
    this.options.applyMarker?.clear();
  }
  // Checks only start from the parked states (`idle`/`ready`), so a Squirrel
  // that never reports back ("update-downloaded"/"error") would otherwise
  // wedge the machine in `staging` and silently disable updates until restart.
  startStagingTimeout(version4) {
    this.clearStagingTimer();
    this.stagingArm = realClock.schedule(
      this.options.stagingTimeoutMs ?? DEFAULT_STAGING_TIMEOUT_MS,
      () => {
        this.stagingArm = null;
        if (this.state.type !== "staging") {
          return;
        }
        this.cleanupStagingArtifacts();
        const message = `Squirrel did not finish staging ${SAND_PRODUCT_DISPLAY_NAME} ${version4} in time; will retry on the next check.`;
        this.options.log?.(message);
        this.emitOutcome("timeout");
        this.setState({
          type: "idle",
          lastCheck: { at: Date.now(), result: "error", errorMessage: message }
        });
      }
    );
  }
  clearStagingTimer() {
    this.stagingArm?.dispose();
    this.stagingArm = null;
  }
  onSquirrelStaged() {
    if (this.state.type !== "staging") {
      return;
    }
    const { version: version4 } = this.state;
    this.cleanupStagingArtifacts();
    this.stagedVersion = version4;
    this.stagedAtMs = Date.now();
    this.recordApplyStaged(version4);
    this.emitOutcome("staged");
    this.setState({ type: "ready", version: version4 });
  }
  recordApplyStaged(targetVersion) {
    this.options.applyMarker?.recordStaged({
      mechanism: this.applyMechanism(),
      targetVersion,
      fromVersion: this.options.currentVersion
    });
  }
  onSquirrelError(message, outcome) {
    if (this.state.type !== "staging") {
      this.options.log?.(`Squirrel error outside staging: ${message}`);
      return;
    }
    this.cleanupStagingArtifacts();
    this.options.log?.(`Squirrel failed to stage the update: ${message}`);
    this.emitOutcome(outcome);
    this.setState({
      type: "idle",
      lastCheck: { at: Date.now(), result: "error", errorMessage: message }
    });
  }
  cleanupStagingArtifacts() {
    this.clearStagingTimer();
    this.feedServer.stop();
    if (this.stagedZipPath != null) {
      void (0, import_promises21.rm)(this.stagedZipPath, { force: true }).catch(
        (error6) => reportDesktopEdgeFailure("update", "staged-cleanup", error6)
      );
      this.stagedZipPath = null;
    }
  }
  setState(state) {
    this.state = state;
    this.emitStatus();
  }
  emitStatus() {
    this.options.onStatusChange(this.getStatus());
  }
  // Called before the terminal setState, so the state still names the phase the
  // attempt died in and carries the version it was applying.
  emitOutcome(outcome, errorClass) {
    this.options.reportOutcome?.({
      outcome,
      phase: this.state.type,
      track: this.attemptTrack ?? this.effectiveTrack(),
      currentVersion: this.options.currentVersion,
      targetVersion: "version" in this.state ? this.state.version : void 0,
      errorClass
    });
  }
  emitCheckReport(report) {
    const flagsAgeMs = this.options.getFlagsAgeMs?.();
    const stagedAgePart = this.stagedAtMs != null ? { stagedAgeMs: Math.max(0, Date.now() - this.stagedAtMs) } : {};
    this.options.reportCheck?.({
      ...report,
      currentVersion: this.options.currentVersion,
      ...flagsAgeMs != null ? { flagsAgeMs } : {},
      ...this.stagedVersion != null ? { stagedVersion: this.stagedVersion, ...stagedAgePart } : {}
    });
  }
};

// src/electron-main/update/win32-installer.ts
var import_node_child_process14 = require("node:child_process");
var import_node_util12 = require("node:util");
init_zod();
init_errors2();
var WINDOWS_INSTALLER_SIGNER_ALLOWLIST = [
  "Anysphere, Inc.",
  "Anysphere"
];
var signatureProbeSchema = external_exports.object({
  status: external_exports.string(),
  signerCommonName: external_exports.string()
});
var POWERSHELL_TIMEOUT_MS = 3e4;
var SandInstallerSignatureError = class extends Error {
};
var execFileAsync5 = (0, import_node_util12.promisify)(import_node_child_process14.execFile);
async function runPowershellDefault(args) {
  return await execFileAsync5("powershell.exe", [...args], {
    timeout: POWERSHELL_TIMEOUT_MS,
    windowsHide: true
  });
}
function spawnDetachedDefault(command, args, onError) {
  const child = (0, import_node_child_process14.spawn)(command, [...args], {
    detached: true,
    stdio: "ignore"
  });
  child.on("error", (error6) => onError?.(error6));
  child.unref();
}
var SandWindowsInstaller = class {
  constructor(options) {
    this.options = options;
  }
  options;
  async verifySignature(installerPath) {
    const escapedPath = installerPath.replace(/'/g, "''");
    const script = [
      "$ErrorActionPreference = 'Stop'",
      `$sig = Get-AuthenticodeSignature -LiteralPath '${escapedPath}'`,
      "$cn = if ($sig.SignerCertificate) { $sig.SignerCertificate.GetNameInfo('SimpleName', $false) } else { '' }",
      "[pscustomobject]@{ status = $sig.Status.ToString(); signerCommonName = $cn } | ConvertTo-Json -Compress"
    ].join("; ");
    const runPowershell = this.options.runPowershell ?? runPowershellDefault;
    const { stdout } = await runPowershell(["-NoProfile", "-NonInteractive", "-Command", script]);
    let probe;
    try {
      probe = JSON.parse(stdout.trim());
    } catch {
      throw new SandInstallerSignatureError("unreadable signature probe output");
    }
    const parsed2 = signatureProbeSchema.safeParse(probe);
    if (!parsed2.success) {
      throw new SandInstallerSignatureError("unreadable signature probe output");
    }
    if (parsed2.data.status !== "Valid") {
      throw new SandInstallerSignatureError(`signature status ${parsed2.data.status}`);
    }
    const allowlist = this.options.signerAllowlist ?? WINDOWS_INSTALLER_SIGNER_ALLOWLIST;
    if (!allowlist.includes(parsed2.data.signerCommonName)) {
      throw new SandInstallerSignatureError(`unexpected signer "${parsed2.data.signerCommonName}"`);
    }
  }
  installOnQuit(installerPath, options) {
    this.runInstaller(
      installerPath,
      options.forceRun ? ["--updated", "/S", "--force-run"] : ["--updated", "/S"],
      options.onSpawnError
    );
  }
  quit() {
    this.options.quit();
  }
  runInstaller(installerPath, args, onSpawnError) {
    this.options.log?.(`Running installer: ${installerPath} ${args.join(" ")}`);
    const spawnDetached = this.options.spawnDetached ?? spawnDetachedDefault;
    try {
      spawnDetached(installerPath, args, onSpawnError);
    } catch (error6) {
      this.options.log?.(`Installer spawn failed: ${errorMessage(error6)}`);
      onSpawnError?.(error6);
    }
  }
};

// src/electron-main/update/update-wiring.ts
function createUpdateServiceWiring(deps) {
  const updateService2 = new SandUpdateService({
    currentVersion: deps.currentVersion,
    buildDefaultTrack: deps.buildDefaultTrack,
    disabledReason: deps.disabledReason,
    squirrel: process.platform === "darwin" ? import_electron48.autoUpdater : null,
    windows: process.platform === "win32" ? new SandWindowsInstaller({
      quit: () => import_electron48.app.quit(),
      log: (message) => console.error(`[sand-update] ${message}`)
    }) : null,
    tempDir: import_electron48.app.getPath("temp"),
    machineId: deps.machineId,
    feedBaseUrl: process.env.SAND_UPDATE_FEED_BASE_URL,
    getTrackOverride: () => deps.settingsStore.getUpdateTrackOverride(),
    persistTrackOverride: (track) => deps.settingsStore.setUpdateTrackOverride(track),
    getAutoUpdateWhenIdleOptIn: () => deps.settingsStore.getAutoUpdateWhenIdleOptIn(),
    persistAutoUpdateWhenIdleOptIn: (enabled) => deps.settingsStore.setAutoUpdateWhenIdleOptIn(enabled),
    getAutoUpdateWhenIdleGateEnabled: () => deps.getExperimentService()?.checkFeatureGate("sand_auto_update_when_idle") ?? false,
    idleRelaunchSignals: createIdleRelaunchSignals({
      probeHostIdle: () => deps.getHostStatus().then(
        (status) => status.isBusy ? { kind: "busy" } : { kind: "confirmed-idle" },
        () => ({ kind: "unavailable" })
      )
    }),
    getMinimumVersion: () => deps.getExperimentService()?.getDynamicConfig("sand_min_client_version").min_version ?? null,
    getReleaseTrackGate: () => resolveReleaseTrackGate(
      deps.getExperimentService()?.getDynamicConfig("sand_internal_release_track_override") ?? {}
    ),
    hasLiveExperimentBootstrap: () => deps.getExperimentService()?.hasLiveStatsigBootstrap() === true,
    getFlagsAgeMs: () => deps.getExperimentService()?.getFlagsAgeMs(),
    onStatusChange: (status) => deps.emitStatus(status),
    log: (message) => console.error(`[sand-update] ${message}`),
    reportOutcome: deps.reportOutcome,
    reportCheck: deps.reportCheck,
    reportApply: deps.reportApply,
    applyMarker: createUpdateApplyMarkerStore(
      path15.join(import_electron48.app.getPath("userData"), "sand-update-apply-marker.json")
    )
  });
  updateService2.start();
  return updateService2;
}

// src/electron-main/vnc/vnc-trust.ts
var import_node_path58 = __toESM(require("node:path"), 1);
var import_electron49 = require("electron");

// src/shared/rpc/vnc.ts
var boxVncRpcContract = declareRpcContract("box-vnc");
var BOX_VNC_METHOD_TABLE = {
  readClipboard: { args: "none" },
  writeClipboard: { args: "object" },
  reportUserPresence: { args: "object" }
};

// src/electron-main/vnc/vnc-edge.ts
function createBoxVncTrust(isTrustedBoxDesktopFrameUrl) {
  return {
    // Authorize by session partition first: only the trusted box-desktop webview
    // lives in BOX_VNC_PARTITION, and only it loads the clipboard-bridge preload.
    // Defense in depth: also require the sending frame's origin to be a trusted
    // box-desktop origin, so a forever-box webview navigated elsewhere can't reach
    // the host clipboard.
    boxDesktopWebview: {
      kind: "require",
      test: (sender) => sender.isBoxVncPartition && sender.frameUrl != null && sender.frameUrl.length > 0 && isTrustedBoxDesktopFrameUrl(sender.frameUrl),
      denial: "The box-VNC edge is only accessible from the trusted box-desktop webview."
    }
  };
}
var family2 = edgeFamily();
function createBoxVncHandlers(deps) {
  return {
    ...family2("boxDesktopWebview", {
      readClipboard: () => deps.readClipboardText(),
      writeClipboard: ({ text }) => {
        if (typeof text !== "string" || text.length === 0) return;
        deps.writeClipboardText(text);
      },
      reportUserPresence: ({ isPresent }) => {
        if (typeof isPresent !== "boolean") return;
        deps.onUserPresence(isPresent);
      }
    })
  };
}

// src/electron-main/vnc/vnc-trust.ts
var BOX_VNC_PARTITION = "persist:sand-forever-box";
function boxVncEdgeTransport() {
  return {
    handle: (channel3, run) => {
      import_electron49.ipcMain.handle(
        channel3,
        (event, payload) => run(
          {
            isBoxVncPartition: event.sender.session === import_electron49.session.fromPartition(BOX_VNC_PARTITION),
            frameUrl: event.senderFrame?.url ?? null
          },
          payload
        )
      );
    },
    removeHandler: (channel3) => {
      import_electron49.ipcMain.removeHandler(channel3);
    },
    broadcast: () => {
    }
  };
}
function isLoopbackBoxDesktopUrl(url3) {
  const parsed2 = URL.parse(url3);
  if (parsed2 == null) return false;
  const isLoopback = parsed2.hostname === "127.0.0.1" || parsed2.hostname === "localhost";
  return isLoopback && isVncEntryPage(parsed2);
}
function isVncEntryPage(parsed2) {
  return parsed2.pathname.endsWith("/vnc.html");
}
function registerBoxVncTrust(deps) {
  const previewWebviewPreloadPath = import_node_path58.default.join(deps.preloadDistDir, "preload-webview.cjs");
  const previewVncPreloadPath = import_node_path58.default.join(deps.preloadDistDir, "preload-vnc.cjs");
  const trustedBoxDesktopOrigins = /* @__PURE__ */ new Set();
  const boxDesktopNetworkTokens = /* @__PURE__ */ new Map();
  function rememberNetworkToken(rawUrl) {
    const url3 = URL.parse(rawUrl);
    if (url3 == null) return;
    const token = url3.searchParams.get("network_token");
    if (token != null && token.length > 0) {
      boxDesktopNetworkTokens.set(url3.host, token);
    }
  }
  const boxDesktopHostTokenSource = /* @__PURE__ */ new Map();
  function recordTokenSource(rawUrl) {
    const url3 = URL.parse(rawUrl);
    if (url3 == null || !isVncEntryPage(url3)) return;
    const token = url3.searchParams.get("network_token");
    if (token != null && token.length > 0) {
      boxDesktopHostTokenSource.set(url3.host, "url");
      return;
    }
    boxDesktopHostTokenSource.set(
      url3.host,
      boxDesktopNetworkTokens.has(url3.host) ? "cached" : "none"
    );
  }
  function getTokenInfo(host) {
    const seeded = boxDesktopNetworkTokens.has(host);
    return {
      seeded,
      source: boxDesktopHostTokenSource.get(host) ?? (seeded ? "cached" : "none")
    };
  }
  const boxDesktopFailingHosts = /* @__PURE__ */ new Set();
  function observeResponse(rawUrl, statusCode) {
    const url3 = URL.parse(rawUrl);
    if (url3 == null) return;
    if (statusCode < 400) {
      boxDesktopFailingHosts.delete(url3.host);
      return;
    }
    if (statusCode >= 500) return;
    if (boxDesktopFailingHosts.has(url3.host)) return;
    boxDesktopFailingHosts.add(url3.host);
    deps.onAssetFailure({
      host: url3.host,
      statusCode,
      tokenInfo: getTokenInfo(url3.host),
      resource: isVncEntryPage(url3) ? "page" : "asset"
    });
  }
  function isBoxWebviewSession(contentsSession) {
    return contentsSession === import_electron49.session.fromPartition(BOX_VNC_PARTITION);
  }
  function installGuestInputGuard(contents) {
    const pinZoom = () => {
      if (contents.isDestroyed()) return;
      contents.setVisualZoomLevelLimits(1, 1);
      contents.setZoomFactor(1);
    };
    pinZoom();
    contents.on("did-finish-load", pinZoom);
    contents.on("before-input-event", (event, input) => {
      if (deps.routeHostInput(input)) {
        event.preventDefault();
      }
    });
  }
  import_electron49.app.on("web-contents-created", (_event, contents) => {
    if (contents.getType() !== "webview") return;
    if (!isBoxWebviewSession(contents.session)) return;
    installGuestInputGuard(contents);
  });
  function isTrustedBoxDesktopFrameUrl(url3) {
    if (isLoopbackBoxDesktopUrl(url3)) return true;
    const parsed2 = URL.parse(url3);
    if (parsed2 == null || !isVncEntryPage(parsed2)) return false;
    return trustedBoxDesktopOrigins.has(parsed2.origin);
  }
  function configureBoxVncSession() {
    const boxSession = import_electron49.session.fromPartition(BOX_VNC_PARTITION);
    boxSession.webRequest.onBeforeSendHeaders((details, callback) => {
      rememberNetworkToken(details.url);
      recordTokenSource(details.url);
      const host = URL.parse(details.url)?.host;
      const token = host == null ? void 0 : boxDesktopNetworkTokens.get(host);
      if (token != null) {
        details.requestHeaders["x-anyrun-network-token"] = token;
      }
      callback({ requestHeaders: details.requestHeaders });
    });
    boxSession.webRequest.onCompleted((details) => {
      observeResponse(details.url, details.statusCode);
    });
  }
  function hardenWebviewAttach(contents) {
    contents.on("will-attach-webview", (_event, webPreferences, params) => {
      webPreferences.nodeIntegration = false;
      webPreferences.contextIsolation = true;
      const isBoxDesktop = params.partition === BOX_VNC_PARTITION;
      webPreferences.sandbox = !isBoxDesktop;
      webPreferences.preload = isBoxDesktop ? previewVncPreloadPath : previewWebviewPreloadPath;
      if (isBoxDesktop && typeof params.src === "string") {
        const origin = URL.parse(params.src)?.origin;
        if (origin != null) {
          trustedBoxDesktopOrigins.add(origin);
        }
        rememberNetworkToken(params.src);
        recordTokenSource(params.src);
      }
      if (typeof params.src === "string") {
        const parsed2 = URL.parse(params.src);
        if (parsed2 == null || parsed2.protocol !== "http:" && parsed2.protocol !== "https:" && parsed2.protocol !== "about:") {
          delete params.src;
        }
      }
    });
  }
  serveEdge(boxVncRpcContract, BOX_VNC_METHOD_TABLE, {
    transport: boxVncEdgeTransport(),
    trust: createBoxVncTrust(isTrustedBoxDesktopFrameUrl),
    handlers: createBoxVncHandlers({
      readClipboardText: () => import_electron49.clipboard.readText(),
      writeClipboardText: (text) => {
        import_electron49.clipboard.writeText(text);
      },
      onUserPresence: deps.onUserPresence
    })
  });
  return { configureBoxVncSession, hardenWebviewAttach, getTokenInfo };
}

// src/electron-main/window-state-persistence.ts
var import_node_fs40 = require("node:fs");
var import_node_path59 = __toESM(require("node:path"), 1);
var import_electron50 = require("electron");
init_sentry2();
function isCloudAgentVm() {
  return ["IS_CLOUD_AGENT", "EVERYSPHERE_DEV_IN_CLOUD", "CURSOR_AGENT"].some((key) => {
    const value = process.env[key]?.trim().toLowerCase();
    return value != null && value !== "" && value !== "0" && value !== "false";
  });
}
function windowStatePath() {
  return import_node_path59.default.join(import_electron50.app.getPath("userData"), "window-state.json");
}
function reportWindowStateFailure(stage, error6) {
  const code = error6 instanceof Error ? error6.code ?? error6.name : typeof error6;
  captureSandSentryWarning(`sand window-state ${stage} failed: ${code}`);
}
var windowStateStore = new SandWindowStateStore({
  readTextFile: () => {
    try {
      return (0, import_node_fs40.readFileSync)(windowStatePath(), "utf-8");
    } catch (error6) {
      if (error6.code !== "ENOENT") {
        reportWindowStateFailure("read", error6);
      }
      return null;
    }
  },
  writeTextFile: async (text) => {
    const statePath = windowStatePath();
    await import_node_fs40.promises.mkdir(import_node_path59.default.dirname(statePath), { recursive: true });
    const tempPath = `${statePath}.${process.pid}.tmp`;
    await import_node_fs40.promises.writeFile(tempPath, text, { encoding: "utf-8", mode: 384 });
    await import_node_fs40.promises.rename(tempPath, statePath);
  },
  reportFailure: reportWindowStateFailure
});
function windowChromeEdgeDeps(getMainWindow) {
  return {
    getMainWindow,
    workAreaFor: (window2) => import_electron50.screen.getDisplayMatching(window2.getBounds()).workArea
  };
}
function resolveSandWindowPlacement() {
  const persisted = windowStateStore.load();
  const placement = resolveSandWindowLaunchPlacement({
    persisted,
    workAreas: import_electron50.screen.getAllDisplays().map((display) => display.workArea)
  });
  const onCloud = isCloudAgentVm();
  return {
    windowOptions: {
      ...placement.bounds ?? {
        width: onCloud ? 1440 : 1040,
        height: onCloud ? 960 : 760
      },
      minWidth: SAND_MIN_WINDOW_SIZE.width,
      minHeight: SAND_MIN_WINDOW_SIZE.height
    },
    bounds: placement.bounds,
    persistedNormalBounds: persisted?.normalBounds ?? null,
    maximize: placement.maximize
  };
}
function applySandWindowPlacement(window2, placement) {
  if (placement.bounds != null) window2.setContentBounds(placement.bounds);
  attachWindowStatePersistence(window2, placement.bounds ?? placement.persistedNormalBounds);
  if (placement.maximize) window2.maximize();
}
function attachWindowStatePersistence(window2, initialBounds) {
  let normalBounds = initialBounds ?? window2.getContentBounds();
  const isPlainWindowed = () => {
    if (window2.isMaximized() || window2.isFullScreen()) return false;
    const bounds = window2.getBounds();
    const normal = window2.getNormalBounds();
    return bounds.x === normal.x && bounds.y === normal.y && bounds.width === normal.width && bounds.height === normal.height;
  };
  const persist2 = () => {
    if (window2.isDestroyed()) return;
    if (isPlainWindowed()) {
      normalBounds = window2.getContentBounds();
    }
    windowStateStore.note({
      version: 1,
      normalBounds,
      isMaximized: window2.isMaximized()
    });
  };
  window2.on("resize", persist2);
  window2.on("move", persist2);
  window2.on("maximize", persist2);
  window2.on("unmaximize", persist2);
  window2.on("close", persist2);
}

// src/electron-main/main.cts
var desktopLifecycle = createDesktopLifecycleReporter();
var processCrashGuards = installProcessCrashGuards({
  scope: "sand-desktop"
});
var sessionDeathSettlement;
var desktopProcessCrashReporter = createDesktopProcessCrashReporter({
  report: desktopLifecycle.reportDesktopProcessCrash,
  captureCrash: captureSandDesktopCrash,
  monotonicNow: () => performance.now()
});
processCrashGuards.setReporter((error6, kind) => {
  sessionDeathSettlement?.noteCrashSeen();
  desktopProcessCrashReporter(error6, kind);
});
var desktopStartup = createDesktopStartupTracker({
  report: desktopLifecycle.reportDesktopStartup,
  captureFailure: captureSandDesktopStartupFailure,
  monotonicNow: () => performance.now(),
  scheduleStuck: (run) => void delay2(DESKTOP_STARTUP_STUCK_MS).then(run),
  translated: resolveDesktopTranslated({
    platform: process.platform,
    runningUnderArm64Translation: () => import_electron51.app.runningUnderARM64Translation
  })
});
installDesktopChildGoneTelemetry({
  app: import_electron51.app,
  report: desktopLifecycle.reportDesktopRendererLifecycle,
  isCoordinatorService: (serviceName) => serviceName === COORDINATOR_SERVICE_NAME
});
installLocalExecLifecycleReporter(desktopLifecycle.reportDesktopLocalExecLifecycle);
var coordinatorHandoffTelemetry = createCoordinatorHandoffTelemetry(
  desktopLifecycle.reportDesktopCoordinatorHandoff
);
registerSandMediaScheme();
if ((process.env.SAND_BACKEND_URL ?? "").includes("localhost")) {
  (0, import_node_dns.setDefaultResultOrder)("ipv4first");
}
var mainWindow;
var coordinatorAccountRuntime;
var boxMigrationRelay;
var coordinatorMainLegs = createCoordinatorMainLegs({
  onProblem: (detail) => console.error(`[sand][coordinator] ${detail}`)
});
var coordinatorGatewayLegs = coordinatorMainLegs.legs;
var devGatewayOfflineControl = createDevGatewayOfflineControl(
  (induced) => coordinatorGatewayLegs.setDevGatewayOffline({ induced })
);
var syncWindowFocused = createWindowFocusSync({
  getMainWindow: () => mainWindow,
  setWindowFocused: (args) => coordinatorGatewayLegs.setWindowFocused(args),
  reportFailure: (error6) => reportDesktopEdgeFailure("window-focus", "push", error6)
});
var desktopTelemetry;
var desktopEventLoopSampler;
var desktopProductAnalytics;
var coordinatorResyncCompleted;
var updateTelemetryRelay = createUpdateTelemetryRelay();
var boxVisibilityTracker;
var appIsQuitting = false;
var cursorAuthSignedIn = false;
var accountTransitionDeparting = false;
var QUIT_TELEMETRY_FLUSH_TIMEOUT_MS = 2e3;
var QUIT_TELEMETRY_PRESERVE_TIMEOUT_MS = 500;
var quitTelemetryFlushDeadline = createDeadlinePolicy2({
  name: "desktop-telemetry-quit",
  timeoutMs: QUIT_TELEMETRY_FLUSH_TIMEOUT_MS
});
var quitTelemetryFlush = createQuitTelemetryFlush({
  deadline: quitTelemetryFlushDeadline,
  failurePreserveDeadline: createDeadlinePolicy2({
    name: "desktop-telemetry-quit-preserve",
    timeoutMs: QUIT_TELEMETRY_PRESERVE_TIMEOUT_MS
  }),
  onFailure: (error6) => reportDesktopEdgeFailure("telemetry", "quit-flush-race", error6),
  preserveOnFailure: async () => {
    await desktopTelemetry?.spillPending();
  },
  onSettled: () => import_electron51.app.quit()
});
var updateService;
var egressTunnelController;
var mcpDesktop;
var boxVncTrust;
var isAttachProdBox = !import_electron51.app.isPackaged && resolveAttachProdBoxPreferred(process.env);
if (isAttachProdBox) {
  process.env.SAND_ATTACH_PROD_BOX = "1";
} else if (!import_electron51.app.isPackaged) {
  process.env.SAND_ATTACH_PROD_BOX = "0";
}
process.env.SAND_PACKAGED = isAttachProdBox || import_electron51.app.isPackaged ? "1" : "0";
var appPackageJson = (() => {
  try {
    return JSON.parse((0, import_node_fs42.readFileSync)(import_node_path61.default.join(__dirname, "..", "..", "package.json"), "utf-8"));
  } catch {
    return {};
  }
})();
var isSandLabBuild2 = appPackageJson.sandLab === true;
process.env.SAND_LAB = isSandLabBuild2 ? "1" : "0";
if (typeof appPackageJson.version === "string") {
  process.env.SAND_CLIENT_APP_VERSION = appPackageJson.version;
}
var sandUserDataDir = bootstrapDesktopUserData({ isLabBuild: isSandLabBuild2 });
var sentryEnabled = import_electron51.app.isPackaged && process.env.SAND_DISABLE_TELEMETRY !== "1";
var sentryEnvironment = resolveSandSentryEnvironment({
  isLabBuild: isSandLabBuild2,
  sandTrack: appPackageJson.sandTrack
});
initSandSentryForDesktop({ enabled: sentryEnabled, environment: sentryEnvironment });
installInvariantReporter((report) => reportSandSentryInvariantViolation(report));
import_electron51.app.disableHardwareAcceleration();
import_electron51.app.commandLine.appendSwitch("no-sandbox");
import_electron51.app.commandLine.appendSwitch("disable-gpu");
var isPrimaryInstance = !import_electron51.app.isPackaged || import_electron51.app.requestSingleInstanceLock();
if (!isPrimaryInstance) import_electron51.app.quit();
var dataRootSettlement = bootstrapDesktopDataRoot({
  isPrimaryInstance,
  isLabBuild: isSandLabBuild2,
  hasIsolatedUserData: sandUserDataDir != null
});
import_electron51.app.on("second-instance", (_event, argv) => {
  const candidates = extractDeepLinkCandidatesFromArgv(argv);
  if (candidates.length === 0) {
    const window2 = mainWindow;
    if (window2 == null || window2.isDestroyed()) return;
    if (window2.isMinimized()) window2.restore();
    window2.focus();
    return;
  }
  for (const candidate of candidates) {
    deepLinkController.handleCandidate(candidate, "second-instance");
  }
});
var deepLinkController = new SandDeepLinkController({
  // Only the typed discriminated union crosses the process boundary; the
  // renderer revalidates it again before dispatching (isSandDeepLink).
  dispatch: (parsed2) => requireDeepLinkEdgeEmitter()(parsed2.link),
  focusWindow: focusMainWindowForDeepLink,
  log: (message) => console.log(`[sand] ${message}`)
});
var deepLinkEdgeEmitter;
function requireDeepLinkEdgeEmitter() {
  invariant(deepLinkEdgeEmitter != null, "A deep link dispatched before the main edge was served.");
  return deepLinkEdgeEmitter;
}
var mainWindowCreation;
var isMainWindowCreationReady = false;
function ensureMainWindow() {
  if (mainWindow != null && !mainWindow.isDestroyed()) return;
  if (mainWindowCreation != null) return;
  mainWindowCreation = createWindow().finally(() => {
    mainWindowCreation = void 0;
  });
}
function focusMainWindowForDeepLink() {
  const window2 = mainWindow;
  if (window2 != null && !window2.isDestroyed()) {
    if (window2.isMinimized()) window2.restore();
    window2.show();
    window2.focus();
    return;
  }
  if (import_electron51.app.isReady() && isMainWindowCreationReady) {
    ensureMainWindow();
  }
}
import_electron51.app.on("open-url", (event, url3) => {
  event.preventDefault();
  if (!isPrimaryInstance) return;
  deepLinkController.handleCandidate(url3, "open-url");
});
if (isPrimaryInstance) {
  deepLinkController.handleArgv(process.argv, "initial-argv");
}
var PRELOAD_DIST_DIR = import_node_path61.default.join(__dirname, "..", "electron-preload");
var exitForDevRestart = createDevRestartExit((code) => {
  sessionDeathSettlement?.settleClean();
  import_electron51.app.exit(code);
});
function broadcast(channel3, payload) {
  for (const window2 of import_electron51.BrowserWindow.getAllWindows()) {
    window2.webContents.send(channel3, payload);
  }
}
var sandSettingsStore = new SandSettingsStore(import_node_path61.default.join(getSandRootDir(), "settings.json"));
sessionDeathSettlement = wireDesktopUncleanExitSettlement(
  desktopLifecycle.reportDesktopUncleanExit
);
var secretsStores = createSecretsStores(
  import_node_path61.default.join(import_electron51.app.getPath("userData"), "sand-client-persistence"),
  () => sandSettingsStore.getMcpCustomInstructionsAccountScope(),
  {
    setBoxSecrets: (args) => coordinatorGatewayLegs.setBoxSecrets(args),
    reportTelemetry: (level, metadata) => desktopTelemetry?.reportBoxSecretsPush(level, metadata),
    isSignedIn: () => cursorAuthSignedIn,
    isAccountDeparting: () => accountTransitionDeparting
  }
);
var coordinatorResyncChain = createCoordinatorResyncChain({
  legs: coordinatorGatewayLegs,
  detectTimeZone: () => detectTimeZone(),
  getUserTimeZoneOverride: () => sandSettingsStore.getUserTimeZoneOverride(),
  getComputerUseModel: () => sandSettingsStore.getComputerUseModel(),
  getAutoReviewInstructions: () => sandSettingsStore.getAutoReviewInstructions(),
  getLocalToolPermission: () => sandSettingsStore.getLocalToolPermission(),
  getWebauthnProxyEnabled: () => sandWebauthnProxyMirroredEnablement(
    sandSettingsStore.getWebauthnProxyEnabled(),
    process.platform
  ),
  getFeatureFlagOverrides: () => getExperimentService()?.getFeatureFlagOverridesRecord() ?? {},
  pushBoxSecrets: () => secretsStores.pushBoxSecrets.pushOrThrow("resync"),
  getMcpCustomInstructionsAccountScope: () => sandSettingsStore.getMcpCustomInstructionsAccountScope(),
  getMcpCustomInstructionsByServerId: () => sandSettingsStore.getMcpCustomInstructionsByServerId(),
  setMcpCustomInstructionsByServerId: (instructions) => sandSettingsStore.setMcpCustomInstructionsByServerId(instructions),
  getMcpDisabledToolsByServerId: () => sandSettingsStore.getMcpDisabledToolsByServerId(),
  setMcpDisabledToolsByServerId: (disabledTools) => sandSettingsStore.setMcpDisabledToolsByServerId(disabledTools),
  syncWindowFocused: () => syncWindowFocused(),
  onCompleted: (summary) => coordinatorResyncCompleted?.(summary)
});
var senderGuards = createTrustedSenderGuards(() => mainWindow?.webContents);
var { assertTrustedCoordinatorPortRequester: assertTrustedCoordinatorPortRequester2 } = senderGuards;
var sandThemeController = null;
var { readAppReleaseMetadata, computeUpdateDisabledReasonLive } = createReleaseMetadata({
  packageVersion: appPackageJson.version,
  packageTrack: appPackageJson.sandTrack,
  isLabBuild: isSandLabBuild2
});
var cursorAuthWiring = createCursorAuthWiring({
  settingsStore: sandSettingsStore,
  syncHostSettingsToBox: (update) => syncHostSettingsToBox(update),
  emitAuthStatus: (status) => requireCursorAuthEdgeEmitter()(status),
  sentryEnabled,
  openExternal: async (url3) => {
    await import_electron51.shell.openExternal(url3);
  },
  getAccountRuntime: () => coordinatorAccountRuntime,
  reportSessionSettlement: createSessionSettlementShipper({
    getMachineId: () => getOrCreateMachineId(),
    onShipFailure: (error6) => reportDesktopEdgeFailure("cursor-auth", "session-settlement", error6)
  })
});
var { ensureCursorAuthService } = cursorAuthWiring;
var deliverCursorAuthStatus = (service, status) => {
  cursorAuthSignedIn = (desktopStructuredLogAccountSlot(status) ?? "logged-out") !== "logged-out";
  accountTransitionDeparting = false;
  fanOutCursorAuthAccountSlot(status, boxVisibilityTracker, desktopTelemetry);
  cursorAuthWiring.deliverCursorAuthStatus(service, status);
};
var ensureTranscriptionManager = createTranscriptionManagerEnsure({
  ensureCursorAuthService,
  getMachineId: () => getOrCreateMachineId()
});
var experimentsRuntime = createExperimentsRuntime({
  ensureCursorAuthService,
  getMachineId: () => getOrCreateMachineId(),
  getCacheDir: () => import_electron51.app.getPath("userData"),
  isDevBuild: process.env.SAND_PACKAGED !== "1",
  emitSnapshotChanged: (snapshot) => requireExperimentsChangedEmitter()(snapshot),
  pushFeatureFlagOverrides: (overrides) => coordinatorResyncChain.pushHostSettings({ featureFlagOverrides: overrides })
});
var { ensureExperimentService, getExperimentService } = experimentsRuntime;
var desktopMetricsRuntime = createDesktopMetricsRuntime({
  ensureCursorAuthService,
  ensureExperimentService,
  getMachineId: () => getOrCreateMachineId(),
  getClientVersion: () => readAppReleaseMetadata().version,
  isQuitting: () => appIsQuitting
});
var { ensureClientNumericMetricsManager, ensureSandProcessMetricsCollector } = desktopMetricsRuntime;
function isSameDocumentNavigation(target, current) {
  try {
    const next = new URL(target);
    const here = new URL(current);
    return next.origin === here.origin && next.pathname === here.pathname;
  } catch {
    return false;
  }
}
async function syncHostSettingsToBox(update) {
  return await coordinatorResyncChain.pushHostSettings(update);
}
async function readHostSettingsFromBox() {
  return await coordinatorGatewayLegs.getHostSettings();
}
var hostSettingsFields = createDesktopHostSettingsFields({
  read: readHostSettingsFromBox,
  write: syncHostSettingsToBox,
  store: sandSettingsStore,
  reportPersistence: (report) => desktopTelemetry?.reportClientFailure(clientFailureReportToTelemetry(report))
});
var mcpRuntime = createMcpRuntime({
  settingsStore: sandSettingsStore,
  pushBoxSecrets: () => secretsStores.pushBoxSecrets.push("account_scope"),
  ensureCursorAuthService,
  getMachineId: () => getOrCreateMachineId(),
  listBoxMcpServers: async (serverIdentifiers) => {
    const { servers } = await coordinatorGatewayLegs.listBoxMcpServers({
      serverIdentifiers
    });
    return servers;
  },
  reportConnectorAuth: (report) => desktopTelemetry?.reportConnectorAuth(report),
  broadcast,
  refreshHostMcp: (completion) => void mcpDesktop?.refreshHostMcp(completion),
  sandRootDir: () => getSandRootDir()
});
var { ensureMcpManager, resetMcpManager } = mcpRuntime;
var windowChromeEdgeEmitters;
function requireWindowChromeEdgeEmitters() {
  invariant(
    windowChromeEdgeEmitters != null,
    "Window-chrome emitted before the main edge was served."
  );
  return windowChromeEdgeEmitters;
}
var cursorAuthEdgeEmitter;
function requireCursorAuthEdgeEmitter() {
  invariant(
    cursorAuthEdgeEmitter != null,
    "Cursor auth status emitted before the main edge was served."
  );
  return cursorAuthEdgeEmitter;
}
var emitExperimentsChanged;
function requireExperimentsChangedEmitter() {
  invariant(emitExperimentsChanged != null, "Experiments emitted before the main edge was served.");
  return emitExperimentsChanged;
}
var devToolsGate = createDevToolsGate({ isDevBuild: !import_electron51.app.isPackaged });
var hostChords = createHostWindowChords({
  getMainWindow: () => mainWindow,
  emitZoomFactorChanged: (factor) => requireWindowChromeEdgeEmitters().emitZoomFactorChanged(factor),
  quitApp: () => import_electron51.app.quit(),
  canUseDevTools: () => devToolsGate.isAllowed(),
  shouldCloseOpenDevTools: () => devToolsGate.shouldCloseOpenDevTools()
});
devToolsGate.subscribe(() => hostChords.enforceDevToolsGate());
var { applyHostZoom, applyWindowShortcut, attachChordForwarding, routeHostInput } = hostChords;
async function createWindow() {
  const isMac = process.platform === "darwin";
  boxVncTrust?.configureBoxVncSession();
  const placement = resolveSandWindowPlacement();
  const window2 = new import_electron51.BrowserWindow({
    ...placement.windowOptions,
    // app.getName() reads productName from the stamped package.json, so a
    // lab one-off titles its window "Sand Lab".
    title: import_electron51.app.getName(),
    icon: import_electron51.app.isPackaged ? void 0 : process.env.SAND_DEV_APP_ICON,
    backgroundColor: sandThemeController?.getWindowBackgroundColor() ?? "#0b0b0b",
    // macOS: hiddenInset traffic lights. Windows: frameless + native WCO
    // (titleBarOverlay). Linux: frameless, renderer draws caption buttons.
    ...windowChromeOptions({
      isMac,
      isWindows: process.platform === "win32",
      backgroundColor: sandThemeController?.getWindowBackgroundColor() ?? "#0b0b0b"
    }),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: import_node_path61.default.join(
        PRELOAD_DIST_DIR,
        resolveSandMainWindowPreload({ isPackaged: import_electron51.app.isPackaged })
      ),
      sandbox: false,
      webviewTag: true
    }
  });
  boxVncTrust?.hardenWebviewAttach(window2.webContents);
  mainWindow = window2;
  attachWindowStateBroadcast(
    window2,
    (state) => requireWindowChromeEdgeEmitters().emitWindowState(state)
  );
  applySandWindowPlacement(window2, placement);
  attachWindowFocusForwarding(window2, syncWindowFocused);
  installWindowResponsivenessTelemetry({
    contents: window2.webContents,
    report: desktopLifecycle.reportDesktopRendererLifecycle,
    monotonicNow: () => performance.now()
  });
  if (sessionDeathSettlement != null) {
    settleUncleanExitOnSessionEnd(window2, sessionDeathSettlement);
  }
  attachChordForwarding(window2.webContents);
  window2.webContents.setWindowOpenHandler(({ url: url3 }) => {
    void mcpDesktop?.openExternalUrl(url3);
    return { action: "deny" };
  });
  window2.webContents.on("will-navigate", (event, url3) => {
    if (isSameDocumentNavigation(url3, window2.webContents.getURL())) return;
    event.preventDefault();
    void mcpDesktop?.openExternalUrl(url3);
  });
  window2.webContents.on("will-frame-navigate", (details) => {
    if (details.isMainFrame) return;
    if (isSameDocumentNavigation(details.url, window2.webContents.getURL())) {
      return;
    }
    details.preventDefault();
  });
  window2.webContents.on("did-start-loading", () => {
    deepLinkController.markNotReady();
  });
  installBoxVisibilityDocumentReset(window2.webContents, () => boxVisibilityTracker?.abandonAll());
  window2.on("closed", () => {
    deepLinkController.markNotReady();
  });
  if (process.env.VITE_DEV_SERVER_URL != null) {
    await window2.loadURL(process.env.VITE_DEV_SERVER_URL);
  } else {
    await window2.loadFile(import_node_path61.default.join(__dirname, "../renderer/index.html"));
  }
}
import_electron51.app.whenReady().then(async () => {
  if (!isPrimaryInstance) {
    desktopStartup.cancel();
    return;
  }
  desktopStartup.markPhase("move_check");
  const moveDisposition = await runStartupMoveCheck({
    isLabBuild: isSandLabBuild2,
    hasPendingActivation: () => deepLinkController.hasPendingActivation(),
    dataRootSettlement,
    beforeExit: () => desktopStartup.cancel()
  });
  if (moveDisposition === "stop-bootstrap") return;
  desktopStartup.markPhase("update_service");
  desktopStartup.armStuckWatchdog();
  initializeSecureStorage();
  const appReleaseMetadata = readAppReleaseMetadata();
  const updateMachineId = await getOrCreateMachineId().catch(() => crypto.randomUUID());
  let windowsTitleBarOverlay;
  const mainEdge = serveMainEdge({
    getTrustedContents: () => mainWindow?.webContents,
    broadcast,
    readLiveUpdateService: () => updateService,
    readThemeController: () => sandThemeController ?? void 0,
    boxToggleStore: sandSettingsStore,
    readEgressTunnelController: () => egressTunnelController,
    agentPrefsStore: sandSettingsStore,
    readHostSettingsFromBox,
    getComputerUseModelOverride: () => getExperimentService()?.getComputerUseModelOverride(),
    // The catalog that populates the Default-model picker. Fetched on demand with
    // the desktop's backend auth and returned as proto JSON; the renderer rebuilds
    // it into the shared picker's model + display-configuration shapes.
    fetchAvailableModels: async () => {
      const response = await fetchSandAvailableModels(backendClientOptions);
      return response.toJson();
    },
    syncHostSettingsToBox,
    platform: process.platform,
    emitEgressTunnelChanged: (enabled) => mainEdge.emit("egress-tunnel-changed", enabled),
    emitWebauthnProxyChanged: (enabled) => mainEdge.emit("webauthn-proxy-changed", enabled),
    onboardingSeen: hostSettingsFields.onboardingSeen,
    settingsStore: sandSettingsStore,
    recordLocalToolApproval,
    clearLocalToolApprovals,
    windowChrome: createWindowChromeEdgePort({
      ...windowChromeEdgeDeps(() => mainWindow),
      setTitleBarOverlayTone: (isOverlayTone) => {
        invariant(
          windowsTitleBarOverlay != null,
          "Title-bar overlay tone arrived before the overlay session exists."
        );
        windowsTitleBarOverlay.setOverlayTone(isOverlayTone);
      }
    }),
    attachments: createAttachmentEdgePort({
      legs: coordinatorGatewayLegs,
      getMainWindow: () => mainWindow,
      getStagingDir: getDesktopAttachmentStagingDir,
      isWithinStagingDir: isWithinDesktopAttachmentStaging,
      byteLimitForName: attachmentByteLimitForName,
      previewByteCap: ATTACHMENT_PREVIEW_BYTE_CAP,
      resolveImage: resolveImageAttachment,
      buildMediaUrl: buildSandMediaUrl,
      videoMimeFromPath,
      audioMimeFromPath,
      displayableImageMimeFromPath: imageMimeFromPath,
      resolveDefaultDownloadPath,
      resolveSuggestedDownloadName,
      fetchLinkMetadata: ({ cacheDir, url: url3 }) => fetchLinkMetadata(cacheDir, url3),
      boundPreviewImage: boundPreviewImageDataUrl,
      onEdgeFailure: (failure) => {
        desktopTelemetry?.reportAttachmentEdgeFailure(failure);
      }
    }),
    avatarImages: createAvatarImageEdgePort({
      getMainWindow: () => mainWindow,
      getAccessToken: async (options) => {
        const service = await ensureCursorAuthService();
        return await service.getValidAccessToken(options);
      },
      getMachineId: () => getOrCreateMachineId(),
      onEdgeFailure: (failure) => {
        desktopTelemetry?.reportImageEdgeFailure(failure);
      }
    }),
    shell: {
      openExternalUrl: async (url3) => {
        await mcpDesktopHandle.openExternalUrl(url3);
      },
      openInSystemBrowser: async (url3) => {
        await import_electron51.shell.openExternal(url3);
      },
      submitFeedback: async (request3) => await submitFeedbackReport(
        {
          getAccessToken: backendClientOptions.getAccessToken,
          getMachineId: backendClientOptions.getMachineId,
          appVersion: appReleaseMetadata.version,
          platform: `${process.platform}-${process.arch}`,
          osVersion: process.getSystemVersion()
        },
        request3
      ),
      markDeepLinksReady: () => {
        deepLinkController.markReady();
      }
    },
    boxRecovery: {
      readBoxMigrationStatus: () => boxMigrationRelay?.getStatus() ?? null,
      restartCoordinator: () => {
        void coordinatorAccountRuntime?.restart();
      },
      recreateComputer: (args) => recreateComputer(args),
      forceRecreateComputer: () => forceRecreateComputer(),
      updateForeverBox: (args) => coordinatorGatewayLegs.updateForeverBox(args)
    },
    cursorAccount: createCursorAccountEdgePort({
      ensureCursorAuthService,
      getAccountRuntime: () => coordinatorAccountRuntime,
      currentAuthStatusFreshness: cursorAuthWiring.currentAuthStatusFreshness,
      resetMcpManager: () => resetMcpManager(),
      refreshHostMcp: async () => {
        await mcpDesktop?.refreshHostMcp();
      },
      isUsagePageEnabled: async () => {
        const experiments = await ensureExperimentService();
        return experiments.checkFeatureGate("sand_usage_page");
      }
    }),
    ensureTranscriptionManager,
    experiments: {
      ensureService: ensureExperimentService,
      startRpcTraceWindow: () => startSandRpcTraceWindow(),
      isTelemetryDisabled: () => process.env.SAND_DISABLE_TELEMETRY === "1"
    }
  });
  windowChromeEdgeEmitters = {
    emitWindowState: (state) => mainEdge.emit("window-state", state),
    emitZoomFactorChanged: (factor) => mainEdge.emit("zoom-factor-changed", { factor })
  };
  deepLinkEdgeEmitter = (link) => mainEdge.emit("deep-link", link);
  cursorAuthEdgeEmitter = (status) => mainEdge.emit("cursor-auth-changed", status);
  emitExperimentsChanged = (snapshot) => mainEdge.emit("experiments-changed", snapshot);
  updateService = createUpdateServiceWiring({
    currentVersion: appReleaseMetadata.version,
    buildDefaultTrack: appReleaseMetadata.buildDefaultTrack,
    disabledReason: await computeUpdateDisabledReasonLive(),
    machineId: updateMachineId,
    settingsStore: sandSettingsStore,
    getExperimentService,
    getHostStatus: () => coordinatorGatewayLegs.getHostStatus(),
    emitStatus: (status) => mainEdge.emit("update-status", status),
    reportOutcome: updateTelemetryRelay.reportOutcome,
    reportCheck: updateTelemetryRelay.reportCheck,
    reportApply: updateTelemetryRelay.reportApply
  });
  if (import_electron51.app.isPackaged && !isSandLabBuild2) {
    import_electron51.app.setAsDefaultProtocolClient(SAND_DEEP_LINK_SCHEME);
  }
  registerSandMediaProtocol();
  desktopStartup.markPhase("auth_service");
  const authService = await ensureCursorAuthService();
  const devToolsMembership = createDevToolsMembershipResolver({
    getStatus: () => authService.getStatus(),
    setMembership: (membership) => devToolsGate.setMembership(membership),
    onError: (error6) => reportDesktopEdgeFailure("cursor-auth", "anysphere-membership", error6)
  });
  authService.subscribe(() => void devToolsMembership.refresh());
  void devToolsMembership.refresh();
  await maybeDevLoginFromEnv(authService);
  if (!import_electron51.app.isPackaged) {
    const { startDevHostTokenHandoff: startDevHostTokenHandoff2 } = await Promise.resolve().then(() => (init_dev_host_token_handoff(), dev_host_token_handoff_exports));
    startDevHostTokenHandoff2(authService);
  }
  desktopStartup.markPhase("experiments");
  const sandExperiments = await ensureExperimentService();
  const connectorEgress = createEgressConnectionObserver();
  const clientPause = createSandClientPauseControl(
    sandExperiments,
    coordinatorGatewayLegs,
    connectorEgress
  );
  sandExperiments.subscribe(() => {
    clientPause.noteGateMayHaveChanged();
    updateService?.noteMinimumVersionMayHaveChanged();
    updateService?.noteReleaseTrackGateMayHaveChanged();
  });
  updateService.noteMinimumVersionMayHaveChanged();
  updateService.noteReleaseTrackGateMayHaveChanged();
  if (process.env.SAND_DISABLE_TELEMETRY !== "1") {
    ensureSandProcessMetricsCollector(sandExperiments);
  }
  desktopStartup.markPhase("connector");
  const backendClientOptions = {
    getAccessToken: async ({ backendUrl }) => {
      const service = await ensureCursorAuthService();
      return await service.getValidAccessToken({ backendUrl });
    },
    getMachineId: () => getOrCreateMachineId()
  };
  desktopProductAnalytics = new SandProductAnalytics({
    getAccessToken: backendClientOptions.getAccessToken,
    getMachineId: backendClientOptions.getMachineId,
    hostInBox: false
  });
  void desktopProductAnalytics.activate(sandExperiments).catch((error6) => reportDesktopEdgeFailure("product-analytics", "activate", error6));
  configureDesktopSendTracing({
    getAccessToken: backendClientOptions.getAccessToken,
    backendUrl: getSandInferenceBackendUrl(),
    appVersion: readAppReleaseMetadata().version
  });
  configureSandRpcTracing({
    getTracer: (rootSampler) => getDesktopRpcTracer(rootSampler),
    getPolicy: () => {
      const config3 = sandExperiments.getDynamicConfig("sand_rpc_tracing");
      return {
        enabled: process.env.SAND_DISABLE_TELEMETRY !== "1" && config3.enabled,
        sampleRatio: config3.sample_ratio
      };
    },
    sessionId: crypto.randomUUID()
  });
  const gatewayFastPath = createDesktopGatewayDescriptorFastPath({
    getAccountScope: () => sandSettingsStore.getMcpCustomInstructionsAccountScope()
  });
  const baseRemoteConnector = wrapRemoteHostConnectorWithDevBoxPlane(
    createRemoteHostConnector(backendClientOptions, process.env, updateService, gatewayFastPath),
    {
      isPackaged: import_electron51.app.isPackaged,
      emitMigration: (event) => boxMigrationRelay?.ingest(event),
      emitPullProgress: (percent) => mainEdge.emit("dev-box-pull-progress", { percent }),
      log: (message) => console.log(`[sand][dev-box-recreate] ${message}`)
    }
  );
  const remoteConnector = connectorEgress.wrap(
    clientPause.guard(baseRemoteConnector)
  );
  const { recreateComputer, forceRecreateComputer } = createSandRecreateCommands({
    connector: remoteConnector,
    noteRecreateAccepted: (operationId) => boxMigrationRelay?.noteRecreateAccepted(operationId)
  });
  const coordinatorTelemetry = createCoordinatorTelemetrySinks({
    getUploader: () => desktopTelemetry,
    connectivity: createElectronDesktopConnectivity(),
    isRebuildInFlight: () => boxVisibilityTracker?.isRecreateCoverOpen() ?? false,
    isQuitting: () => appIsQuitting
  });
  coordinatorResyncCompleted = coordinatorTelemetry.resyncCompleted;
  boxMigrationRelay = createSandBoxMigrationRelay({
    watch: createSandMigrationWatcher(backendClientOptions),
    broadcast: (event) => mainEdge.emit("box-migration", event),
    onWatchTelemetry: coordinatorTelemetry.boxMigrationWatch
  });
  boxMigrationRelay.start();
  const osNotificationManager = new SandOsNotificationManager({
    getWindow: () => mainWindow,
    openAgent: (agentId) => {
      mainEdge.emit("focus-agent", { id: agentId });
    }
  });
  const dockBadgeManager = new SandDockBadgeManager({
    setBadgeCount: (count) => import_electron51.app.setBadgeCount(count)
  });
  const agentsControlFeed = createAgentsControlFeed({
    osNotifications: osNotificationManager,
    dockBadge: dockBadgeManager
  });
  desktopStartup.markPhase("telemetry");
  const machineId = await getOrCreateMachineId();
  const desktopTelemetrySpill = createDesktopStructuredLogSpill({
    path: import_node_path61.default.join(import_electron51.app.getPath("userData"), DESKTOP_STRUCTURED_LOG_SPILL_FILE_NAME),
    onFailure: (failure) => {
      if (!sentryEnabled) return;
      captureSandSentryWarning(
        `desktop telemetry spill ${failure.operation} failed: ${failure.errorClass}`
      );
    }
  });
  const accountSlot = desktopStructuredLogAccountSlot(await authService.getStatus()) ?? "logged-out";
  cursorAuthSignedIn = accountSlot !== "logged-out";
  const slotProvider = createDesktopStructuredLogAccountSlotProvider(accountSlot);
  desktopTelemetry = await SandDesktopStructuredLogTelemetry.create({
    createClient: () => createSandCursorBackendClient(AnalyticsService, {
      getAccessToken: createDesktopStructuredLogAccessTokenResolver({
        getAccessToken: backendClientOptions.getAccessToken,
        currentAccountSlot: slotProvider.currentAccountSlot
      }),
      getMachineId: async () => machineId
    }),
    createAnonymousClient: () => createSandCursorBackendClient(AnalyticsService, {
      authMode: "anonymous",
      getMachineId: async () => machineId
    }),
    machineId,
    clientVersion: getSandClientVersion(),
    spill: desktopTelemetrySpill,
    accountSlot
  });
  slotProvider.attach(desktopTelemetry);
  processCrashGuards.setReporter((error6, kind) => {
    sessionDeathSettlement?.noteCrashSeen();
    desktopProcessCrashReporter(error6, kind);
    void desktopTelemetry?.spillPending();
  });
  desktopLifecycle.attach(desktopTelemetry);
  if (sessionDeathSettlement?.settlePriorSessionAndArm(appReleaseMetadata.version) ?? false) {
    void desktopTelemetry.spillPending();
  }
  installDesktopEdgeFailureReporter((failure) => {
    desktopTelemetry?.reportDesktopEdgeFailure(failure);
  });
  attachSigninLoginTelemetry(() => desktopTelemetry);
  attachSessionTelemetry(() => desktopTelemetry);
  updateTelemetryRelay.attach(desktopTelemetry);
  if (process.env.SAND_DISABLE_TELEMETRY !== "1") {
    const eventLoopUploader = desktopTelemetry;
    desktopEventLoopSampler = createDesktopEventLoopTelemetry({
      report: (summary, severity) => eventLoopUploader.reportDesktopEventLoop(
        desktopEventLoopPressureMetadata(summary, severity)
      )
    });
    eventLoopUploader.setFlushTickListener(() => desktopEventLoopSampler?.onTick());
  }
  const createCoordinatorSession = () => createCoordinatorRuntime({
    fork: (artifactPath, options) => import_electron51.utilityProcess.fork(artifactPath, [], {
      serviceName: options.serviceName
    }),
    createChannel: () => new import_electron51.MessageChannelMain(),
    executors: createCoordinatorControlExecutors({
      connector: remoteConnector,
      recordSendStage: recordSendStageSpan,
      recordGatewayCommandSpan,
      onReachability: coordinatorTelemetry.reportBoxReachability,
      onDnsDiagnostic: coordinatorTelemetry.reportBoxDnsDiagnostic,
      onProcessCrash: captureSandCoordinatorCrash
    }),
    onEvent: {
      ...agentsControlFeed,
      // Every established stream re-runs the MAIN-pushed resync chain
      // (coordinator-resync.ts), first connect included.
      "transport-connected": ({ generation }) => {
        coordinatorTelemetry.transportStream.onConnected({ generation });
        void desktopTelemetry?.flushNow();
        void coordinatorResyncChain.onTransportConnected();
        hostSettingsFields.onTransportConnected();
      },
      // Health-cache invalidation moved into the coordinator's own host
      // supervisor; main's disconnect-side work is the stream-down telemetry
      // and closing the box-settings read.
      "transport-down": (payload) => {
        coordinatorTelemetry.transportStream.onDown(payload);
        hostSettingsFields.setBoxStreamLive(false);
      }
    },
    onMainDataPort: (port) => {
      hostSettingsFields.setBoxStreamLive(false);
      try {
        coordinatorMainLegs.adoptPort(port);
      } catch (error6) {
        coordinatorHandoffTelemetry.invokeFailed("main_data_port");
        throw error6;
      }
      if (!appIsQuitting) coordinatorHandoffTelemetry.adopted("main_data_port");
      void devGatewayOfflineControl.reapplyAfterCoordinatorLaunch();
      clientPause.reapplyAfterCoordinatorLaunch();
    },
    onProblem: (detail) => console.error(`[sand][coordinator] ${detail}`),
    onLifecycle: coordinatorTelemetry.coordinatorLifecycle,
    relaunchBackoff: createCoordinatorRelaunchBackoff(),
    monotonicNow: () => performance.now(),
    processConfig: {
      appVersion: readAppReleaseMetadata().version,
      isPackaged: import_electron51.app.isPackaged,
      dataDir: getSandRootDir()
    },
    artifactPath: resolveCoordinatorArtifactPath()
  });
  const envDescriptorUrl = process.env.SAND_HOST_GATEWAY_URL?.trim();
  const envDescriptorBinding = envDescriptorUrl == null || envDescriptorUrl.length === 0 ? null : createEnvDescriptorAccountBinding(
    import_node_path61.default.join(import_electron51.app.getPath("userData"), ".env-descriptor-account-bindings.json")
  );
  const devBoxConfig = resolveDevBoxControlPlaneConfig(process.env, {
    isPackaged: import_electron51.app.isPackaged
  });
  const hasExistingEnvDescriptorData = async () => {
    if (devBoxConfig == null) return true;
    return await hasExistingDevBoxDurableData(devBoxConfig.devBoxRoot);
  };
  desktopStartup.markPhase("coordinator");
  const accountRuntime = createCoordinatorAccountRuntime({
    createRuntime: createCoordinatorSession,
    authorizeAccount: createDesktopAccountAuthorizer({
      binding: envDescriptorBinding,
      descriptorUrl: envDescriptorUrl,
      hasExistingDurableData: hasExistingEnvDescriptorData,
      store: sandSettingsStore,
      abandonForeignOnboardingMirror: () => hostSettingsFields.onAccountDeparted()
    }),
    revokeRefusedAccount: () => authService.revokeForAccountRefusal(),
    prepareAccountTransition: async ({ previousSlot }) => {
      if (previousSlot == null) return;
      accountTransitionDeparting = true;
      hostSettingsFields.onAccountDeparted();
      connectorEgress.noteAccountDeparted();
      try {
        await syncHostSettingsToBox({
          mcpCustomInstructionsAccountScope: null,
          mcpCustomInstructions: {},
          mcpCustomInstructionsByServerId: {},
          mcpDisabledToolsByServerId: {}
        });
      } catch (error6) {
        reportDesktopEdgeFailure("host-settings", "clear", error6);
      } finally {
        sandSettingsStore.clearAccountScope();
        await gatewayFastPath.store.clear();
        await resetMcpManager();
      }
    },
    resetAccountState: () => {
      osNotificationManager.reset();
      dockBadgeManager.reset();
    },
    revokeMainDataPort: () => coordinatorMainLegs.revoke(),
    deliverStatus: (status) => deliverCursorAuthStatus(authService, status),
    onProblem: (detail) => console.error(`[sand][coordinator-account] ${detail}`),
    onExitTimeout: (timeoutMs) => coordinatorHandoffTelemetry.exitTimeout(timeoutMs)
  });
  coordinatorAccountRuntime = accountRuntime;
  await accountRuntime.start(await authService.getStatus());
  desktopStartup.markPhase("services");
  import_electron51.ipcMain.handle(COORDINATOR_PORT_REQUEST_CHANNEL, (event) => {
    assertTrustedCoordinatorPortRequester2(event);
    if (coordinatorAccountRuntime != null) coordinatorHandoffTelemetry.requested();
    const requester = event.sender;
    coordinatorAccountRuntime?.requestRendererPort((port) => {
      if (requester.isDestroyed()) return;
      try {
        requester.postMessage(COORDINATOR_PORT_CHANNEL, null, [port]);
      } catch (error6) {
        coordinatorHandoffTelemetry.invokeFailed("renderer_port");
        throw error6;
      }
      coordinatorHandoffTelemetry.adopted("renderer_port");
    });
    return null;
  });
  const boxVisibilitySink = createBoxVisibilitySink(
    () => desktopTelemetry
  );
  boxVisibilityTracker = new SandBoxVisibilityTracker(boxVisibilitySink);
  boxVisibilityTracker.noteAccountSlot(desktopStructuredLogAccountSlot(await authService.getStatus()));
  const handleBoxVisibilityReport = createBoxVisibilityReportHandler(() => boxVisibilityTracker);
  const vncTrust = registerBoxVncTrust({
    preloadDistDir: PRELOAD_DIST_DIR,
    routeHostInput,
    onAssetFailure: (failure) => {
      desktopTelemetry?.reportVncAssetFail({
        vnc_host: failure.host,
        http_status: String(failure.statusCode),
        token_seeded: String(failure.tokenInfo.seeded),
        token_source: failure.tokenInfo.source,
        resource: failure.resource
      });
    },
    onUserPresence: (isPresent) => mainEdge.emit("vnc-user-presence", { isPresent })
  });
  boxVncTrust = vncTrust;
  registerTelemetryReportSinks({
    pipes: buildTelemetryReportPipes({
      telemetry: () => desktopTelemetry,
      productAnalytics: () => desktopProductAnalytics,
      getVncTokenInfo: (host) => vncTrust.getTokenInfo(host),
      coordinatorTelemetry
    }),
    heapMetrics: {
      isQuitting: () => appIsQuitting,
      isEnabled: async () => {
        const experiments = await ensureExperimentService();
        return experiments.checkFeatureGate("sand_renderer_heap_metrics");
      },
      ingest: async (report) => {
        const manager = await ensureClientNumericMetricsManager();
        if (appIsQuitting) return false;
        return ingestHeapMetricsReport(report, manager);
      },
      requestFlush: () => desktopMetricsRuntime.requestHeapMetricsFlush()
    },
    handleBoxVisibilityReport,
    onSinkFailure: (failure) => {
      desktopTelemetry?.reportTelemetrySinkEdgeFailure(failure);
    }
  });
  setSandMediaRemoteReader({
    readChunk: async (filePath, offset, length, videoPlayback) => {
      const chunk = await coordinatorGatewayLegs.readAttachmentChunk({
        path: filePath,
        offset,
        length,
        videoPlayback
      });
      if (chunk == null) return null;
      return {
        data: Buffer.from(chunk.bytesBase64, "base64"),
        totalSize: chunk.totalSize,
        mime: chunk.mime
      };
    }
  });
  const installMenu = () => installApplicationMenu({
    applyWindowShortcut,
    canUseDevTools: () => devToolsGate.isAllowed(),
    emitOpenAbout: () => mainEdge.emit("open-about", {}),
    emitOpenFeedback: () => mainEdge.emit("open-feedback", {})
  });
  installMenu();
  devToolsGate.subscribe(installMenu);
  registerImageContextMenu({
    openExternalUrl: async (url3) => {
      await mcpDesktop?.openExternalUrl(url3);
    },
    onEdgeFailure: (failure) => {
      desktopTelemetry?.reportImageEdgeFailure(failure);
    }
  });
  registerExperimentsIpc({ ipcMain: import_electron51.ipcMain, getExperimentService });
  let applyWindowsTitleBarOverlay;
  const themeController = new SandThemeController(sandSettingsStore, (state) => {
    mainEdge.emit("theme-changed", state);
    applyWindowsTitleBarOverlay?.();
  });
  sandThemeController = themeController;
  windowsTitleBarOverlay = createWindowsTitleBarOverlaySession({
    isWindows: process.platform === "win32",
    getWindow: () => mainWindow,
    getThemeBackgroundColor: () => themeController.getWindowBackgroundColor()
  });
  const titleBarOverlaySession = windowsTitleBarOverlay;
  applyWindowsTitleBarOverlay = () => titleBarOverlaySession.syncFromTheme();
  egressTunnelController = createEgressTunnelWiring({
    observer: connectorEgress,
    broadcastStatus: (status) => mainEdge.emit("egress-tunnel-status-changed", status),
    isEnabled: () => sandSettingsStore.getEgressTunnelEnabled()
  });
  registerSettingsIpc({
    ipcMain: import_electron51.ipcMain,
    settingsStore: sandSettingsStore,
    themeController,
    egressTunnelController
  });
  registerSecretsIpc({
    ipcMain: import_electron51.ipcMain,
    guards: senderGuards,
    stores: secretsStores,
    pushBoxSecrets: () => secretsStores.pushBoxSecrets.push("edit")
  });
  const mcpDesktopHandle = registerMcpDesktopIpc({
    getManager: ensureMcpManager,
    peekAccessToken: async () => {
      const service = await ensureCursorAuthService();
      return await service.peekAccessToken();
    },
    createOAuthLoopback: createDesktopMcpOAuthLoopbackFactory({
      ...backendClientOptions,
      log: (message) => console.info(message),
      onConnectorAuth: (report) => desktopTelemetry?.reportConnectorAuth(report)
    }),
    refreshMcp: (args) => coordinatorGatewayLegs.refreshMcp(args),
    syncHostSettings: syncHostSettingsToBox,
    settings: {
      getMcpCustomInstructionsAccountScope: () => sandSettingsStore.getMcpCustomInstructionsAccountScope(),
      getMcpCustomInstructionsByServerId: () => sandSettingsStore.getMcpCustomInstructionsByServerId(),
      getMcpCustomInstructions: () => sandSettingsStore.getMcpCustomInstructions(),
      getMcpDisabledToolsByServerId: () => sandSettingsStore.getMcpDisabledToolsByServerId()
    },
    fetchTeamPopularity: () => fetchTeamPluginPopularity(
      backendClientOptions.getAccessToken,
      backendClientOptions.getMachineId
    ),
    wait: delay2,
    onEdgeFailure: (failure) => {
      desktopTelemetry?.reportMcpDesktopEdgeFailure(failure);
    }
  });
  mcpDesktop = mcpDesktopHandle;
  registerDevWiring({
    ipcMain: import_electron51.ipcMain,
    isPackaged: import_electron51.app.isPackaged,
    legs: coordinatorGatewayLegs,
    skipOnboarding: () => {
      sandSettingsStore.setHasSeenOnboarding(true);
      mainEdge.emit("skip-onboarding", {});
    },
    clearHasSeenOnboarding: () => sandSettingsStore.clearHasSeenOnboarding(),
    emitForceOnboarding: () => mainEdge.emit("force-onboarding", {}),
    emitDevBoxRebuild: () => mainEdge.emit("dev-box-rebuild", { type: "start" }),
    themeController,
    broadcast,
    reloadMainWindow: () => mainWindow?.webContents.reload(),
    isGatewayOfflineInduced: () => devGatewayOfflineControl.isInduced(),
    applyGatewayOffline: (induced) => devGatewayOfflineControl.apply(induced),
    exitForDevRestart
  });
  desktopStartup.markPhase("window");
  isMainWindowCreationReady = true;
  await createWindow();
  desktopStartup.noteReady();
  import_electron51.app.on("activate", () => {
    if (import_electron51.BrowserWindow.getAllWindows().length === 0) {
      ensureMainWindow();
    }
  });
}).catch((error6) => {
  desktopStartup.noteFailed(error6);
});
import_electron51.app.on("window-all-closed", () => {
  if (process.platform !== "darwin") import_electron51.app.quit();
});
import_electron51.app.on("before-quit", (event) => {
  appIsQuitting = true;
  desktopStartup.cancel();
  desktopMetricsRuntime.disposeProcessMetricsCollector();
  void coordinatorGatewayLegs.setWindowFocused({ isFocused: false }).catch((error6) => reportDesktopEdgeFailure("window-focus", "quit-blur", error6));
  void coordinatorAccountRuntime?.dispose();
  coordinatorAccountRuntime = void 0;
  coordinatorMainLegs.dispose();
  boxMigrationRelay?.dispose();
  boxMigrationRelay = void 0;
  boxVisibilityTracker?.abandonAll();
  boxVisibilityTracker = void 0;
  const telemetry = desktopTelemetry;
  const productAnalytics = desktopProductAnalytics;
  const numericMetrics = desktopMetricsRuntime.takeClientNumericMetricsManager();
  if (telemetry != null || numericMetrics != null || productAnalytics != null) {
    const decision = quitTelemetryFlush.noteQuit(async () => {
      await secretsStores.pushBoxSecrets.quiesce().catch((error6) => reportDesktopEdgeFailure("user-secrets", "quit-flush", error6));
      await secretsStores.pushTelemetry.settled().catch((error6) => reportDesktopEdgeFailure("user-secrets", "quit-flush", error6));
      desktopTelemetry = void 0;
      desktopEventLoopSampler?.dispose();
      desktopEventLoopSampler = void 0;
      await telemetry?.spillPending();
      await Promise.all([
        telemetry?.dispose() ?? Promise.resolve(),
        productAnalytics?.dispose().catch((error6) => reportDesktopEdgeFailure("product-analytics", "quit-flush", error6)) ?? Promise.resolve(),
        numericMetrics?.flush().catch((error6) => reportDesktopEdgeFailure("numeric-metrics", "quit-flush", error6)) ?? Promise.resolve()
      ]);
    });
    if (decision === "flush-started") {
      desktopProductAnalytics = void 0;
      numericMetrics?.dispose();
      event.preventDefault();
      return;
    }
    if (decision === "flush-pending") {
      event.preventDefault();
      return;
    }
  }
  if (updateService?.willRunStagedInstallerOnQuit()) {
    event.preventDefault();
    void killLocalExecDaemon().finally(() => {
      updateService?.applyStagedOnQuit();
      updateService?.dispose();
      updateService = void 0;
      import_electron51.app.quit();
    });
    return;
  }
  updateService?.applyStagedOnQuit();
  updateService?.dispose();
  updateService = void 0;
  mcpRuntime.dispose();
  mcpDesktop?.disposeLoopback();
  experimentsRuntime.dispose();
  mainWindow = void 0;
});
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

image-q/dist/cjs/image-q.cjs:
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * cie94.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ciede2000.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * cmetric.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * common.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * constants.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ditherErrorDiffusionArray.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * euclidean.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * helper.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * hueStatistics.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * iq.ts - Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * lab2rgb.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * lab2xyz.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * manhattanNeuQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * nearestColor.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * palette.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * pngQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * point.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * pointContainer.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2hsl.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2lab.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2xyz.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ssim.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * wuQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * xyz2lab.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * xyz2rgb.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * MIT License
   *
   * Copyright 2015-2018 Igor Bezkrovnyi
   *
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to
   * deal in the Software without restriction, including without limitation the
   * rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
   * sell copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   *
   * The above copyright notice and this permission notice shall be included in
   * all copies or substantial portions of the Software.
   *
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
   * THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
   * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
   * IN THE SOFTWARE.
   *
   * riemersma.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * colorHistogram.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * neuquant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgbquant.ts - part of Image Quantization Library
   *)

undici/lib/web/fetch/body.js:
undici/lib/fetch/body.js:
  (*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> *)

undici/lib/web/websocket/frame.js:
undici/lib/websocket/frame.js:
  (*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> *)

re2js/build/index.esm.js:
  (*!
   * re2js
   * RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
   *
   * @version v1.2.2
   * @author Alexey Vasiliev
   * @homepage https://github.com/le0pard/re2js#readme
   * @repository github:le0pard/re2js
   * @license MIT
   *)

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.0 https://github.com/nodeca/js-yaml @license MIT *)

long/umd/index.js:
  (**
   * @license
   * Copyright 2009 The Closure Library Authors
   * Copyright 2020 Daniel Wirtz / The long.js Authors.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *     http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *
   * SPDX-License-Identifier: Apache-2.0
   *)
*/