// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/forwarded-parse@2.1.2/node_modules/forwarded-parse/lib/error.js
var require_error = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/forwarded-parse@2.1.2/node_modules/forwarded-parse/lib/error.js"(exports2, module2) {
    "use strict";
    var util3 = require("util");
    function ParseError(message, input) {
      Error.captureStackTrace(this, ParseError);
      this.name = this.constructor.name;
      this.message = message;
      this.input = input;
    }
    util3.inherits(ParseError, Error);
    module2.exports = ParseError;
  }
});

