// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node-core@10.17.0_@opentelemetry+api@1.9.0_@opentelemetry+context-async-hooks@2_dc00fd9bd701785c917164597aaf62a2/node_modules/@sentry/node-core/build/esm/sdk/esmLoader.js
var import_import_in_the_middle = __toESM(require_import_in_the_middle(), 1);
var moduleModule = __toESM(require("module"), 1);
function initializeEsmLoader() {
  if (!supportsEsmLoaderHooks()) {
    return;
  }
  if (!GLOBAL_OBJ._sentryEsmLoaderHookRegistered) {
    GLOBAL_OBJ._sentryEsmLoaderHookRegistered = true;
    try {
      const { addHookMessagePort } = (0, import_import_in_the_middle.createAddHookMessageChannel)();
      moduleModule.register("import-in-the-middle/hook.mjs", __import_meta_url, {
        data: { addHookMessagePort, include: [] },
        transferList: [addHookMessagePort]
      });
    } catch (error4) {
      debug.warn("Failed to register 'import-in-the-middle' hook", error4);
    }
  }
}

