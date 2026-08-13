// ../packages/hooks/dist/validators/baseHookResponse.js
var validateBaseHookResponse;
var init_baseHookResponse = __esm({
  "../packages/hooks/dist/validators/baseHookResponse.js"() {
    "use strict";
    init_base2();
    validateBaseHookResponse = (value) => {
      const errors = [];
      if (!isObject(value)) {
        errors.push("Expected an object");
        return createValidationResult(false, errors);
      }
      return createValidationResult(true);
    };
  }
});

