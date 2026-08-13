// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/session.js
function makeSession(context2) {
  const startingTime = timestampInSeconds();
  const session3 = {
    sid: uuid42(),
    init: true,
    timestamp: startingTime,
    started: startingTime,
    duration: 0,
    status: "ok",
    errors: 0,
    ignoreDuration: false,
    toJSON: () => sessionToJSON(session3)
  };
  if (context2) {
    updateSession(session3, context2);
  }
  return session3;
}
function updateSession(session3, context2 = {}) {
  if (context2.user) {
    if (!session3.ipAddress && context2.user.ip_address) {
      session3.ipAddress = context2.user.ip_address;
    }
    if (!session3.did && !context2.did) {
      session3.did = context2.user.id || context2.user.email || context2.user.username;
    }
  }
  session3.timestamp = context2.timestamp || timestampInSeconds();
  if (context2.abnormal_mechanism) {
    session3.abnormal_mechanism = context2.abnormal_mechanism;
  }
  if (context2.ignoreDuration) {
    session3.ignoreDuration = context2.ignoreDuration;
  }
  if (context2.sid) {
    session3.sid = context2.sid.length === 32 ? context2.sid : uuid42();
  }
  if (context2.init !== void 0) {
    session3.init = context2.init;
  }
  if (!session3.did && context2.did) {
    session3.did = `${context2.did}`;
  }
  if (typeof context2.started === "number") {
    session3.started = context2.started;
  }
  if (session3.ignoreDuration) {
    session3.duration = void 0;
  } else if (typeof context2.duration === "number") {
    session3.duration = context2.duration;
  } else {
    const duration5 = session3.timestamp - session3.started;
    session3.duration = duration5 >= 0 ? duration5 : 0;
  }
  if (context2.release) {
    session3.release = context2.release;
  }
  if (context2.environment) {
    session3.environment = context2.environment;
  }
  if (!session3.ipAddress && context2.ipAddress) {
    session3.ipAddress = context2.ipAddress;
  }
  if (!session3.userAgent && context2.userAgent) {
    session3.userAgent = context2.userAgent;
  }
  if (typeof context2.errors === "number") {
    session3.errors = context2.errors;
  }
  if (context2.status) {
    session3.status = context2.status;
  }
}
function closeSession(session3, status) {
  let context2 = {};
  if (status) {
    context2 = { status };
  } else if (session3.status === "ok") {
    context2 = { status: "exited" };
  }
  updateSession(session3, context2);
}
function sessionToJSON(session3) {
  return {
    sid: `${session3.sid}`,
    init: session3.init,
    // Make sure that sec is converted to ms for date constructor
    started: new Date(session3.started * 1e3).toISOString(),
    timestamp: new Date(session3.timestamp * 1e3).toISOString(),
    status: session3.status,
    errors: session3.errors,
    did: typeof session3.did === "number" || typeof session3.did === "string" ? `${session3.did}` : void 0,
    duration: session3.duration,
    abnormal_mechanism: session3.abnormal_mechanism,
    attrs: {
      release: session3.release,
      environment: session3.environment,
      ip_address: session3.ipAddress,
      user_agent: session3.userAgent
    }
  };
}
var init_session = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/session.js"() {
    init_misc();
    init_time();
  }
});

