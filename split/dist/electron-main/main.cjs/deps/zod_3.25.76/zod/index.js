// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/index.js
var init_zod = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/index.js"() {
    init_external();
    init_external();
  }
});

// src/shared/system-errno.ts
function findSystemErrno(error6) {
  const seen = /* @__PURE__ */ new Set();
  let current = error6;
  while (current != null && typeof current === "object" && !seen.has(current)) {
    seen.add(current);
    const code = current.code;
    if (typeof code === "string" && /^E[A-Z_]+$/.test(code)) return code;
    current = current.cause;
  }
  return void 0;
}
var init_system_errno = __esm({
  "src/shared/system-errno.ts"() {
    "use strict";
  }
});

// src/shared/node/paths.ts
function isPathWithin(parent, child, opts = {}) {
  const rel = (0, import_node_path.relative)((0, import_node_path.resolve)(parent), (0, import_node_path.resolve)(child));
  if (rel === "") return opts.isInclusive ?? false;
  return !rel.startsWith("..") && !(0, import_node_path.isAbsolute)(rel);
}
function posixPathFromFileUrl(rawUrl) {
  try {
    const url3 = new URL(rawUrl);
    if (url3.protocol !== "file:") return null;
    return decodeURIComponent(url3.pathname);
  } catch {
    return null;
  }
}
var import_node_path;
var init_paths = __esm({
  "src/shared/node/paths.ts"() {
    "use strict";
    import_node_path = require("node:path");
    init_system_errno();
  }
});

// src/shared/node/sand-variant.ts
function isSandPackaged() {
  return process.env.SAND_PACKAGED === "1";
}
function isSandLabBuild() {
  return process.env.SAND_LAB === "1";
}
function getSandVariant() {
  return !isSandPackaged() ? "sand-dev" : isSandLabBuild() ? "sand-lab" : "sand";
}
var init_sand_variant = __esm({
  "src/shared/node/sand-variant.ts"() {
    "use strict";
  }
});

// src/host/host-paths.ts
function readUserDataDirArg(argv) {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === USER_DATA_DIR_FLAG) {
      const next = argv[i + 1];
      return next != null && !next.startsWith("--") ? next : null;
    }
    const prefix = `${USER_DATA_DIR_FLAG}=`;
    if (arg.startsWith(prefix)) return arg.slice(prefix.length);
  }
  return null;
}
function resolveSandUserDataDir(argv = [], env = process.env, cwd = process.cwd()) {
  const raw = readUserDataDirArg(argv) ?? env[SAND_USER_DATA_DIR_ENV];
  const trimmed = raw?.trim();
  if (trimmed == null || trimmed.length === 0) return null;
  return (0, import_node_path2.isAbsolute)(trimmed) ? trimmed : (0, import_node_path2.resolve)(cwd, trimmed);
}
function getSandProductionRootDir(homeDir = (0, import_node_os.homedir)()) {
  return (0, import_node_path2.join)(homeDir, SAND_PRODUCTION_DATA_DIRNAME);
}
function getLegacySandProductionRootDir(homeDir = (0, import_node_os.homedir)()) {
  return (0, import_node_path2.join)(homeDir, ".cursor", "sand");
}
function resolveSandDataRootOverride(env = process.env) {
  const override = env[SAND_DATA_ROOT_ENV]?.trim();
  return override != null && override.length > 0 && (0, import_node_path2.isAbsolute)(override) ? override : null;
}
function getSandRootDir(homeDir = (0, import_node_os.homedir)()) {
  const override = resolveSandDataRootOverride();
  if (override != null) return override;
  const userDataDir = resolveSandUserDataDir([], process.env);
  if (userDataDir != null) {
    return (0, import_node_path2.join)(userDataDir, SAND_DATA_DIRNAME);
  }
  const variant = getSandVariant();
  return variant === "sand" ? getSandProductionRootDir(homeDir) : (0, import_node_path2.join)(homeDir, ".cursor", variant);
}
function reanchorSandPath(storedPath) {
  const root = getSandRootDir();
  if (isPathWithin(root, storedPath, { isInclusive: true })) return storedPath;
  const match2 = /(?:[/\\]\.cursor[/\\]sand(?:-[^/\\]+)?|[/\\]\.grokbot)[/\\](.+)$/.exec(storedPath);
  if (match2?.[1] == null) return storedPath;
  const segments = match2[1].split(/[/\\]+/);
  if (segments.some((segment) => segment === "." || segment === "..")) {
    return storedPath;
  }
  return (0, import_node_path2.join)(root, ...segments);
}
function getHostTokenPath(homeDir = (0, import_node_os.homedir)()) {
  return (0, import_node_path2.join)(getSandRootDir(homeDir), "host-token.json");
}
var import_node_os, import_node_path2, SAND_DATA_ROOT_ENV, SAND_PRODUCTION_DATA_DIRNAME, SAND_USER_DATA_DIR_ENV, SAND_DATA_DIRNAME, USER_DATA_DIR_FLAG, SAND_BOX_HOME_DIR, SAND_BOX_DATA_ROOT, SAND_BOX_MODEL_VISIBLE_DATA_ROOT;
var init_host_paths = __esm({
  "src/host/host-paths.ts"() {
    "use strict";
    import_node_os = require("node:os");
    import_node_path2 = require("node:path");
    init_paths();
    init_system_errno();
    init_sand_variant();
    SAND_DATA_ROOT_ENV = "SAND_DATA_ROOT";
    SAND_PRODUCTION_DATA_DIRNAME = ".grokbot";
    SAND_USER_DATA_DIR_ENV = "SAND_USER_DATA_DIR";
    SAND_DATA_DIRNAME = "sand-data";
    USER_DATA_DIR_FLAG = "--user-data-dir";
    SAND_BOX_HOME_DIR = "/home/box";
    SAND_BOX_DATA_ROOT = `${SAND_BOX_HOME_DIR}/${SAND_DATA_DIRNAME}`;
    SAND_BOX_MODEL_VISIBLE_DATA_ROOT = `${SAND_BOX_HOME_DIR}/agent-data`;
  }
});

// src/shared/errors.ts
function errorMessage(error6) {
  return error6 instanceof Error ? error6.message : String(error6);
}
function errorLogTag(error6) {
  if (!(error6 instanceof Error)) return typeof error6;
  const code = error6.code;
  return code != null && code.length > 0 ? `${error6.name} (${code})` : error6.name;
}
var init_errors2 = __esm({
  "src/shared/errors.ts"() {
    "use strict";
  }
});

// src/shared/invariant.ts
function installInvariantReporter(reporter4) {
  invariant(
    installedReporter === null,
    "installInvariantReporter: a reporter is already installed"
  );
  installedReporter = reporter4;
  return () => {
    if (installedReporter === reporter4) installedReporter = null;
  };
}
function messagesStripped() {
  return true;
}
function topApplicationFrame(violation) {
  const stack = violation.stack;
  if (stack == null || !stack.startsWith(headerOf(violation))) return null;
  for (const raw of stack.slice(headerOf(violation).length).split("\n")) {
    const frame = raw.trim();
    if (!FRAME_LINE.test(frame) || OWN_FRAME.test(frame)) continue;
    return frame;
  }
  return null;
}
function headerOf(violation) {
  return violation.message === "" ? violation.name : `${violation.name}: ${violation.message}`;
}
function invariant(condition, message) {
  if (condition) return;
  let violationMessage;
  if (messagesStripped()) {
    violationMessage = STRIPPED_MESSAGE;
  } else if (typeof message === "function") {
    violationMessage = message();
  } else {
    violationMessage = message;
  }
  const violation = new SandInvariantViolation(violationMessage);
  installedReporter?.({ name: violation.name, frame: topApplicationFrame(violation) });
  throw violation;
}
var SandInvariantViolation, installedReporter, STRIPPED_MESSAGE, FRAME_LINE, OWN_FRAME;
var init_invariant = __esm({
  "src/shared/invariant.ts"() {
    "use strict";
    SandInvariantViolation = class extends Error {
      constructor(message) {
        super(message);
        this.name = "SandInvariantViolation";
      }
    };
    installedReporter = null;
    STRIPPED_MESSAGE = "Invariant violation (message stripped in packaged builds; the stack identifies the site)";
    FRAME_LINE = /^at /;
    OWN_FRAME = /^at (?:new SandInvariantViolation\b|invariant\b|installInvariantReporter\b)/;
  }
});

