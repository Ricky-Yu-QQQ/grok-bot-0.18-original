// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/sentry-minidump/minidump-loader.js
function delay3(ms2) {
  return new Promise((resolve14) => setTimeout(resolve14, ms2));
}
function createMinidumpLoader(getMinidumpPaths) {
  const mutex = new Mutex();
  return async (deleteAll, callback) => {
    await mutex.runExclusive(async () => {
      for (const path19 of await getMinidumpPaths()) {
        try {
          if (deleteAll) {
            continue;
          }
          debug.log("Found minidump", path19);
          let stats = await import_fs8.promises.stat(path19);
          const thirtyDaysAgo = (/* @__PURE__ */ new Date()).getTime() - MAX_AGE_DAYS * MS_PER_DAY;
          if (stats.mtimeMs < thirtyDaysAgo) {
            debug.log(`Ignoring minidump as it is over ${MAX_AGE_DAYS} days old`);
            continue;
          }
          let retries = 0;
          while (retries <= MAX_RETRIES) {
            const twoSecondsAgo = (/* @__PURE__ */ new Date()).getTime() - NOT_MODIFIED_MS;
            if (stats.mtimeMs < twoSecondsAgo) {
              const data = await import_fs8.promises.readFile(path19);
              try {
                const parsedMinidump = parseMinidump(data);
                debug.log("Sending minidump");
                await callback(parsedMinidump, {
                  attachmentType: "event.minidump",
                  filename: (0, import_path13.basename)(path19),
                  data
                });
              } catch (e) {
                const message = e instanceof Error ? e.toString() : "Unknown error";
                debug.warn(`Dropping minidump:
${message}`);
                break;
              }
              break;
            }
            debug.log(`Waiting. Minidump has been modified in the last ${NOT_MODIFIED_MS} milliseconds.`);
            retries += 1;
            await delay3(RETRY_DELAY_MS);
            stats = await import_fs8.promises.stat(path19);
          }
          if (retries >= MAX_RETRIES) {
            debug.warn("Timed out waiting for minidump to stop being modified");
          }
        } catch (e) {
          debug.error("Failed to load minidump", e);
        } finally {
          try {
            await import_fs8.promises.unlink(path19);
          } catch (e) {
            debug.warn("Could not delete minidump", path19);
          }
        }
      }
    });
  };
}
async function deleteCrashpadMetadataFile(crashesDirectory, waitMs = 100) {
  if (waitMs > 2e3) {
    return;
  }
  const metadataPath = (0, import_path13.join)(crashesDirectory, "metadata");
  try {
    await import_fs8.promises.unlink(metadataPath);
    debug.log("Deleted Crashpad metadata file", metadataPath);
  } catch (e) {
    if (e.code && e.code == "EBUSY") {
      setTimeout(async () => {
        await deleteCrashpadMetadataFile(crashesDirectory, waitMs * 2);
      }, waitMs);
    }
  }
}
async function readDirsAsync(paths) {
  const found = [];
  for (const path19 of paths) {
    try {
      const files = await import_fs8.promises.readdir(path19);
      found.push(...files.map((file2) => (0, import_path13.join)(path19, file2)));
    } catch (_2) {
    }
  }
  return found;
}
function getMinidumpLoader() {
  const crashesDirectory = import_electron7.app.getPath("crashDumps");
  const crashpadSubDirectory = process.platform === "win32" ? "reports" : "completed";
  const dumpDirectories = [(0, import_path13.join)(crashesDirectory, crashpadSubDirectory)];
  if (process.platform === "darwin") {
    dumpDirectories.push((0, import_path13.join)(crashesDirectory, "pending"));
  }
  return createMinidumpLoader(async () => {
    await deleteCrashpadMetadataFile(crashesDirectory).catch((error6) => debug.error(error6));
    const files = await readDirsAsync(dumpDirectories);
    return files.filter((file2) => file2.endsWith(".dmp"));
  });
}
var import_electron7, import_fs8, import_path13, MAX_AGE_DAYS, MS_PER_DAY, NOT_MODIFIED_MS, MAX_RETRY_MS, RETRY_DELAY_MS, MAX_RETRIES;
var init_minidump_loader = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/sentry-minidump/minidump-loader.js"() {
    init_esm22();
    import_electron7 = require("electron");
    import_fs8 = require("fs");
    import_path13 = require("path");
    init_mutex();
    init_minidump_parser();
    MAX_AGE_DAYS = 30;
    MS_PER_DAY = 24 * 3600 * 1e3;
    NOT_MODIFIED_MS = 1e3;
    MAX_RETRY_MS = 5e3;
    RETRY_DELAY_MS = 500;
    MAX_RETRIES = MAX_RETRY_MS / RETRY_DELAY_MS;
  }
});

