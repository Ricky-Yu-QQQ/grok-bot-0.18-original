// ../packages/cursor-config/dist/project-permissions-file-provider.js
function filterStrings(value) {
  if (!Array.isArray(value)) {
    return void 0;
  }
  return value.filter((entry) => typeof entry === "string");
}
function parsePermissionsAutoRunConfig(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    return void 0;
  }
  const autoRun = value;
  return {
    allowInstructions: filterStrings(autoRun.allow_instructions),
    blockInstructions: filterStrings(autoRun.block_instructions)
  };
}
function parseProjectPermissionsFileConfig(raw) {
  var _a21;
  const errors = [];
  const parsed = parse5(raw, errors, {
    allowTrailingComma: true
  });
  if (errors.length > 0) {
    return void 0;
  }
  if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
    return void 0;
  }
  const config3 = parsed;
  const autoRunConfig = (_a21 = config3.autoReview) !== null && _a21 !== void 0 ? _a21 : config3.autoRun;
  return {
    autoRun: parsePermissionsAutoRunConfig(autoRunConfig)
  };
}
var init_project_permissions_file_provider = __esm({
  "../packages/cursor-config/dist/project-permissions-file-provider.js"() {
    "use strict";
    init_dist19();
    init_main();
  }
});

