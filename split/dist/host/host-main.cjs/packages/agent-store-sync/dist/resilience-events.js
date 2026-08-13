// ../packages/agent-store-sync/dist/resilience-events.js
var NOOP_RESILIENCE_LISTENER = Object.freeze({
  onDiskFull() {
  },
  onSymlinkRefused() {
  },
  onNetworkError() {
  }
});
function safeNotifyListener(listener, method, event) {
  if (listener === void 0) {
    return;
  }
  const handler = listener[method];
  if (typeof handler !== "function") {
    return;
  }
  let result;
  try {
    result = handler.call(listener, event);
  } catch (_a21) {
    return;
  }
  if (result !== void 0 && result !== null && typeof result.then === "function") {
    result.then(noop, noop);
  }
}
function noop() {
}

