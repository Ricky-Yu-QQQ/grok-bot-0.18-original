// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/sjisprober.js
var require_sjisprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/sjisprober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var MultiByteCharSetProber = require_mbcharsetprober();
    var SJISSMModel = require_sjis();
    var SJISDistributionAnalysis = require_chardistribution().SJISDistributionAnalysis;
    var SJISContextAnalysis = require_jpcntx().SJISContextAnalysis;
    var constants3 = require_constants();
    var logger23 = require_logger();
    function SJISProber() {
      MultiByteCharSetProber.apply(this);
      var self2 = this;
      function init3() {
        self2._mCodingSM = new CodingStateMachine(SJISSMModel);
        self2._mDistributionAnalyzer = new SJISDistributionAnalysis();
        self2._mContextAnalyzer = new SJISContextAnalysis();
        self2.reset();
      }
      this.reset = function() {
        SJISProber.prototype.reset.apply(this);
        this._mContextAnalyzer.reset();
      };
      this.getCharsetName = function() {
        return "SHIFT_JIS";
      };
      this.feed = function(aBuf) {
        var aLen = aBuf.length;
        for (var i = 0; i < aLen; i++) {
          var codingState = this._mCodingSM.nextState(aBuf[i]);
          if (codingState == constants3.error) {
            logger23.log(this.getCharsetName() + " prober hit error at byte " + i + "\n");
            this._mState = constants3.notMe;
            break;
          } else if (codingState == constants3.itsMe) {
            this._mState = constants3.foundIt;
            break;
          } else if (codingState == constants3.start) {
            var charLen = this._mCodingSM.getCurrentCharLen();
            if (i == 0) {
              this._mLastChar[1] = aBuf[0];
              this._mContextAnalyzer.feed(this._mLastChar.slice(2 - charLen).join(""), charLen);
              this._mDistributionAnalyzer.feed(this._mLastChar.join(""), charLen);
            } else {
              this._mContextAnalyzer.feed(aBuf.slice(i + 1 - charLen, i + 3 - charLen), charLen);
              this._mDistributionAnalyzer.feed(aBuf.slice(i - 1, i + 1), charLen);
            }
          }
        }
        this._mLastChar[0] = aBuf[aLen - 1];
        if (this.getState() == constants3.detecting) {
          if (this._mContextAnalyzer.gotEnoughData() && this.getConfidence() > constants3.SHORTCUT_THRESHOLD) {
            this._mState = constants3.foundIt;
          }
        }
        return this.getState();
      };
      this.getConfidence = function() {
        var contxtCf = this._mContextAnalyzer.getConfidence();
        var distribCf = this._mDistributionAnalyzer.getConfidence();
        return Math.max(contxtCf, distribCf);
      };
      init3();
    }
    SJISProber.prototype = new MultiByteCharSetProber();
    module2.exports = SJISProber;
  }
});

