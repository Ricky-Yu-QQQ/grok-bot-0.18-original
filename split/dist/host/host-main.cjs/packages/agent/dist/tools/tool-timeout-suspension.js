// ../packages/agent/dist/tools/tool-timeout-suspension.js
init_dist6();
var toolExecutionTimeoutSuspensionKey = createKey(/* @__PURE__ */ Symbol("toolExecutionTimeoutSuspension"), void 0);
async function withToolExecutionTimeoutSuspended(ctx, fn) {
  const suspension = ctx.get(toolExecutionTimeoutSuspensionKey);
  if (suspension === void 0) {
    return await fn();
  }
  const resume = suspension.suspend();
  try {
    return await fn();
  } finally {
    resume();
  }
}

