// ../packages/local-exec/dist/ripgrep-invocation-recorder.js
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
var _handler;
var init_ripgrep_invocation_recorder = __esm({
  "../packages/local-exec/dist/ripgrep-invocation-recorder.js"() {
    "use strict";
  }
});

