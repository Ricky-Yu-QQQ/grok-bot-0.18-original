// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/transports/offline-store.js
function isOutdated(request3, maxAgeDays) {
  const cutOff = Date.now() - MILLISECONDS_PER_DAY * maxAgeDays;
  return (request3?.date?.getTime() || 0) < cutOff;
}
function getSentAtFromEnvelope(envelope) {
  const header = envelope[0];
  if (typeof header.sent_at === "string") {
    return new Date(header.sent_at);
  }
  return void 0;
}
function createOfflineStore(userOptions) {
  function log8(...args) {
    debug.log("[Offline Store]:", ...args);
  }
  const options = {
    maxAgeDays: userOptions.maxAgeDays || 30,
    maxQueueSize: userOptions.maxQueueSize || 30,
    queuePath: userOptions.queuePath || (0, import_path15.join)(getSentryCachePath(), "queue")
  };
  const queue = new Store(options.queuePath, "queue-v2", []);
  function removeBody(id) {
    import_fs10.promises.unlink((0, import_path15.join)(options.queuePath, id)).catch(() => {
    });
  }
  function removeStaleRequests(queue2) {
    while (queue2[0] && isOutdated(queue2[0], options.maxAgeDays)) {
      const removed = queue2.shift();
      log8("Removing stale envelope", removed);
      removeBody(removed.id);
    }
  }
  async function insert(env, which, previousDate) {
    log8(`${which}ing envelope into offline storage`);
    const id = uuid42();
    try {
      const data = serializeEnvelope(env);
      await import_fs10.promises.mkdir(options.queuePath, { recursive: true });
      await import_fs10.promises.writeFile((0, import_path15.join)(options.queuePath, id), data);
    } catch (e) {
      log8("Failed to save", e);
    }
    await queue.update((queue2) => {
      if (which === "push") {
        removeStaleRequests(queue2);
        if (queue2.length >= options.maxQueueSize) {
          removeBody(id);
          return queue2;
        }
      }
      queue2[which]({ id, date: previousDate || getSentAtFromEnvelope(env) || /* @__PURE__ */ new Date() });
      return queue2;
    });
  }
  let lastShiftedDate;
  return {
    push: async (env) => {
      await insert(env, "push");
    },
    unshift: async (env) => {
      await insert(env, "unshift", lastShiftedDate);
    },
    shift: async () => {
      log8("Popping envelope from offline storage");
      let request3;
      await queue.update((queue2) => {
        removeStaleRequests(queue2);
        request3 = queue2.shift();
        return queue2;
      });
      if (request3) {
        try {
          const data = await import_fs10.promises.readFile((0, import_path15.join)(options.queuePath, request3.id));
          removeBody(request3.id);
          lastShiftedDate = request3.date;
          return parseEnvelope(data);
        } catch (e) {
          log8("Failed to read", e);
        }
      }
      return void 0;
    }
  };
}
var import_fs10, import_path15, MILLISECONDS_PER_DAY;
var init_offline_store = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/transports/offline-store.js"() {
    init_esm22();
    import_fs10 = require("fs");
    import_path15 = require("path");
    init_electron_normalize();
    init_store();
    MILLISECONDS_PER_DAY = 864e5;
  }
});

