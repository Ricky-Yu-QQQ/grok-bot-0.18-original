// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/common/ipc.js
function ipcChannelUtils(namespace) {
  return {
    createUrl: (channel3) => {
      return `${namespace}://${channel3}/sentry_key`;
    },
    urlMatches: function(url3, channel3) {
      return url3.startsWith(this.createUrl(channel3));
    },
    createKey: (channel3) => {
      return `${namespace}.${channel3}`;
    },
    namespace
  };
}
function isMagicMessage(msg) {
  return !!(msg && typeof msg === "object" && UTILITY_PROCESS_MAGIC_MESSAGE_KEY in msg);
}
function getMagicMessage() {
  return { [UTILITY_PROCESS_MAGIC_MESSAGE_KEY]: true };
}
var IPCMode, RENDERER_ID_HEADER, UTILITY_PROCESS_MAGIC_MESSAGE_KEY;
var init_ipc = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/common/ipc.js"() {
    (function(IPCMode2) {
      IPCMode2[IPCMode2["Classic"] = 1] = "Classic";
      IPCMode2[IPCMode2["Protocol"] = 2] = "Protocol";
      IPCMode2[IPCMode2["Both"] = 3] = "Both";
    })(IPCMode || (IPCMode = {}));
    RENDERER_ID_HEADER = "sentry-electron-renderer-id";
    UTILITY_PROCESS_MAGIC_MESSAGE_KEY = "__sentry_message_port_message__";
  }
});

