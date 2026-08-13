// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/main-process-session.js
var mainProcessSessionIntegration;
var init_main_process_session = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/main-process-session.js"() {
    init_esm22();
    init_sessions();
    mainProcessSessionIntegration = defineIntegration((options = {}) => {
      return {
        name: "MainProcessSession",
        setup() {
          startSession2(!!options.sendOnCreate);
          endSessionOnExit();
        }
      };
    });
  }
});

