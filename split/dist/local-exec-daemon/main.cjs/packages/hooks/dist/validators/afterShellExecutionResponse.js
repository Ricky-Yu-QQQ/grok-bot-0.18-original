// ../packages/hooks/dist/validators/afterShellExecutionResponse.js
var validateAfterShellExecutionResponse = (value) => {
  const base = validateBaseHookResponse(value);
  if (!base.isValid) {
    return base;
  }
  return base;
};

