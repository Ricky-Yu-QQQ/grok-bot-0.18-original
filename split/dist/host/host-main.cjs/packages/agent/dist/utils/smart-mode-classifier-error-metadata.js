// ../packages/agent/dist/utils/smart-mode-classifier-error-metadata.js
var SMART_MODE_CLASSIFIER_MANUAL_REVIEW_ERROR_REASON = "An error occured while classifying this action. Please review manually.";
var METADATA_MARKER = "\n\nSmartModeClassifierFailureMetadata:";
function parseSmartModeClassifierFailureMetadata(error4) {
  if (error4 === void 0) {
    return void 0;
  }
  const markerIndex = error4.indexOf(METADATA_MARKER);
  if (markerIndex < 0) {
    return void 0;
  }
  const rawMetadata = error4.slice(markerIndex + METADATA_MARKER.length);
  try {
    const parsed = JSON.parse(rawMetadata);
    if (parsed === null || typeof parsed !== "object") {
      return void 0;
    }
    const record3 = parsed;
    return {
      failureReason: typeof record3.failureReason === "string" ? record3.failureReason : void 0,
      retryable: typeof record3.retryable === "boolean" ? record3.retryable : void 0
    };
  } catch {
    return void 0;
  }
}

