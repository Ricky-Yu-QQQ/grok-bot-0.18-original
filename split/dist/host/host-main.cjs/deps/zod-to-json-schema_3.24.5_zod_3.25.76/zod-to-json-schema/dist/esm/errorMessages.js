// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod-to-json-schema@3.24.5_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/errorMessages.js
function addErrorMessage(res, key, errorMessage3, refs) {
  if (!refs?.errorMessages)
    return;
  if (errorMessage3) {
    res.errorMessage = {
      ...res.errorMessage,
      [key]: errorMessage3
    };
  }
}
function setResponseValueAndErrors(res, key, value, errorMessage3, refs) {
  res[key] = value;
  addErrorMessage(res, key, errorMessage3, refs);
}
var init_errorMessages = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod-to-json-schema@3.24.5_zod@3.25.76/node_modules/zod-to-json-schema/dist/esm/errorMessages.js"() {
  }
});

