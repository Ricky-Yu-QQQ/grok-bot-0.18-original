// ../packages/hooks/dist/validators/afterEditFileResponse.js
var validateAfterEditFileResponse = (value) => {
  const baseValidation = validateBaseHookResponse(value);
  if (!baseValidation.isValid) {
    return baseValidation;
  }
  return baseValidation;
};

