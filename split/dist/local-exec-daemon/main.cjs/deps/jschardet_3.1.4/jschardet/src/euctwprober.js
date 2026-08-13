// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/euctwprober.js
var require_euctwprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/euctwprober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var MultiByteCharSetProber = require_mbcharsetprober();
    var EUCTWDistributionAnalysis = require_chardistribution().EUCTWDistributionAnalysis;
    var EUCTWSMModel = require_euctw();
    function EUCTWProber() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init3() {
        self2._mCodingSM = new CodingStateMachine(EUCTWSMModel);
        self2._mDistributionAnalyzer = new EUCTWDistributionAnalysis();
        self2.reset();
      }
      this.getCharsetName = function() {
        return "EUC-TW";
      };
      init3();
    }
    EUCTWProber.prototype = new MultiByteCharSetProber();
    module2.exports = EUCTWProber;
  }
});

