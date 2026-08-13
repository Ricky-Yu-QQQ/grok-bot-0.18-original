// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/undici@6.23.0/node_modules/undici/lib/core/diagnostics.js
var require_diagnostics = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/undici@6.23.0/node_modules/undici/lib/core/diagnostics.js"(exports2, module2) {
    "use strict";
    var diagnosticsChannel2 = require("node:diagnostics_channel");
    var util2 = require("node:util");
    var undiciDebugLog = util2.debuglog("undici");
    var fetchDebuglog = util2.debuglog("fetch");
    var websocketDebuglog = util2.debuglog("websocket");
    var isClientSet = false;
    var channels = {
      // Client
      beforeConnect: diagnosticsChannel2.channel("undici:client:beforeConnect"),
      connected: diagnosticsChannel2.channel("undici:client:connected"),
      connectError: diagnosticsChannel2.channel("undici:client:connectError"),
      sendHeaders: diagnosticsChannel2.channel("undici:client:sendHeaders"),
      // Request
      create: diagnosticsChannel2.channel("undici:request:create"),
      bodySent: diagnosticsChannel2.channel("undici:request:bodySent"),
      headers: diagnosticsChannel2.channel("undici:request:headers"),
      trailers: diagnosticsChannel2.channel("undici:request:trailers"),
      error: diagnosticsChannel2.channel("undici:request:error"),
      // WebSocket
      open: diagnosticsChannel2.channel("undici:websocket:open"),
      close: diagnosticsChannel2.channel("undici:websocket:close"),
      socketError: diagnosticsChannel2.channel("undici:websocket:socket_error"),
      ping: diagnosticsChannel2.channel("undici:websocket:ping"),
      pong: diagnosticsChannel2.channel("undici:websocket:pong")
    };
    if (undiciDebugLog.enabled || fetchDebuglog.enabled) {
      const debuglog5 = fetchDebuglog.enabled ? fetchDebuglog : undiciDebugLog;
      diagnosticsChannel2.channel("undici:client:beforeConnect").subscribe((evt) => {
        const {
          connectParams: { version: version4, protocol: protocol3, port, host }
        } = evt;
        debuglog5(
          "connecting to %s using %s%s",
          `${host}${port ? `:${port}` : ""}`,
          protocol3,
          version4
        );
      });
      diagnosticsChannel2.channel("undici:client:connected").subscribe((evt) => {
        const {
          connectParams: { version: version4, protocol: protocol3, port, host }
        } = evt;
        debuglog5(
          "connected to %s using %s%s",
          `${host}${port ? `:${port}` : ""}`,
          protocol3,
          version4
        );
      });
      diagnosticsChannel2.channel("undici:client:connectError").subscribe((evt) => {
        const {
          connectParams: { version: version4, protocol: protocol3, port, host },
          error: error6
        } = evt;
        debuglog5(
          "connection to %s using %s%s errored - %s",
          `${host}${port ? `:${port}` : ""}`,
          protocol3,
          version4,
          error6.message
        );
      });
      diagnosticsChannel2.channel("undici:client:sendHeaders").subscribe((evt) => {
        const {
          request: { method, path: path19, origin }
        } = evt;
        debuglog5("sending request to %s %s/%s", method, origin, path19);
      });
      diagnosticsChannel2.channel("undici:request:headers").subscribe((evt) => {
        const {
          request: { method, path: path19, origin },
          response: { statusCode }
        } = evt;
        debuglog5(
          "received response to %s %s/%s - HTTP %d",
          method,
          origin,
          path19,
          statusCode
        );
      });
      diagnosticsChannel2.channel("undici:request:trailers").subscribe((evt) => {
        const {
          request: { method, path: path19, origin }
        } = evt;
        debuglog5("trailers received from %s %s/%s", method, origin, path19);
      });
      diagnosticsChannel2.channel("undici:request:error").subscribe((evt) => {
        const {
          request: { method, path: path19, origin },
          error: error6
        } = evt;
        debuglog5(
          "request to %s %s/%s errored - %s",
          method,
          origin,
          path19,
          error6.message
        );
      });
      isClientSet = true;
    }
    if (websocketDebuglog.enabled) {
      if (!isClientSet) {
        const debuglog5 = undiciDebugLog.enabled ? undiciDebugLog : websocketDebuglog;
        diagnosticsChannel2.channel("undici:client:beforeConnect").subscribe((evt) => {
          const {
            connectParams: { version: version4, protocol: protocol3, port, host }
          } = evt;
          debuglog5(
            "connecting to %s%s using %s%s",
            host,
            port ? `:${port}` : "",
            protocol3,
            version4
          );
        });
        diagnosticsChannel2.channel("undici:client:connected").subscribe((evt) => {
          const {
            connectParams: { version: version4, protocol: protocol3, port, host }
          } = evt;
          debuglog5(
            "connected to %s%s using %s%s",
            host,
            port ? `:${port}` : "",
            protocol3,
            version4
          );
        });
        diagnosticsChannel2.channel("undici:client:connectError").subscribe((evt) => {
          const {
            connectParams: { version: version4, protocol: protocol3, port, host },
            error: error6
          } = evt;
          debuglog5(
            "connection to %s%s using %s%s errored - %s",
            host,
            port ? `:${port}` : "",
            protocol3,
            version4,
            error6.message
          );
        });
        diagnosticsChannel2.channel("undici:client:sendHeaders").subscribe((evt) => {
          const {
            request: { method, path: path19, origin }
          } = evt;
          debuglog5("sending request to %s %s/%s", method, origin, path19);
        });
      }
      diagnosticsChannel2.channel("undici:websocket:open").subscribe((evt) => {
        const {
          address: { address, port }
        } = evt;
        websocketDebuglog("connection opened %s%s", address, port ? `:${port}` : "");
      });
      diagnosticsChannel2.channel("undici:websocket:close").subscribe((evt) => {
        const { websocket, code, reason } = evt;
        websocketDebuglog(
          "closed connection to %s - %s %s",
          websocket.url,
          code,
          reason
        );
      });
      diagnosticsChannel2.channel("undici:websocket:socket_error").subscribe((err) => {
        websocketDebuglog("connection errored - %s", err.message);
      });
      diagnosticsChannel2.channel("undici:websocket:ping").subscribe((evt) => {
        websocketDebuglog("ping received");
      });
      diagnosticsChannel2.channel("undici:websocket:pong").subscribe((evt) => {
        websocketDebuglog("pong received");
      });
    }
    module2.exports = {
      channels
    };
  }
});

