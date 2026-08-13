// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+node@10.17.0/node_modules/@sentry/node/build/esm/sdk/index.js
function getDefaultIntegrationsWithoutPerformance() {
  const nodeCoreIntegrations = getDefaultIntegrations();
  return nodeCoreIntegrations.filter((integration) => integration.name !== "Http" && integration.name !== "NodeFetch").concat(httpIntegration2(), nativeNodeFetchIntegration2());
}
function getDefaultIntegrations2(options) {
  return [
    ...getDefaultIntegrationsWithoutPerformance(),
    // We only add performance integrations if tracing is enabled
    // Note that this means that without tracing enabled, e.g. `expressIntegration()` will not be added
    // This means that generally request isolation will work (because that is done by httpIntegration)
    // But `transactionName` will not be set automatically
    ...hasSpansEnabled(options) ? getAutoPerformanceIntegrations() : []
  ];
}
function init2(options = {}) {
  return _init2(options, getDefaultIntegrations2);
}
function _init2(options = {}, getDefaultIntegrationsImpl) {
  applySdkMetadata(options, "node");
  const client = init({
    ...options,
    // Only use Node SDK defaults if none provided
    defaultIntegrations: options.defaultIntegrations ?? getDefaultIntegrationsImpl(options)
  });
  if (client && !options.skipOpenTelemetrySetup) {
    initOpenTelemetry(client, {
      spanProcessors: options.openTelemetrySpanProcessors
    });
    validateOpenTelemetrySetup();
  }
  return client;
}

// src/shared/timezone.ts
function isValidIanaTimeZone(timeZone) {
  if (timeZone.length === 0) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

// src/shared/observability/sentry-scrub.ts
var REDACTED_PATH = "<REDACTED: user-file-path>";
var REDACTED_URL = "<REDACTED: url>";
var REDACTED_EXCEPTION_MESSAGE = "<REDACTED: exception-message>";
var REDACTION_VALUE = /^<REDACTED: [A-Za-z ,-]+>$/;
var BOUNDED_CODE = /^[A-Za-z0-9._:@-]+$/;
var BOUNDED_OPAQUE_ID = /^[A-Za-z0-9._:@|-]+$/;
var BOUNDED_NODE_FRAME_FILENAME = /^node:[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;
var BOUNDED_APP_URL = /^app:\/\/\/[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;
var COMPONENT_STACK_LINE = /^\s*(in|at)\s+([A-Za-z0-9$_.]{1,128})(?:\s|\(|$)/;
var MAX_EXCEPTIONS = 8;
var MAX_FRAMES = 100;
var MAX_THREADS = 16;
var MAX_COMPONENT_STACK_LINES = 64;
var STRICT_FATAL_TAGS = /* @__PURE__ */ new Set([
  "app_flavor",
  "event.environment",
  "event.origin",
  "event.process",
  "exit.reason",
  "crash.kind",
  "sand.failure_code",
  "sand.process"
]);
var SEVERITY_LEVELS = /* @__PURE__ */ new Set(["fatal", "error", "warning", "log", "info", "debug"]);
var SESSION_STATUSES = /* @__PURE__ */ new Set(["ok", "exited", "crashed", "abnormal"]);
function isRecord2(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function finiteNumber(value) {
  return typeof value === "number" && Number.isFinite(value) ? value : void 0;
}
function nonNegativeNumber(value) {
  const number7 = finiteNumber(value);
  return number7 !== void 0 && number7 >= 0 ? number7 : void 0;
}
function boundedCode(value, maxLength = 128) {
  if (typeof value !== "string" || value.length === 0 || value.length > maxLength) {
    return void 0;
  }
  return BOUNDED_CODE.test(value) ? value : void 0;
}
function boundedId(value) {
  if (typeof value === "number") return finiteNumber(value);
  if (typeof value !== "string" || value.length === 0 || value.length > 128) {
    return void 0;
  }
  return BOUNDED_OPAQUE_ID.test(value) && removePropertiesWithPossibleUserInfo(value) === value ? value : void 0;
}
function boundedTagValue(value) {
  const code = boundedCode(value);
  if (code === void 0) return void 0;
  return removePropertiesWithPossibleUserInfo(code) === code ? code : void 0;
}
function removePropertiesWithPossibleUserInfo(property) {
  if (!property || REDACTION_VALUE.test(property)) return property;
  const userDataRegexes = [
    { label: "Google API Key", regex: /AIza[A-Za-z0-9_\\\-]{35}/ },
    { label: "Slack Token", regex: /xox[pbar]\-[A-Za-z0-9]/ },
    {
      label: "GitHub Token",
      regex: /(gh[psuro]_[a-zA-Z0-9]{36}|github_pat_[a-zA-Z0-9]{22}_[a-zA-Z0-9]{59})/
    },
    {
      label: "Generic Secret",
      regex: /(key|token|sig|secret|signature|password|passwd|pwd|android:value)[^a-zA-Z0-9]/i
    },
    {
      label: "CLI Credentials",
      regex: /((login|psexec|(certutil|psexec)\.exe).{1,50}(\s-u(ser(name)?)?\s+.{3,100})?\s-(admin|user|vm|root)?p(ass(word)?)?\s+["']?[^$\-\/\s]|(^|[\s\r\n\\])net(\.exe)?.{1,5}(user\s+|share\s+\/user:| user -? secrets ? set) \s + [^ $\s \/])/
    },
    {
      label: "Microsoft Entra ID",
      regex: /eyJ(?:0eXAiOiJKV1Qi|hbGci|[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.)/
    },
    {
      label: "Email",
      regex: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
    }
  ];
  for (const { label, regex } of userDataRegexes) {
    if (regex.test(property)) return `<REDACTED: ${label}>`;
  }
  return property;
}
function scrubAppUrl(value) {
  if (value === REDACTED_URL) return REDACTED_URL;
  if (typeof value !== "string") return void 0;
  try {
    const url3 = new URL(value);
    if (url3.protocol !== "app:" || url3.host !== "" || url3.username !== "" || url3.password !== "") {
      return REDACTED_URL;
    }
    const normalized = `app://${url3.pathname}`;
    return BOUNDED_APP_URL.test(normalized) ? normalized : REDACTED_URL;
  } catch {
    return REDACTED_URL;
  }
}
function setCode(target, key, value, maxLength = 128) {
  const code = boundedCode(value, maxLength);
  if (code !== void 0) target[key] = code;
}
function setTagValue(target, key, value) {
  const tagValue = boundedTagValue(value);
  if (tagValue !== void 0) target[key] = tagValue;
}
function setNumber(target, key, value) {
  const number7 = finiteNumber(value);
  if (number7 !== void 0) target[key] = number7;
}
function setBoolean(target, key, value) {
  if (typeof value === "boolean") target[key] = value;
}
function scrubFrameFilename(value) {
  if (typeof value !== "string") return void 0;
  if (value.length <= 512 && BOUNDED_NODE_FRAME_FILENAME.test(value)) return value;
  const appUrl = scrubAppUrl(value);
  if (appUrl !== REDACTED_URL) return appUrl;
  return REDACTED_PATH;
}
function scrubFrame(value) {
  if (!isRecord2(value)) return void 0;
  const result = {};
  const filename = scrubFrameFilename(value.filename);
  if (filename !== void 0) result.filename = filename;
  const isReadableAppFrame = filename !== void 0 && filename !== REDACTED_PATH;
  if (isReadableAppFrame) {
    setTagValue(result, "function", value.function);
    setTagValue(result, "module", value.module);
  }
  setCode(result, "platform", value.platform);
  setNumber(result, "lineno", value.lineno);
  setNumber(result, "colno", value.colno);
  setBoolean(result, "in_app", value.in_app);
  setCode(result, "instruction_addr", value.instruction_addr);
  setCode(result, "addr_mode", value.addr_mode);
  setCode(result, "debug_id", value.debug_id);
  return result;
}
function scrubStacktrace(value) {
  if (!isRecord2(value) || !Array.isArray(value.frames)) return void 0;
  const frames = value.frames.slice(0, MAX_FRAMES).map(scrubFrame).filter((frame) => frame !== void 0);
  return { frames };
}
function scrubMechanism(value) {
  if (!isRecord2(value)) return void 0;
  const result = {};
  setCode(result, "type", value.type);
  setBoolean(result, "handled", value.handled);
  setBoolean(result, "synthetic", value.synthetic);
  setBoolean(result, "is_exception_group", value.is_exception_group);
  setNumber(result, "exception_id", value.exception_id);
  setNumber(result, "parent_id", value.parent_id);
  return result;
}
function scrubExceptionType(value) {
  return boundedTagValue(value) ?? (typeof value === "string" ? "<REDACTED: exception-type>" : void 0);
}
function scrubExceptionValues(value, tier) {
  if (!isRecord2(value) || !Array.isArray(value.values)) return void 0;
  const values = value.values.slice(0, MAX_EXCEPTIONS).flatMap((candidate) => {
    if (!isRecord2(candidate)) return [];
    const exception2 = {};
    const type2 = scrubExceptionType(candidate.type);
    if (type2 !== void 0) exception2.type = type2;
    if (tier === "scrubbed") {
      if (typeof candidate.value === "string") {
        exception2.value = REDACTED_EXCEPTION_MESSAGE;
      }
      const threadId2 = boundedId(candidate.thread_id);
      if (threadId2 !== void 0) exception2.thread_id = threadId2;
      const stacktrace = scrubStacktrace(candidate.stacktrace);
      if (stacktrace !== void 0) exception2.stacktrace = stacktrace;
      const mechanism = scrubMechanism(candidate.mechanism);
      if (mechanism !== void 0) exception2.mechanism = mechanism;
    }
    return [exception2];
  });
  return values.length > 0 ? { values } : void 0;
}
function scrubTags(value, tier) {
  if (!isRecord2(value)) return void 0;
  const tags = {};
  for (const [key, tagValue] of Object.entries(value)) {
    if (boundedTagValue(key) === void 0) continue;
    if (tier === "fatal-metadata" && !STRICT_FATAL_TAGS.has(key)) continue;
    if (tier === "fatal-metadata") {
      const code = boundedTagValue(tagValue);
      if (code !== void 0) tags[key] = code;
    } else if (typeof tagValue === "string") {
      const code = boundedTagValue(tagValue);
      if (code !== void 0) tags[key] = code;
    } else if (typeof tagValue === "boolean" || tagValue === null || typeof tagValue === "number" && Number.isFinite(tagValue)) {
      tags[key] = tagValue;
    }
  }
  return Object.keys(tags).length > 0 ? tags : void 0;
}
function scrubSdk(value) {
  if (!isRecord2(value)) return void 0;
  const sdk = {};
  setCode(sdk, "name", value.name);
  setCode(sdk, "version", value.version);
  if (Array.isArray(value.integrations)) {
    sdk.integrations = value.integrations.map((integration) => boundedCode(integration)).filter((integration) => integration !== void 0).slice(0, 64);
  }
  if (Array.isArray(value.packages)) {
    sdk.packages = value.packages.slice(0, 64).flatMap((candidate) => {
      if (!isRecord2(candidate)) return [];
      const name = boundedCode(candidate.name);
      const version3 = boundedCode(candidate.version);
      return name !== void 0 && version3 !== void 0 ? [{ name, version: version3 }] : [];
    });
  }
  return Object.keys(sdk).length > 0 ? sdk : void 0;
}
function scrubUser(value) {
  if (!isRecord2(value)) return void 0;
  const id = boundedId(value.id);
  return id === void 0 ? void 0 : { id };
}
function scrubRequest(value) {
  if (!isRecord2(value)) return void 0;
  const request2 = {};
  setCode(request2, "method", value.method);
  const url3 = scrubAppUrl(value.url);
  if (url3 !== void 0) request2.url = url3;
  return Object.keys(request2).length > 0 ? request2 : void 0;
}
function projectAppContext(value) {
  if (!isRecord2(value)) return void 0;
  const context2 = {};
  for (const key of [
    "app_name",
    "app_start_time",
    "app_version",
    "app_identifier",
    "build_type",
    "app_arch"
  ]) {
    setCode(context2, key, value[key]);
  }
  setNumber(context2, "app_memory", value.app_memory);
  setNumber(context2, "free_memory", value.free_memory);
  return Object.keys(context2).length > 0 ? context2 : void 0;
}
function projectOsContext(value) {
  if (!isRecord2(value)) return void 0;
  const context2 = {};
  for (const key of ["name", "version", "build", "kernel_version"]) {
    setCode(context2, key, value[key]);
  }
  return Object.keys(context2).length > 0 ? context2 : void 0;
}
function projectRuntimeContext(value) {
  if (!isRecord2(value)) return void 0;
  const context2 = {};
  for (const key of ["name", "type", "version"]) setCode(context2, key, value[key]);
  return Object.keys(context2).length > 0 ? context2 : void 0;
}
function projectDeviceContext(value) {
  if (!isRecord2(value)) return void 0;
  const context2 = {};
  for (const key of ["family", "arch", "screen_resolution", "orientation"]) {
    setCode(context2, key, value[key]);
  }
  for (const key of [
    "screen_height_pixels",
    "screen_width_pixels",
    "screen_density",
    "screen_dpi",
    "memory_size",
    "free_memory",
    "usable_memory",
    "storage_size",
    "free_storage",
    "processor_count",
    "processor_frequency"
  ]) {
    setNumber(context2, key, value[key]);
  }
  for (const key of ["online", "charging", "low_memory", "simulator"]) {
    setBoolean(context2, key, value[key]);
  }
  return Object.keys(context2).length > 0 ? context2 : void 0;
}
function projectElectronContext(value) {
  if (!isRecord2(value)) return void 0;
  const context2 = {};
  const crashedUrl = scrubAppUrl(value.crashed_url);
  if (crashedUrl !== void 0) context2.crashed_url = crashedUrl;
  if (isRecord2(value.details)) {
    const details = {};
    for (const key of ["reason", "serviceName", "name", "type"]) {
      setCode(details, key, value.details[key]);
    }
    setNumber(details, "exitCode", value.details.exitCode);
    if (Object.keys(details).length > 0) context2.details = details;
  }
  return Object.keys(context2).length > 0 ? context2 : void 0;
}
function projectReactContext(value) {
  if (!isRecord2(value) || typeof value.componentStack !== "string") return void 0;
  const lines2 = value.componentStack.split(/\r?\n/).slice(0, MAX_COMPONENT_STACK_LINES).flatMap((line) => {
    const match3 = COMPONENT_STACK_LINE.exec(line);
    return match3?.[1] !== void 0 && match3[2] !== void 0 ? [`${match3[1]} ${match3[2]}`] : [];
  });
  return lines2.length === 0 ? void 0 : { componentStack: lines2.join("\n") };
}
function projectCultureContext(value) {
  if (!isRecord2(value)) return void 0;
  const context2 = {};
  setCode(context2, "calendar", value.calendar);
  setCode(context2, "locale", value.locale);
  if (typeof value.timezone === "string" && isValidIanaTimeZone(value.timezone)) {
    context2.timezone = value.timezone;
  }
  setBoolean(context2, "is_24_hour_format", value.is_24_hour_format);
  return Object.keys(context2).length > 0 ? context2 : void 0;
}
function scrubContexts(value, tier) {
  if (!isRecord2(value)) return void 0;
  const contexts = {};
  const app = projectAppContext(value.app);
  if (app !== void 0) contexts.app = app;
  const os10 = projectOsContext(value.os);
  if (os10 !== void 0) contexts.os = os10;
  if (tier === "fatal-metadata") {
    return Object.keys(contexts).length > 0 ? contexts : void 0;
  }
  for (const key of ["runtime", "browser", "chrome", "node"]) {
    const runtime = projectRuntimeContext(value[key]);
    if (runtime !== void 0) contexts[key] = runtime;
  }
  const device = projectDeviceContext(value.device);
  if (device !== void 0) contexts.device = device;
  const electron = projectElectronContext(value.electron);
  if (electron !== void 0) contexts.electron = electron;
  const react = projectReactContext(value.react);
  if (react !== void 0) contexts.react = react;
  const culture = projectCultureContext(value.culture);
  if (culture !== void 0) contexts.culture = culture;
  return Object.keys(contexts).length > 0 ? contexts : void 0;
}
function scrubThreads(value) {
  if (!isRecord2(value) || !Array.isArray(value.values)) return void 0;
  const values = value.values.slice(0, MAX_THREADS).flatMap((candidate) => {
    if (!isRecord2(candidate)) return [];
    const thread = {};
    const id = boundedId(candidate.id);
    if (id !== void 0) thread.id = id;
    setBoolean(thread, "main", candidate.main);
    setBoolean(thread, "crashed", candidate.crashed);
    setBoolean(thread, "current", candidate.current);
    const stacktrace = scrubStacktrace(candidate.stacktrace);
    if (stacktrace !== void 0) thread.stacktrace = stacktrace;
    return [thread];
  });
  return values.length > 0 ? { values } : void 0;
}
function projectScrubbedEvent(value) {
  if (!isRecord2(value)) return void 0;
  const event = {};
  setCode(event, "event_id", value.event_id);
  setNumber(event, "timestamp", value.timestamp);
  setNumber(event, "start_timestamp", value.start_timestamp);
  if (typeof value.level === "string" && SEVERITY_LEVELS.has(value.level)) {
    event.level = value.level;
  }
  setCode(event, "platform", value.platform);
  setCode(event, "release", value.release, 128);
  setCode(event, "dist", value.dist, 64);
  setCode(event, "environment", value.environment, 64);
  const sdk = scrubSdk(value.sdk);
  if (sdk !== void 0) event.sdk = sdk;
  const request2 = scrubRequest(value.request);
  if (request2 !== void 0) event.request = request2;
  const exception2 = scrubExceptionValues(value.exception, "scrubbed");
  if (exception2 !== void 0) event.exception = exception2;
  const contexts = scrubContexts(value.contexts, "scrubbed");
  if (contexts !== void 0) event.contexts = contexts;
  const tags = scrubTags(value.tags, "scrubbed");
  if (tags !== void 0) event.tags = tags;
  const user = scrubUser(value.user);
  if (user !== void 0) event.user = user;
  const threads = scrubThreads(value.threads);
  if (threads !== void 0) event.threads = threads;
  return event;
}
function projectFatalMetadataEvent(value) {
  if (!isRecord2(value) || value.level !== "fatal") return void 0;
  const event = { level: "fatal" };
  setCode(event, "event_id", value.event_id);
  setNumber(event, "timestamp", value.timestamp);
  setNumber(event, "start_timestamp", value.start_timestamp);
  setCode(event, "platform", value.platform);
  setCode(event, "release", value.release);
  setCode(event, "dist", value.dist, 64);
  setCode(event, "environment", value.environment);
  const exception2 = scrubExceptionValues(value.exception, "fatal-metadata");
  if (exception2 !== void 0) event.exception = exception2;
  const contexts = scrubContexts(value.contexts, "fatal-metadata");
  if (contexts !== void 0) event.contexts = contexts;
  const tags = scrubTags(value.tags, "fatal-metadata");
  if (tags !== void 0) event.tags = tags;
  return event;
}
function projectSession(value) {
  if (!isRecord2(value)) return void 0;
  const session = {};
  setBoolean(session, "init", value.init);
  setCode(session, "sid", value.sid);
  setCode(session, "timestamp", value.timestamp, 64);
  setCode(session, "started", value.started, 64);
  setNumber(session, "duration", value.duration);
  if (typeof value.status === "string" && SESSION_STATUSES.has(value.status)) {
    session.status = value.status;
  }
  setNumber(session, "errors", value.errors);
  if (isRecord2(value.attrs)) {
    const attrs = {};
    setCode(attrs, "release", value.attrs.release, 128);
    setCode(attrs, "environment", value.attrs.environment, 64);
    if (Object.keys(attrs).length > 0) session.attrs = attrs;
  }
  return Object.keys(session).length > 0 ? session : void 0;
}
function projectSessionAggregates(value) {
  if (!isRecord2(value) || !Array.isArray(value.aggregates)) return void 0;
  const result = {};
  if (isRecord2(value.attrs)) {
    const attrs = {};
    setCode(attrs, "release", value.attrs.release, 128);
    setCode(attrs, "environment", value.attrs.environment, 64);
    if (Object.keys(attrs).length > 0) result.attrs = attrs;
  }
  result.aggregates = value.aggregates.slice(0, 100).flatMap((candidate) => {
    if (!isRecord2(candidate)) return [];
    const aggregate = {};
    setCode(aggregate, "started", candidate.started, 64);
    setNumber(aggregate, "exited", candidate.exited);
    setNumber(aggregate, "errored", candidate.errored);
    setNumber(aggregate, "crashed", candidate.crashed);
    return [aggregate];
  });
  return result;
}
function projectClientReport(value) {
  if (!isRecord2(value) || !Array.isArray(value.discarded_events)) return void 0;
  const timestamp2 = finiteNumber(value.timestamp);
  if (timestamp2 === void 0) return void 0;
  const discardedEvents = value.discarded_events.slice(0, 100).flatMap((candidate) => {
    if (!isRecord2(candidate)) return [];
    const reason = boundedCode(candidate.reason);
    const category = boundedCode(candidate.category);
    const quantity = nonNegativeNumber(candidate.quantity);
    return reason !== void 0 && category !== void 0 && quantity !== void 0 ? [{ reason, category, quantity }] : [];
  });
  return { timestamp: timestamp2, discarded_events: discardedEvents };
}
function projectEnvelopeHeader(value) {
  if (!isRecord2(value)) return {};
  const header = {};
  setCode(header, "event_id", value.event_id);
  setCode(header, "sent_at", value.sent_at, 64);
  return header;
}
function projectRestrictedItem(item, tier) {
  const [header, payload] = item;
  switch (header.type) {
    case "event": {
      const event = tier === "scrubbed" ? projectScrubbedEvent(payload) : projectFatalMetadataEvent(payload);
      return event === void 0 ? void 0 : [{ type: "event" }, event];
    }
    case "session": {
      if (tier !== "scrubbed") return void 0;
      const session = projectSession(payload);
      return session === void 0 ? void 0 : [{ type: "session" }, session];
    }
    case "sessions": {
      if (tier !== "scrubbed") return void 0;
      const sessions = projectSessionAggregates(payload);
      return sessions === void 0 ? void 0 : [{ type: "sessions" }, sessions];
    }
    case "client_report": {
      if (tier !== "scrubbed") return void 0;
      const report = projectClientReport(payload);
      return report === void 0 ? void 0 : [{ type: "client_report" }, report];
    }
    default:
      return void 0;
  }
}
function projectSandSentryEnvelope(envelope, tier) {
  if (tier === "full") return envelope;
  const items = envelope[1].map((item) => projectRestrictedItem(item, tier)).filter((item) => item !== void 0);
  if (items.length === 0) return void 0;
  return [projectEnvelopeHeader(envelope[0]), items];
}

// src/shared/observability/sentry.ts
var SAND_SENTRY_DSN = "https://9fb7a1b8cb70c207a28a00476311bd40@metrics.cursor.sh/4511747394240513";
function isRecord3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function isUnknownProcessEnvelope(envelope) {
  for (const [itemHeader, itemPayload] of envelope[1]) {
    if (itemHeader.type !== "event" || !isRecord3(itemPayload)) {
      continue;
    }
    if (isRecord3(itemPayload.tags) && itemPayload.tags["event.process"] === "unknown") {
      return true;
    }
  }
  return false;
}
function envelopeAccount(envelope, currentUserId) {
  if (currentUserId === void 0) return "match";
  let matched = false;
  for (const [itemHeader, itemPayload] of envelope[1]) {
    if (!isRecord3(itemPayload)) continue;
    let id;
    if (itemHeader.type === "event" && isRecord3(itemPayload.user)) {
      id = itemPayload.user.id;
    } else if (itemHeader.type === "session") {
      id = itemPayload.did;
    }
    if (typeof id === "string" || typeof id === "number") {
      if (String(id) !== currentUserId) return "mismatch";
      matched = true;
    }
  }
  return matched ? "match" : "missing";
}
var SandSentryPrivacyGate = class {
  tier = "fatal-metadata";
  userId;
  setTier(tier) {
    this.tier = tier;
  }
  setUserId(userId) {
    this.userId = userId;
  }
  handle(envelope) {
    if (isUnknownProcessEnvelope(envelope)) return void 0;
    const account = envelopeAccount(envelope, this.userId);
    let tier = this.tier;
    if (account === "mismatch") tier = "fatal-metadata";
    else if (account === "missing" && tier === "full") tier = "scrubbed";
    return projectSandSentryEnvelope(envelope, tier);
  }
  belongsToCurrentAccount(envelope) {
    return envelopeAccount(envelope, this.userId) === "match";
  }
};
function gateEnvelopeSend(gate, send, onAccepted) {
  return (envelope) => {
    const projected = gate.handle(envelope);
    if (projected === void 0) return Promise.resolve({});
    if (onAccepted !== void 0 && gate.belongsToCurrentAccount(envelope)) {
      onAccepted(projected);
    }
    return send(projected);
  };
}

// src/host/local-exec/sentry.ts
function initSandSentryDaemon() {
  const environment = process.env.SAND_SENTRY_ENVIRONMENT;
  const release2 = process.env.SAND_SENTRY_RELEASE;
  if (environment === void 0 || release2 === void 0) return void 0;
  try {
    const gate = new SandSentryPrivacyGate();
    init2({
      dsn: SAND_SENTRY_DSN,
      environment,
      release: release2,
      includeServerName: false,
      defaultIntegrations: false,
      skipOpenTelemetrySetup: true,
      integrations: [
        eventFiltersIntegration(),
        functionToStringIntegration(),
        linkedErrorsIntegration(),
        dedupeIntegration()
      ],
      transport: (transportOptions) => {
        const base = makeNodeTransport(transportOptions);
        return {
          ...base,
          send: gateEnvelopeSend(gate, (envelope) => base.send(envelope))
        };
      }
    });
    setTag("sand.process", "local-exec-daemon");
    return (error4, kind) => void captureException(error4, {
      level: "fatal",
      tags: { "crash.kind": kind }
    });
  } catch (error4) {
    console.error("[sand-local-exec-daemon] Sentry init failed:", error4);
    return void 0;
  }
}
function flushSandSentry(timeoutMs) {
  return flush(timeoutMs);
}

// src/host/process-crash-guard.ts
function toError2(value) {
  return value instanceof Error ? value : new Error(String(value));
}
function handleProcessCrash(options, kind, value) {
  const error4 = toError2(value);
  console.error(`[${options.scope}] ${kind} (kept alive):`, error4);
  try {
    options.onError?.(error4, kind);
  } catch {
  }
}
function installProcessCrashGuards(options) {
  let reporter = options.onError;
  const report = (kind, value) => handleProcessCrash({ scope: options.scope, onError: reporter }, kind, value);
  process.on("uncaughtException", (value) => report("uncaughtException", value));
  process.on("unhandledRejection", (value) => report("unhandledRejection", value));
  return {
    setReporter: (onError) => {
      reporter = onError;
    }
  };
}

// src/shared/invariant.ts
var SandInvariantViolation = class extends Error {
  constructor(message) {
    super(message);
    this.name = "SandInvariantViolation";
  }
};
var installedReporter = null;
function installInvariantReporter(reporter) {
  invariant(
    installedReporter === null,
    "installInvariantReporter: a reporter is already installed"
  );
  installedReporter = reporter;
  return () => {
    if (installedReporter === reporter) installedReporter = null;
  };
}
var STRIPPED_MESSAGE = "Invariant violation (message stripped in packaged builds; the stack identifies the site)";
function messagesStripped() {
  return true;
}
var FRAME_LINE = /^at /;
var OWN_FRAME = /^at (?:new SandInvariantViolation\b|invariant\b|installInvariantReporter\b)/;
function topApplicationFrame(violation) {
  const stack = violation.stack;
  if (stack == null || !stack.startsWith(headerOf(violation))) return null;
  for (const raw of stack.slice(headerOf(violation).length).split("\n")) {
    const frame = raw.trim();
    if (!FRAME_LINE.test(frame) || OWN_FRAME.test(frame)) continue;
    return frame;
  }
  return null;
}
function headerOf(violation) {
  return violation.message === "" ? violation.name : `${violation.name}: ${violation.message}`;
}
function invariant(condition, message) {
  if (condition) return;
  let violationMessage;
  if (messagesStripped()) {
    violationMessage = STRIPPED_MESSAGE;
  } else if (typeof message === "function") {
    violationMessage = message();
  } else {
    violationMessage = message;
  }
  const violation = new SandInvariantViolation(violationMessage);
  installedReporter?.({ name: violation.name, frame: topApplicationFrame(violation) });
  throw violation;
}

// src/local-exec-daemon/invariant-violation-log.ts
var DAEMON_INVARIANT_VIOLATION_EVENT = "sand.local_exec_daemon.invariant_violation";
function writeInvariantViolationLog({ name }, write = (line) => void process.stdout.write(line)) {
  write(`${JSON.stringify({ event: DAEMON_INVARIANT_VIOLATION_EVENT, name })}
`);
}

// src/local-exec-daemon/main.ts
var shutdownDeadline = createDeadlinePolicy2({
  name: "local-exec-daemon-shutdown",
  timeoutMs: 2e3
});
var reportCrash;
async function main() {
  installInvariantReporter((report) => writeInvariantViolationLog(report));
  const guards = installProcessCrashGuards({ scope: "sand-local-exec-daemon" });
  reportCrash = initSandSentryDaemon();
  if (reportCrash) guards.setReporter(reportCrash);
  const daemon = await runLocalExecDaemon();
  console.log(
    `[sand-local-exec-daemon] started (pid ${process.pid}); serving local exec over the gateway`
  );
  let isShuttingDown = false;
  const shutdown = (signal) => {
    if (isShuttingDown) return;
    isShuttingDown = true;
    console.log(`[sand-local-exec-daemon] received ${signal}, shutting down`);
    void shutdownDeadline.run(() => daemon.close()).finally(() => process.exit(0));
  };
  process.on("SIGTERM", () => shutdown("SIGTERM"));
  process.on("SIGINT", () => shutdown("SIGINT"));
}
main().catch((error4) => {
  void shutdownDeadline.run(async () => {
    reportCrash?.(error4 instanceof Error ? error4 : new Error(String(error4)), "fatal");
    await flushSandSentry(1500);
  }).finally(() => process.exit(1));
});
/*! Bundled license information:

ieee754/index.js:
  (*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> *)

image-q/dist/cjs/image-q.cjs:
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * cie94.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ciede2000.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * cmetric.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * common.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * constants.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ditherErrorDiffusionArray.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * euclidean.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * helper.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * hueStatistics.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * iq.ts - Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * lab2rgb.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * lab2xyz.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * manhattanNeuQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * nearestColor.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * palette.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * pngQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * point.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * pointContainer.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2hsl.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2lab.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgb2xyz.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * ssim.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * wuQuant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * xyz2lab.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * xyz2rgb.ts - part of Image Quantization Library
   *)
  (**
   * @preserve
   * MIT License
   *
   * Copyright 2015-2018 Igor Bezkrovnyi
   *
   * Permission is hereby granted, free of charge, to any person obtaining a copy
   * of this software and associated documentation files (the "Software"), to
   * deal in the Software without restriction, including without limitation the
   * rights to use, copy, modify, merge, publish, distribute, sublicense, and/or
   * sell copies of the Software, and to permit persons to whom the Software is
   * furnished to do so, subject to the following conditions:
   *
   * The above copyright notice and this permission notice shall be included in
   * all copies or substantial portions of the Software.
   *
   * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL
   * THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
   * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
   * IN THE SOFTWARE.
   *
   * riemersma.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * colorHistogram.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * neuquant.ts - part of Image Quantization Library
   *)
  (**
   * @preserve TypeScript port:
   * Copyright 2015-2018 Igor Bezkrovnyi
   * All rights reserved. (MIT Licensed)
   *
   * rgbquant.ts - part of Image Quantization Library
   *)

re2js/build/index.esm.js:
  (*!
   * re2js
   * RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
   *
   * @version v1.2.2
   * @author Alexey Vasiliev
   * @homepage https://github.com/le0pard/re2js#readme
   * @repository github:le0pard/re2js
   * @license MIT
   *)

js-yaml/dist/js-yaml.mjs:
  (*! js-yaml 4.1.0 https://github.com/nodeca/js-yaml @license MIT *)
*/