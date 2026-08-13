// ../packages/local-exec/dist/services/permissions-service.js
init_dist();
init_dist4();
var logger22 = createLogger("permissions-service");
var mcpAllowlistCheckResult = createCounter("local_exec.permissions.mcp_allowlist_check.result", {
  description: "Result of MCP allowlist checks at user and team levels per tool call.",
  labelNames: ["allowlist_scope", "outcome"]
});

