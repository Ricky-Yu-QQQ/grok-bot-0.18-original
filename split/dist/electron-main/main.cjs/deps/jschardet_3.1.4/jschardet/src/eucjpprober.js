// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/eucjpprober.js
var require_eucjpprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/eucjpprober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var MultiByteCharSetProber = require_mbcharsetprober();
    var EUCJPDistributionAnalysis = require_chardistribution().EUCJPDistributionAnalysis;
    var EUCJPContextAnalysis = require_jpcntx().EUCJPContextAnalysis;
    var EUCJPSMModel = require_eucjp2();
    var constants4 = require_constants();
    var logger27 = require_logger();
    function EUCJPProber() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init2() {
        self2._mCodingSM = new CodingStateMachine(EUCJPSMModel);
        self2._mDistributionAnalyzer = new EUCJPDistributionAnalysis();
        self2._mContextAnalyzer = new EUCJPContextAnalysis();
        self2.reset();
      }
      this.reset = function() {
        EUCJPProber.prototype.reset.apply(this);
        this._mContextAnalyzer.reset();
      };
      this.getCharsetName = function() {
        return "EUC-JP";
      };
      this.feed = function(aBuf) {
        var aLen = aBuf.length;
        for (var i = 0; i < aLen; i++) {
          var codingState = this._mCodingSM.nextState(aBuf[i]);
          if (codingState == constants4.error) {
            logger27.log(this.getCharsetName() + " prober hit error at byte " + i + "\n");
            this._mState = constants4.notMe;
            break;
          } else if (codingState == constants4.itsMe) {
            this._mState = constants4.foundIt;
            break;
          } else if (codingState == constants4.start) {
            var charLen = this._mCodingSM.getCurrentCharLen();
            if (i == 0) {
              this._mLastChar[1] = aBuf[0];
              var lastCharStr = this._mLastChar.join("");
              this._mContextAnalyzer.feed(lastCharStr, charLen);
              this._mDistributionAnalyzer.feed(lastCharStr, charLen);
            } else {
              this._mContextAnalyzer.feed(aBuf.slice(i - 1, i + 1), charLen);
              this._mDistributionAnalyzer.feed(aBuf.slice(i - 1, i + 1), charLen);
            }
          }
        }
        this._mLastChar[0] = aBuf[aLen - 1];
        if (this.getState() == constants4.detecting) {
          if (this._mContextAnalyzer.gotEnoughData() && this.getConfidence() > constants4.SHORTCUT_THRESHOLD) {
            this._mState = constants4.foundIt;
          }
        }
        return this.getState();
      };
      this.getConfidence = function() {
        var contxtCf = this._mContextAnalyzer.getConfidence();
        var distribCf = this._mDistributionAnalyzer.getConfidence();
        return Math.max(contxtCf, distribCf);
      };
      init2();
    }
    EUCJPProber.prototype = new MultiByteCharSetProber();
    module2.exports = EUCJPProber;
  }
});

