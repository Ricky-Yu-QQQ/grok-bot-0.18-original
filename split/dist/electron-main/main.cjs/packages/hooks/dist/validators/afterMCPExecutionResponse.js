// ../packages/hooks/dist/validators/afterMCPExecutionResponse.js
var validateAfterMCPExecutionResponse;
var init_afterMCPExecutionResponse = __esm({
  "../packages/hooks/dist/validators/afterMCPExecutionResponse.js"() {
    "use strict";
    init_baseHookResponse();
    validateAfterMCPExecutionResponse = (value) => {
      const base = validateBaseHookResponse(value);
      if (!base.isValid) {
        return base;
      }
      return base;
    };
  }
});

