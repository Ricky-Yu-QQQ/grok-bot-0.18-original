// ../packages/cursor-plugins/dist/backend-marketplace-client.js
var import_node_util4, log, MAX_UNCOMPRESSED_EXTRACT_BYTES, MAX_RELEASE_ASSET_BYTES;
var init_backend_marketplace_client = __esm({
  "../packages/cursor-plugins/dist/backend-marketplace-client.js"() {
    "use strict";
    import_node_util4 = require("node:util");
    init_index_min();
    init_cloud_manifest();
    init_git_remote_ref_resolve();
    init_git_sparse_clone();
    init_git_subprocess_env();
    init_git_url_parsing();
    init_inline_plugin_synthesizer();
    init_manifest_parser();
    init_marketplace_cache();
    init_types6();
    init_validate_subpath();
    log = (0, import_node_util4.debuglog)("cursor-plugins");
    MAX_UNCOMPRESSED_EXTRACT_BYTES = 500 * 1024 * 1024;
    MAX_RELEASE_ASSET_BYTES = 100 * 1024 * 1024;
  }
});

