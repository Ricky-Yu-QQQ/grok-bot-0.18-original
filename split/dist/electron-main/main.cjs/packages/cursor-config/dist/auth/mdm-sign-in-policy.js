// ../packages/cursor-config/dist/auth/mdm-sign-in-policy.js
function parseCsvStrings(raw) {
  return (raw !== null && raw !== void 0 ? raw : "").split(",").map((entry) => entry.trim()).filter((entry) => entry.length > 0);
}
function parseNumericIds(raw) {
  return [
    ...new Set(parseCsvStrings(raw).map(Number).filter((id) => Number.isSafeInteger(id) && id > 0))
  ];
}
function parseOrganizationIds(raw) {
  return [
    ...new Set(parseCsvStrings(raw).filter((entry) => /^\d+$/.test(entry)).map((entry) => BigInt(entry).toString()).filter((entry) => entry !== "0"))
  ];
}
function normalizeAllowedLoginDomain(raw) {
  let domain2 = raw.trim().toLowerCase();
  if (domain2.startsWith("@")) {
    domain2 = domain2.slice(1);
  }
  if (domain2.length === 0 || domain2.includes("@") || /\s/.test(domain2)) {
    return void 0;
  }
  return domain2;
}
function parseEnforced(raw) {
  if (typeof raw === "boolean")
    return raw;
  if (typeof raw === "number")
    return raw === 1;
  if (typeof raw === "string") {
    return ["1", "true", "yes", "on"].includes(raw.trim().toLowerCase());
  }
  return false;
}
function rawPolicyIsEffective(raw) {
  return buildMdmSignInPolicyHeaderValue(raw) !== void 0;
}
function buildMdmSignInPolicyHeaderValue(raw) {
  const enforced = parseEnforced(raw.SignInEnforcement);
  const allowedOrganizationIds = parseOrganizationIds(raw.AllowedOrganizationIds);
  const allowedTeamIds = [
    .../* @__PURE__ */ new Set([
      ...parseNumericIds(raw.AllowedTeamIds),
      ...parseNumericIds(raw.AllowedTeamId)
    ])
  ];
  const allowedLoginEmails = [
    ...new Set(parseCsvStrings(raw.AllowedLoginEmails).map((email4) => email4.toLowerCase()).filter((email4) => email4.includes("@")))
  ];
  const allowedLoginDomains = [
    ...new Set(parseCsvStrings(raw.AllowedLoginDomains).map(normalizeAllowedLoginDomain).filter((domain2) => domain2 !== void 0))
  ];
  if (!enforced && allowedOrganizationIds.length === 0 && allowedTeamIds.length === 0 && allowedLoginEmails.length === 0 && allowedLoginDomains.length === 0) {
    return void 0;
  }
  const json3 = JSON.stringify({
    enforced,
    allowedOrganizationIds,
    allowedTeamIds: allowedTeamIds.map(String),
    allowedLoginEmails,
    allowedLoginDomains
  });
  return `v1.${Buffer.from(json3, "utf-8").toString("base64url")}`;
}
function pickPolicyValues(source) {
  const keys = [
    "SignInEnforcement",
    "AllowedOrganizationIds",
    "AllowedTeamIds",
    "AllowedTeamId",
    "AllowedLoginEmails",
    "AllowedLoginDomains"
  ];
  const picked = {};
  let any3 = false;
  for (const key of keys) {
    if (source[key] !== void 0) {
      picked[key] = source[key];
      any3 = true;
    }
  }
  return any3 ? picked : void 0;
}
function readMacosManagedPreferences() {
  return __awaiter11(this, void 0, void 0, function* () {
    const candidatePaths = [];
    for (const domain2 of MACOS_POLICY_DOMAINS) {
      candidatePaths.push(import_node_path4.default.join("/Library/Managed Preferences", import_node_os3.default.userInfo().username, `${domain2}.plist`), import_node_path4.default.join("/Library/Managed Preferences", `${domain2}.plist`));
    }
    let fallback2;
    for (const plistPath of candidatePaths) {
      try {
        yield import_node_fs2.promises.access(plistPath);
      } catch (_a4) {
        continue;
      }
      try {
        const { stdout } = yield execFileAsync("plutil", [
          "-convert",
          "json",
          "-o",
          "-",
          plistPath
        ]);
        const parsed2 = JSON.parse(stdout);
        const values = pickPolicyValues(parsed2);
        if (values !== void 0) {
          if (rawPolicyIsEffective(values)) {
            return values;
          }
          fallback2 !== null && fallback2 !== void 0 ? fallback2 : fallback2 = values;
        }
      } catch (_b2) {
      }
    }
    return fallback2;
  });
}
function readWindowsPolicyRegistry() {
  return __awaiter11(this, void 0, void 0, function* () {
    let fallback2;
    for (const registryKey of WINDOWS_POLICY_REGISTRY_KEYS) {
      let stdout;
      try {
        ({ stdout } = yield execFileAsync("reg.exe", ["query", registryKey]));
      } catch (_a4) {
        continue;
      }
      const values = {};
      for (const line of stdout.split(/\r?\n/)) {
        const match2 = /^\s{4}(\S+)\s+(REG_\w+)\s+(.*)$/.exec(line);
        if (match2 === null)
          continue;
        const [, name, type2, rawValue] = match2;
        if (type2 === "REG_DWORD") {
          values[name] = Number.parseInt(rawValue.trim(), 16);
        } else {
          values[name] = rawValue.trim();
        }
      }
      const picked = pickPolicyValues(values);
      if (picked !== void 0) {
        if (rawPolicyIsEffective(picked)) {
          return picked;
        }
        fallback2 !== null && fallback2 !== void 0 ? fallback2 : fallback2 = picked;
      }
    }
    return fallback2;
  });
}
function readLinuxPolicyFile() {
  return __awaiter11(this, void 0, void 0, function* () {
    const policyPath = import_node_path4.default.join(import_node_os3.default.homedir(), ".cursor", "policy.json");
    try {
      const contents = yield import_node_fs2.promises.readFile(policyPath, "utf-8");
      return pickPolicyValues(JSON.parse(contents));
    } catch (_a4) {
      return void 0;
    }
  });
}
function readRawPolicyValues() {
  return __awaiter11(this, void 0, void 0, function* () {
    const envOverride = process.env.CURSOR_MDM_SIGN_IN_POLICY_JSON;
    if (envOverride !== void 0 && envOverride.length > 0) {
      try {
        return pickPolicyValues(JSON.parse(envOverride));
      } catch (_a4) {
        return void 0;
      }
    }
    switch (process.platform) {
      case "darwin":
        return yield readMacosManagedPreferences();
      case "win32":
        return yield readWindowsPolicyRegistry();
      case "linux":
        return yield readLinuxPolicyFile();
      default:
        return void 0;
    }
  });
}
function readMdmSignInPolicyHeaderValue() {
  return __awaiter11(this, void 0, void 0, function* () {
    const now = Date.now();
    if (now - cachedAtMs < POLICY_CACHE_TTL_MS) {
      return cachedHeaderValue;
    }
    try {
      const raw = yield readRawPolicyValues();
      cachedHeaderValue = raw === void 0 ? void 0 : buildMdmSignInPolicyHeaderValue(raw);
    } catch (_a4) {
      cachedHeaderValue = void 0;
    }
    cachedAtMs = now;
    return cachedHeaderValue;
  });
}
function mdmSignInPolicyHeaders() {
  return __awaiter11(this, void 0, void 0, function* () {
    const value = yield readMdmSignInPolicyHeaderValue();
    return value === void 0 ? {} : { [MDM_SIGN_IN_POLICY_HEADER_NAME]: value };
  });
}
var import_node_child_process, import_node_fs2, import_node_os3, import_node_path4, import_node_util2, __awaiter11, execFileAsync, MDM_SIGN_IN_POLICY_HEADER_NAME, SIGN_IN_POLICY_VIOLATION_ERROR, SIGN_IN_POLICY_VIOLATION_MESSAGE, SignInPolicyViolationError, MACOS_POLICY_DOMAINS, WINDOWS_POLICY_REGISTRY_KEYS, POLICY_CACHE_TTL_MS, cachedHeaderValue, cachedAtMs;
var init_mdm_sign_in_policy = __esm({
  "../packages/cursor-config/dist/auth/mdm-sign-in-policy.js"() {
    "use strict";
    import_node_child_process = require("node:child_process");
    import_node_fs2 = require("node:fs");
    import_node_os3 = __toESM(require("node:os"), 1);
    import_node_path4 = __toESM(require("node:path"), 1);
    import_node_util2 = require("node:util");
    __awaiter11 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve14) {
          resolve14(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve14, reject3) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject3(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject3(e);
          }
        }
        function step(result) {
          result.done ? resolve14(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    execFileAsync = (0, import_node_util2.promisify)(import_node_child_process.execFile);
    MDM_SIGN_IN_POLICY_HEADER_NAME = "x-cursor-mdm-signin-policy";
    SIGN_IN_POLICY_VIOLATION_ERROR = "sign_in_policy_violation";
    SIGN_IN_POLICY_VIOLATION_MESSAGE = "Sign-in on this device is restricted by your organization's device policy. Sign in with an allowed account to continue.";
    SignInPolicyViolationError = class extends Error {
      constructor() {
        super(SIGN_IN_POLICY_VIOLATION_MESSAGE);
        this.name = "SignInPolicyViolationError";
      }
    };
    MACOS_POLICY_DOMAINS = [
      "com.todesktop.230313mzl4w4u92",
      // Cursor prod
      "co.anysphere.cursor.dev"
      // Cursor dev builds
    ];
    WINDOWS_POLICY_REGISTRY_KEYS = [
      "HKLM\\SOFTWARE\\Policies\\Cursor\\Cursor",
      // company \ product (prod)
      "HKLM\\SOFTWARE\\Policies\\Microsoft\\Cursor",
      // watcher compat path
      "HKLM\\SOFTWARE\\Policies\\Cursor\\Cursor Dev"
      // dev builds
    ];
    POLICY_CACHE_TTL_MS = 3e4;
    cachedAtMs = 0;
  }
});

