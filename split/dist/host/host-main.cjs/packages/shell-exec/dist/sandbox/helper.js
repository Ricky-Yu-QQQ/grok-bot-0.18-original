// ../packages/shell-exec/dist/sandbox/helper.js
function withPolicyDirectoryReadonly(additionalReadonlyPaths) {
  const dir = ensureSandboxPolicyDirectory();
  if (!additionalReadonlyPaths || additionalReadonlyPaths.length === 0) {
    return [dir];
  }
  if (additionalReadonlyPaths.includes(dir)) {
    return additionalReadonlyPaths;
  }
  return [...additionalReadonlyPaths, dir];
}
function getSandboxBinary() {
  return configuredSandboxBinaryPath;
}
function applyConfiguredRipgrepToSandboxEnv(env) {
  if (process.platform !== "linux") {
    return;
  }
  Object.assign(env, withConfiguredRipgrepEnv(env));
}
function resolveNetworkPolicyForFile(sandboxPolicy) {
  if (sandboxPolicy.type === "insecure_none") {
    return void 0;
  }
  const policy = sandboxPolicy.networkPolicy;
  if (policy === void 0) {
    return void 0;
  }
  if (!isNetworkEnabledByPolicy(policy)) {
    return void 0;
  }
  const hasDenyList = policy.deny !== void 0 && policy.deny.length > 0;
  if (policy.default === "allow" && !hasDenyList) {
    return void 0;
  }
  return { version: 1, ...policy };
}
function resolveHardcodedAllowedReadPaths(platform2 = process.platform) {
  const resolved = [];
  const seen = /* @__PURE__ */ new Set();
  const bundledPaths = {};
  try {
    bundledPaths.ripgrep = getRipgrepBinaryPath();
  } catch {
  }
  for (const entry of getHardcodedAllowedReadPaths(platform2, os5.homedir(), bundledPaths)) {
    let pathToUse = entry;
    try {
      if (fs11.existsSync(entry)) {
        pathToUse = (0, import_node_fs3.realpathSync)(entry);
      }
    } catch {
    }
    if (seen.has(pathToUse)) {
      continue;
    }
    seen.add(pathToUse);
    resolved.push(pathToUse);
  }
  return resolved;
}
function withSandboxPolicyDirectoryReadonly(sandboxPolicy) {
  return {
    ...sandboxPolicy,
    additionalReadonlyPaths: withPolicyDirectoryReadonly(sandboxPolicy.additionalReadonlyPaths)
  };
}
function normalizeAdditionalReadPathRoots(paths) {
  const roots = [];
  const seen = /* @__PURE__ */ new Set();
  for (const raw of paths) {
    let entry = raw.trim();
    if (!entry) {
      continue;
    }
    if (entry === "~") {
      entry = os5.homedir();
    } else if (entry.startsWith("~/") || entry.startsWith("~\\")) {
      entry = path11.join(os5.homedir(), entry.slice(2));
    }
    entry = entry.replace(/\/\*\*$/, "").replace(/\/\*$/, "");
    entry = entry.replace(/\\\*\*$/, "").replace(/\\\*$/, "");
    const base = path11.basename(entry);
    if (base.includes("*") || base.includes("?")) {
      entry = path11.dirname(entry);
    }
    if (!entry || entry === ".") {
      continue;
    }
    const normalized = path11.normalize(entry);
    if (seen.has(normalized)) {
      continue;
    }
    seen.add(normalized);
    roots.push(normalized);
  }
  return roots;
}
function buildNativeSandboxPolicy(sandboxPolicy, cwd) {
  let ignoreMapping;
  if (sandboxPolicy.ignoreMapping) {
    ignoreMapping = buildIgnoreMapping(sandboxPolicy.ignoreMapping, cwd, [], []);
  }
  const additionalReadonlyPaths = buildReadOnlyJson(sandboxPolicy.additionalReadonlyPaths, sandboxPolicy.writeProtectionMapping, cwd);
  const readBoundary = sandboxPolicy.readBoundary ?? "system";
  const trustedReadPaths = resolveHardcodedAllowedReadPaths();
  const allowlistRoots = readBoundary === "workspace" ? normalizeAdditionalReadPathRoots(sandboxPolicy.additionalReadPaths ?? []) : [];
  const hardcodedReadPaths = [...trustedReadPaths];
  const seen = new Set(trustedReadPaths);
  for (const root of allowlistRoots) {
    if (seen.has(root)) {
      continue;
    }
    seen.add(root);
    hardcodedReadPaths.push(root);
  }
  const common2 = {
    cwd,
    readBoundary,
    hardcodedReadPaths,
    additionalReadonlyPaths,
    networkAccess: isNetworkEnabledByPolicy(sandboxPolicy.networkPolicy),
    ignoreMapping
  };
  if (sandboxPolicy.type === "workspace_readonly") {
    return {
      type: sandboxPolicy.type,
      ...common2
    };
  }
  return {
    type: sandboxPolicy.type,
    ...common2,
    additionalReadwritePaths: sandboxPolicy.additionalReadwritePaths || [],
    disableTmpWrite: sandboxPolicy.disableTmpWrite || false
  };
}
function checkBinaryAvailable(ctx) {
  if (binaryAvailable !== null) {
    return !!binaryAvailable;
  }
  try {
    const bin = getSandboxBinary();
    logger7.info(ctx, `[checkBinaryAvailable] Resolved binary path: ${bin}`);
    if (!bin) {
      binaryCheckError = new Error("Sandbox binary path was not configured");
      binaryAvailable = false;
      logger7.info(ctx, "[checkBinaryAvailable] Binary path not set, returning false");
      return false;
    }
    binaryAvailable = fs11.existsSync(bin);
    if (!binaryAvailable) {
      binaryCheckError = new Error(`Sandbox binary not found at ${bin}`);
      logger7.info(ctx, `[checkBinaryAvailable] Binary not found at: ${bin}`);
    } else {
      logger7.info(ctx, `[checkBinaryAvailable] Binary path exists: ${binaryAvailable}`);
    }
    return !!binaryAvailable;
  } catch (e) {
    binaryCheckError = e;
    binaryAvailable = false;
    logger7.info(ctx, `[checkBinaryAvailable] Exception checking binary: ${e}`);
    return false;
  }
}
function isSandboxHelperSupported(ctx) {
  if (cachedSandboxHelperSupported !== null) {
    return cachedSandboxHelperSupported;
  }
  const effectiveCtx = ctx ?? createContext();
  logger7.info(effectiveCtx, "[isSandboxHelperSupported] Starting sandbox support check...");
  if (!checkBinaryAvailable(effectiveCtx)) {
    const reason = binaryCheckError?.message || "Binary check failed";
    lastSandboxFailureReason = reason;
    logger7.info(effectiveCtx, `[isSandboxHelperSupported] Binary not available, returning false. Reason: ${reason}`);
    cachedSandboxHelperSupported = false;
    return cachedSandboxHelperSupported;
  }
  if (process.platform === "win32") {
    lastSandboxFailureReason = "Windows sandbox helper only provides network proxy, not filesystem isolation";
    logger7.info(effectiveCtx, "[isSandboxHelperSupported] win32: returning false (proxy-only, no filesystem sandbox)");
    cachedSandboxHelperSupported = false;
    return cachedSandboxHelperSupported;
  }
  if (process.platform === "darwin") {
    lastSandboxFailureReason = null;
    logger7.info(effectiveCtx, `[isSandboxHelperSupported] ${process.platform} platform, binary available, sandbox supported!`);
    cachedSandboxHelperSupported = true;
    return cachedSandboxHelperSupported;
  }
  const { binaryPath, args, env } = buildPreflightInvocation(effectiveCtx, process.cwd());
  try {
    const preflightStart = Date.now();
    (0, import_node_child_process3.execFileSync)(binaryPath, args, {
      stdio: ["ignore", "ignore", "pipe"],
      timeout: PREFLIGHT_PROBE_TIMEOUT_MS,
      env,
      shell: false
    });
    const preflightMs = Date.now() - preflightStart;
    lastSandboxFailureReason = null;
    logger7.info(effectiveCtx, `[isSandboxHelperSupported] Preflight succeeded in ${preflightMs}ms, sandbox supported!`);
    cachedSandboxHelperSupported = true;
    return cachedSandboxHelperSupported;
  } catch (e) {
    const error4 = e;
    return recordPreflightFailure(effectiveCtx, {
      message: error4.message,
      status: error4.status,
      stderrText: error4.stderr?.toString?.() || ""
    });
  }
}
function buildPreflightInvocation(ctx, cwd) {
  const unifiedPolicy = {
    sandbox: buildNativeSandboxPolicy(withSandboxPolicyDirectoryReadonly({ type: "workspace_readwrite" }), cwd)
  };
  const binaryPath = String(getSandboxBinary());
  logger7.info(ctx, `[sandboxPreflight] Running preflight with binary: ${binaryPath}`);
  logger7.info(ctx, `[sandboxPreflight] CWD: ${cwd}`);
  const env = { ...process.env };
  applyConfiguredRipgrepToSandboxEnv(env);
  const policyFilePath = writeSandboxPolicyFile(JSON.stringify(unifiedPolicy));
  return {
    binaryPath,
    args: ["--policy", policyFilePath, "--preflight-only", "--", "/bin/true"],
    env
  };
}
function recordPreflightFailure(ctx, failure2) {
  const { message, status, stderrText } = failure2;
  logger7.error(ctx, `[sandboxPreflight] Preflight failed: ${message}`);
  logger7.error(ctx, `[sandboxPreflight] Exit status: ${status}`);
  if (stderrText) {
    logger7.error(ctx, `[sandboxPreflight] Stderr: ${stderrText}`);
  }
  if (status === 2) {
    lastSandboxFailureReason = `Linux preflight failed with exit code 2 (unsupported kernel features). stderr: ${stderrText || "none"}`;
  } else {
    lastSandboxFailureReason = `Linux preflight failed: ${message || "unknown error"}. Exit status: ${status}. stderr: ${stderrText || "none"}`;
  }
  cachedSandboxHelperSupported = false;
  return false;
}
function spawnWithSandboxHelper(command, args = [], options2 = {}, sandboxPolicy) {
  const ctx = createContext();
  options2.env = filterElectronEnv(options2.env);
  if (!checkBinaryAvailable(ctx)) {
    throw new Error(`Sandbox binary not available: ${binaryCheckError?.message || `binary not configured`}. Please build the binary or use 'insecure_none' policy.`);
  }
  if (sandboxPolicy.type === "insecure_none") {
    return (0, import_node_child_process3.spawn)(command, args, options2);
  }
  if (sandboxPolicy.type === "workspace_readwrite" || sandboxPolicy.type === "workspace_readonly") {
    return spawnWithSandboxHelperPolicy(command, args, options2, sandboxPolicy);
  }
  throw new Error(`Unsupported sandbox policy: ${String(sandboxPolicy)}`);
}
function spawnWithSandboxHelperPolicy(command, args, options2, sandboxPolicy) {
  if (sandboxPolicy.type !== "workspace_readwrite" && sandboxPolicy.type !== "workspace_readonly") {
    throw new Error("Expected workspace_readwrite or workspace_readonly policy");
  }
  const executionCwd = String(options2.cwd ?? process.cwd());
  const cwd = sandboxPolicy.sandboxWorkspaceRoot ?? executionCwd;
  let actualCommand = command;
  let actualArgs = args;
  if (options2.shell) {
    if (process.platform === "win32") {
      const shellPath = typeof options2.shell === "string" ? options2.shell : "cmd.exe";
      actualCommand = shellPath;
      actualArgs = ["/c", `${command} ${args.join(" ")}`];
    } else {
      const shellPath = typeof options2.shell === "string" ? options2.shell : "/bin/sh";
      actualCommand = shellPath;
      actualArgs = ["-c", `${command} ${args.join(" ")}`];
    }
  }
  const sandbox = buildNativeSandboxPolicy(withSandboxPolicyDirectoryReadonly(sandboxPolicy), cwd);
  const resolvedNetworkPolicy = resolveNetworkPolicyForFile(sandboxPolicy);
  const unifiedPolicy = { sandbox };
  if (resolvedNetworkPolicy !== void 0) {
    unifiedPolicy.networkPolicy = resolvedNetworkPolicy;
  }
  if (sandboxPolicy.networkPolicyStrict === false) {
    unifiedPolicy.networkPolicyStrict = false;
  }
  const policyFilePath = writeSandboxPolicyFile(JSON.stringify(unifiedPolicy));
  const sandboxArgs = [
    "--policy",
    policyFilePath,
    "--",
    actualCommand,
    ...actualArgs
  ];
  const baseEnv = process.platform === "linux" ? scrubSocketEnvVars(process.env) : process.env;
  const optionsEnv = process.platform === "linux" && options2.env ? scrubSocketEnvVars(options2.env) : options2.env;
  const mergedEnv = {
    ...baseEnv,
    ...optionsEnv,
    CURSOR_SANDBOX: "native"
  };
  applyConfiguredRipgrepToSandboxEnv(mergedEnv);
  const spawnOptions = {
    cwd: options2.cwd || executionCwd,
    env: mergedEnv,
    stdio: options2.stdio || ["pipe", "pipe", "pipe"]
  };
  try {
    const startTime = /* @__PURE__ */ new Date();
    const child = (0, import_node_child_process3.spawn)(String(getSandboxBinary()), sandboxArgs, spawnOptions);
    if (isMacOS && child.pid) {
      registerSandboxMetadata(child, {
        startTime,
        pid: child.pid
      });
    }
    return child;
  } catch (e) {
    throw new Error(`Failed to spawn sandboxed process: ${e}`);
  }
}
function isGitBackedSync(dir) {
  let current = path11.resolve(dir);
  for (; ; ) {
    try {
      const dotGit = path11.join(current, ".git");
      if (fs11.existsSync(dotGit)) {
        return true;
      }
    } catch {
    }
    const parent = path11.dirname(current);
    if (parent === current) {
      return false;
    }
    current = parent;
  }
}
function buildReadOnlyJson(additionalReadonlyPaths, writeProtectionMapping, cwd) {
  const fromPaths = additionalReadonlyPaths && additionalReadonlyPaths.length > 0 ? convertPathsToIgnoreMapping(...additionalReadonlyPaths) : {};
  const cwdIsGitBacked = isGitBackedSync(cwd);
  const fromWorkspace = !isLinux || cwdIsGitBacked ? writeProtectionMapping ?? {} : {};
  const merged = { ...fromPaths };
  for (const [dir, patterns] of Object.entries(fromWorkspace)) {
    if (merged[dir]) {
      merged[dir] = [...merged[dir], ...patterns];
    } else {
      merged[dir] = patterns;
    }
  }
  if (Object.keys(merged).length === 0) {
    return void 0;
  }
  return normalizeIgnoreMapping(merged, cwd, [], []);
}
function buildIgnoreMapping(ignoreMapping, _cwd, _additionalReadwrite, _additionalReadonly) {
  return normalizeIgnoreMapping(ignoreMapping, _cwd, _additionalReadwrite, _additionalReadonly);
}
function normalizeIgnoreMapping(ignoreMapping, _cwd, _additionalReadwrite, _additionalReadonly) {
  const result = {};
  for (const [path29, patterns] of Object.entries(ignoreMapping)) {
    const fsPath = path29.startsWith("file://") ? uriToFsPath(path29) : path29;
    result[fsPath] = patterns;
    const canonicalPath = tryRealpath(fsPath);
    if (canonicalPath !== fsPath) {
      result[canonicalPath] = patterns;
    }
  }
  return result;
}
function uriToFsPath(uri) {
  let path29 = uri.replace(/^file:\/\//, "");
  path29 = decodeURIComponent(path29);
  if (path29.length > 1 && path29.endsWith("/")) {
    path29 = path29.slice(0, -1);
  }
  return path29;
}
function tryRealpath(p2) {
  try {
    return (0, import_node_fs3.realpathSync)(p2);
  } catch {
    return p2;
  }
}
function getLastSandboxFailureReason() {
  return lastSandboxFailureReason;
}
var import_node_child_process3, fs11, import_node_fs3, os5, path11, isMacOS, isLinux, logger7, configuredSandboxBinaryPath, binaryAvailable, binaryCheckError, lastSandboxFailureReason, cachedSandboxHelperSupported, PREFLIGHT_PROBE_TIMEOUT_MS;
var init_helper = __esm({
  "../packages/shell-exec/dist/sandbox/helper.js"() {
    "use strict";
    import_node_child_process3 = require("node:child_process");
    fs11 = __toESM(require("node:fs"), 1);
    import_node_fs3 = require("node:fs");
    os5 = __toESM(require("node:os"), 1);
    path11 = __toESM(require("node:path"), 1);
    init_dist6();
    init_env_filter();
    init_ripgrep();
    init_hardcoded_policy();
    init_seatbelt();
    init_network_policy_utils();
    init_policy_file();
    isMacOS = process.platform === "darwin";
    isLinux = process.platform === "linux";
    logger7 = createLogger("shell-exec:sandbox");
    binaryAvailable = null;
    binaryCheckError = null;
    lastSandboxFailureReason = null;
    cachedSandboxHelperSupported = null;
    PREFLIGHT_PROBE_TIMEOUT_MS = 15e3;
  }
});

