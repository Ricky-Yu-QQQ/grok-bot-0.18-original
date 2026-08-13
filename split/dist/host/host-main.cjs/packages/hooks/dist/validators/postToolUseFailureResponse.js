// ../packages/hooks/dist/validators/postToolUseFailureResponse.js
var validatePostToolUseFailureResponse;
var init_postToolUseFailureResponse = __esm({
  "../packages/hooks/dist/validators/postToolUseFailureResponse.js"() {
    "use strict";
    init_base2();
    init_baseHookResponse();
    validatePostToolUseFailureResponse = (value) => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      validateOptionalString(value.additional_context, "additional_context", errors);
      return createValidationResult(errors.length === 0, errors);
    };
  }
});

