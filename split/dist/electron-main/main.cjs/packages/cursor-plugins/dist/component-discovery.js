// ../packages/cursor-plugins/dist/component-discovery.js
var MARKDOWN_EXTENSIONS, COMMAND_EXTRA_EXTENSIONS, COMMAND_EXTENSIONS;
var init_component_discovery = __esm({
  "../packages/cursor-plugins/dist/component-discovery.js"() {
    "use strict";
    init_js_yaml();
    init_manifest_parser();
    init_mcp_parser();
    init_mcp_placeholder_variables();
    MARKDOWN_EXTENSIONS = [".md", ".mdc", ".markdown"];
    COMMAND_EXTRA_EXTENSIONS = [".txt"];
    COMMAND_EXTENSIONS = [
      ...MARKDOWN_EXTENSIONS,
      ...COMMAND_EXTRA_EXTENSIONS
    ];
  }
});

