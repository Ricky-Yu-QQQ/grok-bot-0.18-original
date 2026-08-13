// ../packages/hooks/dist/validators/afterAgentThoughtResponse.js
var validateAfterAgentThoughtResponse;
var init_afterAgentThoughtResponse = __esm({
  "../packages/hooks/dist/validators/afterAgentThoughtResponse.js"() {
    "use strict";
    init_baseHookResponse();
    validateAfterAgentThoughtResponse = (value) => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return baseValidation;
    };
  }
});

