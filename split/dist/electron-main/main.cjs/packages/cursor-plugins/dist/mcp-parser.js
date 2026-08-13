// ../packages/cursor-plugins/dist/mcp-parser.js
var MCP_NON_SERVER_METADATA_KEYS, NON_SERVER_METADATA_KEY_SET;
var init_mcp_parser = __esm({
  "../packages/cursor-plugins/dist/mcp-parser.js"() {
    "use strict";
    init_main();
    init_env_expansion();
    init_manifest_parser();
    init_plugin_variables();
    init_schema_version();
    init_types6();
    MCP_NON_SERVER_METADATA_KEYS = [
      "author",
      "owner",
      "source",
      "metadata"
    ];
    NON_SERVER_METADATA_KEY_SET = new Set(MCP_NON_SERVER_METADATA_KEYS.map((key) => key.toLowerCase()));
  }
});

