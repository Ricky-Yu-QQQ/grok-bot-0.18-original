// ../packages/agent-summarization/dist/error-handling.js
init_dist9();
var NoSummaryResponseError = class _NoSummaryResponseError extends Error {
  constructor() {
    super("No assistant response received");
    this.name = "NoSummaryResponseError";
    Object.setPrototypeOf(this, _NoSummaryResponseError.prototype);
  }
};
var CONNECT_ERROR_CODES = {
  InvalidArgument: 3,
  NotFound: 5,
  ResourceExhausted: 8,
  Aborted: 10,
  Unavailable: 14,
  Unauthenticated: 16
};
function* iterateErrorChain(error4) {
  let current = error4;
  const seen = /* @__PURE__ */ new Set();
  while (current !== void 0 && current !== null && !seen.has(current)) {
    seen.add(current);
    yield current;
    if (current instanceof Error) {
      current = current.cause;
    } else {
      break;
    }
  }
}
function hasErrorName(error4, targetName) {
  for (const current of iterateErrorChain(error4)) {
    if (current instanceof Error && current.name === targetName) {
      return true;
    }
  }
  return false;
}
function errorMessageIncludes(error4, needle) {
  const normalizedNeedle = needle.toLowerCase();
  for (const current of iterateErrorChain(error4)) {
    if (current instanceof Error && current.message.toLowerCase().includes(normalizedNeedle)) {
      return true;
    }
  }
  return false;
}
function hasConnectCode(error4, targetCode) {
  for (const current of iterateErrorChain(error4)) {
    if (typeof current === "object" && current !== null && "code" in current && current.code === targetCode) {
      return true;
    }
  }
  return false;
}
function isTextFieldsTooLargeError(error4) {
  return errorMessageIncludes(error4, "request contains text fields that are too large");
}
function isInvalidJsonError(error4) {
  return errorMessageIncludes(error4, "not valid json") || errorMessageIncludes(error4, "invalid json");
}
function isInvalidArgumentError(error4) {
  return errorMessageIncludes(error4, "invalid argument");
}
function isUserApiKeyRateLimitExceededError(error4) {
  return errorMessageIncludes(error4, "User API Key Rate limit exceeded");
}
var TOO_MANY_IMAGES_OR_DOCUMENTS_MESSAGE_MARKERS = [
  "request contained too many images or documents",
  "too many images or documents error",
  "too many images and documents",
  "too much media"
];
function isTooManyImagesOrDocumentsError(error4) {
  return TOO_MANY_IMAGES_OR_DOCUMENTS_MESSAGE_MARKERS.some((marker17) => errorMessageIncludes(error4, marker17));
}
var CannotTruncatePromptError = class extends Error {
  constructor(message, details) {
    super(message);
    this.name = "CannotTruncatePromptError";
    Object.setPrototypeOf(this, new.target.prototype);
    this.totalMessages = details.totalMessages;
    this.originalChars = details.originalChars;
    this.budgetChars = details.budgetChars;
  }
};
function getRetryDirective(error4, options2) {
  var _a21, _b2, _c2, _d, _e2, _f;
  if (error4 instanceof OutputTokensLimitExceededError || hasErrorName(error4, "OutputTokensLimitExceededError")) {
    const enableRetryOutputTokenLimit = (_a21 = options2.enableRetryOutputTokenLimit) !== null && _a21 !== void 0 ? _a21 : true;
    return {
      errorType: "OutputTokensLimitExceededError",
      shouldRetry: enableRetryOutputTokenLimit,
      retryDelayMs: enableRetryOutputTokenLimit ? options2.transientRetryDelayMs : 0,
      requestShorterOutput: enableRetryOutputTokenLimit,
      reduceInputs: false
    };
  }
  if (error4 instanceof InputTokenLimitError || hasErrorName(error4, "InputTokenLimitError")) {
    const reduceInputs = (_b2 = options2.enableReduceInputsRetry) !== null && _b2 !== void 0 ? _b2 : false;
    return {
      errorType: "InputTokenLimitError",
      shouldRetry: reduceInputs,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs
    };
  }
  if (hasConnectCode(error4, CONNECT_ERROR_CODES.ResourceExhausted) || hasErrorName(error4, "ResourceExhausted")) {
    if (isTextFieldsTooLargeError(error4)) {
      const reduceInputs = (_c2 = options2.enableReduceInputsRetry) !== null && _c2 !== void 0 ? _c2 : false;
      return {
        errorType: "InputTooLargeError",
        shouldRetry: reduceInputs,
        retryDelayMs: 0,
        requestShorterOutput: false,
        reduceInputs
      };
    }
    if (isInvalidJsonError(error4)) {
      return {
        errorType: "InvalidJson",
        shouldRetry: false,
        retryDelayMs: 0,
        requestShorterOutput: false,
        reduceInputs: false
      };
    }
    if (isInvalidArgumentError(error4)) {
      return {
        errorType: "InvalidArgument",
        shouldRetry: false,
        retryDelayMs: 0,
        requestShorterOutput: false,
        reduceInputs: false
      };
    }
    return {
      errorType: "ResourceExhausted",
      shouldRetry: true,
      retryDelayMs: options2.transientRetryDelayMs,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error4, CONNECT_ERROR_CODES.Unavailable) || hasErrorName(error4, "Unavailable")) {
    return {
      errorType: "Unavailable",
      shouldRetry: true,
      retryDelayMs: options2.transientRetryDelayMs,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error4, CONNECT_ERROR_CODES.Aborted) || hasErrorName(error4, "UserAbortedError") || hasErrorName(error4, "AbortError")) {
    return {
      errorType: "AbortError",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasErrorName(error4, "InteractionListenerStreamClosedError")) {
    return {
      errorType: "InteractionListenerStreamClosedError",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error4, CONNECT_ERROR_CODES.Unauthenticated) || hasErrorName(error4, "Unauthenticated")) {
    return {
      errorType: "Unauthenticated",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error4, CONNECT_ERROR_CODES.InvalidArgument) || hasErrorName(error4, "InvalidArgument")) {
    if (isUserApiKeyRateLimitExceededError(error4)) {
      return {
        errorType: "InvalidArgument",
        shouldRetry: true,
        retryDelayMs: options2.transientRetryDelayMs,
        requestShorterOutput: false,
        reduceInputs: false
      };
    }
    return {
      errorType: "InvalidArgument",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (hasConnectCode(error4, CONNECT_ERROR_CODES.NotFound) || hasErrorName(error4, "NotFound") || hasErrorName(error4, "StringNotFoundError")) {
    return {
      errorType: "NotFound",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error4 instanceof NoSummaryResponseError || hasErrorName(error4, "NoSummaryResponseError")) {
    return {
      errorType: "NoSummaryResponseError",
      shouldRetry: (_d = options2.enableRetryNoSummaryResponse) !== null && _d !== void 0 ? _d : false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error4 instanceof CannotTruncatePromptError || hasErrorName(error4, "CannotTruncatePromptError")) {
    return {
      errorType: "CannotTruncatePromptError",
      shouldRetry: false,
      retryDelayMs: 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  if (error4 instanceof Error) {
    return {
      errorType: error4.name || "UncategorizedError",
      shouldRetry: (_e2 = options2.enableRetryUncategorizedErrors) !== null && _e2 !== void 0 ? _e2 : true,
      retryDelayMs: ((_f = options2.enableRetryUncategorizedErrors) !== null && _f !== void 0 ? _f : true) ? options2.transientRetryDelayMs : 0,
      requestShorterOutput: false,
      reduceInputs: false
    };
  }
  return {
    errorType: "UnknownError",
    shouldRetry: false,
    retryDelayMs: 0,
    requestShorterOutput: false,
    reduceInputs: false
  };
}

