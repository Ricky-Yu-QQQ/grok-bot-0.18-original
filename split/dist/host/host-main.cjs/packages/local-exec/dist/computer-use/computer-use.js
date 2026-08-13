// ../packages/local-exec/dist/computer-use/computer-use.js
var sessionDuration, sessionActionCount, sessionResult, sessionActionKind, logger9;
var init_computer_use2 = __esm({
  "../packages/local-exec/dist/computer-use/computer-use.js"() {
    "use strict";
    init_dist12();
    init_dist6();
    init_dist8();
    init_types7();
    init_x11_executor();
    sessionDuration = createHistogram("computer_use.session.duration_ms", {
      description: "Duration of computer-use session in milliseconds"
    });
    sessionActionCount = createHistogram("computer_use.session.action_count", {
      description: "Number of actions executed in a computer-use session"
    });
    sessionResult = createCounter("computer_use.session.result", {
      description: "Result status of computer-use session",
      labelNames: ["outcome"]
    });
    sessionActionKind = createCounter("computer_use.session.action_kind", {
      description: "Requested computer-use actions by bounded kind",
      labelNames: ["kind"]
    });
    logger9 = createLogger("computer-use");
  }
});

