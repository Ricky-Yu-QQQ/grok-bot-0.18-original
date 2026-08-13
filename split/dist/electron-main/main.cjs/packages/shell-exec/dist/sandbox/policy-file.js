// ../packages/shell-exec/dist/sandbox/policy-file.js
function getSandboxPolicyDirectory() {
  const override = process.env[SANDBOX_POLICY_DIR_ENV]?.trim();
  if (override) {
    return path2.resolve(override);
  }
  return path2.resolve(path2.join(os3.homedir(), ".cursor", SANDBOX_POLICY_DIR_NAME));
}
function pruneStaleSandboxPolicyFiles(dir) {
  let entries;
  try {
    entries = fs3.readdirSync(dir);
  } catch {
    return;
  }
  const now = Date.now();
  for (const name of entries) {
    if (!name.startsWith("sandbox-policy-")) {
      continue;
    }
    const fullPath = path2.join(dir, name);
    try {
      const st2 = fs3.statSync(fullPath);
      if (!st2.isFile()) {
        continue;
      }
      if (now - st2.mtimeMs > STALE_POLICY_MAX_AGE_MS) {
        fs3.unlinkSync(fullPath);
      }
    } catch {
    }
  }
}
function ensureSandboxPolicyDirectory() {
  const dir = getSandboxPolicyDirectory();
  fs3.mkdirSync(dir, { recursive: true, mode: 448 });
  try {
    fs3.chmodSync(dir, 448);
  } catch {
  }
  pruneStaleSandboxPolicyFiles(dir);
  return dir;
}
function writeSandboxPolicyFile(policyJson) {
  const dir = ensureSandboxPolicyDirectory();
  const suffix = crypto3.randomBytes(8).toString("hex");
  const filePath = path2.join(dir, `sandbox-policy-${suffix}`);
  fs3.writeFileSync(filePath, policyJson, { encoding: "utf-8", mode: 384 });
  return filePath;
}
var crypto3, fs3, os3, path2, SANDBOX_POLICY_DIR_NAME, SANDBOX_POLICY_DIR_ENV, STALE_POLICY_MAX_AGE_MS;
var init_policy_file = __esm({
  "../packages/shell-exec/dist/sandbox/policy-file.js"() {
    "use strict";
    crypto3 = __toESM(require("node:crypto"), 1);
    fs3 = __toESM(require("node:fs"), 1);
    os3 = __toESM(require("node:os"), 1);
    path2 = __toESM(require("node:path"), 1);
    SANDBOX_POLICY_DIR_NAME = "sandbox-policies";
    SANDBOX_POLICY_DIR_ENV = "CURSOR_SANDBOX_POLICY_DIR";
    STALE_POLICY_MAX_AGE_MS = 60 * 60 * 1e3;
  }
});

