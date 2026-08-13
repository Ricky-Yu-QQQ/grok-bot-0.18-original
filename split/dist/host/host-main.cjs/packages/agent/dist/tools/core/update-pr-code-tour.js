// ../packages/agent/dist/tools/core/update-pr-code-tour.js
init_dist9();
init_zod();
var parametersSchema23 = external_exports.object({
  feedback: external_exports.string().describe("Natural-language instructions from the user for regenerating the PR code tour, such as 'make it shorter' or 'focus on review risks'.")
});

