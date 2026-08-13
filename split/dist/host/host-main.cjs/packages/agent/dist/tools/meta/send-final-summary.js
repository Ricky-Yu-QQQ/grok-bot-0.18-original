// ../packages/agent/dist/tools/meta/send-final-summary.js
init_dist9();
init_zod();
var parametersSchema24 = external_exports.object({
  final_summary: external_exports.string().trim().min(1).describe("Brief final summary of the work you have performed. When helpful, include illustrative examples of completed work.")
});

