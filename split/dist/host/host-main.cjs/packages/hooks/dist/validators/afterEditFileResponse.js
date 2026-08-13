// ../packages/hooks/dist/validators/afterEditFileResponse.js
var validateAfterEditFileResponse;
var init_afterEditFileResponse = __esm({
  "../packages/hooks/dist/validators/afterEditFileResponse.js"() {
    "use strict";
    init_baseHookResponse();
    validateAfterEditFileResponse = (value) => {
      const baseValidation = validateBaseHookResponse(value);
      if (!baseValidation.isValid) {
        return baseValidation;
      }
      return baseValidation;
    };
  }
});

