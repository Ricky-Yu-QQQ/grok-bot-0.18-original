// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/ajv@8.18.0/node_modules/ajv/dist/vocabularies/applicator/thenElse.js
var require_thenElse = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/ajv@8.18.0/node_modules/ajv/dist/vocabularies/applicator/thenElse.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    var util_1 = require_util17();
    var def = {
      keyword: ["then", "else"],
      schemaType: ["object", "boolean"],
      code({ keyword, parentSchema, it: it2 }) {
        if (parentSchema.if === void 0)
          (0, util_1.checkStrictMode)(it2, `"${keyword}" without "if" is ignored`);
      }
    };
    exports2.default = def;
  }
});

