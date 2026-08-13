// ../packages/cursor-config/dist/auth/proxy-fetch.js
var import_undici, proxyUrl, proxyAgent;
var init_proxy_fetch = __esm({
  "../packages/cursor-config/dist/auth/proxy-fetch.js"() {
    "use strict";
    import_undici = __toESM(require_undici(), 1);
    proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy || void 0;
    try {
      proxyAgent = proxyUrl !== void 0 && proxyUrl.length > 0 ? new import_undici.ProxyAgent(proxyUrl) : void 0;
    } catch (_a21) {
      proxyAgent = void 0;
    }
  }
});

