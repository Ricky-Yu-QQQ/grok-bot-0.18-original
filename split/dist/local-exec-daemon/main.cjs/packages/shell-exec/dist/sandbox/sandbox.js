// ../packages/shell-exec/dist/sandbox/sandbox.js
function spawnInSandbox(command, args = [], options = {}, sandboxPolicy) {
  options.env = filterElectronEnv(options.env);
  if (sandboxPolicy.enableSharedBuildCache) {
    options = {
      ...options,
      env: {
        ...filterElectronEnv(process.env),
        ...getSandboxCacheEnv(),
        ...options.env
      }
    };
  }
  if (sandboxPolicy.type !== "insecure_none") {
    if (isSandboxHelperSupported()) {
      return spawnWithSandboxHelper(command, args, options, sandboxPolicy);
    }
    const failureReason = getLastSandboxFailureReason();
    throw new SandboxUnsupportedError(`Sandbox policy '${sandboxPolicy.type}' is not supported on this system. Ensure the sandbox helper binary is available, or use 'insecure_none'. Reason: ${failureReason || "unknown"}`, failureReason ?? void 0);
  }
  return spawnUnsafe(command, args, options);
}
function spawnUnsafe(command, args, options) {
  return (0, import_node_child_process4.spawn)(command, args, options);
}
function captureSandboxDenies2(child) {
  if (isMacOS2) {
    return captureSandboxDenies(child);
  } else {
    return Promise.resolve([]);
  }
}
var import_node_child_process4, SandboxUnsupportedError, isMacOS2;
var init_sandbox = __esm({
  "../packages/shell-exec/dist/sandbox/sandbox.js"() {
    "use strict";
    import_node_child_process4 = require("node:child_process");
    init_env_filter();
    init_cache_env();
    init_helper();
    init_seatbelt();
    SandboxUnsupportedError = class extends Error {
      reason;
      constructor(message, reason) {
        super(message);
        this.reason = reason;
        this.name = "SandboxUnsupportedError";
      }
    };
    isMacOS2 = process.platform === "darwin";
  }
});

