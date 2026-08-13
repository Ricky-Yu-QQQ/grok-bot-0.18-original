// ../packages/cursor-config/dist/auth/login.js
function stripTrailingSlashes(url3) {
  return url3.replace(/\/+$/, "");
}
function resolveWebsiteUrl(url3) {
  var _a4;
  return stripTrailingSlashes((_a4 = url3 !== null && url3 !== void 0 ? url3 : process.env.CURSOR_WEBSITE_URL) !== null && _a4 !== void 0 ? _a4 : "https://cursor.com");
}
function resolveApiBaseUrl(url3) {
  var _a4;
  return stripTrailingSlashes((_a4 = url3 !== null && url3 !== void 0 ? url3 : process.env.CURSOR_API_BASE_URL) !== null && _a4 !== void 0 ? _a4 : "https://api2.cursor.sh");
}
function base64URLEncode(buffer) {
  return buffer.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}
function sha256(data) {
  return import_node_crypto.default.createHash("sha256").update(data).digest();
}
function generateUuid() {
  return import_node_crypto.default.randomUUID();
}
function generateAuthParams(redirectTarget = "cli", websiteUrl = resolveWebsiteUrl()) {
  const verifierArray = import_node_crypto.default.randomBytes(32);
  const verifier = base64URLEncode(verifierArray);
  const challengeHash = sha256(verifier);
  const challenge = base64URLEncode(challengeHash);
  const uuid5 = generateUuid();
  const loginUrl = `${websiteUrl}/loginDeepControl?challenge=${challenge}&uuid=${uuid5}&mode=login&redirectTarget=${redirectTarget}`;
  return {
    uuid: uuid5,
    challenge,
    verifier,
    // You'll need this for the polling endpoint
    loginUrl
  };
}
function stripCredentialsFromProxyUrl(proxyUrl2) {
  try {
    const url3 = new URL(proxyUrl2);
    url3.username = "";
    url3.password = "";
    return url3.toString();
  } catch (_a4) {
    return "[proxy URL redacted]";
  }
}
function exchangeApiKeyForTokens(apiKey, options) {
  return __awaiter12(this, void 0, void 0, function* () {
    const baseUrl = resolveApiBaseUrl(options === null || options === void 0 ? void 0 : options.endpoint);
    const policyHeaders = yield mdmSignInPolicyHeaders();
    try {
      const headers = createLocalCliModeHeaders(Object.assign({ "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` }, policyHeaders));
      const response = yield proxyFetch(`${baseUrl}/auth/exchange_user_api_key`, {
        method: "POST",
        headers,
        body: JSON.stringify({})
      });
      if (response.status === 403) {
        const body = yield response.json().catch(() => void 0);
        if ((body === null || body === void 0 ? void 0 : body.error) === SIGN_IN_POLICY_VIOLATION_ERROR) {
          throw new SignInPolicyViolationError();
        }
        return null;
      }
      if (response.status >= 500) {
        throw new AuthNetworkError(new Error(`exchange_user_api_key returned HTTP ${response.status}`));
      }
      if (!response.ok)
        return null;
      const authResult = yield response.json();
      if (typeof authResult === "object" && authResult !== null && "accessToken" in authResult && "refreshToken" in authResult) {
        return authResult;
      }
      return null;
    } catch (err) {
      if (err instanceof SignInPolicyViolationError || err instanceof AuthNetworkError) {
        throw err;
      }
      throw new AuthNetworkError(err);
    }
  });
}
function isAborted2(signal) {
  return (signal === null || signal === void 0 ? void 0 : signal.aborted) === true;
}
function sleep(ms2, signal) {
  return new Promise((resolve14) => {
    if ((signal === null || signal === void 0 ? void 0 : signal.aborted) === true) {
      resolve14();
      return;
    }
    const onAbort = () => {
      clearTimeout(timer);
      resolve14();
    };
    const timer = setTimeout(() => {
      signal === null || signal === void 0 ? void 0 : signal.removeEventListener("abort", onAbort);
      resolve14();
    }, ms2);
    signal === null || signal === void 0 ? void 0 : signal.addEventListener("abort", onAbort, { once: true });
  });
}
function pollAuthenticationStatus(_a4) {
  return __awaiter12(this, arguments, void 0, function* ({ uuid: uuid5, verifier, apiBaseUrl = resolveApiBaseUrl(), signal }) {
    const pollingEndpoint = `${apiBaseUrl}/auth/poll`;
    const maxAttempts = 150;
    const baseDelay = 1e3;
    const maxDelay = 1e4;
    const backoffMultiplier = 1.2;
    const maxConsecutiveErrors = 3;
    const policyHeaders = yield mdmSignInPolicyHeaders();
    let consecutiveErrors = 0;
    for (let attempt = 0; attempt < maxAttempts; attempt++) {
      if (isAborted2(signal)) {
        return null;
      }
      try {
        const headers = createLocalCliModeHeaders(Object.assign({ "Content-Type": "application/json" }, policyHeaders));
        const response = yield proxyFetch(`${pollingEndpoint}?uuid=${uuid5}&verifier=${verifier}`, { headers, signal });
        if (response.status === 403) {
          const body = yield response.json().catch(() => void 0);
          if ((body === null || body === void 0 ? void 0 : body.error) === SIGN_IN_POLICY_VIOLATION_ERROR) {
            throw new SignInPolicyViolationError();
          }
        }
        if (response.status === 404) {
          consecutiveErrors = 0;
          const delay4 = Math.min(baseDelay * Math.pow(backoffMultiplier, attempt), maxDelay);
          yield sleep(delay4, signal);
          continue;
        }
        if (!response.ok) {
          consecutiveErrors++;
          if (consecutiveErrors >= maxConsecutiveErrors) {
            return null;
          }
          const delay4 = Math.min(baseDelay * Math.pow(backoffMultiplier, attempt), maxDelay);
          yield sleep(delay4, signal);
          continue;
        }
        consecutiveErrors = 0;
        const authResult = yield response.json();
        if (typeof authResult === "object" && authResult !== null && "accessToken" in authResult && "refreshToken" in authResult) {
          return authResult;
        }
        return null;
      } catch (_error) {
        if (_error instanceof SignInPolicyViolationError) {
          throw _error;
        }
        if (isAborted2(signal)) {
          return null;
        }
        consecutiveErrors++;
        if (consecutiveErrors >= maxConsecutiveErrors) {
          return null;
        }
        const delay4 = Math.min(baseDelay * Math.pow(backoffMultiplier, attempt), maxDelay);
        yield sleep(delay4, signal);
      }
    }
    return null;
  });
}
var import_node_crypto, __awaiter12, AuthNetworkError, LoginManager;
var init_login = __esm({
  "../packages/cursor-config/dist/auth/login.js"() {
    "use strict";
    import_node_crypto = __toESM(require("node:crypto"), 1);
    init_request();
    init_mdm_sign_in_policy();
    init_proxy_fetch();
    __awaiter12 = function(thisArg, _arguments, P2, generator) {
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
    AuthNetworkError = class extends Error {
      constructor(cause) {
        const rawProxy = process.env.HTTPS_PROXY || process.env.https_proxy;
        const message = "Failed to reach the Cursor API. " + (rawProxy ? `Check that your proxy (${stripCredentialsFromProxyUrl(rawProxy)}) is reachable.` : "If you are behind a corporate proxy, set the HTTPS_PROXY environment variable.");
        super(message);
        this.name = "AuthNetworkError";
        this.cause = cause;
      }
    };
    LoginManager = class {
      constructor(options) {
        var _a4;
        this.redirectTarget = (_a4 = options === null || options === void 0 ? void 0 : options.redirectTarget) !== null && _a4 !== void 0 ? _a4 : "cli";
        this.apiUrl = resolveApiBaseUrl(options === null || options === void 0 ? void 0 : options.apiUrl);
        this.websiteUrl = resolveWebsiteUrl(options === null || options === void 0 ? void 0 : options.websiteUrl);
      }
      startLogin() {
        const authParams = generateAuthParams(this.redirectTarget, this.websiteUrl);
        return {
          metadata: {
            uuid: authParams.uuid,
            verifier: authParams.verifier
          },
          loginUrl: authParams.loginUrl
        };
      }
      waitForResult(metadata, signal) {
        return __awaiter12(this, void 0, void 0, function* () {
          return pollAuthenticationStatus({
            uuid: metadata.uuid,
            verifier: metadata.verifier,
            apiBaseUrl: this.apiUrl,
            signal
          });
        });
      }
      loginWithApiKey(apiKey, options) {
        return __awaiter12(this, void 0, void 0, function* () {
          var _a4;
          return exchangeApiKeyForTokens(apiKey, {
            endpoint: (_a4 = options === null || options === void 0 ? void 0 : options.endpoint) !== null && _a4 !== void 0 ? _a4 : this.apiUrl
          });
        });
      }
      login(linkHandler, signal) {
        return __awaiter12(this, void 0, void 0, function* () {
          const { metadata, loginUrl } = this.startLogin();
          yield linkHandler.openUrl(loginUrl);
          return this.waitForResult(metadata, signal);
        });
      }
    };
  }
});

