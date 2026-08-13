// ../packages/shell-exec/dist/sandbox/macos/seatbelt.js
function registerSandboxMetadata(child, metadata) {
  sandboxMetadataMap.set(child, metadata);
}
var sandboxMetadataMap;
var init_seatbelt = __esm({
  "../packages/shell-exec/dist/sandbox/macos/seatbelt.js"() {
    "use strict";
    sandboxMetadataMap = /* @__PURE__ */ new WeakMap();
  }
});

