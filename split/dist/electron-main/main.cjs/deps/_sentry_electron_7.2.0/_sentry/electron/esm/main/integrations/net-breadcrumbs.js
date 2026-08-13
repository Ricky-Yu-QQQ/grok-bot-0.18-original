// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/net-breadcrumbs.js
function parseOptions(optionsIn) {
  const { method, options } = typeof optionsIn === "string" ? (
    // eslint-disable-next-line deprecation/deprecation
    { method: "GET", options: urlModule.parse(optionsIn) }
  ) : { method: (optionsIn.method || "GET").toUpperCase(), options: optionsIn };
  let url3 = "url" in options ? options.url : void 0;
  if (!url3) {
    const urlObj = {};
    urlObj.protocol = options.protocol || "http:";
    if (options.host) {
      urlObj.host = options.host;
    } else {
      if (options.hostname) {
        urlObj.hostname = options.hostname;
      } else {
        urlObj.hostname = "localhost";
      }
      if (options.port) {
        urlObj.port = options.port;
      }
    }
    const pathObj = urlModule.parse(options.path || "/");
    urlObj.pathname = pathObj.pathname;
    urlObj.search = pathObj.search;
    urlObj.hash = pathObj.hash;
    url3 = urlModule.format(urlObj);
  }
  return {
    method,
    url: url3
  };
}
function createWrappedRequestFactory(options, enableLogs, tracePropagationTargets) {
  const createSpanUrlMap = new LRUMap(100);
  const headersUrlMap = new LRUMap(100);
  const shouldCreateSpan = (method, url3) => {
    if (options.tracing === void 0) {
      return true;
    }
    if (options.tracing === false) {
      return false;
    }
    const key = `${method}:${url3}`;
    const cachedDecision = createSpanUrlMap.get(key);
    if (cachedDecision !== void 0) {
      return cachedDecision;
    }
    const decision = options.tracing === true || options.tracing(method, url3);
    createSpanUrlMap.set(key, decision);
    return decision;
  };
  const shouldAttachTraceData = (method, url3) => {
    const key = `${method}:${url3}`;
    const cachedDecision = headersUrlMap.get(key);
    if (cachedDecision !== void 0) {
      return cachedDecision;
    }
    if (tracePropagationTargets) {
      const decision = stringMatchesSomePattern(url3, tracePropagationTargets);
      headersUrlMap.set(key, decision);
      return decision;
    }
    return true;
  };
  const addRequestBreadcrumb2 = (event, method, url3, req, res) => {
    const level = getBreadcrumbLogLevelFromHttpStatusCode(res?.statusCode);
    addBreadcrumb({
      type: "http",
      category: "electron.net",
      data: {
        url: url3,
        method,
        status_code: res?.statusCode
      },
      level
    }, {
      event,
      request: req,
      response: res
    });
    if (!enableLogs) {
      return;
    }
    const attributes2 = {
      "sentry.origin": "auto.electron.net",
      statusCode: res?.statusCode
    };
    switch (level) {
      case "error":
        exports_exports.error(exports_exports.fmt`Electron.net request failed: ${method} ${url3}`, attributes2);
        break;
      case "warning":
        exports_exports.warn(exports_exports.fmt`Electron.net request warning: ${method} ${url3}`, attributes2);
        break;
      default:
        exports_exports.info(exports_exports.fmt`Electron.net request succeeded: ${method} ${url3}`, attributes2);
    }
  };
  return function wrappedRequestMethodFactory(originalRequestMethod) {
    return function requestMethod(reqOptions) {
      const { url: url3, method } = parseOptions(reqOptions);
      const request3 = originalRequestMethod.apply(this, [reqOptions]);
      if (url3.match(/sentry_key/) || request3.getHeader("x-sentry-auth")) {
        return request3;
      }
      const span = shouldCreateSpan(method, url3) ? startInactiveSpan({
        name: `${method} ${url3}`,
        onlyIfParent: true,
        attributes: {
          url: url3,
          type: "net.request",
          "http.method": method
        },
        op: "http.client"
      }) : new SentryNonRecordingSpan();
      span.setAttribute(SEMANTIC_ATTRIBUTE_SENTRY_ORIGIN, "auto.http.electron.net");
      if (shouldAttachTraceData(method, url3)) {
        for (const [key, value] of Object.entries(getTraceData({ span }))) {
          debug.log(`[Tracing] Adding ${key} header ${value} to outgoing request to "${url3}": `);
          request3.setHeader(key, value);
        }
      }
      return request3.once("response", function(res) {
        if (options.breadcrumbs !== false) {
          addRequestBreadcrumb2("response", method, url3, this, res);
        }
        if (res.statusCode) {
          setHttpStatus(span, res.statusCode);
        }
        span.end();
      }).once("error", function(_error) {
        if (options.breadcrumbs !== false) {
          addRequestBreadcrumb2("error", method, url3, this, void 0);
        }
        setHttpStatus(span, 500);
        span.end();
      });
    };
  };
}
var import_electron14, urlModule, electronNetIntegration;
var init_net_breadcrumbs = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/net-breadcrumbs.js"() {
    init_esm22();
    init_esm26();
    import_electron14 = require("electron");
    urlModule = __toESM(require("url"), 1);
    electronNetIntegration = defineIntegration((options = {}) => {
      return {
        name: "ElectronNet",
        setup(client) {
          const clientOptions = client.getOptions();
          const enableLogs = !!clientOptions?.enableLogs;
          if (options.breadcrumbs === false && options.tracing === false) {
            return;
          }
          fill(import_electron14.net, "request", createWrappedRequestFactory(options, enableLogs, clientOptions?.tracePropagationTargets));
        }
      };
    });
  }
});

