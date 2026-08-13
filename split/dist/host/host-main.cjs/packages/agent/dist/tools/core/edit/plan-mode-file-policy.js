// ../packages/agent/dist/tools/core/edit/plan-mode-file-policy.js
var MARKDOWN_SUFFIXES = [
  ".md",
  ".markdown",
  ".mdown",
  ".mkd",
  ".mkdn",
  ".mdx"
];
var MANAGED_CANVAS_REGEX2 = /(?:^|\/)\.cursor\/projects\/[^/]+\/canvases\/[^/]+\.canvas\.tsx$/i;
function isMarkdownEditPath(path29) {
  const normalizedPath = path29.trim().toLowerCase();
  return MARKDOWN_SUFFIXES.some((suffix) => normalizedPath.endsWith(suffix));
}
function isManagedCanvasEditPath(path29) {
  return MANAGED_CANVAS_REGEX2.test(path29.trim().replace(/\\/g, "/"));
}
function isPlanModeAllowedEditPath(path29) {
  return isMarkdownEditPath(path29) || isManagedCanvasEditPath(path29);
}

