// ../packages/redaction/dist/privacy-context.js
var _enforceRedactionGate;
function isGlobalEnforcementEnabled() {
  var _a21;
  return (_a21 = _enforceRedactionGate === null || _enforceRedactionGate === void 0 ? void 0 : _enforceRedactionGate()) !== null && _a21 !== void 0 ? _a21 : false;
}
function resolveEnforceRedaction(ctx, classification) {
  if (ctx.enforceRedaction === false) {
    return false;
  }
  if (ctx.enforceRedaction === true) {
    return true;
  }
  void classification;
  return ctx.privacyMode !== PrivacyMode2.UNSPECIFIED && isGlobalEnforcementEnabled();
}
function privacyContextFromMode(privacyMode, enforceRedaction) {
  return enforceRedaction !== void 0 ? { privacyMode, enforceRedaction } : { privacyMode };
}
function toPrivacyContext(modeOrContext) {
  if (typeof modeOrContext === "object" && modeOrContext !== null && "privacyMode" in modeOrContext) {
    return modeOrContext;
  }
  return privacyContextFromMode(modeOrContext);
}

