// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/sentry-minidump/index.js
var import_electron8, sentryMinidumpIntegration;
var init_sentry_minidump = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/sentry-minidump/index.js"() {
    init_esm22();
    import_electron8 = require("electron");
    init_scope2();
    init_context4();
    init_electron_normalize();
    init_renderers();
    init_sessions();
    init_store();
    init_minidump_loader();
    sentryMinidumpIntegration = defineIntegration((options = {}) => {
      let minidumpsRemaining = options.maxMinidumpsPerSession || 10;
      let scopeStore;
      let scopeLastRun;
      let minidumpLoader;
      function startCrashReporter() {
        debug.log("Starting Electron crashReporter");
        import_electron8.crashReporter.start({
          companyName: "",
          ignoreSystemCrashHandler: true,
          productName: import_electron8.app.name || import_electron8.app.getName(),
          // Empty string doesn't work for Linux Crashpad and no submitURL doesn't work for older versions of Electron
          submitURL: "https://f.a.k/e",
          uploadToServer: false,
          compress: true
        });
      }
      function setupScopeListener(client) {
        function scopeChanged(scope) {
          setImmediate(async () => scopeStore?.set({
            scope,
            event: await getEventDefaults(client)
          }));
        }
        addScopeListener((scope) => {
          scopeChanged(scope);
        });
        scopeChanged(getScopeData());
      }
      async function sendNativeCrashes(client, getEvent) {
        if (minidumpsRemaining <= 0) {
          debug.log("Not sending minidumps because the limit has been reached");
        }
        const deleteAll = client.getOptions().enabled === false || minidumpsRemaining <= 0;
        let minidumpFound = false;
        await minidumpLoader?.(deleteAll, async (minidumpResult, attachment) => {
          minidumpFound = true;
          const minidumpProcess = minidumpResult.crashpadAnnotations?.process_type?.replace("-process", "");
          const event = await getEvent(minidumpProcess);
          if (minidumpResult.crashpadAnnotations) {
            const prependedAnnotations = Object.entries(minidumpResult.crashpadAnnotations).reduce((acc, [key, val]) => (acc[`crashpad.${key}`] = val, acc), {});
            event.contexts = {
              ...event.contexts,
              electron: {
                ...event.contexts?.electron,
                ...prependedAnnotations
              }
            };
          }
          if (minidumpsRemaining > 0) {
            minidumpsRemaining -= 1;
            captureEvent(event, { attachments: [attachment] });
          }
        });
        return minidumpFound;
      }
      async function sendRendererCrash(client, options2, contents, details) {
        const { getRendererName } = options2;
        await sendNativeCrashes(client, (minidumpProcess) => {
          const crashedProcess = (minidumpProcess === "renderer" && getRendererName ? getRendererName(contents) : minidumpProcess) || "unknown";
          debug.log(`'${crashedProcess}' process '${details.reason}'`);
          return {
            contexts: {
              electron: {
                crashed_url: getRendererProperties(contents.id)?.url || "unknown",
                details
              }
            },
            level: "fatal",
            // The default is javascript
            platform: "native",
            tags: {
              "event.environment": "native",
              "event.process": crashedProcess,
              "exit.reason": details.reason
            }
          };
        });
      }
      async function sendChildProcessCrash(client, details) {
        debug.log(`${details.type} process has ${details.reason}`);
        await sendNativeCrashes(client, (minidumpProcess) => ({
          contexts: {
            electron: { details }
          },
          level: "fatal",
          // The default is javascript
          platform: "native",
          tags: {
            "event.environment": "native",
            "event.process": minidumpProcess || details.type,
            "exit.reason": details.reason
          }
        }));
      }
      return {
        name: "SentryMinidump",
        setup(client) {
          if (process.mas) {
            return;
          }
          startCrashReporter();
          scopeStore = new BufferedWriteStore(getSentryCachePath(), "scope_v3", {
            scope: new Scope().getScopeData()
          });
          scopeLastRun = scopeStore.get();
          try {
            minidumpLoader = getMinidumpLoader();
          } catch (error6) {
            debug.error("Failed to create minidump loader", error6);
          }
          const options2 = client.getOptions();
          setupScopeListener(client);
          if (!options2?.dsn) {
            throw new Error("Attempted to enable Electron native crash reporter but no DSN was supplied");
          }
          trackRendererProperties();
          import_electron8.app.on("render-process-gone", async (_2, contents, details) => {
            if (EXIT_REASONS.includes(details.reason)) {
              await sendRendererCrash(client, options2, contents, details);
            }
          });
          import_electron8.app.on("child-process-gone", async (_2, details) => {
            if (EXIT_REASONS.includes(details.reason)) {
              await sendChildProcessCrash(client, details);
            }
          });
          let sessionToRestore;
          sendNativeCrashes(client, async (minidumpProcess) => {
            const event = {
              level: "fatal",
              platform: "native",
              tags: {
                "event.environment": "native",
                "event.process": minidumpProcess || "unknown"
              }
            };
            const previousRun = await scopeLastRun;
            if (previousRun) {
              if (previousRun.scope) {
                applyScopeDataToEvent(event, previousRun.scope);
              }
              event.release = previousRun.event?.release;
              event.environment = previousRun.event?.environment;
              event.contexts = previousRun.event?.contexts;
              event.sdkProcessingMetadata = {
                dynamicSamplingContext: {
                  trace_id: previousRun.scope.propagationContext.traceId,
                  release: previousRun.event?.release,
                  environment: previousRun.event?.environment,
                  public_key: client.getDsn()?.publicKey
                }
              };
            }
            sessionToRestore = await setPreviousSessionAsCurrent();
            return event;
          }).then(async (minidumpsFound) => {
            if (!minidumpsFound) {
              await previousSessionWasAbnormal();
            } else if (sessionToRestore) {
              restorePreviousSession(sessionToRestore);
            }
          }).catch((error6) => debug.error(error6));
        }
      };
    });
  }
});

