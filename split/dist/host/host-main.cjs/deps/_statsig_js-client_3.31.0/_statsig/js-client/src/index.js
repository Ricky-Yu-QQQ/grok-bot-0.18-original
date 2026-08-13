// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/index.js
var require_src9 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@statsig+js-client@3.31.0/node_modules/@statsig/js-client/src/index.js"(exports2) {
    "use strict";
    var __createBinding = exports2 && exports2.__createBinding || (Object.create ? (function(o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      var desc = Object.getOwnPropertyDescriptor(m2, k2);
      if (!desc || ("get" in desc ? !m2.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m2[k2];
        } };
      }
      Object.defineProperty(o, k22, desc);
    }) : (function(o, m2, k2, k22) {
      if (k22 === void 0) k22 = k2;
      o[k22] = m2[k2];
    }));
    var __exportStar = exports2 && exports2.__exportStar || function(m2, exports3) {
      for (var p2 in m2) if (p2 !== "default" && !Object.prototype.hasOwnProperty.call(exports3, p2)) __createBinding(exports3, m2, p2);
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.StatsigClient = void 0;
    var client_core_1 = require_src8();
    var StatsigClient_1 = require_StatsigClient();
    exports2.StatsigClient = StatsigClient_1.default;
    __exportStar(require_src8(), exports2);
    var __STATSIG__2 = Object.assign((0, client_core_1._getStatsigGlobal)(), {
      StatsigClient: StatsigClient_1.default
    });
    exports2.default = __STATSIG__2;
  }
});

// src/shared/node/marketplace/cursor-marketplace-client.ts
async function bestEffortToken(getAccessToken) {
  try {
    const token = await getAccessToken();
    return token != null && token.length > 0 ? token : void 0;
  } catch {
    return void 0;
  }
}
function createMarketplaceInterceptor(getAccessToken, getMachineId) {
  return (next) => async (req) => {
    try {
      if (getMachineId != null) {
        const machineId = await getMachineId();
        req.header.set("x-cursor-checksum", createCursorChecksum(machineId));
      }
    } catch {
    }
    for (const [name17, value] of Object.entries(getSandBackendClientHeaders())) {
      req.header.set(name17, value);
    }
    req.header.set("x-ghost-mode", "true");
    req.header.set("x-request-id", crypto.randomUUID());
    const token = await bestEffortToken(getAccessToken);
    if (token != null) {
      req.header.set("authorization", `Bearer ${token}`);
    }
    return await next(req);
  };
}
function createDashboardClient2(getAccessToken, getMachineId) {
  const transport = createConnectTransport({
    baseUrl: getSandInferenceBackendUrl(),
    httpVersion: "1.1",
    interceptors: [createMarketplaceInterceptor(getAccessToken, getMachineId)]
  });
  return createClient(DashboardService, transport);
}
var CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS;
var init_cursor_marketplace_client = __esm({
  "src/shared/node/marketplace/cursor-marketplace-client.ts"() {
    "use strict";
    init_dashboard_connect();
    init_esm2();
    init_esm16();
    init_cursor_inference();
    init_sand_client_metadata();
    CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS = 12e3;
  }
});

// src/shared/node/marketplace/cursor-marketplace-logo-registry.ts
function rememberPluginLogoUrl(url3) {
  knownLogoUrls.add(url3);
}
function isKnownPluginLogoUrl(url3) {
  return knownLogoUrls.has(url3);
}
var knownLogoUrls;
var init_cursor_marketplace_logo_registry = __esm({
  "src/shared/node/marketplace/cursor-marketplace-logo-registry.ts"() {
    "use strict";
    knownLogoUrls = /* @__PURE__ */ new Set();
  }
});

// src/shared/node/mcp/mcp-plugin-variables.ts
function humanizeVariableName(name17) {
  return name17.split("_").filter((word) => word.length > 0).map((word) => {
    const lower = word.toLowerCase();
    if (ACRONYMS2.has(lower)) return word.toUpperCase();
    return word.charAt(0).toUpperCase() + lower.slice(1);
  }).join(" ");
}
function asRecord(value) {
  return value != null && typeof value === "object" && !Array.isArray(value) ? value : void 0;
}
function pluginVariablesSchemaToFields(schema2) {
  const root = asRecord(schema2);
  const properties = asRecord(root?.properties);
  if (properties == null) return [];
  const required3 = Array.isArray(root?.required) ? new Set(root.required.filter((key) => typeof key === "string")) : /* @__PURE__ */ new Set();
  const fields = [];
  for (const [key, value] of Object.entries(properties)) {
    const property = asRecord(value) ?? {};
    const title = typeof property.title === "string" ? property.title : void 0;
    const description3 = typeof property.description === "string" ? property.description : void 0;
    const defaultValue = typeof property.default === "string" ? property.default : void 0;
    const isSecret = property.format === "password" || property.writeOnly === true || SECRET_NAME_PATTERN.test(key);
    fields.push({
      key,
      label: title ?? humanizeVariableName(key),
      placeholder: key,
      isRequired: required3.has(key),
      isSecret,
      ...defaultValue != null ? { defaultValue } : {},
      ...description3 != null ? { hint: description3 } : {}
    });
  }
  return fields;
}
function findMissingRequiredCatalogFields(fields, values) {
  return fields.filter((field) => {
    if (field.isRequired !== true) return false;
    const provided = values[field.key]?.trim();
    const effective = provided != null && provided.length > 0 ? provided : field.defaultValue?.trim() ?? "";
    return effective.length === 0;
  });
}
var SECRET_NAME_PATTERN, ACRONYMS2;
var init_mcp_plugin_variables = __esm({
  "src/shared/node/mcp/mcp-plugin-variables.ts"() {
    "use strict";
    SECRET_NAME_PATTERN = /TOKEN|SECRET|KEY|PASSWORD|CREDENTIAL/;
    ACRONYMS2 = /* @__PURE__ */ new Set([
      "url",
      "uri",
      "api",
      "id",
      "ssl",
      "tls",
      "http",
      "https",
      "db",
      "aws",
      "gcp"
    ]);
  }
});

// src/shared/node/http-image.ts
function imageContentType(response) {
  const contentType = response.headers.get("content-type")?.split(";")[0]?.trim() ?? "";
  return contentType.startsWith("image/") ? contentType : null;
}
async function readCappedImageBytes(response, maxBytes) {
  const declared = Number(response.headers.get("content-length"));
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  const body = response.body;
  if (body == null) return null;
  const chunks = [];
  let total = 0;
  const reader = body.getReader();
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  return total > 0 ? Buffer.concat(chunks) : null;
}
async function responseToImageDataUrl(response, maxBytes) {
  if (!response.ok) return null;
  const contentType = imageContentType(response);
  if (contentType == null) return null;
  const bytes = await readCappedImageBytes(response, maxBytes);
  if (bytes == null) return null;
  return `data:${contentType};base64,${bytes.toString("base64")}`;
}
var init_http_image = __esm({
  "src/shared/node/http-image.ts"() {
    "use strict";
  }
});

// src/shared/node/mcp/mcp-marketplace-logo.ts
async function withLogoFetchSlot(run) {
  if (activeLogoFetches >= LOGO_FETCH_CONCURRENCY) {
    await new Promise((resolve30) => pendingLogoFetches.push(resolve30));
  }
  activeLogoFetches += 1;
  try {
    return await run();
  } finally {
    activeLogoFetches -= 1;
    pendingLogoFetches.shift()?.();
  }
}
async function resolvePluginLogo(url3) {
  if (logoCache.has(url3)) {
    return logoCache.get(url3) ?? null;
  }
  if (!isKnownPluginLogoUrl(url3)) {
    return null;
  }
  let parsed;
  try {
    parsed = new URL(url3);
  } catch {
    logoCache.set(url3, null);
    return null;
  }
  if (parsed.protocol !== "https:") {
    logoCache.set(url3, null);
    return null;
  }
  try {
    const dataUrl = await withLogoFetchSlot(async () => {
      const response = await MARKETPLACE_FETCH_DEADLINE.run(
        (signal) => fetch(parsed.toString(), { signal })
      );
      return responseToImageDataUrl(response, LOGO_MAX_BYTES);
    });
    logoCache.set(url3, dataUrl);
    return dataUrl;
  } catch {
    logoCache.set(url3, null);
    return null;
  }
}
var LOGO_MAX_BYTES, LOGO_FETCH_CONCURRENCY, logoCache, activeLogoFetches, pendingLogoFetches, MARKETPLACE_FETCH_DEADLINE;
var init_mcp_marketplace_logo = __esm({
  "src/shared/node/mcp/mcp-marketplace-logo.ts"() {
    "use strict";
    init_scheduling();
    init_http_image();
    init_cursor_marketplace_client();
    init_cursor_marketplace_logo_registry();
    LOGO_MAX_BYTES = 512 * 1024;
    LOGO_FETCH_CONCURRENCY = 6;
    logoCache = /* @__PURE__ */ new Map();
    activeLogoFetches = 0;
    pendingLogoFetches = [];
    MARKETPLACE_FETCH_DEADLINE = createDeadlinePolicy2({
      name: "mcp-marketplace-logo-fetch",
      timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS
    });
  }
});

// src/shared/node/mcp/mcp-marketplace.ts
var mcp_marketplace_exports = {};
__export(mcp_marketplace_exports, {
  bestEffortToken: () => bestEffortToken,
  fetchMarketplaceMcpPlugins: () => fetchMarketplaceMcpPlugins,
  fetchPluginServers: () => fetchPluginServers,
  marketplacePluginToView: () => marketplacePluginToView,
  normalizePluginConfig: () => normalizePluginConfig,
  resolvePluginLogo: () => resolvePluginLogo,
  toRawGithubUrl: () => toRawGithubUrl
});
function marketplacePluginToView(plugin) {
  return {
    id: plugin.pluginId,
    name: plugin.name,
    displayName: plugin.displayName,
    description: plugin.description,
    category: plugin.category,
    homepage: plugin.homepage,
    iconUrl: plugin.logoUrl,
    connectors: plugin.connectors,
    skills: plugin.skills,
    ...plugin.variableFields.length > 0 ? { fields: plugin.variableFields } : {},
    ...plugin.marketplace != null ? { marketplace: plugin.marketplace } : {},
    ...plugin.publisher != null ? { publisher: plugin.publisher } : {}
  };
}
function toCategoryLabel(keys) {
  const key = keys.find((value) => value.length > 0);
  if (key == null) return "MCP";
  return key.toLowerCase().split("_").map((word) => word.length > 0 ? word[0].toUpperCase() + word.slice(1) : word).join(" ");
}
function isPrivateMarketplace(marketplace) {
  return marketplace.teamId != null || marketplace.userId != null;
}
function privateMarketplaceSummary(marketplace) {
  const displayName2 = marketplace.displayName != null && marketplace.displayName.length > 0 ? marketplace.displayName : marketplace.name;
  return {
    name: marketplace.name,
    displayName: displayName2,
    ownership: marketplace.teamId != null ? "team" : "user"
  };
}
function publisherSummary(publisher) {
  return {
    name: publisher.name,
    displayName: publisher.displayName.length > 0 ? publisher.displayName : publisher.name,
    isUserOwned: publisher.isUserOwned
  };
}
function toSandMarketplacePlugin(plugin) {
  const skills = plugin.skills.flatMap((skill) => {
    const sourceUrl = skill.sourceUrl;
    return [
      {
        name: skill.name,
        description: skill.description ?? "",
        ...sourceUrl != null && sourceUrl.length > 0 ? { sourceUrl } : {}
      }
    ];
  });
  if (plugin.mcpServers.length === 0 && skills.length === 0) return null;
  const primaryName = plugin.mcpServers[0]?.name ?? plugin.name;
  const publisher = plugin.publisher;
  const logoUrl = publisher?.logoUrl || plugin.logoUrl || void 0;
  if (logoUrl != null) rememberPluginLogoUrl(logoUrl);
  const marketplace = plugin.marketplace;
  return {
    pluginId: plugin.id.toString(),
    name: primaryName,
    displayName: plugin.displayName.length > 0 ? plugin.displayName : plugin.name,
    description: plugin.description ?? "",
    category: toCategoryLabel(plugin.curatedCategoryKeys),
    logoUrl,
    homepage: plugin.repositoryUrl || publisher?.websiteUrl || void 0,
    sourceUrls: plugin.mcpServers.map((server) => server.sourceUrl ?? "").filter((url3) => url3.length > 0),
    connectors: plugin.mcpServers.map((server) => ({
      name: server.name,
      description: server.description ?? ""
    })),
    skills,
    variableFields: pluginVariablesSchemaToFields(plugin.variables?.toJson()),
    ...marketplace != null && isPrivateMarketplace(marketplace) ? { marketplace: privateMarketplaceSummary(marketplace) } : {},
    ...publisher != null ? { publisher: publisherSummary(publisher) } : {}
  };
}
async function fetchPrivateMarketplacePlugins(client) {
  let marketplaces;
  try {
    const response = await client.listMarketplaces(
      {},
      { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
    );
    marketplaces = response.marketplaces.filter(isPrivateMarketplace);
  } catch {
    return [];
  }
  const lists = await Promise.all(
    marketplaces.map(async (marketplace) => {
      try {
        const response = await client.listMarketplacePlugins(
          { marketplaceId: marketplace.id, excludeCloudAgentPlugins: true },
          { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
        );
        return response.plugins;
      } catch {
        return [];
      }
    })
  );
  return lists.flat();
}
async function fetchMarketplaceMcpPlugins(getAccessToken, getMachineId) {
  const client = createDashboardClient2(getAccessToken, getMachineId);
  const response = await client.listMarketplacePlugins(
    { excludeCloudAgentPlugins: true },
    { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
  );
  const byPluginId = /* @__PURE__ */ new Map();
  const add2 = (plugin) => {
    const converted = toSandMarketplacePlugin(plugin);
    if (converted != null) byPluginId.set(converted.pluginId, converted);
  };
  for (const plugin of response.plugins) add2(plugin);
  const includesPrivateMarketplaces = await bestEffortToken(getAccessToken) != null;
  if (includesPrivateMarketplaces) {
    for (const plugin of await fetchPrivateMarketplacePlugins(client)) {
      add2(plugin);
    }
  }
  const plugins = [...byPluginId.values()];
  plugins.sort((a, b2) => a.displayName.localeCompare(b2.displayName));
  return { plugins, includesPrivateMarketplaces };
}
function toRawGithubUrl(blobUrl) {
  let parsed;
  try {
    parsed = new URL(blobUrl);
  } catch {
    return null;
  }
  if (parsed.hostname !== "github.com") return null;
  const parts = parsed.pathname.split("/").filter((part) => part.length > 0);
  if (parts.length < 5 || parts[2] !== "blob") return null;
  const [owner, repo, , ref, ...rest] = parts;
  return `https://raw.githubusercontent.com/${owner}/${repo}/${ref}/${rest.join("/")}`;
}
function isJsonObject3(value) {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function normalizeServer(value) {
  const { transport, ...rest } = { ...value };
  if (typeof transport === "string" && rest.type == null) {
    if (transport === "sse") {
      rest.type = "sse";
    } else if (transport === "http" || transport === "streamableHttp") {
      rest.type = "http";
    }
  }
  return rest;
}
function normalizePluginConfig(raw) {
  if (!isJsonObject3(raw)) return {};
  const candidate = raw.mcpServers != null && isJsonObject3(raw.mcpServers) ? raw.mcpServers : raw;
  const servers = {};
  for (const [name17, value] of Object.entries(candidate)) {
    if (!isJsonObject3(value)) continue;
    const parsed = mcpServerSchema.safeParse(normalizeServer(value));
    if (parsed.success) {
      servers[name17] = parsed.data;
    }
  }
  return servers;
}
function parseConfigText(text2) {
  try {
    return normalizePluginConfig(JSON.parse(text2));
  } catch {
    return {};
  }
}
async function fetchOfficialPluginConfig(pluginId, getAccessToken, getMachineId) {
  if (await bestEffortToken(getAccessToken) == null) {
    return {};
  }
  try {
    const client = createDashboardClient2(getAccessToken, getMachineId);
    const response = await client.getPluginMcpConfig(
      { pluginId: BigInt(pluginId) },
      { timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS }
    );
    return parseConfigText(response.configJson ?? "");
  } catch {
    return {};
  }
}
async function fetchPublicPluginConfig(sourceUrls) {
  for (const sourceUrl of sourceUrls) {
    const rawUrl = toRawGithubUrl(sourceUrl);
    if (rawUrl == null) continue;
    try {
      const response = await MARKETPLACE_FETCH_DEADLINE2.run((signal) => fetch(rawUrl, { signal }));
      if (!response.ok) continue;
      const servers = parseConfigText(await response.text());
      if (Object.keys(servers).length > 0) {
        return servers;
      }
    } catch {
      continue;
    }
  }
  return {};
}
async function fetchPluginServers(plugin, getAccessToken, getMachineId) {
  const official = await fetchOfficialPluginConfig(plugin.pluginId, getAccessToken, getMachineId);
  if (Object.keys(official).length > 0) {
    return official;
  }
  return await fetchPublicPluginConfig(plugin.sourceUrls);
}
var MARKETPLACE_FETCH_DEADLINE2;
var init_mcp_marketplace = __esm({
  "src/shared/node/mcp/mcp-marketplace.ts"() {
    "use strict";
    init_dist17();
    init_cursor_marketplace_client();
    init_cursor_marketplace_logo_registry();
    init_mcp_plugin_variables();
    init_cursor_marketplace_client();
    init_scheduling();
    init_mcp_marketplace_logo();
    MARKETPLACE_FETCH_DEADLINE2 = createDeadlinePolicy2({
      name: "mcp-marketplace-fetch",
      timeoutMs: CURSOR_MARKETPLACE_REQUEST_TIMEOUT_MS
    });
  }
});

