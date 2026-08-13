// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@fastify+busboy@2.1.1/node_modules/@fastify/busboy/lib/utils/basename.js
var require_basename = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@fastify+busboy@2.1.1/node_modules/@fastify/busboy/lib/utils/basename.js"(exports2, module2) {
    "use strict";
    module2.exports = function basename12(path19) {
      if (typeof path19 !== "string") {
        return "";
      }
      for (var i = path19.length - 1; i >= 0; --i) {
        switch (path19.charCodeAt(i)) {
          case 47:
          // '/'
          case 92:
            path19 = path19.slice(i + 1);
            return path19 === ".." || path19 === "." ? "" : path19;
        }
      }
      return path19 === ".." || path19 === "." ? "" : path19;
    };
  }
});

