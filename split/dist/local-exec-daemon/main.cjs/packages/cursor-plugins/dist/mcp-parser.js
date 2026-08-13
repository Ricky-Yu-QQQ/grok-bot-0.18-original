// ../packages/cursor-plugins/dist/mcp-parser.js
var MCP_NON_SERVER_METADATA_KEYS = [
  "author",
  "owner",
  "source",
  "metadata"
];
var NON_SERVER_METADATA_KEY_SET = new Set(MCP_NON_SERVER_METADATA_KEYS.map((key) => key.toLowerCase()));

