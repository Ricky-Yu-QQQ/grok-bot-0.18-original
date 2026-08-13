// ../packages/git-core/dist/diagnostics.js
var GIT_DIAGNOSTICS_PREFIX = " [git: ";
var GIT_DIAGNOSTICS_RE = / \[git: ([^\]]*)\]/;
var GIT_STDERR_LOG_CAP = 2048;
function capStderr(stderr) {
  if (stderr.length <= GIT_STDERR_LOG_CAP) {
    return stderr;
  }
  return `${stderr.slice(0, GIT_STDERR_LOG_CAP)}\u2026 [truncated to ${GIT_STDERR_LOG_CAP} chars]`;
}
function appendGitDiagnostics(message, error4, options) {
  if (typeof error4 !== "object" || error4 === null) {
    return message;
  }
  if (GIT_DIAGNOSTICS_RE.test(message)) {
    return message;
  }
  const gitError = error4;
  const parts = [];
  if (typeof gitError.gitErrorCode === "string" && gitError.gitErrorCode.length > 0) {
    parts.push(`gitErrorCode=${gitError.gitErrorCode}`);
  }
  if (typeof gitError.exitCode === "number" && Number.isFinite(gitError.exitCode)) {
    parts.push(`exitCode=${gitError.exitCode}`);
  }
  if (parts.length === 0) {
    return message;
  }
  let annotated = `${message}${GIT_DIAGNOSTICS_PREFIX}${parts.join(" ")}]`;
  if ((options === null || options === void 0 ? void 0 : options.includeStderr) === true && typeof gitError.stderr === "string" && gitError.stderr.length > 0) {
    annotated += `
--- git stderr ---
${capStderr(redactHttpUrlUserinfo(gitError.stderr))}`;
  }
  return annotated;
}

