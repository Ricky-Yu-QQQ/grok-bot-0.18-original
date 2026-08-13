// ../packages/utils/dist/path-matchers.js
function splitPath(path13) {
  return path13.split(/[/\\]/).filter((c) => c);
}
function matchProjectSubdir(path13, targetDir) {
  const parts = splitPath(path13);
  for (let i = 0; i < parts.length - 2; i++) {
    if (parts[i] === ".cursor" && parts[i + 1] === "projects" && parts[i + 3] === targetDir) {
      return {
        workspaceId: parts[i + 2],
        remainingPath: parts.slice(i + 4)
      };
    }
  }
  return null;
}
function isCursorTerminalsDirectory(path13) {
  const match3 = matchProjectSubdir(path13, "terminals");
  return match3 !== null && match3.remainingPath.length === 0;
}
function isAgentToolOutputFile(filePath) {
  const match3 = matchProjectSubdir(filePath, "agent-tools");
  return match3 !== null && match3.remainingPath.length === 1 && match3.remainingPath[0].endsWith(".txt");
}
function isTerminalFilePath(filePath) {
  return extractTerminalId(filePath) !== null;
}
function extractTerminalId(filePath) {
  const match3 = matchProjectSubdir(filePath, "terminals");
  if (!match3 || match3.remainingPath.length !== 1) {
    return null;
  }
  const fileName = match3.remainingPath[0];
  const fileMatch = /^(\d+)\.txt$/.exec(fileName);
  if (!fileMatch)
    return null;
  const id = Number.parseInt(fileMatch[1], 10);
  if (Number.isNaN(id))
    return null;
  return { id };
}
function sanitizeFilename(name) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_");
}
var init_path_matchers = __esm({
  "../packages/utils/dist/path-matchers.js"() {
    "use strict";
  }
});

