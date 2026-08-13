// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/ipAddress.js
function addAutoIpAddressToSession(session3) {
  if ("aggregates" in session3) {
    if (session3.attrs?.["ip_address"] === void 0) {
      session3.attrs = {
        ...session3.attrs,
        ip_address: "{{auto}}"
      };
    }
  } else {
    if (session3.ipAddress === void 0) {
      session3.ipAddress = "{{auto}}";
    }
  }
}
var init_ipAddress = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/ipAddress.js"() {
  }
});

