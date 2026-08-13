// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/gb2312prober.js
var require_gb2312prober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/gb2312prober.js"(exports2, module2) {
    var MultiByteCharSetProber = require_mbcharsetprober();
    var CodingStateMachine = require_codingstatemachine();
    var GB2312SMModel = require_gb2312();
    var GB2312DistributionAnalysis = require_chardistribution().GB2312DistributionAnalysis;
    function GB2312Prober() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init2() {
        self2._mCodingSM = new CodingStateMachine(GB2312SMModel);
        self2._mDistributionAnalyzer = new GB2312DistributionAnalysis();
        self2.reset();
      }
      this.getCharsetName = function() {
        return "GB2312";
      };
      init2();
    }
    GB2312Prober.prototype = new MultiByteCharSetProber();
    module2.exports = GB2312Prober;
  }
});

