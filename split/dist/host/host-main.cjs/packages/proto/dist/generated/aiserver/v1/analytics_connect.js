// ../packages/proto/dist/generated/aiserver/v1/analytics_connect.js
init_esm();
var AnalyticsService = {
  typeName: "aiserver.v1.AnalyticsService",
  methods: {
    /**
     * Tracks multiple user application events while respecting privacy mode
     *
     * @generated from rpc aiserver.v1.AnalyticsService.TrackEvents
     */
    trackEvents: {
      name: "TrackEvents",
      I: TrackEventsRequest,
      O: TrackEventsResponse,
      kind: MethodKind.Unary
    },
    /**
     * Batch endpoint for tracking events with user and anonymous identifiers
     *
     * @generated from rpc aiserver.v1.AnalyticsService.Batch
     */
    batch: {
      name: "Batch",
      I: BatchRequest,
      O: BatchResponse,
      kind: MethodKind.Unary
    },
    /**
     * get statsig config for client
     *
     * @generated from rpc aiserver.v1.AnalyticsService.BootstrapStatsig
     */
    bootstrapStatsig: {
      name: "BootstrapStatsig",
      I: BootstrapStatsigRequest,
      O: BootstrapStatsigResponse,
      kind: MethodKind.Unary
    },
    /**
     * Evaluate the first startup window routing decision before the renderer exists.
     *
     * @generated from rpc aiserver.v1.AnalyticsService.GetFirstWindowStatsigDecision
     */
    getFirstWindowStatsigDecision: {
      name: "GetFirstWindowStatsigDecision",
      I: GetFirstWindowStatsigDecisionRequest,
      O: GetFirstWindowStatsigDecisionResponse,
      kind: MethodKind.Unary
    },
    /**
     * Submit structured logs from client
     *
     * @generated from rpc aiserver.v1.AnalyticsService.SubmitLogs
     */
    submitLogs: {
      name: "SubmitLogs",
      I: SubmitLogsRequest,
      O: SubmitLogsResponse,
      kind: MethodKind.Unary
    },
    /**
     * Ingest conversation transcript for server-side summarization
     *
     * @generated from rpc aiserver.v1.AnalyticsService.IngestConversation
     */
    ingestConversation: {
      name: "IngestConversation",
      I: IngestConversationRequest,
      O: IngestConversationResponse,
      kind: MethodKind.Unary
    },
    /**
     * Upload diagnostic issue trace data keyed by a caller-chosen token
     *
     * @generated from rpc aiserver.v1.AnalyticsService.UploadIssueTrace
     */
    uploadIssueTrace: {
      name: "UploadIssueTrace",
      I: UploadIssueTraceRequest,
      O: UploadIssueTraceResponse,
      kind: MethodKind.Unary
    },
    /**
     * Download all issue trace payloads for a given token as a zip archive
     *
     * @generated from rpc aiserver.v1.AnalyticsService.DownloadIssueTraces
     */
    downloadIssueTraces: {
      name: "DownloadIssueTraces",
      I: DownloadIssueTracesRequest,
      O: DownloadIssueTracesResponse,
      kind: MethodKind.Unary
    }
  }
};

// src/shared/errors/registry.ts
var SAND_ERROR_DEFINITIONS = {
  "SAND-E0001": {
    name: "unregistered",
    domain: "registry",
    retryable: false,
    summary: "A value that is not a registered SandError reached the emit boundary and was reclassified; the original code and payload never ship.",
    payload: [],
    seededFrom: "sandErrorTags emit-boundary validation in registry.ts"
  },
  "SAND-E0101": {
    name: "gatewayRefused",
    domain: "transport",
    retryable: true,
    summary: "Gateway connection refused: nothing accepted the desktop-to-box connect.",
    payload: ["errno"],
    seededFrom: "classifyGatewayFetchFailure `refused` in gateway-reachability.ts"
  },
  "SAND-E0102": {
    name: "gatewayTimeout",
    domain: "transport",
    retryable: true,
    summary: "Gateway attempt timed out: the deadline fired with no reply.",
    payload: ["errno"],
    seededFrom: "classifyGatewayFetchFailure `timeout` in gateway-reachability.ts"
  },
  "SAND-E0103": {
    name: "gatewayHttp5xx",
    domain: "transport",
    retryable: true,
    summary: "Gateway replied 5xx: the pod proxy routed but the gateway or host errored.",
    payload: ["httpStatus"],
    seededFrom: "outcomeForHttpStatus `http_5xx` in gateway-reachability.ts"
  },
  "SAND-E0104": {
    name: "gatewayDns",
    domain: "transport",
    retryable: true,
    summary: "Gateway host name did not resolve.",
    payload: ["errno"],
    seededFrom: "classifyGatewayFetchFailure `dns` in gateway-reachability.ts"
  },
  "SAND-E0105": {
    name: "gatewayNetwork",
    domain: "transport",
    retryable: true,
    summary: "Gateway transport failed on a live-but-broken route.",
    payload: ["errno"],
    seededFrom: "classifyGatewayFetchFailure `network` in gateway-reachability.ts"
  },
  "SAND-E0106": {
    name: "backendHttpStatus",
    domain: "transport",
    retryable: true,
    summary: "Cursor backend replied with a non-ok HTTP status.",
    payload: ["httpStatus"],
    seededFrom: "classifyDeliveryError BackendStatusError in sand-automation-fire-consumer.ts"
  },
  "SAND-E0107": {
    name: "backendUnreachable",
    domain: "transport",
    retryable: true,
    summary: "Cursor backend was unreachable over the transport.",
    payload: ["errno"],
    seededFrom: "classifyDeliveryError errno branch in sand-automation-fire-consumer.ts"
  },
  "SAND-E0108": {
    name: "backendDeliveryFailed",
    domain: "transport",
    retryable: true,
    summary: "Backend delivery attempt failed outside the status and errno shapes; the caller retries with backoff.",
    payload: [],
    seededFrom: "classifyDeliveryError fallback in sand-automation-fire-consumer.ts"
  },
  "SAND-E0109": {
    name: "logShipTimeout",
    domain: "transport",
    retryable: true,
    summary: "A structured-log submitLogs attempt hit the transport submit deadline; the batch requeues and redelivers.",
    payload: ["batchEntries"],
    seededFrom: "isDeadlineExpiry in structured-log-transport.ts shipLogs"
  },
  "SAND-E0110": {
    name: "streamStalled",
    domain: "transport",
    retryable: true,
    summary: "Established gateway event stream went silent past the stall watchdog and was torn down; the loop reconnects.",
    payload: [],
    seededFrom: "stallWatchdog downReason `stall-timeout` in gateway-client.ts"
  },
  "SAND-E0111": {
    name: "localExecNoProviders",
    domain: "transport",
    retryable: true,
    summary: "Local-machine action refused: no desktop is registered on the reverse local-exec channel.",
    payload: [],
    seededFrom: "requireProvider providers.size === 0 in local-exec-bridge.ts"
  },
  "SAND-E0112": {
    name: "localExecProvidersStale",
    domain: "transport",
    retryable: true,
    summary: "Local-machine action refused: desktops are registered on the reverse local-exec channel but none heartbeated inside the liveness window.",
    payload: [],
    seededFrom: "requireProvider live-resolve miss in local-exec-bridge.ts"
  },
  "SAND-E0113": {
    name: "localExecComputerUnknown",
    domain: "transport",
    retryable: true,
    summary: "Local-machine action refused: the addressed computer matches no registered desktop connection.",
    payload: [],
    seededFrom: "requireProvider unknown-computerId branch in local-exec-bridge.ts"
  },
  "SAND-E0201": {
    name: "boxAccessDenied",
    domain: "auth",
    retryable: false,
    summary: "Backend refused box access for a NO_STORAGE (privacy-mode) account.",
    payload: [],
    seededFrom: "GATEWAY_NO_STORAGE_MESSAGE_MARKER `no_storage` in gateway-reachability.ts"
  },
  "SAND-E0202": {
    name: "gatewayAccessDenied",
    domain: "auth",
    retryable: false,
    summary: "Gateway attempt was refused by an auth/entitlement gate (401/403); a retry cannot fix it.",
    payload: ["httpStatus"],
    seededFrom: "outcomeForHttpStatus `access_denied` in gateway-reachability.ts"
  },
  "SAND-E0203": {
    name: "connectorAuthStartRefused",
    domain: "auth",
    retryable: false,
    summary: "Connector OAuth flow could not start: the connector cannot mint a sign-in link in its current state.",
    payload: ["reason"],
    seededFrom: "authenticateServer refusal branches in mcp-auth-watch-lifecycle.ts"
  },
  "SAND-E0204": {
    name: "connectorAuthStartFailed",
    domain: "auth",
    retryable: true,
    summary: "Connector OAuth flow failed to start: the backend OAuth status probe failed.",
    payload: ["reason"],
    seededFrom: "checkAuthStatus throw in mcp-auth-watch-lifecycle.ts authenticateServer"
  },
  "SAND-E0205": {
    name: "connectorOauthCallbackFailed",
    domain: "auth",
    retryable: true,
    summary: "Connector OAuth callback did not complete: the provider redirected an error or no code, or the backend rejected the exchange.",
    payload: ["reason"],
    seededFrom: "loopback handleRequest failure branches in mcp-oauth-loopback.ts"
  },
  "SAND-E0206": {
    name: "connectorAuthAbandoned",
    domain: "auth",
    retryable: true,
    summary: "Connector OAuth flow expired: the started flow's token never landed within the watch window.",
    payload: [],
    seededFrom: "pollPendingAuthWatch expiry in mcp-auth-watch-lifecycle.ts"
  },
  "SAND-E0207": {
    name: "webauthnNoProvider",
    domain: "auth",
    retryable: true,
    summary: "WebAuthn proxy ceremony refused: no desktop is registered on the reverse WebAuthn channel.",
    payload: [],
    seededFrom: "selectProvider empty registry in webauthn-proxy-bridge.ts"
  },
  "SAND-E0208": {
    name: "webauthnProviderStale",
    domain: "auth",
    retryable: true,
    summary: "WebAuthn proxy ceremony refused: desktops are registered but none heartbeated inside the liveness window.",
    payload: [],
    seededFrom: "selectProvider live-resolve miss in webauthn-proxy-bridge.ts"
  },
  "SAND-E0209": {
    name: "webauthnCeremonyTimedOut",
    domain: "auth",
    retryable: true,
    summary: "WebAuthn proxy ceremony timed out: the desktop never settled it inside the ceremony deadline.",
    payload: [],
    seededFrom: "DeadlineExceededError branch in webauthn-proxy-bridge.ts requestCeremony"
  },
  "SAND-E0210": {
    name: "webauthnConsentDeclined",
    domain: "auth",
    retryable: false,
    summary: "WebAuthn proxy ceremony declined by the user at the desktop consent prompt.",
    payload: [],
    seededFrom: "consent decline branch in node-agent-coordinator/webauthn/provider.ts"
  },
  "SAND-E0211": {
    name: "webauthnSignFailed",
    domain: "auth",
    retryable: true,
    summary: "WebAuthn proxy signing leg failed on the desktop: the signer reported a DOMException instead of an assertion.",
    payload: ["domError", "signErrorClass"],
    seededFrom: "signer error frames in node-agent-coordinator/webauthn/provider.ts"
  },
  "SAND-E0212": {
    name: "webauthnDesktopFailed",
    domain: "auth",
    retryable: true,
    summary: "WebAuthn proxy ceremony failed on the desktop outside the declined and signing shapes, or an older desktop reported no stage attribution.",
    payload: ["domError", "signErrorClass"],
    seededFrom: "unattributed error settlement in webauthn-proxy-bridge.ts"
  },
  "SAND-E0213": {
    name: "webauthnDispatchFailed",
    domain: "auth",
    retryable: true,
    summary: "WebAuthn proxy ceremony dispatch failed: the selected desktop's request stream refused the ceremony write.",
    payload: [],
    seededFrom: "provider.send throw in webauthn-proxy-bridge.ts requestCeremony"
  },
  "SAND-E0214": {
    name: "sessionRefreshHttpStatus",
    domain: "auth",
    retryable: true,
    summary: "Cursor session token refresh got a non-ok HTTP status; the session is kept and a later refresh may succeed.",
    payload: ["httpStatus"],
    seededFrom: "non-ok /oauth/token response in cursor-auth.ts runRefreshAccessToken"
  },
  "SAND-E0215": {
    name: "sessionRefreshNetwork",
    domain: "auth",
    retryable: true,
    summary: "Cursor session token refresh failed on the transport before any backend verdict; the session is kept.",
    payload: ["errno"],
    seededFrom: "fetch throw in cursor-auth.ts runRefreshAccessToken"
  },
  "SAND-E0216": {
    name: "sessionRefreshBadPayload",
    domain: "auth",
    retryable: true,
    summary: "Cursor session token refresh returned an ok status without a usable token payload; the session is kept.",
    payload: [],
    seededFrom: "unreadable body / empty access_token branches in cursor-auth.ts runRefreshAccessToken"
  },
  "SAND-E0217": {
    name: "sessionRefreshRejected",
    domain: "auth",
    retryable: false,
    summary: "Cursor session refresh was terminally rejected (backend shouldLogout verdict or an unparseable token response) with no rotation-race rescue; the user was signed out.",
    payload: [],
    seededFrom: "shouldLogout / parse-failure sign-out in cursor-auth.ts runRefreshAccessToken"
  },
  "SAND-E0218": {
    name: "sessionPolicyRefused",
    domain: "auth",
    retryable: false,
    summary: "Cursor session refresh was refused by the device's MDM sign-in policy; the user was signed out.",
    payload: [],
    seededFrom: "MDM policy verdict in cursor-auth.ts runRefreshAccessToken"
  },
  "SAND-E0219": {
    name: "sessionSecretsUnavailable",
    domain: "auth",
    retryable: false,
    summary: "OS secure storage is unavailable, so the signed-in session's Cursor tokens are held in memory only and will not survive a restart.",
    payload: [],
    seededFrom: "noteSecretsUnavailableSession in cursor-auth.ts storeAuthentication callers"
  },
  "SAND-E0301": {
    name: "bootStageStalled",
    domain: "rebuild",
    retryable: true,
    summary: "Box rebuild stalled before completing a boot stage.",
    payload: ["stage"],
    seededFrom: "SAND_BOX_BOOT_STAGES in host/ports/telemetry.ts"
  },
  "SAND-E0302": {
    name: "hostLifecycleStalled",
    domain: "rebuild",
    retryable: true,
    summary: "In-box host startup stalled inside a lifecycle phase.",
    payload: [],
    seededFrom: "HostLifecycleProgress watchdog in host-lifecycle-progress.ts"
  },
  "SAND-E0303": {
    name: "hostLifecycleFailed",
    domain: "rebuild",
    retryable: true,
    summary: "In-box host startup failed inside a lifecycle phase.",
    payload: [],
    seededFrom: "HostLifecycleProgress.fail in host-lifecycle-progress.ts"
  },
  "SAND-E0304": {
    name: "boxImageCheckTimedOut",
    domain: "rebuild",
    retryable: true,
    summary: "Box image-update check hit its deadline before the backend answered.",
    payload: [],
    seededFrom: "DeadlineExceededError branch in forever-box-service.ts"
  },
  "SAND-E0305": {
    name: "boxImageCheckFailed",
    domain: "rebuild",
    retryable: true,
    summary: "Box image-update check failed before its deadline.",
    payload: [],
    seededFrom: "Image-check catch fallback in forever-box-service.ts"
  },
  "SAND-E0401": {
    name: "providerOverloaded",
    domain: "agent",
    retryable: true,
    summary: "Model provider is overloaded (capacity or rate limit).",
    payload: ["connectCode"],
    seededFrom: "isProviderCapacityError in transient-stream-error.ts"
  },
  "SAND-E0402": {
    name: "firstTokenStall",
    domain: "agent",
    retryable: true,
    summary: "Model provider streamed nothing within the first-token deadline.",
    payload: [],
    seededFrom: "isFirstTokenStallError in transient-stream-error.ts"
  },
  "SAND-E0403": {
    name: "streamReset",
    domain: "agent",
    retryable: true,
    summary: "Turn stream dropped on a transient transport reset.",
    payload: ["connectCode", "errno"],
    seededFrom: "isTransientStreamError in transient-stream-error.ts"
  },
  "SAND-E0404": {
    name: "contextWindowOverflow",
    domain: "agent",
    retryable: false,
    summary: "Turn hit a context-window overflow dead end a retry would repeat.",
    payload: [],
    seededFrom: "isContextOverflowDeadEnd in transient-stream-error.ts"
  },
  "SAND-E0405": {
    name: "backendRejected",
    domain: "agent",
    retryable: false,
    summary: "Backend rejected the turn with a terminal structured error.",
    payload: ["connectCode"],
    seededFrom: "isRetryableProviderError false + findBackendConnectError in turn-runtime.ts"
  },
  "SAND-E0406": {
    name: "turnRetryable",
    domain: "agent",
    retryable: true,
    summary: "Turn failed retryably outside every more specific shape.",
    payload: ["connectCode"],
    seededFrom: "isRetryableProviderError true in turn-runtime.ts"
  },
  "SAND-E0407": {
    name: "agentUnclassified",
    domain: "agent",
    retryable: false,
    summary: "Agent-path operation failed outside every classified shape.",
    payload: [],
    seededFrom: "classifyAgentError fallback in turn-runtime.ts"
  },
  "SAND-E0408": {
    name: "backendCapacityDeferred",
    domain: "agent",
    retryable: true,
    summary: "Backend deferred the turn at capacity with a server-paced retry-after; the runner sleeps the paced delay and retries.",
    payload: ["connectCode", "retryAfterMs"],
    seededFrom: "isProviderCapacityError + serverRetryAfterMsFromError in classifyAgentError (turn-runtime.ts)"
  },
  "SAND-E0409": {
    name: "memorySynthesisInvalidOutput",
    domain: "agent",
    retryable: false,
    summary: "Memory synthesis produced an invalid proposal: unparseable output, an unknown evidence citation, or a change the memory state rejected.",
    payload: [],
    seededFrom: "MemorySynthesisAttemptError invalid-output + applySynthesis invalid in memory-synthesis-service.ts"
  },
  "SAND-E0410": {
    name: "memorySynthesisRejected",
    domain: "agent",
    retryable: false,
    summary: "Memory synthesis verification did not approve the proposed changes.",
    payload: [],
    seededFrom: "MemorySynthesisAttemptError rejected in memory-synthesis-service.ts"
  },
  "SAND-E0411": {
    name: "memorySynthesisStale",
    domain: "agent",
    retryable: true,
    summary: "Memory files changed under a synthesis run; the pending evidence re-queues against the fresh state.",
    payload: [],
    seededFrom: "applySynthesis stale in memory-synthesis-service.ts"
  },
  "SAND-E0412": {
    name: "memorySynthesisEvidenceDropped",
    domain: "agent",
    retryable: false,
    summary: "Pending synthesis evidence was shed by a capacity cap before any run consumed it.",
    payload: [],
    seededFrom: "recordTurn overflow shedding in memory-synthesis-service.ts"
  },
  "SAND-E0413": {
    name: "memorySynthesisFailed",
    domain: "agent",
    retryable: true,
    summary: "Memory synthesis run failed outside the classified shapes (inference transport or deadline).",
    payload: [],
    seededFrom: "runAgent catch fallback in memory-synthesis-service.ts"
  },
  "SAND-E0414": {
    name: "conversationTooLarge",
    domain: "agent",
    retryable: false,
    summary: "Turn refused at the conversation-size hard cap: the live conversation tree is over the limit and GC could not shrink it, so the refusal repeats until GC succeeds or the user starts a new conversation.",
    payload: [],
    seededFrom: "SandConversationTooLargeError turn gate in conversation-size-limits.ts"
  },
  "SAND-E0501": {
    name: "updateFeedFetchFailed",
    domain: "update",
    retryable: true,
    summary: "Update-feed fetch threw before any HTTP status arrived (network, DNS, or TLS transport).",
    payload: [],
    seededFrom: "classifyUpdateCheckError `fetch_throw` in update-telemetry.ts"
  },
  "SAND-E0502": {
    name: "updateFeedHttpStatus",
    domain: "update",
    retryable: true,
    summary: "Update server replied with a non-ok HTTP status.",
    payload: ["httpStatus"],
    seededFrom: "classifyUpdateCheckError `http_non_ok` in update-telemetry.ts"
  },
  "SAND-E0503": {
    name: "updateFeedMalformed",
    domain: "update",
    retryable: false,
    summary: "Update server's response body failed the feed schema.",
    payload: [],
    seededFrom: "classifyUpdateCheckError `malformed_body` in update-telemetry.ts"
  },
  "SAND-E0504": {
    name: "updateCheckAborted",
    domain: "update",
    retryable: true,
    summary: "Update check aborted before a result (dispose, track change, or gate change); the next scheduled check retries.",
    payload: [],
    seededFrom: "checkForUpdates abort closure in sand-update-service.ts"
  },
  "SAND-E0505": {
    name: "updateDisabledByEnv",
    domain: "update",
    retryable: false,
    summary: "Updater is inert: updates disabled by environment override.",
    payload: [],
    seededFrom: "computeUpdateDisabledReason `disabled-by-env` in update-gate.ts"
  },
  "SAND-E0506": {
    name: "updateDisabledLabBuild",
    domain: "update",
    retryable: false,
    summary: "Updater is inert: a Sand Lab one-off build outside every track never self-updates.",
    payload: [],
    seededFrom: "computeUpdateDisabledReason `lab-build` in update-gate.ts"
  },
  "SAND-E0507": {
    name: "updateDisabledNotPackaged",
    domain: "update",
    retryable: false,
    summary: "Updater is inert: an unpackaged development run has nothing to update.",
    payload: [],
    seededFrom: "computeUpdateDisabledReason `not-packaged` in update-gate.ts"
  },
  "SAND-E0508": {
    name: "updateDisabledUnsupportedPlatform",
    domain: "update",
    retryable: false,
    summary: "Updater is inert: the platform has no supported update path.",
    payload: [],
    seededFrom: "computeUpdateDisabledReason `unsupported-platform` in update-gate.ts"
  },
  "SAND-E0509": {
    name: "updateStagedNotAdopted",
    domain: "update",
    retryable: true,
    summary: "A Squirrel-staged desktop build was not the one running on the next launch: ShipIt did not swap it in (an apply failure, or an unclean termination that skipped the swap). The updater re-stages on its next check.",
    payload: [],
    seededFrom: "decideUpdateApplySettlement staged/squirrel branch in apply-marker.ts"
  },
  "SAND-E0510": {
    name: "updateApplyIncomplete",
    domain: "update",
    retryable: true,
    summary: "An explicit restart-to-update was requested but the next launch still ran the old build: the handoff (ShipIt swap, or the parked Windows installer) never completed.",
    payload: [],
    seededFrom: "decideUpdateApplySettlement requested/spawned branches in apply-marker.ts"
  },
  "SAND-E0511": {
    name: "updateInstallerSpawnFailed",
    domain: "update",
    retryable: true,
    summary: "The parked Windows installer failed to spawn as the app quit for restart-to-update; the user relaunches into the old build.",
    payload: ["errno"],
    seededFrom: "installOnQuit spawn-error callback recorded by applyStagedOnQuit"
  },
  "SAND-E0512": {
    name: "updateAutoRelaunchFailed",
    domain: "update",
    retryable: false,
    summary: "The update applied but the post-install auto-relaunch never brought Sand back; the confirm arrived late, from a manual launch (SAND-1269).",
    payload: [],
    seededFrom: "decideUpdateApplySettlement confirmed_late branch in apply-marker.ts"
  },
  "SAND-E0601": {
    name: "desktopStartupFailed",
    domain: "desktop",
    retryable: false,
    summary: "Desktop bootstrap threw before the app finished starting; the payload names the phase that was in progress.",
    payload: ["phase"],
    seededFrom: "app.whenReady bootstrap catch in electron-main/main.cts"
  },
  "SAND-E0602": {
    name: "desktopStartupStuck",
    domain: "desktop",
    retryable: true,
    summary: "Desktop bootstrap sat in one phase past the stuck watchdog without finishing, failing, or quitting.",
    payload: ["phase"],
    seededFrom: "desktop-startup-telemetry.ts stuck watchdog"
  },
  "SAND-E0603": {
    name: "desktopUncaughtException",
    domain: "desktop",
    retryable: false,
    summary: "Desktop main process uncaught exception, kept alive by the process crash guard.",
    payload: [],
    seededFrom: "installProcessCrashGuards reporter in electron-main/main.cts"
  },
  "SAND-E0604": {
    name: "desktopUnhandledRejection",
    domain: "desktop",
    retryable: false,
    summary: "Desktop main process unhandled promise rejection, kept alive by the process crash guard.",
    payload: [],
    seededFrom: "installProcessCrashGuards reporter in electron-main/main.cts"
  },
  "SAND-E0605": {
    name: "desktopChildProcessGone",
    domain: "desktop",
    retryable: true,
    summary: "An Electron child process (renderer, GPU, or utility) died abnormally under the desktop main process.",
    payload: ["process", "reason"],
    seededFrom: "render-process-gone / child-process-gone wiring in renderer-lifecycle-telemetry.ts"
  },
  "SAND-E0606": {
    name: "desktopCoordinatorHandoffFailed",
    domain: "desktop",
    retryable: true,
    summary: "A coordinator port handoff leg threw while transferring a data port; the next request or relaunch re-serves.",
    payload: ["leg"],
    seededFrom: "coordinator port sinks in electron-main/main.cts"
  },
  "SAND-E0607": {
    name: "desktopCoordinatorExitTimeout",
    domain: "desktop",
    retryable: true,
    summary: "A departing coordinator did not confirm exit within the account-handoff deadline; the handoff blocked on a zombie.",
    payload: ["timeoutMs"],
    seededFrom: "stop() deadline in coordinator-account-runtime.ts"
  },
  "SAND-E0608": {
    name: "desktopLocalExecSpawnFailed",
    domain: "desktop",
    retryable: true,
    summary: "The detached local-exec daemon failed to spawn from the desktop bundle.",
    payload: ["errno"],
    seededFrom: "spawnLocalExecDaemon error observer in local-exec-native.ts"
  },
  "SAND-E0609": {
    name: "desktopVncLivenessStall",
    domain: "desktop",
    retryable: true,
    summary: "The interactive box-desktop viewer forwarded repeated key/click input while the framebuffer drew nothing and the wire stayed silent for the rolling window: the connected-but-frozen fingerprint the RFB lifecycle cannot see.",
    payload: [],
    seededFrom: "createVncLivenessDetector emission in box-vnc-liveness.ts"
  },
  "SAND-E0610": {
    name: "desktopUncleanExit",
    domain: "desktop",
    retryable: false,
    summary: "A prior desktop session's alive marker was never settled by a clean quit: the main process died out from under the app (native crash, OS OOM kill, force-quit, or power loss), observed and reported at the next boot.",
    payload: [],
    seededFrom: "decideUncleanExitSettlement in desktop-unclean-exit-telemetry.ts"
  },
  "SAND-E0700": {
    name: "clientSliceCorrupt",
    domain: "storage",
    retryable: false,
    summary: "A persisted Client slice failed its envelope parse or its owner's value codec at load; the owner resets the slice.",
    payload: [],
    seededFrom: "parseEnvelope corrupt + noteValueRejected in client/persistence.ts"
  },
  "SAND-E0701": {
    name: "clientSliceIoError",
    domain: "storage",
    retryable: true,
    summary: "A Client persistence port operation (read, write, remove, or list) threw.",
    payload: ["errno"],
    seededFrom: "PersistenceRegistry port-operation catch in client/persistence.ts"
  },
  "SAND-E0702": {
    name: "clientSliceQuotaExceeded",
    domain: "storage",
    retryable: false,
    summary: "A Client slice write was refused for storage quota; retrying cannot free space.",
    payload: [],
    seededFrom: "isQuotaFailure branch of reportThrown in client/persistence.ts"
  },
  "SAND-E0703": {
    name: "clientQueuedFlushNonceMismatch",
    domain: "storage",
    retryable: false,
    summary: "A queued send reached the Host with a nonce whose accepted digest did not match.",
    payload: [],
    seededFrom: "NONCE_DIGEST_MISMATCH in client/send/send-journal.ts queuedFlushFailureCause"
  },
  "SAND-E0704": {
    name: "clientQueuedFlushCapabilityUnavailable",
    domain: "storage",
    retryable: false,
    summary: "A queued send could not flush because the Host lacks the required send capability.",
    payload: [],
    seededFrom: "SAND_SOURCE_CAPABILITY_UNAVAILABLE in client/send/send-journal.ts queuedFlushFailureCause"
  },
  "SAND-E0705": {
    name: "clientQueuedFlushHostRejected",
    domain: "storage",
    retryable: false,
    summary: "Acceptance-status resolution proved that the Host rejected a queued send.",
    payload: [],
    seededFrom: "rejected acceptance status in client/send/send-journal.ts resolveRecord"
  },
  "SAND-E0706": {
    name: "clientQueuedSendSuperseded",
    domain: "storage",
    retryable: false,
    summary: "An explicit recovery action retired an offline-queued send without delivery proof.",
    payload: [],
    seededFrom: "retireCanceled in client/send/send-journal.ts"
  },
  "SAND-E0707": {
    name: "clientQueuedSendAckExpired",
    domain: "storage",
    retryable: false,
    summary: "A flushed queued send received no authoritative echo before its online ACK deadline.",
    payload: [],
    seededFrom: "markAckTimedOut in client/send/send-journal.ts"
  },
  "SAND-E0720": {
    name: "journalAppendFailed",
    domain: "storage",
    retryable: true,
    summary: "Committing the prepared transcript WAL into the canonical journal failed; the checkpoint stays durable and the turn path surfaces the error.",
    payload: ["errno"],
    seededFrom: "commitCheckpoint in transcript-mirror.ts"
  },
  "SAND-E0721": {
    name: "journalCheckpointFailed",
    domain: "storage",
    retryable: true,
    summary: "Deriving or writing the pending transcript WAL checkpoint failed before anything was committed.",
    payload: ["errno"],
    seededFrom: "prepareCheckpoint in transcript-mirror.ts"
  },
  "SAND-E0722": {
    name: "journalCorruptTail",
    domain: "storage",
    retryable: false,
    summary: "The transcript journal was missing, truncated, or torn at open for a conversation with durable history; it was discarded and rebuilt from the checkpoint.",
    payload: ["tail", "errno"],
    seededFrom: "initialize rebuild branch in transcript-mirror.ts"
  },
  "SAND-E0723": {
    name: "journalReplayFailed",
    domain: "storage",
    retryable: true,
    summary: "Reconciling the pending transcript WAL against the durable checkpoint at recover failed; the journal cannot advance until the mismatch resolves.",
    payload: ["errno"],
    seededFrom: "recover in transcript-mirror.ts"
  },
  "SAND-E0724": {
    name: "journalRebuildFailed",
    domain: "storage",
    retryable: true,
    summary: "Re-deriving the transcript journal from the durable checkpoint failed after a corrupt or absent journal was discarded; the next recover retries the rebuild.",
    payload: ["tail", "errno"],
    seededFrom: "initialize rebuild branch in transcript-mirror.ts"
  }
};
var SandError = Object.fromEntries(
  Object.entries(SAND_ERROR_DEFINITIONS).map(([code, definition]) => [
    definition.name,
    (payload) => ({ code, ...payload })
  ])
);
var UNREGISTERED_CODE = "SAND-E0001";
var BOUNDED_TAG_VALUE = /^[0-9A-Za-z._|:-]{1,64}$/;
function isRegisteredCode(code) {
  return typeof code === "string" && Object.hasOwn(SAND_ERROR_DEFINITIONS, code);
}
function sandErrorWireCode(error4) {
  const code = error4.code;
  return isRegisteredCode(code) ? code : UNREGISTERED_CODE;
}
function tagName(field) {
  return field.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}
function sandErrorTags(error4) {
  const code = sandErrorWireCode(error4);
  const definition = SAND_ERROR_DEFINITIONS[code];
  const tags = {
    error_code: code,
    error_domain: definition.domain,
    error_retryable: String(definition.retryable)
  };
  if (code !== error4.code) return tags;
  const declared = new Set(definition.payload);
  for (const [field, value] of Object.entries(error4)) {
    if (field === "code" || value === void 0 || !declared.has(field)) continue;
    if (typeof value === "number" && Number.isFinite(value)) {
      tags[tagName(field)] = String(value);
    } else if (typeof value === "boolean") {
      tags[tagName(field)] = String(value);
    } else if (typeof value === "string" && BOUNDED_TAG_VALUE.test(value)) {
      tags[tagName(field)] = value;
    }
  }
  return tags;
}

// src/shared/connect-errors.ts
init_esm2();

// src/shared/retry-after.ts
function parseRetryAfterHeaderMs(raw, nowMs2 = Date.now()) {
  const trimmed = raw?.trim();
  if (trimmed == null || trimmed === "") {
    return void 0;
  }
  const seconds = Number(trimmed);
  if (Number.isFinite(seconds)) {
    return seconds <= 0 ? 0 : Math.round(seconds * 1e3);
  }
  const whenMs = Date.parse(trimmed);
  if (Number.isNaN(whenMs)) {
    return void 0;
  }
  const deltaMs = whenMs - nowMs2;
  return deltaMs <= 0 ? 0 : deltaMs;
}

// src/shared/connect-errors.ts
function isRateLimitConnectError(error4) {
  return error4 instanceof ConnectError && error4.code === Code.ResourceExhausted;
}
function isInvalidArgumentConnectError(error4) {
  return error4 instanceof ConnectError && error4.code === Code.InvalidArgument;
}
function isDeadlineExceededConnectError(error4) {
  return error4 instanceof ConnectError && error4.code === Code.DeadlineExceeded;
}
function getConnectRetryAfterMs(error4, nowMs2 = Date.now()) {
  if (!(error4 instanceof ConnectError)) return void 0;
  return parseRetryAfterHeaderMs(error4.metadata.get("retry-after"), nowMs2);
}

// src/shared/observability/log-ship-cadence.ts
var LOG_SHIP_INTERVAL_MS = 15e3;
var LOG_SHIP_MAX_BATCH_ENTRIES = 128;
var LOG_SHIP_MAX_BATCH_BYTES = 256 * 1024;
var LOG_SHIP_FAILURE_MAX_BACKOFF_MS = 6e4;
var LOG_SHIP_RATE_LIMIT_MAX_BACKOFF_MS = 5 * 6e4;
var LOG_SHIP_JITTER_RATIO = 0.25;
function nextLogShipDelayMs(input) {
  const random = input.random ?? Math.random;
  const backoff2 = (capMs) => Math.min(capMs, LOG_SHIP_INTERVAL_MS * 2 ** Math.max(0, input.streak));
  let baseMs;
  if (input.outcome === "shipped") {
    baseMs = LOG_SHIP_INTERVAL_MS;
  } else if (input.outcome === "failed") {
    baseMs = backoff2(LOG_SHIP_FAILURE_MAX_BACKOFF_MS);
  } else {
    baseMs = Math.max(input.retryAfterMs ?? 0, backoff2(LOG_SHIP_RATE_LIMIT_MAX_BACKOFF_MS));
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
  isDue(eager, nowMs2 = Date.now()) {
    if (nowMs2 >= this.nextShipAtMs) return true;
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
  record(result, nowMs2 = Date.now()) {
    if (result.delivered) {
      this.failureStreak = 0;
      this.rateLimitStreak = 0;
      this.nextShipAtMs = nowMs2 + nextLogShipDelayMs({ outcome: "shipped", streak: 0 });
    } else if (isRateLimitConnectError(result.error)) {
      this.failureStreak = 0;
      this.nextShipAtMs = nowMs2 + nextLogShipDelayMs({
        outcome: "rate_limited",
        streak: ++this.rateLimitStreak,
        retryAfterMs: getConnectRetryAfterMs(result.error, nowMs2)
      });
    } else {
      this.rateLimitStreak = 0;
      this.nextShipAtMs = nowMs2 + nextLogShipDelayMs({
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
var TURN_START_EVENT = "agent.turn.start";
var TURN_OUTCOME_EVENT = "agent.turn.outcome";
var TURN_OUTCOME_DETAIL_EVENT = "sand.turn.outcome_detail";
var TOOL_CALL_ERROR_EVENT = "sand.tool_call.error";
var TOOL_CALL_STALLED_EVENT = "sand.tool_call.stalled";
var TOOL_CALL_STARTED_EVENT = "sand.tool_call.started";
var AGENT_ERROR_EVENT = "sand.agent.error";
var AGENT_ERROR_DETAIL_EVENT = "sand.agent.error.detail";
var BOX_STORE_SYNC_EVENT = "sand.box_store_sync";
var BOX_STORE_DB_CAPTURE_EVENT = "sand.box_store_db_capture";
var BOX_STORE_MANIFEST_CONFLICT_EVENT = "sand.box_store_manifest_conflict";
var JOURNAL_OUTCOME_EVENT = "sand.journal.outcome";
var HOST_LOG_EVENT = "sand.host.log";
var BOX_LOG_EVENT = "sand.box.log";
var BOX_LOG_SHIP_EVENT = "sand.box.log_ship";
var DESKTOP_HEALTH_EVENT = "sand.box.desktop_health";
var HOST_STARTUP_EVENT = "sand.host.startup";
var HOST_LIFECYCLE_EVENT = "sand.host.lifecycle";
var HOST_EVENT_LOOP_EVENT = "sand.host.event_loop";
var MCP_AUTH_CLEANUP_EVENT = "sand.mcp_auth_cleanup";
var MCP_DISCOVERY_FAILED_EVENT = "sand.mcp.discovery_failed";
var CONNECTOR_AUTH_EVENT = "sand.connector_auth";
var SKILL_PUBLISH_EDGE_FAILED_EVENT = "sand.skill_publish.edge_failed";
var PLUGIN_SKILLS_SYNC_EVENT = "sand.plugin_skills.sync";
var TEACH_RECORDING_CAP_STOP_FAILED_EVENT = "sand.teach.cap_stop_failed";
var TEACH_RECORDING_START_FAILED_EVENT = "sand.teach.recording_start_failed";
var BOX_COPY_IN_EVENT = "sand.box_copy_in";
var INFERENCE_CREDENTIAL_RENEWAL_EVENT = "sand.inference_credential.renewal";
var DAEMON_PING_EVENT = "sand.box.daemon_ping";
var BOX_BOOT_STAGE_EVENT = "sand.box.boot_stage";
var BOX_BOOT_FAILURE_EVENT = "sand.box.boot_failure";
var EGRESS_TUNNEL_EVENT = "sand.box.egress_tunnel";
var HOST_BOOT_FETCH_EVENT = "sand.box.host_boot_fetch";
var BOX_IMAGE_CHECK_EVENT = "sand.box.image_check";
var EXEC_DAEMON_RESTART_EVENT = "sand.box.exec_daemon_restart";
var BOX_PROCESS_CRASH_EVENT = "sand.box.process_crash";
var SUPERVISOR_RESTART_EVENT = "sand.box.supervisor_restart";
var COOKIE_PERSIST_EVENT = "sand.box.cookie_persist";
var GATEWAY_COMMAND_ERROR_EVENT = "sand.gateway_command_error";
var GATEWAY_COMMAND_TIMING_EVENT = "sand.gateway_command_timing";
var AUTOMATION_LIFECYCLE_EVENT = "sand.automation.lifecycle";
var AUTOMATION_SHADOW_PRUNE_EVENT = "sand.automation.shadow_prune";
var AUTO_REVIEW_DISPLAY_RECHECK_FAILED_EVENT = "sand.auto_review.display_recheck_failed";
var AUTO_REVIEW_EXPIRE_SWEEP_FAILED_EVENT = "sand.auto_review.expire_sweep_failed";
var MCP_HOST_EDGE_FAILED_EVENT = "sand.mcp.host_edge_failed";
var HOST_CRASH_EVENT = "sand.host.crash";
var HOST_INVARIANT_VIOLATION_EVENT = "sand.host.invariant_violation";
var TURN_INTERRUPT_EVENT = "sand.turn.interrupt";
var TURN_AWAIT_EVENT = "sand.turn.await";
var TURN_RETRY_EVENT = "sand.turn.retry";
var CLOSING_SEND_NUDGE_EVENT = "sand.turn.closing_send_nudge";
var USER_MESSAGE_RECEIVED_EVENT = "sand.user_message.received";
var SUBAGENT_REVIVAL_EVENT = "sand.subagent.revival";
var SHELL_REVIVAL_EVENT = "sand.shell.revival";
var COMPUTER_USE_USAGE_EVENT = "sand.computer_use.usage";
var TTFT_EVENT = "sand.ttft";
var SEND_DISPATCH_EVENT = "sand.send_dispatch";
var QUEUE_ACCEPTED_EVENT = "sand.queue.accepted";
var QUEUE_DEQUEUED_EVENT = "sand.queue.dequeued";
var QUEUE_WATCHDOG_EVENT = "sand.queue.watchdog";
var ACK_OBLIGATION_EVENT = "sand.ack.obligation";
var PENDING_WAKE_EVENT = "sand.pending_wake";
var CHROME_SESSION_STAGE_EVENT = "sand.chrome_session_stage";
var AGENT_OPEN_EVENT = "sand.agent.open";
var HOST_UPGRADE_EVENT = "sand.host.upgrade";
var TURN_USAGE_EVENT = "sand.turn.usage";
var TURN_EMPTY_DELIVERY_EVENT = "sand.turn.empty_delivery";
var TURN_USAGE_SCHEMA_VERSION = "2";
var BOX_RECREATE_DECIDED_EVENT = "sand.box.recreate_decided";
var BOX_HELP_EVENT = "sand.box_help";
var CLIENT_RESOURCE_EVENT = "sand.client_resource";
var SESSION_STORE_DB_EVENT = "sand.session.store_db";
var SESSION_MAINTENANCE_EVENT = "sand.session.maintenance";
var SESSION_MATERIALIZE_EVENT = "sand.session.materialize";
var SESSION_SUMMARY_BUILD_EVENT = "sand.session.summary_build";
var CONVERSATION_GC_EVENT = "sand.conversation.gc";
var SEARCH_INDEX_HEALTH_EVENT = "sand.search_index.health";
var HOST_EVENT_BUS_EVENT = "sand.host.event_bus";
var BOX_STORE_DIAGNOSTIC_EVENT = "sand.box_store.diagnostic";
var AUTOMATION_CLOUD_SYNC_EVENT = "sand.automation.cloud_sync";
var MANAGED_SETUP_LOAD_FAILED_EVENT = "sand.managed_setup.load_failed";
var ATTACHMENT_READ_MISS_EVENT = "sand.attachment.read_miss";
var ACTION_AUDIT_DROP_EVENT = "sand.action_audit.drop";
var HOST_DIAGNOSTIC_EVENT = "sand.host.diagnostic";
var EXPERIMENTS_DIAGNOSTIC_EVENT = "sand.experiments.diagnostic";
var LOCAL_EXEC_REFUSED_EVENT = "sand.local_exec.refused";
var LOCAL_EXEC_FAILED_EVENT = "sand.local_exec.exec_failed";
var LOCAL_EXEC_PROVIDER_EVENT = "sand.local_exec.provider";
var MEMORY_SYNTHESIS_EVENT = "sand.memory.synthesis";
var BOT_BLOCK_EVENT = "sand.bot_block";
var BOT_BLOCK_DETAIL_EVENT = "sand.bot_block_detail";
var WEBAUTHN_PROXY_EVENT = "sand.webauthn_proxy";
var WEBAUTHN_SIGN_ERROR_CLASSES = [
  "no_credentials",
  "pin_not_set",
  "pin_blocked",
  "pin_other",
  "cancelled_or_timeout",
  "unsupported_option",
  "hid_error",
  "ambiguous_credential",
  "bad_options",
  "create_unsupported",
  "platform_api",
  "signer_other",
  "helper_spawn_failed",
  "helper_no_result"
];

// src/shared/observability/structured-log-transport.ts
var MAX_BUFFER_SIZE2 = 1e3;
var STRUCTURED_LOG_SUBMIT_DEADLINE_MS = 15e3;
var DEADLINE_EXPIRY_CODE = "deadline_exceeded";
function isDeadlineExpiry(error4) {
  return typeof error4 === "object" && error4 !== null && error4.code === DEADLINE_EXPIRY_CODE;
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
function truncateStructuredLogValue(value, max) {
  return value.length > max ? value.slice(0, max) : value;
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
  constructor(options2) {
    this.options = options2;
    this.platformTags = cleanStructuredLogMetadata(options2.platformTags);
    this.dropCounterId = options2.initialCheckpoint?.counterId ?? createDropCounterId();
    this.dropCounters = options2.initialCheckpoint ? cloneDropCounters(options2.initialCheckpoint.counters) : emptyDropCounters();
    this.buffer = (options2.initialCheckpoint?.records ?? []).slice(-MAX_BUFFER_SIZE2).map((record3) => ({
      ...record3,
      metadata: { ...record3.metadata }
    }));
    this.flushHeldForIdentity = options2.holdForIdentity === true;
    if (options2.holdForIdentity === true) {
      this.identityHoldHandle = options2.identityHoldExpiry.arm(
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
      } catch (error4) {
        console.error("[structured-log-transport] flush tick failed:", error4);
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
      (log4) => this.buildLogEntry(log4.level, log4.message, log4.metadata, log4.timestamp)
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
    const nowMs2 = Date.now();
    const expired = this.buffer.filter(
      (log4) => nowMs2 - log4.timestamp > STRUCTURED_LOG_REPLAY_MAX_AGE_MS
    );
    const fresh = this.buffer.filter(
      (log4) => nowMs2 - log4.timestamp <= STRUCTURED_LOG_REPLAY_MAX_AGE_MS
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
    for (const log4 of logs) {
      log4.onSettled?.(settlement);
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
  reportSubmitTimeout(error4, batchEntries) {
    if (!isDeadlineExpiry(error4)) {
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
    } catch (error4) {
      if (this.client === client) this.client = void 0;
      this.reportSubmitTimeout(error4, logs.length);
      return { delivered: false, error: error4 };
    } finally {
      this.requestAbortControllers.delete(controller);
    }
  }
};

// src/host/box/box-store-backend-policy.ts
var import_node_path37 = require("node:path");
var SAND_BOX_STORE_LOCAL_DIR_ENV = "SAND_BOX_STORE_LOCAL_DIR";
var SAND_BOX_STORE_BACKEND_ENV = "SAND_BOX_STORE_BACKEND";
var policies = /* @__PURE__ */ new WeakMap();
function resolveBackendKind(localDir, env) {
  if (localDir != null) return "local-fs";
  if (env[SAND_BOX_STORE_BACKEND_ENV]?.trim().toLowerCase() === "v2") {
    return "sand-box-store-v2";
  }
  return "agent-store";
}
function getBoxStoreBackendPolicy(env = process.env) {
  const cached3 = policies.get(env);
  if (cached3 != null) return cached3;
  const rawLocalDir = env[SAND_BOX_STORE_LOCAL_DIR_ENV]?.trim();
  const localDir = rawLocalDir != null && rawLocalDir.length > 0 && (0, import_node_path37.isAbsolute)(rawLocalDir) ? rawLocalDir : void 0;
  const kind = resolveBackendKind(localDir, env);
  const policy = Object.freeze({ kind, localDir });
  policies.set(env, policy);
  return policy;
}
function isBoxStoreSyncEnabled(env = process.env) {
  const raw = env.SAND_BOX_STORE_SYNC?.trim().toLowerCase();
  return raw === "1" || raw === "true" || raw === "yes";
}
function isBoxStoreCopyInEnabled(env = process.env) {
  const raw = env.SAND_BOX_STORE_COPY_IN?.trim().toLowerCase();
  return raw === "1" || raw === "true" || raw === "yes";
}

// src/host/host-paths.ts
var import_promises22 = require("node:fs/promises");
var import_node_os14 = require("node:os");
var import_node_path39 = require("node:path");

// src/shared/node/paths.ts
var import_promises21 = require("node:fs/promises");
var import_node_path38 = require("node:path");
var import_node_url2 = require("node:url");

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
function isPathWithin3(parent, child, opts = {}) {
  const rel = (0, import_node_path38.relative)((0, import_node_path38.resolve)(parent), (0, import_node_path38.resolve)(child));
  if (rel === "") return opts.isInclusive ?? false;
  return !rel.startsWith("..") && !(0, import_node_path38.isAbsolute)(rel);
}
function filePathFromFileUrl(rawUrl) {
  try {
    const url3 = new URL(rawUrl);
    if (url3.protocol !== "file:") return null;
    return (0, import_node_url2.fileURLToPath)(url3);
  } catch {
    return null;
  }
}
function posixPathFromFileUrl(rawUrl) {
  try {
    const url3 = new URL(rawUrl);
    if (url3.protocol !== "file:") return null;
    return decodeURIComponent(url3.pathname);
  } catch {
    return null;
  }
}
async function containWithin(roots, p2) {
  if (typeof p2 !== "string" || p2.length === 0 || !(0, import_node_path38.isAbsolute)(p2)) return null;
  const resolved = (0, import_node_path38.resolve)(p2);
  if (!roots.some((root) => isPathWithin3(root, resolved))) return null;
  const [realResolved, realRoots] = await Promise.all([
    realpathNearestExisting(resolved),
    Promise.all(roots.map((root) => realpathNearestExisting(root)))
  ]);
  if (!realRoots.some((root) => isPathWithin3(root, realResolved))) return null;
  return resolved;
}
async function realpathNearestExisting(p2) {
  const missing = [];
  let current = p2;
  for (; ; ) {
    try {
      const real = await (0, import_promises21.realpath)(current);
      return missing.length === 0 ? real : (0, import_node_path38.join)(real, ...missing.reverse());
    } catch (error4) {
      if (findSystemErrno(error4) !== "ENOENT") throw error4;
      const parent = (0, import_node_path38.dirname)(current);
      if (parent === current) return p2;
      missing.push((0, import_node_path38.basename)(current));
      current = parent;
    }
  }
}

// src/host/host-paths.ts
init_sand_variant();
var SAND_DATA_ROOT_ENV = "SAND_DATA_ROOT";
var SAND_PRODUCTION_DATA_DIRNAME = ".grokbot";
var SAND_USER_DATA_DIR_ENV = "SAND_USER_DATA_DIR";
var SAND_DATA_DIRNAME = "sand-data";
var USER_DATA_DIR_FLAG = "--user-data-dir";
var SAND_BOX_HOME_DIR = "/home/box";
var SAND_BOX_DATA_ROOT = `${SAND_BOX_HOME_DIR}/${SAND_DATA_DIRNAME}`;
var SAND_BOX_MODEL_VISIBLE_DATA_ROOT = `${SAND_BOX_HOME_DIR}/agent-data`;
function toModelVisiblePath(path29) {
  if (!isPathWithin3(SAND_BOX_DATA_ROOT, path29, { isInclusive: true })) return path29;
  return (0, import_node_path39.join)(SAND_BOX_MODEL_VISIBLE_DATA_ROOT, (0, import_node_path39.relative)(SAND_BOX_DATA_ROOT, path29));
}
async function lstatIfExists(path29) {
  try {
    return await (0, import_promises22.lstat)(path29);
  } catch (error4) {
    if (findSystemErrno(error4) !== "ENOENT") throw error4;
    return null;
  }
}
async function ensureDataRootAlias(args) {
  const { dataRoot, aliasPath } = args;
  const existing = await lstatIfExists(aliasPath);
  if (existing != null) {
    if (!existing.isSymbolicLink()) return;
    if (await (0, import_promises22.readlink)(aliasPath) === dataRoot) return;
    await (0, import_promises22.rm)(aliasPath);
  }
  await (0, import_promises22.symlink)(dataRoot, aliasPath);
}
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
  return (0, import_node_path39.isAbsolute)(trimmed) ? trimmed : (0, import_node_path39.resolve)(cwd, trimmed);
}
function getSandProductionRootDir(homeDir = (0, import_node_os14.homedir)()) {
  return (0, import_node_path39.join)(homeDir, SAND_PRODUCTION_DATA_DIRNAME);
}
function resolveSandDataRootOverride(env = process.env) {
  const override = env[SAND_DATA_ROOT_ENV]?.trim();
  return override != null && override.length > 0 && (0, import_node_path39.isAbsolute)(override) ? override : null;
}
function getSandRootDir(homeDir = (0, import_node_os14.homedir)()) {
  const override = resolveSandDataRootOverride();
  if (override != null) return override;
  const userDataDir = resolveSandUserDataDir([], process.env);
  if (userDataDir != null) {
    return (0, import_node_path39.join)(userDataDir, SAND_DATA_DIRNAME);
  }
  const variant = getSandVariant();
  return variant === "sand" ? getSandProductionRootDir(homeDir) : (0, import_node_path39.join)(homeDir, ".cursor", variant);
}
function reanchorSandPath(storedPath) {
  const root = getSandRootDir();
  if (isPathWithin3(root, storedPath, { isInclusive: true })) return storedPath;
  const match2 = /(?:[/\\]\.cursor[/\\]sand(?:-[^/\\]+)?|[/\\]\.grokbot)[/\\](.+)$/.exec(storedPath);
  if (match2?.[1] == null) return storedPath;
  const segments = match2[1].split(/[/\\]+/);
  if (segments.some((segment) => segment === "." || segment === "..")) {
    return storedPath;
  }
  return (0, import_node_path39.join)(root, ...segments);
}
function getGatewayDiscoveryPath(homeDir = (0, import_node_os14.homedir)()) {
  return (0, import_node_path39.join)(getSandRootDir(homeDir), "gateway.json");
}
function getHostLockPath(homeDir = (0, import_node_os14.homedir)()) {
  return (0, import_node_path39.join)(getSandRootDir(homeDir), "host.lock");
}
function getHostSecretsPath(homeDir = (0, import_node_os14.homedir)()) {
  return (0, import_node_path39.join)(getSandRootDir(homeDir), "host-secrets.json");
}
function getHostUpgradeMarkerPath(homeDir = (0, import_node_os14.homedir)()) {
  return (0, import_node_path39.join)(getSandRootDir(homeDir), ".sand-host-upgrade.json");
}
function getHostCrashMarkerPath(homeDir = (0, import_node_os14.homedir)()) {
  return (0, import_node_path39.join)(getSandRootDir(homeDir), ".sand-host-crash.json");
}

// src/host/host-secret-store.ts
var import_node_fs12 = require("node:fs");
var import_node_path40 = require("node:path");
init_zod();
var hostSecretsSchema = external_exports.object({ machineId: external_exports.string().min(1) });
var machineIdCache;
async function getOrCreateHostMachineId(path29 = getHostSecretsPath()) {
  if (machineIdCache != null) return machineIdCache;
  const existing = await readMachineId(path29);
  if (existing != null) {
    machineIdCache = existing;
    return existing;
  }
  const machineId = crypto.randomUUID();
  await writeMachineId(path29, machineId);
  machineIdCache = machineId;
  return machineId;
}
async function readMachineId(path29) {
  try {
    const raw = await import_node_fs12.promises.readFile(path29, "utf8");
    const parsed = hostSecretsSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data.machineId : null;
  } catch {
    return null;
  }
}
async function writeMachineId(path29, machineId) {
  await import_node_fs12.promises.mkdir((0, import_node_path40.dirname)(path29), { recursive: true });
  const tempPath = `${path29}.${process.pid}.tmp`;
  await import_node_fs12.promises.writeFile(tempPath, JSON.stringify({ machineId }, null, 2), "utf8");
  await import_node_fs12.promises.rename(tempPath, path29);
}

// src/host/ports/telemetry.ts
function sandErrorDetail(error4) {
  if (error4 instanceof Error) {
    return {
      message: error4.message,
      ...error4.stack !== void 0 ? { stack: error4.stack } : {}
    };
  }
  return { message: String(error4) };
}
var SAND_BOX_BOOT_STAGES = [
  "entrypoint_started",
  "daemon_listening",
  "desktop_up",
  "ready"
];
var SAND_BOX_BOOT_ID_ENV = "SAND_BOX_BOOT_ID";
var SAND_BOX_BOOT_STARTED_AT_MS_ENV = "SAND_BOX_BOOT_STARTED_AT_MS";
var SAND_BOX_AUTH_ID_ENV = "SAND_BOX_AUTH_ID";
var SAND_BOX_TENANT_ID_ENV = "SAND_BOX_TENANT_ID";
var SAND_BOX_STORE_ID_ENV = "SAND_BOX_STORE_ID";
var SAND_BOX_CLUSTER_ENV = "SAND_BOX_CLUSTER";
function resolveSandBoxIdentityTags(env = process.env) {
  return {
    auth_id: env[SAND_BOX_AUTH_ID_ENV]?.trim(),
    tenant_id: env[SAND_BOX_TENANT_ID_ENV]?.trim(),
    box_store_id: env[SAND_BOX_STORE_ID_ENV]?.trim(),
    box_boot_id: env[SAND_BOX_BOOT_ID_ENV]?.trim(),
    cluster: env[SAND_BOX_CLUSTER_ENV]?.trim()
  };
}
var SAND_HOST_LIFECYCLE_PHASES = [
  "plugin_graph",
  "identity",
  "log_catchup",
  "transcript_read",
  "ready"
];
var SAND_EXEC_DAEMON_RESTART_CAUSES = [
  "daemon_exited",
  "startup_listener_timeout",
  "listener_lost"
];
var SAND_SUPERVISOR_RESTART_CAUSES = [
  "supervisor_exited",
  "startup_status_timeout",
  "status_stale",
  "gave_up"
];
var SAND_COOKIE_PERSIST_PHASES = ["capture", "restore"];
var SAND_COOKIE_PERSIST_OUTCOMES = [
  "captured",
  "ok",
  "partial",
  "failed",
  "empty"
];
var SAND_EGRESS_TUNNEL_OUTCOMES = [
  "ready",
  "restart",
  "startup_timeout",
  "listener_lost",
  "stale_port"
];
var SAND_BOX_BOOT_FAILURE_STAGES = ["desktop"];
var SAND_BOX_BOOT_FAILURE_REASONS = ["x_display_timeout"];
var SAND_PROCESS_CRASH_BINARIES = [
  "cursor",
  "cursor-nightly",
  "cursor-lab",
  "chrome",
  "node",
  "exec-daemon",
  "xvfb",
  "xfwm4",
  "picom",
  "x11vnc",
  "websockify",
  "plank",
  "thunar",
  "xfce4-terminal",
  "other"
];
var SAND_PROCESS_CRASH_SIGNALS = [
  "sigill",
  "sigsegv",
  "sigabrt",
  "sigbus",
  "other"
];
var SAND_HOST_BOOT_FETCH_OUTCOMES = [
  "current",
  "applied",
  "fallback",
  "restore_failed"
];
var SAND_HOST_BOOT_FETCH_REASONS = [
  "current",
  "applied",
  "pointer_unreachable",
  "pointer_malformed",
  "target_vetoed",
  "download_failed",
  "swap_refused",
  "swap_failed_restored",
  "restore_failed",
  "budget_exceeded",
  "unexpected_error"
];
var NOOP_TURN = {
  setModel: () => {
  },
  setRequestId: () => {
  },
  finalize: () => {
  }
};
function createNoopSandTelemetry() {
  return {
    startTurn: () => NOOP_TURN,
    reportToolCallError: () => {
    },
    reportToolCallStalled: () => {
    },
    reportToolCallStarted: () => {
    },
    reportAgentError: () => {
    },
    reportBotBlock: () => {
    },
    reportDaemonPing: () => {
    },
    reportBoxBootStage: () => {
    },
    reportExecDaemonRestart: () => {
    },
    reportSupervisorRestart: () => {
    },
    reportAutomationRun: () => {
    },
    reportAutomationFireDropped: () => {
    },
    reportAutomationLifecycle: () => {
    },
    reportTurnInterrupt: () => {
    },
    reportTurnAwait: () => {
    },
    reportTurnRetry: () => {
    },
    reportUserMessageReceived: () => {
    },
    reportClosingSendNudge: () => {
    },
    reportSubagentRevival: () => {
    },
    reportShellRevival: () => {
    },
    reportComputerUseUsage: () => {
    },
    reportTtft: () => {
    },
    reportSendDispatch: () => {
    },
    reportQueueAccepted: () => {
    },
    reportQueueDequeued: () => {
    },
    reportQueueWatchdog: () => {
    },
    reportAckObligation: () => {
    },
    reportPendingWake: () => {
    },
    reportTurnUsage: () => {
    },
    reportTurnEmptyDelivery: () => {
    },
    reportJournalOutcome: () => {
    },
    reportAutoReviewExpireSweepFailed: () => {
    }
  };
}

// src/host/extensions/auth/credential-renewer.ts
var import_promises23 = require("node:fs/promises");
init_cursor_token();
init_sand_client_metadata();
var SandCredentialRenewalError = class extends Error {
};
var SAND_INFERENCE_RENEWAL_CREDENTIAL_ENV = "SAND_INFERENCE_RENEWAL_CREDENTIAL";
var REFRESH_LEEWAY_MS = 2 * 60 * 1e3;
var MIN_REFRESH_INTERVAL_MS = 30 * 1e3;
var MAX_REFRESH_INTERVAL_MS = 30 * 60 * 1e3;
var CREDENTIAL_RETRY_BASE_DELAY_MS = 5 * 1e3;
var CREDENTIAL_RETRY_MAX_DELAY_MS = 5 * 60 * 1e3;
var DEFAULT_TTL_MS = 10 * 60 * 1e3;
var RENEWAL_PATH = "/sand-box/inference-credential";
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
async function renewSandBoxInferenceCredential(args) {
  const fetchImpl = args.fetchImpl ?? fetch;
  const response = await fetchImpl(new URL(RENEWAL_PATH, args.backendUrl).toString(), {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...getSandBackendClientHeaders()
    },
    body: JSON.stringify({ credential: args.credential })
  });
  if (!response.ok) {
    throw new SandCredentialRenewalError(
      `Sand inference-credential renewal failed (HTTP ${response.status}).`
    );
  }
  const parsed = await response.json();
  const accessToken = typeof parsed.accessToken === "string" ? parsed.accessToken : "";
  if (accessToken.length === 0) {
    throw new SandCredentialRenewalError("Sand inference-credential renewal returned no token.");
  }
  const expiresAtMs = typeof parsed.expiresAtMs === "number" && Number.isFinite(parsed.expiresAtMs) ? parsed.expiresAtMs : getAccessTokenExpiryMs(accessToken) ?? Date.now() + DEFAULT_TTL_MS;
  return { accessToken, expiresAtMs };
}
var SAND_DEV_INFERENCE_TOKEN_FILE_ENV = "SAND_DEV_INFERENCE_TOKEN_FILE";
async function readDevInferenceCredentialFile(args) {
  const read = args.readFileImpl ?? ((path29) => (0, import_promises23.readFile)(path29, "utf8"));
  const raw = await read(args.path);
  const parsed = JSON.parse(raw);
  const accessToken = typeof parsed.accessToken === "string" ? parsed.accessToken : "";
  if (accessToken.length === 0) {
    throw new SandCredentialRenewalError(
      `Dev inference token file ${args.path} has no accessToken yet.`
    );
  }
  const expiresAtMs = typeof parsed.expiresAtMs === "number" && Number.isFinite(parsed.expiresAtMs) ? parsed.expiresAtMs : getAccessTokenExpiryMs(accessToken) ?? Date.now() + DEFAULT_TTL_MS;
  return { accessToken, expiresAtMs };
}
var SandInferenceCredentialRenewer = class {
  constructor(options2) {
    this.options = options2;
  }
  options;
  abort = new AbortController();
  loop;
  consecutiveFailures = 0;
  interruptRefreshWait;
  onDemandRenewal;
  start() {
    this.loop ??= this.run();
  }
  close() {
    this.abort.abort();
  }
  requestImmediateRenewal() {
    if (this.onDemandRenewal !== void 0) {
      return this.onDemandRenewal.promise.then(() => true);
    }
    const interrupt = this.interruptRefreshWait;
    if (interrupt === void 0) return Promise.resolve(false);
    const renewal = Promise.withResolvers();
    this.onDemandRenewal = renewal;
    interrupt();
    return renewal.promise.then(() => true);
  }
  async run() {
    try {
      while (!this.abort.signal.aborted) {
        const next = await this.cycle();
        this.completeOnDemandRenewal();
        if (next === null) return;
        await this.waitFor(next);
      }
    } finally {
      this.completeOnDemandRenewal();
    }
  }
  completeOnDemandRenewal() {
    this.onDemandRenewal?.resolve();
    this.onDemandRenewal = void 0;
  }
  async cycle() {
    const cycleStartedAtMs = Date.now();
    try {
      const credential = this.options.getCredential();
      if (credential == null || credential.length === 0) {
        return { kind: "refresh", delayMs: MAX_REFRESH_INTERVAL_MS };
      }
      const renewed = await this.options.renew(credential);
      if (this.abort.signal.aborted) return null;
      this.options.setCredential(renewed);
      this.consecutiveFailures = 0;
      this.reportResult("renewed", Date.now() - cycleStartedAtMs);
      const untilRefresh = renewed.expiresAtMs - Date.now() - REFRESH_LEEWAY_MS;
      return {
        kind: "refresh",
        delayMs: clamp(untilRefresh, MIN_REFRESH_INTERVAL_MS, MAX_REFRESH_INTERVAL_MS)
      };
    } catch (error4) {
      if (this.abort.signal.aborted) return null;
      this.consecutiveFailures += 1;
      this.reportResult(
        "failed",
        Date.now() - cycleStartedAtMs,
        redactRenewalErrorForReport(error4 instanceof Error ? error4.message : String(error4))
      );
      return { kind: "backoff", attempt: this.consecutiveFailures };
    }
  }
  async waitFor(next) {
    const signal = this.abort.signal;
    if (signal.aborted) return;
    if (next.kind === "backoff") {
      await this.options.retry.schedule(next.attempt, signal).elapsed.catch((error4) => {
        if (signal.aborted) return;
        console.warn(`[sand-credential-renewer] backoff wait failed (${errorLogTag(error4)})`);
      });
      return;
    }
    await new Promise((resolve30) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        scheduled.dispose();
        signal.removeEventListener("abort", finish);
        if (this.interruptRefreshWait === finish) {
          this.interruptRefreshWait = void 0;
        }
        resolve30();
      };
      const scheduled = this.options.clock.schedule(next.delayMs, finish);
      this.interruptRefreshWait = finish;
      signal.addEventListener("abort", finish, { once: true });
    });
  }
  reportResult(outcome, durationMs, errorSummary) {
    try {
      this.options.onResult?.({
        outcome,
        consecutiveFailures: this.consecutiveFailures,
        durationMs,
        errorSummary
      });
    } catch {
    }
  }
};
function redactRenewalErrorForReport(raw) {
  return raw.replace(/https?:\/\/\S+/gi, "<url>").replace(/\/[^\s"']+/g, "<path>").replace(/[A-Za-z0-9_-]{24,}/g, "<id>").replace(/\s+/g, " ").trim().slice(0, 160);
}

// src/host/extensions/source-map/source-map-service.ts
var import_node_fs13 = require("node:fs");
var import_node_path41 = require("node:path");
init_zod();
var sourceEntrySchema = external_exports.object({
  sourceId: external_exports.string().min(1),
  mode: external_exports.enum(["local", "agent-store"])
});
var sourceMapSchema = external_exports.record(external_exports.string(), sourceEntrySchema);
function getSourceMapPath() {
  return (0, import_node_path41.join)(getSandRootDir(), "source-map.json");
}
var BOX_STORE_SOURCE_KEY = "box-store";
var SandSourceMap = class {
  constructor(path29 = getSourceMapPath()) {
    this.path = path29;
  }
  path;
  cache;
  async getOrCreate(agentId) {
    const map4 = await this.load();
    const existing = map4[agentId];
    if (existing != null) return existing;
    const entry = { sourceId: crypto.randomUUID(), mode: "local" };
    map4[agentId] = entry;
    await this.save(map4);
    return entry;
  }
  async getOrCreateBoxStore() {
    return this.getOrCreate(BOX_STORE_SOURCE_KEY);
  }
  async getBoxStore() {
    const map4 = await this.load();
    return map4[BOX_STORE_SOURCE_KEY] ?? null;
  }
  async setMode(agentId, mode) {
    const map4 = await this.load();
    const entry = map4[agentId] ?? {
      sourceId: crypto.randomUUID(),
      mode
    };
    const next = { sourceId: entry.sourceId, mode };
    map4[agentId] = next;
    await this.save(map4);
    return next;
  }
  async load() {
    if (this.cache != null) return this.cache;
    try {
      const raw = await import_node_fs13.promises.readFile(this.path, "utf8");
      const parsed = sourceMapSchema.safeParse(JSON.parse(raw));
      this.cache = parsed.success ? { ...parsed.data } : {};
    } catch {
      this.cache = {};
    }
    return this.cache;
  }
  async save(map4) {
    this.cache = map4;
    await import_node_fs13.promises.mkdir((0, import_node_path41.dirname)(this.path), { recursive: true });
    const tempPath = `${this.path}.${process.pid}.tmp`;
    await import_node_fs13.promises.writeFile(tempPath, JSON.stringify(map4, null, 2), "utf8");
    await import_node_fs13.promises.rename(tempPath, this.path);
  }
};

// src/host/extensions/telemetry/structured-log-telemetry.ts
init_cursor_inference();

// src/shared/errors/bounded.ts
function brandedEnumOf(values, fallback2) {
  const admitted = new Set(values);
  return (value) => {
    if (value === void 0) return void 0;
    return admitted.has(value) ? value : fallback2;
  };
}
function brandLiteralEnum(value) {
  return value;
}
var OPAQUE_ID = /^[0-9A-Za-z._:|-]{1,128}$/;
function brandedId(value) {
  return value !== void 0 && OPAQUE_ID.test(value) ? value : void 0;
}
var SAND_ERRNO_TAGS = [
  "ECONNREFUSED",
  "ECONNRESET",
  "ECONNABORTED",
  "ETIMEDOUT",
  "EPIPE",
  "ENETRESET",
  "ENETDOWN",
  "ENETUNREACH",
  "EHOSTUNREACH",
  "EHOSTDOWN",
  "EAI_AGAIN",
  "ENOTFOUND",
  "EADDRINUSE",
  "EACCES",
  "EPERM",
  "ENOENT",
  "ENOSPC",
  "EDQUOT",
  "EROFS",
  "EBUSY",
  "EMFILE",
  "EIO"
];
var SAND_ERRNO_FALLBACK = "E_OTHER";
var brandedErrno = brandedEnumOf(SAND_ERRNO_TAGS, SAND_ERRNO_FALLBACK);

// src/shared/observability/connector-auth-telemetry.ts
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

// src/host/extensions/telemetry/auto-review-approval-telemetry.ts
function autoReviewApprovalTelemetry(report) {
  return {
    event: "sand.auto_review.approval",
    metadata: {
      event_type: report.eventType,
      conversation_id: report.conversationId,
      approval_id: report.approvalId,
      surface: report.surface,
      status: report.status,
      age_ms: String(Math.max(0, Math.round(report.ageMs))),
      ...report.ttlMs !== void 0 ? { ttl_ms: String(Math.max(0, Math.round(report.ttlMs))) } : {},
      ...report.cause !== void 0 ? { cause: report.cause } : {}
    }
  };
}

// src/host/extensions/telemetry/automation-fire-telemetry.ts
var AUTOMATION_LATE_FIRE_THRESHOLD_MS = 5 * 6e4;
var AUTOMATION_RUN_EVENT = "sand.automation.run";
var AUTOMATION_FIRE_DROPPED_EVENT = "sand.automation.fire_dropped";
function automationRunTelemetry(report) {
  const isLate = report.latenessMs != null && report.latenessMs >= AUTOMATION_LATE_FIRE_THRESHOLD_MS;
  return {
    level: report.outcome === "ok" && !isLate ? "info" : "warn",
    event: AUTOMATION_RUN_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      automation_id: report.automationId,
      trigger: report.trigger,
      outcome: report.outcome,
      is_group: String(report.isGroup),
      duration_ms: String(report.durationMs),
      lateness_ms: report.latenessMs != null ? String(report.latenessMs) : void 0,
      scheduled_for_ms: report.scheduledForMs != null ? String(report.scheduledForMs) : void 0,
      late: report.latenessMs != null ? String(isLate) : void 0,
      sent_message_count: report.sentMessageCount != null ? String(report.sentMessageCount) : void 0,
      event_batch_size: report.eventBatchSize != null ? String(report.eventBatchSize) : void 0
    }
  };
}
function automationFireDroppedTelemetry(report) {
  return {
    level: "warn",
    event: AUTOMATION_FIRE_DROPPED_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      trigger: report.trigger,
      reason: report.reason,
      scheduled_for_ms: report.scheduledForMs != null ? String(report.scheduledForMs) : void 0,
      lateness_ms: report.latenessMs != null ? String(report.latenessMs) : void 0,
      error_type: report.errorType,
      error_code: report.errorCode,
      run_uuid: report.runUuid,
      fire_age_ms: report.fireAgeMs != null ? String(report.fireAgeMs) : void 0,
      has_definition_revision: report.hasDefinitionRevision != null ? String(report.hasDefinitionRevision) : void 0,
      box_uptime_ms: report.boxUptimeMs != null ? String(report.boxUptimeMs) : void 0
    }
  };
}

// src/host/extensions/telemetry/automation-shadow-prune-telemetry.ts
function automationShadowPruneTelemetry(report) {
  return {
    level: report.outcome === "failed" ? "warn" : "info",
    event: AUTOMATION_SHADOW_PRUNE_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      automation_id: report.automationId,
      outcome: report.outcome,
      local_definition_state: report.localDefinitionState,
      local_definition_count: String(report.localDefinitionCount),
      desired_count: String(report.desiredCount),
      remote_shadow_count: String(report.remoteShadowCount),
      box_uptime_ms: report.boxUptimeMs != null ? String(report.boxUptimeMs) : void 0
    }
  };
}

// src/host/extensions/telemetry/box-log-ship-telemetry.ts
function boxLogShipTelemetry(report) {
  switch (report.kind) {
    case "progress":
      return {
        level: "info",
        message: BOX_LOG_SHIP_EVENT,
        metadata: {
          kind: report.kind,
          bytes_written: String(report.bytesWritten),
          bytes_delivered: String(report.bytesDelivered),
          pending_window_count: String(report.pendingWindowCount),
          oldest_pending_window_age_ms: String(report.oldestPendingWindowAgeMs)
        }
      };
    case "save_failed":
    case "save_recovered":
      return {
        level: report.kind === "save_failed" ? "warn" : "info",
        message: BOX_LOG_SHIP_EVENT,
        metadata: {
          kind: report.kind,
          error_class: report.errorClass,
          failure_count: String(report.failureCount)
        }
      };
    default: {
      const _exhaustive = report;
      return _exhaustive;
    }
  }
}

// src/host/extensions/telemetry/conversation-gc-telemetry.ts
function cappedCount(value) {
  return String(Math.min(Number.MAX_SAFE_INTEGER, Math.max(0, Math.round(value))));
}
function conversationGcLevel(report) {
  if (report.outcome === "failed") return "warn";
  if (report.outcome === "skipped") {
    return report.skipReason === "unresolved-refs" ? "warn" : "info";
  }
  return report.stillOverCap ? "warn" : "info";
}
function conversationGcTelemetry(report) {
  return {
    level: conversationGcLevel(report),
    event: CONVERSATION_GC_EVENT,
    metadata: {
      trigger: report.trigger,
      outcome: report.outcome,
      agent_id: report.agentId,
      skip_reason: report.outcome === "skipped" ? report.skipReason : void 0,
      unresolved_proto_refs: report.outcome === "skipped" && report.unresolvedProtoRefs !== void 0 ? cappedCount(report.unresolvedProtoRefs) : void 0,
      deleted_rows: report.outcome === "collected" ? cappedCount(report.deletedRows) : void 0,
      deleted_bytes: report.outcome === "collected" ? cappedCount(report.deletedBytes) : void 0,
      live_rows: report.outcome === "collected" ? cappedCount(report.liveRows) : void 0,
      live_bytes: report.outcome === "collected" ? cappedCount(report.liveBytes) : void 0,
      vacuumed: report.outcome === "collected" ? String(report.vacuumed) : void 0
    }
  };
}

// src/host/extensions/telemetry/disk-pressure-telemetry.ts
function telemetryLevel(level) {
  if (level === "hard") return "error";
  if (level === "soft") return "warn";
  return "info";
}
function diskPressureTelemetry(report) {
  return {
    level: telemetryLevel(report.level),
    metadata: {
      volume: report.volume,
      pressure_level: report.level,
      trigger: report.trigger,
      total_bytes: String(report.totalBytes),
      available_bytes: String(report.availableBytes),
      used_percent: report.usedPercent.toFixed(1)
    }
  };
}

// src/host/extensions/telemetry/event-loop-telemetry.ts
var import_node_perf_hooks = require("node:perf_hooks");
var EVENT_LOOP_RESOLUTION_MS = 20;
var WINDOW_MS = 6e4;
var PRESSURE_P95_MS = 50;
var HEARTBEAT_EVERY_N_WINDOWS = 5;
function resolveWindowEmit(args) {
  const pressureP95Ms = args.pressureP95Ms ?? PRESSURE_P95_MS;
  const heartbeatEveryN = args.heartbeatEveryNWindows ?? HEARTBEAT_EVERY_N_WINDOWS;
  if (args.p95Ms >= pressureP95Ms) return "pressure";
  if (args.windowIndex % heartbeatEveryN === 0) return "heartbeat";
  return void 0;
}
function eventLoopWindowTelemetry(report) {
  return {
    level: report.trigger === "pressure" ? "warn" : "info",
    event: HOST_EVENT_LOOP_EVENT,
    metadata: {
      trigger: report.trigger,
      p50_ms: String(Math.round(report.p50Ms)),
      p95_ms: String(Math.round(report.p95Ms)),
      max_ms: String(Math.round(report.maxMs)),
      utilization: report.utilization.toFixed(3),
      window_ms: String(report.windowMs)
    }
  };
}
function createEventLoopTelemetry(options2) {
  const windowMs = options2.windowMs ?? WINDOW_MS;
  const now = options2.now ?? Date.now;
  const monitor = (0, import_node_perf_hooks.monitorEventLoopDelay)({
    resolution: EVENT_LOOP_RESOLUTION_MS
  });
  monitor.enable();
  let lastUtilization = import_node_perf_hooks.performance.eventLoopUtilization();
  let windowStartedAtMs = now();
  let windowIndex = 0;
  let disposed = false;
  return {
    onTick: () => {
      if (disposed) return;
      const nowMs2 = now();
      const elapsedMs2 = nowMs2 - windowStartedAtMs;
      if (elapsedMs2 < windowMs) return;
      windowIndex++;
      windowStartedAtMs = nowMs2;
      const toMs = (ns2) => Math.max(0, ns2 / 1e6 - EVENT_LOOP_RESOLUTION_MS);
      const p50Ms = toMs(monitor.percentile(50));
      const p95Ms = toMs(monitor.percentile(95));
      const maxMs = toMs(monitor.max);
      monitor.reset();
      const currentUtilization = import_node_perf_hooks.performance.eventLoopUtilization();
      const active = currentUtilization.active - lastUtilization.active;
      const idle = currentUtilization.idle - lastUtilization.idle;
      lastUtilization = currentUtilization;
      const total = active + idle;
      const utilization = total > 0 && Number.isFinite(total) ? active / total : 0;
      const trigger = resolveWindowEmit({ windowIndex, p95Ms });
      if (trigger === void 0) return;
      options2.report({ p50Ms, p95Ms, maxMs, utilization, windowMs: elapsedMs2 }, trigger);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      monitor.disable();
    }
  };
}

// src/host/extensions/telemetry/experiments-diagnostic-telemetry.ts
var INFO_KINDS = /* @__PURE__ */ new Set([
  "bootstrap_resolved",
  "bootstrap_anonymous",
  "bootstrap_discarded_auth_changed",
  "exposure_flush_failed",
  "shutdown_failed"
]);
var WARN_KINDS = /* @__PURE__ */ new Set([
  "bootstrap_config_unparseable",
  "bootstrap_cache_read_failed"
]);
function levelFor(diagnostic) {
  if (diagnostic.kind === "config_not_applied") {
    return diagnostic.reason === "identity_unhydrated" ? "info" : "warn";
  }
  if (INFO_KINDS.has(diagnostic.kind)) return "info";
  return WARN_KINDS.has(diagnostic.kind) ? "warn" : "error";
}
function experimentsDiagnosticTelemetry(diagnostic) {
  return {
    level: levelFor(diagnostic),
    event: EXPERIMENTS_DIAGNOSTIC_EVENT,
    metadata: {
      kind: diagnostic.kind,
      stage: diagnostic.stage,
      reason: diagnostic.reason,
      error_class: diagnostic.errorClass,
      gates_on_count: diagnostic.gatesOnCount != null ? String(diagnostic.gatesOnCount) : void 0,
      authenticated: diagnostic.authenticated != null ? String(diagnostic.authenticated) : void 0
    }
  };
}

// src/host/extensions/telemetry/host-crash-marker.ts
var import_promises24 = require("node:fs/promises");
var HOST_CRASH_EXIT_SIGNALS = [
  "none",
  "unknown",
  "other",
  "SIGABRT",
  "SIGALRM",
  "SIGBUS",
  "SIGFPE",
  "SIGHUP",
  "SIGILL",
  "SIGINT",
  "SIGKILL",
  "SIGPIPE",
  "SIGQUIT",
  "SIGSEGV",
  "SIGTERM",
  "SIGTRAP",
  "SIGUSR1",
  "SIGUSR2",
  "SIGXCPU",
  "SIGXFSZ"
];
function isNonNegativeFinite(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}
function isFatalExitSignal(value) {
  return typeof value === "string" && value !== "none" && value !== "unknown" && HOST_CRASH_EXIT_SIGNALS.some((signal) => signal === value);
}
function readCommonTimes(value) {
  if (!("startedAtMs" in value) || !("crashedAtMs" in value) || !("uptimeMs" in value) || !isNonNegativeFinite(value.startedAtMs) || !isNonNegativeFinite(value.crashedAtMs) || !isNonNegativeFinite(value.uptimeMs)) {
    return null;
  }
  return {
    startedAtMs: value.startedAtMs,
    crashedAtMs: value.crashedAtMs,
    uptimeMs: value.uptimeMs
  };
}
function parseJson(raw) {
  try {
    return { kind: "parsed", value: JSON.parse(raw) };
  } catch {
    return { kind: "invalid" };
  }
}
function parseHostCrashMarker(raw) {
  const parsed = parseJson(raw);
  if (parsed.kind === "invalid") return null;
  const { value } = parsed;
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  if (!("schemaVersion" in value) || value.schemaVersion !== 1) return null;
  if (!("errorClass" in value) || !("exitSignal" in value)) return null;
  if (value.errorClass === "signal_exit" && isFatalExitSignal(value.exitSignal)) {
    const times = readCommonTimes(value);
    return times === null ? null : {
      schemaVersion: 1,
      errorClass: value.errorClass,
      exitSignal: value.exitSignal,
      ...times
    };
  }
  if ((value.errorClass === "nonzero_exit" || value.errorClass === "unexpected_clean_exit") && value.exitSignal === "none") {
    const times = readCommonTimes(value);
    return times === null ? null : {
      schemaVersion: 1,
      errorClass: value.errorClass,
      exitSignal: value.exitSignal,
      ...times
    };
  }
  if (value.errorClass !== "unobserved_exit" || value.exitSignal !== "unknown" || !("crashedAtMs" in value) || !isNonNegativeFinite(value.crashedAtMs)) {
    return null;
  }
  const startedAtMs = "startedAtMs" in value ? value.startedAtMs : void 0;
  const uptimeMs = "uptimeMs" in value ? value.uptimeMs : void 0;
  if (startedAtMs !== void 0 && !isNonNegativeFinite(startedAtMs) || uptimeMs !== void 0 && !isNonNegativeFinite(uptimeMs)) {
    return null;
  }
  return {
    schemaVersion: 1,
    errorClass: value.errorClass,
    exitSignal: value.exitSignal,
    ...startedAtMs === void 0 ? {} : { startedAtMs },
    crashedAtMs: value.crashedAtMs,
    ...uptimeMs === void 0 ? {} : { uptimeMs }
  };
}
function hostCrashMarkerMetadata(marker17) {
  return {
    kind: "process_exit",
    error_class: marker17.errorClass,
    exit_signal: marker17.exitSignal,
    ...marker17.startedAtMs === void 0 ? {} : { started_at_ms: String(Math.round(marker17.startedAtMs)) },
    crashed_at_ms: String(Math.round(marker17.crashedAtMs)),
    ...marker17.uptimeMs === void 0 ? {} : { uptime_ms: String(Math.round(marker17.uptimeMs)) }
  };
}
function createHostCrashMarkerStore(path29 = getHostCrashMarkerPath()) {
  return {
    read: async () => {
      try {
        return { kind: "present", raw: await (0, import_promises24.readFile)(path29, "utf8") };
      } catch (error4) {
        if (error4 instanceof Error && "code" in error4 && error4.code === "ENOENT") {
          return { kind: "absent" };
        }
        return { kind: "unavailable" };
      }
    },
    delete: async () => {
      try {
        await (0, import_promises24.rm)(path29, { force: true });
        return "deleted";
      } catch {
        return "unavailable";
      }
    }
  };
}
async function deleteIfUnchanged(store, raw) {
  const current = await store.read();
  if (current.kind === "unavailable") return "failed";
  if (current.kind === "absent") return "deleted";
  if (current.raw !== raw) return "changed";
  return await store.delete() === "deleted" ? "deleted" : "failed";
}
async function forwardHostCrashMarkerWith(forwarder) {
  const read = await forwarder.store.read();
  if (read.kind === "unavailable") return "deferred";
  if (read.kind === "absent") return "absent";
  const { raw } = read;
  if (forwarder.wasForwarded(raw)) {
    const deletion2 = await deleteIfUnchanged(forwarder.store, raw);
    if (deletion2 === "failed") return "delete_deferred";
    return deletion2 === "changed" ? "pending" : "delivered";
  }
  const marker17 = parseHostCrashMarker(raw);
  if (marker17 === null) {
    forwarder.markForwarded(raw);
    const deletion2 = await deleteIfUnchanged(forwarder.store, raw);
    if (deletion2 === "failed") return "delete_deferred";
    return deletion2 === "changed" ? "pending" : "parse_error";
  }
  if (!await forwarder.emit(marker17)) return "deferred";
  forwarder.markForwarded(raw);
  const deletion = await deleteIfUnchanged(forwarder.store, raw);
  if (deletion === "failed") return "delete_deferred";
  return deletion === "changed" ? "pending" : "delivered";
}

// src/host/extensions/telemetry/host-diagnostic-telemetry.ts
function hostDiagnosticTelemetry(diagnostic) {
  return {
    level: diagnostic.kind === "send_ledger_degraded" ? "error" : "warn",
    event: HOST_DIAGNOSTIC_EVENT,
    metadata: {
      kind: diagnostic.kind,
      stage: diagnostic.stage,
      agent_id: diagnostic.agentId,
      reason: diagnostic.reason,
      error_class: diagnostic.errorClass
    }
  };
}

// src/host/extensions/telemetry/host-event-bus-telemetry.ts
function hostEventBusTelemetry(report) {
  return {
    level: "error",
    event: HOST_EVENT_BUS_EVENT,
    metadata: {
      kind: report.kind,
      topic: report.topic,
      error_class: report.errorClass
    }
  };
}

// src/host/extensions/telemetry/host-extension-diagnostic-telemetry.ts
function hostExtensionDiagnosticTelemetry(diagnostic) {
  switch (diagnostic.extension) {
    case "box_store":
      return {
        level: "warn",
        event: BOX_STORE_DIAGNOSTIC_EVENT,
        metadata: { kind: diagnostic.kind, error_class: diagnostic.errorClass }
      };
    case "automation_cloud_sync":
      return {
        level: "error",
        event: AUTOMATION_CLOUD_SYNC_EVENT,
        metadata: {
          operation: diagnostic.operation,
          agent_id: diagnostic.agentId,
          error_type: diagnostic.errorType,
          error_code: diagnostic.errorCode
        }
      };
    case "managed_setup":
      return {
        level: diagnostic.kind === "managed_skills" ? "error" : "warn",
        event: MANAGED_SETUP_LOAD_FAILED_EVENT,
        metadata: { kind: diagnostic.kind, error_class: diagnostic.errorClass }
      };
    case "attachments":
      return {
        level: "warn",
        event: ATTACHMENT_READ_MISS_EVENT,
        metadata: {
          kind: diagnostic.kind,
          has_active: String(diagnostic.hasActive)
        }
      };
    case "action_audit":
      return {
        level: "error",
        event: ACTION_AUDIT_DROP_EVENT,
        metadata: { error_class: diagnostic.errorClass }
      };
    case "mcp":
      return {
        level: "info",
        event: MCP_HOST_EDGE_FAILED_EVENT,
        metadata: { leg: diagnostic.leg, error_class: diagnostic.errorClass }
      };
  }
}

// src/host/extensions/telemetry/journal-outcome-telemetry.ts
function corruptTailKind(cause) {
  return cause !== void 0 && "tail" in cause ? cause.tail : void 0;
}
function journalOutcomeLevel(report) {
  if (report.outcome === "failed") return "error";
  const tail = corruptTailKind(report.cause);
  if (tail !== void 0 && tail !== "missing") return "warn";
  return "info";
}
function journalOutcomeTelemetry(report) {
  return {
    level: journalOutcomeLevel(report),
    event: JOURNAL_OUTCOME_EVENT,
    metadata: {
      op: report.op,
      outcome: report.outcome,
      conversation_id: report.conversationId,
      entry_count: report.entryCount !== void 0 ? String(report.entryCount) : void 0,
      bytes: report.bytes !== void 0 ? String(report.bytes) : void 0,
      duration_ms: String(Math.round(report.durationMs)),
      ...report.cause !== void 0 ? sandErrorTags(report.cause) : {}
    }
  };
}

// src/host/extensions/telemetry/lifecycle-telemetry.ts
function hostStartupTelemetry(metadata, hostBuiltAtMs) {
  return {
    level: "info",
    event: HOST_STARTUP_EVENT,
    metadata: {
      host_built_at_ms: hostBuiltAtMs,
      ...metadata
    }
  };
}
function hostLifecycleTelemetry(report) {
  let level = "info";
  if (report.outcome === "stuck") level = "warn";
  if (report.outcome === "failed") level = "error";
  const errorTags = report.outcome === "completed" ? {} : sandErrorTags(report.error);
  return {
    level,
    event: HOST_LIFECYCLE_EVENT,
    metadata: {
      phase: report.phase,
      outcome: report.outcome,
      duration_ms: String(report.durationMs),
      plugin_count: report.outcome === "completed" && report.phase === "plugin_graph" ? String(report.pluginCount) : void 0,
      entry_count: report.outcome === "completed" && report.phase === "transcript_read" ? String(report.entryCount) : void 0,
      ...errorTags
    }
  };
}
function daemonPingTelemetry(report) {
  return {
    level: report.outcome === "ok" ? "warn" : "error",
    event: DAEMON_PING_EVENT,
    metadata: {
      outcome: report.outcome,
      attempts: String(report.attempts),
      duration_ms: String(report.durationMs),
      unready_duration_ms: String(report.unreadyDurationMs),
      readiness_state: report.readinessState,
      target: report.target,
      cause: report.outcome === "ok" ? void 0 : report.causeSummary
    }
  };
}
function boxImageCheckTelemetry(report) {
  let level = "info";
  let errorTags = {};
  if (report.outcome === "timeout" || report.outcome === "failed") {
    level = "warn";
    errorTags = sandErrorTags(report.error);
  }
  return {
    level,
    event: BOX_IMAGE_CHECK_EVENT,
    metadata: {
      trigger: report.trigger,
      outcome: report.outcome,
      duration_ms: String(report.durationMs),
      skip_reason: report.outcome === "skipped" ? report.skipReason : void 0,
      ...errorTags
    }
  };
}
function boxInfrastructureTelemetry(event) {
  switch (event.kind) {
    case "boot_stage":
      return {
        level: event.stage === "ready" ? "warn" : "info",
        event: BOX_BOOT_STAGE_EVENT,
        metadata: {
          stage: event.stage,
          duration_ms: String(event.durationMs)
        }
      };
    case "boot_failure":
      return {
        level: "error",
        event: BOX_BOOT_FAILURE_EVENT,
        metadata: {
          stage: event.stage,
          reason: event.reason,
          duration_ms: String(event.durationMs)
        }
      };
    case "egress_tunnel":
      return {
        level: event.outcome === "ready" ? "info" : "warn",
        event: EGRESS_TUNNEL_EVENT,
        metadata: {
          outcome: event.outcome,
          attempt: String(event.attempt),
          exit_status: event.exitStatus !== void 0 ? String(event.exitStatus) : void 0,
          runtime_s: event.runtimeS !== void 0 ? String(event.runtimeS) : void 0
        }
      };
    case "host_boot_fetch": {
      let level = "info";
      if (event.outcome === "fallback") level = "warn";
      if (event.outcome === "restore_failed") level = "error";
      return {
        level,
        event: HOST_BOOT_FETCH_EVENT,
        metadata: {
          outcome: event.outcome,
          reason: event.reason,
          duration_ms: String(event.durationMs),
          swap_ms: event.swapMs !== void 0 ? String(event.swapMs) : void 0,
          from_version: event.fromVersion,
          to_version: event.toVersion
        }
      };
    }
    case "exec_daemon_restart":
      return {
        level: "error",
        event: EXEC_DAEMON_RESTART_EVENT,
        metadata: {
          restart_attempt: String(event.restartAttempt),
          runtime_s: String(event.runtimeS),
          cause: event.cause,
          exit_status: String(event.exitStatus)
        }
      };
    case "supervisor_restart":
      return {
        level: "error",
        event: SUPERVISOR_RESTART_EVENT,
        metadata: {
          restart_attempt: String(event.restartAttempt),
          runtime_s: String(event.runtimeS),
          cause: event.cause,
          exit_status: String(event.exitStatus)
        }
      };
    case "cookie_persist": {
      let level = "warn";
      if (event.outcome === "failed") level = "error";
      return {
        level,
        event: COOKIE_PERSIST_EVENT,
        metadata: {
          phase: event.phase,
          outcome: event.outcome,
          seed_cookies: String(event.seedCookies),
          injected: event.injected !== void 0 ? String(event.injected) : void 0,
          missing_after: event.missingAfter !== void 0 ? String(event.missingAfter) : void 0,
          attempts: event.attempts !== void 0 ? String(event.attempts) : void 0
        }
      };
    }
    case "process_crash":
      return {
        level: "warn",
        event: BOX_PROCESS_CRASH_EVENT,
        metadata: {
          binary: event.binary,
          signal: event.signal,
          count: String(event.count)
        }
      };
    default: {
      const _exhaustive = event;
      return _exhaustive;
    }
  }
}

// src/host/extensions/telemetry/local-exec-telemetry.ts
function refusalError(cause) {
  switch (cause) {
    case "no_providers":
      return SandError.localExecNoProviders();
    case "stale_heartbeat":
      return SandError.localExecProvidersStale();
    case "computer_unknown":
      return SandError.localExecComputerUnknown();
  }
}
function localExecRefusedTelemetry(report) {
  return {
    level: "warn",
    event: LOCAL_EXEC_REFUSED_EVENT,
    metadata: {
      cause: report.cause,
      site: report.site,
      conversation_id: report.conversationId,
      provider_count: String(report.providerCount),
      live_provider_count: String(report.liveProviderCount),
      ever_registered: String(report.everRegistered),
      empty_for_ms: report.emptyForMs !== void 0 ? String(Math.round(report.emptyForMs)) : void 0,
      ...sandErrorTags(refusalError(report.cause))
    }
  };
}
function localExecFailedTelemetry(report) {
  return {
    level: "warn",
    event: LOCAL_EXEC_FAILED_EVENT,
    metadata: {
      error_class: report.errorClass,
      errno: report.errno,
      site: report.site,
      surface: "external",
      conversation_id: report.conversationId
    }
  };
}
function localExecProviderTelemetry(report) {
  const supervised = report.phase === "hello" && report.supervised !== void 0 ? String(report.supervised) : void 0;
  return {
    level: "info",
    event: LOCAL_EXEC_PROVIDER_EVENT,
    metadata: {
      phase: report.phase,
      provider_id: report.providerId,
      provider_count: String(report.providerCount),
      ...report.phase === "hello" ? {
        hello_delay_ms: String(Math.round(report.helloDelayMs)),
        computer_id_present: String(report.computerIdPresent),
        rehello: String(report.rehello),
        supervised,
        variant: report.variant
      } : {},
      ...report.phase === "detached" ? {
        age_ms: String(Math.round(report.ageMs)),
        had_hello: String(report.hadHello),
        has_heartbeat: String(report.hasHeartbeat),
        was_live: String(report.wasLive),
        emptied: String(report.emptied)
      } : {}
    }
  };
}

// src/host/extensions/telemetry/memory-synthesis-telemetry.ts
function memorySynthesisTelemetry(report) {
  if (report.outcome === "skipped_gate") {
    return {
      level: "info",
      event: MEMORY_SYNTHESIS_EVENT,
      metadata: { outcome: report.outcome }
    };
  }
  if (report.outcome === "shed") {
    return {
      level: "warn",
      event: MEMORY_SYNTHESIS_EVENT,
      metadata: {
        outcome: report.outcome,
        ...sandErrorTags(report.cause),
        item_count: String(report.itemCount)
      }
    };
  }
  return {
    level: report.outcome === "failed" ? "warn" : "info",
    event: MEMORY_SYNTHESIS_EVENT,
    metadata: {
      outcome: report.outcome,
      ...report.outcome === "failed" ? sandErrorTags(report.cause) : {},
      duration_ms: String(Math.round(report.durationMs)),
      item_count: String(report.itemCount)
    }
  };
}

// src/host/extensions/telemetry/queue-telemetry-mappers.ts
function sendDispatchTelemetry(report) {
  return {
    level: "info",
    event: SEND_DISPATCH_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      send_dispatch_ms: report.dispatchMs !== void 0 ? String(Math.round(report.dispatchMs)) : void 0,
      send_dispatch_host_ms: String(Math.round(report.hostDispatchMs)),
      skew: String(report.skew),
      skew_reason: report.skewReason,
      skew_bucket: report.skewBucket,
      is_fork: String(report.isFork),
      model_id: report.modelId,
      trace_id: report.traceId,
      span_id: report.spanId
    }
  };
}
function queueAcceptedTelemetry(report) {
  return {
    level: "info",
    event: QUEUE_ACCEPTED_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      lane: report.lane,
      source: report.source,
      position: String(report.position),
      depth_user: String(report.depthUser),
      depth_agent: String(report.depthAgent),
      depth_background: String(report.depthBackground),
      has_active: String(report.hasActive)
    }
  };
}
function queueDequeuedTelemetry(report) {
  return {
    level: "info",
    event: QUEUE_DEQUEUED_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      lane: report.lane,
      source: report.source,
      queue_wait_ms: String(Math.round(report.queueWaitMs)),
      accepted_to_run_ms: report.acceptedToRunMs !== void 0 ? String(Math.round(report.acceptedToRunMs)) : void 0,
      jumped_background: String(report.jumpedBackground),
      depth_user: String(report.depthUser),
      depth_agent: String(report.depthAgent),
      depth_background: String(report.depthBackground)
    }
  };
}
function queueWatchdogTelemetry(report) {
  return {
    level: report.stage === "late_settle" ? "info" : "warn",
    event: QUEUE_WATCHDOG_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      stage: report.stage,
      active_lane: report.activeLane,
      active_source: report.activeSource,
      active_runtime_ms: String(Math.round(report.activeRuntimeMs)),
      waiting_user_age_ms: report.waitingUserAgeMs !== void 0 ? String(Math.round(report.waitingUserAgeMs)) : void 0,
      interrupted: report.interrupted !== void 0 ? String(report.interrupted) : void 0
    }
  };
}
function ackObligationTelemetry(report) {
  return {
    level: report.outcome === "lost" ? "warn" : "info",
    event: ACK_OBLIGATION_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      outcome: report.outcome,
      age_ms: report.ageMs !== void 0 ? String(Math.round(report.ageMs)) : void 0,
      coalesced_count: report.coalescedCount !== void 0 ? String(report.coalescedCount) : void 0,
      redrive_attempts: report.redriveAttempts !== void 0 ? String(report.redriveAttempts) : void 0,
      time_to_first_visible_ack_ms: report.timeToFirstVisibleAckMs !== void 0 ? String(Math.round(report.timeToFirstVisibleAckMs)) : void 0,
      interrupt_to_replacement_ack_ms: report.interruptToReplacementAckMs !== void 0 ? String(Math.round(report.interruptToReplacementAckMs)) : void 0,
      reason: report.reason
    }
  };
}
function pendingWakeTelemetry(report) {
  return {
    level: report.outcome === "persist_failed" || report.outcome === "rearm_failed" || report.outcome === "pruned" ? "warn" : "info",
    event: PENDING_WAKE_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      outcome: report.outcome,
      kind: report.kind,
      work_id: report.workId,
      age_ms: report.ageMs !== void 0 ? String(Math.round(report.ageMs)) : void 0,
      reason: report.reason,
      quiet_origin: report.isQuietOrigin != null ? String(report.isQuietOrigin) : void 0
    }
  };
}

// src/host/extensions/telemetry/revival-telemetry-mappers.ts
function subagentRevivalTelemetry(report) {
  return {
    level: report.outcome === "dropped" && report.reason !== "agent_deleted" ? "warn" : "info",
    event: SUBAGENT_REVIVAL_EVENT,
    metadata: {
      conversation_id: report.parentAgentId,
      outcome: report.outcome,
      completion_count: String(report.completionCount),
      subagent_type: report.subagentType,
      subagent_agent_id: report.subagentAgentId,
      reason: report.reason,
      sent_message_count: report.sentMessageCount != null ? String(report.sentMessageCount) : void 0,
      quiet_origin: report.isQuietOrigin != null ? String(report.isQuietOrigin) : void 0
    }
  };
}
function shellRevivalTelemetry(report) {
  return {
    level: report.outcome === "dropped" && report.reason !== "agent_gone" ? "warn" : "info",
    event: SHELL_REVIVAL_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      outcome: report.outcome,
      completion_count: String(report.completionCount),
      sent_message_count: report.sentMessageCount != null ? String(report.sentMessageCount) : void 0,
      quiet_origin: report.isQuietOrigin != null ? String(report.isQuietOrigin) : void 0,
      reason: report.reason
    }
  };
}

// src/host/extensions/telemetry/search-index-health-telemetry.ts
var WARN_KINDS2 = /* @__PURE__ */ new Set([
  "dispose_drain_cut",
  "worker_terminate_failed",
  "job_retry"
]);
function searchIndexHealthTelemetry(report) {
  return {
    level: WARN_KINDS2.has(report.kind) ? "warn" : "error",
    event: SEARCH_INDEX_HEALTH_EVENT,
    metadata: {
      kind: report.kind,
      stage: report.stage,
      error_class: report.errorClass,
      count: report.count != null ? String(report.count) : void 0
    }
  };
}

// src/host/extensions/telemetry/session-diagnostic-telemetry.ts
var WARN_KINDS3 = /* @__PURE__ */ new Set([
  "open_io_retry",
  "wal_unavailable",
  "quarantine_copied",
  "stat_failed",
  "path_stat_failed",
  "connector_secrets_unreadable",
  "fallback_adopt_failed",
  "placeholder_check_failed",
  "degraded"
]);
var EVENT_BY_FAMILY = {
  store_db: SESSION_STORE_DB_EVENT,
  maintenance: SESSION_MAINTENANCE_EVENT,
  materialize: SESSION_MATERIALIZE_EVENT,
  summary_build: SESSION_SUMMARY_BUILD_EVENT
};
function sessionDiagnosticTelemetry(report) {
  const level = WARN_KINDS3.has(report.kind) ? "warn" : "error";
  if (report.family === "store_db") {
    return {
      level,
      event: EVENT_BY_FAMILY[report.family],
      metadata: {
        kind: report.kind,
        agent_id: report.agentId,
        error_class: report.errorClass,
        outcome: report.outcome,
        quarantine: report.quarantine,
        salvaged_kv: report.salvagedKv != null ? String(report.salvagedKv) : void 0,
        salvaged_blobs: report.salvagedBlobs != null ? String(report.salvagedBlobs) : void 0,
        salvaged_transcript: report.salvagedTranscript != null ? String(report.salvagedTranscript) : void 0
      }
    };
  }
  return {
    level,
    event: EVENT_BY_FAMILY[report.family],
    metadata: {
      kind: report.kind,
      agent_id: report.agentId,
      error_class: report.errorClass
    }
  };
}

// src/host/extensions/telemetry/turn-empty-delivery-telemetry.ts
function turnEmptyDeliveryTelemetry(report) {
  return {
    level: "warn",
    event: TURN_EMPTY_DELIVERY_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      request_id: report.requestId,
      source: report.source,
      request_source: report.requestSource,
      reply_nudge_attempts: report.replyNudgeAttempts !== void 0 ? String(report.replyNudgeAttempts) : void 0,
      redrive_attempts: report.redriveAttempts !== void 0 ? String(report.redriveAttempts) : void 0,
      tool_call_count: String(report.toolCallCount),
      stream_output_produced: String(report.streamOutputProduced),
      duration_ms: String(Math.round(report.durationMs)),
      ack_outstanding: String(report.ackOutstanding)
    }
  };
}

// src/host/runner/turn-usage.ts
var BIGINT_ZERO4 = BigInt(0);
var MAX_SAFE_TOKEN_COUNT = BigInt(Number.MAX_SAFE_INTEGER);
function toSafeTokenCount(value) {
  if (value <= BIGINT_ZERO4) return 0;
  if (value >= MAX_SAFE_TOKEN_COUNT) return Number.MAX_SAFE_INTEGER;
  return Number(value);
}
function turnUsageFromTurnEnded(fields) {
  if (fields.inputTokens == null && fields.outputTokens == null && fields.cacheReadTokens == null && fields.cacheWriteTokens == null && fields.reasoningTokens == null) {
    return void 0;
  }
  return {
    inputTokens: toSafeTokenCount(fields.inputTokens ?? BIGINT_ZERO4),
    outputTokens: toSafeTokenCount(fields.outputTokens ?? BIGINT_ZERO4),
    cacheReadTokens: toSafeTokenCount(fields.cacheReadTokens ?? BIGINT_ZERO4),
    cacheWriteTokens: toSafeTokenCount(fields.cacheWriteTokens ?? BIGINT_ZERO4),
    ...fields.reasoningTokens != null ? { reasoningTokens: toSafeTokenCount(fields.reasoningTokens) } : {}
  };
}
function totalInputTokens(usage) {
  return usage.inputTokens;
}
function addTokenCounts(left, right) {
  return Math.min(Number.MAX_SAFE_INTEGER, left + right);
}
function mergeTurnUsage(current, next) {
  if (current == null) return next;
  if (next == null) return current;
  const reasoningTokens = current.reasoningTokens == null && next.reasoningTokens == null ? void 0 : addTokenCounts(current.reasoningTokens ?? 0, next.reasoningTokens ?? 0);
  return {
    inputTokens: addTokenCounts(current.inputTokens, next.inputTokens),
    outputTokens: addTokenCounts(current.outputTokens, next.outputTokens),
    cacheReadTokens: addTokenCounts(current.cacheReadTokens, next.cacheReadTokens),
    cacheWriteTokens: addTokenCounts(current.cacheWriteTokens, next.cacheWriteTokens),
    ...reasoningTokens != null ? { reasoningTokens } : {}
  };
}

// src/host/extensions/telemetry/turn-telemetry-mappers.ts
function usageTokenTags(usage) {
  if (usage == null) return {};
  return {
    input_tokens: String(usage.inputTokens),
    output_tokens: String(usage.outputTokens),
    cache_read_tokens: String(usage.cacheReadTokens),
    cache_write_tokens: String(usage.cacheWriteTokens),
    reasoning_tokens: usage.reasoningTokens != null ? String(usage.reasoningTokens) : void 0,
    total_input_tokens: String(totalInputTokens(usage))
  };
}
function turnInterruptTelemetry(report) {
  return {
    level: "info",
    event: TURN_INTERRUPT_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      reason: report.reason,
      had_active_run: String(report.hadActiveRun),
      was_in_flight: String(report.wasInFlight)
    }
  };
}
function turnAwaitTelemetry(report) {
  return {
    level: "info",
    event: TURN_AWAIT_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      block_until_ms: String(report.blockUntilMs),
      outcome: report.outcome,
      await_index: String(report.awaitIndex)
    }
  };
}
var BOUNDED_ERROR_TYPE = /^[0-9A-Za-z._|:-]{1,64}$/;
function turnRetryTelemetry(report) {
  return {
    level: report.outcome === "retried" ? "info" : "warn",
    event: TURN_RETRY_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      outcome: report.outcome,
      attempt: String(report.attempt),
      max_attempts: String(report.maxAttempts),
      error_type: BOUNDED_ERROR_TYPE.test(report.errorType) ? report.errorType : "error",
      error_code: report.errorCode,
      cause: report.cause,
      delay_ms: report.delayMs != null ? String(Math.round(report.delayMs)) : void 0,
      server_paced: report.serverPaced != null ? String(report.serverPaced) : void 0
    }
  };
}
function userMessageReceivedTelemetry(report) {
  return {
    level: "info",
    event: USER_MESSAGE_RECEIVED_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      was_in_flight: String(report.wasInFlight)
    }
  };
}
function closingSendNudgeTelemetry(report) {
  return {
    level: !report.delivered && !report.aborted ? "warn" : "info",
    event: CLOSING_SEND_NUDGE_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      delivered: String(report.delivered),
      sent_message_count: String(report.sentMessageCount),
      aborted: String(report.aborted)
    }
  };
}
function ttftTelemetry(report) {
  return {
    level: "info",
    event: TTFT_EVENT,
    metadata: {
      conversation_id: report.conversationId,
      ttft_ms: report.ttftMs !== void 0 ? String(Math.round(report.ttftMs)) : void 0,
      skew: String(report.skew),
      skew_reason: report.skewReason,
      chunk_type: report.chunkType,
      is_fork: String(report.isFork),
      model_id: report.modelId,
      trace_id: report.traceId,
      span_id: report.spanId
    }
  };
}
function turnUsageTelemetry(report) {
  const usage = report.usage;
  return {
    level: "info",
    event: TURN_USAGE_EVENT,
    metadata: {
      schema_version: TURN_USAGE_SCHEMA_VERSION,
      conversation_id: report.conversationId,
      source: report.source,
      request_id: report.requestId,
      has_request_id: String(report.requestId != null),
      request_id_count: String(report.requestIdCount),
      turn_ended_seq: String(report.turnEndedSeq),
      has_usage: String(usage != null),
      ...usageTokenTags(usage)
    }
  };
}
function computerUseUsageTelemetry(report) {
  const usage = report.usage;
  return {
    level: report.outcome === "error" ? "warn" : "info",
    event: COMPUTER_USE_USAGE_EVENT,
    metadata: {
      schema_version: "1",
      parent_agent_id: report.parentAgentId,
      subagent_agent_id: report.subagentAgentId,
      subagent_type: report.subagentType,
      request_id: report.subagentRequestId,
      model_id: report.modelId,
      outcome: report.outcome,
      duration_ms: String(Math.round(report.durationMs)),
      tool_call_count: String(report.toolCallCount),
      turn_ended_count: String(report.turnEndedCount),
      has_usage: String(usage != null),
      ...usageTokenTags(usage)
    }
  };
}

// src/host/extensions/telemetry/webauthn-proxy-telemetry.ts
var KNOWN_DOM_ERROR_NAMES = [
  "NotAllowedError",
  "InvalidStateError",
  "NotSupportedError",
  "SecurityError",
  "AbortError",
  "ConstraintError",
  "DataError",
  "TimeoutError",
  "NetworkError",
  "OperationError",
  "UnknownError"
];
var brandedDomError = brandedEnumOf(KNOWN_DOM_ERROR_NAMES, "OtherError");
var brandedSignErrorClass = brandedEnumOf(WEBAUTHN_SIGN_ERROR_CLASSES, "other");
function causeError(cause, rawDomErrorName, rawSignErrorClass) {
  switch (cause) {
    case "no_provider":
      return SandError.webauthnNoProvider();
    case "provider_stale":
      return SandError.webauthnProviderStale();
    case "dispatch_failed":
      return SandError.webauthnDispatchFailed();
    case "timeout":
      return SandError.webauthnCeremonyTimedOut();
    case "consent_declined":
      return SandError.webauthnConsentDeclined();
    case "sign_failed":
      return SandError.webauthnSignFailed({
        domError: brandedDomError(rawDomErrorName),
        signErrorClass: brandedSignErrorClass(rawSignErrorClass)
      });
    case "desktop_failed":
      return SandError.webauthnDesktopFailed({
        domError: brandedDomError(rawDomErrorName),
        signErrorClass: brandedSignErrorClass(rawSignErrorClass)
      });
  }
}
function webauthnProxyTelemetry(report) {
  return {
    level: report.outcome === "failed" || report.outcome === "timeout" ? "warn" : "info",
    event: WEBAUTHN_PROXY_EVENT,
    metadata: {
      stage: report.stage,
      outcome: report.outcome,
      origin_class: report.originClass,
      ceremony_kind: report.ceremonyKind,
      request_id: report.requestId,
      elapsed_ms: String(Math.round(report.elapsedMs)),
      provider_count: report.providerCount !== void 0 ? String(report.providerCount) : void 0,
      live_provider_count: report.liveProviderCount !== void 0 ? String(report.liveProviderCount) : void 0,
      ...report.cause !== void 0 ? sandErrorTags(causeError(report.cause, report.rawDomErrorName, report.rawSignErrorClass)) : {}
    }
  };
}

// src/host/extensions/telemetry/structured-log-telemetry.ts
function getHostBuiltAtMs() {
  return true ? "1786556440000" : void 0;
}
var TELEMETRY_FLUSH_TICK_MS = 3e3;
var HOST_IDENTITY_HOLD_BACKSTOP_MS = 9e4;
var MAX_HOST_LOG_LENGTH = 2048;
var MAX_ERROR_DETAIL_MESSAGE_LENGTH = 1024;
var MAX_ERROR_DETAIL_STACK_LENGTH = 4096;
var TOOL_CALL_MS_CAP = 24 * 60 * 60 * 1e3;
function cappedToolCallMs(ms2) {
  return String(Math.min(Math.max(0, Math.round(ms2)), TOOL_CALL_MS_CAP));
}
function errorDetailTags(error4, detail) {
  return {
    error_code: sandErrorWireCode(error4),
    error_message: truncateStructuredLogValue(detail.message, MAX_ERROR_DETAIL_MESSAGE_LENGTH),
    error_stack: detail.stack !== void 0 ? truncateStructuredLogValue(detail.stack, MAX_ERROR_DETAIL_STACK_LENGTH) : void 0
  };
}
var SandStructuredLogTelemetry = class {
  transport;
  activeTurnsByConversation = /* @__PURE__ */ new Map();
  constructor(options2) {
    const transportOptions = {
      key: SAND_LOG_KEY,
      platformTags: {
        client: SAND_CLIENT_TYPE,
        "client.type": SAND_CLIENT_TYPE,
        client_version: getSandClientVersion(),
        app_version: options2.appVersion ?? (true ? "0.18.0" : "unknown"),
        arch: process.arch,
        platform: process.platform,
        ...options2.identityTags ?? resolveSandBoxIdentityTags()
      },
      createClient: options2.createClient ?? (() => createSandCursorBackendClient(AnalyticsService, {
        getAccessToken: async (request3) => {
          try {
            return await options2.getAccessToken(request3);
          } catch {
            return "";
          }
        },
        getMachineId: options2.getMachineId
      })),
      polling: options2.flushPolling,
      submitDeadline: options2.submitDeadline,
      disabled: process.env.SAND_DISABLE_TELEMETRY === "1"
    };
    this.transport = options2.holdFlushForHostBundleIdentity === true ? new StructuredLogTransport({
      ...transportOptions,
      holdForIdentity: true,
      identityHoldExpiry: options2.identityHoldExpiry
    }) : new StructuredLogTransport({
      ...transportOptions,
      holdForIdentity: false
    });
  }
  // Record the in-box host's bundle identity — the REAL on-disk host-bundle
  // version (git sha), the baked build time, and the authoritative box store id —
  // so it is stamped onto EVERY event (at flush time; see flush()), using the
  // SAME field names (`host_bundle_version` / `host_built_at_ms` / `box_store_id`)
  // the sparse `sand.host.*` events already use, so cross-event joins line up.
  // This is what makes the ACTIVE-fleet events (`sand.send_dispatch` /
  // `sand.ttft` / turns) directly countable + joinable by host version and box —
  // "how many boxes run a pre-fix host" becomes one query over the well-populated
  // send_dispatch event, and a host-upgrade sweep is verifiable — without leaning
  // on the dev-heavy host.* events.
  // It ALSO makes `@box_store_id` reliably present on `sand.host.*` events even
  // for laptop/dev hosts with no SAND_BOX_STORE_ID env (resolveBoxStoreId), and
  // `@host_built_at_ms` makes host AGE derivable on any host event.
  // The identity resolves asynchronously, so this is called only AFTER some
  // producers have started; because it is applied at FLUSH time (not snapshotted
  // at enqueue), events already queued before this call still ship with it. And
  // for an instance that opts into `holdFlushForHostBundleIdentity` (the in-box
  // host), the flush is HELD until this runs, so not even an early debounced /
  // batch flush can ship a batch before the identity is known — the early-boot
  // host.startup / box-store events are covered regardless of ordering OR flush
  // timing. Purely additive: empty values are dropped (a laptop host with no
  // resolvable id keeps whatever the env-derived tags were), and at flush the
  // per-event/platform tags win on any key clash, so an absent id never clobbers
  // an env-provided one.
  setHostBundleIdentity(identity) {
    this.transport.setIdentityTags({
      host_bundle_version: identity.hostBundleVersion,
      host_built_at_ms: getHostBuiltAtMs(),
      box_store_id: identity.boxStoreId
    });
  }
  startTurn(start) {
    const turn = new SandTurnTelemetryImpl(this, start, () => {
      if (this.activeTurnsByConversation.get(start.conversationId) === turn) {
        this.activeTurnsByConversation.delete(start.conversationId);
      }
    });
    this.activeTurnsByConversation.set(start.conversationId, turn);
    return turn;
  }
  reportToolCallError(report) {
    this.enqueue("error", TOOL_CALL_ERROR_EVENT, {
      conversation_id: report.conversationId,
      request_id: report.requestId,
      tool_name: report.toolName,
      tool_call_id: report.toolCallId,
      error_class: report.errorClass,
      duration_ms: report.durationMs !== void 0 ? cappedToolCallMs(report.durationMs) : void 0,
      connector: report.connector
    });
  }
  reportToolCallStalled(report) {
    this.enqueue("warn", TOOL_CALL_STALLED_EVENT, {
      conversation_id: report.conversationId,
      request_id: report.requestId,
      tool_name: report.toolName,
      tool_call_id: report.toolCallId,
      connector: report.connector,
      elapsed_ms: cappedToolCallMs(report.elapsedMs)
    });
  }
  reportToolCallStarted(report) {
    this.enqueue("info", TOOL_CALL_STARTED_EVENT, {
      conversation_id: report.conversationId,
      request_id: report.requestId,
      tool_name: report.toolName,
      tool_call_id: report.toolCallId,
      surface: report.surface
    });
  }
  reportAgentError(report) {
    this.enqueue("error", AGENT_ERROR_EVENT, {
      source: report.source,
      conversation_id: report.conversationId,
      request_id: report.requestId,
      ...sandErrorTags(report.error)
    });
    if (report.detail !== void 0) {
      this.enqueue("error", AGENT_ERROR_DETAIL_EVENT, {
        source: report.source,
        conversation_id: report.conversationId,
        request_id: report.requestId,
        ...errorDetailTags(report.error, report.detail)
      });
    }
  }
  reportAutoReviewApproval(report) {
    const { event, metadata } = autoReviewApprovalTelemetry(report);
    this.enqueue("info", event, metadata);
  }
  reportAutoReviewDisplayRecheckFailed(report) {
    this.enqueue("info", AUTO_REVIEW_DISPLAY_RECHECK_FAILED_EVENT, {
      conversation_id: report.conversationId,
      surface: "computer"
    });
  }
  reportAutoReviewExpireSweepFailed(report) {
    this.enqueue("warn", AUTO_REVIEW_EXPIRE_SWEEP_FAILED_EVENT, {
      stage: report.stage,
      error_class: report.errorClass
    });
  }
  reportBoxStoreSyncCycle(level, metadata) {
    this.enqueue(level, BOX_STORE_SYNC_EVENT, metadata);
  }
  reportBoxStoreDbCapture(level, metadata) {
    this.enqueue(level, BOX_STORE_DB_CAPTURE_EVENT, metadata);
  }
  reportBoxStoreManifestConflict(level, metadata) {
    this.enqueue(level, BOX_STORE_MANIFEST_CONFLICT_EVENT, metadata);
  }
  reportChromeSessionStage(level, metadata) {
    this.enqueue(level, CHROME_SESSION_STAGE_EVENT, metadata);
  }
  reportSessionDiagnostic(report) {
    const telemetry = sessionDiagnosticTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportConversationGc(report) {
    const telemetry = conversationGcTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportSearchIndexHealth(report) {
    const telemetry = searchIndexHealthTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportHostEventBusFailure(report) {
    const telemetry = hostEventBusTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportHostExtensionDiagnostic(diagnostic) {
    const telemetry = hostExtensionDiagnosticTelemetry(diagnostic);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportExperimentsDiagnostic(diagnostic) {
    const telemetry = experimentsDiagnosticTelemetry(diagnostic);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportHostDiagnostic(diagnostic) {
    const telemetry = hostDiagnosticTelemetry(diagnostic);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportHostStartup(metadata) {
    const entry = hostStartupTelemetry(metadata, getHostBuiltAtMs());
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportHostLifecycle(report) {
    const entry = hostLifecycleTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportHostEventLoop(report) {
    const entry = eventLoopWindowTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportBoxDiskPressure(report) {
    const event = diskPressureTelemetry(report);
    this.enqueue(event.level, "sand.box.disk_pressure", event.metadata);
  }
  reportMcpAuthCleanup(outcome, removedCount) {
    this.enqueue(outcome === "error" ? "warn" : "info", MCP_AUTH_CLEANUP_EVENT, {
      outcome,
      removed_count: String(removedCount)
    });
  }
  reportMcpDiscoveryFailed(failure2) {
    this.enqueue("warn", MCP_DISCOVERY_FAILED_EVENT, {
      error_class: failure2.errorClass,
      elapsed_ms: String(Math.round(failure2.elapsedMs)),
      served_stale: String(failure2.servedStale)
    });
  }
  reportLocalExecRefused(report) {
    const entry = localExecRefusedTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportLocalExecProvider(report) {
    const entry = localExecProviderTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportLocalExecFailed(report) {
    const entry = localExecFailedTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportWebAuthnProxy(report) {
    const entry = webauthnProxyTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportConnectorAuth(report) {
    const { level, metadata } = connectorAuthTelemetry(report, "host");
    this.enqueue(level, CONNECTOR_AUTH_EVENT, metadata);
  }
  reportLocalToolPermissionStrandedRetirement() {
    this.enqueue("warn", CLIENT_RESOURCE_EVENT, {
      domain: "permissions",
      operation: "resolveLocalToolPermission",
      state: "failed",
      failure_code: "permissions/stranded-ask-retired",
      boundary: "host",
      retry_owner: "none"
    });
  }
  reportMemorySynthesis(report) {
    const entry = memorySynthesisTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportSkillPublishEdgeFailed(report) {
    this.enqueue("warn", SKILL_PUBLISH_EDGE_FAILED_EVENT, {
      stage: report.stage,
      error_class: report.errorClass
    });
  }
  reportPluginSkillsSync(report) {
    this.enqueue(report.outcome === "failed" ? "warn" : "info", PLUGIN_SKILLS_SYNC_EVENT, {
      trigger: report.trigger,
      outcome: report.outcome,
      changed: report.changed === void 0 ? void 0 : String(report.changed),
      skill_count: report.skillCount === void 0 ? void 0 : String(report.skillCount),
      error_class: report.errorClass,
      duration_ms: String(Math.round(report.durationMs))
    });
  }
  reportTeachRecordingCapStopFailed(failure2) {
    this.enqueue("warn", TEACH_RECORDING_CAP_STOP_FAILED_EVENT, {
      error_class: failure2.errorClass
    });
  }
  reportTeachRecordingStartFailed(failure2) {
    this.enqueue("warn", TEACH_RECORDING_START_FAILED_EVENT, {
      kind: failure2.kind,
      error_class: failure2.errorClass,
      window_index: failure2.windowIndex === void 0 ? void 0 : String(failure2.windowIndex),
      entry_point: failure2.entryPoint
    });
  }
  reportBoxCopyIn(level, metadata) {
    this.enqueue(level, BOX_COPY_IN_EVENT, metadata);
  }
  reportBoxRecreateDecided(metadata) {
    this.enqueue("info", BOX_RECREATE_DECIDED_EVENT, metadata);
  }
  reportInferenceCredentialRenewal(level, metadata) {
    this.enqueue(level, INFERENCE_CREDENTIAL_RENEWAL_EVENT, metadata);
  }
  reportDaemonPing(report) {
    const entry = daemonPingTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  reportBoxBootStage(report) {
    this.enqueueBoxInfrastructureEvent({
      kind: "boot_stage",
      ...report
    });
  }
  reportBoxBootFailure(report) {
    this.enqueueBoxInfrastructureEvent({
      kind: "boot_failure",
      ...report
    });
  }
  reportEgressTunnel(report) {
    this.enqueueBoxInfrastructureEvent({
      kind: "egress_tunnel",
      ...report
    });
  }
  reportHostBootFetch(report) {
    this.enqueueBoxInfrastructureEvent({
      kind: "host_boot_fetch",
      ...report
    });
  }
  reportBoxImageCheck(report) {
    const entry = boxImageCheckTelemetry(report);
    this.enqueue(entry.level, entry.event, entry.metadata);
  }
  async reportBoxBootStageConfirmed(report) {
    const entry = boxInfrastructureTelemetry({ kind: "boot_stage", ...report });
    return await this.transport.shipConfirmed(entry.level, entry.event, entry.metadata);
  }
  reportExecDaemonRestart(report) {
    this.enqueueBoxInfrastructureEvent({
      kind: "exec_daemon_restart",
      ...report
    });
  }
  reportSupervisorRestart(report) {
    this.enqueueBoxInfrastructureEvent({
      kind: "supervisor_restart",
      ...report
    });
  }
  reportGatewayCommandError(level, metadata) {
    this.enqueue(level, GATEWAY_COMMAND_ERROR_EVENT, metadata);
  }
  reportGatewayCommandTiming(level, metadata) {
    this.enqueue(level, GATEWAY_COMMAND_TIMING_EVENT, metadata);
  }
  reportAutomationRun(report) {
    const { level, event, metadata } = automationRunTelemetry(report);
    this.enqueue(level, event, metadata);
  }
  reportAutomationFireDropped(report) {
    const { level, event, metadata } = automationFireDroppedTelemetry(report);
    this.enqueue(level, event, metadata);
  }
  reportAutomationShadowPrune(report) {
    const { level, event, metadata } = automationShadowPruneTelemetry(report);
    this.enqueue(level, event, metadata);
  }
  reportAutomationLifecycle(report) {
    this.enqueue("info", AUTOMATION_LIFECYCLE_EVENT, {
      conversation_id: report.conversationId,
      automation_id: report.automationId,
      action: report.action,
      source: report.source,
      trigger_type: report.triggerType,
      scheduled_fires_next_7_days: report.scheduledFiresNext7Days != null ? String(report.scheduledFiresNext7Days) : void 0,
      fires_on_weekend: report.firesOnWeekend != null ? String(report.firesOnWeekend) : void 0,
      fires_overnight: report.firesOvernight != null ? String(report.firesOvernight) : void 0,
      age_ms: String(report.ageMs),
      recorded_run_count: String(report.recordedRunCount)
    });
  }
  reportTurnInterrupt(report) {
    const telemetry = turnInterruptTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportTurnAwait(report) {
    const telemetry = turnAwaitTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportTurnRetry(report) {
    if (report.outcome === "retried") {
      this.activeTurnsByConversation.get(report.conversationId)?.noteRetry(report);
    }
    const telemetry = turnRetryTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportUserMessageReceived(report) {
    const telemetry = userMessageReceivedTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportClosingSendNudge(report) {
    const telemetry = closingSendNudgeTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportSubagentRevival(report) {
    const telemetry = subagentRevivalTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportShellRevival(report) {
    const telemetry = shellRevivalTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportTtft(report) {
    const telemetry = ttftTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportSendDispatch(report) {
    const telemetry = sendDispatchTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportQueueAccepted(report) {
    const telemetry = queueAcceptedTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportQueueDequeued(report) {
    const telemetry = queueDequeuedTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportQueueWatchdog(report) {
    const telemetry = queueWatchdogTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportAckObligation(report) {
    const telemetry = ackObligationTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportPendingWake(report) {
    const telemetry = pendingWakeTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportTurnUsage(report) {
    const telemetry = turnUsageTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportTurnEmptyDelivery(report) {
    const { level, event, metadata } = turnEmptyDeliveryTelemetry(report);
    this.enqueue(level, event, metadata);
  }
  reportJournalOutcome(report) {
    const { level, event, metadata } = journalOutcomeTelemetry(report);
    this.enqueue(level, event, metadata);
  }
  reportComputerUseUsage(report) {
    const telemetry = computerUseUsageTelemetry(report);
    this.enqueue(telemetry.level, telemetry.event, telemetry.metadata);
  }
  reportAgentOpen(report) {
    this.enqueue("info", AGENT_OPEN_EVENT, {
      conversation_id: report.conversationId,
      duration_ms: String(report.durationMs),
      entry_count: String(report.entryCount),
      was_active: String(report.wasActive)
    });
  }
  reportHostCrash(kind) {
    this.enqueue("error", HOST_CRASH_EVENT, { kind });
  }
  async reportHostProcessExitConfirmed(marker17) {
    return await this.transport.shipConfirmed("error", HOST_CRASH_EVENT, {
      ...hostCrashMarkerMetadata(marker17),
      ...sandErrorTags(SandError.unregistered())
    });
  }
  // Carries the violation name only — frames, messages, and stacks embed host
  // filesystem paths, so reportHostCrash's omission shape applies verbatim.
  reportInvariantViolation({ name: name17 }) {
    this.enqueue("error", HOST_INVARIANT_VIOLATION_EVENT, { name: name17 });
  }
  reportHostUpgrade(metadata) {
    this.enqueue(metadata.outcome === "failed" ? "warn" : "info", HOST_UPGRADE_EVENT, metadata);
  }
  async reportHostUpgradeConfirmed(metadata) {
    return await this.transport.shipConfirmed(
      metadata.outcome === "failed" ? "warn" : "info",
      HOST_UPGRADE_EVENT,
      metadata
    );
  }
  reportBoxHelp(report) {
    this.enqueue("info", BOX_HELP_EVENT, {
      conversation_id: report.conversationId,
      snapshot_captured: String(report.snapshotCaptured),
      "meta.reason": report.reason
    });
  }
  reportBotBlock(report) {
    this.enqueue("warn", BOT_BLOCK_EVENT, {
      conversation_id: report.conversationId,
      family: report.family,
      confidence: report.confidence
    });
    this.enqueue("warn", BOT_BLOCK_DETAIL_EVENT, {
      conversation_id: report.conversationId,
      family: report.family,
      blocked_host: report.blockedHost,
      blocked_url: report.blockedUrl
    });
  }
  reportHostLog(level, line, metadata) {
    this.enqueue(level, HOST_LOG_EVENT, {
      text: truncateStructuredLogValue(line, MAX_HOST_LOG_LENGTH),
      ...metadata
    });
  }
  reportBoxLogBatch(records, onEntrySettled) {
    for (const record3 of records) {
      switch (record3.kind) {
        case "log":
          this.enqueue(
            "info",
            BOX_LOG_EVENT,
            {
              source: record3.source,
              text: truncateStructuredLogValue(record3.line, MAX_HOST_LOG_LENGTH)
            },
            onEntrySettled
          );
          break;
        case "infrastructure":
          this.enqueueBoxInfrastructureEvent(record3.event, onEntrySettled);
          break;
        default: {
          const _exhaustive = record3;
          return _exhaustive;
        }
      }
    }
  }
  reportBoxLogShip(report, onSettled) {
    const telemetry = boxLogShipTelemetry(report);
    this.enqueue(telemetry.level, telemetry.message, telemetry.metadata, onSettled);
  }
  reportDesktopHealth(level, metadata) {
    this.enqueue(level, DESKTOP_HEALTH_EVENT, metadata);
  }
  emitTurnEvent(event, metadata) {
    this.enqueue("info", event, metadata);
  }
  setFlushTickListener(listener) {
    this.transport.setFlushTickListener(listener);
  }
  async dispose() {
    await this.transport.dispose();
  }
  enqueueBoxInfrastructureEvent(event, onSettled) {
    const entry = boxInfrastructureTelemetry(event);
    this.enqueue(entry.level, entry.event, entry.metadata, onSettled);
  }
  enqueue(level, message, metadata, onSettled) {
    this.transport.enqueue(level, message, metadata, onSettled);
  }
};
var SandTurnTelemetryImpl = class {
  telemetry;
  start;
  onFinalized;
  startedAt = Date.now();
  model;
  requestId;
  startEmitted = false;
  finalized = false;
  retryCount = 0;
  backoffTotalMs = 0;
  retryCause;
  constructor(telemetry, start, onFinalized) {
    this.telemetry = telemetry;
    this.start = start;
    this.onFinalized = onFinalized;
    this.model = start.model;
    if (this.model !== void 0) this.emitStart();
  }
  noteRetry(report) {
    if (this.finalized) return;
    this.retryCount += 1;
    this.backoffTotalMs += report.delayMs ?? 0;
    if (report.cause !== void 0) this.retryCause = report.cause;
  }
  setModel(modelId) {
    if (modelId.length === 0) return;
    this.model = modelId;
    this.emitStart();
  }
  setRequestId(requestId2) {
    if (this.requestId === void 0 && requestId2.length > 0) {
      this.requestId = requestId2;
    }
  }
  finalize(outcome, error4, detail) {
    if (this.finalized) return;
    this.finalized = true;
    this.onFinalized();
    this.emitStart();
    const metadata = {
      ...this.baseTags(),
      outcome: error4 !== void 0 ? "error" : outcome,
      duration_ms: String(Date.now() - this.startedAt)
    };
    if (this.retryCount > 0) {
      metadata.retry_count = String(this.retryCount);
      metadata.backoff_total_ms = String(Math.round(this.backoffTotalMs));
      metadata.retry_cause = this.retryCause;
    }
    if (error4 !== void 0) {
      Object.assign(metadata, sandErrorTags(error4));
    }
    this.telemetry.emitTurnEvent(TURN_OUTCOME_EVENT, metadata);
    if (error4 !== void 0 && detail !== void 0) {
      this.telemetry.emitTurnEvent(TURN_OUTCOME_DETAIL_EVENT, {
        ...this.baseTags(),
        ...errorDetailTags(error4, detail)
      });
    }
  }
  baseTags() {
    return {
      turn_type: this.start.turnType,
      conversation_id: this.start.conversationId,
      request_id: this.requestId,
      model_intent: this.model
    };
  }
  emitStart() {
    if (this.startEmitted) return;
    this.startEmitted = true;
    this.telemetry.emitTurnEvent(TURN_START_EVENT, this.baseTags());
  }
};

// src/host/extensions/box-store-sync/box-object-store.ts
var import_node_fs16 = require("node:fs");
var import_promises28 = require("node:fs/promises");
var import_node_path43 = require("node:path");
var import_promises29 = require("node:stream/promises");

// src/host/extensions/box-store-sync/agent-store-sand-files.ts
var import_node_fs14 = require("node:fs");
var import_promises25 = require("node:fs/promises");
var import_node_http = __toESM(require("node:http"), 1);
var import_node_https = __toESM(require("node:https"), 1);
var import_node_path42 = require("node:path");
var import_node_stream4 = require("node:stream");
var import_promises26 = require("node:stream/promises");
init_cursor_inference();

// src/host/sha256.ts
var import_node_crypto12 = require("node:crypto");
function sha256Hex(data) {
  return (0, import_node_crypto12.createHash)("sha256").update(data).digest("hex");
}

// src/host/extensions/box-store-sync/box-store-diagnostics.ts
var pinnedReporter = null;
function pinBoxStoreDiagnosticsReporter(reporter) {
  pinnedReporter = reporter;
}
function reportBoxStoreDiagnostic(diagnostic) {
  pinnedReporter?.(diagnostic);
}

// src/host/extensions/box-store-sync/box-store-sync-error.ts
var SandBoxStoreSyncError = class extends Error {
};

// src/host/extensions/box-store-sync/files.ts
var SAND_FILES_MAX_BYTES = 16 * 1024 * 1024;

// src/host/extensions/box-store-sync/agent-store-sand-files.ts
function createAgentStoreClient(deps) {
  const transport = new BcsAgentStoreTransport({
    transport: createSandBackendTransport({
      getAccessToken: deps.getAccessToken,
      getMachineId: deps.getMachineId
    }),
    rpcTimeoutMs: AGENT_STORE_SYNC_CLIENT_CONFIG_DEFAULTS.rpcTimeoutMs
  });
  return new TokenCachingAgentStoreClient(transport, {});
}
function sandAgentStorePresignedUrlValidatorForCurrentBackend() {
  return createAgentStorePresignedUrlValidatorForBackend(getSandInferenceBackendUrl());
}
var AgentStoreMutableWriteEtags = class {
  etags = /* @__PURE__ */ new Map();
  get(sourceId, relPath) {
    return this.etags.get(`${sourceId}\0${relPath}`);
  }
  set(sourceId, relPath, etag) {
    this.etags.set(`${sourceId}\0${relPath}`, etag);
  }
  delete(sourceId, relPath) {
    this.etags.delete(`${sourceId}\0${relPath}`);
  }
};
async function presignSingleWrite(client, sourceId, file2, precondition) {
  const [presigned] = await client.presignWrites({
    agentId: sourceId,
    files: [{ ...file2, ...precondition }]
  });
  if (presigned == null) {
    throw new SandBoxStoreSyncError(`agent-store presign returned no write for ${file2.relPath}`);
  }
  return presigned;
}
function presignHasConditionalHeaders2(presigned) {
  return Object.keys(presigned.headers ?? {}).some((name17) => {
    const key = name17.toLowerCase();
    return key === "if-match" || key === "if-none-match";
  });
}
function warnIfConflictProtectionDowngraded(presigned, _relPath) {
  if (presigned.conflict != null) return;
  if (presignHasConditionalHeaders2(presigned)) return;
  reportBoxStoreDiagnostic({ extension: "box_store", kind: "conflict_protection_downgraded" });
}
function primaryPutHeaders(presigned) {
  return presigned.headers != null ? { ...presigned.headers } : { "x-amz-meta-content-sha256": presigned.sha };
}
function isConditionalWriteRejection(status) {
  return status === 412 || status === 409;
}
async function resolveMutableWriteBaseline(client, sourceId, relPath, etags) {
  const known = etags.get(sourceId, relPath);
  if (known !== void 0) {
    return { precondition: { baseEtag: known }, source: "session" };
  }
  const probe = await probeAgentStoreObject({
    client,
    agentId: sourceId,
    relPath,
    fetchImpl: fetch,
    validatePresignedUrl: sandAgentStorePresignedUrlValidatorForCurrentBackend()
  });
  if (probe.kind === "absent") {
    return { precondition: { expectAbsent: true }, source: "absent" };
  }
  return { precondition: { baseEtag: probe.etag }, source: "probe" };
}
async function putConflictObject(client, sourceId, file2, precondition, conflict, data) {
  let target = conflict;
  let response = await fetch(target.url, {
    method: "PUT",
    headers: { ...target.headers ?? {} },
    body: Buffer.from(data)
  });
  if (isConditionalWriteRejection(response.status)) {
    const fresh = await presignSingleWrite(client, sourceId, file2, precondition);
    if (fresh.conflict == null) {
      throw new SandBoxStoreSyncError(
        `agent-store conflict write for ${file2.relPath} collided and the fresh presign returned no conflict instruction`
      );
    }
    target = fresh.conflict;
    response = await fetch(target.url, {
      method: "PUT",
      headers: { ...target.headers ?? {} },
      body: Buffer.from(data)
    });
  }
  if (!response.ok) {
    throw new SandBoxStoreSyncError(
      `agent-store conflict write failed for ${file2.relPath} -> ${target.relPath}: ${response.status}`
    );
  }
  return target.relPath;
}
async function putAgentStoreObject(args) {
  const { client, sourceId, relPath, data, etags } = args;
  const file2 = {
    relPath,
    sha: sha256Hex(data),
    size: data.byteLength
  };
  const { precondition, source: baselineSource } = await resolveMutableWriteBaseline(
    client,
    sourceId,
    relPath,
    etags
  );
  const presigned = await presignSingleWrite(client, sourceId, file2, precondition);
  if (presigned.conflict == null && presignHasConditionalHeaders2(presigned)) {
    throw new SandBoxStoreSyncError(
      `agent-store presign for ${relPath} carries a conditional header but no conflict instruction`
    );
  }
  warnIfConflictProtectionDowngraded(presigned, relPath);
  const put = () => fetch(presigned.url, {
    method: "PUT",
    headers: primaryPutHeaders(presigned),
    body: Buffer.from(data)
  });
  let response = await put();
  if (response.status === 409) {
    response = await put();
  }
  if (isConditionalWriteRejection(response.status)) {
    etags.delete(sourceId, relPath);
    client.invalidateListCache?.({ agentId: sourceId });
    if (presigned.conflict == null) {
      throw new SandBoxStoreSyncError(
        `agent-store write failed for ${relPath}: ${response.status}`
      );
    }
    const conflictRelPath = await putConflictObject(
      client,
      sourceId,
      file2,
      precondition,
      presigned.conflict,
      data
    );
    reportBoxStoreDiagnostic({ extension: "box_store", kind: "write_conflict_preserved" });
    return {
      outcome: "conflict",
      conflictRelPath,
      baseEtag: "baseEtag" in precondition ? precondition.baseEtag : null,
      baselineSource
    };
  }
  if (!response.ok) {
    throw new SandBoxStoreSyncError(`agent-store write failed for ${relPath}: ${response.status}`);
  }
  const etag = normalizeS3Etag(response.headers.get("etag") ?? void 0);
  if (etag.length > 0) {
    etags.set(sourceId, relPath, etag);
  } else {
    etags.delete(sourceId, relPath);
    client.invalidateListCache?.({ agentId: sourceId });
  }
  return { outcome: "written" };
}
async function putAgentStoreObjectContentAddressed(args) {
  const { client, sourceId, relPath, data } = args;
  const presigned = await presignSingleWrite(
    client,
    sourceId,
    { relPath, sha: sha256Hex(data), size: data.byteLength },
    { expectAbsent: true }
  );
  warnIfConflictProtectionDowngraded(presigned, relPath);
  const put = () => fetch(presigned.url, {
    method: "PUT",
    headers: primaryPutHeaders(presigned),
    body: Buffer.from(data)
  });
  let response = await put();
  if (response.status === 409) {
    response = await put();
  }
  if (response.status === 412) {
    return;
  }
  if (!response.ok) {
    throw new SandBoxStoreSyncError(`agent-store write failed for ${relPath}: ${response.status}`);
  }
}
async function getAgentStoreObject(client, sourceId, relPath) {
  const [presigned] = await client.presignReads({
    agentId: sourceId,
    relPaths: [relPath]
  });
  if (presigned == null) return null;
  return fetchAgentStoreObjectFromUrl(presigned.url, relPath);
}
async function fetchAgentStoreObjectFromUrl(url3, label) {
  const response = await fetch(url3);
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new SandBoxStoreSyncError(`agent-store read failed for ${label}: ${response.status}`);
  }
  return new Uint8Array(await response.arrayBuffer());
}
var PRESIGN_READ_BATCH_MAX = 500;
async function presignAgentStoreReadBatch(client, sourceId, relPaths) {
  const byRelPath = /* @__PURE__ */ new Map();
  for (let i = 0; i < relPaths.length; i += PRESIGN_READ_BATCH_MAX) {
    const chunk = relPaths.slice(i, i + PRESIGN_READ_BATCH_MAX);
    const presigned = await client.presignReads({
      agentId: sourceId,
      relPaths: [...chunk]
    });
    for (const instruction of presigned) {
      byRelPath.set(instruction.relPath, {
        url: instruction.url,
        expiresAtMs: instruction.expiresAtMs
      });
    }
  }
  return byRelPath;
}
async function streamPutFromFile(url3, headers, srcPath) {
  const parsedUrl = new URL(url3);
  const transport = parsedUrl.protocol === "http:" ? import_node_http.default : import_node_https.default;
  const body = (0, import_node_fs14.createReadStream)(srcPath);
  try {
    return await new Promise((resolve30, reject2) => {
      let settled = false;
      const settle = (error4, status) => {
        if (settled) return;
        settled = true;
        if (error4 == null) resolve30(status ?? 0);
        else reject2(error4);
      };
      const request3 = transport.request(parsedUrl, { method: "PUT", headers }, (response) => {
        response.on("error", (error4) => settle(error4));
        response.resume();
        response.on("end", () => {
          settle(void 0, response.statusCode ?? 0);
        });
      });
      request3.on("error", (error4) => settle(error4));
      void (0, import_promises26.pipeline)(body, request3).catch((error4) => settle(error4));
    });
  } catch (error4) {
    body.destroy();
    throw error4;
  }
}
async function putAgentStoreObjectFromFile(args) {
  const { client, sourceId, relPath, srcPath, sha, size } = args;
  const presigned = await presignSingleWrite(
    client,
    sourceId,
    { relPath, sha, size },
    { expectAbsent: true }
  );
  warnIfConflictProtectionDowngraded(presigned, relPath);
  const headers = {
    ...primaryPutHeaders(presigned),
    "content-length": String(size)
  };
  let status = await streamPutFromFile(presigned.url, headers, srcPath);
  if (status === 409) {
    status = await streamPutFromFile(presigned.url, headers, srcPath);
  }
  if (status === 412) {
    return;
  }
  if (status < 200 || status >= 300) {
    throw new SandBoxStoreSyncError(`agent-store write failed for ${relPath}: ${status}`);
  }
}
async function getAgentStoreObjectToFile(client, sourceId, relPath, destPath, maxBytes) {
  const [presigned] = await client.presignReads({
    agentId: sourceId,
    relPaths: [relPath]
  });
  if (presigned == null) return null;
  return fetchAgentStoreObjectToFileFromUrl(presigned.url, relPath, destPath, maxBytes);
}
async function fetchAgentStoreObjectToFileFromUrl(url3, label, destPath, maxBytes) {
  const response = await fetch(url3, { redirect: "error" });
  if (response.status === 404) return null;
  if (!response.ok) {
    throw new SandBoxStoreSyncError(`agent-store read failed for ${label}: ${response.status}`);
  }
  if (response.body == null) {
    throw new SandBoxStoreSyncError(`agent-store read for ${label} returned no body`);
  }
  await (0, import_promises25.mkdir)((0, import_node_path42.dirname)(destPath), { recursive: true });
  let written = 0;
  const sizeTap = new import_node_stream4.Transform({
    transform(chunk, _encoding, callback) {
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
      written += buffer.byteLength;
      if (maxBytes != null && written > maxBytes) {
        callback(new Error(`agent-store object ${label} exceeded ${maxBytes}B`));
        return;
      }
      callback(null, buffer);
    }
  });
  await (0, import_promises26.pipeline)(
    // The global ReadableStream type and the one Readable.fromWeb expects drift
    // between TS lib versions; the runtime shape is identical (see sync-engine).
    import_node_stream4.Readable.fromWeb(response.body),
    sizeTap,
    (0, import_node_fs14.createWriteStream)(destPath)
  );
  return written;
}
async function listAgentStoreObjects(client, sourceId, prefix) {
  const response = await client.listFiles({ agentId: sourceId, relPath: prefix });
  return response.files.map((file2) => file2.relPath);
}

// src/host/extensions/box-store-sync/object-store-port.ts
var BoxStoreCanonicalWriteConflictError = class extends Error {
  key;
  conflictRelPath;
  baseEtag;
  baselineSource;
  constructor(args) {
    super(
      args.conflictRelPath == null ? `canonical write for ${args.key} lost a concurrent-write race` : `agent-store write for ${args.key} lost a concurrent-write race; content preserved at ${args.conflictRelPath}`
    );
    this.name = "BoxStoreCanonicalWriteConflictError";
    this.key = args.key;
    this.conflictRelPath = args.conflictRelPath;
    this.baseEtag = args.baseEtag ?? null;
    this.baselineSource = args.baselineSource ?? null;
  }
};

// src/host/extensions/box-store-sync/sand-box-store-files.ts
var import_node_crypto13 = require("node:crypto");
var import_node_fs15 = require("node:fs");
var import_node_http2 = __toESM(require("node:http"), 1);
var import_node_https2 = __toESM(require("node:https"), 1);
var import_promises27 = require("node:stream/promises");

