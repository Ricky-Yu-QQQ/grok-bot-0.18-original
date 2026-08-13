// ../packages/hooks/dist/validators/stopResponse.js
var validateStopResponse;
var init_stopResponse = __esm({
  "../packages/hooks/dist/validators/stopResponse.js"() {
    "use strict";
    init_base2();
    init_baseHookResponse();
    validateStopResponse = (value) => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      const errors = [];
      if (value.followup_message !== void 0 && typeof value.followup_message !== "string") {
        errors.push("followup_message must be a string if provided");
      }
      return createValidationResult(errors.length === 0, errors);
    };
  }
});

