// ../packages/cursor-plugins/dist/capabilities.js
var CapabilitySchema, CapabilitiesSchema;
var init_capabilities = __esm({
  "../packages/cursor-plugins/dist/capabilities.js"() {
    "use strict";
    init_zod();
    CapabilitySchema = external_exports.enum(["canvas"]);
    CapabilitiesSchema = external_exports.array(CapabilitySchema).transform((capabilities) => {
      return [...new Set(capabilities)].sort();
    });
  }
});

