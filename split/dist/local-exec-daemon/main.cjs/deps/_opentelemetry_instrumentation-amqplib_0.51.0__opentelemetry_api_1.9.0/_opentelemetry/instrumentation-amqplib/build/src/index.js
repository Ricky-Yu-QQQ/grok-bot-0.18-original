// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/index.js
var require_src33 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.EndOperation = exports2.DEFAULT_CONFIG = exports2.AmqplibInstrumentation = void 0;
    var amqplib_1 = require_amqplib();
    Object.defineProperty(exports2, "AmqplibInstrumentation", { enumerable: true, get: function() {
      return amqplib_1.AmqplibInstrumentation;
    } });
    var types_1 = require_types5();
    Object.defineProperty(exports2, "DEFAULT_CONFIG", { enumerable: true, get: function() {
      return types_1.DEFAULT_CONFIG;
    } });
    Object.defineProperty(exports2, "EndOperation", { enumerable: true, get: function() {
      return types_1.EndOperation;
    } });
  }
});

// dune/src/internal/scheduling/clock.ts
var realClock = {
  now: () => Date.now(),
  monotonicNow: () => performance.now(),
  schedule(delayMs, fn) {
    assertDelay(delayMs);
    let active = true;
    const timer2 = globalThis.setTimeout(() => {
      if (!active) return;
      active = false;
      fn();
    }, delayMs);
    timer2.unref?.();
    return {
      dispose() {
        if (!active) return;
        active = false;
        globalThis.clearTimeout(timer2);
      }
    };
  }
};
function assertDelay(delayMs) {
  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new RangeError("delayMs must be a finite non-negative number");
  }
}

// dune/src/internal/scheduling/policies.ts
var DeadlineExceededError = class extends Error {
  constructor(policyName) {
    super(`Deadline exceeded for ${policyName}`);
    this.policyName = policyName;
    this.name = "DeadlineExceededError";
  }
  policyName;
  code = "deadline_exceeded";
};
function createDeadlinePolicy(clock, options) {
  assertName(options.name);
  assertDuration(options.timeoutMs, "timeoutMs");
  return {
    name: options.name,
    async run(work, signal) {
      if (signal?.aborted) throw abortReason(signal);
      const controller = new AbortController();
      let rejectTimeout = () => {
      };
      const timeout2 = new Promise((_2, reject2) => {
        rejectTimeout = reject2;
      });
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_2, reject2) => {
        rejectCancellation = reject2;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => {
          const reason = abortReason(signal);
          rejectCancellation(reason);
          controller.abort(reason);
        };
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      const deadline = clock.schedule(options.timeoutMs, () => {
        const error4 = new DeadlineExceededError(options.name);
        rejectTimeout(error4);
        controller.abort(error4);
      });
      try {
        return await Promise.race([work(controller.signal), timeout2, cancellation]);
      } finally {
        deadline.dispose();
        removeAbortListener();
      }
    }
  };
}
function createRetryPolicy(clock, options) {
  assertName(options.name);
  assertPositiveInteger(options.maxAttempts, "maxAttempts");
  assertDuration(options.initialDelayMs, "initialDelayMs");
  assertDuration(options.maxDelayMs, "maxDelayMs");
  if (options.maxDelayMs < options.initialDelayMs) {
    throw new RangeError("maxDelayMs must be at least initialDelayMs");
  }
  const backoffFactor = options.backoffFactor ?? 2;
  if (!Number.isFinite(backoffFactor) || backoffFactor < 1) {
    throw new RangeError("backoffFactor must be a finite number at least 1");
  }
  const shouldRetry = options.shouldRetry ?? (() => true);
  const policy = {
    name: options.name,
    schedule(attempt, signal) {
      assertPositiveInteger(attempt, "attempt");
      const growth = Math.min(backoffFactor ** (attempt - 1), Number.MAX_VALUE);
      const delayMs = Math.min(options.maxDelayMs, options.initialDelayMs * growth);
      return createDelay(clock, delayMs, signal);
    },
    async runWithRetry(work, signal) {
      const workSignal = signal ?? new AbortController().signal;
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_2, reject2) => {
        rejectCancellation = reject2;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => rejectCancellation(abortReason(signal));
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      try {
        for (let attempt = 1; ; attempt += 1) {
          if (signal?.aborted) throw abortReason(signal);
          try {
            return await Promise.race([work(attempt, workSignal), cancellation]);
          } catch (error4) {
            if (signal?.aborted) throw abortReason(signal);
            if (attempt >= options.maxAttempts || !shouldRetry(error4, attempt)) {
              throw error4;
            }
            const delay2 = policy.schedule(attempt, signal);
            try {
              await delay2.elapsed;
            } finally {
              delay2.dispose();
            }
          }
        }
      } finally {
        removeAbortListener();
      }
    }
  };
  return policy;
}
function createPollingPolicy(clock, options) {
  assertName(options.name);
  assertDuration(options.intervalMs, "intervalMs");
  if (options.intervalMs === 0) {
    throw new RangeError("intervalMs must be greater than 0");
  }
  return {
    name: options.name,
    start(tick, signal) {
      let active = true;
      let scheduled;
      let removeAbortListener = () => {
      };
      const dispose = () => {
        if (!active) return;
        active = false;
        scheduled?.dispose();
        scheduled = void 0;
        removeAbortListener();
      };
      const run = () => {
        scheduled = void 0;
        if (!active) return;
        let completion;
        try {
          completion = tick();
        } catch {
          dispose();
          return;
        }
        void completion.then(
          () => {
            if (!active) return;
            scheduled = clock.schedule(options.intervalMs, run);
          },
          () => dispose()
        );
      };
      const polling = { dispose };
      if (signal?.aborted) {
        dispose();
        return polling;
      }
      if (signal != null) {
        signal.addEventListener("abort", dispose, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", dispose);
      }
      run();
      return polling;
    }
  };
}
function createIdleWatchdogPolicy(clock, options) {
  assertName(options.name, "name");
  assertDuration(options.idleMs, "idleMs");
  return {
    name: options.name,
    arm(onIdle) {
      let active = true;
      let scheduled;
      const rearm = () => {
        scheduled?.dispose();
        scheduled = clock.schedule(options.idleMs, () => {
          scheduled = void 0;
          onIdle();
        });
      };
      rearm();
      return {
        kick() {
          if (!active) return;
          rearm();
        },
        dispose() {
          if (!active) return;
          active = false;
          scheduled?.dispose();
          scheduled = void 0;
        }
      };
    }
  };
}
function createDelay(clock, delayMs, signal) {
  let settled = false;
  let resolveElapsed = () => {
  };
  let rejectElapsed = () => {
  };
  const elapsed = new Promise((resolve14, reject2) => {
    resolveElapsed = resolve14;
    rejectElapsed = reject2;
  });
  void elapsed.catch(() => {
  });
  let removeAbortListener = () => {
  };
  const scheduled = clock.schedule(delayMs, () => {
    if (settled) return;
    settled = true;
    removeAbortListener();
    resolveElapsed();
  });
  const cancel = (reason) => {
    if (settled) return;
    settled = true;
    scheduled.dispose();
    removeAbortListener();
    rejectElapsed(reason);
  };
  if (signal?.aborted) {
    cancel(abortReason(signal));
  } else if (signal != null) {
    const abort = () => cancel(abortReason(signal));
    signal.addEventListener("abort", abort, { once: true });
    removeAbortListener = () => signal.removeEventListener("abort", abort);
  }
  return {
    elapsed,
    dispose: () => cancel(createAbortError())
  };
}
function abortReason(signal) {
  return signal.reason ?? createAbortError();
}
function createAbortError() {
  const error4 = new Error("Operation aborted");
  error4.name = "AbortError";
  return error4;
}
function assertName(name, field = "name") {
  if (name.trim().length === 0) {
    throw new TypeError(`${field} must not be empty`);
  }
}
function assertDuration(value, name) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a finite non-negative number`);
  }
}
function assertPositiveInteger(value, name) {
  if (!Number.isInteger(value) || value < 1) {
    throw new RangeError(`${name} must be a positive integer`);
  }
}

// dune/src/scheduling.ts
function createDeadlinePolicy2(options) {
  return createDeadlinePolicy(realClock, options);
}
function createRetryPolicy2(options) {
  return createRetryPolicy(realClock, options);
}
function createPollingPolicy2(options) {
  return createPollingPolicy(realClock, options);
}
function createIdleWatchdogPolicy2(options) {
  return createIdleWatchdogPolicy(realClock, options);
}

// src/host/local-exec/local-exec-daemon.ts
var import_node_path40 = require("node:path");

// src/shared/errors.ts
function errorMessage(error4) {
  return error4 instanceof Error ? error4.message : String(error4);
}
function errorLogTag(error4) {
  if (!(error4 instanceof Error)) return typeof error4;
  const code = error4.code;
  return code != null && code.length > 0 ? `${error4.name} (${code})` : error4.name;
}

// src/shared/local-exec-daemon.ts
var LOCAL_EXEC_DAEMON_CONNECTION_FILENAME = "local-exec-daemon-connection.json";
var LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME = "local-exec-daemon.json";
var LOCAL_EXEC_DAEMON_CREDENTIAL_FILENAME = "local-exec-daemon-credential.json";
var LOCAL_EXEC_SUPERVISOR_HEARTBEAT_FILENAME = "local-exec-supervisor.json";
var SAND_LOCAL_EXEC_SUPERVISED_WINDOW_MS = 9e4;

// src/shared/local-tool-permission-machinery.ts
init_dist();

// src/shared/local-tool-permission.ts
var SAND_LOCAL_TOOL_PERMISSIONS = ["always", "ask", "never"];
var SAND_DEFAULT_LOCAL_TOOL_PERMISSION = "ask";
var SAND_LOCAL_TOOL_ACTIONS = [
  "run-command",
  "send-input",
  "read-file",
  "list-directory",
  "write-file"
];
function isSandLocalToolAction(value) {
  return typeof value === "string" && SAND_LOCAL_TOOL_ACTIONS.includes(value);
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
var SAND_LOCAL_TOOLS_UNAPPROVED_MESSAGE = `That action was not approved on the user's computer, so nothing ran. Ask the user to approve it (or to set Settings \u2192 Agent \u2192 Execution on Local Computer to "Always allow"), and use your own computer (Shell, Read, AwaitShell) in the meantime.`;
function normalizeResourcePath(path13) {
  if (path13 === void 0 || path13.length === 0) return void 0;
  return path13.replace(/\\/g, "/");
}
function normalizeSeparators(path13) {
  return path13.replace(/\\/g, "/").replace(/\/+$/, "");
}
function isTerminalFile(path13, terminalsFolder) {
  const folder = normalizeSeparators(terminalsFolder);
  if (folder.length === 0) return false;
  const normalized = normalizeSeparators(path13);
  if (!normalized.startsWith(`${folder}/`)) return false;
  const rest = normalized.slice(folder.length + 1);
  return rest.length > 0 && !rest.includes("/") && rest.endsWith(".txt");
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
      const path13 = message.value.path;
      return {
        action: "read-file",
        target: path13,
        // Reading a command's own output is that command continuing —
        // AwaitShell, or the host's background poll — so it rides that
        // command's approval. Only output files qualify; every other path is
        // its own action.
        ...isTerminalFile(path13, terminalsFolder) ? { attachToResourcePath: terminalsFolder } : {}
      };
    }
    case "lsArgs":
      return { action: "list-directory", target: message.value.path };
    default:
      return void 0;
  }
}
function localToolApprovalCovers(approval, request2) {
  if (approval.action === request2.action && approval.target === request2.target) {
    return true;
  }
  const owned = normalizeResourcePath(approval.resourcePath);
  const wanted = normalizeResourcePath(request2.attachToResourcePath);
  return owned !== void 0 && owned === wanted;
}

// src/shared/node/sand-variant.ts
function isSandPackaged() {
  return process.env.SAND_PACKAGED === "1";
}
function isSandLabBuild() {
  return process.env.SAND_LAB === "1";
}
function getSandVariant() {
  return !isSandPackaged() ? "sand-dev" : isSandLabBuild() ? "sand-lab" : "sand";
}

// src/shared/node/sand-client-metadata.ts
var SAND_CLIENT_TYPE = "sand";
var SAND_CLIENT_FALLBACK_BASE_VERSION = "0.1.0";
var SAND_CLIENT_VERSION_DEV_SUFFIX = "-dev";
var SAND_CLIENT_VERSION_LAB_SUFFIX = "-lab";
var STAMPED_VERSION_BASE = /^(\d+\.\d+\.\d+)(?:-.+)?$/;
function getSandClientBaseVersion() {
  const stamped = process.env.SAND_CLIENT_APP_VERSION?.trim() ?? "";
  return STAMPED_VERSION_BASE.exec(stamped)?.[1] ?? SAND_CLIENT_FALLBACK_BASE_VERSION;
}
function getSandBoxNamespace() {
  const ownerNamespace = process.env.SAND_BOX_OWNER_NAMESPACE?.trim();
  if (ownerNamespace === "dev" || ownerNamespace === "lab") {
    return ownerNamespace;
  }
  switch (getSandVariant()) {
    case "sand-dev":
      return "dev";
    case "sand-lab":
      return "lab";
    default:
      return "prod";
  }
}
function getSandClientVersion() {
  const baseVersion = getSandClientBaseVersion();
  switch (getSandBoxNamespace()) {
    case "dev":
      return `${baseVersion}${SAND_CLIENT_VERSION_DEV_SUFFIX}`;
    case "lab":
      return `${baseVersion}${SAND_CLIENT_VERSION_LAB_SUFFIX}`;
    case "prod":
      return baseVersion;
  }
}
function getSandBackendClientHeaders() {
  return {
    "x-cursor-client-type": SAND_CLIENT_TYPE,
    "x-cursor-client-version": getSandClientVersion(),
    "x-sand-box-namespace": getSandBoxNamespace()
  };
}

// src/shared/node/settings/sand-settings-store.ts
var import_node_fs = require("node:fs");
var import_node_path = require("node:path");
init_zod();

// src/shared/agents/sand-agent-model.ts
init_zod();
var sandAgentModelParameterSchema = external_exports.object({
  id: external_exports.string().min(1),
  value: external_exports.string()
});
var sandAgentDefaultModelSchema = external_exports.object({
  modelId: external_exports.string().min(1),
  maxMode: external_exports.boolean(),
  parameters: external_exports.array(sandAgentModelParameterSchema)
});
var sandComputerUseModelSchema = sandAgentDefaultModelSchema.refine(
  (model) => model.modelId.trim().length > 0,
  { path: ["modelId"] }
);
var sandBrowserUseModelSchema = sandAgentDefaultModelSchema.refine(
  (model) => model.modelId.trim().length > 0,
  { path: ["modelId"] }
);

// src/shared/desktop.ts
var SAND_THEME_PREFERENCES = ["system", "light", "dark"];
var DEFAULT_SAND_THEME_PREFERENCE = "system";

// src/shared/host-settings.ts
var SAND_DISABLED_NOTIFICATION_CONFIG = {
  isEnabled: false,
  allowedApps: [],
  minIntervalMs: 5e3,
  maxPerWindow: 10,
  windowMs: 5 * 6e4
};

// src/shared/mcp-custom-instructions.ts
var MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH = 500;
function clampMcpCustomInstruction(raw) {
  return raw.length > MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH ? raw.slice(0, MCP_CUSTOM_INSTRUCTIONS_MAX_LENGTH) : raw;
}
var DEFAULT_MCP_CONNECTOR_INSTRUCTIONS = /* @__PURE__ */ new Map([
  [
    "hex",
    "When using Hex, get the underlying numbers as data: download/export the results as CSV or use the data the connector returns, and analyze those raw values directly. Don't read rendered charts or graphs from screenshots (computer-use chart reading is unreliable) \u2014 work from the actual data."
  ]
]);
function getDefaultMcpCustomInstruction(serverName) {
  return DEFAULT_MCP_CONNECTOR_INSTRUCTIONS.get(serverName.trim().toLowerCase()) ?? "";
}

// src/shared/sand-auto-review-instructions.ts
var SAND_AUTO_REVIEW_INSTRUCTION_MAX_ENTRIES = 20;
var SAND_AUTO_REVIEW_INSTRUCTION_MAX_CHARS = 1e3;
var DEFAULT_SAND_AUTO_REVIEW_INSTRUCTIONS = {
  isEnabled: true,
  allowInstructions: [],
  blockInstructions: []
};
function clampInstruction(value) {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return "";
  }
  return trimmed.length <= SAND_AUTO_REVIEW_INSTRUCTION_MAX_CHARS ? trimmed : trimmed.slice(0, SAND_AUTO_REVIEW_INSTRUCTION_MAX_CHARS);
}
function normalizeInstructionList(raw) {
  if (!Array.isArray(raw)) {
    return [];
  }
  const result = [];
  const seen = /* @__PURE__ */ new Set();
  for (const item of raw) {
    if (typeof item !== "string") {
      continue;
    }
    const clamped = clampInstruction(item);
    if (clamped.length === 0 || seen.has(clamped)) {
      continue;
    }
    seen.add(clamped);
    result.push(clamped);
    if (result.length >= SAND_AUTO_REVIEW_INSTRUCTION_MAX_ENTRIES) {
      break;
    }
  }
  return result;
}
function normalizeSandAutoReviewInstructions(partial3) {
  return {
    isEnabled: partial3?.isEnabled !== false,
    allowInstructions: normalizeInstructionList(partial3?.allowInstructions),
    blockInstructions: normalizeInstructionList(partial3?.blockInstructions)
  };
}

// src/shared/sidebar-sections.ts
var AGENTS_SECTION_ID = "__agents__";
var AGENTS_SECTION_NAME = "Unassigned";
var NO_SIDEBAR_SECTIONS = [];
var SidebarSections = class _SidebarSections {
  static normalize(sections) {
    const seenSectionIds = /* @__PURE__ */ new Set();
    const claimedAgentIds = /* @__PURE__ */ new Set();
    const normalized = [];
    for (const section of sections) {
      const id = section.id.trim();
      if (id.length === 0 || seenSectionIds.has(id)) continue;
      seenSectionIds.add(id);
      if (id === AGENTS_SECTION_ID) continue;
      const agentIds = [];
      for (const agentId of section.agentIds) {
        if (agentId.length === 0 || claimedAgentIds.has(agentId)) continue;
        claimedAgentIds.add(agentId);
        agentIds.push(agentId);
      }
      normalized.push({ id, name: section.name, agentIds });
    }
    if (normalized.length === 0) return NO_SIDEBAR_SECTIONS;
    normalized.push({ id: AGENTS_SECTION_ID, name: AGENTS_SECTION_NAME, agentIds: [] });
    return normalized;
  }
  static parse(value) {
    const records = [];
    for (const entry of value) {
      if (typeof entry !== "object" || entry == null) continue;
      const record3 = entry;
      if (typeof record3.id !== "string") continue;
      records.push({
        id: record3.id,
        name: typeof record3.name === "string" ? record3.name : "",
        agentIds: Array.isArray(record3.agentIds) ? record3.agentIds.filter((id) => typeof id === "string") : []
      });
    }
    return _SidebarSections.normalize(records);
  }
  static withFolds(sections, collapsedSectionIds) {
    const collapsed = new Set(collapsedSectionIds);
    return sections.map((section) => ({ ...section, isCollapsed: collapsed.has(section.id) }));
  }
  static carryFolds({ sections, stored = [] }) {
    const foldBySectionId = /* @__PURE__ */ new Map();
    for (const section of [...stored, ...sections]) {
      if (section.isCollapsed !== void 0) {
        foldBySectionId.set(section.id.trim(), section.isCollapsed);
      }
    }
    return _SidebarSections.normalize(sections).map((section) => ({
      ...section,
      isCollapsed: foldBySectionId.get(section.id) ?? false
    }));
  }
};

// src/shared/update.ts
var SAND_UPDATE_TRACKS = ["stable", "nightly", "dogfood"];

// src/shared/update-track.ts
var NIGHTLY_UPDATE_TRACK_DISABLED = true;
function coerceToEnabledTrack(track) {
  if (NIGHTLY_UPDATE_TRACK_DISABLED && track === "nightly") {
    return "stable";
  }
  return track;
}

// src/shared/node/settings/sand-settings-store.ts
var SETTINGS_VERSION = 1;
var autoReviewInstructionsSchema = external_exports.object({
  isEnabled: external_exports.boolean().default(true),
  allowInstructions: external_exports.array(external_exports.string()).default([]),
  blockInstructions: external_exports.array(external_exports.string()).default([])
});
var CONCIERGE_CONSENTS = ["unset", "allowed", "denied"];
var SAND_DOWNGRADE_MAX_FAST_MIGRATION_ID = "downgrade-persisted-max-fast";
var SAND_SETTINGS_MIGRATION_IDS = [SAND_DOWNGRADE_MAX_FAST_MIGRATION_ID];
var notificationConfigSchema = external_exports.object({
  isEnabled: external_exports.boolean(),
  allowedApps: external_exports.array(external_exports.string()),
  minIntervalMs: external_exports.number(),
  maxPerWindow: external_exports.number(),
  windowMs: external_exports.number()
}).partial();
var settingsSchema = external_exports.object({
  version: external_exports.literal(SETTINGS_VERSION),
  /** Names of user MCP servers configured to run inside the box. */
  mcpBoxServers: external_exports.array(external_exports.string().min(1)).default([]),
  hasSeenOnboarding: external_exports.boolean().optional(),
  hasSeenOnboardingAccountScope: external_exports.string().min(1).optional(),
  autoUpdateWhenIdleOptIn: external_exports.boolean().default(false),
  /**
   * The user's release-track choice for auto-updates; absent means follow
   * the track the build was published to (see update/update-track.ts).
   */
  updateTrackOverride: external_exports.enum(SAND_UPDATE_TRACKS).optional(),
  /**
   * Per-tool/connector custom instructions, keyed by MCP server name. Each value
   * is a short prompt the agent must follow when using that connector's tools.
   */
  mcpCustomInstructions: external_exports.record(external_exports.string(), external_exports.string()).default({}),
  mcpCustomInstructionsByServerId: external_exports.record(external_exports.string(), external_exports.string()).default({}),
  mcpCustomInstructionsAccountScope: external_exports.string().min(1).optional(),
  /**
   * Per-server disabled MCP tools, keyed by server row id to bare tool names.
   * An absent server or tool name means enabled, so a server's new tools
   * default to enabled. The `mcpCustomInstructionsAccountScope` field governs
   * all account-scoped settings, including the permission and ceiling.
   */
  mcpDisabledToolsByServerId: external_exports.record(external_exports.string(), external_exports.array(external_exports.string())).default({}),
  /**
   * The user's appearance choice; absent means follow the default
   * (`system`, i.e. track the OS color scheme).
   */
  themePreference: external_exports.enum(SAND_THEME_PREFERENCES).optional(),
  egressTunnelEnabled: external_exports.boolean().default(false),
  webauthnProxyEnabled: external_exports.boolean().default(true),
  /**
   * The desktop mirror of the host-owned default model selection.
   * It is account-scoped and resets when the signed-in account changes.
   */
  agentDefaultModel: sandAgentDefaultModelSchema.optional(),
  /**
   * The user's chosen model for computer-use subagents.
   * It is account-scoped and resets when the signed-in account changes. Absent
   * means use the dedicated baked-in CUA request profile.
   */
  computerUseModel: sandComputerUseModelSchema.optional().catch(void 0),
  notifications: notificationConfigSchema.optional(),
  /**
   * The user's IANA timezone (e.g. "America/Los_Angeles") as AUTO-DETECTED by
   * the desktop and reported to the in-box host. The box runs in UTC, so the
   * host reads this to interpret cron automation schedules and the agent's
   * "now" on the user's wall clock. Absent until the desktop first reports it.
   * Refreshed on every desktop (re)connect, so it tracks the machine the user
   * actually runs on; a deliberate choice lives in `userTimeZoneOverride`.
   */
  userTimeZone: external_exports.string().min(1).optional(),
  /**
   * The user's EXPLICIT timezone choice (Settings → Agent → Timezone). Wins
   * over the auto-detected `userTimeZone` whenever present, and is never
   * touched by the desktop's detection refresh — so a deliberate choice
   * survives reconnects, box recreates, and OS timezone changes. Absent means
   * follow auto-detection.
   */
  userTimeZoneOverride: external_exports.string().min(1).optional(),
  /**
   * Retired connector-concierge consent. Keep round-tripping this tombstone
   * while downgrades can reopen an older build, so a prior denial does not
   * become `unset` and prompt the user again.
   */
  conciergeConsent: external_exports.enum(CONCIERGE_CONSENTS).default("unset"),
  /**
   * Ids of one-time settings migrations already applied to this file. Each id's
   * rewrite runs exactly once (guarded in applyPendingMigrations), so a
   * migration never re-fights a choice the user makes AFTER it ran. Absent in
   * pre-migration files (defaults to `[]`, so pending migrations run); a fresh
   * install starts with the current ids pre-marked.
   */
  settingsMigrations: external_exports.array(external_exports.string()).default([]),
  /**
   * The user's Auto-review toggle and personal natural-language rules.
   * They are account-scoped and reset when the signed-in account changes.
   * They come only from this file, never model output, web/MCP tools, or
   * workspace permission files.
   */
  autoReviewInstructions: autoReviewInstructionsSchema.optional(),
  /**
   * The user's account-scoped permission for LOCAL tools on their own computer
   * (Shell / Read / AwaitShell / CopyToBox / CopyFromBox). It resets when the
   * signed-in account changes; absent means the safe "ask" default.
   */
  localToolPermission: external_exports.enum(SAND_LOCAL_TOOL_PERMISSIONS).optional(),
  /**
   * The team admin's ceiling on the above, mirrored here by the desktop after
   * it reads the team's admin settings. Absent means the team states no policy.
   *
   * Cached on disk rather than fetched on demand for two reasons: the
   * local-exec daemon — a separate process, and the authority on what may
   * touch this machine — reads this file directly and has no backend
   * credentials of its own; and the cache holds across a same-account restart,
   * so a returning member is held from the first moment. An account change
   * drops it and the sign-in ceiling fetch re-establishes it.
   */
  localToolPermissionCeiling: external_exports.enum(SAND_LOCAL_TOOL_PERMISSIONS).optional(),
  /**
   * The user's pinned agents (ordered id list; index is pin position). The box
   * owns this so pins sync across the user's devices. OPTIONAL on purpose:
   * absent means never-written, so a client keeps its local pins and seeds them
   * on the first pin/unpin, while a stored `[]` is an intentional clear that
   * must persist as an empty list rather than re-reading as never-written.
   */
  pinnedAgentIds: external_exports.array(external_exports.string().min(1)).optional(),
  sidebarSections: external_exports.array(
    external_exports.object({
      id: external_exports.string().min(1),
      name: external_exports.string(),
      agentIds: external_exports.array(external_exports.string().min(1)),
      isCollapsed: external_exports.boolean()
    })
  ).optional()
});
function emptySettings() {
  return {
    version: SETTINGS_VERSION,
    mcpBoxServers: [],
    autoUpdateWhenIdleOptIn: false,
    egressTunnelEnabled: false,
    webauthnProxyEnabled: true,
    mcpCustomInstructions: {},
    mcpCustomInstructionsByServerId: {},
    mcpDisabledToolsByServerId: {},
    conciergeConsent: "unset",
    settingsMigrations: [...SAND_SETTINGS_MIGRATION_IDS]
  };
}
function downgradePersistedFast(model) {
  return {
    modelId: model.modelId,
    maxMode: true,
    parameters: model.parameters.map((parameter) => ({
      id: parameter.id,
      value: parameter.id === "fast" ? "false" : parameter.value
    }))
  };
}
function normalizeCustomInstructions(raw) {
  const normalized = {};
  for (const [name, value] of Object.entries(raw)) {
    const clamped = clampMcpCustomInstruction(value);
    if (clamped.trim().length > 0) {
      normalized[name] = clamped;
    } else if (getDefaultMcpCustomInstruction(name).length > 0) {
      normalized[name] = "";
    }
  }
  return normalized;
}
function normalizeCustomInstructionsByServerId(raw) {
  const normalized = {};
  for (const [serverId, value] of Object.entries(raw)) {
    if (!/^[1-9]\d*$/.test(serverId)) continue;
    normalized[serverId] = clampMcpCustomInstruction(value);
  }
  return normalized;
}
function normalizeDisabledToolsByServerId(raw) {
  const normalized = {};
  for (const [serverId, toolNames] of Object.entries(raw)) {
    if (!/^[1-9]\d*$/.test(serverId)) continue;
    const deduped = [...new Set(toolNames.filter((name) => name.length > 0))];
    if (deduped.length === 0) continue;
    normalized[serverId] = deduped;
  }
  return normalized;
}
function scopeSeenRecord(settings, accountScope) {
  if (settings.hasSeenOnboarding === void 0) return {};
  const owner = settings.hasSeenOnboardingAccountScope;
  if (owner !== void 0 && owner !== accountScope) return {};
  return {
    hasSeenOnboarding: settings.hasSeenOnboarding,
    hasSeenOnboardingAccountScope: accountScope
  };
}
function withoutSeenRecord(settings) {
  const { hasSeenOnboarding: _seen, hasSeenOnboardingAccountScope: _owner, ...rest } = settings;
  return rest;
}
var SandSettingsStore = class _SandSettingsStore {
  constructor(settingsPath) {
    this.settingsPath = settingsPath;
  }
  settingsPath;
  load() {
    if (!(0, import_node_fs.existsSync)(this.settingsPath)) {
      return emptySettings();
    }
    try {
      const parsed = settingsSchema.safeParse(JSON.parse((0, import_node_fs.readFileSync)(this.settingsPath, "utf-8")));
      if (parsed.success) {
        const loaded = {
          version: SETTINGS_VERSION,
          mcpBoxServers: [...new Set(parsed.data.mcpBoxServers)],
          ...parsed.data.hasSeenOnboarding !== void 0 ? { hasSeenOnboarding: parsed.data.hasSeenOnboarding } : {},
          ...parsed.data.hasSeenOnboardingAccountScope !== void 0 ? { hasSeenOnboardingAccountScope: parsed.data.hasSeenOnboardingAccountScope } : {},
          autoUpdateWhenIdleOptIn: parsed.data.autoUpdateWhenIdleOptIn,
          egressTunnelEnabled: parsed.data.egressTunnelEnabled,
          webauthnProxyEnabled: parsed.data.webauthnProxyEnabled,
          mcpCustomInstructions: normalizeCustomInstructions(parsed.data.mcpCustomInstructions),
          mcpCustomInstructionsByServerId: normalizeCustomInstructionsByServerId(
            parsed.data.mcpCustomInstructionsByServerId
          ),
          mcpDisabledToolsByServerId: normalizeDisabledToolsByServerId(
            parsed.data.mcpDisabledToolsByServerId
          ),
          ...parsed.data.mcpCustomInstructionsAccountScope !== void 0 ? {
            mcpCustomInstructionsAccountScope: parsed.data.mcpCustomInstructionsAccountScope
          } : {},
          conciergeConsent: parsed.data.conciergeConsent,
          settingsMigrations: parsed.data.settingsMigrations,
          ...parsed.data.updateTrackOverride !== void 0 ? { updateTrackOverride: parsed.data.updateTrackOverride } : {},
          ...parsed.data.themePreference !== void 0 ? { themePreference: parsed.data.themePreference } : {},
          ...parsed.data.agentDefaultModel !== void 0 ? { agentDefaultModel: parsed.data.agentDefaultModel } : {},
          ...parsed.data.computerUseModel !== void 0 ? { computerUseModel: parsed.data.computerUseModel } : {},
          ...parsed.data.notifications !== void 0 ? { notifications: parsed.data.notifications } : {},
          ...parsed.data.userTimeZone !== void 0 ? { userTimeZone: parsed.data.userTimeZone } : {},
          ...parsed.data.userTimeZoneOverride !== void 0 ? { userTimeZoneOverride: parsed.data.userTimeZoneOverride } : {},
          ...parsed.data.autoReviewInstructions !== void 0 ? {
            autoReviewInstructions: (() => {
              const normalized = normalizeSandAutoReviewInstructions(
                parsed.data.autoReviewInstructions
              );
              return {
                isEnabled: normalized.isEnabled,
                allowInstructions: [...normalized.allowInstructions],
                blockInstructions: [...normalized.blockInstructions]
              };
            })()
          } : {},
          ...parsed.data.localToolPermission !== void 0 ? { localToolPermission: parsed.data.localToolPermission } : {},
          ...parsed.data.localToolPermissionCeiling !== void 0 ? {
            localToolPermissionCeiling: parsed.data.localToolPermissionCeiling
          } : {},
          // Preserve the absent/`[]` distinction: only spread the field when
          // it was actually written, so a never-written box stays absent
          // (clients keep local pins) while a stored clear round-trips as `[]`.
          ...parsed.data.pinnedAgentIds !== void 0 ? { pinnedAgentIds: [...new Set(parsed.data.pinnedAgentIds)] } : {},
          ...parsed.data.sidebarSections !== void 0 ? {
            sidebarSections: _SandSettingsStore.storable({
              sections: parsed.data.sidebarSections
            })
          } : {}
        };
        return this.applyPendingMigrations(loaded);
      }
    } catch {
    }
    return emptySettings();
  }
  // Runs any not-yet-applied one-time migration on freshly loaded settings.
  applyPendingMigrations(settings) {
    if (settings.settingsMigrations.includes(SAND_DOWNGRADE_MAX_FAST_MIGRATION_ID)) {
      return settings;
    }
    const migrated = {
      ...settings,
      settingsMigrations: [...settings.settingsMigrations, SAND_DOWNGRADE_MAX_FAST_MIGRATION_ID],
      ...settings.agentDefaultModel !== void 0 ? {
        agentDefaultModel: downgradePersistedFast(settings.agentDefaultModel)
      } : {}
    };
    try {
      this.persist(migrated);
    } catch {
    }
    return migrated;
  }
  persist(settings) {
    (0, import_node_fs.mkdirSync)((0, import_node_path.dirname)(this.settingsPath), { recursive: true });
    const tempPath = `${this.settingsPath}.${process.pid}.tmp`;
    (0, import_node_fs.writeFileSync)(tempPath, JSON.stringify(settings, null, 2), "utf-8");
    (0, import_node_fs.renameSync)(tempPath, this.settingsPath);
  }
  getHasSeenOnboarding() {
    return this.load().hasSeenOnboarding;
  }
  setHasSeenOnboarding(value) {
    const { hasSeenOnboardingAccountScope: _previous, ...rest } = this.load();
    this.persist({
      ...rest,
      hasSeenOnboarding: value,
      ...rest.mcpCustomInstructionsAccountScope !== void 0 ? { hasSeenOnboardingAccountScope: rest.mcpCustomInstructionsAccountScope } : {}
    });
  }
  clearHasSeenOnboarding() {
    const settings = this.load();
    if (settings.hasSeenOnboarding === void 0 && settings.hasSeenOnboardingAccountScope === void 0) {
      return;
    }
    const {
      hasSeenOnboarding: _seen,
      hasSeenOnboardingAccountScope: _owner,
      ...cleared
    } = settings;
    this.persist(cleared);
  }
  getAutoUpdateWhenIdleOptIn() {
    return this.load().autoUpdateWhenIdleOptIn;
  }
  setAutoUpdateWhenIdleOptIn(value) {
    this.persist({ ...this.load(), autoUpdateWhenIdleOptIn: value });
  }
  getThemePreference() {
    return this.load().themePreference ?? DEFAULT_SAND_THEME_PREFERENCE;
  }
  setThemePreference(preference) {
    this.persist({ ...this.load(), themePreference: preference });
  }
  getEgressTunnelEnabled() {
    return this.load().egressTunnelEnabled;
  }
  setEgressTunnelEnabled(value) {
    this.persist({ ...this.load(), egressTunnelEnabled: value });
  }
  getWebauthnProxyEnabled() {
    return this.load().webauthnProxyEnabled;
  }
  setWebauthnProxyEnabled(value) {
    this.persist({ ...this.load(), webauthnProxyEnabled: value });
  }
  // The host-owned default model last observed by desktop.
  getAgentDefaultModel() {
    const model = this.load().agentDefaultModel;
    return model === void 0 ? void 0 : { ...model, maxMode: true };
  }
  // Parameters are copied into a fresh mutable array for callers.
  setAgentDefaultModel(model) {
    const { agentDefaultModel: _previous, ...rest } = this.load();
    this.persist(
      model === void 0 ? rest : {
        ...rest,
        agentDefaultModel: {
          modelId: model.modelId,
          maxMode: true,
          parameters: model.parameters.map((p2) => ({ id: p2.id, value: p2.value }))
        }
      }
    );
  }
  // The user's chosen computer-use model, or undefined when never set. The
  // inference port then falls back to SAND_COMPUTER_USE_SUBAGENT_MODEL_ID.
  getComputerUseModel() {
    return this.load().computerUseModel;
  }
  // Read-modify-write so unrelated settings survive. Undefined clears the
  // selection back to the dedicated fallback. Otherwise preserve the shared
  // picker's complete selection, matching setAgentDefaultModel.
  setComputerUseModel(model) {
    const { computerUseModel: _previous, ...rest } = this.load();
    this.persist(
      model === void 0 ? rest : {
        ...rest,
        computerUseModel: {
          modelId: model.modelId,
          maxMode: model.maxMode,
          parameters: model.parameters.map((p2) => ({
            id: p2.id,
            value: p2.value
          }))
        }
      }
    );
  }
  getUpdateTrackOverride() {
    const stored = this.load().updateTrackOverride ?? null;
    if (stored == null) {
      return null;
    }
    const coerced = coerceToEnabledTrack(stored);
    if (coerced !== stored) {
      try {
        this.setUpdateTrackOverride(coerced);
      } catch {
      }
    }
    return coerced;
  }
  setUpdateTrackOverride(track) {
    const { updateTrackOverride: _previous, ...rest } = this.load();
    this.persist(track == null ? rest : { ...rest, updateTrackOverride: track });
  }
  getMcpCustomInstructions() {
    return this.load().mcpCustomInstructions;
  }
  // Replace the whole custom-instructions map (normalized: over-length values
  // clamped, blanks dropped). Read-modify-write so unrelated fields survive.
  // Used by the in-box settings sync; per-server edits use
  // setMcpCustomInstruction.
  setMcpCustomInstructions(map5) {
    this.persist({
      ...this.load(),
      mcpCustomInstructions: normalizeCustomInstructions(map5)
    });
  }
  getMcpCustomInstructionsByServerId() {
    return this.load().mcpCustomInstructionsByServerId;
  }
  getMcpCustomInstructionsAccountScope() {
    return this.load().mcpCustomInstructionsAccountScope;
  }
  scopeToAccount(accountScope) {
    const current = this.load();
    const seenRecord = scopeSeenRecord(current, accountScope);
    if (current.mcpCustomInstructionsAccountScope === accountScope) {
      if (current.hasSeenOnboardingAccountScope !== seenRecord.hasSeenOnboardingAccountScope) {
        this.persist({ ...withoutSeenRecord(current), ...seenRecord });
      }
      return;
    }
    if (current.mcpCustomInstructionsAccountScope === void 0) {
      this.persist({
        ...withoutSeenRecord(current),
        ...seenRecord,
        mcpCustomInstructionsAccountScope: accountScope
      });
      return;
    }
    const {
      autoReviewInstructions: _autoReviewInstructions,
      agentDefaultModel: _agentDefaultModel,
      computerUseModel: _computerUseModel,
      localToolPermission: _localToolPermission,
      localToolPermissionCeiling: _localToolPermissionCeiling,
      ...settings
    } = withoutSeenRecord(current);
    this.persist({
      ...settings,
      ...seenRecord,
      mcpCustomInstructionsAccountScope: accountScope,
      mcpCustomInstructions: {},
      mcpCustomInstructionsByServerId: {},
      mcpDisabledToolsByServerId: {}
    });
  }
  clearAccountScope() {
    const {
      mcpCustomInstructionsAccountScope: _accountScope,
      autoReviewInstructions: _autoReviewInstructions,
      agentDefaultModel: _agentDefaultModel,
      computerUseModel: _computerUseModel,
      localToolPermission: _localToolPermission,
      localToolPermissionCeiling: _localToolPermissionCeiling,
      ...settings
    } = this.load();
    this.persist({
      ...settings,
      mcpCustomInstructions: {},
      mcpCustomInstructionsByServerId: {},
      mcpDisabledToolsByServerId: {}
    });
  }
  setMcpCustomInstructionsByServerId(map5) {
    this.persist({
      ...this.load(),
      mcpCustomInstructionsByServerId: normalizeCustomInstructionsByServerId(map5)
    });
  }
  getMcpDisabledToolsByServerId() {
    return this.load().mcpDisabledToolsByServerId;
  }
  // Replace the whole disabled-tools map (normalized). Read-modify-write so
  // unrelated fields survive. Used by the in-box settings sync and the
  // reconcile merge; per-tool edits use setMcpToolDisabled.
  setMcpDisabledToolsByServerId(map5) {
    this.persist({
      ...this.load(),
      mcpDisabledToolsByServerId: normalizeDisabledToolsByServerId(map5)
    });
  }
  // The EFFECTIVE user timezone every consumer (system prompt, cron
  // scheduling, wake-prompt formatting) reads: the explicit override when the
  // user has set one, else the desktop-detected zone, else undefined (the host
  // then falls back to its own box-local clock). This is the one precedence
  // seam — detection fills the value when the user never chose, and a manual
  // choice always wins.
  getUserTimeZone() {
    const settings = this.load();
    return settings.userTimeZoneOverride ?? settings.userTimeZone;
  }
  // The raw auto-detected zone (no override applied), for surfaces that show
  // detection and choice side by side.
  getDetectedUserTimeZone() {
    return this.load().userTimeZone;
  }
  // The raw explicit choice, or undefined when the user follows auto-detection.
  getUserTimeZoneOverride() {
    return this.load().userTimeZoneOverride;
  }
  // Writes the DETECTED zone only — never the override, so a detection refresh
  // (every desktop reconnect) can never clobber an explicit user choice.
  // Read-modify-write so unrelated fields survive. A blank value clears it so a
  // stale timezone never lingers once the desktop stops reporting one.
  setUserTimeZone(timeZone) {
    const { userTimeZone: _previous, ...rest } = this.load();
    const trimmed = timeZone?.trim();
    this.persist(trimmed != null && trimmed.length > 0 ? { ...rest, userTimeZone: trimmed } : rest);
  }
  // Writes the user's explicit choice. A blank/undefined value clears it, which
  // returns the user to auto-detection (never to a frozen copy of a detected
  // zone). Read-modify-write so unrelated fields survive.
  setUserTimeZoneOverride(timeZone) {
    const { userTimeZoneOverride: _previous, ...rest } = this.load();
    const trimmed = timeZone?.trim();
    this.persist(
      trimmed != null && trimmed.length > 0 ? { ...rest, userTimeZoneOverride: trimmed } : rest
    );
  }
  getMcpBoxServers() {
    return this.load().mcpBoxServers;
  }
  // Replace the set of MCP servers that run in the box (deduped). Read-modify-
  // write so unrelated fields survive. Mirrors how mcp-manager persists it.
  setMcpBoxServers(names3) {
    this.persist({
      ...this.load(),
      mcpBoxServers: [...new Set(names3)]
    });
  }
  // The raw stored value for a connector, or `undefined` when the user has
  // never set one. Callers resolve it through `resolveMcpCustomInstruction`,
  // which turns `undefined` into the built-in default (the seed) and treats any
  // string (including "" the user cleared it to) as authoritative. The
  // `undefined` vs "" distinction is what keeps a cleared default from
  // resurrecting, so it must not be collapsed to "".
  getRawMcpCustomInstruction(name) {
    return this.load().mcpCustomInstructions[name];
  }
  getRawMcpCustomInstructionByServerId(serverId) {
    return this.load().mcpCustomInstructionsByServerId[serverId];
  }
  setMcpCustomInstructionByServerId(args) {
    const { serverId, displayName, value, mirrorLegacyName } = args;
    const current = this.load();
    const byServerId = { ...current.mcpCustomInstructionsByServerId };
    byServerId[serverId] = clampMcpCustomInstruction(value);
    const legacy = { ...current.mcpCustomInstructions };
    if (mirrorLegacyName) {
      const clamped = clampMcpCustomInstruction(value);
      if (clamped.trim().length > 0 || getDefaultMcpCustomInstruction(displayName).length > 0) {
        legacy[displayName] = clamped;
      } else {
        delete legacy[displayName];
      }
    } else {
      delete legacy[displayName];
    }
    this.persist({
      ...current,
      mcpCustomInstructionsByServerId: byServerId,
      mcpCustomInstructions: legacy
    });
  }
  migrateMcpCustomInstructionToServerId(args) {
    const { serverId, displayName } = args;
    const current = this.load();
    if (current.mcpCustomInstructionsByServerId[serverId] !== void 0) return;
    const legacy = current.mcpCustomInstructions[displayName];
    if (legacy === void 0) return;
    this.persist({
      ...current,
      mcpCustomInstructionsByServerId: {
        ...current.mcpCustomInstructionsByServerId,
        [serverId]: legacy
      }
    });
  }
  deleteMcpCustomInstructionByServerId(args) {
    const { serverId, displayName, deleteLegacyName } = args;
    const current = this.load();
    const byServerId = { ...current.mcpCustomInstructionsByServerId };
    delete byServerId[serverId];
    const legacy = { ...current.mcpCustomInstructions };
    if (deleteLegacyName) {
      delete legacy[displayName];
    }
    this.persist({
      ...current,
      mcpCustomInstructionsByServerId: byServerId,
      mcpCustomInstructions: legacy
    });
  }
  // Read-modify-write so unrelated fields (box servers, onboarding) survive.
  // A non-empty value is stored as-is. An empty/whitespace-only value means the
  // user cleared the field: for a connector with a built-in default we store ""
  // (the "cleared" sentinel) so the default does not seed back in; for a
  // connector with no default there is nothing to suppress, so the entry is
  // removed entirely.
  setMcpCustomInstruction(name, value) {
    const current = this.load();
    const next = { ...current.mcpCustomInstructions };
    const clamped = clampMcpCustomInstruction(value);
    if (clamped.trim().length === 0) {
      if (getDefaultMcpCustomInstruction(name).length > 0) {
        next[name] = "";
      } else {
        delete next[name];
      }
    } else {
      next[name] = clamped;
    }
    this.persist({ ...current, mcpCustomInstructions: next });
  }
  getNotificationConfig() {
    const current = this.load();
    if (current.notifications?.isEnabled !== false || Object.keys(current.notifications).length !== 1) {
      this.persist({ ...current, notifications: { isEnabled: false } });
    }
    return SAND_DISABLED_NOTIFICATION_CONFIG;
  }
  setNotificationConfig(_input) {
    this.persist({
      ...this.load(),
      notifications: { isEnabled: false }
    });
  }
  // Forget a connector's custom instruction entirely (removes the key, including
  // any "cleared" sentinel). Used on uninstall so a later reinstall with the
  // same name starts fresh — seeded again with the built-in default rather than
  // inheriting a stale value or a stuck "cleared" state.
  deleteMcpCustomInstruction(name) {
    const current = this.load();
    if (!(name in current.mcpCustomInstructions)) return;
    const next = { ...current.mcpCustomInstructions };
    delete next[name];
    this.persist({ ...current, mcpCustomInstructions: next });
  }
  getAutoReviewInstructions() {
    return this.load().autoReviewInstructions ?? DEFAULT_SAND_AUTO_REVIEW_INSTRUCTIONS;
  }
  setAutoReviewInstructions(instructions) {
    const normalized = normalizeSandAutoReviewInstructions(instructions);
    const { autoReviewInstructions: _previous, ...rest } = this.load();
    if (normalized.isEnabled && normalized.allowInstructions.length === 0 && normalized.blockInstructions.length === 0) {
      this.persist(rest);
      return;
    }
    this.persist({
      ...rest,
      autoReviewInstructions: {
        isEnabled: normalized.isEnabled,
        allowInstructions: [...normalized.allowInstructions],
        blockInstructions: [...normalized.blockInstructions]
      }
    });
  }
  /**
   * The permission actually in force: the member's own choice narrowed by their
   * team admin's ceiling. THE accessor every enforcement path reads — the
   * local-exec daemon on this machine, the mirror pushed to the in-box host,
   * and the renderer — so the ceiling applies everywhere without each of them
   * having to know an admin policy exists.
   */
  getLocalToolPermission() {
    const settings = this.load();
    return resolveSandLocalToolPermission(
      settings.localToolPermission ?? SAND_DEFAULT_LOCAL_TOOL_PERMISSION,
      settings.localToolPermissionCeiling
    );
  }
  /**
   * What the member themselves picked, before any ceiling. Only Settings wants
   * this: it shows their choice and says separately that an admin is holding
   * it, rather than silently rewriting the picker under them.
   */
  getLocalToolPermissionChoice() {
    return this.load().localToolPermission ?? SAND_DEFAULT_LOCAL_TOOL_PERMISSION;
  }
  /** The team admin's ceiling, or undefined when the team states no policy. */
  getLocalToolPermissionCeiling() {
    return this.load().localToolPermissionCeiling;
  }
  setLocalToolPermission(permission) {
    this.persist({ ...this.load(), localToolPermission: permission });
  }
  /**
   * Mirrors the team's ceiling after a backend read. Undefined clears it, so a
   * member whose team drops the policy (or who leaves the team) gets their own
   * choice back rather than staying held by a stale one.
   */
  setLocalToolPermissionCeiling(ceiling) {
    const { localToolPermissionCeiling: _dropped, ...rest } = this.load();
    this.persist(ceiling === void 0 ? rest : { ...rest, localToolPermissionCeiling: ceiling });
  }
  /**
   * The stored pinned-agent list, or `undefined` when never written. A returned
   * `[]` is an intentional clear, NOT never-written — callers must keep the two
   * apart.
   */
  getPinnedAgentIds() {
    return this.load().pinnedAgentIds;
  }
  // Read-modify-write so unrelated fields survive. Stores the list verbatim
  // (deduped, order preserved) — INCLUDING `[]`, so an intentional clear
  // persists as a written empty list rather than reverting to never-written.
  setPinnedAgentIds(ids) {
    this.persist({ ...this.load(), pinnedAgentIds: [...new Set(ids)] });
  }
  static storable({ sections, stored }) {
    return SidebarSections.carryFolds({ sections, stored }).map((section) => ({
      id: section.id,
      name: section.name,
      agentIds: [...section.agentIds],
      isCollapsed: section.isCollapsed
    }));
  }
  getSidebarSections() {
    const stored = this.load().sidebarSections;
    return stored === void 0 ? void 0 : SidebarSections.carryFolds({ sections: stored });
  }
  setSidebarSections(sections) {
    const current = this.load();
    this.persist({
      ...current,
      sidebarSections: _SandSettingsStore.storable({
        sections,
        stored: current.sidebarSections
      })
    });
  }
};

// src/host/gateway-protocol.ts
function parseCommandArgs(body) {
  return body.length > 0 ? JSON.parse(body) : {};
}
var SAND_GATEWAY_COMMANDS = {
  getTranscript: (api) => api.getTranscript(),
  getAgentTranscript: (api, body) => api.getAgentTranscript(parseCommandArgs(body)),
  getAgentTranscriptPage: (api, body) => api.getAgentTranscriptPage(parseCommandArgs(body)),
  openAgentWindowed: (api, body) => api.openAgentWindowed(parseCommandArgs(body)),
  getAgentTranscriptWindow: (api, body) => api.getAgentTranscriptWindow(parseCommandArgs(body)),
  openAgentTail: (api, body) => api.openAgentTail(parseCommandArgs(body)),
  getAgentTranscriptTail: (api, body) => api.getAgentTranscriptTail(parseCommandArgs(body)),
  getAgentThread: (api, body) => api.getAgentThread(parseCommandArgs(body)),
  sendPrompt: (api, body) => api.sendPrompt(parseCommandArgs(body)),
  promptAcceptanceStatus: (api, body) => api.promptAcceptanceStatus(parseCommandArgs(body)),
  respondToWidget: (api, body) => api.respondToWidget(parseCommandArgs(body)),
  resolveAutoReviewApproval: (api, body) => api.resolveAutoReviewApproval(parseCommandArgs(body)),
  resolveLocalToolPermission: (api, body) => api.resolveLocalToolPermission(parseCommandArgs(body)),
  dismissWidget: (api, body) => api.dismissWidget(parseCommandArgs(body)),
  submitSecret: (api, body) => api.submitSecret(parseCommandArgs(body)),
  reactToMessage: (api, body) => api.reactToMessage(parseCommandArgs(body)),
  appendConnectorCard: (api, body) => api.appendConnectorCard(parseCommandArgs(body)),
  listAgents: (api) => api.listAgents(),
  countAgents: (api) => api.countAgents(),
  searchAgents: (api, body) => api.searchAgents(parseCommandArgs(body)),
  searchMedia: (api, body) => api.searchMedia(parseCommandArgs(body)),
  createAgent: (api, body) => api.createAgent(parseCommandArgs(body)),
  kickstartAgent: (api, body) => api.kickstartAgent(parseCommandArgs(body)),
  requestDiskSaverAudit: (api, body) => api.requestDiskSaverAudit(parseCommandArgs(body)),
  createGroup: (api, body) => api.createGroup(parseCommandArgs(body)),
  setGroupMembers: (api, body) => api.setGroupMembers(parseCommandArgs(body)),
  updateAgent: (api, body) => api.updateAgent(parseCommandArgs(body)),
  deleteAgent: (api, body) => api.deleteAgent(parseCommandArgs(body)),
  deleteAgents: (api, body) => api.deleteAgents(parseCommandArgs(body)),
  duplicateAgent: (api, body) => api.duplicateAgent(parseCommandArgs(body)),
  setAgentUnread: (api, body) => api.setAgentUnread(parseCommandArgs(body)),
  setAgentNotificationsEnabled: (api, body) => api.setAgentNotificationsEnabled(parseCommandArgs(body)),
  setAgentNotifyOnUpdates: (api, body) => api.setAgentNotifyOnUpdates(parseCommandArgs(body)),
  setAgentHiddenFromSidebar: (api, body) => api.setAgentHiddenFromSidebar(parseCommandArgs(body)),
  openAgent: (api, body) => api.openAgent(parseCommandArgs(body)),
  setWindowFocused: (api, body) => api.setWindowFocused(parseCommandArgs(body)),
  getAgentMemories: (api, body) => api.getAgentMemories(parseCommandArgs(body)),
  deleteAgentMemory: (api, body) => api.deleteAgentMemory(parseCommandArgs(body)),
  clearAgentMemories: (api, body) => api.clearAgentMemories(parseCommandArgs(body)),
  getAgentAutomations: (api, body) => api.getAgentAutomations(parseCommandArgs(body)),
  listAllAutomations: (api) => api.listAllAutomations(),
  isAgentNetworkEnabled: (api) => api.isAgentNetworkEnabled(),
  isGlobalSearchEnabled: (api) => api.isGlobalSearchEnabled(),
  isEgressTunnelAvailable: (api) => api.isEgressTunnelAvailable(),
  getSharingState: (api) => api.getSharingState(),
  createRoomFromAgent: (api, body) => api.createRoomFromAgent(parseCommandArgs(body)),
  createRoomInvite: (api, body) => api.createRoomInvite(parseCommandArgs(body)),
  joinSharedRoom: (api, body) => api.joinSharedRoom(parseCommandArgs(body)),
  respondToRoomJoinRequest: (api, body) => api.respondToRoomJoinRequest(parseCommandArgs(body)),
  createSharedRoom: (api, body) => api.createSharedRoom(parseCommandArgs(body)),
  addOwnAgentToSharedRoom: (api, body) => api.addOwnAgentToSharedRoom(parseCommandArgs(body)),
  removeOwnAgentFromSharedRoom: (api, body) => api.removeOwnAgentFromSharedRoom(parseCommandArgs(body)),
  setSharedRoomTyping: (api, body) => api.setSharedRoomTyping(parseCommandArgs(body)),
  leaveSharedRoom: (api, body) => api.leaveSharedRoom(parseCommandArgs(body)),
  setAgentAutomationEnabled: (api, body) => api.setAgentAutomationEnabled(parseCommandArgs(body)),
  createAgentAutomation: (api, body) => api.createAgentAutomation(parseCommandArgs(body)),
  updateAgentAutomation: (api, body) => api.updateAgentAutomation(parseCommandArgs(body)),
  deleteAgentAutomation: (api, body) => api.deleteAgentAutomation(parseCommandArgs(body)),
  runAgentAutomationNow: (api, body) => api.runAgentAutomationNow(parseCommandArgs(body)),
  broadcastToAgents: (api, body) => api.broadcastToAgents(parseCommandArgs(body)),
  getAgentWorkflows: (api, body) => api.getAgentWorkflows(parseCommandArgs(body)),
  createAgentWorkflow: (api, body) => api.createAgentWorkflow(parseCommandArgs(body)),
  updateAgentWorkflow: (api, body) => api.updateAgentWorkflow(parseCommandArgs(body)),
  setAgentWorkflowEnabled: (api, body) => api.setAgentWorkflowEnabled(parseCommandArgs(body)),
  deleteAgentWorkflow: (api, body) => api.deleteAgentWorkflow(parseCommandArgs(body)),
  runAgentWorkflowNow: (api, body) => api.runAgentWorkflowNow(parseCommandArgs(body)),
  importAgentWorkflowText: (api, body) => api.importAgentWorkflowText(parseCommandArgs(body)),
  importAgentWorkflowUrl: (api, body) => api.importAgentWorkflowUrl(parseCommandArgs(body)),
  portAgentLocalSkills: (api, body) => api.portAgentLocalSkills(parseCommandArgs(body)),
  getConversationOutline: (api, body) => api.getConversationOutline(parseCommandArgs(body)),
  skillsCatalog: (api) => api.skillsCatalog(),
  syncPluginSkills: (api) => api.syncPluginSkills(),
  getPluginSyncStatus: (api) => api.getPluginSyncStatus(),
  getSkillPublishTargets: (api) => api.getSkillPublishTargets(),
  publishSkill: (api, body) => api.publishSkill(parseCommandArgs(body)),
  resyncPublishedSkill: (api, body) => api.resyncPublishedSkill(parseCommandArgs(body)),
  unpublishSkill: (api, body) => api.unpublishSkill(parseCommandArgs(body)),
  getAgentChannels: (api, body) => api.getAgentChannels(parseCommandArgs(body)),
  connectChannel: (api, body) => api.connectChannel(parseCommandArgs(body)),
  disconnectChannel: (api, body) => api.disconnectChannel(parseCommandArgs(body)),
  refreshChannel: (api, body) => api.refreshChannel(parseCommandArgs(body)),
  getListenerIntegrations: (api) => api.getListenerIntegrations(),
  getListenerConnectUrl: (api, body) => api.getListenerConnectUrl(parseCommandArgs(body)),
  getSubagents: (api, body) => api.getSubagents(parseCommandArgs(body)),
  getAsyncTasks: (api, body) => api.getAsyncTasks(parseCommandArgs(body)),
  setAgentAvatarBytes: (api, body) => api.setAgentAvatarBytes(parseCommandArgs(body)),
  getAgentAvatar: (api, body) => api.getAgentAvatar(parseCommandArgs(body)),
  getForeverBoxStatus: (api, body) => api.getForeverBoxStatus(parseCommandArgs(body)),
  getCloudAgentInfo: (api, body) => api.getCloudAgentInfo(parseCommandArgs(body)),
  ensureForeverBox: (api, body) => api.ensureForeverBox(parseCommandArgs(body)),
  resetForeverBox: (api, body) => api.resetForeverBox(parseCommandArgs(body)),
  updateForeverBox: (api, body) => api.updateForeverBox(parseCommandArgs(body)),
  autoUpdateBoxNow: (api) => api.autoUpdateBoxNow(),
  snapshotBoxStoreNow: (api, body) => api.snapshotBoxStoreNow(parseCommandArgs(body)),
  getBoxStoreStatus: (api) => api.getBoxStoreStatus(),
  clearBoxStoreNow: (api) => api.clearBoxStoreNow(),
  updateHostNow: (api, body) => api.updateHostNow(parseCommandArgs(body)),
  getHostStatus: (api) => api.getHostStatus(),
  setBoxMigrating: (api, body) => api.setBoxMigrating(parseCommandArgs(body)),
  prepareBoxForRecreate: (api) => api.prepareBoxForRecreate(),
  resumeBoxAfterRecreate: (api, body) => api.resumeBoxAfterRecreate(parseCommandArgs(body)),
  handBackForeverBox: (api, body) => api.handBackForeverBox(parseCommandArgs(body)),
  startTeachRecording: (api, body) => api.startTeachRecording(parseCommandArgs(body)),
  stopTeachRecording: (api, body) => api.stopTeachRecording(parseCommandArgs(body)),
  getTeachRecordingStatus: (api) => api.getTeachRecordingStatus(),
  getTrays: (api) => api.getTrays(),
  dismissTray: (api, body) => api.dismissTray(parseCommandArgs(body)),
  clearTrays: (api) => api.clearTrays(),
  uploadAttachment: (api, body) => api.uploadAttachment(parseCommandArgs(body)),
  readAttachmentImage: (api, body) => api.readAttachmentImage(parseCommandArgs(body)),
  readAttachmentText: (api, body) => api.readAttachmentText(parseCommandArgs(body)),
  readAttachmentChunk: (api, body) => api.readAttachmentChunk(parseCommandArgs(body)),
  getHostSettings: (api) => api.getHostSettings(),
  setHostSettings: (api, body) => api.setHostSettings(parseCommandArgs(body)),
  setBoxSecrets: (api, body) => api.setBoxSecrets(parseCommandArgs(body)),
  getBoxSecretsStatus: (api) => api.getBoxSecretsStatus(),
  completeMcpOAuth: (api, body) => api.completeMcpOAuth(parseCommandArgs(body)),
  requestWebAuthnCeremony: (api, body) => api.requestWebAuthnCeremony(parseCommandArgs(body)),
  refreshMcp: (api, body) => api.refreshMcp(parseCommandArgs(body)),
  listBoxMcpServers: (api, body) => api.listBoxMcpServers(parseCommandArgs(body))
};
var GATEWAY_NETWORK_TOKEN_HEADER = "x-anyrun-network-token";
function stripSummaryInlineAvatar(summary) {
  if (summary.avatarDataUrl == null) return summary;
  return { ...summary, avatarDataUrl: null };
}
function stripSummaryRows(rows) {
  let isChanged = false;
  const stripped = rows.map((row) => {
    const slim = stripSummaryInlineAvatar(row);
    if (slim !== row) isChanged = true;
    return slim;
  });
  return isChanged ? stripped : rows;
}
function stripNullableSummary(summary) {
  return summary == null ? null : stripSummaryInlineAvatar(summary);
}
function stripCreateAgentResult(result) {
  const agent = stripSummaryInlineAvatar(result.agent);
  return agent === result.agent ? result : { ...result, agent };
}
var SAND_GATEWAY_SLIM_COMMANDS = {
  ...SAND_GATEWAY_COMMANDS,
  listAgents: async (api, body) => stripSummaryRows(await SAND_GATEWAY_COMMANDS.listAgents(api, body)),
  updateAgent: async (api, body) => stripNullableSummary(await SAND_GATEWAY_COMMANDS.updateAgent(api, body)),
  setGroupMembers: async (api, body) => stripNullableSummary(await SAND_GATEWAY_COMMANDS.setGroupMembers(api, body)),
  setAgentAvatarBytes: async (api, body) => stripNullableSummary(await SAND_GATEWAY_COMMANDS.setAgentAvatarBytes(api, body)),
  createAgent: async (api, body) => stripCreateAgentResult(await SAND_GATEWAY_COMMANDS.createAgent(api, body)),
  createGroup: async (api, body) => stripCreateAgentResult(await SAND_GATEWAY_COMMANDS.createGroup(api, body)),
  duplicateAgent: async (api, body) => stripCreateAgentResult(await SAND_GATEWAY_COMMANDS.duplicateAgent(api, body))
};

// src/host/host-paths.ts
var import_node_os = require("node:os");
var import_node_path3 = require("node:path");

// src/shared/node/paths.ts
var import_promises = require("node:fs/promises");
var import_node_path2 = require("node:path");

// src/shared/system-errno.ts
function findSystemErrno(error4) {
  const seen = /* @__PURE__ */ new Set();
  let current = error4;
  while (current != null && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const code = current.code;
    if (typeof code === "string" && /^E[A-Z_]+$/.test(code)) return code;
    current = current.cause;
  }
  return void 0;
}

// src/shared/node/paths.ts
async function realpathNearestExisting(p2) {
  const missing = [];
  let current = p2;
  for (; ; ) {
    try {
      const real = await (0, import_promises.realpath)(current);
      return missing.length === 0 ? real : (0, import_node_path2.join)(real, ...missing.reverse());
    } catch (error4) {
      if (findSystemErrno(error4) !== "ENOENT") throw error4;
      const parent = (0, import_node_path2.dirname)(current);
      if (parent === current) return p2;
      missing.push((0, import_node_path2.basename)(current));
      current = parent;
    }
  }
}

// src/host/host-paths.ts
var SAND_DATA_ROOT_ENV = "SAND_DATA_ROOT";
var SAND_PRODUCTION_DATA_DIRNAME = ".grokbot";
var SAND_USER_DATA_DIR_ENV = "SAND_USER_DATA_DIR";
var SAND_DATA_DIRNAME = "sand-data";
var USER_DATA_DIR_FLAG = "--user-data-dir";
var SAND_BOX_HOME_DIR = "/home/box";
var SAND_BOX_DATA_ROOT = `${SAND_BOX_HOME_DIR}/${SAND_DATA_DIRNAME}`;
var SAND_BOX_MODEL_VISIBLE_DATA_ROOT = `${SAND_BOX_HOME_DIR}/agent-data`;
function readUserDataDirArg(argv) {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === USER_DATA_DIR_FLAG) {
      const next = argv[i + 1];
      return next != null && !next.startsWith("--") ? next : null;
    }
    const prefix = `${USER_DATA_DIR_FLAG}=`;
    if (arg.startsWith(prefix)) return arg.slice(prefix.length);
  }
  return null;
}
function resolveSandUserDataDir(argv = [], env = process.env, cwd = process.cwd()) {
  const raw = readUserDataDirArg(argv) ?? env[SAND_USER_DATA_DIR_ENV];
  const trimmed = raw?.trim();
  if (trimmed == null || trimmed.length === 0) return null;
  return (0, import_node_path3.isAbsolute)(trimmed) ? trimmed : (0, import_node_path3.resolve)(cwd, trimmed);
}
function getSandProductionRootDir(homeDir = (0, import_node_os.homedir)()) {
  return (0, import_node_path3.join)(homeDir, SAND_PRODUCTION_DATA_DIRNAME);
}
function resolveSandDataRootOverride(env = process.env) {
  const override = env[SAND_DATA_ROOT_ENV]?.trim();
  return override != null && override.length > 0 && (0, import_node_path3.isAbsolute)(override) ? override : null;
}
function getSandRootDir(homeDir = (0, import_node_os.homedir)()) {
  const override = resolveSandDataRootOverride();
  if (override != null) return override;
  const userDataDir = resolveSandUserDataDir([], process.env);
  if (userDataDir != null) {
    return (0, import_node_path3.join)(userDataDir, SAND_DATA_DIRNAME);
  }
  const variant = getSandVariant();
  return variant === "sand" ? getSandProductionRootDir(homeDir) : (0, import_node_path3.join)(homeDir, ".cursor", variant);
}

// src/host/local-exec/local-exec-daemon-protocol.ts
var import_node_fs2 = require("node:fs");
var import_node_path4 = require("node:path");
init_zod();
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
function getLocalExecDaemonConnectionPath(homeDir) {
  return (0, import_node_path4.join)(getSandRootDir(homeDir), LOCAL_EXEC_DAEMON_CONNECTION_FILENAME);
}
function getLocalExecDaemonDiscoveryPath(homeDir) {
  return (0, import_node_path4.join)(getSandRootDir(homeDir), LOCAL_EXEC_DAEMON_DISCOVERY_FILENAME);
}
function getLocalExecDaemonCredentialPath(homeDir) {
  return (0, import_node_path4.join)(getSandRootDir(homeDir), LOCAL_EXEC_DAEMON_CREDENTIAL_FILENAME);
}
function getLocalExecSupervisorHeartbeatPath(homeDir) {
  return (0, import_node_path4.join)(getSandRootDir(homeDir), LOCAL_EXEC_SUPERVISOR_HEARTBEAT_FILENAME);
}
async function writeDaemonJsonFile(path13, data, options = {}) {
  await import_node_fs2.promises.mkdir((0, import_node_path4.dirname)(path13), { recursive: true });
  const tempPath = `${path13}.${process.pid}.tmp`;
  const serialized = JSON.stringify(data, null, options.pretty === true ? 2 : void 0);
  await import_node_fs2.promises.writeFile(
    tempPath,
    serialized,
    options.mode != null ? { encoding: "utf8", mode: options.mode } : "utf8"
  );
  await import_node_fs2.promises.rename(tempPath, path13);
}
async function readDaemonJsonFile(path13, schema2) {
  let raw;
  try {
    raw = await import_node_fs2.promises.readFile(path13, "utf8");
  } catch (error4) {
    if (findSystemErrno(error4) === "ENOENT") return null;
    throw error4;
  }
  try {
    const parsed = schema2.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}
function writeLocalExecDaemonConnection(connection, path13 = getLocalExecDaemonConnectionPath()) {
  return writeDaemonJsonFile(path13, connection, { mode: 384 });
}
function readLocalExecDaemonConnection(path13 = getLocalExecDaemonConnectionPath()) {
  return readDaemonJsonFile(path13, connectionSchema);
}
function readLocalExecDaemonCredential(path13 = getLocalExecDaemonCredentialPath()) {
  return readDaemonJsonFile(path13, credentialSchema);
}
var NO_SUPERVISOR_HEARTBEAT = { pid: 0, at: 0 };
async function readLocalExecSupervisorHeartbeat(path13 = getLocalExecSupervisorHeartbeatPath()) {
  try {
    return await readDaemonJsonFile(path13, supervisorHeartbeatSchema) ?? NO_SUPERVISOR_HEARTBEAT;
  } catch {
    return NO_SUPERVISOR_HEARTBEAT;
  }
}
function writeLocalExecDaemonDiscovery(info, path13 = getLocalExecDaemonDiscoveryPath()) {
  return writeDaemonJsonFile(path13, info, { pretty: true });
}
async function clearLocalExecDaemonDiscovery(path13 = getLocalExecDaemonDiscoveryPath()) {
  await import_node_fs2.promises.rm(path13, { force: true });
}

// src/host/local-exec/local-exec-provider.ts
var import_promises21 = require("node:fs/promises");
var import_node_os13 = require("node:os");
var import_node_path38 = require("node:path");
init_dist();

