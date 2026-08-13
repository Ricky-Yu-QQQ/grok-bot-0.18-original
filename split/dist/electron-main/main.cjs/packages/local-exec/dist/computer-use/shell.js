// ../packages/local-exec/dist/computer-use/shell.js
function exec(command, args, options) {
  return new Promise((resolve14, reject3) => {
    const opts = {
      timeout: options?.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      env: options?.env ? { ...process.env, ...options.env } : void 0
    };
    (0, import_node_child_process5.execFile)(command, args.map(String), { ...opts, encoding: "utf8" }, (error6, stdout) => {
      if (error6)
        reject3(error6);
      else
        resolve14(stdout);
    });
  });
}
var import_node_child_process5, DEFAULT_TIMEOUT_MS;
var init_shell2 = __esm({
  "../packages/local-exec/dist/computer-use/shell.js"() {
    "use strict";
    import_node_child_process5 = require("node:child_process");
    DEFAULT_TIMEOUT_MS = 3e4;
  }
});

