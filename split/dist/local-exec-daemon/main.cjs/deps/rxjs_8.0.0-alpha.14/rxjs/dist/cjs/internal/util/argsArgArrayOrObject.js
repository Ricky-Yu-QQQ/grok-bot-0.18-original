// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/argsArgArrayOrObject.js
var require_argsArgArrayOrObject = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/rxjs@8.0.0-alpha.14/node_modules/rxjs/dist/cjs/internal/util/argsArgArrayOrObject.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.arrayOrObject = exports2.argsArgArrayOrObject = void 0;
    var { isArray } = Array;
    var { getPrototypeOf, prototype: objectProto, keys: getKeys } = Object;
    function argsArgArrayOrObject(args) {
      if (args.length === 1) {
        const first = args[0];
        const result = arrayOrObject(first);
        if (result) {
          return result;
        }
      }
      return { args, keys: null };
    }
    exports2.argsArgArrayOrObject = argsArgArrayOrObject;
    function arrayOrObject(first) {
      if (isArray(first)) {
        return { args: first, keys: null };
      }
      if (isPOJO(first)) {
        const keys = getKeys(first);
        return {
          args: keys.map((key) => first[key]),
          keys
        };
      }
      return null;
    }
    exports2.arrayOrObject = arrayOrObject;
    function isPOJO(obj) {
      return obj && typeof obj === "object" && getPrototypeOf(obj) === objectProto;
    }
  }
});

