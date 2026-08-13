// ../packages/proto/dist/generated/aiserver/v1/grok_bot_connect.js
init_esm();
var GrokBotService = {
  typeName: "aiserver.v1.GrokBotService",
  methods: {
    /**
     * @generated from rpc aiserver.v1.GrokBotService.EnsureSandBox
     */
    ensureSandBox: {
      name: "EnsureSandBox",
      I: EnsureSandBoxRequest,
      O: EnsureSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.EnsureSandBoxWindow
     */
    ensureSandBoxWindow: {
      name: "EnsureSandBoxWindow",
      I: EnsureSandBoxWindowRequest,
      O: EnsureSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.RecreateSandBox
     */
    recreateSandBox: {
      name: "RecreateSandBox",
      I: RecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ForceRecreateSandBox
     */
    forceRecreateSandBox: {
      name: "ForceRecreateSandBox",
      I: ForceRecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminRecreateSandBox
     */
    adminRecreateSandBox: {
      name: "AdminRecreateSandBox",
      I: AdminRecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminForceRecreateSandBox
     */
    adminForceRecreateSandBox: {
      name: "AdminForceRecreateSandBox",
      I: AdminForceRecreateSandBoxRequest,
      O: RecreateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.PresignSandBoxStoreWrites
     */
    presignSandBoxStoreWrites: {
      name: "PresignSandBoxStoreWrites",
      I: PresignSandBoxStoreWritesRequest,
      O: PresignSandBoxStoreWritesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.CompleteSandBoxStoreMultipartWrites
     */
    completeSandBoxStoreMultipartWrites: {
      name: "CompleteSandBoxStoreMultipartWrites",
      I: CompleteSandBoxStoreMultipartWritesRequest,
      O: CompleteSandBoxStoreMultipartWritesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AbortSandBoxStoreMultipartWrites
     */
    abortSandBoxStoreMultipartWrites: {
      name: "AbortSandBoxStoreMultipartWrites",
      I: AbortSandBoxStoreMultipartWritesRequest,
      O: AbortSandBoxStoreMultipartWritesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.PresignSandBoxStoreReads
     */
    presignSandBoxStoreReads: {
      name: "PresignSandBoxStoreReads",
      I: PresignSandBoxStoreReadsRequest,
      O: PresignSandBoxStoreReadsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.StatSandBoxStoreObject
     */
    statSandBoxStoreObject: {
      name: "StatSandBoxStoreObject",
      I: StatSandBoxStoreObjectRequest,
      O: StatSandBoxStoreObjectResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListSandBoxStoreObjects
     */
    listSandBoxStoreObjects: {
      name: "ListSandBoxStoreObjects",
      I: ListSandBoxStoreObjectsRequest,
      O: ListSandBoxStoreObjectsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminGetSandBoxStoreStatus
     */
    adminGetSandBoxStoreStatus: {
      name: "AdminGetSandBoxStoreStatus",
      I: AdminSandBoxStoreStatusRequest,
      O: AdminSandBoxStoreStatusResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminUpdateSandBoxHost
     */
    adminUpdateSandBoxHost: {
      name: "AdminUpdateSandBoxHost",
      I: AdminUpdateSandBoxHostRequest,
      O: AdminUpdateSandBoxHostResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminGetSandBoxHostStatus
     */
    adminGetSandBoxHostStatus: {
      name: "AdminGetSandBoxHostStatus",
      I: AdminSandBoxHostStatusRequest,
      O: AdminSandBoxHostStatusResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminSnapshotSandBoxStore
     */
    adminSnapshotSandBoxStore: {
      name: "AdminSnapshotSandBoxStore",
      I: AdminSnapshotSandBoxStoreRequest,
      O: AdminSnapshotSandBoxStoreResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminHibernateSandBox
     */
    adminHibernateSandBox: {
      name: "AdminHibernateSandBox",
      I: AdminHibernateSandBoxRequest,
      O: AdminHibernateSandBoxResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminListSandAgents
     */
    adminListSandAgents: {
      name: "AdminListSandAgents",
      I: AdminListSandAgentsRequest,
      O: AdminListSandAgentsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminGetSandAgentTranscriptPage
     */
    adminGetSandAgentTranscriptPage: {
      name: "AdminGetSandAgentTranscriptPage",
      I: AdminGetSandAgentTranscriptPageRequest,
      O: AdminGetSandAgentTranscriptPageResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.WatchSandBoxMigration
     */
    watchSandBoxMigration: {
      name: "WatchSandBoxMigration",
      I: WatchSandBoxMigrationRequest,
      O: SandBoxMigrationEvent,
      kind: MethodKind.ServerStreaming
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.AdminWatchSandBoxMigration
     */
    adminWatchSandBoxMigration: {
      name: "AdminWatchSandBoxMigration",
      I: AdminWatchSandBoxMigrationRequest,
      O: SandBoxMigrationEvent,
      kind: MethodKind.ServerStreaming
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.GetSandBoxRunState
     */
    getSandBoxRunState: {
      name: "GetSandBoxRunState",
      I: GetSandBoxRunStateRequest,
      O: GetSandBoxRunStateResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListSandBoxes
     */
    listSandBoxes: {
      name: "ListSandBoxes",
      I: ListSandBoxesRequest,
      O: ListSandBoxesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.NotifySandAgentTurnFinished
     */
    notifySandAgentTurnFinished: {
      name: "NotifySandAgentTurnFinished",
      I: NotifySandAgentTurnFinishedRequest,
      O: NotifySandAgentTurnFinishedResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListSandSetupManifests
     */
    listSandSetupManifests: {
      name: "ListSandSetupManifests",
      I: ListSandSetupManifestsRequest,
      O: ListSandSetupManifestsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListTeamSandSetupManifests
     */
    listTeamSandSetupManifests: {
      name: "ListTeamSandSetupManifests",
      I: ListTeamSandSetupManifestsRequest,
      O: ListTeamSandSetupManifestsResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.SaveTeamSandSetupManifest
     */
    saveTeamSandSetupManifest: {
      name: "SaveTeamSandSetupManifest",
      I: SaveTeamSandSetupManifestRequest,
      O: SaveTeamSandSetupManifestResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.DeleteTeamSandSetupManifest
     */
    deleteTeamSandSetupManifest: {
      name: "DeleteTeamSandSetupManifest",
      I: DeleteTeamSandSetupManifestRequest,
      O: DeleteTeamSandSetupManifestResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.ListTeamMemberSandBoxes
     */
    listTeamMemberSandBoxes: {
      name: "ListTeamMemberSandBoxes",
      I: ListTeamMemberSandBoxesRequest,
      O: ListTeamMemberSandBoxesResponse,
      kind: MethodKind.Unary
    },
    /**
     * @generated from rpc aiserver.v1.GrokBotService.KillTeamMemberSandBox
     */
    killTeamMemberSandBox: {
      name: "KillTeamMemberSandBox",
      I: KillTeamMemberSandBoxRequest,
      O: KillTeamMemberSandBoxResponse,
      kind: MethodKind.Unary
    }
  }
};

// src/electron-main/box/box-host-connector.ts
init_utils_pb2();
init_esm15();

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

// src/shared/box-migration.ts
function parseSandBoxMigrationOperationId(value) {
  return typeof value === "string" && value.length > 0 ? { value } : null;
}
function isSameSandBoxMigrationOperation(left, right) {
  return left != null && right != null && left.value === right.value;
}

// src/electron-main/box/box-host-connector.ts
init_cursor_inference();

// src/electron-main/box/gateway-descriptor-cache.ts
var import_node_crypto13 = require("node:crypto");
var import_node_fs20 = require("node:fs");
var import_node_path40 = require("node:path");
init_esm15();
init_desktop_edge_failures();
var GATEWAY_DESCRIPTOR_MAX_AGE_MS = 7 * 24 * 60 * 60 * 1e3;
var PERSISTED_VERSION = 1;
function isRecord4(value) {
  return typeof value === "object" && value != null && !Array.isArray(value);
}
function isFileAbsent(error6) {
  return isRecord4(error6) && "code" in error6 && (error6.code === "ENOENT" || error6.code === "ENOTDIR");
}
function parseHeaders(value) {
  if (value === void 0) return void 0;
  if (!isRecord4(value)) return void 0;
  const entries = Object.entries(value);
  if (!entries.every(([, header]) => typeof header === "string")) return void 0;
  return Object.fromEntries(entries);
}
function parsePersistedGatewayConnection(value) {
  if (!isRecord4(value)) return null;
  if (typeof value.baseUrl !== "string" || value.baseUrl.length === 0) return null;
  if (value.token !== void 0 && typeof value.token !== "string") return null;
  const headers = parseHeaders(value.headers);
  if (value.headers !== void 0 && headers === void 0) return null;
  let vncProxy;
  if (value.vncProxy !== void 0) {
    if (!isRecord4(value.vncProxy)) return null;
    const { primaryUrl, forkBaseUrl, networkToken } = value.vncProxy;
    if (typeof primaryUrl !== "string" || typeof forkBaseUrl !== "string" || typeof networkToken !== "string") {
      return null;
    }
    vncProxy = { primaryUrl, forkBaseUrl, networkToken };
  }
  return {
    baseUrl: value.baseUrl,
    ...value.token === void 0 ? {} : { token: value.token },
    ...headers === void 0 ? {} : { headers },
    ...vncProxy === void 0 ? {} : { vncProxy }
  };
}
function createPersistedGatewayDescriptorStore(options) {
  const now = options.now ?? (() => Date.now());
  const maxAgeMs = options.maxAgeMs ?? GATEWAY_DESCRIPTOR_MAX_AGE_MS;
  let lastWrittenIdentity = null;
  let storageTurn = Promise.resolve();
  const takeTurn = async (operation) => {
    const turn = storageTurn.then(operation);
    storageTurn = turn.then(
      () => void 0,
      () => void 0
    );
    return turn;
  };
  return {
    async read(accountScope) {
      if (!options.codec.isAvailable()) return null;
      let raw;
      try {
        raw = await import_node_fs20.promises.readFile(options.filePath, "utf8");
      } catch (error6) {
        if (!isFileAbsent(error6)) reportDesktopEdgeFailure("gateway-descriptor", "read", error6);
        return null;
      }
      try {
        const parsed2 = JSON.parse(raw);
        if (!isRecord4(parsed2) || parsed2.version !== PERSISTED_VERSION) return null;
        if (parsed2.accountScope !== accountScope) return null;
        if (typeof parsed2.savedAtMs !== "number" || now() - parsed2.savedAtMs > maxAgeMs) {
          return null;
        }
        if (typeof parsed2.encrypted !== "string") return null;
        return parsePersistedGatewayConnection(JSON.parse(options.codec.decrypt(parsed2.encrypted)));
      } catch (error6) {
        reportDesktopEdgeFailure("gateway-descriptor", "decrypt", error6);
        return null;
      }
    },
    write(accountScope, connection) {
      if (!options.codec.isAvailable()) return Promise.resolve();
      return takeTurn(async () => {
        try {
          const payload = JSON.stringify({
            version: PERSISTED_VERSION,
            accountScope,
            savedAtMs: now(),
            encrypted: options.codec.encrypt(JSON.stringify(connection))
          });
          const plaintextWriteIdentity = JSON.stringify({ accountScope, connection });
          if (plaintextWriteIdentity === lastWrittenIdentity) return;
          await import_node_fs20.promises.mkdir((0, import_node_path40.dirname)(options.filePath), { recursive: true });
          const tempPath = `${options.filePath}.${process.pid}.${(0, import_node_crypto13.randomUUID)()}.tmp`;
          await import_node_fs20.promises.writeFile(tempPath, payload, { encoding: "utf8", mode: 384 });
          await import_node_fs20.promises.rename(tempPath, options.filePath);
          lastWrittenIdentity = plaintextWriteIdentity;
        } catch (error6) {
          reportDesktopEdgeFailure("gateway-descriptor", "write", error6);
        }
      });
    },
    clear() {
      return takeTurn(async () => {
        lastWrittenIdentity = null;
        try {
          await import_node_fs20.promises.rm(options.filePath, { force: true });
        } catch (error6) {
          reportDesktopEdgeFailure("gateway-descriptor", "clear", error6);
        }
      });
    }
  };
}
function isBrokerDenial(error6) {
  if (!(error6 instanceof ConnectError)) return false;
  if (error6.code === Code.PermissionDenied || error6.code === Code.Unauthenticated) return true;
  return error6.rawMessage.includes(GATEWAY_NO_STORAGE_MESSAGE_MARKER);
}
function createGatewayConnectFastPath(inner, deps) {
  let liveScope;
  let hasLiveConnection = false;
  let pendingRefresh = null;
  let pendingRefreshScope;
  const deniedScopes = /* @__PURE__ */ new Set();
  const reportedRefreshes = /* @__PURE__ */ new WeakSet();
  const resolveLive = () => {
    const scopeAtDispatch = deps.getAccountScope();
    return inner.connect().then(
      (connection) => {
        if (deps.getAccountScope() === scopeAtDispatch) {
          hasLiveConnection = true;
          liveScope = scopeAtDispatch;
          if (scopeAtDispatch !== void 0) {
            deniedScopes.delete(scopeAtDispatch);
            void deps.store.write(scopeAtDispatch, connection);
          }
        }
        return connection;
      },
      (error6) => {
        if (isBrokerDenial(error6) && scopeAtDispatch !== void 0 && deps.getAccountScope() === scopeAtDispatch) {
          deniedScopes.add(scopeAtDispatch);
          void deps.store.clear();
        }
        throw error6;
      }
    );
  };
  const startRefresh = (scope) => {
    if (pendingRefresh == null || pendingRefreshScope !== scope) {
      const refresh = resolveLive().then(
        (connection) => {
          if (pendingRefresh === refresh) pendingRefresh = null;
          return connection;
        },
        (error6) => {
          if (pendingRefresh === refresh) pendingRefresh = null;
          throw error6;
        }
      );
      pendingRefresh = refresh;
      pendingRefreshScope = scope;
    }
    return pendingRefresh;
  };
  return async () => {
    const scope = deps.getAccountScope();
    if (hasLiveConnection && liveScope === scope) return resolveLive();
    const cached3 = scope === void 0 || deniedScopes.has(scope) ? null : await deps.store.read(scope);
    const refresh = startRefresh(scope);
    if (cached3 == null) return refresh;
    if (!reportedRefreshes.has(refresh)) {
      reportedRefreshes.add(refresh);
      refresh.catch((error6) => {
        reportDesktopEdgeFailure("gateway-descriptor", "refresh", error6);
      });
    }
    return cached3;
  };
}

// src/electron-main/box/box-host-connector.ts
var SandBoxHostConnectError = class extends Error {
};
var SandComputerRecreateRefusedError = class extends Error {
};
var LOCAL_EXEC_DAEMON_CREDENTIAL_PATH = "/sand-box/local-exec-daemon-credential";
var NETWORK_TOKEN_HEADER = GATEWAY_NETWORK_TOKEN_HEADER;
var GATEWAY_URL_ENV = "SAND_HOST_GATEWAY_URL";
var GATEWAY_TOKEN_ENV = "SAND_HOST_GATEWAY_TOKEN";
var GATEWAY_NETWORK_TOKEN_ENV = "SAND_HOST_GATEWAY_NETWORK_TOKEN";
var AUTOMATION_FAILURE_HINT_HEADER = "x-automation-failure-hint";
var SAND_UPDATE_REQUIRED_HINT = "SAND_CLIENT_UPDATE_REQUIRED";
var RETRY_AFTER_HEADER = "retry-after";
var BOX_BLOCKED_FALLBACK_HOLD_MS = 6e4;
var BOX_BLOCKED_MAX_HOLD_MS = 15 * 6e4;
function parseRetryAfterMs(value) {
  if (value == null) return void 0;
  const seconds = Number(value);
  if (!Number.isFinite(seconds) || seconds <= 0) return void 0;
  return Math.min(seconds * 1e3, BOX_BLOCKED_MAX_HOLD_MS);
}
function readBlockedInfoOrEmpty(error6) {
  const details = error6.findDetails(ErrorDetails).at(0)?.details;
  return {
    reason: details?.additionalInfo[SAND_BOX_BLOCK_REASON_KEY] ?? "",
    title: details?.title ?? "",
    detail: details?.detail ?? ""
  };
}
function blockedError(info2, cause) {
  return new ConnectError(
    encodeSandBoxBlockedMessage(info2),
    cause?.code ?? Code.ResourceExhausted,
    cause?.metadata,
    void 0,
    cause
  );
}
var BrokeredHostConnector = class {
  // `client` is injectable so the mapping (response -> connection) can be tested
  // without a real backend; production builds it from the auth deps. `deps` is
  // retained so the daemon-credential issuance (a plain authed POST, not a
  // GrokBotService RPC) can reuse the same access-token resolver.
  constructor(deps, client, updateSink) {
    this.deps = deps;
    this.updateSink = updateSink;
    this.client = client ?? createSandCursorBackendClient(GrokBotService, deps);
  }
  deps;
  updateSink;
  client;
  blocked;
  async connect() {
    const held = this.blocked;
    if (held != null && Date.now() < held.untilMs) {
      throw blockedError(held.info);
    }
    let box;
    try {
      box = await this.client.ensureSandBox({});
    } catch (error6) {
      if (error6 instanceof ConnectError && error6.metadata.get(AUTOMATION_FAILURE_HINT_HEADER) === CLOUD_AGENT_STORAGE_DISABLED) {
        throw new ConnectError(
          GATEWAY_NO_STORAGE_MESSAGE_MARKER,
          error6.code,
          error6.metadata,
          void 0,
          error6
        );
      }
      if (error6 instanceof ConnectError && error6.metadata.get(AUTOMATION_FAILURE_HINT_HEADER) === SAND_BOX_BLOCKED) {
        const info2 = readBlockedInfoOrEmpty(error6);
        this.blocked = {
          info: info2,
          untilMs: Date.now() + (parseRetryAfterMs(error6.metadata.get(RETRY_AFTER_HEADER)) ?? BOX_BLOCKED_FALLBACK_HOLD_MS)
        };
        throw blockedError(info2, error6);
      }
      if (error6 instanceof ConnectError && error6.metadata.get(AUTOMATION_FAILURE_HINT_HEADER) === SAND_UPDATE_REQUIRED_HINT) {
        this.updateSink?.noteBackendUpdateRequirement(true);
      }
      if (error6 instanceof ConnectError && error6.metadata.get(AUTOMATION_FAILURE_HINT_HEADER) == null && (error6.code === Code.Unauthenticated || error6.code === Code.PermissionDenied)) {
        throw new ConnectError(
          GATEWAY_ACCESS_DENIED_MESSAGE_MARKER,
          error6.code,
          error6.metadata,
          void 0,
          error6
        );
      }
      throw error6;
    }
    this.blocked = void 0;
    this.updateSink?.noteBackendUpdateRequirement(false);
    if (box.gatewayUrl.length === 0) {
      throw new SandBoxHostConnectError(
        "Broker did not expose the in-box Sand gateway (gateway_url empty); the backend stamps it on every box \u2014 check the backend version/logs."
      );
    }
    return buildConnection(box.gatewayUrl, box.gatewayToken, box.networkToken, {
      primaryUrl: box.vncUrl,
      forkBaseUrl: box.forkVncBaseUrl
    });
  }
  // Reset/update the caller's shared box via the BACKEND-orchestrated recreate
  // (RecreateSandBox). The box is keyed by the authenticated caller, so this needs
  // no agent id. `preserveData` false = reset (clean wipe onto the newest image);
  // true = update (preserve the durable volume). Both store-backed modes may
  // still require the backend to reach the in-box gateway; forceRecreate is the
  // separate unreachable-box escape hatch. Throws an actionable error if the
  // backend declines or is unreachable, so the box is left intact.
  async recreate({
    preserveData,
    force = false
  }) {
    const result = await this.client.recreateSandBox({ preserveData, force });
    if (!result.started) {
      throw new SandComputerRecreateRefusedError(
        `Couldn't ${preserveData ? "update" : "reset"} the computer${result.reason.length > 0 ? ` (${result.reason})` : ""}. It is unchanged.`
      );
    }
    const operationId = parseSandBoxMigrationOperationId(result.operationId);
    if (operationId == null) {
      return { status: "started-untrackable" };
    }
    return { status: "started", operationId };
  }
  // Recover the caller's wedged box without touching the in-box gateway. The
  // backend derives the target from this user's session, keeps the durable store,
  // kills the current pod(s), and boots the latest image.
  async forceRecreate() {
    const result = await this.client.forceRecreateSandBox({});
    if (result.started) {
      const operationId = parseSandBoxMigrationOperationId(result.operationId);
      if (operationId == null) {
        return { status: "started-untrackable" };
      }
      return { status: "started", operationId };
    }
    return {
      status: "rejected",
      reason: `Couldn't reset the computer${result.reason.length > 0 ? ` (${result.reason})` : ""}. It is unchanged.`
    };
  }
  // Mint the standalone local-exec daemon's durable, box-bound credential for the
  // signed-in user and return it (plus the backend URL the daemon exchanges it
  // at) for handoff into the daemon's 0o600 credential descriptor. Authenticated
  // as the user (the same access token + Sand client headers the GrokBotService
  // client sends, so the backend resolves the SAME box tenant ensureSandBox
  // does). Returns undefined on any failure or for a non-in-box caller (409), so
  // a failed/absent handoff just means the daemon has no self-heal credential
  // this session (it still runs off the desktop-refreshed descriptor).
  async issueLocalExecDaemonCredential() {
    const backendUrl = getSandInferenceBackendUrl();
    let accessToken;
    try {
      accessToken = await this.deps.getAccessToken({ backendUrl });
    } catch {
      return void 0;
    }
    let response;
    try {
      response = await fetch(new URL(LOCAL_EXEC_DAEMON_CREDENTIAL_PATH, backendUrl).toString(), {
        method: "POST",
        headers: {
          authorization: `Bearer ${accessToken}`,
          "content-type": "application/json",
          ...getSandBackendClientHeaders(),
          "x-ghost-mode": "true"
        },
        body: "{}"
      });
    } catch {
      return void 0;
    }
    if (!response.ok) return void 0;
    let parsed2;
    try {
      parsed2 = await response.json();
    } catch {
      return void 0;
    }
    const credential = typeof parsed2.credential === "string" ? parsed2.credential : "";
    if (credential.length === 0) return void 0;
    const expiresAtMs = typeof parsed2.expiresAtMs === "number" ? parsed2.expiresAtMs : void 0;
    return { credential, backendUrl, expiresAtMs };
  }
};
var EnvDescriptorHostConnector = class {
  constructor(env = process.env) {
    this.env = env;
  }
  env;
  async connect() {
    const baseUrl = this.env[GATEWAY_URL_ENV]?.trim();
    if (baseUrl == null || baseUrl.length === 0) {
      throw new SandBoxHostConnectError(`${GATEWAY_URL_ENV} is not set`);
    }
    return buildConnection(
      baseUrl,
      this.env[GATEWAY_TOKEN_ENV]?.trim() ?? "",
      this.env[GATEWAY_NETWORK_TOKEN_ENV]?.trim() ?? ""
    );
  }
};
function buildConnection(baseUrl, token, networkToken, vncUrls) {
  const isPodProxied = networkToken.length > 0 && vncUrls != null && vncUrls.primaryUrl.length > 0 && vncUrls.forkBaseUrl.length > 0;
  return {
    baseUrl,
    token: token.length > 0 ? token : void 0,
    headers: networkToken.length > 0 ? { [NETWORK_TOKEN_HEADER]: networkToken } : void 0,
    vncProxy: isPodProxied ? {
      primaryUrl: vncUrls.primaryUrl,
      forkBaseUrl: vncUrls.forkBaseUrl,
      networkToken
    } : void 0
  };
}
function createRemoteHostConnector(deps, env = process.env, updateSink, descriptorFastPath) {
  if ((env[GATEWAY_URL_ENV]?.trim() ?? "").length > 0) {
    return new EnvDescriptorHostConnector(env);
  }
  const broker = new BrokeredHostConnector(deps, void 0, updateSink);
  if (descriptorFastPath == null) return broker;
  return {
    connect: createGatewayConnectFastPath(broker, descriptorFastPath),
    recreate: broker.recreate.bind(broker),
    forceRecreate: broker.forceRecreate.bind(broker),
    issueLocalExecDaemonCredential: broker.issueLocalExecDaemonCredential.bind(broker)
  };
}

// src/electron-main/box/box-migration-watcher.ts
init_esm15();
init_async();
init_cursor_inference();
var MIGRATION_PHASE_NAME = {
  [SandBoxMigrationPhase.BACKING_UP]: "backing-up",
  [SandBoxMigrationPhase.CREATING]: "creating",
  [SandBoxMigrationPhase.MOVING]: "moving",
  [SandBoxMigrationPhase.CLEANING_UP]: "cleaning-up",
  [SandBoxMigrationPhase.WIPING]: "wiping",
  [SandBoxMigrationPhase.DONE]: "done",
  [SandBoxMigrationPhase.FAILED]: "failed"
};
async function* streamSandBoxMigrationStatuses(client, signal, resume) {
  const stream3 = client.watchSandBoxMigration(
    { fromOffsetKey: resume?.fromOffsetKey ?? "", includeFinished: true },
    { signal }
  );
  for await (const event of stream3) {
    resume?.onOffsetKey(event.offsetKey);
    const name = MIGRATION_PHASE_NAME[event.phase];
    if (name !== void 0) {
      yield {
        operationId: parseSandBoxMigrationOperationId(event.operationId),
        status: name,
        detail: event.detail ?? ""
      };
    }
  }
}
function createSandMigrationWatcher(deps) {
  let client;
  let resumeOffsetKey = "";
  return async function* (signal) {
    client ??= createSandCursorBackendClient(GrokBotService, deps);
    const fromOffsetKey = resumeOffsetKey;
    let received = false;
    try {
      yield* streamSandBoxMigrationStatuses(client, signal, {
        fromOffsetKey,
        onOffsetKey: (offsetKey) => {
          received = true;
          if (offsetKey !== "") resumeOffsetKey = offsetKey;
        }
      });
    } catch (error6) {
      if (!received && fromOffsetKey !== "" && !signal.aborted) resumeOffsetKey = "";
      throw error6;
    }
  };
}
var MIGRATION_WATCH_RECONNECT_MS = 3e3;
var MIGRATION_WATCH_STALL_MS = 3e4;
var MIGRATION_WATCH_MAX_STALL_REATTACHES = 20;
function watchDropErrorClass(error6) {
  if (error6 instanceof ConnectError) return Code[error6.code];
  return error6 instanceof Error ? error6.name : typeof error6;
}
function createDelayStallWatchdog(idleMs) {
  return {
    name: "box-migration-stall",
    arm(onIdle) {
      let generation = 0;
      let disposed = false;
      const schedule = () => {
        const scheduledGeneration = ++generation;
        void delay2(idleMs).then(() => {
          if (disposed || scheduledGeneration !== generation) return;
          onIdle();
        });
      };
      schedule();
      return {
        kick() {
          if (!disposed) schedule();
        },
        dispose() {
          disposed = true;
          generation += 1;
        }
      };
    }
  };
}
function createSandBoxMigrationRelay(options) {
  const stallWatchdog = options.stallWatchdog ?? createDelayStallWatchdog(MIGRATION_WATCH_STALL_MS);
  let abort = null;
  let attempt = null;
  let lastUpdate = null;
  let lastTerminal = null;
  let watchdog = null;
  let remainingStallReattaches = 0;
  let owedOperationId = null;
  let consecutiveWatchFailures = 0;
  const disarmWatchdog = () => {
    watchdog?.dispose();
    watchdog = null;
    owedOperationId = null;
  };
  const armWatchdog = (operationId) => {
    remainingStallReattaches = MIGRATION_WATCH_MAX_STALL_REATTACHES;
    if (watchdog != null || abort == null) return;
    owedOperationId = operationId;
    watchdog = stallWatchdog.arm(() => {
      if (remainingStallReattaches <= 0) {
        options.onWatchTelemetry?.({
          phase: "watch_exhausted",
          consecutiveFailures: consecutiveWatchFailures
        });
        disarmWatchdog();
        return;
      }
      remainingStallReattaches -= 1;
      attempt?.abort();
      watchdog?.kick();
    });
  };
  const answersOwedOperation = (operationId) => owedOperationId == null || operationId != null && isSameSandBoxMigrationOperation(owedOperationId, operationId);
  const rememberTerminal = (event) => {
    if (event.phase === "done" || event.phase === "failed") {
      lastTerminal = event;
    } else if (lastTerminal != null && event.operationId != null && !isSameSandBoxMigrationOperation(lastTerminal.operationId, event.operationId)) {
      lastTerminal = null;
    }
  };
  return {
    start() {
      const watchMigration = options.watch;
      if (watchMigration == null || abort != null) return;
      const controller = new AbortController();
      abort = controller;
      void (async () => {
        while (!controller.signal.aborted) {
          const streamAttempt = new AbortController();
          attempt = streamAttempt;
          const abortAttempt = () => streamAttempt.abort();
          controller.signal.addEventListener("abort", abortAttempt, { once: true });
          try {
            for await (const update of watchMigration(streamAttempt.signal)) {
              if (consecutiveWatchFailures > 0) {
                consecutiveWatchFailures = 0;
                options.onWatchTelemetry?.({ phase: "attached", consecutiveFailures: 0 });
              }
              const event = {
                operationId: update.operationId,
                phase: update.status,
                detail: update.detail
              };
              lastUpdate = event;
              rememberTerminal(event);
              if (update.status === "done" || update.status === "failed") {
                if (answersOwedOperation(update.operationId)) {
                  disarmWatchdog();
                } else {
                  watchdog?.kick();
                }
              } else {
                armWatchdog(update.operationId);
                watchdog?.kick();
              }
              options.broadcast(event);
            }
          } catch (error6) {
            if (!controller.signal.aborted) {
              consecutiveWatchFailures += 1;
              options.onWatchTelemetry?.({
                phase: "dropped",
                errorClass: watchDropErrorClass(error6),
                consecutiveFailures: consecutiveWatchFailures
              });
            }
          } finally {
            controller.signal.removeEventListener("abort", abortAttempt);
            if (attempt === streamAttempt) attempt = null;
          }
          lastUpdate = null;
          if (controller.signal.aborted) break;
          await delay2(MIGRATION_WATCH_RECONNECT_MS, controller.signal);
        }
      })();
    },
    getStatus() {
      return lastUpdate ?? lastTerminal;
    },
    ingest(event) {
      lastUpdate = event;
      rememberTerminal(event);
      options.broadcast(event);
    },
    noteRecreateAccepted(operationId) {
      owedOperationId = operationId;
      armWatchdog(operationId);
    },
    dispose() {
      disarmWatchdog();
      abort?.abort();
      abort = null;
    }
  };
}

// src/electron-main/box/box-recreate-commands.ts
function createSandRecreateCommands(deps) {
  const noteIfStarted = (result) => {
    if (result.status !== "started" && result.status !== "started-untrackable") return;
    deps.noteRecreateAccepted(result.status === "started" ? result.operationId : null);
  };
  return {
    recreateComputer: async (args) => {
      if (deps.connector.recreate == null) return { status: "dev-fallback" };
      const result = await deps.connector.recreate(args);
      noteIfStarted(result);
      return result;
    },
    forceRecreateComputer: async () => {
      if (deps.connector.forceRecreate == null) {
        return {
          status: "rejected",
          reason: "Reset Grok Bot's Computer is unavailable without a backend connection."
        };
      }
      const result = await deps.connector.forceRecreate();
      noteIfStarted(result);
      return result;
    }
  };
}

// src/electron-main/box/box-visibility-sink.ts
function createBoxVisibilitySink(getUploader) {
  return {
    emit: (event, { durationMs, trigger, outcome, operationId, kind, surface }) => {
      const level = event === "setup" || outcome !== "ready" ? "warn" : "info";
      const metadata = {
        trigger,
        outcome,
        duration_ms: String(durationMs),
        operation_id: operationId,
        kind,
        surface
      };
      if (event === "setup") {
        getUploader()?.reportBoxSetupVisible(level, metadata);
      } else {
        getUploader()?.reportBoxRecreateVisible(level, metadata);
      }
    },
    emitRecreateHeartbeat: (payload) => {
      getUploader()?.reportBoxRecreateVisible(payload.isStalled ? "warn" : "info", {
        phase: "heartbeat",
        trigger: payload.trigger,
        elapsed_ms: String(payload.elapsedMs),
        stage: payload.stage,
        migration_phase: payload.migrationPhase,
        operation_id: payload.operationId
      });
    },
    emitRebuildStage: (payload) => {
      getUploader()?.reportBoxRebuildStage("info", {
        kind: payload.kind,
        from_stage: payload.fromStage,
        to_stage: payload.toStage,
        migration_phase: payload.migrationPhase,
        stage_elapsed_ms: String(payload.stageElapsedMs),
        operation_id: payload.operationId
      });
    }
  };
}

// src/electron-main/box/box-visibility-telemetry.ts
var BOX_RECREATE_STALLED_AFTER_MS = 6e5;
var SETUP_REBEGIN_DEDUPE_MS = 1e3;
var BOUNDED_TOKEN = /^[0-9A-Za-z._:|-]{1,128}$/;
function boundedToken(value) {
  return typeof value === "string" && BOUNDED_TOKEN.test(value) ? value : void 0;
}
function boundedSurface(value) {
  return value === "foreground" || value === "background" ? value : void 0;
}
function documentKeyOf(frame) {
  return `${frame.processId}:${frame.frameToken}`;
}
function installBoxVisibilityDocumentReset(contents, onDocumentGone) {
  contents.on("did-navigate", onDocumentGone);
  contents.on("render-process-gone", onDocumentGone);
  contents.on("destroyed", onDocumentGone);
}
function createBoxVisibilityReportHandler(tracker) {
  return ({ report, senderFrame, currentMainFrame }) => {
    if (typeof report !== "object" || report == null) return;
    const candidate = report;
    if (candidate.event !== "setup" && candidate.event !== "recreate") return;
    if (candidate.phase !== "begin" && candidate.phase !== "heartbeat" && candidate.phase !== "end" && candidate.phase !== "stage_transition") {
      return;
    }
    if (senderFrame == null || currentMainFrame == null) return;
    if (senderFrame.isDestroyed() || currentMainFrame.isDestroyed()) return;
    const documentKey = documentKeyOf(senderFrame);
    if (documentKey !== documentKeyOf(currentMainFrame)) return;
    tracker()?.handle(candidate, documentKey);
  };
}
var SandBoxVisibilityTracker = class {
  constructor(sink2, now = Date.now) {
    this.sink = sink2;
    this.now = now;
  }
  sink;
  now;
  open = /* @__PURE__ */ new Map();
  setupEnd = null;
  accountSlot;
  accountSlotSeen = false;
  noteAccountSlot(slot) {
    const accountChanged = this.accountSlotSeen && slot !== this.accountSlot;
    this.accountSlotSeen = true;
    this.accountSlot = slot;
    if (!accountChanged) return;
    const openSetup = this.open.get("setup");
    if (openSetup != null) {
      this.open.delete("setup");
      this.emit("setup", openSetup, "abandoned", openSetup.surface);
    }
    this.setupEnd = null;
  }
  // `documentKey` is derived by the admission gate from browser-owned frame
  // facts, never from the payload.
  handle(report, documentKey) {
    if (report.phase === "begin") {
      this.begin(report, documentKey);
    } else if (report.phase === "heartbeat") {
      this.heartbeat(report, documentKey);
    } else if (report.phase === "stage_transition") {
      this.stageTransition(report, documentKey);
    } else {
      this.end(report, documentKey);
    }
  }
  begin(report, documentKey) {
    if (report.event === "setup" && this.setupEnd != null) {
      const { documentKey: endedKey, atMs } = this.setupEnd;
      if (endedKey === documentKey && this.now() - atMs < SETUP_REBEGIN_DEDUPE_MS) return;
      this.setupEnd = null;
    }
    const open3 = this.open.get(report.event);
    if (open3 != null && open3.documentKey === documentKey) return;
    const operationId = boundedToken(report.operationId);
    const kind = boundedToken(report.kind);
    const surface = boundedSurface(report.surface);
    this.open.set(report.event, {
      trigger: report.trigger != null && report.trigger.length > 0 ? report.trigger : "unknown",
      startedAtMs: this.now(),
      documentKey,
      ...operationId === void 0 ? {} : { operationId },
      ...kind === void 0 ? {} : { kind },
      ...surface === void 0 ? {} : { surface }
    });
  }
  // A liveness ping for a cover that is still up. Purely observational: it never
  // opens, closes, or re-times a window, so a ping can never dismiss a cover.
  // Only a matching open window is answered — one that raced its own end edge has
  // nothing to measure — and the elapsed time comes from that window's original
  // begin on the same clock as the terminal duration. Setup covers deliberately
  // do not heartbeat; `sand.box_setup_visible` stays terminal-only.
  heartbeat(report, documentKey) {
    if (report.event !== "recreate") return;
    const window2 = this.open.get("recreate");
    if (window2 == null || window2.documentKey !== documentKey) return;
    const reportedSurface = boundedSurface(report.surface);
    if (reportedSurface !== void 0 && reportedSurface !== window2.surface) {
      this.open.set("recreate", { ...window2, surface: reportedSurface });
    }
    const elapsedMs = Math.max(0, this.now() - window2.startedAtMs);
    const stage = boundedToken(report.stage);
    const migrationPhase = boundedToken(report.migrationPhase);
    const operationId = boundedToken(report.operationId) ?? window2.operationId;
    this.sink.emitRecreateHeartbeat({
      elapsedMs,
      trigger: window2.trigger,
      isStalled: elapsedMs >= BOX_RECREATE_STALLED_AFTER_MS,
      ...stage === void 0 ? {} : { stage },
      ...migrationPhase === void 0 ? {} : { migrationPhase },
      ...operationId === void 0 ? {} : { operationId }
    });
  }
  // Stage progress rides only a live recreate window from the same document,
  // exactly like a heartbeat: a stray transition can never invent a cover.
  stageTransition(report, documentKey) {
    if (report.event !== "recreate") return;
    const window2 = this.open.get("recreate");
    if (window2 == null || window2.documentKey !== documentKey) return;
    const kind = boundedToken(report.kind);
    const toStage = boundedToken(report.stage);
    const stageElapsedMs = typeof report.stageElapsedMs === "number" && Number.isFinite(report.stageElapsedMs) && report.stageElapsedMs >= 0 ? Math.round(report.stageElapsedMs) : void 0;
    if (kind === void 0 || toStage === void 0 || stageElapsedMs === void 0) return;
    const fromStage = boundedToken(report.fromStage);
    const migrationPhase = boundedToken(report.migrationPhase);
    const operationId = boundedToken(report.operationId) ?? window2.operationId;
    this.sink.emitRebuildStage({
      kind,
      toStage,
      stageElapsedMs,
      ...fromStage === void 0 ? {} : { fromStage },
      ...migrationPhase === void 0 ? {} : { migrationPhase },
      ...operationId === void 0 ? {} : { operationId }
    });
  }
  end(report, documentKey) {
    const window2 = this.open.get(report.event);
    if (window2 == null || window2.documentKey !== documentKey) return;
    this.open.delete(report.event);
    this.emit(
      report.event,
      window2,
      report.outcome ?? "abandoned",
      boundedSurface(report.surface) ?? window2.surface
    );
  }
  /** A recreate/update cover is currently up (the host_restarting signal). */
  isRecreateCoverOpen() {
    return this.open.has("recreate");
  }
  // Emit an "abandoned" outcome for every still-open window and forget them.
  // Called whenever the observer goes away with a cover still up: the desktop is
  // quitting, or the renderer document that reported these windows is being torn
  // down. Both are the same fact — the cover stopped being visible to anyone —
  // and the duration is honest because this runs at the moment of teardown.
  abandonAll() {
    for (const [event, window2] of this.open) {
      this.emit(event, window2, "abandoned", window2.surface);
    }
    this.open.clear();
  }
  emit(event, window2, outcome, surface) {
    if (event === "setup") this.setupEnd = { documentKey: window2.documentKey, atMs: this.now() };
    this.sink.emit(event, {
      durationMs: Math.max(0, this.now() - window2.startedAtMs),
      trigger: window2.trigger,
      outcome,
      ...window2.operationId === void 0 ? {} : { operationId: window2.operationId },
      ...window2.kind === void 0 ? {} : { kind: window2.kind },
      ...surface === void 0 ? {} : { surface }
    });
  }
};

// src/shared/node/egress-tunnel/box-connection.ts
var EGRESS_TUNNEL_WS_PORT = 8790;
function deriveEgressTunnelWsUrl(baseUrl, podProxied) {
  let url3;
  try {
    url3 = new URL(baseUrl);
  } catch {
    return null;
  }
  if (podProxied) {
    const [firstLabel, ...rest] = url3.hostname.split(".");
    if (firstLabel == null || !/-\d+$/.test(firstLabel)) return null;
    url3.hostname = [firstLabel.replace(/-\d+$/, `-${EGRESS_TUNNEL_WS_PORT}`), ...rest].join(".");
  } else {
    url3.port = String(EGRESS_TUNNEL_WS_PORT);
  }
  url3.protocol = url3.protocol === "https:" || url3.protocol === "wss:" ? "wss:" : "ws:";
  url3.pathname = "/";
  url3.search = "";
  return url3.toString();
}
function boxConnectionToEgressConfig(info2) {
  if (info2.token == null || info2.token.length === 0) return null;
  const url3 = deriveEgressTunnelWsUrl(info2.baseUrl, info2.vncProxy != null);
  if (url3 == null) return null;
  return {
    url: url3,
    bearer: info2.token,
    ...info2.headers != null ? { headers: info2.headers } : {},
    allowPrivateTargets: false
  };
}

// src/shared/node/egress-tunnel/exit-client.ts
var import_promises14 = require("node:dns/promises");
var import_node_net2 = require("node:net");
init_scheduling();

