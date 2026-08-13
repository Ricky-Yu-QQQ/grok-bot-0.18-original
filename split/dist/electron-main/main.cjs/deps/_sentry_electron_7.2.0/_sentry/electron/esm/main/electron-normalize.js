// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/electron-normalize.js
function getSentryCachePath() {
  return (0, import_path11.join)(import_electron5.app.getPath("userData"), "sentry");
}
function supportsProtocolHandle() {
  return version3.major >= 25;
}
function registerProtocol(protocol3, scheme, callback) {
  if (supportsProtocolHandle()) {
    protocol3.handle(scheme, async (request3) => {
      callback({
        windowId: request3.headers.get(RENDERER_ID_HEADER) || void 0,
        url: request3.url,
        body: Buffer.from(await request3.arrayBuffer())
      });
      return new Response("");
    });
  } else {
    protocol3.registerStringProtocol(scheme, (request3, complete) => {
      callback({
        windowId: request3.headers[RENDERER_ID_HEADER],
        url: request3.url,
        body: request3.uploadData?.[0]?.bytes
      });
      complete("");
    });
  }
}
function setPreload(sesh, path19) {
  if (sesh.registerPreloadScript) {
    sesh.registerPreloadScript({ type: "frame", filePath: path19 });
  } else {
    const existing = sesh.getPreloads();
    sesh.setPreloads([path19, ...existing]);
  }
}
var import_electron5, import_path11, parsed, version3, ELECTRON_MAJOR_VERSION, EXIT_REASONS, CRASH_REASONS;
var init_electron_normalize = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/electron-normalize.js"() {
    init_esm22();
    import_electron5 = require("electron");
    import_path11 = require("path");
    init_ipc();
    parsed = parseSemver(process.versions.electron);
    version3 = { major: parsed.major || 0, minor: parsed.minor || 0, patch: parsed.patch || 0 };
    ELECTRON_MAJOR_VERSION = version3.major;
    EXIT_REASONS = [
      "clean-exit",
      "abnormal-exit",
      "killed",
      "crashed",
      "oom",
      "launch-failed",
      "integrity-failure"
    ];
    CRASH_REASONS = ["crashed", "oom"];
  }
});

