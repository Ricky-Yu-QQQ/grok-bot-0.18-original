// ../packages/local-exec/dist/services/common.js
async function findGitRoot(ctx, gitExecutor, startPath) {
  try {
    const result = await gitExecutor.exec(ctx, startPath, ["rev-parse", "--show-toplevel"], { caller: "findGitRoot" });
    return result.stdout.trim();
  } catch {
    return null;
  }
}
async function getGitRemoteUrl(ctx, gitExecutor, gitRoot) {
  try {
    const result = await gitExecutor.exec(ctx, gitRoot, ["config", "--get", "remote.origin.url"], { caller: "getGitRemoteUrl" });
    return result.stdout.trim();
  } catch {
    return void 0;
  }
}
function toHostPath(rawUrl) {
  let url3 = rawUrl.trim();
  if (url3.startsWith("git@")) {
    url3 = `https://${url3.slice("git@".length).replace(":", "/")}`;
  }
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(url3) && !/^https?:\/\//i.test(url3)) {
    url3 = url3.replace(/^[a-z][a-z0-9+.-]*:\/\//i, "https://");
  }
  if (!/^https?:\/\//i.test(url3)) {
    url3 = `https://${url3}`;
  }
  try {
    const parsed2 = new URL(url3);
    const pathname = parsed2.pathname.replace(/\/+$/, "").replace(/\.git$/i, "").replace(/\/+$/, "");
    return parsed2.hostname + pathname;
  } catch {
    url3 = url3.replace(/^https?:\/\//i, "");
    url3 = url3.replace(/[?#].*$/, "");
    url3 = url3.replace(/\/+$/, "");
    url3 = url3.replace(/\.git$/i, "");
    url3 = url3.replace(/\/+$/, "");
    return url3;
  }
}
var DEFAULT_GLOB_IGNORE_DIRS;
var init_common3 = __esm({
  "../packages/local-exec/dist/services/common.js"() {
    "use strict";
    DEFAULT_GLOB_IGNORE_DIRS = [
      "**/node_modules/**",
      "**/.git/**",
      "**/.turbo/**",
      "**/.next/**",
      "**/.cache/**",
      "**/.pnpm/**",
      "**/.yarn/**",
      "**/dist/**",
      "**/build/**",
      "**/out/**",
      "**/target/**",
      "**/.vscode/**",
      "**/.idea/**",
      "**/venv/**",
      "**/__pycache__/**",
      "**/logs/**",
      "**/tmp/**",
      "**/temp/**"
    ];
  }
});

