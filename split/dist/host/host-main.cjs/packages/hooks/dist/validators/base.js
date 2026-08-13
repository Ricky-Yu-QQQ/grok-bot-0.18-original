// ../packages/hooks/dist/validators/base.js
function validateOptionalString(value, fieldName, errors) {
  if (value !== void 0 && !isString(value)) {
    errors.push(`${fieldName} must be a string if provided`);
  }
}
var isString, isObject, createValidationResult;
var init_base2 = __esm({
  "../packages/hooks/dist/validators/base.js"() {
    "use strict";
    isString = (value) => typeof value === "string";
    isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
    createValidationResult = (isValid3, errors = []) => ({
      isValid: isValid3,
      errors
    });
  }
});

