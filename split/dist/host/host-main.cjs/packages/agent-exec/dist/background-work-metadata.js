// ../packages/agent-exec/dist/background-work-metadata.js
function decodeBackgroundWorkMetadata(metadata) {
  const decoded = {};
  const title = metadata === null || metadata === void 0 ? void 0 : metadata.title;
  if (typeof title === "string" && title.trim().length > 0) {
    decoded.title = title;
  }
  const cwd = metadata === null || metadata === void 0 ? void 0 : metadata.cwd;
  if (typeof cwd === "string" && cwd.trim().length > 0) {
    decoded.cwd = cwd;
  }
  const rawStart = metadata === null || metadata === void 0 ? void 0 : metadata.startTimeMs;
  if (typeof rawStart === "string" && rawStart.length > 0) {
    const parsed = Number(rawStart);
    if (Number.isFinite(parsed) && parsed > 0) {
      decoded.startTimeMs = Math.floor(parsed);
    }
  }
  return decoded;
}
var init_background_work_metadata = __esm({
  "../packages/agent-exec/dist/background-work-metadata.js"() {
    "use strict";
  }
});

