// ../packages/hooks/dist/validators/afterShellExecutionResponse.js
var validateAfterShellExecutionResponse;
var init_afterShellExecutionResponse = __esm({
  "../packages/hooks/dist/validators/afterShellExecutionResponse.js"() {
    "use strict";
    init_baseHookResponse();
    validateAfterShellExecutionResponse = (value) => {
      const base = validateBaseHookResponse(value);
      if (!base.isValid) {
        return base;
      }
      return base;
    };
  }
});

