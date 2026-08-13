// ../packages/utils/dist/oom-score-adj.js
function resetChildOomScoreAdj(pid) {
  if (process.platform !== "linux" || pid === void 0 || pid <= 0) {
    return;
  }
  try {
    (0, import_node_fs3.writeFileSync)(`/proc/${pid}/oom_score_adj`, "0");
  } catch (_a4) {
  }
}
var import_node_fs3;
var init_oom_score_adj = __esm({
  "../packages/utils/dist/oom-score-adj.js"() {
    "use strict";
    import_node_fs3 = require("node:fs");
  }
});

