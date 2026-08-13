// ../packages/hooks/dist/validators/postToolUseResponse.js
var validatePostToolUseResponse;
var init_postToolUseResponse = __esm({
  "../packages/hooks/dist/validators/postToolUseResponse.js"() {
    "use strict";
    init_base2();
    init_baseHookResponse();
    validatePostToolUseResponse = (value) => {
      const errors = [];
      const base = validateBaseHookResponse(value);
      if (!base.isValid) {
        return base;
      }
      validateOptionalString(value.additional_context, "additional_context", errors);
      return createValidationResult(errors.length === 0, errors);
    };
  }
});

