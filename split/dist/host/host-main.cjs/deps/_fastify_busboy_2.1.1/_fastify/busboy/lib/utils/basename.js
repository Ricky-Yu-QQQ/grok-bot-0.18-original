// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@fastify+busboy@2.1.1/node_modules/@fastify/busboy/lib/utils/basename.js
var require_basename = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@fastify+busboy@2.1.1/node_modules/@fastify/busboy/lib/utils/basename.js"(exports2, module2) {
    "use strict";
    module2.exports = function basename25(path29) {
      if (typeof path29 !== "string") {
        return "";
      }
      for (var i = path29.length - 1; i >= 0; --i) {
        switch (path29.charCodeAt(i)) {
          case 47:
          // '/'
          case 92:
            path29 = path29.slice(i + 1);
            return path29 === ".." || path29 === "." ? "" : path29;
        }
      }
      return path29 === ".." || path29 === "." ? "" : path29;
    };
  }
});

