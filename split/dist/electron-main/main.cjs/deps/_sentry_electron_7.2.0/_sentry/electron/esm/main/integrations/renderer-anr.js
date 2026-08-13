// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/renderer-anr.js
function log6(message, ...args) {
  debug.log(`[Renderer Event Loop Block] ${message}`, ...args);
}
function nativeStackTraceCapture(contents, pausedStack) {
  return () => {
    captureRendererStackFrames(contents).then((frames) => {
      if (frames) {
        pausedStack(frames);
      }
    }).catch(() => {
    });
  };
}
function debuggerStackTraceCapture(contents, pausedStack) {
  log6("Connecting to debugger");
  contents.debugger.attach("1.3");
  const scripts = /* @__PURE__ */ new Map();
  const getModuleFromFilename2 = createGetModuleFromFilename(import_electron22.app.getAppPath());
  contents.debugger.on("message", (_2, method, params) => {
    if (method === "Debugger.scriptParsed") {
      const param = params;
      scripts.set(param.scriptId, param.url);
    } else if (method === "Debugger.paused") {
      const param = params;
      if (param.reason !== "other") {
        return;
      }
      const callFrames = [...param.callFrames];
      contents.debugger.sendCommand("Debugger.resume").then(null, () => {
      });
      const stackFrames = stripSentryFramesAndReverse(callFrames.map((frame) => callFrameToStackFrame(frame, scripts.get(frame.location.scriptId), getModuleFromFilename2)));
      pausedStack(stackFrames);
    }
  });
  contents.debugger.sendCommand("Debugger.enable").catch(() => {
  });
  return () => {
    if (contents.isDestroyed()) {
      return;
    }
    log6("Pausing debugger to capture stack trace");
    return contents.debugger.sendCommand("Debugger.pause");
  };
}
function createHrTimer() {
  let lastPoll = process.hrtime();
  return {
    getTimeMs: () => {
      const [seconds, nanoSeconds] = process.hrtime(lastPoll);
      return Math.floor(seconds * 1e3 + nanoSeconds / 1e6);
    },
    reset: () => {
      lastPoll = process.hrtime();
    }
  };
}
function createRendererEventLoopBlockStatusHandler(client) {
  const integration = client.getIntegrationByName(INTEGRATION_NAME12);
  return integration?.createRendererEventLoopBlockStatusHandler();
}
var import_electron22, INTEGRATION_NAME12, rendererEventLoopBlockIntegration;
var init_renderer_anr = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/renderer-anr.js"() {
    init_esm22();
    init_esm26();
    import_electron22 = require("electron");
    init_electron_normalize();
    init_header_injection();
    init_sessions();
    init_stack_parse2();
    INTEGRATION_NAME12 = "RendererEventLoopBlock";
    rendererEventLoopBlockIntegration = defineIntegration((options = {}) => {
      const rendererWatchdogTimers = /* @__PURE__ */ new Map();
      let clientOptions;
      function getRendererName(contents) {
        return clientOptions?.getRendererName?.(contents);
      }
      function sendRendererEventLoopBlockEvent(contents, blockedMs, frames) {
        sessionAnr();
        const rendererName = getRendererName(contents) || "renderer";
        const event = {
          level: "error",
          exception: {
            values: [
              {
                type: "ApplicationNotResponding",
                value: `Application Not Responding for at least ${blockedMs} ms`,
                stacktrace: { frames },
                mechanism: {
                  // This ensures the UI doesn't say 'Crashed in' for the stack trace
                  type: "ANR"
                }
              }
            ]
          },
          tags: {
            "event.process": rendererName
          }
        };
        captureEvent(event);
      }
      return {
        name: INTEGRATION_NAME12,
        setup: (client) => {
          clientOptions = client.getOptions();
          if (ELECTRON_MAJOR_VERSION >= 34) {
            import_electron22.app.commandLine.appendSwitch("enable-features", "DocumentPolicyIncludeJSCallStacksInCrashReports");
            if (options.captureNativeStacktrace) {
              import_electron22.app.on("ready", () => {
                clientOptions?.getSessions().forEach((sesh) => addHeaderToSession(sesh, "Document-Policy", "include-js-call-stacks-in-crash-reports"));
              });
            }
          }
        },
        createRendererEventLoopBlockStatusHandler: () => {
          return (message, contents) => {
            let watchdog = rendererWatchdogTimers.get(contents);
            function disable2() {
              watchdog?.enabled(false);
            }
            function enable2() {
              watchdog?.enabled(true);
            }
            if (watchdog === void 0) {
              log6("Renderer sent first status message", message.config);
              let pauseAndCapture;
              if (message.config.captureStackTrace) {
                const stackCaptureImpl = options.captureNativeStacktrace && ELECTRON_MAJOR_VERSION >= 34 ? nativeStackTraceCapture : debuggerStackTraceCapture;
                pauseAndCapture = stackCaptureImpl(contents, (frames) => {
                  log6("Event captured with stack frames");
                  sendRendererEventLoopBlockEvent(contents, message.config.anrThreshold, frames);
                });
              }
              watchdog = watchdogTimer(createHrTimer, 100, message.config.anrThreshold, async () => {
                log6("Watchdog timeout");
                if (pauseAndCapture) {
                  pauseAndCapture();
                } else {
                  log6("Capturing event");
                  sendRendererEventLoopBlockEvent(contents, message.config.anrThreshold);
                }
              });
              contents.once("destroyed", () => {
                rendererWatchdogTimers?.delete(contents);
                import_electron22.powerMonitor.off("suspend", disable2);
                import_electron22.powerMonitor.off("resume", enable2);
                import_electron22.powerMonitor.off("lock-screen", disable2);
                import_electron22.powerMonitor.off("unlock-screen", enable2);
              });
              contents.once("blur", disable2);
              contents.once("focus", enable2);
              import_electron22.powerMonitor.on("suspend", disable2);
              import_electron22.powerMonitor.on("resume", enable2);
              import_electron22.powerMonitor.on("lock-screen", disable2);
              import_electron22.powerMonitor.on("unlock-screen", enable2);
              rendererWatchdogTimers.set(contents, watchdog);
            }
            watchdog.poll();
            if (message.status !== "alive") {
              log6(`Renderer visibility changed '${message.status}'`);
              watchdog.enabled(message.status === "visible");
            }
          };
        }
      };
    });
  }
});

