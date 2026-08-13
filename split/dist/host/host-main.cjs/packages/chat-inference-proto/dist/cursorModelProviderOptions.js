// ../packages/chat-inference-proto/dist/cursorModelProviderOptions.js
function getCursorModelName(part) {
  var _a21, _b2;
  const modelName = (_b2 = (_a21 = part.providerOptions) === null || _a21 === void 0 ? void 0 : _a21.cursor) === null || _b2 === void 0 ? void 0 : _b2.modelName;
  return typeof modelName === "string" ? modelName : void 0;
}
function providerOptionsFromModelName(modelName) {
  return modelName === void 0 ? {} : { providerOptions: { cursor: { modelName } } };
}
var init_cursorModelProviderOptions = __esm({
  "../packages/chat-inference-proto/dist/cursorModelProviderOptions.js"() {
    "use strict";
  }
});

