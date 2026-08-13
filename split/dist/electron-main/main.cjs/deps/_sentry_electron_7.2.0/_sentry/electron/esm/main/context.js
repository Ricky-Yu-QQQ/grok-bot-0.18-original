// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/context.js
function getSdkInfo(sendDefaultPii) {
  return {
    name: SDK_NAME,
    packages: [
      {
        name: "npm:@sentry/electron",
        version: SDK_VERSION2
      }
    ],
    version: SDK_VERSION2,
    settings: { infer_ip: sendDefaultPii ? "auto" : "never" }
  };
}
function getDefaultReleaseName() {
  const app_name = import_electron4.app.name || import_electron4.app.getName();
  return `${app_name.replace(/\W/g, "-")}@${import_electron4.app.getVersion()}`;
}
function getDefaultEnvironment() {
  return import_electron4.app.isPackaged ? "production" : "development";
}
async function getEventDefaults(client) {
  let event = { message: "test" };
  const eventHint = {};
  for (const processor of client.getEventProcessors()) {
    if (event === null)
      break;
    event = await processor(event, eventHint);
  }
  delete event?.message;
  return event || {};
}
var import_electron4, SDK_NAME;
var init_context4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/context.js"() {
    import_electron4 = require("electron");
    init_version4();
    SDK_NAME = "sentry.javascript.electron";
  }
});

