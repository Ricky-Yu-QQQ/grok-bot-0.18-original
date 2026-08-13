// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/index.js
var init_main2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/index.js"() {
    init_esm26();
    init_electron_breadcrumbs();
    init_onuncaughtexception();
    init_sentry_minidump();
    init_electron_minidump();
    init_preload_injection();
    init_main_process_session();
    init_browser_window_session();
    init_additional_context();
    init_net_breadcrumbs();
    init_child_process();
    init_screenshots();
    init_renderer_profiling();
    init_normalize_paths();
    init_electron_context();
    init_gpu_context();
    init_renderer_anr();
    init_electron_net();
    init_electron_offline_net();
    init_sdk();
    init_stack_parse2();
    init_ipc();
  }
});

// src/shared/feedback.ts
var SAND_FEEDBACK_MESSAGE_MAX_CHARS, SAND_FEEDBACK_CONVERSATION_ID_MAX_CHARS, SAND_FEEDBACK_ACCOUNT_SLOT_MAX_CHARS, SAND_FEEDBACK_SENTRY_EVENT_ID_MAX_COUNT, SAND_FEEDBACK_SENTRY_EVENT_ID_PATTERN;
var init_feedback = __esm({
  "src/shared/feedback.ts"() {
    "use strict";
    SAND_FEEDBACK_MESSAGE_MAX_CHARS = 1e4;
    SAND_FEEDBACK_CONVERSATION_ID_MAX_CHARS = 512;
    SAND_FEEDBACK_ACCOUNT_SLOT_MAX_CHARS = 512;
    SAND_FEEDBACK_SENTRY_EVENT_ID_MAX_COUNT = 5;
    SAND_FEEDBACK_SENTRY_EVENT_ID_PATTERN = /^[0-9a-f]{32}$/;
  }
});

// src/shared/observability/sentry-privacy-mode.ts
function sandSentryPrivacyTierForMode(mode) {
  switch (mode) {
    case PrivacyMode.USAGE_DATA_TRAINING_ALLOWED:
    case PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED:
      return "full";
    case PrivacyMode.NO_TRAINING:
      return "scrubbed";
    case PrivacyMode.NO_STORAGE:
    case PrivacyMode.UNSPECIFIED:
    case void 0:
    default:
      return "fatal-metadata";
  }
}
var init_sentry_privacy_mode = __esm({
  "src/shared/observability/sentry-privacy-mode.ts"() {
    "use strict";
    init_privacy_mode_pb();
  }
});

// src/shared/observability/sentry-scrub.ts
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
function isSandSentryBoundedTagValue(value) {
  return boundedTagValue(value) !== void 0;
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
      const version4 = boundedCode(candidate.version);
      return name !== void 0 && version4 !== void 0 ? [{ name, version: version4 }] : [];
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
  const request3 = {};
  setCode(request3, "method", value.method);
  const url3 = scrubAppUrl(value.url);
  if (url3 !== void 0) request3.url = url3;
  return Object.keys(request3).length > 0 ? request3 : void 0;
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
    const match2 = COMPONENT_STACK_LINE.exec(line);
    return match2?.[1] !== void 0 && match2[2] !== void 0 ? [`${match2[1]} ${match2[2]}`] : [];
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
  const app38 = projectAppContext(value.app);
  if (app38 !== void 0) contexts.app = app38;
  const os9 = projectOsContext(value.os);
  if (os9 !== void 0) contexts.os = os9;
  if (tier === "fatal-metadata") {
    return Object.keys(contexts).length > 0 ? contexts : void 0;
  }
  for (const key of ["runtime", "browser", "chrome", "node"]) {
    const runtime = projectRuntimeContext(value[key]);
    if (runtime !== void 0) contexts[key] = runtime;
  }
  const device = projectDeviceContext(value.device);
  if (device !== void 0) contexts.device = device;
  const electron2 = projectElectronContext(value.electron);
  if (electron2 !== void 0) contexts.electron = electron2;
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
  const request3 = scrubRequest(value.request);
  if (request3 !== void 0) event.request = request3;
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
  const session3 = {};
  setBoolean(session3, "init", value.init);
  setCode(session3, "sid", value.sid);
  setCode(session3, "timestamp", value.timestamp, 64);
  setCode(session3, "started", value.started, 64);
  setNumber(session3, "duration", value.duration);
  if (typeof value.status === "string" && SESSION_STATUSES.has(value.status)) {
    session3.status = value.status;
  }
  setNumber(session3, "errors", value.errors);
  if (isRecord2(value.attrs)) {
    const attrs = {};
    setCode(attrs, "release", value.attrs.release, 128);
    setCode(attrs, "environment", value.attrs.environment, 64);
    if (Object.keys(attrs).length > 0) session3.attrs = attrs;
  }
  return Object.keys(session3).length > 0 ? session3 : void 0;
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
      const session3 = projectSession(payload);
      return session3 === void 0 ? void 0 : [{ type: "session" }, session3];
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
var REDACTED_PATH, REDACTED_URL, REDACTED_EXCEPTION_MESSAGE, REDACTION_VALUE, BOUNDED_CODE, BOUNDED_OPAQUE_ID, BOUNDED_NODE_FRAME_FILENAME, BOUNDED_APP_URL, COMPONENT_STACK_LINE, MAX_EXCEPTIONS, MAX_FRAMES, MAX_THREADS, MAX_COMPONENT_STACK_LINES, STRICT_FATAL_TAGS, SEVERITY_LEVELS, SESSION_STATUSES;
var init_sentry_scrub = __esm({
  "src/shared/observability/sentry-scrub.ts"() {
    "use strict";
    init_timezone();
    REDACTED_PATH = "<REDACTED: user-file-path>";
    REDACTED_URL = "<REDACTED: url>";
    REDACTED_EXCEPTION_MESSAGE = "<REDACTED: exception-message>";
    REDACTION_VALUE = /^<REDACTED: [A-Za-z ,-]+>$/;
    BOUNDED_CODE = /^[A-Za-z0-9._:@-]+$/;
    BOUNDED_OPAQUE_ID = /^[A-Za-z0-9._:@|-]+$/;
    BOUNDED_NODE_FRAME_FILENAME = /^node:[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;
    BOUNDED_APP_URL = /^app:\/\/\/[A-Za-z0-9._-]+(\/[A-Za-z0-9._-]+)*$/;
    COMPONENT_STACK_LINE = /^\s*(in|at)\s+([A-Za-z0-9$_.]{1,128})(?:\s|\(|$)/;
    MAX_EXCEPTIONS = 8;
    MAX_FRAMES = 100;
    MAX_THREADS = 16;
    MAX_COMPONENT_STACK_LINES = 64;
    STRICT_FATAL_TAGS = /* @__PURE__ */ new Set([
      "app_flavor",
      "event.environment",
      "event.origin",
      "event.process",
      "exit.reason",
      "crash.kind",
      "sand.failure_code",
      "sand.process"
    ]);
    SEVERITY_LEVELS = /* @__PURE__ */ new Set(["fatal", "error", "warning", "log", "info", "debug"]);
    SESSION_STATUSES = /* @__PURE__ */ new Set(["ok", "exited", "crashed", "abnormal"]);
  }
});

// src/shared/observability/sentry.ts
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
function gateEnvelopeSend(gate2, send, onAccepted) {
  return (envelope) => {
    const projected = gate2.handle(envelope);
    if (projected === void 0) return Promise.resolve({});
    if (onAccepted !== void 0 && gate2.belongsToCurrentAccount(envelope)) {
      onAccepted(projected);
    }
    return send(projected);
  };
}
function gateTransport(gate2, transport, onAccepted) {
  return {
    ...transport,
    send: gateEnvelopeSend(gate2, (envelope) => transport.send(envelope), onAccepted)
  };
}
function purgeableSpoolStore(store) {
  let purgeEpoch = 0;
  const shiftedAtEpoch = /* @__PURE__ */ new WeakMap();
  return {
    push: (envelope) => store.push(envelope),
    unshift: (envelope) => {
      const epoch = typeof envelope === "object" && envelope !== null ? shiftedAtEpoch.get(envelope) : void 0;
      if (epoch !== void 0 && epoch < purgeEpoch) return Promise.resolve();
      return store.unshift(envelope);
    },
    shift: async () => {
      const envelope = await store.shift();
      if (typeof envelope === "object" && envelope !== null) {
        shiftedAtEpoch.set(envelope, purgeEpoch);
      }
      return envelope;
    },
    purge: async () => {
      let purged = 0;
      while (purged < MAX_SPOOL_PURGE_SHIFTS && await store.shift() !== void 0) {
        purged += 1;
      }
      purgeEpoch += 1;
      return purged;
    }
  };
}
function captureOfflineSpoolStore(transportOptions, capture) {
  if (!isRecord3(transportOptions)) return;
  const createStore = transportOptions.createStore;
  if (typeof createStore !== "function") return;
  transportOptions.createStore = (...args) => {
    const store = purgeableSpoolStore(
      createStore.apply(transportOptions, args)
    );
    capture(store);
    return store;
  };
}
function makeSandSentryOfflineTransport(options) {
  let spoolStore;
  const offline = options.makeOfflineTransport((transportOptions) => {
    captureOfflineSpoolStore(transportOptions, (store) => {
      spoolStore = store;
    });
    return gateTransport(options.gate, options.makeNetworkTransport(transportOptions));
  })(options.transportOptions);
  return {
    ...gateTransport(options.gate, offline, options.onEnvelopeAccepted),
    purgeSpool: async () => spoolStore === void 0 ? 0 : spoolStore.purge()
  };
}
var SAND_SENTRY_DSN, SAND_SENTRY_CONVERSATION_TAG, SandSentryPrivacyGate, SandSentryAccountPrivacySync, SENTRY_EVENT_ID_PATTERN, SandSentryEventIdRing, MAX_SPOOL_PURGE_SHIFTS;
var init_sentry = __esm({
  "src/shared/observability/sentry.ts"() {
    "use strict";
    init_sentry_scrub();
    SAND_SENTRY_DSN = "https://9fb7a1b8cb70c207a28a00476311bd40@metrics.cursor.sh/4511747394240513";
    SAND_SENTRY_CONVERSATION_TAG = "sand.conversation_id";
    SandSentryPrivacyGate = class {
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
    SandSentryAccountPrivacySync = class {
      sequence = 0;
      authId;
      begin(authId) {
        const reset = authId === void 0 || authId !== this.authId;
        const identityChanged = this.authId !== void 0 && authId !== this.authId;
        this.authId = authId;
        return { sequence: ++this.sequence, reset, identityChanged };
      }
      isCurrent(request3) {
        return request3.sequence === this.sequence;
      }
      finish(request3, value) {
        return this.isCurrent(request3) ? value : void 0;
      }
    };
    SENTRY_EVENT_ID_PATTERN = /^[0-9a-f]{32}$/;
    SandSentryEventIdRing = class {
      capacity;
      ids = [];
      constructor(capacity) {
        this.capacity = capacity;
      }
      record(envelope) {
        for (const [itemHeader, itemPayload] of envelope[1]) {
          if (itemHeader.type !== "event" || !isRecord3(itemPayload)) continue;
          const id = itemPayload.event_id;
          if (typeof id !== "string" || !SENTRY_EVENT_ID_PATTERN.test(id)) continue;
          this.ids = [id, ...this.ids.filter((known) => known !== id)].slice(0, this.capacity);
        }
      }
      list() {
        return this.ids;
      }
      clear() {
        this.ids = [];
      }
    };
    MAX_SPOOL_PURGE_SHIFTS = 64;
  }
});

// src/electron-main/telemetry/sentry.ts
function recentSandSentryEventIds() {
  return eventIdRing.list();
}
function bindSandSentryIdentity(userId) {
  if (userId !== ringOwnerUserId) {
    ringOwnerUserId = userId;
    eventIdRing.clear();
  }
  gate.setUserId(userId);
}
function applySandSentryPrivacyMode(mode) {
  gate.setTier(sandSentryPrivacyTierForMode(mode));
}
async function completeSandSentryInitialPrivacySync() {
  if (initialOfflineFlushStarted || offlineTransport === void 0) return;
  initialOfflineFlushStarted = true;
  await offlineTransport.flush();
}
function purgeSandSentrySpool() {
  return offlineTransport?.purgeSpool() ?? Promise.resolve(0);
}
async function syncSandSentryAccount(status, fetchPrivacyMode) {
  const authId = status.kind === "logged-in" ? status.authId : void 0;
  const privacySync = sentryPrivacySync.begin(authId);
  if (privacySync.reset) applySandSentryPrivacyMode(void 0);
  if (privacySync.identityChanged) {
    bindSandSentryIdentity(authId);
    await purgeSandSentrySpool();
    if (!sentryPrivacySync.isCurrent(privacySync)) return;
  }
  if (status.kind !== "logged-in" || !authId) {
    setSandSentryUser(null);
    if (status.kind === "logged-out" && sentryPrivacySync.isCurrent(privacySync))
      await completeSandSentryInitialPrivacySync();
    return;
  }
  setSandSentryUser({ id: authId, email: status.email });
  const mode = await fetchPrivacyMode();
  if (!sentryPrivacySync.isCurrent(privacySync)) return;
  const resolvedMode = sentryPrivacySync.finish(privacySync, mode);
  if (resolvedMode !== void 0) applySandSentryPrivacyMode(resolvedMode);
  await completeSandSentryInitialPrivacySync();
}
function captureSandSentryWarning(message) {
  captureMessage(message, { level: "warning" });
}
function captureSandDesktopCrash(error6, kind) {
  captureException(error6, {
    tags: { "sand.process": "desktop-main", "sand.crash_kind": kind }
  });
}
function captureSandDesktopStartupFailure(error6, phase) {
  captureException(error6, {
    tags: { "sand.process": "desktop-main", "sand.startup_phase": phase }
  });
}
function reportSandSentryInvariantViolation({ name }) {
  captureMessage(name, {
    level: "error",
    tags: { "sand.telemetry_report": "invariant_violation" }
  });
}
function captureSandCoordinatorCrash(report) {
  const error6 = new Error(report.errorMessage);
  error6.name = report.errorName;
  if (report.errorStack != null) error6.stack = report.errorStack;
  captureException(error6, {
    tags: {
      "sand.process": "coordinator",
      "sand.crash_kind": report.kind
    }
  });
}
function setSandSentryUser(user) {
  bindSandSentryIdentity(user?.id);
  getIsolationScope().setUser(user);
}
function setSandSentryConversation(agentId) {
  setTag(SAND_SENTRY_CONVERSATION_TAG, agentId ?? void 0);
}
function getAppFlavor() {
  return import_electron26.app.runningUnderARM64Translation ? `${process.arch}-rosetta` : process.arch;
}
function initSandSentry(options) {
  init({
    dsn: SAND_SENTRY_DSN,
    environment: options.environment,
    release: options.release,
    defaultIntegrations: false,
    integrations: [
      sentryMinidumpIntegration(),
      electronContextIntegration(),
      normalizePathsIntegration(),
      additionalContextIntegration(),
      eventFiltersIntegration(),
      functionToStringIntegration(),
      linkedErrorsIntegration(),
      dedupeIntegration(),
      nodeContextIntegration({ cloudResource: false }),
      mainProcessSessionIntegration({ sendOnCreate: true })
    ],
    transport: (transportOptions) => {
      const transport = makeSandSentryOfflineTransport({
        gate,
        transportOptions: { ...transportOptions, flushAtStartup: false },
        makeOfflineTransport: (makeBaseTransport) => makeElectronOfflineTransport(makeBaseTransport),
        makeNetworkTransport: (networkOptions) => makeElectronTransport(networkOptions),
        onEnvelopeAccepted: (envelope) => eventIdRing.record(envelope)
      });
      offlineTransport = transport;
      return transport;
    }
  });
  setTag("app_flavor", getAppFlavor());
}
function resolveSandSentryEnvironment(args) {
  if (args.isLabBuild) return "sand-lab";
  if (args.sandTrack === "nightly") return "sand-nightly";
  if (args.sandTrack === "dogfood") return "sand-dogfood";
  return "sand";
}
function initSandSentryForDesktop(args) {
  if (!args.enabled) return;
  const release3 = `sand@${import_electron26.app.getVersion()}`;
  process.env.SAND_SENTRY_ENVIRONMENT = args.environment;
  process.env.SAND_SENTRY_RELEASE = release3;
  try {
    initSandSentry({ environment: args.environment, release: release3 });
  } catch (e) {
    console.error("Failed to initialize Sentry in main process", e);
  }
}
var import_electron26, gate, eventIdRing, ringOwnerUserId, offlineTransport, initialOfflineFlushStarted, sentryPrivacySync;
var init_sentry2 = __esm({
  "src/electron-main/telemetry/sentry.ts"() {
    "use strict";
    init_main2();
    import_electron26 = require("electron");
    init_feedback();
    init_sentry_privacy_mode();
    init_sentry();
    gate = new SandSentryPrivacyGate();
    eventIdRing = new SandSentryEventIdRing(SAND_FEEDBACK_SENTRY_EVENT_ID_MAX_COUNT);
    initialOfflineFlushStarted = false;
    sentryPrivacySync = new SandSentryAccountPrivacySync();
  }
});

// src/shared/retry-after.ts
function parseRetryAfterHeaderMs(raw, nowMs = Date.now()) {
  const trimmed = raw?.trim();
  if (trimmed == null || trimmed === "") {
    return void 0;
  }
  const seconds = Number(trimmed);
  if (Number.isFinite(seconds)) {
    return seconds <= 0 ? 0 : Math.round(seconds * 1e3);
  }
  const whenMs = Date.parse(trimmed);
  if (Number.isNaN(whenMs)) {
    return void 0;
  }
  const deltaMs = whenMs - nowMs;
  return deltaMs <= 0 ? 0 : deltaMs;
}
var init_retry_after = __esm({
  "src/shared/retry-after.ts"() {
    "use strict";
  }
});

// src/shared/connect-errors.ts
function isRateLimitConnectError(error6) {
  return error6 instanceof ConnectError && error6.code === Code.ResourceExhausted;
}
function isInvalidArgumentConnectError(error6) {
  return error6 instanceof ConnectError && error6.code === Code.InvalidArgument;
}
function isDeadlineExceededConnectError(error6) {
  return error6 instanceof ConnectError && error6.code === Code.DeadlineExceeded;
}
function isTransientConnectError(error6) {
  if (!(error6 instanceof ConnectError)) return false;
  switch (error6.code) {
    case Code.Unavailable:
    case Code.DeadlineExceeded:
    case Code.ResourceExhausted:
      return true;
    default:
      return false;
  }
}
function getConnectRetryAfterMs(error6, nowMs = Date.now()) {
  if (!(error6 instanceof ConnectError)) return void 0;
  return parseRetryAfterHeaderMs(error6.metadata.get("retry-after"), nowMs);
}
var init_connect_errors = __esm({
  "src/shared/connect-errors.ts"() {
    "use strict";
    init_esm15();
    init_retry_after();
  }
});

// src/shared/external-url-policy.ts
function externalUrl(value) {
  if (typeof value !== "string" || value.length === 0) return null;
  try {
    return new URL(value);
  } catch {
    return null;
  }
}
function parseAllowedExternalUrl(value) {
  const url3 = externalUrl(value);
  if (url3 == null || !ALLOWED_EXTERNAL_PROTOCOLS.has(url3.protocol)) {
    return null;
  }
  return url3.href;
}
function isHttpExternalUrl(value) {
  const url3 = externalUrl(value);
  return url3?.protocol === "http:" || url3?.protocol === "https:";
}
var ALLOWED_EXTERNAL_PROTOCOLS;
var init_external_url_policy = __esm({
  "src/shared/external-url-policy.ts"() {
    "use strict";
    ALLOWED_EXTERNAL_PROTOCOLS = /* @__PURE__ */ new Set([
      "http:",
      "https:",
      "mailto:",
      "obsidian:",
      "tel:"
    ]);
  }
});

// src/electron-main/secrets/secret-store.ts
function resolveSecretStorageMode(args) {
  return args.isEncryptionAvailable ? "encrypted" : "in-memory";
}
function isSecureStorageSimulatedUnavailable() {
  return !import_electron27.app.isPackaged && process.env.SAND_SIMULATE_SECURE_STORAGE_UNAVAILABLE === "1";
}
function ensureLinuxBasicTextOptIn() {
  if (linuxBasicTextOptedIn || process.platform !== "linux") return;
  try {
    if (import_electron27.safeStorage.getSelectedStorageBackend() === "basic_text") {
      import_electron27.safeStorage.setUsePlainTextEncryption(true);
      linuxBasicTextOptedIn = true;
    }
  } catch (error6) {
    reportDesktopEdgeFailure("secret-store", "linux-backend", error6);
  }
}
function isOsEncryptionAvailable() {
  if (isSecureStorageSimulatedUnavailable()) return false;
  ensureLinuxBasicTextOptIn();
  return import_electron27.safeStorage.isEncryptionAvailable();
}
function initializeSecureStorage() {
  isOsEncryptionAvailable();
}
function currentMode() {
  return resolveSecretStorageMode({
    isEncryptionAvailable: isOsEncryptionAvailable()
  });
}
function warnInMemoryOnce() {
  if (warnedInMemory) return;
  warnedInMemory = true;
  captureSandSentryWarning(
    "[sand] OS secure storage (keychain/keyring) is unavailable; Cursor tokens are kept in memory for this session only and will NOT persist across restart. Set up a system keychain/keyring for persistent encrypted sign-in."
  );
}
function getStorePath() {
  return (0, import_node_path36.join)(import_electron27.app.getPath("userData"), SECRETS_FILENAME);
}
function accountScopeFromAccessToken(accessToken) {
  const sub = parseJwtPayload(accessToken)?.sub;
  if (sub == null || sub.length === 0) return null;
  return (0, import_node_crypto9.createHash)("sha256").update(sub).digest("hex");
}
function parseStoredEncryptedSecret(stored) {
  if (!stored.startsWith(SCOPED_CIPHERTEXT_PREFIX)) {
    return { accountScope: null, ciphertextBase64: stored };
  }
  const separatorIndex = stored.indexOf(":", SCOPED_CIPHERTEXT_PREFIX.length);
  if (separatorIndex < 0) return null;
  const accountScope = stored.slice(SCOPED_CIPHERTEXT_PREFIX.length, separatorIndex);
  const ciphertextBase64 = stored.slice(separatorIndex + 1);
  if (!ACCOUNT_SCOPE_PATTERN.test(accountScope) || ciphertextBase64.length === 0) return null;
  return { accountScope, ciphertextBase64 };
}
function encryptSecret(key, value) {
  const ciphertextBase64 = import_electron27.safeStorage.encryptString(value).toString("base64");
  const accountScope = key === ACCESS_TOKEN_KEY ? accountScopeFromAccessToken(value) : null;
  return accountScope == null ? ciphertextBase64 : `${SCOPED_CIPHERTEXT_PREFIX}${accountScope}:${ciphertextBase64}`;
}
function withoutCursorAuth(map4) {
  if (!CURSOR_AUTH_KEYS.some((key) => key in map4)) return map4;
  const next = { ...map4 };
  for (const key of CURSOR_AUTH_KEYS) delete next[key];
  return next;
}
function canKeepCursorAuthRecovery(map4, accessToken) {
  const incomingScope = accountScopeFromAccessToken(accessToken);
  if (incomingScope == null) return false;
  const stored = map4[ACCESS_TOKEN_KEY];
  if (stored == null || stored.startsWith(LEGACY_PLAINTEXT_PREFIX)) return false;
  return parseStoredEncryptedSecret(stored)?.accountScope === incomingScope;
}
async function stampUnscopedAccessToken(args) {
  const { stored, encrypted, value } = args;
  const accountScope = accountScopeFromAccessToken(value);
  if (accountScope == null || encrypted.accountScope != null) return;
  try {
    await updateDisk((map4) => {
      if (map4[ACCESS_TOKEN_KEY] !== stored) return map4;
      return {
        ...map4,
        [ACCESS_TOKEN_KEY]: `${SCOPED_CIPHERTEXT_PREFIX}${accountScope}:${encrypted.ciphertextBase64}`
      };
    });
  } catch (error6) {
    reportDesktopEdgeFailure("secret-store", "write", error6);
  }
}
async function loadFromDisk() {
  try {
    const raw = await import_node_fs16.promises.readFile(getStorePath(), "utf-8");
    const parsed2 = JSON.parse(raw);
    if (typeof parsed2 !== "object" || parsed2 === null) return {};
    const result = {};
    for (const [k2, v2] of Object.entries(parsed2)) {
      if (typeof v2 === "string") result[k2] = v2;
    }
    return result;
  } catch (error6) {
    if (findSystemErrno(error6) === "ENOENT") return {};
    throw error6;
  }
}
async function getDiskCache() {
  const pending = diskCachePromise ??= loadFromDisk();
  try {
    return await pending;
  } catch (error6) {
    if (diskCachePromise === pending) diskCachePromise = void 0;
    throw error6;
  }
}
async function writeAtomic(map4) {
  const path19 = getStorePath();
  await import_node_fs16.promises.mkdir((0, import_node_path36.dirname)(path19), { recursive: true });
  const tempPath = `${path19}.${process.pid}.${(0, import_node_crypto9.randomUUID)()}.tmp`;
  await import_node_fs16.promises.writeFile(tempPath, JSON.stringify(map4, null, 2), "utf-8");
  await import_node_fs16.promises.rename(tempPath, path19);
}
async function updateDisk(update) {
  const operation = diskMutationTail.then(async () => {
    const current = await getDiskCache();
    const next = update(current);
    if (next === current) return;
    await writeAtomic(next);
    diskCachePromise = Promise.resolve(next);
  });
  diskMutationTail = operation.then(
    () => void 0,
    () => void 0
  );
  await operation;
}
async function migrateLegacyPlaintext(args) {
  const { key, stored, value } = args;
  if (isOsEncryptionAvailable()) {
    await updateDisk((map4) => {
      if (map4[key] !== stored) return map4;
      return { ...map4, [key]: encryptSecret(key, value) };
    });
  } else {
    warnInMemoryOnce();
    if (!sessionSecrets.has(key)) sessionSecrets.set(key, value);
    await updateDisk((map4) => {
      if (map4[key] !== stored) return map4;
      const next = { ...map4 };
      delete next[key];
      return next;
    });
  }
}
async function readSecret(key) {
  const session3 = sessionSecrets.get(key);
  if (session3 != null) return session3;
  const map4 = await getDiskCache();
  const stored = map4[key];
  if (stored == null) return null;
  if (stored.startsWith(LEGACY_PLAINTEXT_PREFIX)) {
    const value = Buffer.from(stored.slice(LEGACY_PLAINTEXT_PREFIX.length), "base64").toString(
      "utf8"
    );
    await migrateLegacyPlaintext({ key, stored, value });
    return value;
  }
  if (!isOsEncryptionAvailable()) return null;
  const encrypted = parseStoredEncryptedSecret(stored);
  if (encrypted == null) return null;
  try {
    const value = import_electron27.safeStorage.decryptString(Buffer.from(encrypted.ciphertextBase64, "base64"));
    if (key === ACCESS_TOKEN_KEY) {
      await stampUnscopedAccessToken({ stored, encrypted, value });
    }
    return value;
  } catch {
    return null;
  }
}
async function writeSecret(key, value) {
  if (value.length === 0) {
    await deleteSecret(key);
    return;
  }
  if (currentMode() === "encrypted") {
    await updateDisk((map4) => ({ ...map4, [key]: encryptSecret(key, value) }));
    sessionSecrets.delete(key);
    return;
  }
  warnInMemoryOnce();
  if (key === ACCESS_TOKEN_KEY) {
    await updateDisk(
      (map4) => canKeepCursorAuthRecovery(map4, value) ? map4 : withoutCursorAuth(map4)
    );
  }
  sessionSecrets.set(key, value);
}
async function deleteSecret(key) {
  sessionSecrets.delete(key);
  await updateDisk((map4) => {
    if (!(key in map4)) return map4;
    const next = { ...map4 };
    delete next[key];
    return next;
  });
}
function isEncryptedStorageAvailable() {
  return currentMode() === "encrypted";
}
async function waitForEncryptedStorage(isAvailable = isEncryptedStorageAvailable, options = {}) {
  if (isAvailable()) return true;
  const timeoutMs = options.timeoutMs ?? SECURE_STORAGE_READY_TIMEOUT_MS;
  const intervalMs = options.intervalMs ?? SECURE_STORAGE_POLL_INTERVAL_MS;
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    await delay2(intervalMs);
    if (isAvailable()) return true;
  }
  return false;
}
var import_node_crypto9, import_node_fs16, import_node_path36, import_electron27, SECRETS_FILENAME, SCOPED_CIPHERTEXT_PREFIX, ACCOUNT_SCOPE_PATTERN, ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY, CURSOR_AUTH_KEYS, LEGACY_PLAINTEXT_PREFIX, diskCachePromise, diskMutationTail, sessionSecrets, warnedInMemory, linuxBasicTextOptedIn, SECURE_STORAGE_READY_TIMEOUT_MS, SECURE_STORAGE_POLL_INTERVAL_MS;
var init_secret_store = __esm({
  "src/electron-main/secrets/secret-store.ts"() {
    "use strict";
    import_node_crypto9 = require("node:crypto");
    import_node_fs16 = require("node:fs");
    import_node_path36 = require("node:path");
    import_electron27 = require("electron");
    init_async();
    init_cursor_token();
    init_system_errno();
    init_desktop_edge_failures();
    init_sentry2();
    SECRETS_FILENAME = "sand-secrets.json";
    SCOPED_CIPHERTEXT_PREFIX = "scoped:v1:";
    ACCOUNT_SCOPE_PATTERN = /^[0-9a-f]{64}$/u;
    ACCESS_TOKEN_KEY = "cursor-access-token";
    REFRESH_TOKEN_KEY = "cursor-refresh-token";
    CURSOR_AUTH_KEYS = [ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY];
    LEGACY_PLAINTEXT_PREFIX = "plaintext:v1:";
    diskMutationTail = Promise.resolve();
    sessionSecrets = /* @__PURE__ */ new Map();
    warnedInMemory = false;
    linuxBasicTextOptedIn = false;
    SECURE_STORAGE_READY_TIMEOUT_MS = 5e3;
    SECURE_STORAGE_POLL_INTERVAL_MS = 200;
  }
});

// src/electron-main/account/cursor-machine-id.ts
async function getOrCreateMachineId() {
  const existing = await readSecret(MACHINE_ID_SECRET_KEY);
  if (existing != null) return existing;
  await waitForEncryptedStorage();
  const afterSettle = await readSecret(MACHINE_ID_SECRET_KEY);
  if (afterSettle != null) return afterSettle;
  const machineId = (0, import_node_crypto10.randomUUID)();
  await writeSecret(MACHINE_ID_SECRET_KEY, machineId);
  return machineId;
}
var import_node_crypto10, MACHINE_ID_SECRET_KEY;
var init_cursor_machine_id = __esm({
  "src/electron-main/account/cursor-machine-id.ts"() {
    "use strict";
    import_node_crypto10 = require("node:crypto");
    init_secret_store();
    MACHINE_ID_SECRET_KEY = "cursor-machine-id";
  }
});

// src/electron-main/account/cursor-profile.ts
var cursor_profile_exports = {};
__export(cursor_profile_exports, {
  buildSandUsageSummary: () => buildSandUsageSummary,
  cancelSandTrial: () => cancelSandTrial,
  displayNameFromProfile: () => displayNameFromProfile,
  fetchCursorProfile: () => fetchCursorProfile,
  fetchLocalToolPermissionCeiling: () => fetchLocalToolPermissionCeiling,
  fetchSandUsageSummary: () => fetchSandUsageSummary,
  fetchSandWeeklyUsage: () => fetchSandWeeklyUsage,
  fetchUserPrivacyMode: () => fetchUserPrivacyMode,
  fetchUserPrivacyModeEnabled: () => fetchUserPrivacyModeEnabled,
  invokeSandDashboardAction: () => invokeSandDashboardAction,
  isLiveSandTrial: () => isLiveSandTrial,
  privacyModeEnabledForMode: () => privacyModeEnabledForMode,
  splitAccountName: () => splitAccountName,
  toWeeklyUsage: () => toWeeklyUsage,
  updateCursorProfileName: () => updateCursorProfileName,
  upgradeCtaOf: () => upgradeCtaOf
});
function displayNameFromProfile(firstName, lastName) {
  const parts = [firstName?.trim(), lastName?.trim()].filter(
    (part) => part != null && part.length > 0
  );
  return parts.join(" ");
}
function nonEmpty(value) {
  const trimmed = value?.trim();
  return trimmed != null && trimmed.length > 0 ? trimmed : void 0;
}
async function fetchCursorProfile(getAccessToken) {
  try {
    const client = createSandCursorBackendClient(DashboardService, {
      getAccessToken,
      // This module is desktop-only (main.cts loads it lazily), so the Electron
      // secret-store machine id is the right resolver here.
      getMachineId: () => getOrCreateMachineId()
    });
    const [me2, isAnysphereUser] = await Promise.all([
      client.getMe(new GetMeRequest({}), {
        timeoutMs: PROFILE_REQUEST_TIMEOUT_MS
      }),
      client.getTeams(new GetTeamsRequest({}), {
        timeoutMs: PROFILE_REQUEST_TIMEOUT_MS
      }).then(isAnysphereTeamMember).catch((error6) => {
        reportDesktopEdgeFailure("cursor-profile", "teams-membership", error6);
        return false;
      })
    ]);
    return {
      displayName: nonEmpty(displayNameFromProfile(me2.firstName, me2.lastName)),
      email: nonEmpty(me2.email),
      profilePictureUrl: nonEmpty(me2.profilePictureUrl),
      isAnysphereUser
    };
  } catch {
    return null;
  }
}
function splitAccountName(name) {
  const parts = name.split(/\s+/).filter((part) => part.length > 0);
  return { firstName: parts[0] ?? "", lastName: parts.slice(1).join(" ") };
}
async function updateCursorProfileName(getAccessToken, name) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken,
    getMachineId: () => getOrCreateMachineId()
  });
  await client.updateUserName(new UpdateUserNameRequest(splitAccountName(name)), {
    timeoutMs: PROFILE_REQUEST_TIMEOUT_MS
  });
}
function privacyModeEnabledForMode(mode) {
  return mode !== PrivacyMode.USAGE_DATA_TRAINING_ALLOWED && mode !== PrivacyMode.USAGE_CODEBASE_TRAINING_ALLOWED;
}
async function fetchUserPrivacyModeEnabled(getAccessToken) {
  return privacyModeEnabledForMode(await fetchUserPrivacyMode(getAccessToken));
}
async function fetchUserPrivacyMode(getAccessToken) {
  try {
    const client = createSandCursorBackendClient(DashboardService, {
      getAccessToken,
      getMachineId: () => getOrCreateMachineId()
    });
    const response = await client.getUserPrivacyMode(new GetUserPrivacyModeRequest({}), {
      timeoutMs: PROFILE_REQUEST_TIMEOUT_MS
    });
    return response.privacyMode;
  } catch {
    return void 0;
  }
}
async function fetchSandWeeklyUsage(getAccessToken) {
  try {
    const client = createSandCursorBackendClient(DashboardService, {
      getAccessToken,
      getMachineId: () => getOrCreateMachineId()
    });
    const [status, currentPeriodUsage] = await Promise.allSettled([
      client.getSandUsageStatus(new GetSandUsageStatusRequest({}), {
        timeoutMs: PROFILE_REQUEST_TIMEOUT_MS
      }),
      client.getCurrentPeriodUsage(new GetCurrentPeriodUsageRequest({}), {
        timeoutMs: PROFILE_REQUEST_TIMEOUT_MS
      })
    ]);
    if (status.status !== "fulfilled") return null;
    return toWeeklyUsage(
      status.value,
      currentPeriodUsage.status === "fulfilled" ? currentPeriodUsage.value : null,
      Date.now()
    );
  } catch {
    return null;
  }
}
function isLiveSandTrial(sandTrialExpiresAt, nowMs) {
  if (sandTrialExpiresAt == null) return false;
  const expiresMs = sandTrialExpiresAt.toDate().getTime();
  return Number.isFinite(expiresMs) && expiresMs > nowMs;
}
function toWeeklyUsage(status, currentPeriodUsage, _nowMs) {
  if (status.usesPooledEnterpriseAllowance) {
    return null;
  }
  if (status.usagePercent == null || !Number.isFinite(status.usagePercent)) {
    return null;
  }
  const nextResetMs = status.nextResetTimestampUtc?.toDate().getTime();
  const hasIncludedUsage = status.hasNonZeroIncludedLimit === true;
  return {
    percentUsed: Math.max(status.usagePercent, 0),
    nextResetMs: nextResetMs != null && Number.isFinite(nextResetMs) && nextResetMs > 0 ? nextResetMs : null,
    hasNonZeroIncludedLimit: hasIncludedUsage,
    onDemand: hasIncludedUsage ? toOnDemandSpend(currentPeriodUsage) : null
  };
}
function toOnDemandSpend(response) {
  const spendLimitUsage = response?.spendLimitUsage;
  const limitCents = normalizedLimitCents(spendLimitUsage?.individualLimit);
  if (spendLimitUsage == null || limitCents == null) {
    return null;
  }
  return {
    usedCents: spendLimitUsage.individualUsed,
    limitCents
  };
}
function isAnysphereTeamMember(response) {
  return response.teams.some(
    (team) => team.id === ANYSPHERE_TEAM_ID && team.hasBilling && team.seats > 0
  );
}
async function fetchLocalToolPermissionCeiling(getAccessToken) {
  try {
    const client = createSandCursorBackendClient(DashboardService, {
      getAccessToken,
      getMachineId: () => getOrCreateMachineId()
    });
    const response = await client.getTeamAdminSettingsOrEmptyIfNotInTeam(
      new GetTeamAdminSettingsRequest({}),
      { timeoutMs: PROFILE_REQUEST_TIMEOUT_MS }
    );
    switch (response.localToolControls?.permissionCeiling) {
      case LocalToolPermissionCeiling.NEVER:
        return "never";
      case LocalToolPermissionCeiling.ASK:
        return "ask";
      case LocalToolPermissionCeiling.ALWAYS:
        return "always";
      default:
        return void 0;
    }
  } catch {
    return void 0;
  }
}
function normalizedLimitCents(limitCents) {
  if (limitCents === void 0 || !Number.isFinite(limitCents) || limitCents <= 0 || limitCents >= NO_LIMIT_SENTINEL_CENTS) {
    return null;
  }
  return limitCents;
}
function onDemandOf(currentPeriodUsage) {
  const spendLimitUsage = currentPeriodUsage?.spendLimitUsage;
  if (currentPeriodUsage === void 0 || spendLimitUsage === void 0) {
    return null;
  }
  const billingCycleEndMs = Number(currentPeriodUsage.billingCycleEnd);
  return {
    usedCents: Number.isFinite(spendLimitUsage.individualUsed) ? spendLimitUsage.individualUsed : 0,
    limitCents: normalizedLimitCents(spendLimitUsage.individualLimit),
    resetTimestampMs: Number.isFinite(billingCycleEndMs) && billingCycleEndMs > 0 ? billingCycleEndMs : null
  };
}
function upgradeCtaOf(recommendation) {
  const button = recommendation?.cta;
  if (recommendation == null || button == null || button.label === "") {
    return null;
  }
  switch (button.action.case) {
    case "url": {
      const url3 = button.action.value.url;
      if (!isHttpExternalUrl(url3)) return null;
      return {
        label: button.label,
        disabled: recommendation.disabled,
        action: { kind: "open-url", url: url3 }
      };
    }
    case "dashboardAction": {
      const value = button.action.value;
      if (!SUPPORTED_DASHBOARD_ACTIONS.has(value.action)) return null;
      return {
        label: button.label,
        disabled: recommendation.disabled,
        action: {
          kind: "dashboard-action",
          action: value.action,
          args: { ...value.args },
          successMessage: nonEmpty(value.successMessage) ?? null
        }
      };
    }
    default:
      return null;
  }
}
function buildSandUsageSummary(args) {
  const { sandStatus, currentPeriodUsage, teams, nowMs } = args;
  const resetMs = sandStatus.nextResetTimestampUtc?.toDate().getTime();
  const isSandTrial = isLiveSandTrial(sandStatus.sandTrialExpiresAt, nowMs);
  const hasNonZeroIncludedLimit = sandStatus.hasNonZeroIncludedLimit === true;
  return {
    isEnterprise: teams.teams.some((team) => team.isEnterprise),
    sandUsagePercent: sandStatus.usagePercent !== void 0 && Number.isFinite(sandStatus.usagePercent) && sandStatus.usagePercent >= 0 ? sandStatus.usagePercent : null,
    sandUsageResetTimestampMs: resetMs !== void 0 && Number.isFinite(resetMs) && resetMs > 0 ? resetMs : null,
    hasAvailableUsage: sandStatus.hasAvailableUsage === true,
    isSandTrial,
    hasEndedSandTrial: args.trialClaimGranted === true && !isSandTrial,
    hasNonZeroIncludedLimit,
    canCancelSandTrial: isSandTrial && sandStatus.sandTrialCancelable === true,
    onDemand: hasNonZeroIncludedLimit ? onDemandOf(currentPeriodUsage) : null,
    upgradeCta: upgradeCtaOf(sandStatus.upgradeRecommendation)
  };
}
async function fetchSandUsageSummary(getAccessToken) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken,
    getMachineId: () => getOrCreateMachineId()
  });
  const [sandStatus, currentPeriodUsage, teams, trialClaim] = await Promise.all([
    client.getSandUsageStatus(new GetSandUsageStatusRequest({}), {
      timeoutMs: USAGE_REQUEST_TIMEOUT_MS
    }),
    client.getCurrentPeriodUsage(new GetCurrentPeriodUsageRequest({}), {
      timeoutMs: USAGE_REQUEST_TIMEOUT_MS
    }).catch((error6) => {
      if (isInvalidArgumentConnectError(error6)) return void 0;
      throw error6;
    }),
    client.getTeams(new GetTeamsRequest({}), {
      timeoutMs: USAGE_REQUEST_TIMEOUT_MS
    }),
    client.getSandTrialClaimStatus(new GetSandTrialClaimStatusRequest({}), {
      timeoutMs: USAGE_REQUEST_TIMEOUT_MS
    })
  ]);
  return buildSandUsageSummary({
    sandStatus,
    currentPeriodUsage,
    teams,
    nowMs: Date.now(),
    trialClaimGranted: trialClaim.status === GetSandTrialClaimStatusResponse_SandTrialClaimStatus.GRANTED
  });
}
async function cancelSandTrial(getAccessToken) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken,
    getMachineId: () => getOrCreateMachineId()
  });
  try {
    await client.cancelSandTrial(new CancelSandTrialRequest({}), {
      timeoutMs: USAGE_REQUEST_TIMEOUT_MS
    });
    return { ok: true, message: null };
  } catch (error6) {
    return {
      ok: false,
      message: error6 instanceof ConnectError ? nonEmpty(error6.rawMessage) ?? null : null
    };
  }
}
async function invokeSandDashboardAction(getAccessToken, request3) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken,
    getMachineId: () => getOrCreateMachineId()
  });
  const response = await client.clientAction(
    new ClientActionRequest({ action: request3.action, args: request3.args }),
    { timeoutMs: USAGE_REQUEST_TIMEOUT_MS }
  );
  return {
    ok: response.success,
    message: nonEmpty(response.success ? response.infoMessage : response.errorMessage) ?? null
  };
}
var PROFILE_REQUEST_TIMEOUT_MS, ANYSPHERE_TEAM_ID, USAGE_REQUEST_TIMEOUT_MS, NO_LIMIT_SENTINEL_CENTS;
var init_cursor_profile = __esm({
  "src/electron-main/account/cursor-profile.ts"() {
    "use strict";
    init_dashboard_connect();
    init_dashboard_pb();
    init_privacy_mode_pb();
    init_esm15();
    init_connect_errors();
    init_external_url_policy();
    init_cursor_inference();
    init_usage();
    init_desktop_edge_failures();
    init_cursor_machine_id();
    PROFILE_REQUEST_TIMEOUT_MS = 1e4;
    ANYSPHERE_TEAM_ID = 1;
    USAGE_REQUEST_TIMEOUT_MS = 15e3;
    NO_LIMIT_SENTINEL_CENTS = 2147483647;
  }
});

// src/shared/errors/bounded.ts
function brandedEnumOf(values, fallback2) {
  const admitted = new Set(values);
  return (value) => {
    if (value === void 0) return void 0;
    return admitted.has(value) ? value : fallback2;
  };
}
function brandLiteralEnum(value) {
  return value;
}
function brandedId(value) {
  return value !== void 0 && OPAQUE_ID.test(value) ? value : void 0;
}
var OPAQUE_ID, SAND_ERRNO_TAGS, SAND_ERRNO_FALLBACK, brandedErrno;
var init_bounded = __esm({
  "src/shared/errors/bounded.ts"() {
    "use strict";
    OPAQUE_ID = /^[0-9A-Za-z._:|-]{1,128}$/;
    SAND_ERRNO_TAGS = [
      "ECONNREFUSED",
      "ECONNRESET",
      "ECONNABORTED",
      "ETIMEDOUT",
      "EPIPE",
      "ENETRESET",
      "ENETDOWN",
      "ENETUNREACH",
      "EHOSTUNREACH",
      "EHOSTDOWN",
      "EAI_AGAIN",
      "ENOTFOUND",
      "EADDRINUSE",
      "EACCES",
      "EPERM",
      "ENOENT",
      "ENOSPC",
      "EDQUOT",
      "EROFS",
      "EBUSY",
      "EMFILE",
      "EIO"
    ];
    SAND_ERRNO_FALLBACK = "E_OTHER";
    brandedErrno = brandedEnumOf(SAND_ERRNO_TAGS, SAND_ERRNO_FALLBACK);
  }
});

// src/shared/errors/registry.ts
function isRegisteredCode(code) {
  return typeof code === "string" && Object.hasOwn(SAND_ERROR_DEFINITIONS, code);
}
function sandErrorWireCode(error6) {
  const code = error6.code;
  return isRegisteredCode(code) ? code : UNREGISTERED_CODE;
}
function tagName(field) {
  return field.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}
function sandErrorTags(error6) {
  const code = sandErrorWireCode(error6);
  const definition = SAND_ERROR_DEFINITIONS[code];
  const tags = {
    error_code: code,
    error_domain: definition.domain,
    error_retryable: String(definition.retryable)
  };
  if (code !== error6.code) return tags;
  const declared = new Set(definition.payload);
  for (const [field, value] of Object.entries(error6)) {
    if (field === "code" || value === void 0 || !declared.has(field)) continue;
    if (typeof value === "number" && Number.isFinite(value)) {
      tags[tagName(field)] = String(value);
    } else if (typeof value === "boolean") {
      tags[tagName(field)] = String(value);
    } else if (typeof value === "string" && BOUNDED_TAG_VALUE.test(value)) {
      tags[tagName(field)] = value;
    }
  }
  return tags;
}
var SAND_ERROR_DEFINITIONS, SandError, UNREGISTERED_CODE, BOUNDED_TAG_VALUE;
var init_registry = __esm({
  "src/shared/errors/registry.ts"() {
    "use strict";
    SAND_ERROR_DEFINITIONS = {
      "SAND-E0001": {
        name: "unregistered",
        domain: "registry",
        retryable: false,
        summary: "A value that is not a registered SandError reached the emit boundary and was reclassified; the original code and payload never ship.",
        payload: [],
        seededFrom: "sandErrorTags emit-boundary validation in registry.ts"
      },
      "SAND-E0101": {
        name: "gatewayRefused",
        domain: "transport",
        retryable: true,
        summary: "Gateway connection refused: nothing accepted the desktop-to-box connect.",
        payload: ["errno"],
        seededFrom: "classifyGatewayFetchFailure `refused` in gateway-reachability.ts"
      },
      "SAND-E0102": {
        name: "gatewayTimeout",
        domain: "transport",
        retryable: true,
        summary: "Gateway attempt timed out: the deadline fired with no reply.",
        payload: ["errno"],
        seededFrom: "classifyGatewayFetchFailure `timeout` in gateway-reachability.ts"
      },
      "SAND-E0103": {
        name: "gatewayHttp5xx",
        domain: "transport",
        retryable: true,
        summary: "Gateway replied 5xx: the pod proxy routed but the gateway or host errored.",
        payload: ["httpStatus"],
        seededFrom: "outcomeForHttpStatus `http_5xx` in gateway-reachability.ts"
      },
      "SAND-E0104": {
        name: "gatewayDns",
        domain: "transport",
        retryable: true,
        summary: "Gateway host name did not resolve.",
        payload: ["errno"],
        seededFrom: "classifyGatewayFetchFailure `dns` in gateway-reachability.ts"
      },
      "SAND-E0105": {
        name: "gatewayNetwork",
        domain: "transport",
        retryable: true,
        summary: "Gateway transport failed on a live-but-broken route.",
        payload: ["errno"],
        seededFrom: "classifyGatewayFetchFailure `network` in gateway-reachability.ts"
      },
      "SAND-E0106": {
        name: "backendHttpStatus",
        domain: "transport",
        retryable: true,
        summary: "Cursor backend replied with a non-ok HTTP status.",
        payload: ["httpStatus"],
        seededFrom: "classifyDeliveryError BackendStatusError in sand-automation-fire-consumer.ts"
      },
      "SAND-E0107": {
        name: "backendUnreachable",
        domain: "transport",
        retryable: true,
        summary: "Cursor backend was unreachable over the transport.",
        payload: ["errno"],
        seededFrom: "classifyDeliveryError errno branch in sand-automation-fire-consumer.ts"
      },
      "SAND-E0108": {
        name: "backendDeliveryFailed",
        domain: "transport",
        retryable: true,
        summary: "Backend delivery attempt failed outside the status and errno shapes; the caller retries with backoff.",
        payload: [],
        seededFrom: "classifyDeliveryError fallback in sand-automation-fire-consumer.ts"
      },
      "SAND-E0109": {
        name: "logShipTimeout",
        domain: "transport",
        retryable: true,
        summary: "A structured-log submitLogs attempt hit the transport submit deadline; the batch requeues and redelivers.",
        payload: ["batchEntries"],
        seededFrom: "isDeadlineExpiry in structured-log-transport.ts shipLogs"
      },
      "SAND-E0110": {
        name: "streamStalled",
        domain: "transport",
        retryable: true,
        summary: "Established gateway event stream went silent past the stall watchdog and was torn down; the loop reconnects.",
        payload: [],
        seededFrom: "stallWatchdog downReason `stall-timeout` in gateway-client.ts"
      },
      "SAND-E0111": {
        name: "localExecNoProviders",
        domain: "transport",
        retryable: true,
        summary: "Local-machine action refused: no desktop is registered on the reverse local-exec channel.",
        payload: [],
        seededFrom: "requireProvider providers.size === 0 in local-exec-bridge.ts"
      },
      "SAND-E0112": {
        name: "localExecProvidersStale",
        domain: "transport",
        retryable: true,
        summary: "Local-machine action refused: desktops are registered on the reverse local-exec channel but none heartbeated inside the liveness window.",
        payload: [],
        seededFrom: "requireProvider live-resolve miss in local-exec-bridge.ts"
      },
      "SAND-E0113": {
        name: "localExecComputerUnknown",
        domain: "transport",
        retryable: true,
        summary: "Local-machine action refused: the addressed computer matches no registered desktop connection.",
        payload: [],
        seededFrom: "requireProvider unknown-computerId branch in local-exec-bridge.ts"
      },
      "SAND-E0201": {
        name: "boxAccessDenied",
        domain: "auth",
        retryable: false,
        summary: "Backend refused box access for a NO_STORAGE (privacy-mode) account.",
        payload: [],
        seededFrom: "GATEWAY_NO_STORAGE_MESSAGE_MARKER `no_storage` in gateway-reachability.ts"
      },
      "SAND-E0202": {
        name: "gatewayAccessDenied",
        domain: "auth",
        retryable: false,
        summary: "Gateway attempt was refused by an auth/entitlement gate (401/403); a retry cannot fix it.",
        payload: ["httpStatus"],
        seededFrom: "outcomeForHttpStatus `access_denied` in gateway-reachability.ts"
      },
      "SAND-E0203": {
        name: "connectorAuthStartRefused",
        domain: "auth",
        retryable: false,
        summary: "Connector OAuth flow could not start: the connector cannot mint a sign-in link in its current state.",
        payload: ["reason"],
        seededFrom: "authenticateServer refusal branches in mcp-auth-watch-lifecycle.ts"
      },
      "SAND-E0204": {
        name: "connectorAuthStartFailed",
        domain: "auth",
        retryable: true,
        summary: "Connector OAuth flow failed to start: the backend OAuth status probe failed.",
        payload: ["reason"],
        seededFrom: "checkAuthStatus throw in mcp-auth-watch-lifecycle.ts authenticateServer"
      },
      "SAND-E0205": {
        name: "connectorOauthCallbackFailed",
        domain: "auth",
        retryable: true,
        summary: "Connector OAuth callback did not complete: the provider redirected an error or no code, or the backend rejected the exchange.",
        payload: ["reason"],
        seededFrom: "loopback handleRequest failure branches in mcp-oauth-loopback.ts"
      },
      "SAND-E0206": {
        name: "connectorAuthAbandoned",
        domain: "auth",
        retryable: true,
        summary: "Connector OAuth flow expired: the started flow's token never landed within the watch window.",
        payload: [],
        seededFrom: "pollPendingAuthWatch expiry in mcp-auth-watch-lifecycle.ts"
      },
      "SAND-E0207": {
        name: "webauthnNoProvider",
        domain: "auth",
        retryable: true,
        summary: "WebAuthn proxy ceremony refused: no desktop is registered on the reverse WebAuthn channel.",
        payload: [],
        seededFrom: "selectProvider empty registry in webauthn-proxy-bridge.ts"
      },
      "SAND-E0208": {
        name: "webauthnProviderStale",
        domain: "auth",
        retryable: true,
        summary: "WebAuthn proxy ceremony refused: desktops are registered but none heartbeated inside the liveness window.",
        payload: [],
        seededFrom: "selectProvider live-resolve miss in webauthn-proxy-bridge.ts"
      },
      "SAND-E0209": {
        name: "webauthnCeremonyTimedOut",
        domain: "auth",
        retryable: true,
        summary: "WebAuthn proxy ceremony timed out: the desktop never settled it inside the ceremony deadline.",
        payload: [],
        seededFrom: "DeadlineExceededError branch in webauthn-proxy-bridge.ts requestCeremony"
      },
      "SAND-E0210": {
        name: "webauthnConsentDeclined",
        domain: "auth",
        retryable: false,
        summary: "WebAuthn proxy ceremony declined by the user at the desktop consent prompt.",
        payload: [],
        seededFrom: "consent decline branch in node-agent-coordinator/webauthn/provider.ts"
      },
      "SAND-E0211": {
        name: "webauthnSignFailed",
        domain: "auth",
        retryable: true,
        summary: "WebAuthn proxy signing leg failed on the desktop: the signer reported a DOMException instead of an assertion.",
        payload: ["domError", "signErrorClass"],
        seededFrom: "signer error frames in node-agent-coordinator/webauthn/provider.ts"
      },
      "SAND-E0212": {
        name: "webauthnDesktopFailed",
        domain: "auth",
        retryable: true,
        summary: "WebAuthn proxy ceremony failed on the desktop outside the declined and signing shapes, or an older desktop reported no stage attribution.",
        payload: ["domError", "signErrorClass"],
        seededFrom: "unattributed error settlement in webauthn-proxy-bridge.ts"
      },
      "SAND-E0213": {
        name: "webauthnDispatchFailed",
        domain: "auth",
        retryable: true,
        summary: "WebAuthn proxy ceremony dispatch failed: the selected desktop's request stream refused the ceremony write.",
        payload: [],
        seededFrom: "provider.send throw in webauthn-proxy-bridge.ts requestCeremony"
      },
      "SAND-E0214": {
        name: "sessionRefreshHttpStatus",
        domain: "auth",
        retryable: true,
        summary: "Cursor session token refresh got a non-ok HTTP status; the session is kept and a later refresh may succeed.",
        payload: ["httpStatus"],
        seededFrom: "non-ok /oauth/token response in cursor-auth.ts runRefreshAccessToken"
      },
      "SAND-E0215": {
        name: "sessionRefreshNetwork",
        domain: "auth",
        retryable: true,
        summary: "Cursor session token refresh failed on the transport before any backend verdict; the session is kept.",
        payload: ["errno"],
        seededFrom: "fetch throw in cursor-auth.ts runRefreshAccessToken"
      },
      "SAND-E0216": {
        name: "sessionRefreshBadPayload",
        domain: "auth",
        retryable: true,
        summary: "Cursor session token refresh returned an ok status without a usable token payload; the session is kept.",
        payload: [],
        seededFrom: "unreadable body / empty access_token branches in cursor-auth.ts runRefreshAccessToken"
      },
      "SAND-E0217": {
        name: "sessionRefreshRejected",
        domain: "auth",
        retryable: false,
        summary: "Cursor session refresh was terminally rejected (backend shouldLogout verdict or an unparseable token response) with no rotation-race rescue; the user was signed out.",
        payload: [],
        seededFrom: "shouldLogout / parse-failure sign-out in cursor-auth.ts runRefreshAccessToken"
      },
      "SAND-E0218": {
        name: "sessionPolicyRefused",
        domain: "auth",
        retryable: false,
        summary: "Cursor session refresh was refused by the device's MDM sign-in policy; the user was signed out.",
        payload: [],
        seededFrom: "MDM policy verdict in cursor-auth.ts runRefreshAccessToken"
      },
      "SAND-E0219": {
        name: "sessionSecretsUnavailable",
        domain: "auth",
        retryable: false,
        summary: "OS secure storage is unavailable, so the signed-in session's Cursor tokens are held in memory only and will not survive a restart.",
        payload: [],
        seededFrom: "noteSecretsUnavailableSession in cursor-auth.ts storeAuthentication callers"
      },
      "SAND-E0301": {
        name: "bootStageStalled",
        domain: "rebuild",
        retryable: true,
        summary: "Box rebuild stalled before completing a boot stage.",
        payload: ["stage"],
        seededFrom: "SAND_BOX_BOOT_STAGES in host/ports/telemetry.ts"
      },
      "SAND-E0302": {
        name: "hostLifecycleStalled",
        domain: "rebuild",
        retryable: true,
        summary: "In-box host startup stalled inside a lifecycle phase.",
        payload: [],
        seededFrom: "HostLifecycleProgress watchdog in host-lifecycle-progress.ts"
      },
      "SAND-E0303": {
        name: "hostLifecycleFailed",
        domain: "rebuild",
        retryable: true,
        summary: "In-box host startup failed inside a lifecycle phase.",
        payload: [],
        seededFrom: "HostLifecycleProgress.fail in host-lifecycle-progress.ts"
      },
      "SAND-E0304": {
        name: "boxImageCheckTimedOut",
        domain: "rebuild",
        retryable: true,
        summary: "Box image-update check hit its deadline before the backend answered.",
        payload: [],
        seededFrom: "DeadlineExceededError branch in forever-box-service.ts"
      },
      "SAND-E0305": {
        name: "boxImageCheckFailed",
        domain: "rebuild",
        retryable: true,
        summary: "Box image-update check failed before its deadline.",
        payload: [],
        seededFrom: "Image-check catch fallback in forever-box-service.ts"
      },
      "SAND-E0401": {
        name: "providerOverloaded",
        domain: "agent",
        retryable: true,
        summary: "Model provider is overloaded (capacity or rate limit).",
        payload: ["connectCode"],
        seededFrom: "isProviderCapacityError in transient-stream-error.ts"
      },
      "SAND-E0402": {
        name: "firstTokenStall",
        domain: "agent",
        retryable: true,
        summary: "Model provider streamed nothing within the first-token deadline.",
        payload: [],
        seededFrom: "isFirstTokenStallError in transient-stream-error.ts"
      },
      "SAND-E0403": {
        name: "streamReset",
        domain: "agent",
        retryable: true,
        summary: "Turn stream dropped on a transient transport reset.",
        payload: ["connectCode", "errno"],
        seededFrom: "isTransientStreamError in transient-stream-error.ts"
      },
      "SAND-E0404": {
        name: "contextWindowOverflow",
        domain: "agent",
        retryable: false,
        summary: "Turn hit a context-window overflow dead end a retry would repeat.",
        payload: [],
        seededFrom: "isContextOverflowDeadEnd in transient-stream-error.ts"
      },
      "SAND-E0405": {
        name: "backendRejected",
        domain: "agent",
        retryable: false,
        summary: "Backend rejected the turn with a terminal structured error.",
        payload: ["connectCode"],
        seededFrom: "isRetryableProviderError false + findBackendConnectError in turn-runtime.ts"
      },
      "SAND-E0406": {
        name: "turnRetryable",
        domain: "agent",
        retryable: true,
        summary: "Turn failed retryably outside every more specific shape.",
        payload: ["connectCode"],
        seededFrom: "isRetryableProviderError true in turn-runtime.ts"
      },
      "SAND-E0407": {
        name: "agentUnclassified",
        domain: "agent",
        retryable: false,
        summary: "Agent-path operation failed outside every classified shape.",
        payload: [],
        seededFrom: "classifyAgentError fallback in turn-runtime.ts"
      },
      "SAND-E0408": {
        name: "backendCapacityDeferred",
        domain: "agent",
        retryable: true,
        summary: "Backend deferred the turn at capacity with a server-paced retry-after; the runner sleeps the paced delay and retries.",
        payload: ["connectCode", "retryAfterMs"],
        seededFrom: "isProviderCapacityError + serverRetryAfterMsFromError in classifyAgentError (turn-runtime.ts)"
      },
      "SAND-E0409": {
        name: "memorySynthesisInvalidOutput",
        domain: "agent",
        retryable: false,
        summary: "Memory synthesis produced an invalid proposal: unparseable output, an unknown evidence citation, or a change the memory state rejected.",
        payload: [],
        seededFrom: "MemorySynthesisAttemptError invalid-output + applySynthesis invalid in memory-synthesis-service.ts"
      },
      "SAND-E0410": {
        name: "memorySynthesisRejected",
        domain: "agent",
        retryable: false,
        summary: "Memory synthesis verification did not approve the proposed changes.",
        payload: [],
        seededFrom: "MemorySynthesisAttemptError rejected in memory-synthesis-service.ts"
      },
      "SAND-E0411": {
        name: "memorySynthesisStale",
        domain: "agent",
        retryable: true,
        summary: "Memory files changed under a synthesis run; the pending evidence re-queues against the fresh state.",
        payload: [],
        seededFrom: "applySynthesis stale in memory-synthesis-service.ts"
      },
      "SAND-E0412": {
        name: "memorySynthesisEvidenceDropped",
        domain: "agent",
        retryable: false,
        summary: "Pending synthesis evidence was shed by a capacity cap before any run consumed it.",
        payload: [],
        seededFrom: "recordTurn overflow shedding in memory-synthesis-service.ts"
      },
      "SAND-E0413": {
        name: "memorySynthesisFailed",
        domain: "agent",
        retryable: true,
        summary: "Memory synthesis run failed outside the classified shapes (inference transport or deadline).",
        payload: [],
        seededFrom: "runAgent catch fallback in memory-synthesis-service.ts"
      },
      "SAND-E0414": {
        name: "conversationTooLarge",
        domain: "agent",
        retryable: false,
        summary: "Turn refused at the conversation-size hard cap: the live conversation tree is over the limit and GC could not shrink it, so the refusal repeats until GC succeeds or the user starts a new conversation.",
        payload: [],
        seededFrom: "SandConversationTooLargeError turn gate in conversation-size-limits.ts"
      },
      "SAND-E0501": {
        name: "updateFeedFetchFailed",
        domain: "update",
        retryable: true,
        summary: "Update-feed fetch threw before any HTTP status arrived (network, DNS, or TLS transport).",
        payload: [],
        seededFrom: "classifyUpdateCheckError `fetch_throw` in update-telemetry.ts"
      },
      "SAND-E0502": {
        name: "updateFeedHttpStatus",
        domain: "update",
        retryable: true,
        summary: "Update server replied with a non-ok HTTP status.",
        payload: ["httpStatus"],
        seededFrom: "classifyUpdateCheckError `http_non_ok` in update-telemetry.ts"
      },
      "SAND-E0503": {
        name: "updateFeedMalformed",
        domain: "update",
        retryable: false,
        summary: "Update server's response body failed the feed schema.",
        payload: [],
        seededFrom: "classifyUpdateCheckError `malformed_body` in update-telemetry.ts"
      },
      "SAND-E0504": {
        name: "updateCheckAborted",
        domain: "update",
        retryable: true,
        summary: "Update check aborted before a result (dispose, track change, or gate change); the next scheduled check retries.",
        payload: [],
        seededFrom: "checkForUpdates abort closure in sand-update-service.ts"
      },
      "SAND-E0505": {
        name: "updateDisabledByEnv",
        domain: "update",
        retryable: false,
        summary: "Updater is inert: updates disabled by environment override.",
        payload: [],
        seededFrom: "computeUpdateDisabledReason `disabled-by-env` in update-gate.ts"
      },
      "SAND-E0506": {
        name: "updateDisabledLabBuild",
        domain: "update",
        retryable: false,
        summary: "Updater is inert: a Sand Lab one-off build outside every track never self-updates.",
        payload: [],
        seededFrom: "computeUpdateDisabledReason `lab-build` in update-gate.ts"
      },
      "SAND-E0507": {
        name: "updateDisabledNotPackaged",
        domain: "update",
        retryable: false,
        summary: "Updater is inert: an unpackaged development run has nothing to update.",
        payload: [],
        seededFrom: "computeUpdateDisabledReason `not-packaged` in update-gate.ts"
      },
      "SAND-E0508": {
        name: "updateDisabledUnsupportedPlatform",
        domain: "update",
        retryable: false,
        summary: "Updater is inert: the platform has no supported update path.",
        payload: [],
        seededFrom: "computeUpdateDisabledReason `unsupported-platform` in update-gate.ts"
      },
      "SAND-E0509": {
        name: "updateStagedNotAdopted",
        domain: "update",
        retryable: true,
        summary: "A Squirrel-staged desktop build was not the one running on the next launch: ShipIt did not swap it in (an apply failure, or an unclean termination that skipped the swap). The updater re-stages on its next check.",
        payload: [],
        seededFrom: "decideUpdateApplySettlement staged/squirrel branch in apply-marker.ts"
      },
      "SAND-E0510": {
        name: "updateApplyIncomplete",
        domain: "update",
        retryable: true,
        summary: "An explicit restart-to-update was requested but the next launch still ran the old build: the handoff (ShipIt swap, or the parked Windows installer) never completed.",
        payload: [],
        seededFrom: "decideUpdateApplySettlement requested/spawned branches in apply-marker.ts"
      },
      "SAND-E0511": {
        name: "updateInstallerSpawnFailed",
        domain: "update",
        retryable: true,
        summary: "The parked Windows installer failed to spawn as the app quit for restart-to-update; the user relaunches into the old build.",
        payload: ["errno"],
        seededFrom: "installOnQuit spawn-error callback recorded by applyStagedOnQuit"
      },
      "SAND-E0512": {
        name: "updateAutoRelaunchFailed",
        domain: "update",
        retryable: false,
        summary: "The update applied but the post-install auto-relaunch never brought Sand back; the confirm arrived late, from a manual launch (SAND-1269).",
        payload: [],
        seededFrom: "decideUpdateApplySettlement confirmed_late branch in apply-marker.ts"
      },
      "SAND-E0601": {
        name: "desktopStartupFailed",
        domain: "desktop",
        retryable: false,
        summary: "Desktop bootstrap threw before the app finished starting; the payload names the phase that was in progress.",
        payload: ["phase"],
        seededFrom: "app.whenReady bootstrap catch in electron-main/main.cts"
      },
      "SAND-E0602": {
        name: "desktopStartupStuck",
        domain: "desktop",
        retryable: true,
        summary: "Desktop bootstrap sat in one phase past the stuck watchdog without finishing, failing, or quitting.",
        payload: ["phase"],
        seededFrom: "desktop-startup-telemetry.ts stuck watchdog"
      },
      "SAND-E0603": {
        name: "desktopUncaughtException",
        domain: "desktop",
        retryable: false,
        summary: "Desktop main process uncaught exception, kept alive by the process crash guard.",
        payload: [],
        seededFrom: "installProcessCrashGuards reporter in electron-main/main.cts"
      },
      "SAND-E0604": {
        name: "desktopUnhandledRejection",
        domain: "desktop",
        retryable: false,
        summary: "Desktop main process unhandled promise rejection, kept alive by the process crash guard.",
        payload: [],
        seededFrom: "installProcessCrashGuards reporter in electron-main/main.cts"
      },
      "SAND-E0605": {
        name: "desktopChildProcessGone",
        domain: "desktop",
        retryable: true,
        summary: "An Electron child process (renderer, GPU, or utility) died abnormally under the desktop main process.",
        payload: ["process", "reason"],
        seededFrom: "render-process-gone / child-process-gone wiring in renderer-lifecycle-telemetry.ts"
      },
      "SAND-E0606": {
        name: "desktopCoordinatorHandoffFailed",
        domain: "desktop",
        retryable: true,
        summary: "A coordinator port handoff leg threw while transferring a data port; the next request or relaunch re-serves.",
        payload: ["leg"],
        seededFrom: "coordinator port sinks in electron-main/main.cts"
      },
      "SAND-E0607": {
        name: "desktopCoordinatorExitTimeout",
        domain: "desktop",
        retryable: true,
        summary: "A departing coordinator did not confirm exit within the account-handoff deadline; the handoff blocked on a zombie.",
        payload: ["timeoutMs"],
        seededFrom: "stop() deadline in coordinator-account-runtime.ts"
      },
      "SAND-E0608": {
        name: "desktopLocalExecSpawnFailed",
        domain: "desktop",
        retryable: true,
        summary: "The detached local-exec daemon failed to spawn from the desktop bundle.",
        payload: ["errno"],
        seededFrom: "spawnLocalExecDaemon error observer in local-exec-native.ts"
      },
      "SAND-E0609": {
        name: "desktopVncLivenessStall",
        domain: "desktop",
        retryable: true,
        summary: "The interactive box-desktop viewer forwarded repeated key/click input while the framebuffer drew nothing and the wire stayed silent for the rolling window: the connected-but-frozen fingerprint the RFB lifecycle cannot see.",
        payload: [],
        seededFrom: "createVncLivenessDetector emission in box-vnc-liveness.ts"
      },
      "SAND-E0610": {
        name: "desktopUncleanExit",
        domain: "desktop",
        retryable: false,
        summary: "A prior desktop session's alive marker was never settled by a clean quit: the main process died out from under the app (native crash, OS OOM kill, force-quit, or power loss), observed and reported at the next boot.",
        payload: [],
        seededFrom: "decideUncleanExitSettlement in desktop-unclean-exit-telemetry.ts"
      },
      "SAND-E0700": {
        name: "clientSliceCorrupt",
        domain: "storage",
        retryable: false,
        summary: "A persisted Client slice failed its envelope parse or its owner's value codec at load; the owner resets the slice.",
        payload: [],
        seededFrom: "parseEnvelope corrupt + noteValueRejected in client/persistence.ts"
      },
      "SAND-E0701": {
        name: "clientSliceIoError",
        domain: "storage",
        retryable: true,
        summary: "A Client persistence port operation (read, write, remove, or list) threw.",
        payload: ["errno"],
        seededFrom: "PersistenceRegistry port-operation catch in client/persistence.ts"
      },
      "SAND-E0702": {
        name: "clientSliceQuotaExceeded",
        domain: "storage",
        retryable: false,
        summary: "A Client slice write was refused for storage quota; retrying cannot free space.",
        payload: [],
        seededFrom: "isQuotaFailure branch of reportThrown in client/persistence.ts"
      },
      "SAND-E0703": {
        name: "clientQueuedFlushNonceMismatch",
        domain: "storage",
        retryable: false,
        summary: "A queued send reached the Host with a nonce whose accepted digest did not match.",
        payload: [],
        seededFrom: "NONCE_DIGEST_MISMATCH in client/send/send-journal.ts queuedFlushFailureCause"
      },
      "SAND-E0704": {
        name: "clientQueuedFlushCapabilityUnavailable",
        domain: "storage",
        retryable: false,
        summary: "A queued send could not flush because the Host lacks the required send capability.",
        payload: [],
        seededFrom: "SAND_SOURCE_CAPABILITY_UNAVAILABLE in client/send/send-journal.ts queuedFlushFailureCause"
      },
      "SAND-E0705": {
        name: "clientQueuedFlushHostRejected",
        domain: "storage",
        retryable: false,
        summary: "Acceptance-status resolution proved that the Host rejected a queued send.",
        payload: [],
        seededFrom: "rejected acceptance status in client/send/send-journal.ts resolveRecord"
      },
      "SAND-E0706": {
        name: "clientQueuedSendSuperseded",
        domain: "storage",
        retryable: false,
        summary: "An explicit recovery action retired an offline-queued send without delivery proof.",
        payload: [],
        seededFrom: "retireCanceled in client/send/send-journal.ts"
      },
      "SAND-E0707": {
        name: "clientQueuedSendAckExpired",
        domain: "storage",
        retryable: false,
        summary: "A flushed queued send received no authoritative echo before its online ACK deadline.",
        payload: [],
        seededFrom: "markAckTimedOut in client/send/send-journal.ts"
      },
      "SAND-E0720": {
        name: "journalAppendFailed",
        domain: "storage",
        retryable: true,
        summary: "Committing the prepared transcript WAL into the canonical journal failed; the checkpoint stays durable and the turn path surfaces the error.",
        payload: ["errno"],
        seededFrom: "commitCheckpoint in transcript-mirror.ts"
      },
      "SAND-E0721": {
        name: "journalCheckpointFailed",
        domain: "storage",
        retryable: true,
        summary: "Deriving or writing the pending transcript WAL checkpoint failed before anything was committed.",
        payload: ["errno"],
        seededFrom: "prepareCheckpoint in transcript-mirror.ts"
      },
      "SAND-E0722": {
        name: "journalCorruptTail",
        domain: "storage",
        retryable: false,
        summary: "The transcript journal was missing, truncated, or torn at open for a conversation with durable history; it was discarded and rebuilt from the checkpoint.",
        payload: ["tail", "errno"],
        seededFrom: "initialize rebuild branch in transcript-mirror.ts"
      },
      "SAND-E0723": {
        name: "journalReplayFailed",
        domain: "storage",
        retryable: true,
        summary: "Reconciling the pending transcript WAL against the durable checkpoint at recover failed; the journal cannot advance until the mismatch resolves.",
        payload: ["errno"],
        seededFrom: "recover in transcript-mirror.ts"
      },
      "SAND-E0724": {
        name: "journalRebuildFailed",
        domain: "storage",
        retryable: true,
        summary: "Re-deriving the transcript journal from the durable checkpoint failed after a corrupt or absent journal was discarded; the next recover retries the rebuild.",
        payload: ["tail", "errno"],
        seededFrom: "initialize rebuild branch in transcript-mirror.ts"
      }
    };
    SandError = Object.fromEntries(
      Object.entries(SAND_ERROR_DEFINITIONS).map(([code, definition]) => [
        definition.name,
        (payload) => ({ code, ...payload })
      ])
    );
    UNREGISTERED_CODE = "SAND-E0001";
    BOUNDED_TAG_VALUE = /^[0-9A-Za-z._|:-]{1,64}$/;
  }
});

// src/electron-main/account/session-funnel-telemetry.ts
function degradedMsBucket(degradedMs) {
  for (const ceiling of DEGRADED_MS_BUCKET_CEILINGS_MS) {
    if (degradedMs < ceiling) return ceiling;
  }
  return DEGRADED_MS_BUCKET_CAP;
}
function refreshFailureError(failure) {
  switch (failure.kind) {
    case "http_status":
      return SandError.sessionRefreshHttpStatus({ httpStatus: failure.httpStatus });
    case "network":
      return SandError.sessionRefreshNetwork({ errno: brandedErrno(failure.errno) });
    case "bad_payload":
      return SandError.sessionRefreshBadPayload();
  }
}
function signoutCauseError(cause) {
  switch (cause) {
    case "policy":
      return SandError.sessionPolicyRefused();
    case "session_revoked":
    case "unparseable":
      return SandError.sessionRefreshRejected();
    case "user_action":
    case "login_cancelled":
    case "account_refused":
      return void 0;
  }
}
function sessionReportToTelemetry(report) {
  switch (report.phase) {
    case "refresh_failed":
      return {
        level: "warn",
        metadata: {
          phase: report.phase,
          ...sandErrorTags(refreshFailureError(report.failure))
        }
      };
    case "refresh_recovered":
      return {
        level: "info",
        metadata: {
          phase: report.phase,
          consecutive_failures: String(
            Math.min(report.consecutiveFailures, CONSECUTIVE_FAILURES_CAP)
          ),
          degraded_ms: String(degradedMsBucket(report.degradedMs))
        }
      };
    case "rotation_rescued":
      return { level: "info", metadata: { phase: report.phase } };
    case "signed_out": {
      const error6 = signoutCauseError(report.cause);
      return {
        level: error6 !== void 0 || !report.durable ? "warn" : "info",
        metadata: {
          phase: report.phase,
          cause: report.cause,
          durable: String(report.durable),
          ...error6 !== void 0 ? sandErrorTags(error6) : {}
        }
      };
    }
    case "keychain_unavailable":
      return {
        level: "warn",
        metadata: {
          phase: report.phase,
          ...sandErrorTags(SandError.sessionSecretsUnavailable())
        }
      };
  }
}
function installSessionReporter(next) {
  reporter2 = next;
  const flush2 = pendingPreInstall2;
  pendingPreInstall2 = [];
  if (next == null) return;
  for (const report of flush2) next(report);
}
function reportSessionEvent(report) {
  if (reporter2 != null) {
    reporter2(report);
    return;
  }
  if (pendingPreInstall2.length >= PRE_INSTALL_BUFFER_CAP2) return;
  pendingPreInstall2.push(report);
}
function attachSessionTelemetry(telemetry) {
  installSessionReporter((report) => {
    const { level, metadata } = sessionReportToTelemetry(report);
    telemetry()?.reportDesktopSession(level, metadata);
  });
}
var CONSECUTIVE_FAILURES_CAP, DEGRADED_MS_BUCKET_CAP, DEGRADED_MS_BUCKET_CEILINGS_MS, PRE_INSTALL_BUFFER_CAP2, reporter2, pendingPreInstall2;
var init_session_funnel_telemetry = __esm({
  "src/electron-main/account/session-funnel-telemetry.ts"() {
    "use strict";
    init_bounded();
    init_registry();
    CONSECUTIVE_FAILURES_CAP = 1e4;
    DEGRADED_MS_BUCKET_CAP = 864e5;
    DEGRADED_MS_BUCKET_CEILINGS_MS = [
      5e3,
      3e4,
      6e4,
      3e5,
      18e5,
      216e5,
      DEGRADED_MS_BUCKET_CAP
    ];
    PRE_INSTALL_BUFFER_CAP2 = 16;
    pendingPreInstall2 = [];
  }
});

// src/electron-main/account/signin-funnel-telemetry.ts
function isValidSigninGateReport(value) {
  if (typeof value !== "object" || value === null) return false;
  const report = value;
  if (typeof report.gate === "string") return SIGNIN_GATES.has(report.gate);
  return typeof report.consult === "string" && CONSULT_OUTCOMES.has(report.consult);
}
function signinGateToTelemetry(report) {
  if ("gate" in report) {
    return {
      level: "warn",
      metadata: { phase: "boot_gate", gate: report.gate }
    };
  }
  return {
    level: "warn",
    metadata: { phase: "account_consult", outcome: report.consult }
  };
}
function signinSignoutCause(cause) {
  switch (cause) {
    case "user_action":
      return "user_logout";
    case "login_cancelled":
      return "forced";
    case "account_refused":
    case "policy":
      return "account_refused";
    case "session_revoked":
    case "unparseable":
      return "session_expired";
  }
}
function signinLoginToTelemetry(report) {
  return {
    level: "warn",
    metadata: {
      phase: report.phase,
      cause: report.phase === "login_failed" || report.phase === "signed_out" ? report.cause : void 0
    }
  };
}
function installSigninLoginReporter(next) {
  reporter3 = next;
  const flush2 = pendingPreInstall3;
  pendingPreInstall3 = [];
  if (next == null) return;
  for (const report of flush2) next(report);
}
function reportSigninLogin(report) {
  reportSigninFunnel(report);
}
function reportSigninSignout(cause) {
  reportSigninFunnel({ phase: "signed_out", cause });
}
function reportSigninFunnel(report) {
  if (reporter3 != null) {
    reporter3(report);
    return;
  }
  if (pendingPreInstall3.length >= PRE_INSTALL_BUFFER_CAP3) return;
  pendingPreInstall3.push(report);
}
function attachSigninLoginTelemetry(telemetry) {
  installSigninLoginReporter((report) => {
    const { level, metadata } = signinLoginToTelemetry(report);
    telemetry()?.reportDesktopSignin(level, metadata);
  });
}
var SIGNIN_GATES, CONSULT_OUTCOMES, PRE_INSTALL_BUFFER_CAP3, reporter3, pendingPreInstall3;
var init_signin_funnel_telemetry = __esm({
  "src/electron-main/account/signin-funnel-telemetry.ts"() {
    "use strict";
    SIGNIN_GATES = /* @__PURE__ */ new Set(["shell", "onboarding", "sign-in"]);
    CONSULT_OUTCOMES = /* @__PURE__ */ new Set([
      "veto-seen",
      "veto-roster",
      "fresh",
      "fail-open-probes",
      "fail-open-deadline"
    ]);
    PRE_INSTALL_BUFFER_CAP3 = 16;
    pendingPreInstall3 = [];
  }
});

// src/electron-main/account/cursor-auth.ts
var cursor_auth_exports = {};
__export(cursor_auth_exports, {
  SandAuthLoginTimedOutError: () => SandAuthLoginTimedOutError,
  SandAuthOperationSupersededError: () => SandAuthOperationSupersededError,
  SandAuthSignInExpiredError: () => SandAuthSignInExpiredError,
  SandAuthSignInRequiredError: () => SandAuthSignInRequiredError,
  SandBackendLoginManager: () => SandBackendLoginManager,
  SandCursorAuthService: () => SandCursorAuthService,
  SandDevLoginError: () => SandDevLoginError,
  createDefaultLoginManager: () => createDefaultLoginManager
});
function resolveDevLoginPlan(tier) {
  switch ((tier ?? "").trim()) {
    case "Free":
      return { plan: "free", trial: false };
    case "ProTrial":
      return { plan: "pro", trial: true };
    case "ProPlusTrial":
      return { plan: "pro_plus", trial: true };
    case "Pro":
      return { plan: "pro", trial: false };
    case "ProPlus":
      return { plan: "pro_plus", trial: false };
    case "Enterprise":
      return { plan: "enterprise", trial: false };
    case "Ultra":
    case "":
      return { plan: "ultra", trial: false };
    default:
      return { plan: "ultra", trial: false };
  }
}
function base64UrlEncode(bytes) {
  return Buffer.from(bytes).toString("base64url");
}
function createLoginMetadata() {
  const verifier = base64UrlEncode(import_node_crypto11.default.randomBytes(32));
  const challenge = base64UrlEncode(import_node_crypto11.default.createHash("sha256").update(verifier).digest());
  return {
    challenge,
    metadata: {
      uuid: import_node_crypto11.default.randomUUID(),
      verifier
    }
  };
}
function createLoggedInStatus(accessToken) {
  const payload = parseJwtPayload(accessToken);
  return {
    kind: "logged-in",
    ...payload?.sub != null ? { authId: payload.sub } : {},
    ...payload?.email != null ? { email: payload.email } : {},
    ...payload?.exp != null ? { expiresAt: payload.exp * 1e3 } : {}
  };
}
function getAuthWebsiteUrl(backendUrl) {
  const configured2 = process.env.SAND_CURSOR_WEBSITE_URL ?? process.env.CURSOR_WEBSITE_URL;
  if (configured2 != null && configured2.length > 0) {
    return new URL(configured2).toString();
  }
  return isDevAuthBackend(backendUrl) ? DEFAULT_LOCAL_CURSOR_WEBSITE_URL : DEFAULT_CURSOR_WEBSITE_URL;
}
function isAborted3(signal) {
  return signal?.aborted === true;
}
function createDefaultLoginManager() {
  const backendUrl = getConfiguredBackendUrl();
  if (isDevAuthBackend(backendUrl)) {
    return new SandBackendLoginManager(backendUrl, getAuthWebsiteUrl(backendUrl));
  }
  return new LoginManager({ redirectTarget: "sand" });
}
var import_node_crypto11, SandAuthOperationSupersededError, SandAuthSignInRequiredError, SIGN_IN_EXPIRED_MESSAGE, SandAuthSignInExpiredError, LOGIN_DID_NOT_FINISH_MESSAGE, SandAuthLoginTimedOutError, SandDevLoginError, ACCESS_TOKEN_SECRET_KEY, REFRESH_TOKEN_SECRET_KEY, DEFAULT_CURSOR_WEBSITE_URL, DEFAULT_LOCAL_CURSOR_WEBSITE_URL, MAX_LOGIN_POLL_ATTEMPTS, devSessionDeadline, RETAINED_AFTER_FAILED_LOGOUT_STATUS, LOGGED_OUT_STATUS, SIGN_IN_CONFIRMATION_FAILED_STATUS, SIGN_IN_EXPIRED_STATUS, SIGN_IN_POLICY_VIOLATION_STATUS, LOGIN_DID_NOT_FINISH_STATUS, ACCOUNT_REFUSED_STATUS, ACCOUNT_REFUSED_CREDENTIALS_RETAINED_STATUS, defaultSecrets, oauthTokenResponseSchema, devSessionResponseSchema, policyDenialResponseSchema, SandBackendLoginManager, SandCursorAuthService;
var init_cursor_auth = __esm({
  "src/electron-main/account/cursor-auth.ts"() {
    "use strict";
    import_node_crypto11 = __toESM(require("node:crypto"), 1);
    init_dist15();
    init_scheduling();
    init_zod();
    init_invariant();
    init_async();
    init_cursor_token();
    init_system_errno();
    init_desktop_edge_failures();
    init_secret_store();
    init_session_funnel_telemetry();
    init_signin_funnel_telemetry();
    SandAuthOperationSupersededError = class extends Error {
      constructor() {
        super("Authentication operation was superseded.");
      }
    };
    SandAuthSignInRequiredError = class extends Error {
      constructor() {
        super("Sign in to Cursor to run Grok Bot.");
      }
    };
    SIGN_IN_EXPIRED_MESSAGE = "Cursor sign-in expired. Sign in again to run Grok Bot.";
    SandAuthSignInExpiredError = class extends Error {
      constructor() {
        super(SIGN_IN_EXPIRED_MESSAGE);
      }
    };
    LOGIN_DID_NOT_FINISH_MESSAGE = "Cursor sign-in did not finish. Try again.";
    SandAuthLoginTimedOutError = class extends Error {
      constructor() {
        super(LOGIN_DID_NOT_FINISH_MESSAGE);
      }
    };
    SandDevLoginError = class extends Error {
    };
    ACCESS_TOKEN_SECRET_KEY = "cursor-access-token";
    REFRESH_TOKEN_SECRET_KEY = "cursor-refresh-token";
    DEFAULT_CURSOR_WEBSITE_URL = "https://cursor.com";
    DEFAULT_LOCAL_CURSOR_WEBSITE_URL = "https://localhost:4443";
    MAX_LOGIN_POLL_ATTEMPTS = 150;
    devSessionDeadline = createDeadlinePolicy2({
      name: "cursor-auth-dev-session-token",
      timeoutMs: 2e4
    });
    RETAINED_AFTER_FAILED_LOGOUT_STATUS = {
      kind: "logged-out",
      errorMessage: "Grok Bot couldn't remove the saved Cursor sign-in. The account may return after Grok Bot restarts. Sign in to try again."
    };
    LOGGED_OUT_STATUS = { kind: "logged-out" };
    SIGN_IN_CONFIRMATION_FAILED_STATUS = {
      kind: "logged-out",
      errorMessage: "Grok Bot couldn't confirm your Cursor sign-in. Restart Grok Bot or sign in again."
    };
    SIGN_IN_EXPIRED_STATUS = {
      kind: "logged-out",
      errorMessage: SIGN_IN_EXPIRED_MESSAGE
    };
    SIGN_IN_POLICY_VIOLATION_STATUS = {
      kind: "logged-out",
      errorMessage: SIGN_IN_POLICY_VIOLATION_MESSAGE
    };
    LOGIN_DID_NOT_FINISH_STATUS = {
      kind: "logged-out",
      errorMessage: LOGIN_DID_NOT_FINISH_MESSAGE
    };
    ACCOUNT_REFUSED_STATUS = {
      kind: "logged-out",
      errorMessage: "This computer is linked to another Cursor account. Sign in with that account to continue."
    };
    ACCOUNT_REFUSED_CREDENTIALS_RETAINED_STATUS = {
      kind: "logged-out",
      errorMessage: "This computer is linked to another Cursor account. Grok Bot couldn't remove the saved Cursor sign-in, so the account may return after restart. Sign in with the linked account to continue."
    };
    defaultSecrets = {
      readSecret,
      writeSecret,
      deleteSecret,
      isEncryptedStorageAvailable
    };
    oauthTokenResponseSchema = external_exports.object({
      access_token: external_exports.string().optional(),
      refresh_token: external_exports.string().optional(),
      shouldLogout: external_exports.boolean().optional(),
      error: external_exports.string().optional()
    }).passthrough();
    devSessionResponseSchema = external_exports.object({
      accessToken: external_exports.string().optional(),
      refreshToken: external_exports.string().optional(),
      authId: external_exports.string().optional()
    }).passthrough();
    policyDenialResponseSchema = external_exports.object({ error: external_exports.string().optional() }).passthrough();
    SandBackendLoginManager = class {
      constructor(backendUrl, websiteUrl) {
        this.backendUrl = backendUrl;
        this.websiteUrl = websiteUrl;
      }
      backendUrl;
      websiteUrl;
      startLogin() {
        const { challenge, metadata } = createLoginMetadata();
        const url3 = new URL("/loginDeepControl", this.websiteUrl);
        url3.searchParams.set("challenge", challenge);
        url3.searchParams.set("uuid", metadata.uuid);
        url3.searchParams.set("mode", "login");
        url3.searchParams.set("redirectTarget", "sand");
        return { metadata, loginUrl: url3.toString() };
      }
      async waitForResult(metadata, signal) {
        const url3 = new URL("/auth/poll", this.backendUrl);
        url3.searchParams.set("uuid", metadata.uuid);
        url3.searchParams.set("verifier", metadata.verifier);
        const policyHeaders = await mdmSignInPolicyHeaders();
        let consecutiveErrors = 0;
        for (let attempt = 0; attempt < MAX_LOGIN_POLL_ATTEMPTS; attempt++) {
          if (isAborted3(signal)) return null;
          try {
            const response = await fetch(url3, {
              headers: createLocalCliModeHeaders({
                "Content-Type": "application/json",
                ...policyHeaders
              }),
              signal
            });
            if (response.status === 403) {
              let denialError;
              try {
                const parsed2 = policyDenialResponseSchema.safeParse(await response.json());
                denialError = parsed2.success ? parsed2.data.error : void 0;
              } catch {
                denialError = void 0;
              }
              if (denialError === SIGN_IN_POLICY_VIOLATION_ERROR) {
                throw new SignInPolicyViolationError();
              }
              consecutiveErrors++;
              if (consecutiveErrors >= 3) return null;
            } else if (response.status === 404) {
              consecutiveErrors = 0;
            } else if (!response.ok) {
              consecutiveErrors++;
              if (consecutiveErrors >= 3) return null;
            } else {
              const result = await response.json();
              if (typeof result === "object" && result !== null && "accessToken" in result && "refreshToken" in result) {
                return result;
              }
              return null;
            }
          } catch (error6) {
            if (error6 instanceof SignInPolicyViolationError) {
              throw error6;
            }
            if (isAborted3(signal)) return null;
            consecutiveErrors++;
            if (consecutiveErrors >= 3) return null;
          }
          await delay2(Math.min(1e3 * 1.2 ** attempt, 1e4), signal);
        }
        return null;
      }
    };
    SandCursorAuthService = class {
      createLoginManager;
      fetchOAuthToken;
      listeners = /* @__PURE__ */ new Set();
      openExternal;
      secrets;
      fetchProfile;
      updateProfileName;
      secureStorageWaitOptions;
      profileCache = /* @__PURE__ */ new Map();
      profilePromises = /* @__PURE__ */ new Map();
      authOperationEpoch = 0;
      credentialMutationTail = Promise.resolve();
      // Aborts the in-flight login poll so a second login() can restart cleanly and
      // cancelLogin() can bail the user out of a stuck "waiting for browser" state.
      loginAbortController;
      // Single-flight guard for token refresh. Many background services call
      // `getValidAccessToken` at once (esp. the startup burst); without this, each
      // would replay the same single-use refresh token and all but the winner would
      // be rejected by the backend.
      refreshPromises = /* @__PURE__ */ new Map();
      credentialState = "active";
      reportSessionSettlement;
      refreshFailureStreak;
      keychainUnavailableReported = false;
      signoutSettled = false;
      reportedLoggedOutStatus = LOGGED_OUT_STATUS;
      constructor(options) {
        this.createLoginManager = options.createLoginManager ?? createDefaultLoginManager;
        this.fetchOAuthToken = options.fetchOAuthToken ?? fetch;
        this.openExternal = options.openExternal;
        this.secrets = options.secrets ?? defaultSecrets;
        this.fetchProfile = options.fetchProfile;
        this.updateProfileName = options.updateProfileName;
        this.secureStorageWaitOptions = options.secureStorageWaitOptions ?? {};
        this.reportSessionSettlement = options.reportSessionSettlement;
      }
      get credentialsRevoked() {
        return this.credentialState === "revoked";
      }
      get credentialsRetainedAfterFailedLogout() {
        return this.credentialState === "retained-after-failed-logout";
      }
      get credentialUseRevoked() {
        return this.credentialState !== "active";
      }
      advanceAuthOperationEpoch() {
        this.authOperationEpoch += 1;
        return this.authOperationEpoch;
      }
      isCurrentAuthOperation(operationEpoch) {
        return this.authOperationEpoch === operationEpoch;
      }
      assertCurrentAuthOperation(operationEpoch) {
        if (!this.isCurrentAuthOperation(operationEpoch)) {
          throw new SandAuthOperationSupersededError();
        }
      }
      async mutateCredentials(mutation) {
        const result = this.credentialMutationTail.then(mutation);
        this.credentialMutationTail = result.then(
          () => void 0,
          () => void 0
        );
        return await result;
      }
      async removeStoredCredentials() {
        const errors = [];
        for (const key of [ACCESS_TOKEN_SECRET_KEY, REFRESH_TOKEN_SECRET_KEY]) {
          try {
            await this.secrets.deleteSecret(key);
          } catch (error6) {
            errors.push(error6);
          }
        }
        return errors;
      }
      async rollbackSupersededAuthentication() {
        this.credentialState = "revoked";
        const failures = await this.removeStoredCredentials();
        if (failures.length > 0) {
          throw new AggregateError(failures, "Failed to remove superseded Cursor credentials");
        }
      }
      // Bounded wait for OS encryption to settle before a login proceeds, so the
      // packaged first-launch `safeStorage` race resolves into a short wait and we
      // persist with real encryption when possible. If encryption does not settle,
      // the secret store uses session-only storage. An access-token write fails
      // closed if it cannot scope-verify or purge a corrupt or unwritable on-disk
      // auth pair, because proceeding could restore another account after restart.
      async settleSecureStorage() {
        await waitForEncryptedStorage(
          () => this.secrets.isEncryptedStorageAvailable(),
          this.secureStorageWaitOptions
        );
      }
      subscribe(listener) {
        this.listeners.add(listener);
        return () => {
          this.listeners.delete(listener);
        };
      }
      async getStatus() {
        const operationEpoch = this.authOperationEpoch;
        if (this.credentialsRetainedAfterFailedLogout) {
          return RETAINED_AFTER_FAILED_LOGOUT_STATUS;
        }
        if (this.credentialsRevoked) {
          return this.reportedLoggedOutStatus;
        }
        const [accessToken, refreshToken] = await Promise.all([
          this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY),
          this.secrets.readSecret(REFRESH_TOKEN_SECRET_KEY)
        ]);
        if (this.credentialsRetainedAfterFailedLogout) {
          return RETAINED_AFTER_FAILED_LOGOUT_STATUS;
        }
        if (this.credentialsRevoked || accessToken == null || refreshToken == null) {
          return this.credentialsRevoked ? this.reportedLoggedOutStatus : LOGGED_OUT_STATUS;
        }
        const status = createLoggedInStatus(accessToken);
        if (status.kind === "logged-in" && status.authId != null) {
          await this.ensureProfile(status.authId, operationEpoch);
        }
        if (this.credentialUseRevoked) {
          return await this.getStatus();
        }
        if (!this.isCurrentAuthOperation(operationEpoch)) {
          return await this.getStatus();
        }
        return this.withProfile(status);
      }
      withProfile(status) {
        if (status.kind !== "logged-in" || status.authId == null) return status;
        const profile = this.profileCache.get(status.authId);
        if (profile == null) return status;
        const email4 = status.email ?? profile.email;
        return {
          ...status,
          ...email4 != null ? { email: email4 } : {},
          ...profile.displayName != null ? { displayName: profile.displayName } : {},
          ...profile.profilePictureUrl != null ? { profilePictureUrl: profile.profilePictureUrl } : {},
          isAnysphereUser: profile.isAnysphereUser
        };
      }
      async updateDisplayName(rawName) {
        const status = await this.getStatus();
        if (status.kind !== "logged-in" || status.authId == null) return status;
        const writer = this.updateProfileName;
        invariant(
          writer != null,
          "updateDisplayName requires the wiring-injected profile-name writer."
        );
        const name = rawName.replace(/\s+/g, " ").trim();
        await writer((options) => this.getValidAccessToken(options), name);
        const cached3 = this.profileCache.get(status.authId);
        this.profileCache.set(status.authId, {
          email: cached3?.email ?? status.email,
          profilePictureUrl: cached3?.profilePictureUrl,
          isAnysphereUser: cached3?.isAnysphereUser ?? false,
          displayName: name.length > 0 ? name : void 0
        });
        const next = await this.getStatus();
        this.emitStatus(next);
        return next;
      }
      async ensureProfile(authId, operationEpoch) {
        if (!this.isCurrentAuthOperation(operationEpoch) || this.fetchProfile == null || this.profileCache.has(authId)) {
          return;
        }
        let pending = this.profilePromises.get(authId);
        if (pending == null || pending.operationEpoch !== operationEpoch) {
          pending = {
            operationEpoch,
            promise: this.fetchProfile((options) => this.getValidAccessToken(options))
          };
          this.profilePromises.set(authId, pending);
        }
        try {
          const profile = await pending.promise;
          if (profile != null && this.isCurrentAuthOperation(pending.operationEpoch) && this.profilePromises.get(authId) === pending) {
            this.profileCache.set(authId, profile);
          }
        } catch (error6) {
          reportDesktopEdgeFailure("cursor-auth", "profile-fetch", error6);
        } finally {
          if (this.profilePromises.get(authId) === pending) {
            this.profilePromises.delete(authId);
          }
        }
      }
      async emitLoggedIn(accessToken, operationEpoch) {
        const base = createLoggedInStatus(accessToken);
        if (base.kind === "logged-in" && base.authId != null) {
          await this.ensureProfile(base.authId, operationEpoch);
        }
        if (this.credentialUseRevoked) {
          return await this.getStatus();
        }
        if (!this.isCurrentAuthOperation(operationEpoch)) {
          return await this.getStatus();
        }
        const status = this.withProfile(base);
        this.emitStatus(status);
        return status;
      }
      async getValidAccessToken(options) {
        const operationEpoch = this.authOperationEpoch;
        if (this.credentialUseRevoked) {
          throw new SandAuthSignInRequiredError();
        }
        const backendUrl = options?.backendUrl ?? DEFAULT_CURSOR_BACKEND_URL;
        const [accessToken, refreshToken] = await Promise.all([
          this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY),
          this.secrets.readSecret(REFRESH_TOKEN_SECRET_KEY)
        ]);
        if (!this.isCurrentAuthOperation(operationEpoch) || this.credentialUseRevoked || accessToken == null || refreshToken == null) {
          throw new SandAuthSignInRequiredError();
        }
        if (!shouldRefreshAccessToken(backendUrl, accessToken)) {
          return accessToken;
        }
        return await this.refreshAccessToken({
          backendUrl,
          operationEpoch,
          refreshToken
        });
      }
      /**
       * Reads the stored access token without refreshing or logging out. Used for
       * best-effort calls (e.g. browsing the public marketplace) that must never
       * sign the user out as a side effect of a stale or malformed token.
       */
      async peekAccessToken() {
        if (this.credentialUseRevoked) return null;
        const [accessToken, refreshToken] = await Promise.all([
          this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY),
          this.secrets.readSecret(REFRESH_TOKEN_SECRET_KEY)
        ]);
        if (this.credentialUseRevoked || accessToken == null || refreshToken == null) {
          return null;
        }
        return accessToken;
      }
      /**
       * Reads both tokens for the desktop to hand off to the headless host, which
       * cannot read the desktop's Electron-encrypted secret store. Returns null when
       * signed out so the caller clears the handoff.
       */
      async exportTokens() {
        if (this.credentialUseRevoked) return null;
        const [accessToken, refreshToken] = await Promise.all([
          this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY),
          this.secrets.readSecret(REFRESH_TOKEN_SECRET_KEY)
        ]);
        if (this.credentialUseRevoked || accessToken == null || refreshToken == null) {
          return null;
        }
        return { accessToken, refreshToken };
      }
      async login() {
        this.abortActiveLogin();
        const operationEpoch = this.advanceAuthOperationEpoch();
        const controller = new AbortController();
        this.loginAbortController = controller;
        const attempt = this.runLogin(controller.signal, operationEpoch);
        try {
          return await attempt;
        } finally {
          if (this.loginAbortController === controller) {
            this.loginAbortController = void 0;
          }
        }
      }
      /**
       * Cancels an in-flight login (aborting its poll) and returns the UI to the
       * signed-out sign-in screen, so the user is never stuck behind a disabled
       * "waiting for browser" button after abandoning a browser login.
       */
      async cancelLogin() {
        return await this.revokeCredentials({ emitStatus: true, cause: "login_cancelled" });
      }
      abortActiveLogin() {
        this.loginAbortController?.abort();
        this.loginAbortController = void 0;
      }
      async revokeForAccountRefusal() {
        const revocation = this.revokeCredentials({
          emitStatus: false,
          cause: "account_refused",
          loggedOutStatus: ACCOUNT_REFUSED_STATUS
        });
        const operationEpoch = this.authOperationEpoch;
        try {
          await revocation;
        } catch (error6) {
          const status = await this.getStatus();
          if (!this.isCurrentAuthOperation(operationEpoch)) {
            return { kind: "failed", status, error: error6 };
          }
          if (status.kind === "logged-out" && status.errorMessage != null && status !== ACCOUNT_REFUSED_STATUS) {
            return { kind: "failed", status, error: error6 };
          }
          this.reportedLoggedOutStatus = ACCOUNT_REFUSED_CREDENTIALS_RETAINED_STATUS;
          return {
            kind: "failed",
            status: ACCOUNT_REFUSED_CREDENTIALS_RETAINED_STATUS,
            error: error6
          };
        }
        if (!this.isCurrentAuthOperation(operationEpoch)) {
          return {
            kind: "completed",
            status: await this.getStatus()
          };
        }
        this.reportedLoggedOutStatus = ACCOUNT_REFUSED_STATUS;
        return {
          kind: "completed",
          status: ACCOUNT_REFUSED_STATUS
        };
      }
      async logout() {
        return await this.revokeCredentials({ emitStatus: true, cause: "user_action" });
      }
      async readDepartingSessionToken() {
        try {
          const [accessToken, refreshToken] = await Promise.all([
            this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY),
            this.secrets.readSecret(REFRESH_TOKEN_SECRET_KEY)
          ]);
          if (accessToken == null || refreshToken == null) return null;
          return accessToken;
        } catch (error6) {
          reportDesktopEdgeFailure("cursor-auth", "session-settlement", error6);
          return null;
        }
      }
      async revokeCredentials(options) {
        const logoutOperationEpoch = this.advanceAuthOperationEpoch();
        this.abortActiveLogin();
        const startedWithRetainedLogout = this.credentialsRetainedAfterFailedLogout;
        const status = options.loggedOutStatus ?? LOGGED_OUT_STATUS;
        if (!startedWithRetainedLogout) {
          this.credentialState = "revoked";
          this.reportedLoggedOutStatus = status;
        }
        this.profileCache.clear();
        const { failures, settlement } = await this.mutateCredentials(async () => {
          const departingSessionToken = await this.readDepartingSessionToken();
          const failures2 = await this.removeStoredCredentials();
          if (departingSessionToken == null || this.signoutSettled) {
            return { failures: failures2, settlement: void 0 };
          }
          this.signoutSettled = true;
          return {
            failures: failures2,
            settlement: {
              kind: "signed_out",
              cause: options.cause,
              durable: failures2.length === 0,
              accessToken: departingSessionToken
            }
          };
        });
        const isCurrentLogout = this.isCurrentAuthOperation(logoutOperationEpoch);
        const retainedAfterFailedLogout = isCurrentLogout && (options.emitStatus ? startedWithRetainedLogout || failures.length > 0 : startedWithRetainedLogout && failures.length > 0);
        if (isCurrentLogout) {
          this.credentialState = retainedAfterFailedLogout ? "retained-after-failed-logout" : "revoked";
        }
        if (settlement != null) {
          this.reportSessionSettlement?.(settlement);
          reportSigninSignout(
            settlement.durable ? signinSignoutCause(settlement.cause) : "retained_after_failed_logout"
          );
        }
        const reportedStatus = retainedAfterFailedLogout ? RETAINED_AFTER_FAILED_LOGOUT_STATUS : status;
        if (isCurrentLogout && options.emitStatus) {
          this.emitStatus(reportedStatus);
        }
        if (failures.length > 0) {
          throw new AggregateError(
            failures,
            retainedAfterFailedLogout ? RETAINED_AFTER_FAILED_LOGOUT_STATUS.errorMessage : "Failed to remove Cursor credentials"
          );
        }
        return reportedStatus;
      }
      /**
       * Non-interactive dev login that mirrors `dev start ide --dev-login`.
       * Mints a session token from the local backend's dev-only
       * `/auth/cursor_dev_session_token` endpoint and stores it like a normal login,
       * so the renderer shows logged-in and inference runs against the local backend
       * without a browser OAuth round-trip.
       *
       * Refuses to run against a non-dev backend (prod), so it can never mint
       * against `api2.cursor.sh`. Requires `SAND_BACKEND_URL` to point at the local
       * backend (e.g. `https://localhost:8000`) and that the process trusts its
       * mkcert cert (`NODE_EXTRA_CA_CERTS`). `dev start sand --dev-login` wires
       * both up.
       */
      async devLogin(args) {
        const backendUrl = getConfiguredBackendUrl();
        if (!isDevAuthBackend(backendUrl)) {
          throw new SandDevLoginError(
            `Refusing dev-login against non-dev backend ${backendUrl}. Set SAND_BACKEND_URL to a local backend (e.g. https://localhost:8000).`
          );
        }
        this.abortActiveLogin();
        const operationEpoch = this.advanceAuthOperationEpoch();
        await this.settleSecureStorage();
        if (!this.isCurrentAuthOperation(operationEpoch)) {
          return await this.getStatus();
        }
        this.emitStatus({ kind: "logging-in" });
        const { plan, trial } = resolveDevLoginPlan(args.tier);
        const url3 = new URL("/auth/cursor_dev_session_token", backendUrl);
        url3.searchParams.set("plan", plan);
        if (trial) url3.searchParams.set("trial", "true");
        if (args.email != null && args.email.length > 0) {
          url3.searchParams.set("email", args.email);
        }
        let result;
        try {
          const parsed2 = await devSessionDeadline.run(async (signal) => {
            const response = await this.fetchOAuthToken(url3.toString(), {
              headers: { accept: "application/json" },
              signal
            });
            if (!response.ok) {
              throw new SandDevLoginError(
                `dev session token request failed: ${response.status} ${response.statusText}`
              );
            }
            return devSessionResponseSchema.safeParse(await response.json());
          });
          if (!this.isCurrentAuthOperation(operationEpoch)) {
            return await this.getStatus();
          }
          if (!parsed2.success || parsed2.data.accessToken == null) {
            throw new SandDevLoginError("dev session response did not include an accessToken.");
          }
          result = {
            accessToken: parsed2.data.accessToken,
            refreshToken: parsed2.data.refreshToken ?? parsed2.data.accessToken
          };
        } catch (error6) {
          if (!this.isCurrentAuthOperation(operationEpoch)) {
            return await this.getStatus();
          }
          throw error6;
        }
        if (!await this.storeAuthentication(result, operationEpoch)) {
          return await this.getStatus();
        }
        return await this.emitLoggedIn(result.accessToken, operationEpoch);
      }
      async runLogin(signal, operationEpoch) {
        const secureStorageSettling = this.settleSecureStorage().catch((error6) => {
          reportDesktopEdgeFailure("cursor-auth", "secure-storage-settle", error6);
        });
        this.emitStatus({ kind: "logging-in" });
        const loginManager = this.createLoginManager();
        const { metadata, loginUrl } = loginManager.startLogin();
        reportSigninLogin({ phase: "login_started" });
        try {
          await this.openExternal(loginUrl);
        } catch (error6) {
          if (!isAborted3(signal) && this.isCurrentAuthOperation(operationEpoch)) {
            reportSigninLogin({ phase: "login_failed", cause: "error" });
          }
          throw error6;
        }
        if (isAborted3(signal) || !this.isCurrentAuthOperation(operationEpoch)) {
          return await this.getStatus();
        }
        let result;
        try {
          result = await loginManager.waitForResult(metadata, signal);
        } catch (error6) {
          if (isAborted3(signal) || !this.isCurrentAuthOperation(operationEpoch)) {
            return await this.getStatus();
          }
          if (error6 instanceof SignInPolicyViolationError) {
            let status = await this.getStatus();
            if (status.kind === "logged-in" && this.credentialUseRevoked) {
              status = await this.getStatus();
            }
            if (isAborted3(signal) || !this.isCurrentAuthOperation(operationEpoch)) {
              return await this.getStatus();
            }
            this.emitStatus(
              status.kind === "logged-out" && status.errorMessage === void 0 ? SIGN_IN_POLICY_VIOLATION_STATUS : status
            );
            reportSigninLogin({ phase: "login_failed", cause: "policy_refused" });
          } else {
            reportSigninLogin({ phase: "login_failed", cause: "error" });
          }
          throw error6;
        }
        if (isAborted3(signal) || !this.isCurrentAuthOperation(operationEpoch)) {
          return await this.getStatus();
        }
        if (result == null) {
          let status = await this.getStatus();
          if (status.kind === "logged-in" && this.credentialUseRevoked) {
            status = await this.getStatus();
          }
          if (isAborted3(signal) || !this.isCurrentAuthOperation(operationEpoch)) {
            return await this.getStatus();
          }
          if (status.kind === "logged-out" && status.errorMessage === void 0) {
            this.credentialState = "revoked";
            this.reportedLoggedOutStatus = LOGIN_DID_NOT_FINISH_STATUS;
            this.emitStatus(LOGIN_DID_NOT_FINISH_STATUS);
          } else {
            this.emitStatus(status);
          }
          reportSigninLogin({ phase: "login_failed", cause: "timeout" });
          throw new SandAuthLoginTimedOutError();
        }
        await secureStorageSettling;
        let stored;
        try {
          stored = await this.storeAuthentication(result, operationEpoch);
        } catch (error6) {
          if (!isAborted3(signal) && this.isCurrentAuthOperation(operationEpoch)) {
            reportSigninLogin({ phase: "login_failed", cause: "error" });
          }
          throw error6;
        }
        if (!stored) {
          return await this.getStatus();
        }
        reportSigninLogin({ phase: "login_completed" });
        return await this.emitLoggedIn(result.accessToken, operationEpoch);
      }
      async storeAuthentication(result, operationEpoch) {
        const stored = await this.mutateCredentials(async () => {
          if (!this.isCurrentAuthOperation(operationEpoch)) return false;
          await this.secrets.writeSecret(ACCESS_TOKEN_SECRET_KEY, result.accessToken);
          if (!this.isCurrentAuthOperation(operationEpoch)) {
            await this.rollbackSupersededAuthentication();
            return false;
          }
          await this.secrets.writeSecret(REFRESH_TOKEN_SECRET_KEY, result.refreshToken);
          if (!this.isCurrentAuthOperation(operationEpoch)) {
            await this.rollbackSupersededAuthentication();
            return false;
          }
          this.credentialState = "active";
          this.signoutSettled = false;
          this.reportedLoggedOutStatus = LOGGED_OUT_STATUS;
          return true;
        });
        if (stored) this.noteSecretsUnavailableSession(result.accessToken);
        return stored;
      }
      noteSecretsUnavailableSession(accessToken) {
        if (this.keychainUnavailableReported) return;
        let encrypted;
        try {
          encrypted = this.secrets.isEncryptedStorageAvailable();
        } catch (error6) {
          reportDesktopEdgeFailure("cursor-auth", "session-settlement", error6);
          return;
        }
        if (encrypted) return;
        this.keychainUnavailableReported = true;
        this.reportSessionSettlement?.({ kind: "keychain_unavailable", accessToken });
      }
      noteRefreshFailure(operationEpoch, failure) {
        if (!this.isCurrentAuthOperation(operationEpoch)) return;
        if (this.refreshFailureStreak?.operationEpoch !== operationEpoch) {
          this.refreshFailureStreak = { operationEpoch, count: 1, startedAtMs: Date.now() };
          reportSessionEvent({ phase: "refresh_failed", failure });
          return;
        }
        this.refreshFailureStreak.count += 1;
      }
      noteRefreshSettled(operationEpoch, options) {
        if (!this.isCurrentAuthOperation(operationEpoch)) return;
        const streak = this.refreshFailureStreak;
        if (streak != null && streak.operationEpoch === operationEpoch) {
          this.refreshFailureStreak = void 0;
          reportSessionEvent({
            phase: "refresh_recovered",
            consecutiveFailures: streak.count,
            degradedMs: Date.now() - streak.startedAtMs
          });
        }
        if (options.rescued) {
          reportSessionEvent({ phase: "rotation_rescued" });
        }
      }
      /**
       * De-duplicates concurrent refreshes onto a single in-flight `/oauth/token`
       * exchange so N callers within the refresh leeway share ONE rotation instead
       * of each replaying the same single-use refresh token (which the backend would
       * reject, spuriously signing the user out).
       */
      async refreshAccessToken(args) {
        const active = this.refreshPromises.get(args.refreshToken);
        if (active != null) return await active;
        const promise2 = this.runRefreshAccessToken(args);
        this.refreshPromises.set(args.refreshToken, promise2);
        try {
          return await promise2;
        } finally {
          if (this.refreshPromises.get(args.refreshToken) === promise2) {
            this.refreshPromises.delete(args.refreshToken);
          }
        }
      }
      async runRefreshAccessToken(args) {
        const policyHeaders = await mdmSignInPolicyHeaders();
        this.assertCurrentAuthOperation(args.operationEpoch);
        let response;
        try {
          response = await this.fetchOAuthToken(new URL("/oauth/token", args.backendUrl).toString(), {
            body: JSON.stringify({
              client_id: getAuthClientId(args.backendUrl),
              grant_type: "refresh_token",
              refresh_token: args.refreshToken
            }),
            headers: {
              "content-type": "application/json",
              // MDM sign-in policy: refresh is a backend enforcement point; a
              // violating account gets `shouldLogout` + the policy error key.
              ...policyHeaders
            },
            method: "POST"
          });
        } catch (error6) {
          this.noteRefreshFailure(args.operationEpoch, {
            kind: "network",
            errno: findSystemErrno(error6)
          });
          throw error6;
        }
        this.assertCurrentAuthOperation(args.operationEpoch);
        if (!response.ok) {
          this.noteRefreshFailure(args.operationEpoch, {
            kind: "http_status",
            httpStatus: response.status
          });
          this.advanceAuthOperationEpoch();
          this.credentialState = "revoked";
          this.reportedLoggedOutStatus = SIGN_IN_CONFIRMATION_FAILED_STATUS;
          this.profileCache.clear();
          this.emitStatus(SIGN_IN_CONFIRMATION_FAILED_STATUS);
          throw new SandAuthSignInExpiredError();
        }
        let responseBody;
        try {
          responseBody = await response.json();
        } catch (error6) {
          this.noteRefreshFailure(args.operationEpoch, { kind: "bad_payload" });
          throw error6;
        }
        const parsed2 = oauthTokenResponseSchema.safeParse(responseBody);
        this.assertCurrentAuthOperation(args.operationEpoch);
        if (parsed2.success && parsed2.data.shouldLogout === true && parsed2.data.error === SIGN_IN_POLICY_VIOLATION_ERROR) {
          await this.revokeCredentials({
            emitStatus: true,
            cause: "policy",
            loggedOutStatus: SIGN_IN_POLICY_VIOLATION_STATUS
          });
          throw new SignInPolicyViolationError();
        }
        if (!parsed2.success || parsed2.data.shouldLogout === true) {
          const storedRefreshToken = await this.secrets.readSecret(REFRESH_TOKEN_SECRET_KEY);
          this.assertCurrentAuthOperation(args.operationEpoch);
          if (storedRefreshToken != null && storedRefreshToken !== args.refreshToken) {
            const storedAccessToken = await this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY);
            this.assertCurrentAuthOperation(args.operationEpoch);
            if (storedAccessToken != null && storedAccessToken.length > 0) {
              this.noteRefreshSettled(args.operationEpoch, { rescued: true });
              return storedAccessToken;
            }
          }
          await this.revokeCredentials({
            emitStatus: true,
            cause: parsed2.success ? "session_revoked" : "unparseable",
            // A parsed shouldLogout verdict is the one true expiry class; an
            // unparseable 200 is not a session verdict and keeps the plain status.
            ...parsed2.success ? { loggedOutStatus: SIGN_IN_EXPIRED_STATUS } : {}
          });
          throw new SandAuthSignInExpiredError();
        }
        const accessToken = parsed2.data.access_token;
        if (accessToken == null || accessToken.length === 0) {
          this.noteRefreshFailure(args.operationEpoch, { kind: "bad_payload" });
          throw new SandAuthSignInExpiredError();
        }
        const previousAccessToken = await this.secrets.readSecret(ACCESS_TOKEN_SECRET_KEY);
        this.assertCurrentAuthOperation(args.operationEpoch);
        const stored = await this.storeAuthentication(
          {
            accessToken,
            refreshToken: parsed2.data.refresh_token ?? args.refreshToken
          },
          args.operationEpoch
        );
        this.assertCurrentAuthOperation(args.operationEpoch);
        if (!stored) {
          throw new SandAuthOperationSupersededError();
        }
        this.noteRefreshSettled(args.operationEpoch, { rescued: false });
        const previousSub = previousAccessToken == null ? null : parseJwtPayload(previousAccessToken)?.sub ?? null;
        const nextSub = parseJwtPayload(accessToken)?.sub ?? null;
        if (previousSub == null || previousSub !== nextSub) {
          this.emitStatus(this.withProfile(createLoggedInStatus(accessToken)));
        }
        return accessToken;
      }
      emitStatus(status) {
        for (const listener of this.listeners) {
          listener(status);
        }
      }
    };
  }
});

// src/shared/auth.ts
function cursorAccountSlot(status) {
  if (status.kind !== "logged-in") return null;
  const slot = status.authId ?? status.email;
  return slot == null || slot.length === 0 ? null : slot;
}
var init_auth6 = __esm({
  "src/shared/auth.ts"() {
    "use strict";
  }
});

// src/shared/sand-access.ts
function isSandAccessBlockReason(value) {
  return typeof value === "string" && SAND_ACCESS_BLOCK_REASONS.has(value);
}
var SAND_ACCESS_CHECKING, SAND_ACCESS_UNKNOWN, SAND_ACCESS_BLOCK_REASONS;
var init_sand_access = __esm({
  "src/shared/sand-access.ts"() {
    "use strict";
    SAND_ACCESS_CHECKING = {
      state: "checking",
      reason: "unspecified"
    };
    SAND_ACCESS_UNKNOWN = {
      state: "unknown",
      reason: "unspecified"
    };
    SAND_ACCESS_BLOCK_REASONS = /* @__PURE__ */ new Set([
      "unspecified",
      "none",
      "teamPrivacyMode",
      "teamSetupRequired",
      "teamAccessRequired",
      "notOffered",
      "freeTrialAvailable",
      "paywallIndividual",
      "paywallTeamMember",
      "paywallTeamAdmin"
    ]);
  }
});

// src/electron-main/account/access.ts
var access_exports = {};
__export(access_exports, {
  createSandAccessReader: () => createSandAccessReader,
  fetchSandAccess: () => fetchSandAccess,
  readSandAccessOnce: () => readSandAccessOnce,
  sandAccessBlockReasonFromWire: () => sandAccessBlockReasonFromWire,
  sandAccessStateFromWire: () => sandAccessStateFromWire
});
function sandAccessStateFromWire(state) {
  switch (state) {
    case GetSandAccessStatusResponse_SandAccessState.GRANTED:
      return "granted";
    case GetSandAccessStatusResponse_SandAccessState.UNAVAILABLE:
      return "unavailable";
    case GetSandAccessStatusResponse_SandAccessState.PAYMENT_REQUIRED:
      return "paymentRequired";
    default:
      return "unknown";
  }
}
function sandAccessBlockReasonFromWire(reason) {
  switch (reason) {
    case GetSandAccessStatusResponse_SandAccessBlockReason.NONE:
      return "none";
    case GetSandAccessStatusResponse_SandAccessBlockReason.TEAM_PRIVACY_MODE:
      return "teamPrivacyMode";
    case GetSandAccessStatusResponse_SandAccessBlockReason.TEAM_SETUP_REQUIRED:
      return "teamSetupRequired";
    case GetSandAccessStatusResponse_SandAccessBlockReason.TEAM_ACCESS_REQUIRED:
      return "teamAccessRequired";
    case GetSandAccessStatusResponse_SandAccessBlockReason.NOT_OFFERED:
      return "notOffered";
    case GetSandAccessStatusResponse_SandAccessBlockReason.FREE_TRIAL_AVAILABLE:
      return "freeTrialAvailable";
    case GetSandAccessStatusResponse_SandAccessBlockReason.PAYWALL_INDIVIDUAL:
      return "paywallIndividual";
    case GetSandAccessStatusResponse_SandAccessBlockReason.PAYWALL_TEAM_MEMBER:
      return "paywallTeamMember";
    case GetSandAccessStatusResponse_SandAccessBlockReason.PAYWALL_TEAM_ADMIN:
      return "paywallTeamAdmin";
    default:
      return "unspecified";
  }
}
async function fetchSandAccess(getAccessToken) {
  const client = createSandCursorBackendClient(DashboardService, {
    getAccessToken,
    getMachineId: () => getOrCreateMachineId()
  });
  const response = await client.getSandAccessStatus(new GetSandAccessStatusRequest({}), {
    timeoutMs: SAND_ACCESS_REQUEST_TIMEOUT_MS
  });
  return {
    state: sandAccessStateFromWire(response.state),
    reason: sandAccessBlockReasonFromWire(response.blockReason)
  };
}
function unreadable() {
  return SAND_ACCESS_UNKNOWN;
}
function signedOut() {
  return { kind: "logged-out" };
}
async function readSandAccessOnce(deps) {
  const status = await deps.getAuthStatus().catch(signedOut);
  if (status.kind === "logging-in") {
    return { identity: null, access: SAND_ACCESS_CHECKING };
  }
  const identity = cursorAccountSlot(status);
  if (identity === null) {
    return {
      identity: null,
      access: status.kind === "logged-in" ? SAND_ACCESS_CHECKING : SAND_ACCESS_UNKNOWN
    };
  }
  return { identity, access: await deps.readAccess().catch(unreadable) };
}
function createSandAccessReader(deps) {
  let generation = 0;
  let answer;
  const answerFor = (identity) => answer !== void 0 && answer.identity === identity ? answer.access : SAND_ACCESS_CHECKING;
  const settle = (attempt, identity, access4) => {
    if (attempt !== generation) return answerFor(identity);
    answer = { identity, access: access4 };
    return access4;
  };
  return {
    read: async () => {
      const attempt = ++generation;
      const result = await readSandAccessOnce(deps);
      return settle(attempt, result.identity, result.access);
    }
  };
}
var SAND_ACCESS_REQUEST_TIMEOUT_MS;
var init_access = __esm({
  "src/electron-main/account/access.ts"() {
    "use strict";
    init_dashboard_connect();
    init_dashboard_pb();
    init_auth6();
    init_cursor_inference();
    init_sand_access();
    init_cursor_machine_id();
    SAND_ACCESS_REQUEST_TIMEOUT_MS = 1e4;
  }
});

// src/shared/node/http-image.ts
function imageContentType(response) {
  const contentType = response.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
  return contentType.startsWith("image/") ? contentType : null;
}
async function readCappedImageBytes(response, maxBytes) {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  const body = response.body;
  if (body == null) return null;
  const chunks = [];
  let total = 0;
  const reader = body.getReader();
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return total > 0 ? Buffer.concat(chunks) : null;
}
async function responseToImageDataUrl(response, maxBytes) {
  if (!response.ok) return null;
  const contentType = imageContentType(response);
  if (contentType == null) return null;
  const bytes = await readCappedImageBytes(response, maxBytes);
  if (bytes == null) return null;
  return `data:${contentType};base64,${bytes.toString("base64")}`;
}
var init_http_image = __esm({
  "src/shared/node/http-image.ts"() {
    "use strict";
  }
});

// src/electron-main/account/cursor-avatar.ts
var cursor_avatar_exports = {};
__export(cursor_avatar_exports, {
  githubAvatarUrlForAuthId: () => githubAvatarUrlForAuthId,
  parseCursorAuthIdentity: () => parseCursorAuthIdentity,
  resolveCursorAvatarDataUrl: () => resolveCursorAvatarDataUrl
});
function parseCursorAuthIdentity(authId) {
  const separatorIndex = authId.indexOf("|");
  if (separatorIndex <= 0 || separatorIndex >= authId.length - 1) return null;
  return {
    provider: authId.slice(0, separatorIndex),
    subject: authId.slice(separatorIndex + 1)
  };
}
function githubAvatarUrlForAuthId(authId) {
  const identity = parseCursorAuthIdentity(authId);
  if (identity == null || identity.provider !== "github") return null;
  if (!/^[0-9]+$/.test(identity.subject)) return null;
  const url3 = new URL(`https://${GITHUB_AVATAR_HOST}/u/${identity.subject}`);
  url3.searchParams.set("v", "4");
  url3.searchParams.set("s", String(GITHUB_AVATAR_SIZE_PX));
  return url3.toString();
}
async function fetchAvatarDataUrl(url3, fetchImpl) {
  return await avatarRequestDeadline.run(async (signal) => {
    const response = await fetchImpl(url3, { signal });
    return await responseToImageDataUrl(response, AVATAR_MAX_BYTES);
  });
}
async function fetchHttpsAvatarDataUrl(rawUrl, fetchImpl) {
  let parsed2;
  try {
    parsed2 = new URL(rawUrl);
  } catch {
    return null;
  }
  if (parsed2.protocol !== "https:") return null;
  try {
    return await fetchAvatarDataUrl(parsed2.toString(), fetchImpl);
  } catch {
    return null;
  }
}
async function resolveCursorAvatarDataUrl(authId, options = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const preferred = options.preferredUrl?.trim();
  if (preferred != null && preferred.length > 0) {
    const cached4 = avatarDataUrlCache.get(preferred);
    if (cached4 != null) return cached4;
    const dataUrl = await fetchHttpsAvatarDataUrl(preferred, fetchImpl);
    if (dataUrl != null) {
      avatarDataUrlCache.set(preferred, dataUrl);
      return dataUrl;
    }
  }
  if (authId == null || authId.length === 0) return null;
  const cached3 = avatarDataUrlCache.get(authId);
  if (cached3 != null) return cached3;
  const url3 = githubAvatarUrlForAuthId(authId);
  if (url3 == null) return null;
  try {
    const dataUrl = await fetchAvatarDataUrl(url3, fetchImpl);
    if (dataUrl != null) avatarDataUrlCache.set(authId, dataUrl);
    return dataUrl;
  } catch {
    return null;
  }
}
var AVATAR_REQUEST_TIMEOUT_MS, AVATAR_MAX_BYTES, avatarRequestDeadline, GITHUB_AVATAR_SIZE_PX, GITHUB_AVATAR_HOST, avatarDataUrlCache;
var init_cursor_avatar = __esm({
  "src/electron-main/account/cursor-avatar.ts"() {
    "use strict";
    init_scheduling();
    init_http_image();
    AVATAR_REQUEST_TIMEOUT_MS = 1e4;
    AVATAR_MAX_BYTES = 1024 * 1024;
    avatarRequestDeadline = createDeadlinePolicy2({
      name: "cursor-avatar-request",
      timeoutMs: AVATAR_REQUEST_TIMEOUT_MS
    });
    GITHUB_AVATAR_SIZE_PX = 192;
    GITHUB_AVATAR_HOST = "avatars.githubusercontent.com";
    avatarDataUrlCache = /* @__PURE__ */ new Map();
  }
});

