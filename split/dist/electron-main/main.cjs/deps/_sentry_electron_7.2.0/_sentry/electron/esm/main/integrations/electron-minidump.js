// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/electron-minidump.js
function hasKeys(obj) {
  return obj !== void 0 && Object.keys(obj).length > 0;
}
function getScope(options) {
  const scope = getScopeData();
  if (!scope) {
    return {};
  }
  return {
    release: options.release,
    environment: options.environment,
    /* eslint-disable @typescript-eslint/no-unsafe-member-access */
    ...hasKeys(scope.user) && { user: scope.user },
    ...hasKeys(scope.tags) && { tags: scope.tags },
    ...hasKeys(scope.extra) && { extra: scope.extra }
    /* eslint-enable @typescript-eslint/no-unsafe-member-access */
  };
}
function getNativeUploaderExtraParams(event) {
  const maxBytes = 20300;
  let buf = Buffer.from(JSON.stringify(event));
  const chunks = [];
  while (buf.length) {
    let i = buf.lastIndexOf(34, maxBytes + 1);
    if (i < 0)
      i = buf.lastIndexOf(32, maxBytes + 1);
    if (i < 0)
      i = buf.indexOf(34, maxBytes);
    if (i < 0)
      i = buf.indexOf(32, maxBytes);
    if (i < 0)
      i = maxBytes;
    chunks.push(buf.subarray(0, i + 1).toString());
    buf = buf.subarray(i + 1);
  }
  return chunks.reduce((acc, cur, i) => {
    acc[`sentry__${i + 1}`] = cur;
    return acc;
  }, {});
}
function minidumpUrlFromDsn(dsn) {
  const dsnComponents = makeDsn(dsn);
  if (!dsnComponents) {
    return void 0;
  }
  const { host, path: path19, projectId, port, protocol: protocol3, publicKey } = dsnComponents;
  return `${protocol3}://${host}${port !== "" ? `:${port}` : ""}${path19 !== "" ? `/${path19}` : ""}/api/${projectId}/minidump/?sentry_key=${publicKey}`;
}
var import_electron10, electronMinidumpIntegration;
var init_electron_minidump = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/electron-minidump.js"() {
    init_esm22();
    import_electron10 = require("electron");
    init_scope2();
    init_context4();
    init_electron_normalize();
    init_merge2();
    init_normalize4();
    init_sessions();
    electronMinidumpIntegration = defineIntegration(() => {
      let updateEpoch = 0;
      async function getNativeUploaderEvent(client, scope) {
        const { sendDefaultPii = false } = client.getOptions();
        const event = mergeEvents(await getEventDefaults(client), {
          sdk: getSdkInfo(sendDefaultPii),
          event_id: uuid42(),
          level: "fatal",
          platform: "native",
          tags: { "event.environment": "native" }
        });
        applyScopeDataToEvent(event, scope);
        delete event.sdkProcessingMetadata;
        return normalizePaths(event, import_electron10.app.getAppPath());
      }
      function updateExtraParams(client, scope) {
        updateEpoch += 1;
        const currentEpoch = updateEpoch;
        getNativeUploaderEvent(client, scope).then((event) => {
          if (currentEpoch !== updateEpoch) {
            return;
          }
          const mainParams = getNativeUploaderExtraParams(event);
          for (const [key, value] of Object.entries(mainParams)) {
            import_electron10.crashReporter.addExtraParameter(key, value);
          }
        }).catch((error6) => debug.error(error6));
      }
      function startCrashReporter(options) {
        const submitURL = minidumpUrlFromDsn(options.dsn || "");
        if (!submitURL) {
          debug.log("Invalid DSN. Cannot start Electron crashReporter");
          return;
        }
        const globalExtra = { sentry___initialScope: JSON.stringify(getScope(options)) };
        debug.log("Starting Electron crashReporter");
        import_electron10.crashReporter.start({
          companyName: "",
          ignoreSystemCrashHandler: true,
          productName: import_electron10.app.name || import_electron10.app.getName(),
          submitURL,
          uploadToServer: true,
          compress: true,
          globalExtra
        });
      }
      function setupScopeListener(client) {
        addScopeListener((scope) => {
          updateExtraParams(client, scope);
        });
      }
      return {
        name: "ElectronMinidump",
        setup(client) {
          if (process.mas) {
            return;
          }
          const clientOptions = client.getOptions();
          if (!clientOptions?.dsn) {
            throw new Error("Attempted to enable Electron native crash reporter but no DSN was supplied");
          }
          startCrashReporter(clientOptions);
          import_electron10.app.on("render-process-gone", (_2, __, details) => {
            if (CRASH_REASONS.includes(details.reason)) {
              sessionCrashed();
            }
          });
          setupScopeListener(client);
          unreportedDuringLastSession(import_electron10.crashReporter.getLastCrashReport()?.date).then((crashed) => {
            return checkPreviousSession(crashed);
          }, debug.error);
        }
      };
    });
  }
});

