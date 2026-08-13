// ../packages/agent/dist/tools/bugbot/grep/grep-bugbot.js
init_dist12();
init_dist9();
init_dist6();
init_zod();
var logger72 = createLogger("tools/grep-bugbot");
var parametersSchema2 = external_exports.object({
  pattern: external_exports.string().describe("The regular expression pattern to search for in file contents"),
  path: external_exports.string().optional().describe("File or directory to search in. Defaults to repository root.")
});

