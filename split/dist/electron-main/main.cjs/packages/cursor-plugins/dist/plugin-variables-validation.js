// ../packages/cursor-plugins/dist/plugin-variables-validation.js
var import_ajv, ajv;
var init_plugin_variables_validation = __esm({
  "../packages/cursor-plugins/dist/plugin-variables-validation.js"() {
    "use strict";
    import_ajv = __toESM(require_ajv(), 1);
    init_manifest_parser();
    ajv = new import_ajv.Ajv({
      allErrors: true,
      strict: false,
      validateSchema: true
    });
  }
});

