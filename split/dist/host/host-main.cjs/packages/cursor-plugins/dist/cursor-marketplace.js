// ../packages/cursor-plugins/dist/cursor-marketplace.js
function sanitizePluginCacheMarketplaceSlug(raw) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_");
}
function sanitizePluginCachePluginId(raw) {
  return raw.replace(/[^a-zA-Z0-9_-]/g, "_");
}
function sanitizePluginCacheVersion(raw) {
  return sanitizeFilename(raw);
}
function getPluginCachePath(cacheRoot, marketplaceSlug, pluginId, version4) {
  const parts = [cacheRoot, marketplaceSlug, pluginId];
  if (version4 !== void 0) {
    parts.push(version4);
  }
  return (0, import_node_path15.join)(...parts);
}
function getPluginInstallCachePath(cacheRoot, args) {
  return getPluginCachePath(cacheRoot, sanitizePluginCacheMarketplaceSlug(args.marketplaceSlug), sanitizePluginCachePluginId(args.pluginId), args.version !== void 0 ? sanitizePluginCacheVersion(args.version) : void 0);
}
var import_promises5, import_node_path15, import_node_stream3, import_promises6, import_node_zlib, __awaiter27, PLUGINS_CACHE_ROOT, PLUGIN_CACHE_SENTINEL, DefaultPluginCacheManager;
var init_cursor_marketplace = __esm({
  "../packages/cursor-plugins/dist/cursor-marketplace.js"() {
    "use strict";
    import_promises5 = require("node:fs/promises");
    import_node_path15 = require("node:path");
    import_node_stream3 = require("node:stream");
    import_promises6 = require("node:stream/promises");
    import_node_zlib = require("node:zlib");
    init_dist7();
    init_index_min();
    __awaiter27 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve30) {
          resolve30(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject2(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject2(e);
          }
        }
        function step(result) {
          result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    PLUGINS_CACHE_ROOT = "plugins/cache";
    PLUGIN_CACHE_SENTINEL = ".cache-complete";
    DefaultPluginCacheManager = class {
      /**
       * Create a new cache manager.
       * @param userHomeDir - User's home directory (defaults to process.env.HOME)
       */
      constructor(userHomeDir, options2) {
        var _a21, _b2;
        const home = (_a21 = userHomeDir !== null && userHomeDir !== void 0 ? userHomeDir : process.env.HOME) !== null && _a21 !== void 0 ? _a21 : "";
        this.cacheRoot = (_b2 = options2 === null || options2 === void 0 ? void 0 : options2.cacheRoot) !== null && _b2 !== void 0 ? _b2 : (0, import_node_path15.join)(home, ".cursor", PLUGINS_CACHE_ROOT);
      }
      getCacheDir(args) {
        return getPluginInstallCachePath(this.cacheRoot, args);
      }
      isCached(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const cacheDir = this.getCacheDir(args);
          try {
            const sentinelPath = (0, import_node_path15.join)(cacheDir, PLUGIN_CACHE_SENTINEL);
            const stats = yield (0, import_promises5.stat)(sentinelPath);
            return stats.isFile();
          } catch (_a21) {
            return false;
          }
        });
      }
      extractToCache(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const cacheDir = this.getCacheDir(args);
          yield (0, import_promises5.mkdir)(cacheDir, { recursive: true });
          const bufferStream = import_node_stream3.Readable.from(args.tarball);
          yield (0, import_promises6.pipeline)(bufferStream, (0, import_node_zlib.createGunzip)(), So({ cwd: cacheDir, strip: 1 }));
          yield this.markCacheComplete(args);
          return cacheDir;
        });
      }
      listCachedVersions(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const safeSlug = sanitizePluginCacheMarketplaceSlug(args.marketplaceSlug);
          const safePluginId = sanitizePluginCachePluginId(args.pluginId);
          const pluginDir = (0, import_node_path15.join)(this.cacheRoot, safeSlug, safePluginId);
          try {
            const entries = yield (0, import_promises5.readdir)(pluginDir, { withFileTypes: true });
            return entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
          } catch (_a21) {
            return [];
          }
        });
      }
      removeVersion(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const cacheDir = this.getCacheDir(args);
          try {
            yield (0, import_promises5.rm)(cacheDir, { recursive: true, force: true });
          } catch (_a21) {
          }
        });
      }
      removeAllVersions(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const pluginDir = getPluginInstallCachePath(this.cacheRoot, args);
          yield (0, import_promises5.rm)(pluginDir, { recursive: true, force: true });
        });
      }
      pruneOldVersions(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const cachedVersions = yield this.listCachedVersions({
            marketplaceSlug: args.marketplaceSlug,
            pluginId: args.pluginId
          });
          const keepSet = new Set(args.keepVersions.map((version4) => sanitizePluginCacheVersion(version4)));
          for (const version4 of cachedVersions) {
            if (!keepSet.has(version4)) {
              yield this.removeVersion({
                marketplaceSlug: args.marketplaceSlug,
                pluginId: args.pluginId,
                version: version4
              });
            }
          }
        });
      }
      markCacheComplete(args) {
        return __awaiter27(this, void 0, void 0, function* () {
          const cacheDir = this.getCacheDir(args);
          yield (0, import_promises5.writeFile)((0, import_node_path15.join)(cacheDir, PLUGIN_CACHE_SENTINEL), "");
        });
      }
    };
  }
});

