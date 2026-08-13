// ../packages/hooks/dist/validators/sessionEndResponse.js
var validateSessionEndResponse = (value) => {
  const baseValidation = validateBaseHookResponse(value);
  if (!baseValidation.isValid) {
    return baseValidation;
  }
  return createValidationResult(true, []);
};

