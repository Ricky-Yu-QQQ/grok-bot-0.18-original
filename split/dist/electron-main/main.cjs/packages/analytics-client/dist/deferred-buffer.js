// ../packages/analytics-client/dist/deferred-buffer.js
var __awaiter20 = function(thisArg, _arguments, P2, generator) {
  function adopt(value) {
    return value instanceof P2 ? value : new P2(function(resolve14) {
      resolve14(value);
    });
  }
  return new (P2 || (P2 = Promise))(function(resolve14, reject3) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject3(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject3(e);
      }
    }
    function step(result) {
      result.done ? resolve14(result.value) : adopt(result.value).then(fulfilled, rejected);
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
    return __awaiter20(this, void 0, void 0, function* () {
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
  constructor(options) {
    this.options = options;
    this.baseProps = {
      client: "sand",
      sand_version: getSandClientVersion(),
      flavor: getSandVariant(),
      os: process.platform,
      arch: process.arch,
      host_in_box: options.hostInBox
    };
    this.state = isAnalyticsOptedOut() ? { kind: "disabled" } : { kind: "deferred", buffer: new DeferredAnalyticsBuffer() };
  }
  async activate(gate2) {
    if (this.activated) return;
    this.activated = true;
    if (this.state.kind === "disabled") return;
    this.gate = gate2;
    try {
      this.unsubscribeGate = gate2.subscribe(() => {
        void this.evaluateGate();
      });
    } catch {
      this.unsubscribeGate = void 0;
    }
    await this.evaluateGate();
  }
  async evaluateGate() {
    const gate2 = this.gate;
    if (gate2 == null) return;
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
        enabled = await gate2.checkGate(SAND_PRODUCT_ANALYTICS_GATE);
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
    } catch (error6) {
      if (this.debug) {
        console.info("[sand-analytics] failed to enable; disabling", error6);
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

// src/electron-main/main.cts
init_async();
init_cursor_inference();
init_rpc_tracing();

// src/shared/node/settings/sand-settings-store.ts
var import_node_fs13 = require("node:fs");
var import_node_path33 = require("node:path");
init_zod();
init_sand_agent_model();

// src/shared/host-settings.ts
var SAND_DISABLED_NOTIFICATION_CONFIG = {
  isEnabled: false,
  allowedApps: [],
  minIntervalMs: 5e3,
  maxPerWindow: 10,
  windowMs: 5 * 6e4
};

// src/shared/node/settings/sand-settings-store.ts
init_mcp_custom_instructions();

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
function isSandUpdateTrack(value) {
  return value === "stable" || value === "nightly" || value === "dogfood";
}

// src/shared/update-track.ts
var NIGHTLY_UPDATE_TRACK_DISABLED = true;
var INTERNAL_UPDATE_TRACKS = ["dogfood"];
function selectableUpdateTracks(unlockInternalTracks) {
  return SAND_UPDATE_TRACKS.filter((track) => {
    if (NIGHTLY_UPDATE_TRACK_DISABLED && track === "nightly") {
      return false;
    }
    if (INTERNAL_UPDATE_TRACKS.includes(track)) {
      return unlockInternalTracks;
    }
    return true;
  });
}
function availableUpdateTracks(input) {
  const selectable = selectableUpdateTracks(input.unlockInternalTracks);
  return SAND_UPDATE_TRACKS.filter(
    (track) => selectable.includes(track) || track === input.effectiveTrack
  );
}
function isSandUpdateTrack2(value) {
  return typeof value === "string" && SAND_UPDATE_TRACKS.includes(value);
}
function coerceToEnabledTrack(track) {
  if (NIGHTLY_UPDATE_TRACK_DISABLED && track === "nightly") {
    return "stable";
  }
  return track;
}
function resolveReleaseTrackGate(config3) {
  return {
    managedTrack: toManagedUpdateTrack(config3.releaseTrack),
    unlockInternalTracks: config3.unlockInternalTracks === true
  };
}
function toManagedUpdateTrack(value) {
  if (typeof value !== "string") {
    return void 0;
  }
  const track = value.trim();
  if (!isSandUpdateTrack2(track)) {
    return void 0;
  }
  return coerceToEnabledTrack(track) === track ? track : void 0;
}
function resolveEffectiveTrack(input) {
  return coerceToEnabledTrack(
    input.managedTrack ?? input.userOverride ?? input.buildDefault ?? "stable"
  );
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
    if (!(0, import_node_fs13.existsSync)(this.settingsPath)) {
      return emptySettings();
    }
    try {
      const parsed2 = settingsSchema.safeParse(JSON.parse((0, import_node_fs13.readFileSync)(this.settingsPath, "utf-8")));
      if (parsed2.success) {
        const loaded = {
          version: SETTINGS_VERSION,
          mcpBoxServers: [...new Set(parsed2.data.mcpBoxServers)],
          ...parsed2.data.hasSeenOnboarding !== void 0 ? { hasSeenOnboarding: parsed2.data.hasSeenOnboarding } : {},
          ...parsed2.data.hasSeenOnboardingAccountScope !== void 0 ? { hasSeenOnboardingAccountScope: parsed2.data.hasSeenOnboardingAccountScope } : {},
          autoUpdateWhenIdleOptIn: parsed2.data.autoUpdateWhenIdleOptIn,
          egressTunnelEnabled: parsed2.data.egressTunnelEnabled,
          webauthnProxyEnabled: parsed2.data.webauthnProxyEnabled,
          mcpCustomInstructions: normalizeCustomInstructions(parsed2.data.mcpCustomInstructions),
          mcpCustomInstructionsByServerId: normalizeCustomInstructionsByServerId(
            parsed2.data.mcpCustomInstructionsByServerId
          ),
          mcpDisabledToolsByServerId: normalizeDisabledToolsByServerId(
            parsed2.data.mcpDisabledToolsByServerId
          ),
          ...parsed2.data.mcpCustomInstructionsAccountScope !== void 0 ? {
            mcpCustomInstructionsAccountScope: parsed2.data.mcpCustomInstructionsAccountScope
          } : {},
          conciergeConsent: parsed2.data.conciergeConsent,
          settingsMigrations: parsed2.data.settingsMigrations,
          ...parsed2.data.updateTrackOverride !== void 0 ? { updateTrackOverride: parsed2.data.updateTrackOverride } : {},
          ...parsed2.data.themePreference !== void 0 ? { themePreference: parsed2.data.themePreference } : {},
          ...parsed2.data.agentDefaultModel !== void 0 ? { agentDefaultModel: parsed2.data.agentDefaultModel } : {},
          ...parsed2.data.computerUseModel !== void 0 ? { computerUseModel: parsed2.data.computerUseModel } : {},
          ...parsed2.data.notifications !== void 0 ? { notifications: parsed2.data.notifications } : {},
          ...parsed2.data.userTimeZone !== void 0 ? { userTimeZone: parsed2.data.userTimeZone } : {},
          ...parsed2.data.userTimeZoneOverride !== void 0 ? { userTimeZoneOverride: parsed2.data.userTimeZoneOverride } : {},
          ...parsed2.data.autoReviewInstructions !== void 0 ? {
            autoReviewInstructions: (() => {
              const normalized = normalizeSandAutoReviewInstructions(
                parsed2.data.autoReviewInstructions
              );
              return {
                isEnabled: normalized.isEnabled,
                allowInstructions: [...normalized.allowInstructions],
                blockInstructions: [...normalized.blockInstructions]
              };
            })()
          } : {},
          ...parsed2.data.localToolPermission !== void 0 ? { localToolPermission: parsed2.data.localToolPermission } : {},
          ...parsed2.data.localToolPermissionCeiling !== void 0 ? {
            localToolPermissionCeiling: parsed2.data.localToolPermissionCeiling
          } : {},
          // Preserve the absent/`[]` distinction: only spread the field when
          // it was actually written, so a never-written box stays absent
          // (clients keep local pins) while a stored clear round-trips as `[]`.
          ...parsed2.data.pinnedAgentIds !== void 0 ? { pinnedAgentIds: [...new Set(parsed2.data.pinnedAgentIds)] } : {},
          ...parsed2.data.sidebarSections !== void 0 ? {
            sidebarSections: _SandSettingsStore.storable({
              sections: parsed2.data.sidebarSections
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
    (0, import_node_fs13.mkdirSync)((0, import_node_path33.dirname)(this.settingsPath), { recursive: true });
    const tempPath = `${this.settingsPath}.${process.pid}.tmp`;
    (0, import_node_fs13.writeFileSync)(tempPath, JSON.stringify(settings, null, 2), "utf-8");
    (0, import_node_fs13.renameSync)(tempPath, this.settingsPath);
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
  setMcpCustomInstructions(map4) {
    this.persist({
      ...this.load(),
      mcpCustomInstructions: normalizeCustomInstructions(map4)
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
  setMcpCustomInstructionsByServerId(map4) {
    this.persist({
      ...this.load(),
      mcpCustomInstructionsByServerId: normalizeCustomInstructionsByServerId(map4)
    });
  }
  getMcpDisabledToolsByServerId() {
    return this.load().mcpDisabledToolsByServerId;
  }
  // Replace the whole disabled-tools map (normalized). Read-modify-write so
  // unrelated fields survive. Used by the in-box settings sync and the
  // reconcile merge; per-tool edits use setMcpToolDisabled.
  setMcpDisabledToolsByServerId(map4) {
    this.persist({
      ...this.load(),
      mcpDisabledToolsByServerId: normalizeDisabledToolsByServerId(map4)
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

// src/electron-main/main.cts
init_timezone();

// src/shared/webauthn-proxy-availability.ts
var SAND_WEBAUTHN_SIGNER_PLATFORMS = ["darwin", "win32"];
function sandWebauthnSignerShips(platform2) {
  return SAND_WEBAUTHN_SIGNER_PLATFORMS.includes(platform2);
}
function sandWebauthnProxyMirroredEnablement(enabled, platform2) {
  return enabled && sandWebauthnSignerShips(platform2);
}

// src/electron-main/account/account-authorization.ts
init_cursor_token();
function createDesktopAccountAuthorizer(deps) {
  return async (slot, context2) => {
    const authorized = deps.binding == null || deps.descriptorUrl == null ? true : await deps.binding.authorize({
      accountSlot: slot,
      descriptorUrl: deps.descriptorUrl,
      // Upgrade migration: a persisted signed-in startup is the one point
      // where pre-binding data has trustworthy ownership. A later login may
      // claim only a provably empty local host.
      allowExistingDataClaim: context2.isStartup && context2.previousSlot === void 0,
      hasExistingDurableData: deps.hasExistingDurableData
    });
    if (authorized) {
      const scope = accountCacheScope(slot);
      const storedScope = deps.store.getMcpCustomInstructionsAccountScope();
      const isAnotherAccountsOnboardingMirror = storedScope != null && storedScope !== scope;
      if (isAnotherAccountsOnboardingMirror) {
        deps.abandonForeignOnboardingMirror();
      }
      deps.store.scopeToAccount(scope);
    }
    return authorized;
  };
}

// src/electron-main/account/cursor-auth-wiring.ts
init_invariant();

// src/shared/pr-review.ts
var NO_SAND_PR_REVIEW_PREFERENCES = {
  user: void 0,
  team: void 0
};

// src/electron-main/account/cursor-auth-wiring.ts
init_usage();
init_desktop_edge_failures();
init_sentry2();
function createCursorAuthWiring(deps) {
  let cursorAuthService;
  let authStatusFreshness = 0;
  let localToolCeilingSyncSeq = 0;
  async function syncLocalToolPermissionCeiling(service, status) {
    const seq2 = ++localToolCeilingSyncSeq;
    const previous = deps.settingsStore.getLocalToolPermission();
    let ceiling;
    if (status.kind === "logged-in") {
      const { fetchLocalToolPermissionCeiling: fetchLocalToolPermissionCeiling2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
      ceiling = await fetchLocalToolPermissionCeiling2(
        (options) => service.getValidAccessToken(options)
      );
    }
    if (seq2 !== localToolCeilingSyncSeq) return;
    deps.settingsStore.setLocalToolPermissionCeiling(ceiling);
    const effective = deps.settingsStore.getLocalToolPermission();
    if (effective === previous) return;
    try {
      await deps.syncHostSettingsToBox({ localToolPermission: effective });
    } catch (error6) {
      reportDesktopEdgeFailure("host-settings", "local-tool-ceiling", error6);
    }
  }
  async function fetchSentryPrivacyMode(service) {
    const { fetchUserPrivacyMode: fetchUserPrivacyMode2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
    return fetchUserPrivacyMode2((options) => service.getValidAccessToken(options));
  }
  function deliverCursorAuthStatus2(service, status) {
    authStatusFreshness += 1;
    deps.emitAuthStatus({ ...status, freshness: authStatusFreshness });
    if (deps.sentryEnabled)
      void syncSandSentryAccount(status, () => fetchSentryPrivacyMode(service));
    void syncLocalToolPermissionCeiling(service, status);
  }
  async function ensureCursorAuthService2() {
    if (cursorAuthService != null) return cursorAuthService;
    const { SandCursorAuthService: SandCursorAuthService2 } = await Promise.resolve().then(() => (init_cursor_auth(), cursor_auth_exports));
    const service = new SandCursorAuthService2({
      openExternal: deps.openExternal,
      // Mirrors Glass: resolve the real display name + avatar from
      // DashboardService/GetMe. Lazily imported so the auth module stays free of
      // the inference/Connect machinery until the first profile fetch.
      fetchProfile: async (getAccessToken) => {
        const { fetchCursorProfile: fetchCursorProfile2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
        return await fetchCursorProfile2(getAccessToken);
      },
      updateProfileName: async (getAccessToken, name) => {
        const { updateCursorProfileName: updateCursorProfileName2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
        await updateCursorProfileName2(getAccessToken, name);
      },
      reportSessionSettlement: deps.reportSessionSettlement
    });
    service.subscribe((status) => {
      const accountRuntime = deps.getAccountRuntime();
      if (accountRuntime == null) {
        deliverCursorAuthStatus2(service, status);
        return;
      }
      accountRuntime.observe(status);
    });
    cursorAuthService = service;
    if (deps.sentryEnabled) {
      void service.getStatus().then((status) => syncSandSentryAccount(status, () => fetchSentryPrivacyMode(service)));
    }
    void service.getStatus().then((status) => syncLocalToolPermissionCeiling(service, status));
    return service;
  }
  return {
    ensureCursorAuthService: ensureCursorAuthService2,
    deliverCursorAuthStatus: deliverCursorAuthStatus2,
    currentAuthStatusFreshness: () => authStatusFreshness
  };
}
function createCursorAccountEdgePort(deps) {
  const { ensureCursorAuthService: ensureCursorAuthService2 } = deps;
  let sandAccessReader;
  const readSettledAuthStatus = async (getStatus) => {
    const settled = await deps.getAccountRuntime()?.whenIdle();
    return settled ?? await getStatus();
  };
  const ensureSandAccessDeps = async () => {
    const service = await ensureCursorAuthService2();
    const { fetchSandAccess: fetchSandAccess2 } = await Promise.resolve().then(() => (init_access(), access_exports));
    return {
      getAuthStatus: () => readSettledAuthStatus(() => service.getStatus()),
      readAccess: () => fetchSandAccess2((options) => service.getValidAccessToken(options))
    };
  };
  const ensureSandAccessReader = async () => {
    sandAccessReader ??= (async () => {
      const { createSandAccessReader: createSandAccessReader2 } = await Promise.resolve().then(() => (init_access(), access_exports));
      return createSandAccessReader2(await ensureSandAccessDeps());
    })();
    return await sandAccessReader;
  };
  return {
    getSandAccess: async () => {
      return await (await ensureSandAccessReader()).read();
    },
    getSandAccessFresh: async () => {
      const { readSandAccessOnce: readSandAccessOnce2 } = await Promise.resolve().then(() => (init_access(), access_exports));
      return (await readSandAccessOnce2(await ensureSandAccessDeps())).access;
    },
    getAuthStatus: async () => {
      const freshnessBeforeRead = deps.currentAuthStatusFreshness();
      const service = await ensureCursorAuthService2();
      const status = await readSettledAuthStatus(() => service.getStatus());
      return { ...status, freshness: freshnessBeforeRead };
    },
    login: async () => {
      const service = await ensureCursorAuthService2();
      const result = await service.login();
      const settled = await deps.getAccountRuntime()?.whenIdle();
      await deps.resetMcpManager();
      await deps.refreshHostMcp();
      return settled ?? result;
    },
    cancelLogin: async () => {
      const service = await ensureCursorAuthService2();
      const result = await service.cancelLogin();
      const settled = await deps.getAccountRuntime()?.whenIdle();
      return settled ?? result;
    },
    logout: async () => {
      const service = await ensureCursorAuthService2();
      const result = await service.logout();
      const settled = await deps.getAccountRuntime()?.whenIdle();
      return settled ?? result;
    },
    updateAccountName: async (name) => {
      invariant(
        typeof name === "string" && name.length <= 200,
        "updateCursorAccountName requires a bounded name string."
      );
      const service = await ensureCursorAuthService2();
      const result = await service.updateDisplayName(name);
      const settled = await deps.getAccountRuntime()?.whenIdle();
      return settled ?? result;
    },
    getAvatar: async () => {
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in" || status.authId == null) return null;
      const { resolveCursorAvatarDataUrl: resolveCursorAvatarDataUrl2 } = await Promise.resolve().then(() => (init_cursor_avatar(), cursor_avatar_exports));
      return await resolveCursorAvatarDataUrl2(status.authId, {
        preferredUrl: status.profilePictureUrl
      });
    },
    getWeeklyUsage: async () => {
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in") return null;
      const { fetchSandWeeklyUsage: fetchSandWeeklyUsage2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
      return await fetchSandWeeklyUsage2((options) => service.getValidAccessToken(options));
    },
    getUsageSummary: async () => {
      if (!await deps.isUsagePageEnabled()) return null;
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in") return null;
      const { fetchSandUsageSummary: fetchSandUsageSummary2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
      return await fetchSandUsageSummary2((options) => service.getValidAccessToken(options));
    },
    getPrReviewPreferences: async () => {
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in") return NO_SAND_PR_REVIEW_PREFERENCES;
      const { fetchSandPrReviewPreferences: fetchSandPrReviewPreferences2 } = await Promise.resolve().then(() => (init_cursor_pr_review(), cursor_pr_review_exports));
      return await fetchSandPrReviewPreferences2((options) => service.getValidAccessToken(options));
    },
    getPrivacyModeEnabled: async () => {
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in") return true;
      const { fetchUserPrivacyModeEnabled: fetchUserPrivacyModeEnabled2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
      return await fetchUserPrivacyModeEnabled2((options) => service.getValidAccessToken(options));
    },
    cancelTrial: async () => {
      if (!await deps.isUsagePageEnabled()) {
        return { ok: false, message: "This isn\u2019t available right now" };
      }
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in") {
        return { ok: false, message: "Sign in to Cursor to continue" };
      }
      const { cancelSandTrial: cancelSandTrial2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
      return await cancelSandTrial2((options) => service.getValidAccessToken(options));
    },
    invokeDashboardAction: async (request3) => {
      const parsed2 = parseDashboardActionRequest(request3);
      if (parsed2 === null) {
        return {
          ok: false,
          message: `This action isn\u2019t supported by this version of ${SAND_PRODUCT_DISPLAY_NAME}`
        };
      }
      const service = await ensureCursorAuthService2();
      const status = await service.getStatus();
      if (status.kind !== "logged-in") {
        return { ok: false, message: "Sign in to Cursor to continue" };
      }
      const { invokeSandDashboardAction: invokeSandDashboardAction2 } = await Promise.resolve().then(() => (init_cursor_profile(), cursor_profile_exports));
      return await invokeSandDashboardAction2(
        (options) => service.getValidAccessToken(options),
        parsed2
      );
    }
  };
}
function parseDashboardActionRequest(request3) {
  if (request3 == null || typeof request3 !== "object") return null;
  const { action, args } = request3;
  if (typeof action !== "string" || !SUPPORTED_DASHBOARD_ACTIONS.has(action)) return null;
  if (args == null || typeof args !== "object" || Array.isArray(args)) return null;
  const entries = Object.entries(args);
  if (!entries.every(([, value]) => typeof value === "string")) return null;
  return { action, args: Object.fromEntries(entries) };
}
function createTranscriptionManagerEnsure(deps) {
  let transcriptionManager;
  return async () => {
    if (transcriptionManager != null) return transcriptionManager;
    const { SandTranscriptionManager: SandTranscriptionManager2 } = await Promise.resolve().then(() => (init_cursor_transcribe(), cursor_transcribe_exports));
    const authService = await deps.ensureCursorAuthService();
    transcriptionManager = new SandTranscriptionManager2({
      getCursorAccessToken: (options) => authService.getValidAccessToken(options),
      getMachineId: deps.getMachineId
    });
    return transcriptionManager;
  };
}

// src/electron-main/main.cts
init_cursor_machine_id();

// src/electron-main/account/env-descriptor-account-binding.ts
var import_node_crypto12 = require("node:crypto");
var import_node_fs17 = require("node:fs");
var import_node_path37 = require("node:path");
init_desktop_edge_failures();
var BINDING_VERSION = 1;
var SHA256_HEX = /^[a-f0-9]{64}$/;
function sha2563(args) {
  const { namespace, value } = args;
  return (0, import_node_crypto12.createHash)("sha256").update(namespace).update("\0").update(value).digest("hex");
}
function descriptorKey(rawUrl) {
  return sha2563({
    namespace: "sand-env-descriptor",
    value: new URL(rawUrl).toString()
  });
}
function accountKey(slot) {
  return sha2563({ namespace: "sand-account-slot", value: slot });
}
async function hasExistingDevBoxDurableData(devBoxRoot) {
  for (const directory of ["sand-data", "box-store"]) {
    try {
      if ((await import_node_fs17.promises.readdir((0, import_node_path37.join)(devBoxRoot, directory))).length > 0) return true;
    } catch (error6) {
      if (typeof error6 !== "object" || error6 == null || !("code" in error6) || error6.code !== "ENOENT") {
        throw error6;
      }
    }
  }
  try {
    await import_node_fs17.promises.stat((0, import_node_path37.join)(devBoxRoot, "box-store-id"));
    return true;
  } catch (error6) {
    if (typeof error6 === "object" && error6 != null && "code" in error6 && error6.code === "ENOENT") {
      return false;
    }
    throw error6;
  }
}
var SandEnvDescriptorAccountBindingError = class extends Error {
};
function parseBindingFile(raw) {
  const value = JSON.parse(raw);
  if (typeof value !== "object" || value == null || !("version" in value) || value.version !== BINDING_VERSION || !("bindings" in value) || typeof value.bindings !== "object" || value.bindings == null) {
    throw new SandEnvDescriptorAccountBindingError("invalid env-descriptor account binding file");
  }
  const bindings = {};
  for (const [descriptor, account] of Object.entries(value.bindings)) {
    if (!SHA256_HEX.test(descriptor) || typeof account !== "string" || !SHA256_HEX.test(account)) {
      throw new SandEnvDescriptorAccountBindingError(
        "invalid env-descriptor account binding entry"
      );
    }
    bindings[descriptor] = account;
  }
  return { version: BINDING_VERSION, bindings };
}
async function readBindings(path19) {
  try {
    return parseBindingFile(await import_node_fs17.promises.readFile(path19, "utf8"));
  } catch (error6) {
    if (typeof error6 === "object" && error6 != null && "code" in error6 && error6.code === "ENOENT") {
      return null;
    }
    throw error6;
  }
}
async function writeBindings(path19, value) {
  await import_node_fs17.promises.mkdir((0, import_node_path37.dirname)(path19), { recursive: true });
  const temporary = `${path19}.${process.pid}.${(0, import_node_crypto12.randomUUID)()}.tmp`;
  try {
    await import_node_fs17.promises.writeFile(temporary, JSON.stringify(value), {
      encoding: "utf8",
      mode: 384
    });
    await import_node_fs17.promises.rename(temporary, path19);
  } catch (error6) {
    try {
      await import_node_fs17.promises.rm(temporary, { force: true });
    } catch (cleanupError) {
      reportDesktopEdgeFailure("dev-box", "binding-cleanup", cleanupError);
    }
    throw error6;
  }
}
function createEnvDescriptorAccountBinding(path19) {
  return {
    authorize: async ({
      accountSlot,
      descriptorUrl,
      allowExistingDataClaim,
      hasExistingDurableData
    }) => {
      const descriptor = descriptorKey(descriptorUrl);
      const account = accountKey(accountSlot);
      const stored = await readBindings(path19);
      const owner = stored?.bindings[descriptor];
      if (owner === account) return true;
      if (owner != null) return false;
      if (!allowExistingDataClaim && await hasExistingDurableData()) return false;
      await writeBindings(path19, {
        version: BINDING_VERSION,
        bindings: { ...stored?.bindings, [descriptor]: account }
      });
      return true;
    }
  };
}

// src/electron-main/main.cts
init_session_funnel_telemetry();

// src/electron-main/account/session-settlement-shipper.ts
init_scheduling();
init_cursor_inference();
init_sand_client_metadata();

// src/shared/observability/structured-log-transport.ts
init_structured_log();
init_registry();

// src/shared/observability/log-ship-cadence.ts
init_connect_errors();
var LOG_SHIP_INTERVAL_MS = 15e3;
var LOG_SHIP_MAX_BATCH_ENTRIES = 128;
var LOG_SHIP_MAX_BATCH_BYTES = 256 * 1024;
var LOG_SHIP_FAILURE_MAX_BACKOFF_MS = 6e4;
var LOG_SHIP_RATE_LIMIT_MAX_BACKOFF_MS = 5 * 6e4;
var LOG_SHIP_JITTER_RATIO = 0.25;
function nextLogShipDelayMs(input) {
  const random = input.random ?? Math.random;
  const backoff = (capMs) => Math.min(capMs, LOG_SHIP_INTERVAL_MS * 2 ** Math.max(0, input.streak));
  let baseMs;
  if (input.outcome === "shipped") {
    baseMs = LOG_SHIP_INTERVAL_MS;
  } else if (input.outcome === "failed") {
    baseMs = backoff(LOG_SHIP_FAILURE_MAX_BACKOFF_MS);
  } else {
    baseMs = Math.max(input.retryAfterMs ?? 0, backoff(LOG_SHIP_RATE_LIMIT_MAX_BACKOFF_MS));
  }
  return Math.round(baseMs + random() * baseMs * LOG_SHIP_JITTER_RATIO);
}
var LogShipSchedule = class {
  nextShipAtMs = 0;
  failureStreak = 0;
  rateLimitStreak = 0;
  /**
   * Whether an upload may go out now. `eager` is the buffer-full pressure valve:
   * it skips the steady-state interval but never an active backoff, because a
   * chatty host must not hammer a backend that is already rejecting it.
   */
  isDue(eager, nowMs = Date.now()) {
    if (nowMs >= this.nextShipAtMs) return true;
    return eager && !this.isBackingOff();
  }
  /**
   * Bring the next upload forward to the next tick. The priority valve for an
   * error-level entry, which a dashboard or alert is waiting on. Deliberately
   * respects an active backoff: a backend that just asked for room must not be
   * re-hit sooner because the host happened to log an error.
   */
  shipNext() {
    if (!this.isBackingOff()) this.nextShipAtMs = 0;
  }
  /** Fold one upload result into the cadence. */
  record(result, nowMs = Date.now()) {
    if (result.delivered) {
      this.failureStreak = 0;
      this.rateLimitStreak = 0;
      this.nextShipAtMs = nowMs + nextLogShipDelayMs({ outcome: "shipped", streak: 0 });
    } else if (isRateLimitConnectError(result.error)) {
      this.failureStreak = 0;
      this.nextShipAtMs = nowMs + nextLogShipDelayMs({
        outcome: "rate_limited",
        streak: ++this.rateLimitStreak,
        retryAfterMs: getConnectRetryAfterMs(result.error, nowMs)
      });
    } else {
      this.rateLimitStreak = 0;
      this.nextShipAtMs = nowMs + nextLogShipDelayMs({
        outcome: "failed",
        streak: ++this.failureStreak
      });
    }
  }
  isBackingOff() {
    return this.failureStreak + this.rateLimitStreak > 0;
  }
};
function takeLogShipBatch(buffer) {
  let bytes = 0;
  let count = 0;
  for (const entry of buffer) {
    if (count >= LOG_SHIP_MAX_BATCH_ENTRIES) break;
    let entryBytes = entry.message.length;
    for (const [key, value] of Object.entries(entry.metadata)) {
      entryBytes += key.length + value.length;
    }
    if (count > 0 && bytes + entryBytes > LOG_SHIP_MAX_BATCH_BYTES) break;
    bytes += entryBytes;
    count++;
  }
  return { batch: buffer.slice(0, count), remaining: buffer.slice(count) };
}

// src/shared/observability/telemetry-events.ts
var SAND_LOG_KEY = "sand";
var TELEMETRY_DROPPED_EVENT = "sand.telemetry.dropped";
var TELEMETRY_DROP_REASONS = [
  "ship_failed",
  "overflow_evicted",
  "replay_expired",
  "backend_dropped",
  "account_rotated"
];
var TELEMETRY_DROP_UNIT_BY_REASON = {
  ship_failed: "attempts",
  overflow_evicted: "entries",
  replay_expired: "entries",
  backend_dropped: "entries",
  account_rotated: "entries"
};
var TELEMETRY_SHIP_TIMEOUT_EVENT = "sand.telemetry.ship_timeout";
var BOX_SECRETS_PUSH_EVENT = "sand.box_secrets.push";
var HOST_LOG_EVENT = "sand.host.log";
var BOX_LOG_EVENT = "sand.box.log";
var CONNECTOR_AUTH_EVENT = "sand.connector_auth";
var AGENT_LOAD_EVENT = "sand.agent_load";
var ATTACHMENT_EDGE_FAILED_EVENT = "sand.attachment.edge_failed";
var IMAGE_EDGE_FAILED_EVENT = "sand.image.edge_failed";
var MCP_DESKTOP_EDGE_FAILED_EVENT = "sand.mcp.desktop_edge_failed";
var TELEMETRY_SINK_EDGE_FAILED_EVENT = "sand.telemetry.sink_edge_failed";
var DESKTOP_EDGE_FAILED_EVENT = "sand.desktop.edge_failed";
var DESKTOP_EVENT_LOOP_EVENT = "sand.desktop.event_loop";
var DESKTOP_STARTUP_EVENT = "sand.desktop.startup";
var DESKTOP_PROCESS_CRASH_EVENT = "sand.desktop.process_crash";
var DESKTOP_RENDERER_LIFECYCLE_EVENT = "sand.desktop.renderer_lifecycle";
var DESKTOP_COORDINATOR_HANDOFF_EVENT = "sand.desktop.coordinator_handoff";
var DESKTOP_LOCAL_EXEC_LIFECYCLE_EVENT = "sand.desktop.local_exec_lifecycle";
var DESKTOP_UNCLEAN_EXIT_EVENT = "sand.desktop.unclean_exit";
var DESKTOP_SIGNIN_EVENT = "sand.desktop.signin";
var DESKTOP_SESSION_EVENT = "sand.desktop.session";
var BOX_SETUP_VISIBLE_EVENT = "sand.box_setup_visible";
var SEND_EVENT = "sand.send";
var SEND_ACK_EVENT = "sand.send_ack";
var SEND_QUEUED_FLUSH_EVENT = "sand.send.queued_flush";
var REACTION_ACK_EVENT = "sand.reaction.ack";
var RENDER_TTFR_EVENT = "sand.render_ttfr";
var RENDER_STREAM_EVENT = "sand.render_stream";
var BOX_RECREATE_VISIBLE_EVENT = "sand.box_recreate_visible";
var BOX_REBUILD_STAGE_EVENT = "sand.box_rebuild_stage";
var BOX_REBUILD_ESCALATION_EVENT = "sand.box_rebuild_escalation";
var BOX_REBUILD_PENDING_STALL_EVENT = "sand.box_rebuild_pending_stall";
var BOX_MIGRATION_WATCH_EVENT = "sand.box_migration_watch";
var BOX_REACHABILITY_EVENT = "sand.box_reachability";
var BOX_DNS_DIAGNOSTIC_EVENT = "sand.box_dns_diagnostic";
var AGENTS_UNREACHABLE_EVENT = "sand.agents_unreachable";
var ACCESS_BLOCKED_EVENT = "sand.access_blocked";
var TRANSPORT_STREAM_DOWN_EVENT = "sand.transport.stream_down";
var DESKTOP_COORDINATOR_LIFECYCLE_EVENT = "sand.desktop.coordinator_lifecycle";
var RECOVERY_ACTION_EVENT = "sand.recovery_action";
var REPLICA_RESYNC_EVENT = "sand.replica.resync";
var RESYNC_COMPLETED_EVENT = "sand.resync.completed";
var SEND_JOURNAL_RESTORE_EVENT = "sand.send_journal.restore";
var VNC_SESSION_EVENT = "sand.vnc_session";
var VNC_LIVENESS_EVENT = "sand.vnc_liveness";
var VNC_ASSET_FAIL_EVENT = "sand.vnc_asset_fail";
var OPEN_COMPUTER_EVENT = "sand.open_computer";
var UPDATE_OUTCOME_EVENT = "sand.update.outcome";
var UPDATE_CHECK_EVENT = "sand.update.check";
var UPDATE_PROMPT_EVENT = "sand.update.prompt";
var UPDATE_APPLY_EVENT = "sand.update.apply";
var CLIENT_RESOURCE_EVENT = "sand.client_resource";
var RENDERER_UNHANDLED_EVENT = "sand.renderer_unhandled";
var RENDERER_BOUNDARY_CAUGHT_EVENT = "sand.renderer.boundary_caught";
var ENTRYPOINT_ERROR_EVENT = "sand.entrypoint_error";
var CLIENT_PERSISTENCE_EVENT = "sand.client_persistence";

// src/shared/observability/structured-log-transport.ts
var MAX_BUFFER_SIZE2 = 1e3;
var STRUCTURED_LOG_SUBMIT_DEADLINE_MS = 15e3;
var DEADLINE_EXPIRY_CODE = "deadline_exceeded";
function isDeadlineExpiry(error6) {
  return typeof error6 === "object" && error6 !== null && error6.code === DEADLINE_EXPIRY_CODE;
}
function createDropCounterId() {
  const bytes = new Uint8Array(16);
  globalThis.crypto.getRandomValues(bytes);
  let result = "";
  for (const byte of bytes) {
    result += byte.toString(16).padStart(2, "0");
  }
  return result;
}
function emptyDropCounters() {
  return {
    ship_failed: { observed: 0, acknowledgedThrough: 0 },
    overflow_evicted: { observed: 0, acknowledgedThrough: 0 },
    replay_expired: { observed: 0, acknowledgedThrough: 0 },
    backend_dropped: { observed: 0, acknowledgedThrough: 0 },
    account_rotated: { observed: 0, acknowledgedThrough: 0 }
  };
}
function cloneDropCounters(counters) {
  return {
    ship_failed: { ...counters.ship_failed },
    overflow_evicted: { ...counters.overflow_evicted },
    replay_expired: { ...counters.replay_expired },
    backend_dropped: { ...counters.backend_dropped },
    account_rotated: { ...counters.account_rotated }
  };
}
function isValidLogShipReceipt(response, requestSize) {
  return Number.isSafeInteger(response.logsProcessed) && response.logsProcessed >= 0 && Number.isSafeInteger(response.logsDropped) && response.logsDropped >= 0 && response.logsProcessed + response.logsDropped === requestSize;
}
function cleanStructuredLogMetadata(metadata) {
  const result = {};
  for (const [key, value] of Object.entries(metadata)) {
    if (value !== void 0 && value.length > 0) {
      result[key] = value;
    }
  }
  return result;
}
function toClientLogLevel(level) {
  switch (level) {
    case "debug":
      return ClientLogLevel.DEBUG;
    case "info":
      return ClientLogLevel.INFO;
    case "warn":
      return ClientLogLevel.WARN;
    case "error":
      return ClientLogLevel.ERROR;
  }
}
var StructuredLogTransport = class {
  constructor(options) {
    this.options = options;
    this.platformTags = cleanStructuredLogMetadata(options.platformTags);
    this.dropCounterId = options.initialCheckpoint?.counterId ?? createDropCounterId();
    this.dropCounters = options.initialCheckpoint ? cloneDropCounters(options.initialCheckpoint.counters) : emptyDropCounters();
    this.buffer = (options.initialCheckpoint?.records ?? []).slice(-MAX_BUFFER_SIZE2).map((record3) => ({
      ...record3,
      metadata: { ...record3.metadata }
    }));
    this.flushHeldForIdentity = options.holdForIdentity === true;
    if (options.holdForIdentity === true) {
      this.identityHoldHandle = options.identityHoldExpiry.arm(
        "structured-log-host-identity",
        () => this.releaseIdentityHold()
      );
    }
    this.ensurePolling();
  }
  options;
  platformTags;
  shipSchedule = new LogShipSchedule();
  dropCounterId;
  dropCounters;
  buffer = [];
  activeBatch = [];
  client;
  pollingHandle;
  identityHoldHandle;
  identityTags = {};
  isDisposed = false;
  deliveryGeneration = 0;
  requestAbortControllers = /* @__PURE__ */ new Set();
  flushHeldForIdentity;
  flushTickListener;
  flushSettledListener;
  flushChain = Promise.resolve(false);
  eagerFlushQueued = false;
  eagerDrainRequested = false;
  submitTimeoutStreakActive = false;
  setIdentityTags(tags) {
    this.identityTags = cleanStructuredLogMetadata(tags);
    this.releaseIdentityHold();
  }
  setFlushTickListener(listener) {
    this.flushTickListener = listener;
    if (listener !== void 0) {
      this.ensurePolling();
    } else if (this.options.disabled) {
      this.pollingHandle?.dispose();
      this.pollingHandle = void 0;
    }
  }
  setFlushSettledListener(listener) {
    this.flushSettledListener = listener;
  }
  enqueue(level, message, metadata, onSettled) {
    this.enqueueAt(level, message, metadata, Date.now(), onSettled);
  }
  enqueueAt(level, message, metadata, timestamp2, onSettled) {
    if (this.options.disabled || this.isDisposed) {
      onSettled?.("dropped");
      return;
    }
    this.buffer.push({
      level,
      message,
      metadata: {
        ...this.platformTags,
        ...cleanStructuredLogMetadata(metadata)
      },
      timestamp: timestamp2,
      ...onSettled !== void 0 ? { onSettled } : {}
    });
    this.dropBufferOverflow();
    if (level === "error") this.shipSchedule.shipNext();
    if (this.buffer.length >= LOG_SHIP_MAX_BATCH_ENTRIES) {
      this.eagerDrainRequested = true;
      this.queueEagerDrain();
    }
  }
  async shipConfirmed(level, message, metadata) {
    if (this.options.disabled) return true;
    if (this.isDisposed) return false;
    const generation = this.deliveryGeneration;
    const entry = this.buildLogEntry(
      level,
      message,
      {
        ...this.platformTags,
        ...cleanStructuredLogMetadata(metadata)
      },
      Date.now()
    );
    const result = await this.shipLogs([entry]);
    if (generation === this.deliveryGeneration) {
      this.recordSourceResult(result);
    }
    return result.delivered;
  }
  capturePending() {
    return [...this.activeBatch, ...this.buffer].map((record3) => ({
      ...record3,
      metadata: { ...record3.metadata }
    }));
  }
  captureCheckpoint() {
    return {
      counterId: this.dropCounterId,
      counters: cloneDropCounters(this.dropCounters),
      records: this.capturePending()
    };
  }
  recordDropped(reason, count) {
    this.recordDrop(reason, count);
  }
  clearPending() {
    this.deliveryGeneration += 1;
    for (const controller of this.requestAbortControllers) controller.abort();
    this.requestAbortControllers.clear();
    this.settle([...this.activeBatch, ...this.buffer], "dropped");
    this.activeBatch = [];
    this.buffer = [];
    this.eagerDrainRequested = false;
    this.client = void 0;
    this.dropCounterId = createDropCounterId();
    this.dropCounters = emptyDropCounters();
    this.flushChain = this.flushChain.then(
      () => false,
      () => false
    );
    return this.flushChain.then(() => void 0);
  }
  async flushNow() {
    if (this.isDisposed) {
      return this.pendingCount() === 0 && !this.hasPendingDrops();
    }
    return this.drain();
  }
  async dispose() {
    if (this.isDisposed) {
      return this.pendingCount() === 0 && !this.hasPendingDrops();
    }
    this.isDisposed = true;
    this.pollingHandle?.dispose();
    this.pollingHandle = void 0;
    this.flushHeldForIdentity = false;
    this.identityHoldHandle?.dispose();
    this.identityHoldHandle = void 0;
    const drained = await this.drain();
    if (!drained && this.options.retainUndeliveredOnDispose !== true) {
      const stranded = [...this.activeBatch, ...this.buffer];
      this.activeBatch = [];
      this.buffer = [];
      this.settle(stranded, "dropped");
    }
    return drained;
  }
  async drain() {
    while (this.pendingCount() > 0 || this.hasPendingDrops()) {
      const progressed = await this.flush();
      if (!progressed && (this.pendingCount() > 0 || this.hasPendingDrops())) {
        return false;
      }
    }
    return true;
  }
  pendingCount() {
    return this.activeBatch.length + this.buffer.length;
  }
  ensurePolling() {
    if (this.isDisposed || this.pollingHandle !== void 0 || this.options.disabled && this.flushTickListener === void 0) {
      return;
    }
    this.pollingHandle = this.options.polling.start(async () => {
      try {
        this.flushTickListener?.();
      } catch {
      }
      try {
        await this.flushIfDue(false);
      } catch (error6) {
        console.error("[structured-log-transport] flush tick failed:", error6);
      }
    });
  }
  releaseIdentityHold() {
    if (!this.flushHeldForIdentity) return;
    this.flushHeldForIdentity = false;
    this.identityHoldHandle?.dispose();
    this.identityHoldHandle = void 0;
    void this.flushIfDue(true);
  }
  async flushIfDue(eager) {
    if (this.buffer.length === 0 && !this.hasPendingDrops() || !this.shipSchedule.isDue(eager)) {
      return;
    }
    await this.flush();
    this.queueEagerDrain();
  }
  queueEagerDrain() {
    if (this.isDisposed || this.eagerFlushQueued || !this.eagerDrainRequested || this.flushHeldForIdentity || this.buffer.length === 0 || !this.shipSchedule.isDue(true)) {
      return;
    }
    this.eagerFlushQueued = true;
    void this.drainEager().finally(() => {
      this.eagerFlushQueued = false;
      this.queueEagerDrain();
    });
  }
  async drainEager() {
    while (!this.isDisposed && this.eagerDrainRequested && !this.flushHeldForIdentity && this.buffer.length > 0 && this.shipSchedule.isDue(true)) {
      await this.flush();
    }
    if (this.buffer.length === 0) {
      this.eagerDrainRequested = false;
    }
  }
  flush() {
    this.flushChain = this.flushChain.then(
      () => this.flushOnce(),
      () => this.flushOnce()
    );
    return this.flushChain;
  }
  async finishFlush(progressed) {
    await this.flushSettledListener?.();
    return progressed;
  }
  async flushOnce() {
    if (this.flushHeldForIdentity) return false;
    const generation = this.deliveryGeneration;
    if (this.buffer.length === 0) {
      const reportAttempt = await this.reportPendingDrops(generation);
      if (generation !== this.deliveryGeneration) {
        return this.finishFlush(true);
      }
      if (reportAttempt !== void 0) {
        this.shipSchedule.record(reportAttempt.result);
      }
      return this.finishFlush(reportAttempt?.acknowledged ?? false);
    }
    this.expireBufferedLogs();
    if (this.buffer.length === 0) {
      const reportAttempt = await this.reportPendingDrops(generation);
      if (generation !== this.deliveryGeneration) {
        return this.finishFlush(true);
      }
      if (reportAttempt !== void 0) {
        this.shipSchedule.record(reportAttempt.result);
      }
      return this.finishFlush(reportAttempt?.acknowledged ?? false);
    }
    const { batch, remaining } = takeLogShipBatch(this.buffer);
    this.buffer = [...remaining];
    this.activeBatch = batch;
    const logs = batch.map(
      (log8) => this.buildLogEntry(log8.level, log8.message, log8.metadata, log8.timestamp)
    );
    const result = await this.shipLogs(logs);
    if (generation !== this.deliveryGeneration) {
      this.activeBatch = [];
      return this.finishFlush(true);
    }
    if (!result.delivered) {
      this.buffer = [...batch, ...this.buffer];
      this.recordSourceResult(result);
      this.dropBufferOverflow();
      this.activeBatch = [];
      this.shipSchedule.record(result);
      return this.finishFlush(false);
    }
    this.activeBatch = [];
    this.settle(batch, "delivered");
    this.recordSourceResult(result);
    this.shipSchedule.record(result);
    await this.reportPendingDrops(generation);
    return this.finishFlush(true);
  }
  expireBufferedLogs() {
    const nowMs = Date.now();
    const expired = this.buffer.filter(
      (log8) => nowMs - log8.timestamp > STRUCTURED_LOG_REPLAY_MAX_AGE_MS
    );
    const fresh = this.buffer.filter(
      (log8) => nowMs - log8.timestamp <= STRUCTURED_LOG_REPLAY_MAX_AGE_MS
    );
    this.recordDrop("replay_expired", expired.length);
    this.settle(expired, "dropped");
    this.buffer = fresh;
  }
  recordDrop(reason, count) {
    if (count <= 0) return;
    const counter = this.dropCounters[reason];
    counter.observed += Math.min(count, Number.MAX_SAFE_INTEGER - counter.observed);
  }
  recordSourceResult(result) {
    if (!result.delivered) {
      this.recordDrop("ship_failed", 1);
      return;
    }
    this.recordDrop("backend_dropped", result.receipt?.logsDropped ?? 0);
  }
  hasPendingDrops() {
    return TELEMETRY_DROP_REASONS.some((reason) => {
      const counter = this.dropCounters[reason];
      return counter.observed > counter.acknowledgedThrough;
    });
  }
  snapshotPendingDrops() {
    const snapshot = [];
    for (const reason of TELEMETRY_DROP_REASONS) {
      const counter = this.dropCounters[reason];
      if (counter.observed > counter.acknowledgedThrough) {
        snapshot.push({ reason, through: counter.observed });
      }
    }
    return snapshot;
  }
  async reportPendingDrops(generation) {
    const snapshot = this.snapshotPendingDrops();
    if (snapshot.length === 0) return void 0;
    const timestampMs = Date.now();
    const reports = snapshot.map(
      ({ reason, through }) => this.buildLogEntry(
        "warn",
        TELEMETRY_DROPPED_EVENT,
        {
          ...this.platformTags,
          reason,
          unit: TELEMETRY_DROP_UNIT_BY_REASON[reason],
          count: String(through),
          counter_id: this.dropCounterId
        },
        timestampMs
      )
    );
    const result = await this.shipLogs(reports);
    if (generation !== this.deliveryGeneration) {
      return { result, acknowledged: true };
    }
    if (!result.delivered || result.receipt?.logsProcessed !== reports.length || result.receipt?.logsDropped !== 0) {
      return { result, acknowledged: false };
    }
    for (const { reason, through } of snapshot) {
      const counter = this.dropCounters[reason];
      counter.acknowledgedThrough = Math.max(counter.acknowledgedThrough, through);
    }
    return { result, acknowledged: true };
  }
  dropBufferOverflow() {
    let overflow = this.buffer.length - MAX_BUFFER_SIZE2;
    if (overflow <= 0) return;
    const evicted = [];
    this.buffer = this.buffer.filter((entry) => {
      if (overflow > 0 && (entry.message === HOST_LOG_EVENT || entry.message === BOX_LOG_EVENT)) {
        overflow -= 1;
        evicted.push(entry);
        return false;
      }
      return true;
    });
    evicted.push(...this.buffer.splice(0, overflow));
    this.recordDrop("overflow_evicted", evicted.length);
    this.settle(evicted, "dropped");
  }
  settle(logs, settlement) {
    for (const log8 of logs) {
      log8.onSettled?.(settlement);
    }
  }
  buildLogEntry(level, message, metadata, timestampMs) {
    return new ClientLogEntry({
      level: toClientLogLevel(level),
      message,
      metadata: { ...this.identityTags, ...metadata },
      timestamp: BigInt(timestampMs),
      key: this.options.key
    });
  }
  reportSubmitTimeout(error6, batchEntries) {
    if (!isDeadlineExpiry(error6)) {
      this.submitTimeoutStreakActive = false;
      return;
    }
    if (this.submitTimeoutStreakActive) return;
    this.submitTimeoutStreakActive = true;
    this.enqueue(
      "warn",
      TELEMETRY_SHIP_TIMEOUT_EVENT,
      sandErrorTags(SandError.logShipTimeout({ batchEntries }))
    );
  }
  async shipLogs(logs) {
    if (logs.length === 0) {
      return {
        delivered: true,
        receipt: { logsProcessed: 0, logsDropped: 0 }
      };
    }
    const controller = new AbortController();
    this.requestAbortControllers.add(controller);
    const client = this.client ?? (this.client = this.options.createClient());
    try {
      const response = await this.options.submitDeadline.run(
        (deadlineSignal) => client.submitLogs(new SubmitLogsRequest({ logs }), {
          signal: AbortSignal.any([deadlineSignal, controller.signal])
        })
      );
      this.submitTimeoutStreakActive = false;
      return {
        delivered: true,
        receipt: isValidLogShipReceipt(response, logs.length) ? {
          logsProcessed: response.logsProcessed,
          logsDropped: response.logsDropped
        } : void 0
      };
    } catch (error6) {
      if (this.client === client) this.client = void 0;
      this.reportSubmitTimeout(error6, logs.length);
      return { delivered: false, error: error6 };
    } finally {
      this.requestAbortControllers.delete(controller);
    }
  }
};

// src/electron-main/account/session-settlement-shipper.ts
init_session_funnel_telemetry();
var settlementShipDeadline = createDeadlinePolicy2({
  name: "cursor-auth-session-settlement-ship",
  timeoutMs: STRUCTURED_LOG_SUBMIT_DEADLINE_MS
});
function settlementReport(settlement) {
  if (settlement.kind === "signed_out") {
    return {
      phase: "signed_out",
      cause: settlement.cause,
      durable: settlement.durable
    };
  }
  return { phase: "keychain_unavailable" };
}
function createSessionSettlementShipper(options) {
  return (settlement) => {
    void shipSettlement(options, settlement).catch(options.onShipFailure);
  };
}
async function shipSettlement(options, settlement) {
  const { level, metadata } = sessionReportToTelemetry(settlementReport(settlement));
  const machineId = await options.getMachineId();
  const entry = new ClientLogEntry({
    level: toClientLogLevel(level),
    message: DESKTOP_SESSION_EVENT,
    metadata: {
      client: "sand",
      "client.type": "sand",
      "client.machine_id": machineId,
      client_version: getSandClientVersion(),
      app_version: true ? "0.18.0" : "unknown",
      arch: process.arch,
      platform: process.platform,
      ...cleanStructuredLogMetadata(metadata)
    },
    timestamp: BigInt(Date.now()),
    key: SAND_LOG_KEY
  });
  const client = createSandCursorBackendClient(AnalyticsService, {
    getAccessToken: async () => settlement.accessToken,
    getMachineId: options.getMachineId
  });
  await settlementShipDeadline.run(
    (signal) => client.submitLogs(new SubmitLogsRequest({ logs: [entry] }), { signal })
  );
}

// src/electron-main/main.cts
init_signin_funnel_telemetry();

// src/electron-main/application-menu.ts
var import_electron28 = require("electron");
function installApplicationMenu(options) {
  const isMac = process.platform === "darwin";
  const template = [];
  if (isMac) {
    template.push({
      label: import_electron28.app.name,
      submenu: [
        { label: `About ${import_electron28.app.name}`, click: () => options.emitOpenAbout() },
        { type: "separator" },
        { role: "services" },
        { type: "separator" },
        { role: "hide" },
        { role: "hideOthers" },
        { role: "unhide" },
        { type: "separator" },
        { role: "quit" }
      ]
    });
  }
  template.push({
    label: "File",
    submenu: [isMac ? { role: "close" } : { role: "quit" }]
  });
  template.push({ role: "editMenu" });
  const viewSubmenu = [
    {
      label: "Reload",
      accelerator: "CmdOrCtrl+R",
      click: () => options.applyWindowShortcut("reload")
    }
  ];
  if (options.canUseDevTools()) {
    viewSubmenu.push(
      { type: "separator" },
      {
        label: "Toggle Developer Tools",
        accelerator: isMac ? "Cmd+Alt+I" : "Ctrl+Shift+I",
        click: () => options.applyWindowShortcut("toggledevtools")
      }
    );
  }
  viewSubmenu.push(
    { type: "separator" },
    isMac ? { role: "togglefullscreen" } : {
      label: "Toggle Full Screen",
      accelerator: "F11",
      click: () => options.applyWindowShortcut("fullscreen")
    }
  );
  template.push({ label: "View", submenu: viewSubmenu });
  template.push({ role: "windowMenu" });
  template.push({
    role: "help",
    submenu: [
      {
        label: "Help Center",
        click: () => {
          void import_electron28.shell.openExternal("https://cursor.com/help");
        }
      },
      { type: "separator" },
      {
        label: "Send Feedback",
        click: () => options.emitOpenFeedback()
      }
    ]
  });
  import_electron28.Menu.setApplicationMenu(import_electron28.Menu.buildFromTemplate(template));
}

// src/electron-main/attachments/attachment-manager.ts
var import_node_fs18 = require("node:fs");
var import_node_path38 = require("node:path");
var import_electron29 = require("electron");
init_host_paths();
init_paths();
var STAGING_DIRNAME = "attachment-staging";
var ATTACHMENT_PREVIEW_BYTE_CAP = 25 * 1024 * 1024;
function getDesktopAttachmentStagingDir() {
  return (0, import_node_path38.join)(getSandRootDir(), STAGING_DIRNAME);
}
function isWithinDesktopAttachmentStaging(filePath) {
  if (typeof filePath !== "string" || filePath.length === 0) return false;
  return isPathWithin(getDesktopAttachmentStagingDir(), reanchorSandPath(filePath));
}
function readDesktopImageSize(buffer) {
  const portable = readWebpOrHeicDimensions(buffer);
  if (portable != null) return portable;
  try {
    const image2 = import_electron29.nativeImage.createFromBuffer(buffer);
    if (image2.isEmpty()) return null;
    const { width, height } = image2.getSize();
    if (width <= 0 || height <= 0) return null;
    return { width, height };
  } catch {
    return null;
  }
}
async function readDesktopImageAttachment(filePath) {
  const resolved = reanchorSandPath(filePath);
  const mime2 = servableImageMimeFromPath(resolved);
  if (mime2 == null) return null;
  try {
    const data = await import_node_fs18.promises.readFile(resolved);
    const size = readDesktopImageSize(data);
    return {
      dataUrl: `data:${mime2};base64,${data.toString("base64")}`,
      width: size?.width ?? null,
      height: size?.height ?? null
    };
  } catch {
    return null;
  }
}
async function resolveImageAttachment(filePath, readRemote) {
  const local = await readDesktopImageAttachment(filePath);
  if (local != null) return local;
  return await readRemote(filePath);
}

// src/electron-main/attachments/attachments.ts
var import_node_fs19 = require("node:fs");
var import_node_path39 = __toESM(require("node:path"), 1);
var import_electron30 = require("electron");

// src/shared/media/file-preview-kind.ts
var IMAGE_EXTENSIONS = new Set(
  Object.keys(IMAGE_MIME_FROM_EXTENSION).map((ext2) => ext2.slice(1))
);
var VIDEO_EXTENSIONS2 = new Set(
  Object.keys(VIDEO_MIME_FROM_EXTENSION).map((ext2) => ext2.slice(1))
);
var AUDIO_EXTENSIONS = new Set(
  Object.keys(AUDIO_MIME_FROM_EXTENSION).map((ext2) => ext2.slice(1))
);
var MARKDOWN_EXTENSIONS2 = /* @__PURE__ */ new Set(["md", "markdown", "mdx"]);
var JSON_EXTENSIONS = /* @__PURE__ */ new Set(["json"]);
var TABLE_EXTENSIONS = /* @__PURE__ */ new Set(["csv", "tsv", "xlsx", "xls"]);
function getFilePreviewKind(nameOrPath) {
  const ext2 = attachmentExtension(nameOrPath);
  if (ext2 == null) return "unknown";
  if (IMAGE_EXTENSIONS.has(ext2)) return "image";
  if (VIDEO_EXTENSIONS2.has(ext2)) return "video";
  if (AUDIO_EXTENSIONS.has(ext2)) return "audio";
  if (ext2 === "pdf") return "pdf";
  if (TABLE_EXTENSIONS.has(ext2)) return "table";
  if (JSON_EXTENSIONS.has(ext2)) return "json";
  if (MARKDOWN_EXTENSIONS2.has(ext2)) return "markdown";
  if (ext2 === "docx") return "docx";
  if (isTextPreviewableName(nameOrPath)) return "text";
  return "unknown";
}
function previewKindNeedsBytes(kind) {
  return kind === "pdf" || kind === "table" || kind === "docx" || kind === "text" || kind === "json" || kind === "markdown";
}

// src/electron-main/attachments/attachments.ts
init_paths();
function errorClassOf2(error6) {
  if (!(error6 instanceof Error)) return typeof error6;
  return error6.name.length > 0 ? error6.name : "Error";
}
var GATEWAY_READ_CHUNK_BYTES = 4 * 1024 * 1024;
function isSafeFilename(value) {
  if (typeof value !== "string") return false;
  if (value.length === 0 || value.length > 255) return false;
  if (value.includes("/") || value.includes("\\") || value.includes("\0")) {
    return false;
  }
  return true;
}
function normalizeAttachmentSource(source) {
  if (typeof source !== "string" || source.length === 0) return null;
  try {
    const url3 = new URL(source);
    if (url3.protocol !== "file:") return null;
    return posixPathFromFileUrl(source);
  } catch {
    return source;
  }
}
var LINK_PREVIEW_PHOTO_MAX_DIMENSION = 1280;
var LINK_PREVIEW_ICON_MAX_DIMENSION = 128;
function resizePreviewImage(dataUrl, target, encoding) {
  const source = import_electron30.nativeImage.createFromDataURL(dataUrl);
  if (source.isEmpty()) return null;
  const scaled = source.resize({ ...target, quality: "good" });
  if (scaled.isEmpty()) return null;
  return encoding === "jpeg" ? `data:image/jpeg;base64,${scaled.toJPEG(82).toString("base64")}` : `data:image/png;base64,${scaled.toPNG().toString("base64")}`;
}
function createAttachmentEdgePort(deps) {
  const { legs, getMainWindow, onEdgeFailure } = deps;
  const reportEdgeFailure = (leg, error6) => {
    onEdgeFailure({ leg, errorClass: errorClassOf2(error6) });
  };
  async function resolveAttachmentMedia(source) {
    const filePath = normalizeAttachmentSource(source);
    if (filePath == null) return null;
    if (deps.videoMimeFromPath(filePath) != null) {
      return {
        kind: "video",
        src: deps.buildMediaUrl(filePath),
        width: null,
        height: null
      };
    }
    if (deps.audioMimeFromPath(filePath) != null) {
      return { kind: "audio", src: deps.buildMediaUrl(filePath) };
    }
    if (deps.displayableImageMimeFromPath(filePath) == null) return null;
    let image2;
    try {
      image2 = await deps.resolveImage(
        filePath,
        (remotePath) => legs.readAttachmentImage({ path: remotePath })
      );
    } catch (error6) {
      reportEdgeFailure("resolve-media", error6);
      return null;
    }
    if (image2 == null) return null;
    return { kind: "image", ...image2 };
  }
  async function getLinkMetadataForActiveAgent(url3) {
    if (typeof url3 !== "string") return null;
    const metadata = await deps.fetchLinkMetadata({
      cacheDir: import_node_path39.default.join(import_electron30.app.getPath("userData"), "link-preview-cache"),
      url: url3
    });
    if (metadata == null) return null;
    return {
      ...metadata,
      imageDataUrl: deps.boundPreviewImage(
        metadata.imageDataUrl,
        { maxDimension: LINK_PREVIEW_PHOTO_MAX_DIMENSION, encoding: "jpeg" },
        resizePreviewImage
      ),
      faviconDataUrl: deps.boundPreviewImage(
        metadata.faviconDataUrl,
        { maxDimension: LINK_PREVIEW_ICON_MAX_DIMENSION, encoding: "png" },
        resizePreviewImage
      )
    };
  }
  async function readAttachmentTextForActiveAgent(source) {
    const filePath = normalizeAttachmentSource(source);
    if (filePath == null) return null;
    try {
      return await legs.readAttachmentText({ path: filePath });
    } catch (error6) {
      reportEdgeFailure("read-text", error6);
      return null;
    }
  }
  async function readAttachmentBytesForActiveAgent(source, maxBytes) {
    const filePath = normalizeAttachmentSource(source);
    if (filePath == null) return null;
    if (!previewKindNeedsBytes(getFilePreviewKind(filePath))) return null;
    const cap = typeof maxBytes === "number" && Number.isFinite(maxBytes) && maxBytes > 0 ? Math.min(Math.floor(maxBytes), deps.previewByteCap) : deps.previewByteCap;
    return await readBoxAttachmentBytes(filePath, cap);
  }
  async function readBoxAttachmentBytes(filePath, maxBytes) {
    let totalSize;
    try {
      const probe = await legs.readAttachmentChunk({
        path: filePath,
        offset: 0,
        length: 0
      });
      if (probe == null) return null;
      totalSize = probe.totalSize;
    } catch (error6) {
      reportEdgeFailure("read-bytes", error6);
      return null;
    }
    if (totalSize > maxBytes) return { kind: "too-large", size: totalSize };
    const buffer = Buffer.alloc(totalSize);
    let offset = 0;
    try {
      while (offset < totalSize) {
        const chunk = await legs.readAttachmentChunk({
          path: filePath,
          offset,
          length: GATEWAY_READ_CHUNK_BYTES
        });
        if (chunk == null) return null;
        const bytes = Buffer.from(chunk.bytesBase64, "base64");
        if (bytes.length === 0) break;
        bytes.copy(buffer, offset);
        offset += bytes.length;
      }
    } catch (error6) {
      reportEdgeFailure("read-bytes", error6);
      return null;
    }
    if (offset < totalSize) return null;
    return { kind: "bytes", bytes: new Uint8Array(buffer) };
  }
  async function stageAttachmentBytes(filename, bytes) {
    if (!isSafeFilename(filename)) return { ok: false, reason: "failed" };
    if (!(bytes instanceof Uint8Array)) return { ok: false, reason: "failed" };
    if (bytes.byteLength === 0) return { ok: false, reason: "empty" };
    if (bytes.byteLength > deps.byteLimitForName(filename)) {
      return { ok: false, reason: "too-large" };
    }
    try {
      const stagingDir = deps.getStagingDir();
      await import_node_fs19.promises.mkdir(stagingDir, { recursive: true });
      const stagedPath = import_node_path39.default.join(
        stagingDir,
        `${Date.now()}-${crypto.randomUUID()}${import_node_path39.default.extname(filename)}`
      );
      await import_node_fs19.promises.writeFile(stagedPath, bytes);
      return { ok: true, path: stagedPath };
    } catch (error6) {
      reportEdgeFailure("stage", error6);
      return { ok: false, reason: "failed" };
    }
  }
  async function commitStagedAttachment(stagedPath, filename) {
    if (typeof stagedPath !== "string" || stagedPath.length === 0) return null;
    if (!isSafeFilename(filename)) return null;
    if (!deps.isWithinStagingDir(stagedPath)) return null;
    let bytes;
    try {
      bytes = await import_node_fs19.promises.readFile(stagedPath);
    } catch (error6) {
      reportEdgeFailure("commit", error6);
      return null;
    }
    if (bytes.byteLength === 0) return null;
    try {
      const result = await legs.uploadAttachment({
        filename,
        bytesBase64: bytes.toString("base64")
      });
      return result.path;
    } catch (error6) {
      reportEdgeFailure("commit", error6);
      return null;
    }
  }
  async function discardStagedAttachment(stagedPath) {
    if (typeof stagedPath !== "string" || stagedPath.length === 0) return;
    if (!deps.isWithinStagingDir(stagedPath)) return;
    await import_node_fs19.promises.rm(stagedPath, { force: true }).catch((error6) => reportEdgeFailure("discard", error6));
  }
  async function promptDownloadPath(suggestedName, filePath) {
    const window2 = getMainWindow();
    const result = await import_electron30.dialog.showSaveDialog(window2 ?? new import_electron30.BrowserWindow({ show: false }), {
      defaultPath: deps.resolveDefaultDownloadPath({
        fileName: deps.resolveSuggestedDownloadName({
          suggestedName,
          sourcePath: filePath
        }),
        configuredDir: null,
        osDownloadsDir: import_electron30.app.getPath("downloads")
      })
    });
    if (result.canceled || result.filePath == null || result.filePath.length === 0) {
      return null;
    }
    return result.filePath;
  }
  async function streamBoxFileToDisk(args) {
    const { filePath, targetPath, totalSize } = args;
    let handle;
    try {
      handle = await import_node_fs19.promises.open(targetPath, "w");
    } catch (error6) {
      return { saved: false, errorClass: errorClassOf2(error6) };
    }
    let ok = false;
    let errorClass = "transfer-failed";
    try {
      let offset = 0;
      while (offset < totalSize) {
        const chunk = await legs.readAttachmentChunk({
          path: filePath,
          offset,
          length: GATEWAY_READ_CHUNK_BYTES
        });
        if (chunk == null) break;
        const buffer = Buffer.from(chunk.bytesBase64, "base64");
        if (buffer.length === 0) break;
        await handle.write(buffer, 0, buffer.length, offset);
        offset += buffer.length;
      }
      ok = offset >= totalSize;
    } catch (error6) {
      errorClass = errorClassOf2(error6);
      ok = false;
    } finally {
      await handle.close();
    }
    if (!ok) {
      try {
        await import_node_fs19.promises.rm(targetPath, { force: true });
      } catch (removalError) {
        if (errorClass === "transfer-failed") errorClass = errorClassOf2(removalError);
      }
      return { saved: false, errorClass };
    }
    return { saved: true };
  }
  async function reportAttachmentDownloadFailure() {
    const options = {
      type: "error",
      title: "Save File",
      message: "Couldn't save this file"
    };
    try {
      const window2 = getMainWindow();
      if (window2 != null) {
        await import_electron30.dialog.showMessageBox(window2, options);
      } else {
        await import_electron30.dialog.showMessageBox(options);
      }
    } catch (error6) {
      reportEdgeFailure("download", error6);
    }
  }
  async function failDownload(reason) {
    onEdgeFailure({ leg: "download", errorClass: reason });
    await reportAttachmentDownloadFailure();
    return false;
  }
  async function downloadAttachmentForActiveAgent(source, suggestedName) {
    const filePath = normalizeAttachmentSource(source);
    if (filePath == null) return await failDownload("invalid-source");
    let probe;
    try {
      probe = await legs.readAttachmentChunk({
        path: filePath,
        offset: 0,
        length: 0
      });
    } catch (error6) {
      return await failDownload(errorClassOf2(error6));
    }
    if (probe == null) return await failDownload("unavailable");
    try {
      const targetPath = await promptDownloadPath(suggestedName, filePath);
      if (targetPath == null) return false;
      const streamed = await streamBoxFileToDisk({
        filePath,
        targetPath,
        totalSize: probe.totalSize
      });
      if (!streamed.saved) return await failDownload(streamed.errorClass);
      return true;
    } catch (error6) {
      return await failDownload(errorClassOf2(error6));
    }
  }
  return {
    resolveMedia: (source) => resolveAttachmentMedia(source),
    readText: (path19) => readAttachmentTextForActiveAgent(path19),
    readBytes: (path19, maxBytes) => readAttachmentBytesForActiveAgent(path19, maxBytes),
    stageBytes: (filename, bytes) => stageAttachmentBytes(filename, bytes),
    download: (path19, suggestedName) => downloadAttachmentForActiveAgent(path19, suggestedName),
    commitStaged: async (rawPaths, rawFilenames) => {
      const paths = Array.isArray(rawPaths) ? rawPaths : [];
      const filenames = Array.isArray(rawFilenames) ? rawFilenames : [];
      const committed = [];
      for (let index = 0; index < paths.length; index += 1) {
        const result = await commitStagedAttachment(paths[index], filenames[index]);
        if (result == null) return null;
        committed.push(result);
      }
      return committed;
    },
    discardStaged: (path19) => discardStagedAttachment(path19),
    getLinkMetadata: (url3) => getLinkMetadataForActiveAgent(url3)
  };
}

// src/shared/gateway-reachability.ts
var CLOUD_AGENT_STORAGE_DISABLED = "CLOUD_AGENT_STORAGE_DISABLED";
var GATEWAY_NO_STORAGE_MESSAGE_MARKER = "sand box access blocked by privacy mode (no_storage)";
var GATEWAY_ACCESS_DENIED_MESSAGE_MARKER = "sand box access refused by backend access gate (access_denied)";
var SAND_BOX_BLOCKED = "SAND_BOX_BLOCKED";
var SAND_BOX_BLOCK_REASON_KEY = "sandBoxBlockReason";
var GATEWAY_BOX_BLOCKED_PREFIX = "sand box blocked by kill switch: ";
var UNIT_SEPARATOR_NEVER_IN_COPY = "";
function encodeSandBoxBlockedMessage(info2) {
  const fields = [info2.reason, info2.title, info2.detail].join(UNIT_SEPARATOR_NEVER_IN_COPY);
  return `${GATEWAY_BOX_BLOCKED_PREFIX}${fields}`;
}
var SAND_CLIENT_PAUSE_REASON = "SAND_CLIENT_PAUSE";
var SAND_CLIENT_PAUSE_BLOCKED_MESSAGE = encodeSandBoxBlockedMessage({
  reason: SAND_CLIENT_PAUSE_REASON,
  title: "",
  detail: ""
});

// src/electron-main/box/box-client-pause.ts
var SandClientPausedError = class extends Error {
  constructor() {
    super(SAND_CLIENT_PAUSE_BLOCKED_MESSAGE);
    this.name = "SandClientPausedError";
  }
};
var SAND_CLIENT_PAUSE_GATE = "sand_client_pause";
function createSandClientPauseControl(gates, coordinator, egress) {
  const isPaused = () => gates.checkFeatureGate(SAND_CLIENT_PAUSE_GATE);
  let coordinatorPaused = false;
  let egressDroppedForPause = false;
  let chain = Promise.resolve();
  const serializeAndConsumeRejection = (operation) => {
    const run = chain.then(operation);
    chain = Promise.allSettled([run]);
  };
  const sync = () => {
    const paused = isPaused();
    if (paused && !egressDroppedForPause) egress.dropObservedConnection();
    egressDroppedForPause = paused;
    serializeAndConsumeRejection(async () => {
      if (paused === coordinatorPaused) return;
      const confirmed = await coordinator.setGatewayPaused({ paused });
      coordinatorPaused = confirmed.paused;
    });
  };
  return {
    isPaused,
    guard: (base) => wrapRemoteHostConnectorWithClientPause(base, isPaused),
    noteGateMayHaveChanged: sync,
    reapplyAfterCoordinatorLaunch: () => {
      coordinatorPaused = false;
      sync();
    }
  };
}
function wrapRemoteHostConnectorWithClientPause(base, isPaused) {
  const { recreate, forceRecreate, issueLocalExecDaemonCredential } = base;
  const refuseWhilePaused = () => {
    if (isPaused()) throw new SandClientPausedError();
  };
  return {
    connect: async () => {
      refuseWhilePaused();
      return await base.connect();
    },
    ...recreate == null ? {} : {
      recreate: async (args) => {
        refuseWhilePaused();
        return await recreate.call(base, args);
      }
    },
    ...forceRecreate == null ? {} : {
      forceRecreate: async () => {
        refuseWhilePaused();
        return await forceRecreate.call(base);
      }
    },
    ...issueLocalExecDaemonCredential == null ? {} : {
      issueLocalExecDaemonCredential: async () => isPaused() ? void 0 : await issueLocalExecDaemonCredential.call(base)
    }
  };
}

