// ../packages/local-exec/dist/mcp-tool-annotations.js
var MAX_TOOL_ANNOTATION_TITLE_LENGTH = 256;
function toolAnnotationsJsonField(annotations) {
  if (annotations === void 0) {
    return {};
  }
  const bounded = {};
  if (typeof annotations.title === "string" && annotations.title.length > 0) {
    bounded.title = annotations.title.slice(0, MAX_TOOL_ANNOTATION_TITLE_LENGTH);
  }
  for (const key of [
    "readOnlyHint",
    "destructiveHint",
    "idempotentHint",
    "openWorldHint"
  ]) {
    if (typeof annotations[key] === "boolean") {
      bounded[key] = annotations[key];
    }
  }
  if (Object.keys(bounded).length === 0) {
    return {};
  }
  return { annotationsJson: JSON.stringify(bounded) };
}

