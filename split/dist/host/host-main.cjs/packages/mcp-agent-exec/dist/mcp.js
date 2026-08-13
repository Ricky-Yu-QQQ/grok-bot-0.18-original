// ../packages/mcp-agent-exec/dist/mcp.js
function isMcpToolNotFoundError(error4) {
  if (error4 instanceof McpToolNotFoundError) {
    return true;
  }
  if (!(error4 instanceof Error) || error4.name !== "McpToolNotFoundError") {
    return false;
  }
  const candidate = error4;
  return typeof candidate.toolName === "string" && Array.isArray(candidate.availableTools);
}
var McpToolNotFoundError;
var init_mcp3 = __esm({
  "../packages/mcp-agent-exec/dist/mcp.js"() {
    "use strict";
    init_dist16();
    init_auth5();
    init_client3();
    init_sse();
    init_stdio2();
    init_streamableHttp();
    init_types10();
    init_stdio_stderr();
    McpToolNotFoundError = class extends Error {
      constructor(toolName, availableTools) {
        super(`Tool ${toolName} not found, available tools: ${availableTools.join(", ")}`);
        this.toolName = toolName;
        this.availableTools = availableTools;
        this.name = "McpToolNotFoundError";
      }
    };
  }
});

