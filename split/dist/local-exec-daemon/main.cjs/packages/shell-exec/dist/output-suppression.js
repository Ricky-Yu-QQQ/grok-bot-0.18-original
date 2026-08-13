// ../packages/shell-exec/dist/output-suppression.js
var SHELL_OUTPUT_SUPPRESSION_DEFAULTS, SHELL_OUTPUT_SUPPRESSED_NOTICE;
var init_output_suppression = __esm({
  "../packages/shell-exec/dist/output-suppression.js"() {
    "use strict";
    init_event_loop_pressure();
    SHELL_OUTPUT_SUPPRESSION_DEFAULTS = {
      windowMs: 6e4,
      minimumThresholdCharsPerSecond: 64 * 1024,
      thresholdCharsPerSecondWithoutPressure: 2 * 1024 * 1024,
      minChars: 256 * 1024
    };
    SHELL_OUTPUT_SUPPRESSED_NOTICE = "\n[This shell is producing too much output to stream. The command will still run.]\n";
  }
});

