// ../packages/cursor-plugins/dist/types.js
var noopPluginMetricsLogger, mcpServerConfigSchema, mcpConfigSchema;
var init_types6 = __esm({
  "../packages/cursor-plugins/dist/types.js"() {
    "use strict";
    init_zod();
    noopPluginMetricsLogger = {
      log: () => {
      },
      increment: () => {
      },
      distribution: () => {
      },
      captureException: () => {
      }
    };
    mcpServerConfigSchema = external_exports.object({
      command: external_exports.string().optional(),
      args: external_exports.array(external_exports.string()).optional(),
      env: external_exports.record(external_exports.string(), external_exports.string()).optional(),
      url: external_exports.string().optional(),
      headers: external_exports.record(external_exports.string(), external_exports.string()).optional(),
      cwd: external_exports.string().optional(),
      /** Path to .env file to load environment variables from (stdio servers). */
      envFile: external_exports.string().optional(),
      /** Static OAuth client credentials for remote servers. */
      auth: external_exports.object({
        CLIENT_ID: external_exports.string(),
        CLIENT_SECRET: external_exports.string().optional(),
        scopes: external_exports.array(external_exports.string()).optional()
      }).optional(),
      /** Restrict which tools are exposed. If set, unlisted tools are disabled. */
      enabledTools: external_exports.array(external_exports.string()).optional()
    });
    mcpConfigSchema = external_exports.object({
      mcpServers: external_exports.record(external_exports.string(), mcpServerConfigSchema).optional()
    });
  }
});

