// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/sessions.js
function getSessionStore() {
  if (!sessionStore) {
    sessionStore = new Store(getSentryCachePath(), "session", void 0);
    previousSession = sessionStore.get().then((sesh) => sesh ? makeSession(sesh) : sesh);
  }
  return sessionStore;
}
function makeSessionSafeToSerialize(session3) {
  const copy = { ...session3 };
  delete copy.toJSON;
  return copy;
}
function startSession2(sendOnCreate) {
  const session3 = startSession();
  if (sendOnCreate) {
    captureSession();
  }
  getSessionStore().set(makeSessionSafeToSerialize(session3)).catch(() => {
  });
  persistTimer = setInterval(async () => {
    const currentSession = getIsolationScope().getSession();
    if (currentSession && currentSession.status === "ok") {
      await getSessionStore().set(makeSessionSafeToSerialize(currentSession));
    }
  }, PERSIST_INTERVAL_MS);
}
async function endSession2() {
  if (persistTimer) {
    clearInterval(persistTimer);
  }
  const session3 = getIsolationScope().getSession();
  if (session3) {
    if (session3.status === "ok") {
      debug.log("Ending session");
      endSession();
    } else {
      debug.log("Session was already ended");
    }
  } else {
    debug.log("No session");
  }
  await getSessionStore().clear();
  await flush(2e3);
}
async function unreportedDuringLastSession(crashDate) {
  if (!crashDate) {
    return false;
  }
  const previousSessionModified = await getSessionStore().getModifiedDate();
  if (previousSessionModified === void 0) {
    return false;
  }
  const previousSessionModifiedTime = previousSessionModified.getTime();
  const crashTime = crashDate.getTime();
  const prevSessionEnd = previousSessionModifiedTime + PERSIST_INTERVAL_MS;
  const lastPersist = previousSessionModifiedTime - 2e3;
  return crashTime > lastPersist && crashTime < prevSessionEnd;
}
async function setPreviousSessionAsCurrent() {
  const previous = await previousSession;
  const scope = getIsolationScope();
  const currentSession = scope.getSession();
  if (previous) {
    previousSession = void 0;
    if (previous.status === "ok") {
      scope.setSession(makeSession(previous));
    }
  }
  return currentSession;
}
function restorePreviousSession(session3) {
  getIsolationScope().setSession(session3);
}
async function previousSessionWasAbnormal() {
  const client = getClient();
  const previous = await previousSession;
  if (previous && client) {
    if (previous.status !== "ok") {
      previousSession = void 0;
      return;
    }
    debug.log("Found previous abnormal session");
    const sesh = makeSession(previous);
    updateSession(sesh, {
      status: "abnormal",
      errors: (sesh.errors || 0) + 1,
      release: previous.attrs?.release,
      environment: previous.attrs?.environment
    });
    await client.sendSession(sesh);
    previousSession = void 0;
  }
}
async function checkPreviousSession(crashed) {
  const client = getClient();
  const previous = await previousSession;
  if (previous && client) {
    if (previous.status !== "ok") {
      previousSession = void 0;
      return;
    }
    const status = crashed ? "crashed" : "abnormal";
    debug.log(`Found previous ${status} session`);
    const sesh = makeSession(previous);
    updateSession(sesh, {
      status,
      errors: (sesh.errors || 0) + 1,
      release: previous.attrs?.release,
      environment: previous.attrs?.environment
    });
    await client.sendSession(sesh);
    previousSession = void 0;
  }
}
function sessionCrashed() {
  if (persistTimer) {
    clearInterval(persistTimer);
  }
  debug.log("Session Crashed");
  const session3 = getIsolationScope().getSession();
  if (!session3) {
    debug.log("No session to update");
    return;
  }
  if (session3.status === "ok") {
    debug.log("Setting session as crashed");
    const errors = session3.errors + 1;
    updateSession(session3, { status: "crashed", errors });
    captureSession();
  } else {
    debug.log("Session already ended");
  }
}
function sessionAnr() {
  if (persistTimer) {
    clearInterval(persistTimer);
  }
  const session3 = getIsolationScope().getSession();
  if (!session3) {
    return;
  }
  if (session3.status === "ok") {
    debug.log("Setting session as abnormal ANR");
    updateSession(session3, { status: "abnormal", abnormal_mechanism: "anr_foreground" });
    captureSession();
  }
}
function endSessionOnExit() {
  import_electron6.app.on("before-quit", () => {
    import_electron6.app.removeListener("will-quit", exitHandler);
    import_electron6.app.on("will-quit", exitHandler);
  });
}
var import_electron6, PERSIST_INTERVAL_MS, sessionStore, previousSession, persistTimer, exitHandler;
var init_sessions = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/sessions.js"() {
    init_esm22();
    init_esm26();
    import_electron6 = require("electron");
    init_electron_normalize();
    init_store();
    PERSIST_INTERVAL_MS = 6e4;
    exitHandler = async (event) => {
      if (event.defaultPrevented) {
        return;
      }
      debug.log("[Session] Exit Handler");
      event.preventDefault();
      try {
        await endSession2();
      } catch (e) {
        debug.warn("[Session] Error ending session:", e);
      }
      import_electron6.app.exit();
    };
  }
});

