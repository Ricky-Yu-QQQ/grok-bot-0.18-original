// ../packages/cursor-plugins/dist/environment-filter.js
function isEnvironmentEligible(item, targetEnv) {
  var _a21, _b2;
  const disabledEnvironments = (_a21 = item.disabledEnvironments) !== null && _a21 !== void 0 ? _a21 : [];
  if (disabledEnvironments.includes(targetEnv)) {
    return false;
  }
  const environments = (_b2 = item.environments) !== null && _b2 !== void 0 ? _b2 : [];
  if (environments.length === 0) {
    return true;
  }
  return environments.includes(targetEnv);
}
function filterByEnvironment(items, targetEnv) {
  return items.filter((item) => isEnvironmentEligible(item, targetEnv));
}
var init_environment_filter = __esm({
  "../packages/cursor-plugins/dist/environment-filter.js"() {
    "use strict";
  }
});

