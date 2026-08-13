// ../packages/local-exec/dist/mcp-disk-freshness-on-access.js
function normalizePathForMcpsLayout(filePath) {
  const norm = filePath.replace(/\\/g, "/");
  if (norm.endsWith("/mcps")) {
    return `${norm}/`;
  }
  return norm;
}
function isMcpDirectoryPath(path19) {
  if (path19 === void 0) {
    return false;
  }
  return normalizePathForMcpsLayout(path19).includes(MCP_PATH_SEGMENT);
}
function parseMcpsPath(filePath) {
  const norm = normalizePathForMcpsLayout(filePath);
  const idx = norm.indexOf(MCP_PATH_SEGMENT);
  if (idx === -1) {
    return void 0;
  }
  const projectDir = norm.slice(0, idx);
  const rest = norm.slice(idx + MCP_PATH_SEGMENT.length);
  const parts = rest.split("/").filter(Boolean);
  if (projectDir.length === 0) {
    return void 0;
  }
  if (parts.length === 0) {
    return { projectDir, kind: "mcps_root" };
  }
  return {
    projectDir,
    kind: "server",
    sanitizedServerFolder: parts[0]
  };
}
function emitDiskMcpDiscoveryFreshness({ ctx, serverIdentifier, canonicalToolNames, observedToolNames }) {
  const observedToolSet = new Set(observedToolNames);
  const canonicalToolSet = new Set(canonicalToolNames);
  const missingTools = canonicalToolNames.filter((toolName) => !observedToolSet.has(toolName));
  const extraTools = observedToolNames.filter((toolName) => !canonicalToolSet.has(toolName));
  const outcome = missingTools.length === 0 && extraTools.length === 0 ? "match" : "mismatch";
  const tags = { surface: "disk" };
  mcpDiscoveryFreshnessCheck.increment(ctx, 1, {
    ...tags,
    outcome
  });
  mcpDiscoveryFreshnessMissingTools.histogram(ctx, missingTools.length, tags);
  mcpDiscoveryFreshnessExtraTools.histogram(ctx, extraTools.length, tags);
  mcpDiscoveryFreshnessSymmetricDifference.histogram(ctx, missingTools.length + extraTools.length, tags);
  if (outcome === "mismatch") {
    logger14.warn(ctx, "mcp_disk_discovery_freshness_mismatch", {
      server_identifier: serverIdentifier,
      missing_tool_count: missingTools.length,
      extra_tool_count: extraTools.length
    });
  }
}
async function runDiskMcpDiscoveryFreshness({ ctx, mcpStateAccessor, projectDir, sanitizedServerFolder, readDiskCatalog, state: providedState }) {
  let state = providedState;
  if (state === void 0) {
    try {
      state = await mcpStateAccessor.getState(ctx);
    } catch (err) {
      logger14.warn(ctx, "mcp_disk_state_read_failed", {
        error_type: err instanceof Error ? err.name : typeof err
      });
      return;
    }
  }
  const server = state.servers.find((candidate) => sanitizeServerName(candidate.serverIdentifier) === sanitizedServerFolder);
  if (server === void 0) {
    return;
  }
  let diskResult;
  try {
    diskResult = await readDiskCatalog(projectDir, server.serverIdentifier);
  } catch (err) {
    logger14.warn(ctx, "mcp_disk_catalog_read_failed", {
      error_type: err instanceof Error ? err.name : typeof err
    });
    return;
  }
  if (!diskResult.toolsDirExists) {
    return;
  }
  const canonicalToolNames = server.tools.map((tool) => tool.toolName).filter((toolName) => toolName.length > 0).sort((a, b2) => a.localeCompare(b2));
  emitDiskMcpDiscoveryFreshness({
    ctx,
    serverIdentifier: server.serverIdentifier,
    canonicalToolNames,
    observedToolNames: diskResult.toolNames
  });
}
function scheduleDiskMcpDiscoveryFreshnessOnMcpsPathAccess(ctx, mcpStateAccessor, filePath, readDiskCatalog = readMcpDiskCatalogToolNamesForProjectDir) {
  if (filePath === void 0 || !isMcpDirectoryPath(filePath)) {
    return;
  }
  const parsed2 = parseMcpsPath(filePath);
  if (parsed2 === void 0) {
    return;
  }
  let key;
  let serverFolderForRun;
  const isMcpsRoot = parsed2.kind === "mcps_root";
  if (parsed2.kind === "mcps_root") {
    key = `${parsed2.projectDir}\0__mcps_root__`;
    serverFolderForRun = void 0;
  } else {
    key = `${parsed2.projectDir}\0${parsed2.sanitizedServerFolder}`;
    serverFolderForRun = parsed2.sanitizedServerFolder;
  }
  const existing = diskFreshnessDebounceTimers.get(key);
  if (existing !== void 0) {
    clearTimeout(existing);
  }
  const freshnessCtx = ctx;
  const timer = setTimeout(() => {
    diskFreshnessDebounceTimers.delete(key);
    const runFreshnessCheck = async () => {
      if (isMcpsRoot) {
        const state = await mcpStateAccessor.getState(freshnessCtx);
        for (const server of state.servers) {
          const folder = sanitizeServerName(server.serverIdentifier);
          await runDiskMcpDiscoveryFreshness({
            ctx: freshnessCtx,
            mcpStateAccessor,
            projectDir: parsed2.projectDir,
            sanitizedServerFolder: folder,
            readDiskCatalog,
            state
          });
        }
        return;
      }
      if (serverFolderForRun !== void 0) {
        await runDiskMcpDiscoveryFreshness({
          ctx: freshnessCtx,
          mcpStateAccessor,
          projectDir: parsed2.projectDir,
          sanitizedServerFolder: serverFolderForRun,
          readDiskCatalog
        });
      }
    };
    void runFreshnessCheck().catch((err) => {
      logger14.warn(freshnessCtx, "mcp_disk_discovery_freshness_schedule_failed", {
        error_type: err instanceof Error ? err.name : typeof err
      });
    });
  }, DISK_MCPS_FRESHNESS_DEBOUNCE_MS);
  diskFreshnessDebounceTimers.set(key, timer);
}
var logger14, MCP_PATH_SEGMENT, DISK_MCPS_FRESHNESS_DEBOUNCE_MS, mcpDiscoveryFreshnessCheck, mcpDiscoveryFreshnessMissingTools, mcpDiscoveryFreshnessExtraTools, mcpDiscoveryFreshnessSymmetricDifference, diskFreshnessDebounceTimers;
var init_mcp_disk_freshness_on_access = __esm({
  "../packages/local-exec/dist/mcp-disk-freshness-on-access.js"() {
    "use strict";
    init_dist();
    init_dist2();
    init_mcp4();
    init_mcp_disk_catalog_read();
    logger14 = createLogger("local-exec:mcp-disk-freshness-on-access");
    MCP_PATH_SEGMENT = "/mcps/";
    DISK_MCPS_FRESHNESS_DEBOUNCE_MS = 2e3;
    mcpDiscoveryFreshnessCheck = createCounter("mcp.discovery_freshness.check", {
      description: "MCP discovery surface freshness comparison outcome against canonical live tools",
      labelNames: ["surface", "outcome"]
    });
    mcpDiscoveryFreshnessMissingTools = createHistogram("mcp.discovery_freshness.missing_tools", {
      description: "Number of tools present in canonical live state but missing from the observed discovery surface",
      labelNames: ["surface"]
    });
    mcpDiscoveryFreshnessExtraTools = createHistogram("mcp.discovery_freshness.extra_tools", {
      description: "Number of tools present on the observed discovery surface but absent from canonical live state",
      labelNames: ["surface"]
    });
    mcpDiscoveryFreshnessSymmetricDifference = createHistogram("mcp.discovery_freshness.symmetric_difference", {
      description: "Total symmetric difference between canonical live tools and the observed discovery surface",
      labelNames: ["surface"]
    });
    diskFreshnessDebounceTimers = /* @__PURE__ */ new Map();
  }
});

