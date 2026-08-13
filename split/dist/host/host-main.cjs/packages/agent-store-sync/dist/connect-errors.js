// ../packages/agent-store-sync/dist/connect-errors.js
init_esm2();
function getAgentStoreConnectCode(error4) {
  if (error4 instanceof ConnectError) {
    return error4.code;
  }
  if (typeof error4 !== "object" || error4 === null || !("code" in error4)) {
    return void 0;
  }
  return normalizeConnectCode(error4.code);
}
function isAgentStoreConnectCode(error4, code) {
  return getAgentStoreConnectCode(error4) === code;
}
function isAgentStoreMintNegativeCacheable(error4) {
  const code = getAgentStoreConnectCode(error4);
  return code === Code.InvalidArgument || code === Code.NotFound || code === Code.FailedPrecondition;
}
function isAgentStoreSyncDisabledError(error4) {
  if (!messageLooksLikeSyncDisabled(errorMessageOf(error4))) {
    return false;
  }
  const code = getAgentStoreConnectCode(error4);
  return code === void 0 || code === Code.InvalidArgument || code === Code.PermissionDenied;
}
function messageLooksLikeSyncDisabled(message) {
  const lower = message.toLowerCase();
  return lower.includes("agent store sync is not enabled") || lower.includes("agent store sync is not available in legacy privacy mode") || lower.includes("private worker agent-store sync is not enabled");
}
function errorMessageOf(error4) {
  if (error4 instanceof Error) {
    return error4.message;
  }
  if (typeof error4 === "string") {
    return error4;
  }
  return "";
}
function normalizeConnectCode(code) {
  if (typeof code === "number" && typeof Code[code] === "string") {
    return code;
  }
  if (typeof code !== "string" || code.length === 0) {
    return void 0;
  }
  for (const value of Object.values(Code)) {
    if (typeof value === "number" && Code[value] === code) {
      return value;
    }
  }
  return void 0;
}

