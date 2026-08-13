// ../packages/local-exec/dist/ripwalk-cache.js
function getRipwalkCacheTtlMs(env = process.env) {
  if (ripwalkCacheTtlOverrideMs !== void 0) {
    return ripwalkCacheTtlOverrideMs;
  }
  const raw = env[RIPWALK_CACHE_TTL_ENV_VAR]?.trim();
  if (raw !== void 0 && raw !== "") {
    const parsed = Number(raw);
    if (Number.isFinite(parsed) && parsed > 0) {
      return parsed;
    }
  }
  return DEFAULT_RIPWALK_CACHE_TTL_MS;
}
function getAbortPromise(signal) {
  return new Promise((resolve30) => {
    if (signal.aborted) {
      resolve30("aborted");
      return;
    }
    signal.addEventListener("abort", () => resolve30("aborted"), {
      once: true
    });
  });
}
function getRipwalkCacheKey({ root, searchPaths = [], includeGlobs = [], excludeGlobs = [], caseSensitive = false, cursorIgnoreFiles = [], sandboxPolicy = { type: "insecure_none" }, noIgnoreVcs = false, followSymlinks = false }) {
  return JSON.stringify({
    root,
    searchPaths,
    includeGlobs,
    excludeGlobs,
    caseSensitive,
    cursorIgnoreFiles,
    sandboxPolicy,
    noIgnoreVcs,
    followSymlinks
  });
}
var DEFAULT_RIPWALK_CACHE_TTL_MS, RIPWALK_CACHE_TTL_ENV_VAR, ripwalkCacheTtlOverrideMs, RipwalkTtlCache;
var init_ripwalk_cache = __esm({
  "../packages/local-exec/dist/ripwalk-cache.js"() {
    "use strict";
    init_dist7();
    init_ripgrep_stream();
    DEFAULT_RIPWALK_CACHE_TTL_MS = 2e4;
    RIPWALK_CACHE_TTL_ENV_VAR = "CURSOR_RIPWALK_CACHE_TTL_MS";
    RipwalkTtlCache = class {
      constructor(ttlMs = () => getRipwalkCacheTtlMs()) {
        this.cache = new TTLCache({ ttlMs });
      }
      clear() {
        this.cache.clear();
      }
      delete(options2) {
        this.cache.delete(getRipwalkCacheKey(options2));
      }
      walk(ctx, options2) {
        const cacheKey2 = getRipwalkCacheKey(options2);
        let abortResolved = false;
        let didTimeoutResolved = false;
        let resolveDidTimeout;
        const didTimeout = new Promise((resolve30) => {
          resolveDidTimeout = resolve30;
        });
        const resolveDidTimeoutOnce = (value) => {
          if (didTimeoutResolved) {
            return;
          }
          didTimeoutResolved = true;
          resolveDidTimeout(value);
        };
        const abortPromise = getAbortPromise(ctx.signal);
        const streamLines = async function* () {
          const cachedEntry = this.cache.get(cacheKey2);
          if (cachedEntry !== void 0) {
            const cachedResult = await Promise.race([
              cachedEntry.linesPromise.then((lines2) => ({ type: "lines", lines: lines2 }), (error4) => ({ type: "error", error: error4 })),
              abortPromise.then(() => ({ type: "aborted" }))
            ]);
            if (cachedResult.type === "aborted") {
              abortResolved = true;
              resolveDidTimeoutOnce(true);
              return;
            }
            if (cachedResult.type === "lines") {
              resolveDidTimeoutOnce(false);
              yield* cachedResult.lines;
              return;
            }
            if (this.cache.get(cacheKey2) === cachedEntry) {
              this.cache.delete(cacheKey2);
            }
          }
          let resolveCachedLines;
          let rejectCachedLines;
          const newEntry = {
            linesPromise: new Promise((resolve30, reject2) => {
              resolveCachedLines = resolve30;
              rejectCachedLines = reject2;
            })
          };
          newEntry.linesPromise.catch(() => {
          });
          this.cache.set(cacheKey2, newEntry);
          const collectedLines = [];
          let shouldCacheCollectedLines = false;
          let cacheFailureReason;
          try {
            const innerWalk = ripwalk(ctx, options2);
            for await (const line of innerWalk.lines) {
              collectedLines.push(line);
              yield line;
            }
            if (await innerWalk.didTimeout) {
              abortResolved = true;
              cacheFailureReason = new Error("Ripwalk aborted before cacheable result was available");
              resolveDidTimeoutOnce(true);
              return;
            }
            shouldCacheCollectedLines = true;
          } catch (error4) {
            cacheFailureReason = error4;
            throw error4;
          } finally {
            if (shouldCacheCollectedLines) {
              resolveCachedLines?.(collectedLines);
            } else {
              if (this.cache.get(cacheKey2) === newEntry) {
                this.cache.delete(cacheKey2);
              }
              rejectCachedLines?.(cacheFailureReason ?? new Error("Ripwalk terminated before cacheable result was available"));
            }
            if (!abortResolved) {
              resolveDidTimeoutOnce(false);
            }
          }
        }.bind(this);
        return {
          lines: streamLines(),
          didTimeout
        };
      }
    };
  }
});

