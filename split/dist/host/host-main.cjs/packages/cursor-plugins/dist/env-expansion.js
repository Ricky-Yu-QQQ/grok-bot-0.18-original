// ../packages/cursor-plugins/dist/env-expansion.js
function recordToCaseInsensitiveLookup(variables) {
  const variablesByLowercaseKey = new Map(Object.entries(variables).map(([key, value]) => [key.toLowerCase(), value]));
  return (key) => {
    var _a21;
    return (_a21 = variables[key]) !== null && _a21 !== void 0 ? _a21 : variablesByLowercaseKey.get(key.toLowerCase());
  };
}
function expandEnvVarsWithLookup(obj, envLookup) {
  const lookup3 = typeof envLookup === "function" ? envLookup : recordToCaseInsensitiveLookup(envLookup);
  return expandWithLookup(obj, lookup3);
}
function expandWithLookup(obj, lookup3) {
  if (typeof obj === "string") {
    return obj.replace(ENV_VAR_PATTERN, (match2, varName, defaultValue) => {
      const envValue = lookup3(varName);
      if (envValue !== void 0) {
        return envValue;
      }
      if (defaultValue !== void 0) {
        return defaultValue;
      }
      return match2;
    });
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => expandWithLookup(item, lookup3));
  }
  if (obj !== null && typeof obj === "object") {
    const result = {};
    for (const [key, value] of Object.entries(obj)) {
      result[key] = expandWithLookup(value, lookup3);
    }
    return result;
  }
  return obj;
}
var ENV_VAR_PATTERN;
var init_env_expansion = __esm({
  "../packages/cursor-plugins/dist/env-expansion.js"() {
    "use strict";
    ENV_VAR_PATTERN = /\$\{([^:}]+)(?::-([^}]*))?\}/g;
  }
});

