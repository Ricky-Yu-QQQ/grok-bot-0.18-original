// ../packages/utils/dist/find-executable.js
function statSyncNoException(file2) {
  try {
    return sfs.statSync(
      /* turbopackIgnore: true */
      file2
    );
  } catch (_a4) {
    return null;
  }
}
function runDownPath(exe, pathMustMatch) {
  if (exe.match(/[\\/]/)) {
    return exe;
  }
  const cacheKey = pathMustMatch ? `${exe}\0${pathMustMatch.source}\0${pathMustMatch.flags}` : exe;
  const cached3 = runDownPathCache.get(cacheKey);
  if (cached3 !== void 0) {
    return cached3;
  }
  const target = path.join(
    /* turbopackIgnore: true */
    ".",
    exe
  );
  if (statSyncNoException(target)) {
    runDownPathCache.set(cacheKey, target);
    return target;
  }
  const haystack = process.env.PATH.split(isWindows ? ";" : ":");
  for (const p2 of haystack) {
    const needle = path.join(
      /* turbopackIgnore: true */
      p2,
      exe
    );
    if (statSyncNoException(needle) && (!pathMustMatch || pathMustMatch.test(needle))) {
      runDownPathCache.set(cacheKey, needle);
      return needle;
    }
  }
  runDownPathCache.set(cacheKey, exe);
  return exe;
}
function findActualExecutable(exe, args, pathMustMatch) {
  if (process.platform !== "win32") {
    return { cmd: runDownPath(exe), args };
  }
  if (!sfs.existsSync(
    /* turbopackIgnore: true */
    exe
  )) {
    const possibleExts = [".exe", ".bat", ".cmd", ".ps1"];
    const exeLower = exe.toLowerCase();
    if (possibleExts.some((ext3) => exeLower.endsWith(ext3))) {
      const resolvedPath = runDownPath(exe, pathMustMatch);
      if (sfs.existsSync(
        /* turbopackIgnore: true */
        resolvedPath
      )) {
        return findActualExecutable(resolvedPath, args, pathMustMatch);
      }
    }
    for (const ext3 of possibleExts) {
      const possibleFullPath = runDownPath(`${exe}${ext3}`, pathMustMatch);
      if (sfs.existsSync(
        /* turbopackIgnore: true */
        possibleFullPath
      )) {
        return findActualExecutable(possibleFullPath, args, pathMustMatch);
      }
    }
  }
  if (exe.match(/\.ps1$/i)) {
    const cmd = path.join(
      /* turbopackIgnore: true */
      process.env.SYSTEMROOT,
      "System32",
      "WindowsPowerShell",
      "v1.0",
      "PowerShell.exe"
    );
    const psargs = [
      "-ExecutionPolicy",
      "Unrestricted",
      "-NoLogo",
      "-NonInteractive",
      "-File",
      exe
    ];
    return { cmd, args: psargs.concat(args) };
  }
  if (exe.match(/\.(bat|cmd)$/i)) {
    const cmd = path.join(
      /* turbopackIgnore: true */
      process.env.SYSTEMROOT,
      "System32",
      "cmd.exe"
    );
    const cmdArgs = ["/C", exe, ...args];
    return { cmd, args: cmdArgs };
  }
  if (exe.match(/\.(js)$/i)) {
    const cmd = process.execPath;
    const nodeArgs = [exe];
    return { cmd, args: nodeArgs.concat(args) };
  }
  return { cmd: exe, args };
}
var sfs, path, isWindows, runDownPathCache;
var init_find_executable = __esm({
  "../packages/utils/dist/find-executable.js"() {
    "use strict";
    sfs = __toESM(require("node:fs"), 1);
    path = __toESM(require("node:path"), 1);
    init_lru_cache();
    isWindows = typeof process !== "undefined" && process.platform === "win32";
    runDownPathCache = new LRUCache({ max: 512 });
  }
});

