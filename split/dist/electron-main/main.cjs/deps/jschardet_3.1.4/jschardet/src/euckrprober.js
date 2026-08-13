// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/euckrprober.js
var require_euckrprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/euckrprober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var MultiByteCharSetProber = require_mbcharsetprober();
    var EUCKRDistributionAnalysis = require_chardistribution().EUCKRDistributionAnalysis;
    var EUCKRSMModel = require_euckr();
    function EUCKRProber() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init2() {
        self2._mCodingSM = new CodingStateMachine(EUCKRSMModel);
        self2._mDistributionAnalyzer = new EUCKRDistributionAnalysis();
        self2.reset();
      }
      this.getCharsetName = function() {
        return "EUC-KR";
      };
      init2();
    }
    EUCKRProber.prototype = new MultiByteCharSetProber();
    module2.exports = EUCKRProber;
  }
});

