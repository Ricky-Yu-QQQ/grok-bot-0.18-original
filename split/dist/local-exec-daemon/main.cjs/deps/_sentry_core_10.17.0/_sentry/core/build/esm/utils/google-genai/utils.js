// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/google-genai/utils.js
function shouldInstrument3(methodPath) {
  if (GOOGLE_GENAI_INSTRUMENTED_METHODS.includes(methodPath)) {
    return true;
  }
  const methodName = methodPath.split(".").pop();
  return GOOGLE_GENAI_INSTRUMENTED_METHODS.includes(methodName);
}

