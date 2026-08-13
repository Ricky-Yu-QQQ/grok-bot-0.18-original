
const __mod=require('node:module');const __p=require('node:path');const __depsDir=__p.join(__dirname,'..','deps');process.env.NODE_PATH=__depsDir+(process.env.NODE_PATH?__p.delimiter+process.env.NODE_PATH:'');__mod.Module._initPaths();const __import_meta_url=require('node:url').pathToFileURL(__filename).href;
"use strict";

// dune/src/internal/rpc/contract.ts
function declareRpcContract(edge, ...events) {
  return { edge, hasEvents: events.length > 0 };
}

// dune/src/internal/rpc/edge.ts
var EDGE_UNKNOWN_METHOD = "edge/unknown-method";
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
function isEdgeReplyEnvelope(value) {
  if (typeof value !== "object" || value == null || !("ok" in value)) return false;
  return typeof value.ok === "boolean";
}
function methodChannel(edge, method) {
  return `sand-rpc:${edge}:m:${method}`;
}
function eventChannel(edge, event) {
  return `sand-rpc:${edge}:e:${event}`;
}
function bridgeEdge(contract, table, transport) {
  const bridge = {};
  const callMethod = async (method, payload) => {
    let reply;
    try {
      reply = await transport.invoke(methodChannel(contract.edge, method), payload);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new EdgeCallFailure({ code: EDGE_UNKNOWN_METHOD, detail });
    }
    if (!isEdgeReplyEnvelope(reply)) {
      throw new EdgeCallFailure({
        code: EDGE_HANDLER_FAILED,
        detail: "The edge replied outside its envelope."
      });
    }
    if (reply.ok) return reply.value;
    throw new EdgeCallFailure(reply.failure);
  };
  for (const [method, row] of Object.entries(table)) {
    bridge[method] = row.args === "none" ? () => callMethod(method, {}) : (args) => callMethod(method, args);
  }
  if (contract.hasEvents) {
    bridge.subscribe = (handlers) => {
      const unsubscribes = [];
      for (const [event, listener] of Object.entries(handlers)) {
        if (listener == null) continue;
        unsubscribes.push(
          transport.on(eventChannel(contract.edge, event), listener)
        );
      }
      return () => {
        for (const unsubscribe of unsubscribes) unsubscribe();
      };
    };
  }
  return bridge;
}

// src/electron-preload/preload.cts
var import_electron = require("electron");

// src/shared/persistence.ts
var CLIENT_PERSISTENCE_CHANNELS = {
  read: "sand:client-persistence-read",
  write: "sand:client-persistence-write",
  remove: "sand:client-persistence-remove",
  listKeys: "sand:client-persistence-list-keys",
  migrate: "sand:client-persistence-migrate"
};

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

// src/electron-preload/coordinator-port-bridge.ts
function createCoordinatorPortBroker(options) {
  let owner = null;
  return {
    bridge: {
      claim(consumer) {
        if (owner != null) return null;
        owner = consumer;
        return {
          request: () => {
            if (owner !== consumer) return;
            options.invokeRequest();
          },
          release: () => {
            if (owner !== consumer) return;
            owner = null;
          }
        };
      }
    },
    deliver(port) {
      owner?.onPort(port);
    }
  };
}
function wrapTransferredCoordinatorPort(port) {
  return {
    postMessage: (message) => {
      port.postMessage(message);
    },
    close: () => {
      port.close();
    },
    start: () => {
      port.start();
    },
    addEventListener: (type, listener) => {
      if (type === "message") {
        port.addEventListener("message", (event) => {
          listener({ data: event.data });
        });
        return;
      }
      port.addEventListener("close", () => {
        listener({});
      });
    }
  };
}

// src/electron-preload/preload.cts
var isDevRestartEnabled = process.env.SAND_RESTART_EXIT_CODE != null && process.env.SAND_RESTART_EXIT_CODE.length > 0;
var devRestart = isDevRestartEnabled ? async () => {
  await import_electron.ipcRenderer.invoke("sand:dev-restart");
} : void 0;
var attachProdBox = {
  async getStatus() {
    return await import_electron.ipcRenderer.invoke("sand:attach-prod-box-status");
  },
  async setEnabled(enabled, options) {
    return await import_electron.ipcRenderer.invoke("sand:attach-prod-box-set-enabled", {
      enabled,
      isRestartMainApp: options?.isRestartMainApp
    });
  }
};
var initialExperimentSnapshot = import_electron.ipcRenderer.sendSync(
  "sand:experiments-snapshot-sync"
);
var initialThemeState = import_electron.ipcRenderer.sendSync("sand:theme-get-sync");
var initialEgressTunnelEnabled = import_electron.ipcRenderer.sendSync("sand:egress-tunnel-get-sync") === true;
var initialWebauthnProxyEnabled = import_electron.ipcRenderer.sendSync("sand:webauthn-proxy-get-sync") === true;
var initialEgressTunnelStatus = import_electron.ipcRenderer.sendSync(
  "sand:egress-tunnel-status-get-sync"
);
var coordinatorPortBroker = createCoordinatorPortBroker({
  invokeRequest: () => {
    void import_electron.ipcRenderer.invoke("sand:coordinator-port-request");
  }
});
var mainEdgeTransport = {
  invoke: (channel, payload) => import_electron.ipcRenderer.invoke(channel, payload),
  on: (channel, listener) => {
    const wrapped = (_event, payload) => {
      listener(payload);
    };
    import_electron.ipcRenderer.on(channel, wrapped);
    return () => {
      import_electron.ipcRenderer.off(channel, wrapped);
    };
  }
};
var mainEdge = bridgeEdge(mainRpcContract, MAIN_METHOD_TABLE, mainEdgeTransport);
var desktop = {
  async resolveAttachmentMedia(url) {
    return await mainEdge.resolveAttachmentMedia({ source: url });
  },
  async readAttachmentText(path) {
    return await mainEdge.readAttachmentText({ path });
  },
  async readAttachmentBytes(path, maxBytes) {
    return await mainEdge.readAttachmentBytes({ path, maxBytes });
  },
  async downloadAttachment(path, suggestedName) {
    return await mainEdge.downloadAttachment({ path, suggestedName });
  },
  async getLinkMetadata(url) {
    return await mainEdge.getLinkMetadata({ url });
  },
  async openExternal(url) {
    await mainEdge.openExternal({ url });
  },
  async openCloudAgent(bcId) {
    await mainEdge.openCloudAgent({ bcId });
  },
  async stageAttachmentBytes(filename, bytes) {
    return await mainEdge.stageAttachmentBytes({ filename, bytes });
  },
  async commitStagedAttachments(paths, filenames) {
    return await mainEdge.commitStagedAttachments({ paths, filenames });
  },
  async discardStagedAttachment(path) {
    await mainEdge.discardStagedAttachment({ path });
  },
  mcp: {
    async list() {
      return await import_electron.ipcRenderer.invoke("sand:mcp-list");
    },
    async effectivePlugins() {
      return await import_electron.ipcRenderer.invoke("sand:mcp-effective-plugins");
    },
    async catalog() {
      return await import_electron.ipcRenderer.invoke("sand:mcp-catalog");
    },
    async teamPopularity() {
      return await import_electron.ipcRenderer.invoke("sand:mcp-team-popularity");
    },
    async pluginLogo(url) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-plugin-logo", { url });
    },
    async install(request) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-install", request);
    },
    async updatePluginInstall(request) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-update-plugin-install", request);
    },
    async remove(serverId) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-remove", { serverId });
    },
    async uninstallPlugin(pluginId) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-uninstall-plugin", { pluginId });
    },
    async authenticate(serverId, accountKey, trigger) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-auth", {
        serverId,
        ...accountKey != null ? { accountKey } : {},
        ...trigger != null ? { trigger } : {}
      });
    },
    async renameAccount(args) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-rename-account", args);
    },
    async removeAccount(args) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-remove-account", args);
    },
    async setCustomInstructions(args) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-set-instructions", args);
    },
    async listServerTools(serverId) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-list-server-tools", { serverId });
    },
    async toggleToolDisabled(args) {
      return await import_electron.ipcRenderer.invoke("sand:mcp-toggle-tool-disabled", args);
    },
    onAuthCompleted(listener) {
      const wrapped = (_event, payload) => {
        listener(payload);
      };
      import_electron.ipcRenderer.on("sand:mcp-auth-event", wrapped);
      return () => {
        import_electron.ipcRenderer.off("sand:mcp-auth-event", wrapped);
      };
    }
  },
  async forceGatewayReconnect() {
    await mainEdge.forceReconnectGateway();
  },
  async pickAvatarSource() {
    return await mainEdge.pickAvatarSource();
  },
  async pickAvatarFile() {
    return await mainEdge.pickAvatarFile();
  },
  async generateAgentAvatarImage(description) {
    return await mainEdge.generateAgentAvatarImage({ description });
  },
  onFocusAgent(listener) {
    return mainEdge.subscribe({ "focus-agent": listener });
  },
  onDeepLink(listener) {
    return mainEdge.subscribe({ "deep-link": listener });
  },
  async deepLinksReady() {
    await mainEdge.markDeepLinksReady();
  },
  async getBoxMigrationStatus() {
    return await mainEdge.getBoxMigrationStatus();
  },
  onBoxMigration(listener) {
    return mainEdge.subscribe({ "box-migration": listener });
  },
  onDevBoxRebuild(listener) {
    return mainEdge.subscribe({ "dev-box-rebuild": listener });
  },
  onOpenFeedback(listener) {
    return mainEdge.subscribe({ "open-feedback": () => listener() });
  },
  onOpenAbout(listener) {
    return mainEdge.subscribe({ "open-about": () => listener() });
  },
  async submitFeedback(payload) {
    return await mainEdge.submitFeedback(payload);
  },
  onWidgetGallery(listener) {
    const wrapped = (_event, payload) => {
      listener(payload);
    };
    import_electron.ipcRenderer.on("sand:dev-widget-gallery", wrapped);
    return () => {
      import_electron.ipcRenderer.off("sand:dev-widget-gallery", wrapped);
    };
  },
  onForceOnboarding(listener) {
    return mainEdge.subscribe({ "force-onboarding": () => listener() });
  },
  async transcribeAudio(audio, mimeType, language) {
    return await mainEdge.transcribeAudio({ audio, mimeType, language });
  },
  cursorAccount: {
    async getStatus() {
      return await mainEdge.getCursorAuthStatus();
    },
    async login() {
      return await mainEdge.loginCursor();
    },
    async cancelLogin() {
      return await mainEdge.cancelCursorLogin();
    },
    async logout() {
      return await mainEdge.logoutCursor();
    },
    async updateName(name) {
      return await mainEdge.updateCursorAccountName({ name });
    },
    async getAvatar() {
      return await mainEdge.getCursorAvatar();
    },
    async getWeeklyUsage() {
      return await mainEdge.getCursorWeeklyUsage();
    },
    async getUsageSummary() {
      return await mainEdge.getCursorUsageSummary();
    },
    async getPrReviewPreferences() {
      return await mainEdge.getCursorPrReviewPreferences();
    },
    async getPrivacyModeEnabled() {
      return await mainEdge.getCursorPrivacyModeEnabled();
    },
    async getSandAccess() {
      return await mainEdge.getSandAccess();
    },
    async getSandAccessFresh() {
      return await mainEdge.getSandAccessFresh();
    },
    async invokeDashboardAction(request) {
      return await mainEdge.invokeCursorDashboardAction(request);
    },
    async cancelTrial() {
      return await mainEdge.cancelCursorSandTrial();
    },
    onStatusChanged(listener) {
      return mainEdge.subscribe({ "cursor-auth-changed": listener });
    }
  },
  experiments: {
    initialSnapshot: initialExperimentSnapshot,
    async getSnapshot() {
      return await mainEdge.getExperimentsSnapshot();
    },
    async applyFeatureFlagOverride(command) {
      await mainEdge.applyFeatureFlagOverride({ command });
    },
    async refresh() {
      await mainEdge.refreshFeatureFlags();
    },
    async startRpcTraceWindow() {
      return await mainEdge.startRpcTraceWindow() === true;
    },
    onChanged(listener) {
      return mainEdge.subscribe({ "experiments-changed": listener });
    }
  },
  platform: process.platform,
  isDev: isDevRestartEnabled,
  async getWindowState() {
    return await mainEdge.getWindowState();
  },
  onWindowStateEvent(listener) {
    return mainEdge.subscribe({ "window-state": listener });
  },
  // Chromium restores a persisted per-origin zoom before the renderer runs, so the chrome reads it live.
  getZoomFactor() {
    return import_electron.webFrame.getZoomFactor();
  },
  onZoomFactorEvent(listener) {
    return mainEdge.subscribe({ "zoom-factor-changed": ({ factor }) => listener(factor) });
  },
  windowControls: {
    async minimize() {
      await mainEdge.minimizeWindow();
    },
    async toggleMaximize() {
      await mainEdge.toggleMaximizeWindow();
    },
    async close() {
      await mainEdge.closeWindow();
    },
    async setTitleBarOverlayTone(isOverlayTone) {
      await mainEdge.setTitleBarOverlayTone({ isOverlayTone });
    },
    async resizeWidth(deltaWidth) {
      return await mainEdge.resizeWindowWidth({ deltaWidth });
    }
  },
  foreverBox: {
    async forceRecreate() {
      return await mainEdge.forceRecreateComputer();
    },
    async update(id, force = false) {
      return await mainEdge.updateComputer({ id, force });
    },
    onVncUserPresence(listener) {
      return mainEdge.subscribe({ "vnc-user-presence": ({ isPresent }) => listener(isPresent) });
    },
    onDevBoxPullProgress(listener) {
      return mainEdge.subscribe({ "dev-box-pull-progress": listener });
    },
    egressTunnel: {
      initial: initialEgressTunnelEnabled,
      async get() {
        return await mainEdge.getEgressTunnelEnabled() === true;
      },
      async set(enabled) {
        return await mainEdge.setEgressTunnelEnabled({ enabled }) === true;
      },
      onChanged(listener) {
        return mainEdge.subscribe({
          "egress-tunnel-changed": (enabled) => {
            listener(enabled === true);
          }
        });
      },
      initialStatus: initialEgressTunnelStatus,
      async getStatus() {
        return await mainEdge.getEgressTunnelStatus();
      },
      onStatusChanged(listener) {
        return mainEdge.subscribe({ "egress-tunnel-status-changed": listener });
      }
    },
    webauthnProxy: {
      initial: initialWebauthnProxyEnabled,
      async get() {
        return await mainEdge.getWebauthnProxyEnabled() === true;
      },
      async set(enabled) {
        return await mainEdge.setWebauthnProxyEnabled({ enabled }) === true;
      },
      onChanged(listener) {
        return mainEdge.subscribe({
          "webauthn-proxy-changed": (enabled) => {
            listener(enabled === true);
          }
        });
      }
    }
  },
  onboarding: {
    async getSeen() {
      return await mainEdge.getOnboardingSeen();
    },
    async setSeen(seen) {
      await mainEdge.setOnboardingSeen({ seen });
    },
    onSkip(listener) {
      return mainEdge.subscribe({ "skip-onboarding": () => listener() });
    }
  },
  telemetry: {
    reportAgentLoad(report) {
      import_electron.ipcRenderer.send("sand:report-agent-load", report);
    },
    reportBoxVisibility(report) {
      import_electron.ipcRenderer.send("sand:report-box-visibility", report);
    },
    reportSendLatency(report) {
      import_electron.ipcRenderer.send("sand:report-send-latency", report);
    },
    reportHeapMetrics(report) {
      import_electron.ipcRenderer.send("sand:report-heap-metrics", report);
    },
    reportSendAck(report) {
      import_electron.ipcRenderer.send("sand:report-send-ack", report);
    },
    reportReactionAck(report) {
      import_electron.ipcRenderer.send("sand:report-reaction-ack", report);
    },
    reportRenderTtfr(report) {
      import_electron.ipcRenderer.send("sand:report-render-ttfr", report);
    },
    reportRenderStream(report) {
      import_electron.ipcRenderer.send("sand:report-render-stream", report);
    },
    reportAgentsUnreachable(report) {
      import_electron.ipcRenderer.send("sand:report-agents-unreachable", report);
    },
    reportAccessBlocked(report) {
      import_electron.ipcRenderer.send("sand:report-access-blocked", report);
    },
    reportRecoveryAction(report) {
      import_electron.ipcRenderer.send("sand:report-recovery-action", report);
    },
    reportRebuildLifecycle(report) {
      import_electron.ipcRenderer.send("sand:report-rebuild-lifecycle", report);
    },
    reportReconciliation(report) {
      import_electron.ipcRenderer.send("sand:report-reconciliation", report);
    },
    reportVncSession(report) {
      import_electron.ipcRenderer.send("sand:report-vnc-session", report);
    },
    reportVncLiveness(report) {
      import_electron.ipcRenderer.send("sand:report-vnc-liveness", report);
    },
    reportOpenComputer(report) {
      import_electron.ipcRenderer.send("sand:report-open-computer", report);
    },
    reportUpdatePrompt(report) {
      import_electron.ipcRenderer.send("sand:report-update-prompt", report);
    },
    reportSigninGate(report) {
      import_electron.ipcRenderer.send("sand:report-signin-gate", report);
    },
    reportOnboardingStep(report) {
      import_electron.ipcRenderer.send("sand:report-onboarding-step", report);
    },
    reportClientFailure(report) {
      import_electron.ipcRenderer.send("sand:report-client-failure", report);
    },
    noteSentryConversation(report) {
      import_electron.ipcRenderer.send("sand:sentry-conversation", report);
    }
  },
  timeZone: {
    async get() {
      return await mainEdge.getTimeZone();
    },
    async setOverride(timeZone) {
      return await mainEdge.setTimeZoneOverride({ timeZone });
    }
  },
  autoReviewInstructions: {
    async get() {
      return await mainEdge.getAutoReviewInstructions();
    },
    async set(instructions) {
      return await mainEdge.setAutoReviewInstructions({ instructions });
    }
  },
  localToolPermission: {
    async get() {
      return await mainEdge.getLocalToolPermission();
    },
    async set(permission) {
      return await mainEdge.setLocalToolPermission({ permission });
    },
    async ceiling() {
      return await mainEdge.getLocalToolPermissionCeiling();
    },
    async recordApproval(approvalId, action, target) {
      await mainEdge.recordLocalToolApproval({
        approvalId,
        action,
        target
      });
    },
    async clearApprovals() {
      await mainEdge.clearLocalToolApprovals();
    }
  },
  theme: {
    initial: initialThemeState,
    async get() {
      return await mainEdge.getThemeState();
    },
    async set(preference) {
      return await mainEdge.setThemePreference({ preference });
    },
    onChanged(listener) {
      return mainEdge.subscribe({ "theme-changed": listener });
    }
  },
  secrets: {
    async list() {
      return await import_electron.ipcRenderer.invoke("sand:secrets-list");
    },
    async reveal(key) {
      return await import_electron.ipcRenderer.invoke("sand:secrets-reveal", { key });
    },
    async upsert(entries) {
      return await import_electron.ipcRenderer.invoke("sand:secrets-upsert", { entries });
    },
    async remove(keys) {
      return await import_electron.ipcRenderer.invoke("sand:secrets-delete", { keys });
    }
  },
  agent: {
    // null = never written, [] = an intentional clear; a transport rejection must never read as empty.
    async getPinnedAgents() {
      return await mainEdge.getHostPinnedAgents();
    },
    async setPinnedAgents(pinnedAgentIds) {
      return await mainEdge.setHostPinnedAgents({ pinnedAgentIds });
    },
    async getSidebarSections() {
      return await mainEdge.getHostSidebarSections();
    },
    async setSidebarSections(sections) {
      return await mainEdge.setHostSidebarSections({ sections });
    },
    async getDefaultModel() {
      return await mainEdge.getAgentDefaultModel();
    },
    async setDefaultModel(model) {
      return await mainEdge.setAgentDefaultModel({ model });
    },
    async getComputerUseModel() {
      return await mainEdge.getComputerUseModel();
    },
    async setComputerUseModel(model) {
      return await mainEdge.setComputerUseModel({ model });
    },
    async getAvailableModels() {
      return await mainEdge.getAvailableModels();
    },
    clientPersistence: {
      async read(key) {
        return await import_electron.ipcRenderer.invoke(CLIENT_PERSISTENCE_CHANNELS.read, { key });
      },
      async write(key, value) {
        await import_electron.ipcRenderer.invoke(CLIENT_PERSISTENCE_CHANNELS.write, { key, value });
      },
      async remove(key) {
        await import_electron.ipcRenderer.invoke(CLIENT_PERSISTENCE_CHANNELS.remove, { key });
      },
      async listKeys(prefix) {
        return await import_electron.ipcRenderer.invoke(CLIENT_PERSISTENCE_CHANNELS.listKeys, { prefix });
      },
      async migrateFromLocalStorage(entries) {
        return await import_electron.ipcRenderer.invoke(CLIENT_PERSISTENCE_CHANNELS.migrate, { entries });
      }
    }
  },
  update: {
    async getStatus() {
      return await mainEdge.getUpdateStatus();
    },
    async check() {
      return await mainEdge.checkForUpdates();
    },
    async setTrack(track) {
      return await mainEdge.setUpdateTrack({ track });
    },
    async quitAndInstall() {
      await mainEdge.quitAndInstallUpdate();
    },
    async setAutoUpdateWhenIdleOptIn(enabled) {
      return await mainEdge.setAutoUpdateWhenIdleOptIn({ enabled });
    },
    onStatusEvent(listener) {
      return mainEdge.subscribe({ "update-status": listener });
    }
  },
  ...devRestart == null ? {} : { devRestart },
  attachProdBox
};
var coordinatorPort = coordinatorPortBroker.bridge;
import_electron.contextBridge.exposeInMainWorld("desktop", desktop);
import_electron.contextBridge.exposeInMainWorld("coordinatorPort", coordinatorPort);
import_electron.ipcRenderer.on("sand:coordinator-port", (event) => {
  const port = event.ports[0];
  if (port == null) return;
  coordinatorPortBroker.deliver(wrapTransferredCoordinatorPort(port));
});