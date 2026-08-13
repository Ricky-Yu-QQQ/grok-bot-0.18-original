// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/utils.js
var require_utils23 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isConfirmChannelTracing = exports2.unmarkConfirmChannelTracing = exports2.markConfirmChannelTracing = exports2.getConnectionAttributesFromUrl = exports2.getConnectionAttributesFromServer = exports2.normalizeExchange = exports2.CONNECTION_ATTRIBUTES = exports2.CHANNEL_CONSUME_TIMEOUT_TIMER = exports2.CHANNEL_SPANS_NOT_ENDED = exports2.MESSAGE_STORED_SPAN = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    exports2.MESSAGE_STORED_SPAN = /* @__PURE__ */ Symbol("opentelemetry.amqplib.message.stored-span");
    exports2.CHANNEL_SPANS_NOT_ENDED = /* @__PURE__ */ Symbol("opentelemetry.amqplib.channel.spans-not-ended");
    exports2.CHANNEL_CONSUME_TIMEOUT_TIMER = /* @__PURE__ */ Symbol("opentelemetry.amqplib.channel.consumer-timeout-timer");
    exports2.CONNECTION_ATTRIBUTES = /* @__PURE__ */ Symbol("opentelemetry.amqplib.connection.attributes");
    var IS_CONFIRM_CHANNEL_CONTEXT_KEY = (0, api_1.createContextKey)("opentelemetry.amqplib.channel.is-confirm-channel");
    var normalizeExchange = (exchangeName) => exchangeName !== "" ? exchangeName : "<default>";
    exports2.normalizeExchange = normalizeExchange;
    var censorPassword = (url3) => {
      return url3.replace(/:[^:@/]*@/, ":***@");
    };
    var getPort = (portFromUrl, resolvedProtocol) => {
      return portFromUrl || (resolvedProtocol === "AMQP" ? 5672 : 5671);
    };
    var getProtocol = (protocolFromUrl) => {
      const resolvedProtocol = protocolFromUrl || "amqp";
      const noEndingColon = resolvedProtocol.endsWith(":") ? resolvedProtocol.substring(0, resolvedProtocol.length - 1) : resolvedProtocol;
      return noEndingColon.toUpperCase();
    };
    var getHostname = (hostnameFromUrl) => {
      return hostnameFromUrl || "localhost";
    };
    var extractConnectionAttributeOrLog = (url3, attributeKey, attributeValue, nameForLog) => {
      if (attributeValue) {
        return { [attributeKey]: attributeValue };
      } else {
        api_1.diag.error(`amqplib instrumentation: could not extract connection attribute ${nameForLog} from user supplied url`, {
          url: url3
        });
        return {};
      }
    };
    var getConnectionAttributesFromServer = (conn) => {
      const product = conn.serverProperties.product?.toLowerCase?.();
      if (product) {
        return {
          [semantic_conventions_1.SEMATTRS_MESSAGING_SYSTEM]: product
        };
      } else {
        return {};
      }
    };
    exports2.getConnectionAttributesFromServer = getConnectionAttributesFromServer;
    var getConnectionAttributesFromUrl = (url3) => {
      const attributes = {
        [semantic_conventions_1.SEMATTRS_MESSAGING_PROTOCOL_VERSION]: "0.9.1"
        // this is the only protocol supported by the instrumented library
      };
      url3 = url3 || "amqp://localhost";
      if (typeof url3 === "object") {
        const connectOptions = url3;
        const protocol = getProtocol(connectOptions?.protocol);
        Object.assign(attributes, {
          ...extractConnectionAttributeOrLog(url3, semantic_conventions_1.SEMATTRS_MESSAGING_PROTOCOL, protocol, "protocol")
        });
        const hostname6 = getHostname(connectOptions?.hostname);
        Object.assign(attributes, {
          ...extractConnectionAttributeOrLog(url3, semantic_conventions_1.SEMATTRS_NET_PEER_NAME, hostname6, "hostname")
        });
        const port = getPort(connectOptions.port, protocol);
        Object.assign(attributes, {
          ...extractConnectionAttributeOrLog(url3, semantic_conventions_1.SEMATTRS_NET_PEER_PORT, port, "port")
        });
      } else {
        const censoredUrl = censorPassword(url3);
        attributes[semantic_conventions_1.SEMATTRS_MESSAGING_URL] = censoredUrl;
        try {
          const urlParts = new URL(censoredUrl);
          const protocol = getProtocol(urlParts.protocol);
          Object.assign(attributes, {
            ...extractConnectionAttributeOrLog(censoredUrl, semantic_conventions_1.SEMATTRS_MESSAGING_PROTOCOL, protocol, "protocol")
          });
          const hostname6 = getHostname(urlParts.hostname);
          Object.assign(attributes, {
            ...extractConnectionAttributeOrLog(censoredUrl, semantic_conventions_1.SEMATTRS_NET_PEER_NAME, hostname6, "hostname")
          });
          const port = getPort(urlParts.port ? parseInt(urlParts.port) : void 0, protocol);
          Object.assign(attributes, {
            ...extractConnectionAttributeOrLog(censoredUrl, semantic_conventions_1.SEMATTRS_NET_PEER_PORT, port, "port")
          });
        } catch (err) {
          api_1.diag.error("amqplib instrumentation: error while extracting connection details from connection url", {
            censoredUrl,
            err
          });
        }
      }
      return attributes;
    };
    exports2.getConnectionAttributesFromUrl = getConnectionAttributesFromUrl;
    var markConfirmChannelTracing = (context2) => {
      return context2.setValue(IS_CONFIRM_CHANNEL_CONTEXT_KEY, true);
    };
    exports2.markConfirmChannelTracing = markConfirmChannelTracing;
    var unmarkConfirmChannelTracing = (context2) => {
      return context2.deleteValue(IS_CONFIRM_CHANNEL_CONTEXT_KEY);
    };
    exports2.unmarkConfirmChannelTracing = unmarkConfirmChannelTracing;
    var isConfirmChannelTracing = (context2) => {
      return context2.getValue(IS_CONFIRM_CHANNEL_CONTEXT_KEY) === true;
    };
    exports2.isConfirmChannelTracing = isConfirmChannelTracing;
  }
});

