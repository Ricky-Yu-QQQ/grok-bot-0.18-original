// ../packages/local-exec/dist/computer-use/shell.js
function exec(command, args, options2) {
  return new Promise((resolve30, reject2) => {
    const opts = {
      timeout: options2?.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      env: options2?.env ? { ...process.env, ...options2.env } : void 0
    };
    (0, import_node_child_process6.execFile)(command, args.map(String), { ...opts, encoding: "utf8" }, (error4, stdout) => {
      if (error4)
        reject2(error4);
      else
        resolve30(stdout);
    });
  });
}
var import_node_child_process6, DEFAULT_TIMEOUT_MS;
var init_shell2 = __esm({
  "../packages/local-exec/dist/computer-use/shell.js"() {
    "use strict";
    import_node_child_process6 = require("node:child_process");
    DEFAULT_TIMEOUT_MS = 3e4;
  }
});

