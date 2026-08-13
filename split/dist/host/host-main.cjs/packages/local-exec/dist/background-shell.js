// ../packages/local-exec/dist/background-shell.js
var logger8, MAX_OUTPUT_NOTIFICATION_SCAN_CHARS;
var init_background_shell2 = __esm({
  "../packages/local-exec/dist/background-shell.js"() {
    "use strict";
    init_dist12();
    init_dist6();
    init_dist13();
    init_shell_parser();
    init_index_esm();
    init_common2();
    init_forced_egress();
    init_sandbox_conversion();
    init_admin_command_denylist();
    init_edit_block_handler();
    logger8 = createLogger("local-exec:background-shell");
    MAX_OUTPUT_NOTIFICATION_SCAN_CHARS = 64 * 1024;
  }
});

