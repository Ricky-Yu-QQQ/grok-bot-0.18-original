// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/v4/classic/errors.js
var initializer4, ZodError3, ZodRealError2;
var init_errors7 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/v4/classic/errors.js"() {
    init_core6();
    init_core6();
    initializer4 = (inst, issues) => {
      $ZodError2.init(inst, issues);
      inst.name = "ZodError";
      Object.defineProperties(inst, {
        format: {
          value: (mapper) => formatError3(inst, mapper)
          // enumerable: false,
        },
        flatten: {
          value: (mapper) => flattenError2(inst, mapper)
          // enumerable: false,
        },
        addIssue: {
          value: (issue3) => inst.issues.push(issue3)
          // enumerable: false,
        },
        addIssues: {
          value: (issues2) => inst.issues.push(...issues2)
          // enumerable: false,
        },
        isEmpty: {
          get() {
            return inst.issues.length === 0;
          }
          // enumerable: false,
        }
      });
    };
    ZodError3 = $constructor2("ZodError", initializer4);
    ZodRealError2 = $constructor2("ZodError", initializer4, {
      Parent: Error
    });
  }
});

