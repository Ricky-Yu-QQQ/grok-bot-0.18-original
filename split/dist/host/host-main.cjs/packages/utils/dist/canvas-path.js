// ../packages/utils/dist/canvas-path.js
function normalizeCanvasPath(path29) {
  const segments = [];
  for (const segment of path29.replace(/\\/g, "/").split("/")) {
    if (segment === "" || segment === ".") {
      continue;
    }
    if (segment === "..") {
      segments.pop();
      continue;
    }
    segments.push(segment);
  }
  return segments.join("/");
}
function isManagedCanvasPath(path29) {
  return MANAGED_CANVAS_REGEX.test(normalizeCanvasPath(path29));
}
var MANAGED_CANVAS_REGEX;
var init_canvas_path = __esm({
  "../packages/utils/dist/canvas-path.js"() {
    "use strict";
    MANAGED_CANVAS_REGEX = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
  }
});

