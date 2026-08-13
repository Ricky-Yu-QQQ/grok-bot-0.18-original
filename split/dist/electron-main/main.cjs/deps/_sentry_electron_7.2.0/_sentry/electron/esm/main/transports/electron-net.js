// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/transports/electron-net.js
function streamFromBody(body) {
  return new import_stream.Readable({
    read() {
      this.push(body);
      this.push(null);
    }
  });
}
function getRequestOptions(url3) {
  const { hostname: hostname5, pathname, port, protocol: protocol3, search } = new import_url3.URL(url3);
  return {
    method: "POST",
    hostname: hostname5,
    path: `${pathname}${search}`,
    port: parseInt(port, 10),
    protocol: protocol3
  };
}
function makeElectronTransport(options) {
  return createTransport2(options, createElectronNetRequestExecutor(options.url, options.headers || {}));
}
function createElectronNetRequestExecutor(url3, baseHeaders) {
  baseHeaders["Content-Type"] = "application/x-sentry-envelope";
  return function makeRequest(request3) {
    return import_electron23.app.whenReady().then(() => new Promise((resolve14, reject3) => {
      let bodyStream = streamFromBody(request3.body);
      const headers = { ...baseHeaders };
      if (request3.body.length > GZIP_THRESHOLD) {
        headers["content-encoding"] = "gzip";
        bodyStream = bodyStream.pipe((0, import_zlib2.createGzip)());
      }
      const req = import_electron23.net.request(getRequestOptions(url3));
      for (const [header, value] of Object.entries(headers)) {
        req.setHeader(header, value);
      }
      req.on("response", (res) => {
        res.on("error", reject3);
        res.on("data", () => {
        });
        res.on("end", () => {
        });
        const retryAfterHeader = res.headers["retry-after"] ?? null;
        const rateLimitsHeader = res.headers["x-sentry-rate-limits"] ?? null;
        resolve14({
          statusCode: res.statusCode,
          headers: {
            "retry-after": Array.isArray(retryAfterHeader) ? retryAfterHeader[0] || null : retryAfterHeader,
            "x-sentry-rate-limits": Array.isArray(rateLimitsHeader) ? rateLimitsHeader[0] || null : rateLimitsHeader
          }
        });
      });
      req.on("error", reject3);
      bodyStream.pipe(req);
    }));
  };
}
var import_electron23, import_stream, import_url3, import_zlib2, GZIP_THRESHOLD;
var init_electron_net = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/transports/electron-net.js"() {
    init_esm22();
    import_electron23 = require("electron");
    import_stream = require("stream");
    import_url3 = require("url");
    import_zlib2 = require("zlib");
    GZIP_THRESHOLD = 1024 * 32;
  }
});

