// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/screenshots.js
var import_electron16, screenshotsIntegration;
var init_screenshots = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/screenshots.js"() {
    init_esm22();
    import_electron16 = require("electron");
    screenshotsIntegration = defineIntegration(() => {
      return {
        name: "Screenshots",
        async processEvent(event, hint, client) {
          const attachScreenshot = !!client.getOptions().attachScreenshot;
          if (!attachScreenshot) {
            return event;
          }
          if (!event.transaction && event.platform !== "native") {
            let count = 1;
            for (const window2 of import_electron16.BrowserWindow.getAllWindows()) {
              if (!hint.attachments) {
                hint.attachments = [];
              }
              try {
                if (!window2.isDestroyed() && window2.isVisible()) {
                  const filename = count === 1 ? "screenshot.png" : `screenshot-${count}.png`;
                  const image2 = await window2.capturePage();
                  hint.attachments.push({ filename, data: image2.toPNG(), contentType: "image/png" });
                  count += 1;
                }
              } catch (e) {
                debug.error("Error capturing screenshot", e);
              }
            }
          }
          return event;
        }
      };
    });
  }
});

