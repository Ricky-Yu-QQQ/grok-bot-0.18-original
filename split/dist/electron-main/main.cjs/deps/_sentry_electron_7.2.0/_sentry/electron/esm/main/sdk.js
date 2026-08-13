// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/sdk.js
function getDefaultIntegrations(options) {
  const integrations = [
    // Electron integrations
    sentryMinidumpIntegration(),
    electronBreadcrumbsIntegration(),
    electronNetIntegration(),
    electronContextIntegration(),
    childProcessIntegration2(),
    onUncaughtExceptionIntegration2(),
    preloadInjectionIntegration(),
    additionalContextIntegration(),
    screenshotsIntegration(),
    gpuContextIntegration(),
    rendererEventLoopBlockIntegration(),
    // Main process sessions
    mainProcessSessionIntegration(),
    // Node integrations
    eventFiltersIntegration(),
    functionToStringIntegration(),
    linkedErrorsIntegration(),
    consoleIntegration(),
    nativeNodeFetchIntegration(),
    onUnhandledRejectionIntegration(),
    contextLinesIntegration(),
    localVariablesIntegration(),
    nodeContextIntegration({ cloudResource: false }),
    // We want paths to be normailzed after we've captured context
    normalizePathsIntegration()
  ];
  if (options.attachScreenshot) {
    integrations.push(screenshotsIntegration());
  }
  if (options.enableRendererProfiling) {
    integrations.push(rendererProfilingIntegration());
  }
  return integrations;
}
function init(userOptions) {
  const [major3 = 0] = process.versions.electron.split(".").map(Number);
  if (major3 < 23) {
    throw new Error("Sentry Electron SDK requires Electron 23 or higher");
  }
  const optionsWithDefaults = {
    _metadata: { sdk: getSdkInfo(!!userOptions.sendDefaultPii) },
    ipcMode: IPCMode.Both,
    ipcNamespace: "sentry-ipc",
    release: getDefaultReleaseName(),
    environment: getDefaultEnvironment(),
    defaultIntegrations: getDefaultIntegrations(userOptions),
    transport: makeElectronOfflineTransport(),
    transportOptions: {},
    getSessions: () => [import_electron25.session.defaultSession],
    ...userOptions,
    stackParser: stackParserFromStackParserOptions(userOptions.stackParser || defaultStackParser3),
    includeServerName: false
  };
  const options = {
    ...optionsWithDefaults,
    integrations: getIntegrationsToSetup(optionsWithDefaults)
  };
  if (options.debug) {
    debug.enable();
  }
  removeRedundantIntegrations(options);
  configureUtilityProcessIPC();
  setOpenTelemetryContextAsyncContextStrategy();
  const scope = getCurrentScope();
  scope.update(options.initialScope);
  const client = new NodeClient(options);
  if (options.sendDefaultPii === true) {
    client.on("beforeSendSession", addAutoIpAddressToSession);
  }
  client.on("beforeCaptureLog", (log8) => {
    log8.attributes = {
      ...log8.attributes,
      "electron.process": "browser",
      ...getOsDeviceLogAttributes(client)
    };
  });
  scope.setClient(client);
  client.init();
  configureIPC(client, options);
  if (!options.skipOpenTelemetrySetup) {
    initOpenTelemetry(client);
  }
}
function removeRedundantIntegrations(options) {
  for (const { userAdded, toRemove } of INTEGRATION_OVERRIDES) {
    if (options.integrations.some((i) => i.name === userAdded)) {
      options.integrations = options.integrations.filter((i) => i.name !== toRemove);
    }
  }
}
var import_electron25, INTEGRATION_OVERRIDES;
var init_sdk = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/sdk.js"() {
    init_esm22();
    init_esm26();
    import_electron25 = require("electron");
    init_ipc();
    init_context4();
    init_additional_context();
    init_child_process();
    init_electron_breadcrumbs();
    init_electron_context();
    init_gpu_context();
    init_main_process_session();
    init_net_breadcrumbs();
    init_normalize_paths();
    init_onuncaughtexception();
    init_preload_injection();
    init_renderer_anr();
    init_renderer_profiling();
    init_screenshots();
    init_sentry_minidump();
    init_ipc2();
    init_log();
    init_stack_parse2();
    init_electron_offline_net();
    init_utility_processes();
    INTEGRATION_OVERRIDES = [
      { userAdded: "ElectronMinidump", toRemove: "SentryMinidump" },
      { userAdded: "BrowserWindowSession", toRemove: "MainProcessSession" }
    ];
  }
});

