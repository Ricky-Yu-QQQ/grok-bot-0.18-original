// ../packages/local-exec/dist/ripgrep-invocation-recorder.js
var _handler;
function isRipgrepInvocationRecordingEnabled() {
  return _handler !== void 0;
}
function recordRipgrepInvocation(record3) {
  if (_handler === void 0) {
    return;
  }
  try {
    _handler(record3);
  } catch {
  }
}

