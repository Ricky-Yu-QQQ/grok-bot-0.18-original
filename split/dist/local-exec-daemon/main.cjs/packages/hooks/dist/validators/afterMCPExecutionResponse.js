// ../packages/hooks/dist/validators/afterMCPExecutionResponse.js
var validateAfterMCPExecutionResponse = (value) => {
  const base = validateBaseHookResponse(value);
  if (!base.isValid) {
    return base;
  }
  return base;
};

