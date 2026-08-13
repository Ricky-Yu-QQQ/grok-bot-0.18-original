// ../packages/cursor-config/dist/default-config-provider.js
var DEFAULT_CONFIG;
var init_default_config_provider = __esm({
  "../packages/cursor-config/dist/default-config-provider.js"() {
    "use strict";
    init_agent_pb();
    DEFAULT_CONFIG = {
      version: 1,
      editor: { vimMode: false },
      display: {
        showLineNumbers: true,
        showThinkingBlocks: false,
        showStatusIndicators: false,
        showStatusLineRunningTime: false,
        mode: "zen"
      },
      notifications: true,
      hints: true,
      modelSlashCommands: true,
      rewind: true,
      permissions: {
        allow: [
          "Shell(ls)"
          // Example MCP allowlist entries:
          // "Mcp(*:*)" - allows all MCP tools from all servers
          // "Mcp(server-name:*)" - allows all tools from server-name
          // "Mcp(*:tool-name)" - allows tool-name from any server
          // "Mcp(server-name:tool-name)" - allows specific tool from specific server
        ],
        deny: []
      },
      hasChangedDefaultModel: false,
      exploreSubagentModel: "default",
      model: new ModelDetails2({
        modelId: "gpt-5",
        displayModelId: "gpt-5",
        displayName: "GPT-5",
        displayNameShort: "GPT-5",
        aliases: ["gpt-5"]
      }),
      network: {
        useHttp1ForAgent: false
      },
      approvalMode: "allowlist",
      autoAcceptWebSearch: false,
      sandbox: { mode: "disabled", networkAccess: "user_config_with_defaults" },
      attribution: {
        attributeCommitsToAgent: true,
        attributePRsToAgent: true
      }
    };
  }
});

