// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/onuncaughtexception.js
var import_electron3, onUncaughtExceptionIntegration2;
var init_onuncaughtexception = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/onuncaughtexception.js"() {
    init_esm22();
    import_electron3 = require("electron");
    onUncaughtExceptionIntegration2 = defineIntegration(() => {
      return {
        name: "OnUncaughtException",
        setup(client) {
          const options = client.getOptions();
          global.process.on("uncaughtException", (error6) => {
            captureException(error6, {
              originalException: error6,
              captureContext: {
                level: "fatal"
              },
              data: {
                mechanism: {
                  handled: false,
                  type: "generic"
                }
              }
            });
            client.flush(options.shutdownTimeout || 2e3).then(() => {
              if (options?.onFatalError) {
                options.onFatalError(error6);
              } else if (global.process.listenerCount("uncaughtException") <= 2) {
                console.error("Uncaught Exception:");
                console.error(error6);
                const ref = error6.stack;
                const stack = ref !== void 0 ? ref : `${error6.name}: ${error6.message}`;
                const message = `Uncaught Exception:
${stack}`;
                import_electron3.dialog.showErrorBox("A JavaScript error occurred in the main process", message);
              }
            }, () => {
            });
          });
        }
      };
    });
  }
});

