// ../packages/cursor-config/dist/auth/proxy-fetch.js
function proxyFetch(url3, options) {
  if (proxyAgent !== void 0) {
    return (0, import_undici.fetch)(url3, Object.assign(Object.assign({}, options), { dispatcher: proxyAgent }));
  }
  return (0, import_undici.fetch)(url3, options);
}
var import_undici, proxyUrl, proxyAgent;
var init_proxy_fetch = __esm({
  "../packages/cursor-config/dist/auth/proxy-fetch.js"() {
    "use strict";
    import_undici = __toESM(require_undici(), 1);
    proxyUrl = process.env.HTTPS_PROXY || process.env.https_proxy || void 0;
    try {
      proxyAgent = proxyUrl !== void 0 && proxyUrl.length > 0 ? new import_undici.ProxyAgent(proxyUrl) : void 0;
    } catch (_a4) {
      proxyAgent = void 0;
    }
  }
});

