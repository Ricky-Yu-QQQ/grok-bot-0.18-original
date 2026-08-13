// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/request.js
function headersToDict(reqHeaders) {
  const headers = /* @__PURE__ */ Object.create(null);
  try {
    Object.entries(reqHeaders).forEach(([key, value]) => {
      if (typeof value === "string") {
        headers[key] = value;
      }
    });
  } catch {
  }
  return headers;
}
function httpRequestToRequestData(request2) {
  const headers = request2.headers || {};
  const forwardedHost = typeof headers["x-forwarded-host"] === "string" ? headers["x-forwarded-host"] : void 0;
  const host = forwardedHost || (typeof headers.host === "string" ? headers.host : void 0);
  const forwardedProto = typeof headers["x-forwarded-proto"] === "string" ? headers["x-forwarded-proto"] : void 0;
  const protocol = forwardedProto || request2.protocol || (request2.socket?.encrypted ? "https" : "http");
  const url3 = request2.url || "";
  const absoluteUrl = getAbsoluteUrl({
    url: url3,
    host,
    protocol
  });
  const data = request2.body || void 0;
  const cookies = request2.cookies;
  return {
    url: absoluteUrl,
    method: request2.method,
    query_string: extractQueryParamsFromUrl(url3),
    headers: headersToDict(headers),
    cookies,
    data
  };
}
function getAbsoluteUrl({
  url: url3,
  protocol,
  host
}) {
  if (url3?.startsWith("http")) {
    return url3;
  }
  if (url3 && host) {
    return `${protocol}://${host}${url3}`;
  }
  return void 0;
}
var SENSITIVE_HEADER_SNIPPETS = ["auth", "token", "secret", "cookie", "-user", "password", "key"];
function httpHeadersToSpanAttributes(headers, sendDefaultPii = false) {
  const spanAttributes = {};
  try {
    Object.entries(headers).forEach(([key, value]) => {
      if (value !== void 0) {
        const lowerCasedKey = key.toLowerCase();
        if (!sendDefaultPii && SENSITIVE_HEADER_SNIPPETS.some((snippet2) => lowerCasedKey.includes(snippet2))) {
          return;
        }
        const normalizedKey = `http.request.header.${lowerCasedKey.replace(/-/g, "_")}`;
        if (Array.isArray(value)) {
          spanAttributes[normalizedKey] = value.map((v2) => v2 !== null && v2 !== void 0 ? String(v2) : v2).join(";");
        } else if (typeof value === "string") {
          spanAttributes[normalizedKey] = value;
        }
      }
    });
  } catch {
  }
  return spanAttributes;
}
function extractQueryParamsFromUrl(url3) {
  if (!url3) {
    return;
  }
  try {
    const queryParams = new URL(url3, "http://s.io").search.slice(1);
    return queryParams.length ? queryParams : void 0;
  } catch {
    return void 0;
  }
}

