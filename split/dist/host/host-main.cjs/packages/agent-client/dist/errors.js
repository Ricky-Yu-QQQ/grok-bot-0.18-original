// ../packages/agent-client/dist/errors.js
init_utils_pb();
init_esm2();
var AgentError = class extends Error {
  constructor(message, options2 = {}) {
    super(message);
    Object.setPrototypeOf(this, new.target.prototype);
    this.cause = options2.cause;
    this.requestId = options2.requestId;
    this.displayInfo = options2.displayInfo;
    this.isTransport = options2.isTransport;
  }
  /**
   * Mirror the stable `kind` onto `name` so `error.name` is also
   * minification-proof (the prior `this.name = this.constructor.name` was
   * mangled in production bundles). Implemented as a getter so it reads the
   * subclass `kind` without assigning it in the constructor.
   */
  get name() {
    return this.kind;
  }
};
var RetriableError = class extends AgentError {
  get kind() {
    return "RetriableError";
  }
};
var ActionRequiredError = class extends AgentError {
  constructor(message, action, options2 = {}) {
    super(message, options2);
    this.action = action;
  }
  get kind() {
    return "ActionRequiredError";
  }
};
var NonRetriableError = class extends AgentError {
  get kind() {
    return "NonRetriableError";
  }
};
var CancelledError = class extends AgentError {
  get kind() {
    return "CancelledError";
  }
};
var AUTH_CODES = /* @__PURE__ */ new Set([
  ErrorDetails_Error.NOT_LOGGED_IN,
  ErrorDetails_Error.AGENT_REQUIRES_LOGIN,
  ErrorDetails_Error.AUTH_TOKEN_NOT_FOUND,
  ErrorDetails_Error.AUTH_TOKEN_EXPIRED,
  ErrorDetails_Error.INVALID_AUTH_ID,
  ErrorDetails_Error.UNAUTHORIZED,
  ErrorDetails_Error.GITHUB_NO_USER_CREDENTIALS,
  ErrorDetails_Error.GITHUB_USER_NO_ACCESS
]);
var UPGRADE_CODES = /* @__PURE__ */ new Set([
  ErrorDetails_Error.FREE_USER_USAGE_LIMIT,
  ErrorDetails_Error.FREE_USER_RATE_LIMIT_EXCEEDED,
  ErrorDetails_Error.PRO_USER_ONLY,
  ErrorDetails_Error.PRO_USER_USAGE_LIMIT,
  ErrorDetails_Error.PRO_USER_RATE_LIMIT_EXCEEDED,
  ErrorDetails_Error.RATE_LIMITED,
  ErrorDetails_Error.RATE_LIMITED_CHANGEABLE,
  ErrorDetails_Error.GENERIC_RATE_LIMIT_EXCEEDED
]);
var PAYMENT_CODES = /* @__PURE__ */ new Set([
  ErrorDetails_Error.USAGE_PRICING_REQUIRED,
  ErrorDetails_Error.USAGE_PRICING_REQUIRED_CHANGEABLE
]);
var CONFIG_CODES = /* @__PURE__ */ new Set([
  ErrorDetails_Error.BAD_API_KEY,
  ErrorDetails_Error.BAD_USER_API_KEY,
  ErrorDetails_Error.OUTDATED_CLIENT
]);
var CANCELLED_CODES = /* @__PURE__ */ new Set([
  ErrorDetails_Error.USER_ABORTED_REQUEST,
  ErrorDetails_Error.DEBOUNCED
]);
var TERMINAL_MESSAGE_CODES = /* @__PURE__ */ new Set([
  ErrorDetails_Error.CUSTOM_MESSAGE
]);
var TRANSPORT_PATTERNS = [
  "NGHTTP2",
  "ECONNRESET",
  "ECONNREFUSED",
  "ETIMEDOUT",
  "EPIPE",
  "socket hang up",
  "Premature close",
  "ERR_STREAM",
  "protocol error",
  "http/2 stream",
  // Server-initiated RST_STREAM
  "ERR_HTTP2_SESSION_ERROR",
  // HTTP/2 GOAWAY - error code in (error as any).code
  "Session closed with error code",
  // HTTP/2 GOAWAY - message format
  // Default abort reason from connect-node's Http2SessionManager.abort() when the
  // client tears down the underlying H2 session (e.g. transport recycling on auth
  // refresh / network change). Carries Code.Canceled, but it is a transport-level
  // teardown, not a user cancellation — must stay retriable so the run resumes
  // from checkpoint instead of dying mid tool call ("Wait skipped").
  "connection aborted"
];
var NETWORK_ERRNO_CODES = /* @__PURE__ */ new Set([
  "ENOTFOUND",
  "EAI_AGAIN",
  "EAI_FAIL",
  "ENODATA",
  "ESERVFAIL",
  "EHOSTUNREACH",
  "ENETDOWN",
  "ENETUNREACH"
]);
var NETWORK_ERRNO_RE = new RegExp(`\\b(${[...NETWORK_ERRNO_CODES].join("|")})\\b`);
var INFERENCE_REQUEST_ERROR_TYPE_HEADER = "x-cursor-inference-request-error-type";
function classifyError2(error4, options2 = {}) {
  const { requestId: requestId2 } = options2;
  if (error4 instanceof AgentError) {
    return error4;
  }
  if (isConnectError(error4)) {
    return classifyConnectError(error4, requestId2);
  }
  const blobNotFound = findBlobNotFoundError(error4);
  if (blobNotFound !== void 0) {
    return new NonRetriableError(blobNotFound.message, {
      cause: error4 instanceof Error ? error4 : void 0,
      requestId: requestId2,
      displayInfo: {
        title: "Conversation data missing",
        detail: blobNotFound.message,
        isRetryable: false
      }
    });
  }
  if (error4 instanceof Error) {
    if (error4.name === "AbortError") {
      return new CancelledError(error4.message, { cause: error4, requestId: requestId2 });
    }
    if (matchesTransportPattern(error4)) {
      return new RetriableError(error4.message, { cause: error4, requestId: requestId2 });
    }
  }
  const message = error4 instanceof Error ? error4.message : String(error4);
  return new RetriableError(message, {
    cause: error4 instanceof Error ? error4 : void 0,
    requestId: requestId2
  });
}
function isConnectError(error4) {
  return error4 !== null && typeof error4 === "object" && "code" in error4 && "name" in error4 && error4.name === "ConnectError";
}
function classifyConnectError(error4, requestId2) {
  var _a21, _b2, _c2, _d, _e2, _f, _g;
  var _h;
  const details = getErrorDetails(error4);
  const displayInfo = {
    title: (_a21 = details === null || details === void 0 ? void 0 : details.details) === null || _a21 === void 0 ? void 0 : _a21.title,
    detail: (_b2 = details === null || details === void 0 ? void 0 : details.details) === null || _b2 === void 0 ? void 0 : _b2.detail,
    isRetryable: (_c2 = details === null || details === void 0 ? void 0 : details.details) === null || _c2 === void 0 ? void 0 : _c2.isRetryable,
    connectCode: error4.code,
    errorCode: details === null || details === void 0 ? void 0 : details.error,
    inferenceRequestErrorType: (_h = error4.metadata.get(INFERENCE_REQUEST_ERROR_TYPE_HEADER)) !== null && _h !== void 0 ? _h : void 0,
    errorDetails: details
  };
  const opts = { cause: error4, requestId: requestId2, displayInfo };
  if (error4.code === Code.Canceled || error4.code === Code.Aborted) {
    if (matchesTransportPattern(error4)) {
      return new RetriableError(error4.message, opts);
    }
    return new CancelledError(error4.message, opts);
  }
  if ((details === null || details === void 0 ? void 0 : details.error) !== void 0) {
    const code = details.error;
    if (CANCELLED_CODES.has(code)) {
      return new CancelledError(extractMessage(error4, details), opts);
    }
    const backendAction = (_e2 = (_d = details.details) === null || _d === void 0 ? void 0 : _d.analyticsMetadata) === null || _e2 === void 0 ? void 0 : _e2.actionRequired;
    if (backendAction !== void 0 && backendAction !== "") {
      return new ActionRequiredError(extractMessage(error4, details), backendAction, opts);
    }
    if (AUTH_CODES.has(code)) {
      return new ActionRequiredError(extractMessage(error4, details), "login", opts);
    }
    if (UPGRADE_CODES.has(code)) {
      return new ActionRequiredError(extractMessage(error4, details), "upgrade", opts);
    }
    if (PAYMENT_CODES.has(code)) {
      return new ActionRequiredError(extractMessage(error4, details), "payment", opts);
    }
    if (CONFIG_CODES.has(code)) {
      return new ActionRequiredError(extractMessage(error4, details), "config", opts);
    }
    if (TERMINAL_MESSAGE_CODES.has(code) && ((_f = details.details) === null || _f === void 0 ? void 0 : _f.isRetryable) !== true) {
      return new NonRetriableError(extractMessage(error4, details), opts);
    }
    if (((_g = details.details) === null || _g === void 0 ? void 0 : _g.isRetryable) === false) {
      return new NonRetriableError(extractMessage(error4, details), opts);
    }
  }
  if (error4.code === Code.Unauthenticated) {
    return new ActionRequiredError(error4.message, "login", opts);
  }
  return new RetriableError(error4.message, opts);
}
function getErrorDetails(error4) {
  var _a21, _b2;
  const details = error4.findDetails(ErrorDetails);
  if (details.length > 0) {
    return details[0];
  }
  try {
    const causeDetails = (_b2 = (_a21 = error4.cause) === null || _a21 === void 0 ? void 0 : _a21.findDetails) === null || _b2 === void 0 ? void 0 : _b2.call(_a21, ErrorDetails);
    return causeDetails === null || causeDetails === void 0 ? void 0 : causeDetails[0];
  } catch (_c2) {
    return void 0;
  }
}
function extractMessage(error4, details) {
  if (details === null || details === void 0 ? void 0 : details.details) {
    const { title, detail } = details.details;
    if (title && detail)
      return `${title} ${detail}`;
    return title || detail || error4.message;
  }
  return error4.message;
}
function matchesTransportPattern(error4) {
  const seen = /* @__PURE__ */ new Set();
  let current = error4;
  while (current instanceof Error && !seen.has(current)) {
    seen.add(current);
    const errorString = `${current.name}: ${current.message}`;
    if (TRANSPORT_PATTERNS.some((pattern) => errorString.includes(pattern)) || NETWORK_ERRNO_RE.test(errorString)) {
      return true;
    }
    const errorCode = current.code;
    if (typeof errorCode === "string" && (TRANSPORT_PATTERNS.some((pattern) => errorCode.includes(pattern)) || NETWORK_ERRNO_CODES.has(errorCode))) {
      return true;
    }
    current = current.cause;
  }
  return false;
}

