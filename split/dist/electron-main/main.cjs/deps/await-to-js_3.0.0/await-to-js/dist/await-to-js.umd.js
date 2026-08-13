// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/await-to-js@3.0.0/node_modules/await-to-js/dist/await-to-js.umd.js
var require_await_to_js_umd = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/await-to-js@3.0.0/node_modules/await-to-js/dist/await-to-js.umd.js"(exports2, module2) {
    (function(global2, factory) {
      typeof exports2 === "object" && typeof module2 !== "undefined" ? factory(exports2) : typeof define === "function" && define.amd ? define(["exports"], factory) : factory(global2.awaitToJs = {});
    })(exports2, (function(exports3) {
      "use strict";
      function to3(promise2, errorExt) {
        return promise2.then(function(data) {
          return [null, data];
        }).catch(function(err) {
          if (errorExt) {
            Object.assign(err, errorExt);
          }
          return [err, void 0];
        });
      }
      exports3.to = to3;
      exports3["default"] = to3;
      Object.defineProperty(exports3, "__esModule", { value: true });
    }));
  }
});

