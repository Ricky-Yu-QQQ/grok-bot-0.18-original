// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/instrument/handlers.js
function addHandler(type2, handler) {
  handlers[type2] = handlers[type2] || [];
  handlers[type2].push(handler);
}
function maybeInstrument(type2, instrumentFn) {
  if (!instrumented[type2]) {
    instrumented[type2] = true;
    try {
      instrumentFn();
    } catch (e) {
      DEBUG_BUILD && debug.error(`Error while instrumenting ${type2}`, e);
    }
  }
}
function triggerHandlers(type2, data) {
  const typeHandlers = type2 && handlers[type2];
  if (!typeHandlers) {
    return;
  }
  for (const handler of typeHandlers) {
    try {
      handler(data);
    } catch (e) {
      DEBUG_BUILD && debug.error(
        `Error while triggering instrumentation handler.
Type: ${type2}
Name: ${getFunctionName(handler)}
Error:`,
        e
      );
    }
  }
}
var handlers, instrumented;
var init_handlers = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/instrument/handlers.js"() {
    init_debug_build();
    init_debug_logger();
    init_stacktrace();
    handlers = {};
    instrumented = {};
  }
});

