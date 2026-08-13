// ../packages/utils/dist/attempt.js
function attemptSync(operation) {
  try {
    return { ok: true, value: operation() };
  } catch (error6) {
    return { ok: false, error: error6 };
  }
}
var init_attempt = __esm({
  "../packages/utils/dist/attempt.js"() {
    "use strict";
  }
});

