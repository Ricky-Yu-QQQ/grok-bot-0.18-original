// ../packages/hooks/dist/validators/afterAgentThoughtResponse.js
var validateAfterAgentThoughtResponse = (value) => {
  const baseValidation = validateBaseHookResponse(value);
  if (!baseValidation.isValid) {
    return baseValidation;
  }
  return baseValidation;
};

