// ../packages/cursor-config/dist/index.js
var init_dist15 = __esm({
  "../packages/cursor-config/dist/index.js"() {
    "use strict";
    init_auth();
    init_dashboard();
    init_default_config_provider();
    init_file_based_config_provider();
    init_apply_default_auth_source();
    init_default_auth();
    init_loader3();
    init_merged_permissions_provider();
    init_paths2();
    init_permissions_adapter();
    init_permissions_file_provider();
    init_project_permissions_file_provider();
    init_read_only_file_based_permissions_provider();
    init_request();
    init_schema();
  }
});

// src/shared/agents/agent-model.ts
var SAND_DEFAULT_MODEL_ID;
var init_agent_model = __esm({
  "src/shared/agents/agent-model.ts"() {
    "use strict";
    SAND_DEFAULT_MODEL_ID = "grok-4.5";
  }
});

// src/shared/agents/sand-agent-model.ts
function resolveComputerUseModelSelection({
  storedModel,
  overrideModel
}) {
  return overrideModel ?? storedModel;
}
var sandAgentModelParameterSchema, sandAgentDefaultModelSchema, sandComputerUseModelSchema, sandBrowserUseModelSchema;
var init_sand_agent_model = __esm({
  "src/shared/agents/sand-agent-model.ts"() {
    "use strict";
    init_zod();
    init_agent_model();
    sandAgentModelParameterSchema = external_exports.object({
      id: external_exports.string().min(1),
      value: external_exports.string()
    });
    sandAgentDefaultModelSchema = external_exports.object({
      modelId: external_exports.string().min(1),
      maxMode: external_exports.boolean(),
      parameters: external_exports.array(sandAgentModelParameterSchema)
    });
    sandComputerUseModelSchema = sandAgentDefaultModelSchema.refine(
      (model) => model.modelId.trim().length > 0,
      { path: ["modelId"] }
    );
    sandBrowserUseModelSchema = sandAgentDefaultModelSchema.refine(
      (model) => model.modelId.trim().length > 0,
      { path: ["modelId"] }
    );
  }
});

// src/shared/observability/request-lineage.ts
function sanitizeHeaderValue(value) {
  return value.replace(/[\r\n]/g, "");
}
function buildSandRequestLineageHeaders(lineage) {
  if (lineage == null) {
    return {};
  }
  return {
    "x-parent-request-id": sanitizeHeaderValue(lineage.parentRequestId),
    "x-root-parent-request-id": sanitizeHeaderValue(lineage.rootParentRequestId),
    ...lineage.parentAgentToolCallId != null ? {
      "x-parent-agent-tool-call-id": sanitizeHeaderValue(lineage.parentAgentToolCallId)
    } : {}
  };
}
var init_request_lineage = __esm({
  "src/shared/observability/request-lineage.ts"() {
    "use strict";
  }
});

// src/shared/node/cursor-token.ts
function parseJwtPayload(token) {
  const [, payload] = token.split(".");
  if (payload == null || payload.length === 0) return null;
  try {
    const raw = Buffer.from(payload, "base64url").toString("utf8");
    const parsed2 = jwtPayloadSchema.safeParse(JSON.parse(raw));
    return parsed2.success ? parsed2.data : null;
  } catch {
    return null;
  }
}
function accountCacheScope(accessToken) {
  const principal = parseJwtPayload(accessToken)?.sub ?? accessToken;
  return (0, import_node_crypto6.createHash)("sha256").update(principal).digest("hex");
}
function isTokenExpiringSoon(token) {
  const payload = parseJwtPayload(token);
  if (payload?.exp == null) return true;
  return payload.exp * 1e3 - Date.now() < TOKEN_REFRESH_LEEWAY_MS;
}
function getConfiguredBackendUrl() {
  return new URL(
    process.env.SAND_BACKEND_URL ?? process.env.CURSOR_API_BASE_URL ?? DEFAULT_CURSOR_BACKEND_URL
  ).toString();
}
function getAuthClientId(backendUrl) {
  const configured2 = process.env.SAND_AUTH_CLIENT_ID;
  if (configured2 != null && configured2.length > 0) return configured2;
  const hostname5 = new URL(backendUrl).hostname;
  if (hostname5 === "localhost" || hostname5 === "127.0.0.1" || hostname5.endsWith(".lclhst.build") || hostname5 === "dev-staging.cursor.sh") {
    return DEV_AUTH_CLIENT_ID;
  }
  return PROD_AUTH_CLIENT_ID;
}
function isDevAuthBackend(backendUrl) {
  return getAuthClientId(backendUrl) !== PROD_AUTH_CLIENT_ID;
}
function shouldRefreshAccessToken(backendUrl, accessToken) {
  return isTokenExpiringSoon(accessToken) || isDevAuthBackend(backendUrl);
}
var import_node_crypto6, DEFAULT_CURSOR_BACKEND_URL, PROD_AUTH_CLIENT_ID, DEV_AUTH_CLIENT_ID, TOKEN_REFRESH_LEEWAY_MS, jwtPayloadSchema;
var init_cursor_token = __esm({
  "src/shared/node/cursor-token.ts"() {
    "use strict";
    import_node_crypto6 = require("node:crypto");
    init_zod();
    DEFAULT_CURSOR_BACKEND_URL = "https://api2.cursor.sh";
    PROD_AUTH_CLIENT_ID = "KbZUR41cY7W6zRSdpSUJ7I7mLYBKOCmB";
    DEV_AUTH_CLIENT_ID = "OzaBXLClY5CAGxNzUhQ2vlknpi07tGuE";
    TOKEN_REFRESH_LEEWAY_MS = 5 * 60 * 1e3;
    jwtPayloadSchema = external_exports.object({
      email: external_exports.string().optional(),
      exp: external_exports.number().optional(),
      sub: external_exports.string().optional()
    }).passthrough();
  }
});

// src/shared/node/sand-client-metadata.ts
function getSandClientBaseVersion() {
  const stamped = process.env.SAND_CLIENT_APP_VERSION?.trim() ?? "";
  return STAMPED_VERSION_BASE.exec(stamped)?.[1] ?? SAND_CLIENT_FALLBACK_BASE_VERSION;
}
function getSandBoxNamespace() {
  const ownerNamespace = process.env.SAND_BOX_OWNER_NAMESPACE?.trim();
  if (ownerNamespace === "dev" || ownerNamespace === "lab") {
    return ownerNamespace;
  }
  switch (getSandVariant()) {
    case "sand-dev":
      return "dev";
    case "sand-lab":
      return "lab";
    default:
      return "prod";
  }
}
function getSandClientVersion() {
  const baseVersion = getSandClientBaseVersion();
  switch (getSandBoxNamespace()) {
    case "dev":
      return `${baseVersion}${SAND_CLIENT_VERSION_DEV_SUFFIX}`;
    case "lab":
      return `${baseVersion}${SAND_CLIENT_VERSION_LAB_SUFFIX}`;
    case "prod":
      return baseVersion;
  }
}
function getSandBackendClientHeaders() {
  return {
    "x-cursor-client-type": SAND_CLIENT_TYPE,
    "x-cursor-client-version": getSandClientVersion(),
    "x-sand-box-namespace": getSandBoxNamespace()
  };
}
var SAND_CLIENT_TYPE, SAND_CLIENT_FALLBACK_BASE_VERSION, SAND_CLIENT_VERSION_DEV_SUFFIX, SAND_CLIENT_VERSION_LAB_SUFFIX, STAMPED_VERSION_BASE, SAND_BOX_NAMESPACE_HEADER;
var init_sand_client_metadata = __esm({
  "src/shared/node/sand-client-metadata.ts"() {
    "use strict";
    init_sand_variant();
    SAND_CLIENT_TYPE = "sand";
    SAND_CLIENT_FALLBACK_BASE_VERSION = "0.1.0";
    SAND_CLIENT_VERSION_DEV_SUFFIX = "-dev";
    SAND_CLIENT_VERSION_LAB_SUFFIX = "-lab";
    STAMPED_VERSION_BASE = /^(\d+\.\d+\.\d+)(?:-.+)?$/;
    SAND_BOX_NAMESPACE_HEADER = "x-sand-box-namespace";
  }
});

