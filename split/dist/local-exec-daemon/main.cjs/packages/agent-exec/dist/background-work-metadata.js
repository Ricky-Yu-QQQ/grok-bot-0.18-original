// ../packages/agent-exec/dist/background-work-metadata.js
function encodeBackgroundWorkMetadata(metadata) {
  const encoded = {};
  if (typeof metadata.title === "string" && metadata.title.trim().length > 0) {
    encoded.title = metadata.title;
  }
  if (typeof metadata.cwd === "string" && metadata.cwd.trim().length > 0) {
    encoded.cwd = metadata.cwd;
  }
  if (typeof metadata.startTimeMs === "number" && Number.isFinite(metadata.startTimeMs) && metadata.startTimeMs > 0) {
    encoded.startTimeMs = String(Math.floor(metadata.startTimeMs));
  }
  return Object.keys(encoded).length > 0 ? encoded : void 0;
}

