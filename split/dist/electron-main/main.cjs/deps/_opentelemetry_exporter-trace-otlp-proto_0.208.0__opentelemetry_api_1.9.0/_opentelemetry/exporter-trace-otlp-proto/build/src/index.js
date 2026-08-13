// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+exporter-trace-otlp-proto@0.208.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/exporter-trace-otlp-proto/build/src/index.js
var require_src18 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+exporter-trace-otlp-proto@0.208.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/exporter-trace-otlp-proto/build/src/index.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.OTLPTraceExporter = void 0;
    var platform_1 = require_platform9();
    Object.defineProperty(exports2, "OTLPTraceExporter", { enumerable: true, get: function() {
      return platform_1.OTLPTraceExporter;
    } });
  }
});

// src/electron-main/dev/dev-host-token-handoff.ts
var dev_host_token_handoff_exports = {};
__export(dev_host_token_handoff_exports, {
  startDevHostTokenHandoff: () => startDevHostTokenHandoff
});
async function writeHostAccessToken(accessToken) {
  const path19 = getHostTokenPath();
  await import_node_fs41.promises.mkdir((0, import_node_path60.dirname)(path19), { recursive: true });
  const tempPath = `${path19}.${process.pid}.${(0, import_node_crypto23.randomUUID)()}.tmp`;
  try {
    await import_node_fs41.promises.writeFile(tempPath, JSON.stringify({ accessToken }, null, 2), {
      encoding: "utf8",
      mode: 384
    });
    await import_node_fs41.promises.rename(tempPath, path19);
  } catch (error6) {
    await import_node_fs41.promises.rm(tempPath, { force: true });
    throw error6;
  }
}
function startDevHostTokenHandoff(authService) {
  let lastToken = "";
  let isStopped = false;
  const sync = async () => {
    if (isStopped) return;
    let accessToken;
    try {
      accessToken = await authService.getValidAccessToken({
        backendUrl: getConfiguredBackendUrl()
      });
    } catch {
      if (await authService.peekAccessToken() == null) {
        lastToken = "";
        await import_node_fs41.promises.rm(getHostTokenPath(), { force: true }).catch((error6) => reportDesktopEdgeFailure("dev-token-handoff", "token-clear", error6));
      }
      return;
    }
    if (accessToken === lastToken) return;
    try {
      await writeHostAccessToken(accessToken);
      lastToken = accessToken;
    } catch (error6) {
      reportDesktopEdgeFailure("dev-token-handoff", "write", error6);
    }
  };
  void sync();
  const unsubscribe2 = authService.subscribe(() => void sync());
  let rewriteArm;
  const armRewrite = () => {
    rewriteArm = realClock.schedule(REWRITE_INTERVAL_MS, () => {
      void sync();
      armRewrite();
    });
  };
  armRewrite();
  return () => {
    isStopped = true;
    unsubscribe2();
    rewriteArm?.dispose();
  };
}
var import_node_crypto23, import_node_fs41, import_node_path60, REWRITE_INTERVAL_MS;
var init_dev_host_token_handoff = __esm({
  "src/electron-main/dev/dev-host-token-handoff.ts"() {
    "use strict";
    import_node_crypto23 = require("node:crypto");
    import_node_fs41 = require("node:fs");
    import_node_path60 = require("node:path");
    init_scheduling();
    init_host_paths();
    init_cursor_token();
    init_desktop_edge_failures();
    REWRITE_INTERVAL_MS = 60 * 1e3;
  }
});

// src/electron-main/main.cts
var import_node_dns = require("node:dns");
var import_node_fs42 = require("node:fs");
var import_node_path61 = __toESM(require("node:path"));

