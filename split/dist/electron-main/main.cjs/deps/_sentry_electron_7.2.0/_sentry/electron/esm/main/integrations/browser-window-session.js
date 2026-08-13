// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/browser-window-session.js
function focusedWindow() {
  for (const window2 of import_electron12.BrowserWindow.getAllWindows()) {
    if (!window2.isDestroyed() && window2.webContents && !window2.webContents.isDestroyed()) {
      if (window2.isFocused() && window2.isVisible()) {
        return true;
      }
    }
  }
  return false;
}
var import_electron12, browserWindowSessionIntegration;
var init_browser_window_session = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/browser-window-session.js"() {
    init_esm22();
    import_electron12 = require("electron");
    init_sessions();
    browserWindowSessionIntegration = defineIntegration((options = {}) => {
      let _state = { name: "inactive" };
      function windowStateChanged() {
        const hasFocusedWindow = focusedWindow();
        if (hasFocusedWindow) {
          if (_state.name === "inactive") {
            startSession2(true);
          } else if (_state.name === "timeout") {
            clearTimeout(_state.timer);
          }
          _state = { name: "active" };
        } else {
          if (_state.name === "active") {
            const timeout2 = (options.backgroundTimeoutSeconds ?? 30) * 1e3;
            const timer = setTimeout(() => {
              if (_state.name === "timeout") {
                _state = { name: "inactive" };
                endSession2().catch(() => {
                });
              }
            }, timeout2).unref();
            _state = { name: "timeout", timer };
          }
        }
      }
      return {
        name: "BrowserWindowSession",
        setup() {
          import_electron12.app.on("browser-window-created", (_event, window2) => {
            window2.on("focus", windowStateChanged);
            window2.on("blur", windowStateChanged);
            window2.on("show", windowStateChanged);
            window2.on("hide", windowStateChanged);
            window2.once("closed", () => {
              window2.removeListener("focus", windowStateChanged);
              window2.removeListener("blur", windowStateChanged);
              window2.removeListener("show", windowStateChanged);
              window2.removeListener("hide", windowStateChanged);
            });
          });
          endSessionOnExit();
        }
      };
    });
  }
});

