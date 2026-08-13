// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/renderer/stack-parse.js
var STACKTRACE_FRAME_LIMIT2, chrome, node2, electronRendererStackParser;
var init_stack_parse = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/renderer/stack-parse.js"() {
    init_esm27();
    init_esm22();
    STACKTRACE_FRAME_LIMIT2 = 50;
    [, chrome] = chromeStackLineParser;
    [, node2] = nodeStackLineParser();
    electronRendererStackParser = (stack, skipFirst = 0) => {
      const frames = [];
      for (const line of stack.split("\n").slice(skipFirst)) {
        const chromeFrame = chrome(line);
        const nodeFrame = node2(line);
        if (chromeFrame && nodeFrame?.in_app !== false) {
          frames.push(chromeFrame);
        } else if (nodeFrame) {
          if (nodeFrame.module === void 0) {
            delete nodeFrame.module;
          }
          frames.push(nodeFrame);
        }
        if (frames.length >= STACKTRACE_FRAME_LIMIT2) {
          break;
        }
      }
      return stripSentryFramesAndReverse(frames);
    };
  }
});

