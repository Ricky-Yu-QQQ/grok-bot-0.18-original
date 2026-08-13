// ../packages/agent/dist/tools/bugbot/ls/ls-bugbot.js
init_dist12();
init_dist9();
init_zod();
var parametersSchema3 = external_exports.object({
  target_directory: external_exports.string().describe('The repository-relative path of the directory to list (e.g. "src/components"). Use "." or "" for the repository root.')
});

