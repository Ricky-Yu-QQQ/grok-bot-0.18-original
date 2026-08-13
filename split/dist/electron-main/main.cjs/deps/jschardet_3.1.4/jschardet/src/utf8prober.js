// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/utf8prober.js
var require_utf8prober = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/jschardet@3.1.4/node_modules/jschardet/src/utf8prober.js"(exports2, module2) {
    var CodingStateMachine = require_codingstatemachine();
    var CharSetProber = require_charsetprober();
    var constants4 = require_constants();
    var UTF8SMModel = require_utf8();
    function UTF8Prober() {
      CharSetProber.apply(this);
      var ONE_CHAR_PROB = 0.5;
      var self2 = this;
      function init2() {
        self2._mCodingSM = new CodingStateMachine(UTF8SMModel);
        self2.reset();
      }
      this.reset = function() {
        UTF8Prober.prototype.reset.apply(this);
        this._mCodingSM.reset();
        this._mNumOfMBChar = 0;
        this._mMBCharLen = 0;
        this._mFullLen = 0;
        this._mBasicAsciiLen = 0;
      };
      this.getCharsetName = function() {
        return "UTF-8";
      };
      this.feed = function(aBuf) {
        this._mFullLen += aBuf.length;
        for (var i = 0, c; i < aBuf.length; i++) {
          c = aBuf[i];
          var codingState = this._mCodingSM.nextState(c);
          if (codingState == constants4.error) {
            this._mState = constants4.notMe;
            break;
          } else if (codingState == constants4.itsMe) {
            this._mState = constants4.foundIt;
            break;
          } else if (codingState == constants4.start) {
            if (this._mCodingSM.getCurrentCharLen() >= 2) {
              this._mNumOfMBChar++;
              this._mMBCharLen += this._mCodingSM.getCurrentCharLen();
            } else if (c.charCodeAt(0) < 128) {
              this._mBasicAsciiLen++;
            }
          }
        }
        if (this.getState() == constants4.detecting) {
          if (this.getConfidence() > constants4.SHORTCUT_THRESHOLD) {
            this._mState = constants4.foundIt;
          }
        }
        return this.getState();
      };
      this.getConfidence = function() {
        var unlike = 0.99;
        var mbCharRatio = 0;
        var nonBasciAsciiLen = this._mFullLen - this._mBasicAsciiLen;
        if (nonBasciAsciiLen > 0) {
          mbCharRatio = this._mMBCharLen / nonBasciAsciiLen;
        }
        if (this._mNumOfMBChar < 6 && mbCharRatio <= 0.6) {
          unlike *= Math.pow(ONE_CHAR_PROB, this._mNumOfMBChar);
          return 1 - unlike;
        } else {
          return unlike;
        }
      };
      init2();
    }
    UTF8Prober.prototype = new CharSetProber();
    module2.exports = UTF8Prober;
  }
});

