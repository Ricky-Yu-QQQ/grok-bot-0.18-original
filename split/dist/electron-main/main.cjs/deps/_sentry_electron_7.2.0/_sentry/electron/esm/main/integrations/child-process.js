// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/child-process.js
function getMessageAndSeverity(reason, process4) {
  const message = `'${process4}' process exited with '${reason}'`;
  const messageFmt = exports_exports.fmt`'${process4}' process exited with '${reason}'`;
  switch (reason) {
    case "abnormal-exit":
    case "killed":
      return { message, level: "warning", log: exports_exports.warn, messageFmt };
    case "crashed":
    case "oom":
    case "launch-failed":
    case "integrity-failure":
      return { message, level: "fatal", log: exports_exports.error, messageFmt };
    default:
      return { message, level: "debug", log: exports_exports.info, messageFmt };
  }
}
var import_electron15, DEFAULT_OPTIONS3, childProcessIntegration2;
var init_child_process = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/child-process.js"() {
    init_esm22();
    init_esm26();
    import_electron15 = require("electron");
    init_electron_normalize();
    DEFAULT_OPTIONS3 = {
      breadcrumbs: EXIT_REASONS,
      events: ["abnormal-exit", "launch-failed", "integrity-failure"]
    };
    childProcessIntegration2 = defineIntegration((userOptions = {}) => {
      const { breadcrumbs, events } = userOptions;
      const nodeIntegration = childProcessIntegration(userOptions);
      const options = {
        breadcrumbs: Array.isArray(breadcrumbs) ? breadcrumbs : breadcrumbs === false ? [] : DEFAULT_OPTIONS3.breadcrumbs,
        events: Array.isArray(events) ? events : events === false ? [] : DEFAULT_OPTIONS3.events
      };
      return {
        name: "ChildProcess",
        setup(client) {
          nodeIntegration.setup?.(client);
          const { breadcrumbs: breadcrumbs2, events: events2 } = options;
          const allReasons = Array.from(/* @__PURE__ */ new Set([...breadcrumbs2, ...events2]));
          if (allReasons.length > 0) {
            const clientOptions = client.getOptions();
            const enableLogs = !!clientOptions?.enableLogs;
            import_electron15.app.on("child-process-gone", (_2, details) => {
              const { reason } = details;
              const { message, level, log: log8, messageFmt } = getMessageAndSeverity(details.reason, details.type);
              if (events2.includes(reason)) {
                captureMessage(message, { level, tags: { "event.process": details.type } });
              }
              if (breadcrumbs2.includes(reason)) {
                addBreadcrumb({
                  type: "process",
                  category: "child-process",
                  message,
                  level,
                  data: details
                });
                if (enableLogs) {
                  log8(messageFmt, {
                    "sentry.origin": "auto.electron.child-process",
                    exitCode: details.exitCode,
                    name: details.name,
                    serviceName: details.serviceName
                  });
                }
              }
            });
            import_electron15.app.on("render-process-gone", (_2, contents, details) => {
              const { reason } = details;
              const name = clientOptions?.getRendererName?.(contents) || "renderer";
              const { message, level, log: log8, messageFmt } = getMessageAndSeverity(details.reason, name);
              if (events2.includes(reason)) {
                captureMessage(message, level);
              }
              if (breadcrumbs2.includes(reason)) {
                addBreadcrumb({
                  type: "process",
                  category: "child-process",
                  message,
                  level,
                  data: details
                });
                if (enableLogs) {
                  log8(messageFmt, {
                    "sentry.origin": "auto.electron.child-process",
                    exitCode: details.exitCode
                  });
                }
              }
            });
          }
        }
      };
    });
  }
});

