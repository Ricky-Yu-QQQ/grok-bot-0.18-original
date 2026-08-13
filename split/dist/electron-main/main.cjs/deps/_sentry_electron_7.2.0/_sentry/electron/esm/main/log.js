// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/log.js
async function getAttributes(client) {
  const contextIntegration = client.getIntegrationByName("Context");
  const additionalContextIntegration2 = client.getIntegrationByName("AdditionalContext");
  let event = {};
  const hint = {};
  event = await contextIntegration?.processEvent?.(event, hint, client) || event;
  event = await additionalContextIntegration2?.processEvent?.(event, hint, client) || event;
  const attrs = {};
  if (event.contexts?.os?.name) {
    attrs["os.name"] = event.contexts.os.name;
  }
  if (event.contexts?.os?.version) {
    attrs["os.version"] = event.contexts.os.version;
  }
  if (event.contexts?.device?.brand) {
    attrs["device.brand"] = event.contexts.device.brand;
  }
  if (event.contexts?.device?.model) {
    attrs["device.model"] = event.contexts.device.model;
  }
  if (event.contexts?.device?.family) {
    attrs["device.family"] = event.contexts.device.family;
  }
  return attrs;
}
function getOsDeviceLogAttributes(client) {
  if (attributes === void 0) {
    attributes = {};
    getAttributes(client).then((attrs) => {
      attributes = attrs;
    }).catch(() => {
    });
  }
  return attributes || {};
}
var attributes;
var init_log = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/log.js"() {
  }
});

