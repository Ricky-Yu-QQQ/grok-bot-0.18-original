// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+otlp-exporter-base@0.208.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/otlp-exporter-base/build/esm/transport/http-exporter-transport.js
async function requestFunctionFactory(protocol3) {
  const module2 = protocol3 === "http:" ? import("http") : import("https");
  const { request: request3 } = await module2;
  return request3;
}
function createHttpExporterTransport(parameters) {
  return new HttpExporterTransport(parameters);
}
var HttpExporterTransport;
var init_http_exporter_transport = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+otlp-exporter-base@0.208.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/otlp-exporter-base/build/esm/transport/http-exporter-transport.js"() {
    init_http_transport_utils();
    HttpExporterTransport = class {
      _parameters;
      _utils = null;
      constructor(_parameters) {
        this._parameters = _parameters;
      }
      async send(data, timeoutMillis) {
        const { agent, request: request3 } = await this._loadUtils();
        const headers = await this._parameters.headers();
        return new Promise((resolve14) => {
          sendWithHttp(request3, this._parameters.url, headers, this._parameters.compression, this._parameters.userAgent, agent, data, (result) => {
            resolve14(result);
          }, timeoutMillis);
        });
      }
      shutdown() {
      }
      async _loadUtils() {
        let utils2 = this._utils;
        if (utils2 === null) {
          const protocol3 = new URL(this._parameters.url).protocol;
          const [agent, request3] = await Promise.all([
            this._parameters.agentFactory(protocol3),
            requestFunctionFactory(protocol3)
          ]);
          utils2 = this._utils = { agent, request: request3 };
        }
        return utils2;
      }
    };
  }
});

