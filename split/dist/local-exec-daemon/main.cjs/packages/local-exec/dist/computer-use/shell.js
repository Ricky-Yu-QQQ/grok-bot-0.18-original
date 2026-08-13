// ../packages/local-exec/dist/computer-use/shell.js
var import_node_child_process6 = require("node:child_process");
var DEFAULT_TIMEOUT_MS = 3e4;
function exec(command, args, options) {
  return new Promise((resolve14, reject2) => {
    const opts = {
      timeout: options?.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      env: options?.env ? { ...process.env, ...options.env } : void 0
    };
    (0, import_node_child_process6.execFile)(command, args.map(String), { ...opts, encoding: "utf8" }, (error4, stdout) => {
      if (error4)
        reject2(error4);
      else
        resolve14(stdout);
    });
  });
}

