// ../packages/local-exec/dist/services/permissions-service.js
var logger28, mcpAllowlistCheckResult;
var init_permissions_service = __esm({
  "../packages/local-exec/dist/services/permissions-service.js"() {
    "use strict";
    init_dist12();
    init_dist6();
    init_dist8();
    init_dist13();
    init_common2();
    init_internal_paths();
    init_pending_decision_provider();
    init_permissions_path();
    init_admin_command_denylist();
    init_ignore_service();
    logger28 = createLogger("permissions-service");
    mcpAllowlistCheckResult = createCounter("local_exec.permissions.mcp_allowlist_check.result", {
      description: "Result of MCP allowlist checks at user and team levels per tool call.",
      labelNames: ["allowlist_scope", "outcome"]
    });
  }
});

