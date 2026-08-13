// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/ipc.js
function newProtocolRenderer() {
  KNOWN_RENDERERS = KNOWN_RENDERERS || /* @__PURE__ */ new Set();
  WINDOW_ID_TO_WEB_CONTENTS = WINDOW_ID_TO_WEB_CONTENTS || /* @__PURE__ */ new Map();
  for (const wc of import_electron24.webContents.getAllWebContents()) {
    const wcId = wc.id;
    if (KNOWN_RENDERERS.has(wcId)) {
      continue;
    }
    if (!wc.isDestroyed()) {
      wc.executeJavaScript("window.__SENTRY_RENDERER_ID__").then((windowId) => {
        if (windowId && KNOWN_RENDERERS && WINDOW_ID_TO_WEB_CONTENTS) {
          KNOWN_RENDERERS.add(wcId);
          WINDOW_ID_TO_WEB_CONTENTS.set(windowId, wcId);
          wc.once("destroyed", () => {
            KNOWN_RENDERERS?.delete(wcId);
            WINDOW_ID_TO_WEB_CONTENTS?.delete(windowId);
          });
        }
      }, debug.error);
    }
  }
}
function captureEventFromRenderer(options, event, dynamicSamplingContext, attachments, contents) {
  const process4 = contents ? options?.getRendererName?.(contents) || "renderer" : "renderer";
  event.breadcrumbs = event.breadcrumbs || [];
  delete event.environment;
  delete event.sdk?.name;
  delete event.sdk?.version;
  delete event.sdk?.packages;
  if (dynamicSamplingContext) {
    event.sdkProcessingMetadata = { ...event.sdkProcessingMetadata, dynamicSamplingContext };
  }
  captureEvent(mergeEvents(event, { tags: { "event.process": process4 } }), { attachments });
}
function handleEnvelope(client, options, env, contents) {
  const envelope = parseEnvelope(env);
  const [envelopeHeader] = envelope;
  const dynamicSamplingContext = envelopeHeader.trace;
  if (dynamicSamplingContext) {
    if (!cached_public_key) {
      const dsn = client.getDsn();
      cached_public_key = dsn?.publicKey;
    }
    dynamicSamplingContext.release = options.release;
    dynamicSamplingContext.environment = options.environment;
    dynamicSamplingContext.public_key = cached_public_key;
  }
  const eventAndAttachments = eventFromEnvelope(envelope);
  if (eventAndAttachments) {
    const [event, attachments, profile] = eventAndAttachments;
    if (profile) {
      rendererProfileFromIpc(event, profile);
    }
    captureEventFromRenderer(options, event, dynamicSamplingContext, attachments, contents);
  } else {
    const normalizedEnvelope = normalizeReplayEnvelope(options, envelope, import_electron24.app.getAppPath());
    void getClient()?.getTransport()?.send(normalizedEnvelope);
  }
}
function hasKeys2(obj) {
  return obj != void 0 && Object.keys(obj).length > 0;
}
function handleScope(options, jsonScope) {
  let sentScope;
  try {
    sentScope = JSON.parse(jsonScope);
  } catch {
    debug.warn("sentry-electron received an invalid scope message");
    return;
  }
  const scope = getCurrentScope();
  if (hasKeys2(sentScope.user)) {
    scope.setUser(sentScope.user);
  }
  if (hasKeys2(sentScope.tags)) {
    scope.setTags(sentScope.tags);
  }
  if (hasKeys2(sentScope.extra)) {
    scope.setExtras(sentScope.extra);
  }
  for (const attachment of sentScope.attachments || []) {
    scope.addAttachment(attachment);
  }
  const breadcrumb = sentScope.breadcrumbs.pop();
  if (breadcrumb) {
    scope.addBreadcrumb(breadcrumb, options?.maxBreadcrumbs || 100);
  }
}
function handleLogFromRenderer(client, options, log8, contents) {
  const process4 = contents ? options?.getRendererName?.(contents) || "renderer" : "renderer";
  log8.attributes = log8.attributes || {};
  if (options.release) {
    log8.attributes["sentry.release"] = { value: options.release, type: "string" };
  }
  if (options.environment) {
    log8.attributes["sentry.environment"] = { value: options.environment, type: "string" };
  }
  log8.attributes["sentry.sdk.name"] = { value: "sentry.javascript.electron", type: "string" };
  log8.attributes["sentry.sdk.version"] = { value: SDK_VERSION2, type: "string" };
  log8.attributes["electron.process"] = { value: process4, type: "string" };
  const osDeviceAttributes = getOsDeviceLogAttributes(client);
  if (osDeviceAttributes["os.name"]) {
    log8.attributes["os.name"] = { value: osDeviceAttributes["os.name"], type: "string" };
  }
  if (osDeviceAttributes["os.version"]) {
    log8.attributes["os.version"] = { value: osDeviceAttributes["os.version"], type: "string" };
  }
  if (osDeviceAttributes["device.brand"]) {
    log8.attributes["device.brand"] = { value: osDeviceAttributes["device.brand"], type: "string" };
  }
  if (osDeviceAttributes["device.model"]) {
    log8.attributes["device.model"] = { value: osDeviceAttributes["device.model"], type: "string" };
  }
  if (osDeviceAttributes["device.family"]) {
    log8.attributes["device.family"] = { value: osDeviceAttributes["device.family"], type: "string" };
  }
  _INTERNAL_captureSerializedLog(client, log8);
}
function configureProtocol(client, ipcUtil, options) {
  if (import_electron24.app.isReady()) {
    throw new Error("Sentry SDK should be initialized before the Electron app 'ready' event is fired");
  }
  const scheme = {
    scheme: ipcUtil.namespace,
    privileges: { bypassCSP: true, corsEnabled: true, supportFetchAPI: true, secure: true }
  };
  import_electron24.protocol.registerSchemesAsPrivileged([scheme]);
  import_electron24.protocol.registerSchemesAsPrivileged = new Proxy(import_electron24.protocol.registerSchemesAsPrivileged, {
    apply: (target, __, args) => {
      target([...args[0], scheme]);
    }
  });
  const rendererStatusChanged = createRendererEventLoopBlockStatusHandler(client);
  import_electron24.app.whenReady().then(() => {
    for (const sesh of options.getSessions()) {
      registerProtocol(sesh.protocol, ipcUtil.namespace, (request3) => {
        const getWebContents = () => {
          const webContentsId = request3.windowId ? WINDOW_ID_TO_WEB_CONTENTS?.get(request3.windowId) : void 0;
          return webContentsId ? import_electron24.webContents.fromId(webContentsId) : void 0;
        };
        const data = request3.body;
        if (ipcUtil.urlMatches(request3.url, "start")) {
          newProtocolRenderer();
        } else if (ipcUtil.urlMatches(request3.url, "scope") && data) {
          handleScope(options, data.toString());
        } else if (ipcUtil.urlMatches(request3.url, "envelope") && data) {
          handleEnvelope(client, options, data, getWebContents());
        } else if (ipcUtil.urlMatches(request3.url, "structured-log") && data) {
          handleLogFromRenderer(client, options, JSON.parse(data.toString()), getWebContents());
        } else if (rendererStatusChanged && ipcUtil.urlMatches(request3.url, "status") && data) {
          const contents = getWebContents();
          if (contents) {
            const status = JSON.parse(data.toString()).status;
            rendererStatusChanged(status, contents);
          }
        }
      });
    }
  }).catch((error6) => debug.error(error6));
}
function configureClassic(client, ipcUtil, options) {
  import_electron24.ipcMain.on(ipcUtil.createKey("start"), ({ sender }) => {
    const id = sender.id;
    KNOWN_RENDERERS = KNOWN_RENDERERS || /* @__PURE__ */ new Set();
    if (KNOWN_RENDERERS.has(id)) {
      return;
    }
    if (!sender.isDestroyed()) {
      KNOWN_RENDERERS.add(id);
      sender.once("destroyed", () => {
        KNOWN_RENDERERS?.delete(id);
      });
    }
  });
  import_electron24.ipcMain.on(ipcUtil.createKey("scope"), (_2, jsonScope) => handleScope(options, jsonScope));
  import_electron24.ipcMain.on(ipcUtil.createKey("envelope"), ({ sender }, env) => handleEnvelope(client, options, env, sender));
  import_electron24.ipcMain.on(ipcUtil.createKey("structured-log"), ({ sender }, log8) => handleLogFromRenderer(client, options, log8, sender));
  const rendererStatusChanged = createRendererEventLoopBlockStatusHandler(client);
  if (rendererStatusChanged) {
    import_electron24.ipcMain.on(ipcUtil.createKey("status"), ({ sender }, status) => rendererStatusChanged(status, sender));
  }
}
function configureIPC(client, options) {
  const ipcUtil = ipcChannelUtils(options.ipcNamespace);
  if ((options.ipcMode & IPCMode.Protocol) > 0) {
    configureProtocol(client, ipcUtil, options);
  }
  if ((options.ipcMode & IPCMode.Classic) > 0) {
    configureClassic(client, ipcUtil, options);
  }
}
var import_electron24, KNOWN_RENDERERS, WINDOW_ID_TO_WEB_CONTENTS, cached_public_key;
var init_ipc2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/ipc.js"() {
    init_esm22();
    init_esm26();
    import_electron24 = require("electron");
    init_envelope5();
    init_ipc();
    init_electron_normalize();
    init_renderer_anr();
    init_renderer_profiling();
    init_log();
    init_merge2();
    init_normalize4();
    init_version4();
  }
});

