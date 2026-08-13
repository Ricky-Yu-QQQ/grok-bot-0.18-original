// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/normalize.js
function normalizePaths(event, basePath) {
  for (const exception2 of event.exception?.values || []) {
    for (const frame of exception2.stacktrace?.frames || []) {
      if (frame.filename) {
        frame.filename = normalizeUrlToBase(frame.filename, basePath);
      }
    }
  }
  for (const debugImage of event.debug_meta?.images || []) {
    if (debugImage.type === "sourcemap") {
      debugImage.code_file = normalizeUrlToBase(debugImage.code_file, basePath);
    }
  }
  if (event.transaction) {
    event.transaction = normalizeUrlToBase(event.transaction, basePath);
  }
  const { request: request3 = {} } = event;
  if (request3.url) {
    request3.url = normalizeUrlToBase(request3.url, basePath);
  }
  if (event.contexts?.feedback?.url && typeof event.contexts.feedback.url === "string") {
    event.contexts.feedback.url = normalizeUrlToBase(event.contexts.feedback.url, basePath);
  }
  if (event.spans) {
    for (const span of event.spans) {
      if (span.description?.startsWith("file://")) {
        span.description = normalizeUrlToBase(span.description, basePath);
      }
    }
  }
  return event;
}
function normalizeReplayEnvelope(options, envelope, basePath) {
  let modifiedEnvelope = createEnvelope(envelope[0]);
  let isReplay = false;
  forEachEnvelopeItem(envelope, (item, type2) => {
    if (type2 === "replay_event") {
      isReplay = true;
      const [headers, event] = item;
      const currentScope = getCurrentScope().getScopeData();
      event.breadcrumbs = currentScope.breadcrumbs;
      event.tags = currentScope.tags;
      event.user = currentScope.user;
      event.environment = options.environment;
      if (Array.isArray(event.urls)) {
        event.urls = event.urls.map((url3) => normalizeUrlToBase(url3, basePath));
      }
      if (event?.request?.url) {
        event.request.url = normalizeUrlToBase(event.request.url, basePath);
      }
      modifiedEnvelope = addItemToEnvelope(modifiedEnvelope, [headers, event]);
    } else if (type2 === "replay_recording") {
      modifiedEnvelope = addItemToEnvelope(modifiedEnvelope, item);
    }
  });
  return isReplay ? modifiedEnvelope : envelope;
}
function normaliseProfile(profile, basePath) {
  for (const frame of profile.profile.frames) {
    if (frame.abs_path) {
      frame.abs_path = normalizeUrlToBase(frame.abs_path, basePath);
    }
    if ("filename" in frame && typeof frame.filename === "string") {
      frame.filename = normalizeUrlToBase(frame.filename, basePath);
    }
    if (frame.module) {
      frame.module = getModuleFromFilename(frame.abs_path);
    }
  }
}
var import_electron9, getModuleFromFilename;
var init_normalize4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/normalize.js"() {
    init_esm22();
    init_esm26();
    import_electron9 = require("electron");
    getModuleFromFilename = createGetModuleFromFilename(import_electron9.app.getAppPath());
  }
});

