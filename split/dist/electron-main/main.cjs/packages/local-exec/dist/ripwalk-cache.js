// ../packages/local-exec/dist/ripwalk-cache.js
function getRipwalkCacheTtlMs(env = process.env) {
  if (ripwalkCacheTtlOverrideMs !== void 0) {
    return ripwalkCacheTtlOverrideMs;
  }
  const raw = env[RIPWALK_CACHE_TTL_ENV_VAR]?.trim();
  if (raw !== void 0 && raw !== "") {
    const parsed2 = Number(raw);
    if (Number.isFinite(parsed2) && parsed2 > 0) {
      return parsed2;
    }
  }
  return DEFAULT_RIPWALK_CACHE_TTL_MS;
}
function getAbortPromise(signal) {
  return new Promise((resolve14) => {
    if (signal.aborted) {
      resolve14("aborted");
      return;
    }
    signal.addEventListener("abort", () => resolve14("aborted"), {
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
    init_dist3();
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
      delete(options) {
        this.cache.delete(getRipwalkCacheKey(options));
      }
      walk(ctx, options) {
        const cacheKey = getRipwalkCacheKey(options);
        let abortResolved = false;
        let didTimeoutResolved = false;
        let resolveDidTimeout;
        const didTimeout = new Promise((resolve14) => {
          resolveDidTimeout = resolve14;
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
          const cachedEntry = this.cache.get(cacheKey);
          if (cachedEntry !== void 0) {
            const cachedResult = await Promise.race([
              cachedEntry.linesPromise.then((lines2) => ({ type: "lines", lines: lines2 }), (error6) => ({ type: "error", error: error6 })),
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
            if (this.cache.get(cacheKey) === cachedEntry) {
              this.cache.delete(cacheKey);
            }
          }
          let resolveCachedLines;
          let rejectCachedLines;
          const newEntry = {
            linesPromise: new Promise((resolve14, reject3) => {
              resolveCachedLines = resolve14;
              rejectCachedLines = reject3;
            })
          };
          newEntry.linesPromise.catch(() => {
          });
          this.cache.set(cacheKey, newEntry);
          const collectedLines = [];
          let shouldCacheCollectedLines = false;
          let cacheFailureReason;
          try {
            const innerWalk = ripwalk(ctx, options);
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
          } catch (error6) {
            cacheFailureReason = error6;
            throw error6;
          } finally {
            if (shouldCacheCollectedLines) {
              resolveCachedLines?.(collectedLines);
            } else {
              if (this.cache.get(cacheKey) === newEntry) {
                this.cache.delete(cacheKey);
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

