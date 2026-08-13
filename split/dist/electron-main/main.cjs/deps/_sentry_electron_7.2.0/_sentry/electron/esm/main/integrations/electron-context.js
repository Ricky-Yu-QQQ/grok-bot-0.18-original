// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/electron-context.js
function getAppMemory() {
  return import_electron19.app.getAppMetrics().reduce((acc, metric) => acc + metric.memory.workingSetSize * 1024, 0);
}
var import_electron19, electronContextIntegration;
var init_electron_context = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/electron-context.js"() {
    init_esm22();
    import_electron19 = require("electron");
    init_context4();
    init_merge2();
    electronContextIntegration = defineIntegration(() => {
      return {
        name: "ElectronContext",
        processEvent(event, _2, client) {
          delete event.contexts?.runtime;
          delete event.contexts?.app?.app_memory;
          if (event.request?.headers) {
            delete event.request.headers["User-Agent"];
          }
          const { release: release3 = getDefaultReleaseName(), environment = getDefaultEnvironment() } = client.getOptions();
          return mergeEvents({
            contexts: {
              app: {
                app_name: import_electron19.app.name || import_electron19.app.getName(),
                app_version: import_electron19.app.getVersion(),
                build_type: process.mas ? "app-store" : process.windowsStore ? "windows-store" : void 0,
                app_memory: getAppMemory(),
                app_arch: process.arch
              },
              browser: {
                name: "Chrome"
              },
              chrome: {
                name: "Chrome",
                type: "runtime",
                version: process.versions.chrome
              },
              device: {
                family: "Desktop"
              },
              node: {
                name: "Node",
                type: "runtime",
                version: process.versions.node
              },
              runtime: {
                name: "Electron",
                version: process.versions.electron
              }
            },
            environment,
            release: release3,
            tags: {
              "event.origin": "electron",
              "event.environment": "javascript",
              "event.process": "browser"
            }
          }, event);
        }
      };
    });
  }
});

