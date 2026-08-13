// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/electron-breadcrumbs.js
function normalizeOptions(options) {
  return Object.keys(options).reduce((obj, k2) => {
    if (k2 === "captureWindowTitles") {
      obj[k2] = !!options[k2];
    } else {
      const val = options[k2];
      if (Array.isArray(val)) {
        obj[k2] = (name) => val.includes(name);
      } else if (typeof val === "function" || val === false) {
        obj[k2] = val;
      }
    }
    return obj;
  }, {});
}
var import_electron2, DEFAULT_OPTIONS, electronBreadcrumbsIntegration;
var init_electron_breadcrumbs = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/electron-breadcrumbs.js"() {
    init_esm22();
    init_esm26();
    import_electron2 = require("electron");
    init_renderers();
    DEFAULT_OPTIONS = {
      // We exclude events starting with remote as they can be quite verbose
      app: (name) => !name.startsWith("remote-"),
      autoUpdater: () => true,
      webContents: (name) => ["dom-ready", "context-menu", "load-url", "destroyed"].includes(name),
      browserWindow: (name) => [
        "closed",
        "close",
        "unresponsive",
        "responsive",
        "show",
        "blur",
        "focus",
        "hide",
        "maximize",
        "minimize",
        "restore",
        "enter-full-screen",
        "leave-full-screen"
      ].includes(name),
      screen: () => true,
      powerMonitor: () => true,
      captureWindowTitles: false
    };
    electronBreadcrumbsIntegration = defineIntegration((userOptions = {}) => {
      const options = {
        ...DEFAULT_OPTIONS,
        ...normalizeOptions(userOptions)
      };
      return {
        name: "ElectronBreadcrumbs",
        setup(client) {
          const clientOptions = client.getOptions();
          const enableLogs = !!clientOptions?.enableLogs;
          function patchEventEmitter(emitter, category, shouldCapture, id) {
            const emit = emitter.emit.bind(emitter);
            emitter.emit = (event, ...args) => {
              if (shouldCapture && shouldCapture(event)) {
                const breadcrumb = {
                  category: "electron",
                  message: `${category}.${event}`,
                  timestamp: (/* @__PURE__ */ new Date()).getTime() / 1e3,
                  type: "ui"
                };
                if (id) {
                  breadcrumb.data = { ...getRendererProperties(id) };
                  if (!options.captureWindowTitles && breadcrumb.data?.title) {
                    delete breadcrumb.data?.title;
                  }
                }
                addBreadcrumb(breadcrumb);
                const attributes2 = {
                  "sentry.origin": "auto.electron.events"
                };
                if (breadcrumb.data?.id) {
                  attributes2.id = breadcrumb.data.id;
                }
                if (breadcrumb.data?.url) {
                  attributes2.url = breadcrumb.data.url;
                }
                if (enableLogs) {
                  exports_exports.info(exports_exports.fmt`electron.${category}.${event}`, attributes2);
                }
              }
              return emit(event, ...args);
            };
          }
          trackRendererProperties();
          import_electron2.app.whenReady().then(() => {
            if (options.screen) {
              patchEventEmitter(import_electron2.screen, "screen", options.screen);
            }
            if (options.powerMonitor) {
              patchEventEmitter(import_electron2.powerMonitor, "powerMonitor", options.powerMonitor);
            }
          }, () => {
          });
          if (options.app) {
            patchEventEmitter(import_electron2.app, "app", options.app);
          }
          if (options.autoUpdater) {
            patchEventEmitter(import_electron2.autoUpdater, "autoUpdater", options.autoUpdater);
          }
          if (options.browserWindow) {
            import_electron2.app.on("browser-window-created", (_2, window2) => {
              const id = window2.webContents.id;
              const windowName = clientOptions?.getRendererName?.(window2.webContents) || "window";
              patchEventEmitter(window2, windowName, options.browserWindow, id);
            });
          }
          if (options.webContents) {
            import_electron2.app.on("web-contents-created", (_2, contents) => {
              const id = contents.id;
              const webContentsName = clientOptions?.getRendererName?.(contents) || "renderer";
              patchEventEmitter(contents, webContentsName, options.webContents, id);
            });
          }
        }
      };
    });
  }
});

