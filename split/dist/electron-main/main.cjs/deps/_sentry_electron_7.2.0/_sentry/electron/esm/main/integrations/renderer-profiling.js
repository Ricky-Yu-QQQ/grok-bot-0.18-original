// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/renderer-profiling.js
function rendererProfileFromIpc(event, profile) {
  if (!RENDERER_PROFILES) {
    return;
  }
  const profile_id = profile.event_id;
  RENDERER_PROFILES.set(profile_id, profile);
  if (event) {
    event.contexts = {
      ...event.contexts,
      // Re-add the profile context which we can later use to find the correct profile
      profile: {
        profile_id
      }
    };
  }
}
var import_electron17, RENDERER_PROFILES, rendererProfilingIntegration;
var init_renderer_profiling = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/renderer-profiling.js"() {
    init_esm22();
    import_electron17 = require("electron");
    init_context4();
    init_header_injection();
    init_normalize4();
    rendererProfilingIntegration = defineIntegration(() => {
      return {
        name: "RendererProfiling",
        setup(client) {
          const options = client.getOptions();
          if (!options.enableRendererProfiling) {
            return;
          }
          RENDERER_PROFILES = new LRUMap(10);
          import_electron17.app.on("ready", () => {
            options.getSessions().forEach((sesh) => addHeaderToSession(sesh, "Document-Policy", "js-profiling"));
          });
          client.on?.("beforeEnvelope", (envelope) => {
            let profile_id;
            forEachEnvelopeItem(envelope, (item, type2) => {
              if (type2 !== "transaction") {
                return;
              }
              for (let j2 = 1; j2 < item.length; j2++) {
                const event = item[j2];
                if (event?.contexts?.profile?.profile_id) {
                  profile_id = event.contexts.profile.profile_id;
                  delete event.contexts.profile;
                }
              }
            });
            if (!profile_id) {
              return;
            }
            const profile = RENDERER_PROFILES?.remove(profile_id);
            if (!profile) {
              return;
            }
            normaliseProfile(profile, import_electron17.app.getAppPath());
            profile.release = options.release || getDefaultReleaseName();
            profile.environment = options.environment || getDefaultEnvironment();
            envelope[1].push([{ type: "profile" }, profile]);
          });
        }
      };
    });
  }
});

