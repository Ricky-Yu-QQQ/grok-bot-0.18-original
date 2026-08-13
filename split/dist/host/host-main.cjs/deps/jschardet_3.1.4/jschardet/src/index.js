// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/index.js
var require_src = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/index.js"(exports2) {
    var UniversalDetector = require_universaldetector();
    var setLogger = require_logger().setLogger;
    exports2.detect = function(buffer, options2) {
      var u2 = runUniversalDetector(buffer, options2);
      return u2.result;
    };
    exports2.detectAll = function(buffer, options2) {
      var u2 = runUniversalDetector(buffer, options2);
      return u2.results;
    };
    exports2.UniversalDetector = UniversalDetector;
    exports2.enableDebug = function() {
      setLogger(console.log.bind(console));
    };
    function runUniversalDetector(buffer, options2) {
      var u2 = new UniversalDetector(options2);
      u2.reset();
      if (typeof Buffer == "function" && buffer instanceof Buffer) {
        u2.feed(buffer.toString("binary"));
      } else {
        u2.feed(buffer);
      }
      u2.close();
      return u2;
    }
  }
});

