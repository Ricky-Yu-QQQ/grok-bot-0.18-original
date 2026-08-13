// ../packages/hooks/dist/validators/afterAgentResponseResponse.js
var validateAfterAgentResponseResponse;
var init_afterAgentResponseResponse = __esm({
  "../packages/hooks/dist/validators/afterAgentResponseResponse.js"() {
    "use strict";
    init_baseHookResponse();
    validateAfterAgentResponseResponse = (value) => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return baseValidation;
    };
  }
});

