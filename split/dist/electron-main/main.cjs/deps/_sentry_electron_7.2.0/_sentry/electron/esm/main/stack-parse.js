// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/stack-parse.js
async function captureRendererStackFrames(webContents2) {
  if (ELECTRON_MAJOR_VERSION < 34) {
    throw new Error("Electron >= 34 required to capture stack frames via `frame.collectJavaScriptCallStack()`");
  }
  if (webContents2.isDestroyed()) {
    return void 0;
  }
  const frame = webContents2.mainFrame;
  const stack = await frame.collectJavaScriptCallStack();
  if (!stack) {
    return void 0;
  }
  if (stack.includes("Website owner has not opted in")) {
    debug.warn("Could not collect renderer stack frames.\nA 'Document-Policy' header of 'include-js-call-stacks-in-crash-reports' must be set");
    return void 0;
  }
  return electronRendererStackParser(stack);
}
var import_electron21, defaultStackParser3;
var init_stack_parse2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/stack-parse.js"() {
    init_esm22();
    init_esm26();
    import_electron21 = require("electron");
    init_stack_parse();
    init_electron_normalize();
    defaultStackParser3 = createStackParser(nodeStackLineParser(createGetModuleFromFilename(import_electron21.app.getAppPath())));
  }
});

