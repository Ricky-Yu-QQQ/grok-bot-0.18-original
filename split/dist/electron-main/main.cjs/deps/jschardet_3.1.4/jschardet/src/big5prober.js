// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/big5prober.js
var require_big5prober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/big5prober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var MultiByteCharSetProber = require_mbcharsetprober();
    var Big5SMModel = require_big5();
    var Big5DistributionAnalysis = require_chardistribution().Big5DistributionAnalysis;
    function Big5Prober() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init2() {
        self2._mCodingSM = new CodingStateMachine(Big5SMModel);
        self2._mDistributionAnalyzer = new Big5DistributionAnalysis();
        self2.reset();
      }
      this.getCharsetName = function() {
        return "Big5";
      };
      init2();
    }
    Big5Prober.prototype = new MultiByteCharSetProber();
    module2.exports = Big5Prober;
  }
});

