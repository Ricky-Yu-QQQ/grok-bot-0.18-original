// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/normalize-paths.js
var import_electron18, normalizePathsIntegration;
var init_normalize_paths = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/normalize-paths.js"() {
    init_esm22();
    import_electron18 = require("electron");
    init_normalize4();
    normalizePathsIntegration = defineIntegration(() => {
      return {
        name: "NormalizePaths",
        setup: (client) => {
          setImmediate(() => {
            client.on("beforeEnvelope", (envelope) => {
              forEachEnvelopeItem(envelope, (item, type2) => {
                if (type2 === "profile") {
                  normaliseProfile(item[1], import_electron18.app.getAppPath());
                }
              });
            });
          });
        },
        processEvent(event) {
          return normalizePaths(event, import_electron18.app.getAppPath());
        }
      };
    });
  }
});

