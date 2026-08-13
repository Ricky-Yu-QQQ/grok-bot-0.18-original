// ../packages/local-exec/dist/shell-core.js
var logger19, isWindows3;
var init_shell_core = __esm({
  "../packages/local-exec/dist/shell-core.js"() {
    "use strict";
    init_node2();
    init_dist();
    init_dist9();
    init_common2();
    init_constants4();
    logger19 = createLogger("local-exec:shell-core");
    isWindows3 = process.platform === "win32";
  }
});

