// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/mbcharsetprober.js
var require_mbcharsetprober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/mbcharsetprober.js"(exports2, module2) {
    var CharSetProber = require_charsetprober();
    var constants4 = require_constants();
    var logger27 = require_logger();
    function MultiByteCharSetProber() {
      CharSetProber.apply(this);
      var self2 = this;
      function init2() {
        self2._mDistributionAnalyzer = null;
        self2._mCodingSM = null;
        self2._mLastChar = ["\0", "\0"];
      }
      this.reset = function() {
        MultiByteCharSetProber.prototype.reset.apply(this);
        if (this._mCodingSM) {
          this._mCodingSM.reset();
        }
        if (this._mDistributionAnalyzer) {
          this._mDistributionAnalyzer.reset();
        }
        this._mLastChar = ["\0", "\0"];
      };
      this.getCharsetName = function() {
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
              this._mDistributionAnalyzer.feed(this._mLastChar.join(""), charLen);
            } else {
              this._mDistributionAnalyzer.feed(aBuf.slice(i - 1, i + 1), charLen);
            }
          }
        }
        this._mLastChar[0] = aBuf[aLen - 1];
        if (this.getState() == constants4.detecting) {
          if (this._mDistributionAnalyzer.gotEnoughData() && this.getConfidence() > constants4.SHORTCUT_THRESHOLD) {
            this._mState = constants4.foundIt;
          }
        }
        return this.getState();
      };
      this.getConfidence = function() {
        return this._mDistributionAnalyzer.getConfidence();
      };
    }
    MultiByteCharSetProber.prototype = new CharSetProber();
    module2.exports = MultiByteCharSetProber;
  }
});

