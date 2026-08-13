// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@modelcontextprotocol+sdk@1.25.1_patch_hash=09ddafc9053ad92a2da409aa9fafaaf83fd21f6a2f2_26ddfc56a00a9ba7dad655c7c0c8029d/node_modules/@modelcontextprotocol/sdk/dist/esm/client/stdio.js
var import_cross_spawn, import_node_process, DEFAULT_INHERITED_ENV_VARS;
var init_stdio2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@modelcontextprotocol+sdk@1.25.1_patch_hash=09ddafc9053ad92a2da409aa9fafaaf83fd21f6a2f2_26ddfc56a00a9ba7dad655c7c0c8029d/node_modules/@modelcontextprotocol/sdk/dist/esm/client/stdio.js"() {
    import_cross_spawn = __toESM(require_cross_spawn(), 1);
    import_node_process = __toESM(require("node:process"), 1);
    init_stdio();
    DEFAULT_INHERITED_ENV_VARS = import_node_process.default.platform === "win32" ? [
      "APPDATA",
      "HOMEDRIVE",
      "HOMEPATH",
      "LOCALAPPDATA",
      "PATH",
      "PROCESSOR_ARCHITECTURE",
      "SYSTEMDRIVE",
      "SYSTEMROOT",
      "TEMP",
      "USERNAME",
      "USERPROFILE",
      "PROGRAMFILES"
    ] : (
      /* list inspired by the default env inheritance of sudo */
      ["HOME", "LOGNAME", "PATH", "SHELL", "TERM", "USER"]
    );
  }
});

