// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/preload-injection.js
function getPreloadPath() {
  try {
    return require.resolve("../../preload/default.js");
  } catch (_2) {
    try {
      const currentDir = (0, import_url2.fileURLToPath)(__import_meta_url);
      return (0, import_path14.resolve)(currentDir, "..", "..", "..", "..", "preload", "default.js");
    } catch (_3) {
    }
  }
  return void 0;
}
var import_electron11, import_fs9, import_path14, import_url2, preloadInjectionIntegration;
var init_preload_injection = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/preload-injection.js"() {
    init_esm22();
    import_electron11 = require("electron");
    import_fs9 = require("fs");
    import_path14 = require("path");
    import_url2 = require("url");
    init_ipc();
    init_electron_normalize();
    preloadInjectionIntegration = defineIntegration(() => {
      return {
        name: "PreloadInjection",
        setup(client) {
          const options = client.getOptions();
          if ((options.ipcMode & IPCMode.Classic) === 0) {
            return;
          }
          import_electron11.app.once("ready", () => {
            const path19 = getPreloadPath();
            if (path19 && typeof path19 === "string" && (0, import_path14.isAbsolute)(path19) && (0, import_fs9.existsSync)(path19)) {
              for (const sesh of options.getSessions()) {
                setPreload(sesh, path19);
              }
            } else {
              debug.log("The preload script could not be injected automatically. This is most likely caused by bundling of the main process");
            }
          });
        }
      };
    });
  }
});

