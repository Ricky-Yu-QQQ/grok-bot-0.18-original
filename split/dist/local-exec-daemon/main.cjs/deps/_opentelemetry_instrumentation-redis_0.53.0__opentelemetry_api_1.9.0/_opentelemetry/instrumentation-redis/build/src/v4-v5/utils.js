// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/v4-v5/utils.js
var require_utils16 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-redis@0.53.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-redis/build/src/v4-v5/utils.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getClientAttributes = void 0;
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var instrumentation_1 = require_src6();
    function getClientAttributes(diag3, options, semconvStability) {
      const attributes = {};
      if (semconvStability & instrumentation_1.SemconvStability.OLD) {
        Object.assign(attributes, {
          [semantic_conventions_1.SEMATTRS_DB_SYSTEM]: semantic_conventions_1.DBSYSTEMVALUES_REDIS,
          [semantic_conventions_1.SEMATTRS_NET_PEER_NAME]: options?.socket?.host,
          [semantic_conventions_1.SEMATTRS_NET_PEER_PORT]: options?.socket?.port,
          [semantic_conventions_1.SEMATTRS_DB_CONNECTION_STRING]: removeCredentialsFromDBConnectionStringAttribute(diag3, options?.url)
        });
      }
      if (semconvStability & instrumentation_1.SemconvStability.STABLE) {
        Object.assign(attributes, {
          [semantic_conventions_1.ATTR_DB_SYSTEM_NAME]: "redis",
          [semantic_conventions_1.ATTR_SERVER_ADDRESS]: options?.socket?.host,
          [semantic_conventions_1.ATTR_SERVER_PORT]: options?.socket?.port
        });
      }
      return attributes;
    }
    exports2.getClientAttributes = getClientAttributes;
    function removeCredentialsFromDBConnectionStringAttribute(diag3, url3) {
      if (typeof url3 !== "string" || !url3) {
        return;
      }
      try {
        const u2 = new URL(url3);
        u2.searchParams.delete("user_pwd");
        u2.username = "";
        u2.password = "";
        return u2.href;
      } catch (err) {
        diag3.error("failed to sanitize redis connection url", err);
      }
      return;
    }
  }
});

