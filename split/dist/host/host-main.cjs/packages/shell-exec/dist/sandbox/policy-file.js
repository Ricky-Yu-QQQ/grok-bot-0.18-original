// ../packages/shell-exec/dist/sandbox/policy-file.js
function getSandboxPolicyDirectory() {
  const override = process.env[SANDBOX_POLICY_DIR_ENV]?.trim();
  if (override) {
    return path10.resolve(override);
  }
  return path10.resolve(path10.join(os4.homedir(), ".cursor", SANDBOX_POLICY_DIR_NAME));
}
function pruneStaleSandboxPolicyFiles(dir) {
  let entries;
  try {
    entries = fs10.readdirSync(dir);
  } catch {
    return;
  }
  const now = Date.now();
  for (const name17 of entries) {
    if (!name17.startsWith("sandbox-policy-")) {
      continue;
    }
    const fullPath = path10.join(dir, name17);
    try {
      const st2 = fs10.statSync(fullPath);
      if (!st2.isFile()) {
        continue;
      }
      if (now - st2.mtimeMs > STALE_POLICY_MAX_AGE_MS) {
        fs10.unlinkSync(fullPath);
      }
    } catch {
    }
  }
}
function ensureSandboxPolicyDirectory() {
  const dir = getSandboxPolicyDirectory();
  fs10.mkdirSync(dir, { recursive: true, mode: 448 });
  try {
    fs10.chmodSync(dir, 448);
  } catch {
  }
  pruneStaleSandboxPolicyFiles(dir);
  return dir;
}
function writeSandboxPolicyFile(policyJson) {
  const dir = ensureSandboxPolicyDirectory();
  const suffix = crypto2.randomBytes(8).toString("hex");
  const filePath = path10.join(dir, `sandbox-policy-${suffix}`);
  fs10.writeFileSync(filePath, policyJson, { encoding: "utf-8", mode: 384 });
  return filePath;
}
var crypto2, fs10, os4, path10, SANDBOX_POLICY_DIR_NAME, SANDBOX_POLICY_DIR_ENV, STALE_POLICY_MAX_AGE_MS;
var init_policy_file = __esm({
  "../packages/shell-exec/dist/sandbox/policy-file.js"() {
    "use strict";
    crypto2 = __toESM(require("node:crypto"), 1);
    fs10 = __toESM(require("node:fs"), 1);
    os4 = __toESM(require("node:os"), 1);
    path10 = __toESM(require("node:path"), 1);
    SANDBOX_POLICY_DIR_NAME = "sandbox-policies";
    SANDBOX_POLICY_DIR_ENV = "CURSOR_SANDBOX_POLICY_DIR";
    STALE_POLICY_MAX_AGE_MS = 60 * 60 * 1e3;
  }
});

