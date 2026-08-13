// ../packages/hooks/dist/validators/base.js
var isString = (value) => typeof value === "string";
var isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
var createValidationResult = (isValid3, errors = []) => ({
  isValid: isValid3,
  errors
});
function validateOptionalString(value, fieldName, errors) {
  if (value !== void 0 && !isString(value)) {
    errors.push(`${fieldName} must be a string if provided`);
  }
}

