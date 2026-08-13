// ../packages/cursor-plugins/dist/origin-git-auth.js
function buildTokenBasicAuthGitConfig(hosts, token) {
  if (token === void 0 || token.length === 0) {
    return void 0;
  }
  const header = `Authorization: Basic ${Buffer.from(`x-access-token:${token}`).toString("base64")}`;
  return Object.fromEntries(hosts.map((host) => [`http.https://${host}/.extraheader`, header]));
}
function buildOriginTokenGitConfig(token, extraOriginHosts = []) {
  const trimmedExtra = extraOriginHosts.filter((host) => host.trim() !== "");
  const hosts = trimmedExtra.length === 0 ? ORIGIN_GIT_HOSTS : [.../* @__PURE__ */ new Set([...ORIGIN_GIT_HOSTS, ...trimmedExtra])];
  const basicAuthConfig = buildTokenBasicAuthGitConfig(hosts, token);
  if (basicAuthConfig === void 0) {
    return void 0;
  }
  return Object.fromEntries(Object.entries(basicAuthConfig).map(([key, authHeader]) => [
    key,
    [authHeader, PREFER_ORIGIN_READS_HEADER]
  ]));
}
var ORIGIN_GIT_HOSTS, PREFER_ORIGIN_READS_HEADER;
var init_origin_git_auth = __esm({
  "../packages/cursor-plugins/dist/origin-git-auth.js"() {
    "use strict";
    ORIGIN_GIT_HOSTS = ["origin.cursor.com"];
    PREFER_ORIGIN_READS_HEADER = "x-prefer-origin-reads: true";
  }
});

