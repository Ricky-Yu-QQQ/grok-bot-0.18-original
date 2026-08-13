// ../packages/hooks/dist/validators/sessionEndResponse.js
var validateSessionEndResponse;
var init_sessionEndResponse = __esm({
  "../packages/hooks/dist/validators/sessionEndResponse.js"() {
    "use strict";
    init_base2();
    init_baseHookResponse();
    validateSessionEndResponse = (value) => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return createValidationResult(true, []);
    };
  }
});

