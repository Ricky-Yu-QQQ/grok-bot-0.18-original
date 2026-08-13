// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/iconv-lite@0.7.0/node_modules/iconv-lite/lib/index.js
var require_lib = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/iconv-lite@0.7.0/node_modules/iconv-lite/lib/index.js"(exports2, module2) {
    "use strict";
    var Buffer3 = require_safer().Buffer;
    var bomHandling = require_bom_handling();
    var mergeModules = require_merge_exports();
    var iconv3 = module2.exports;
    iconv3.encodings = null;
    iconv3.defaultCharUnicode = "\uFFFD";
    iconv3.defaultCharSingleByte = "?";
    iconv3.encode = function encode4(str2, encoding, options) {
      str2 = "" + (str2 || "");
      var encoder = iconv3.getEncoder(encoding, options);
      var res = encoder.write(str2);
      var trail = encoder.end();
      return trail && trail.length > 0 ? Buffer3.concat([res, trail]) : res;
    };
    iconv3.decode = function decode4(buf, encoding, options) {
      if (typeof buf === "string") {
        if (!iconv3.skipDecodeWarning) {
          console.error("Iconv-lite warning: decode()-ing strings is deprecated. Refer to https://github.com/ashtuchkin/iconv-lite/wiki/Use-Buffers-when-decoding");
          iconv3.skipDecodeWarning = true;
        }
        buf = Buffer3.from("" + (buf || ""), "binary");
      }
      var decoder = iconv3.getDecoder(encoding, options);
      var res = decoder.write(buf);
      var trail = decoder.end();
      return trail ? res + trail : res;
    };
    iconv3.encodingExists = function encodingExists(enc) {
      try {
        iconv3.getCodec(enc);
        return true;
      } catch (e) {
        return false;
      }
    };
    iconv3.toEncoding = iconv3.encode;
    iconv3.fromEncoding = iconv3.decode;
    iconv3._codecDataCache = { __proto__: null };
    iconv3.getCodec = function getCodec(encoding) {
      if (!iconv3.encodings) {
        var raw = require_encodings();
        iconv3.encodings = { __proto__: null };
        mergeModules(iconv3.encodings, raw);
      }
      var enc = iconv3._canonicalizeEncoding(encoding);
      var codecOptions = {};
      while (true) {
        var codec2 = iconv3._codecDataCache[enc];
        if (codec2) {
          return codec2;
        }
        var codecDef = iconv3.encodings[enc];
        switch (typeof codecDef) {
          case "string":
            enc = codecDef;
            break;
          case "object":
            for (var key in codecDef) {
              codecOptions[key] = codecDef[key];
            }
            if (!codecOptions.encodingName) {
              codecOptions.encodingName = enc;
            }
            enc = codecDef.type;
            break;
          case "function":
            if (!codecOptions.encodingName) {
              codecOptions.encodingName = enc;
            }
            codec2 = new codecDef(codecOptions, iconv3);
            iconv3._codecDataCache[codecOptions.encodingName] = codec2;
            return codec2;
          default:
            throw new Error("Encoding not recognized: '" + encoding + "' (searched as: '" + enc + "')");
        }
      }
    };
    iconv3._canonicalizeEncoding = function(encoding) {
      return ("" + encoding).toLowerCase().replace(/:\d{4}$|[^0-9a-z]/g, "");
    };
    iconv3.getEncoder = function getEncoder(encoding, options) {
      var codec2 = iconv3.getCodec(encoding);
      var encoder = new codec2.encoder(options, codec2);
      if (codec2.bomAware && options && options.addBOM) {
        encoder = new bomHandling.PrependBOM(encoder, options);
      }
      return encoder;
    };
    iconv3.getDecoder = function getDecoder(encoding, options) {
      var codec2 = iconv3.getCodec(encoding);
      var decoder = new codec2.decoder(options, codec2);
      if (codec2.bomAware && !(options && options.stripBOM === false)) {
        decoder = new bomHandling.StripBOM(decoder, options);
      }
      return decoder;
    };
    iconv3.enableStreamingAPI = function enableStreamingAPI(streamModule2) {
      if (iconv3.supportsStreams) {
        return;
      }
      var streams = require_streams()(streamModule2);
      iconv3.IconvLiteEncoderStream = streams.IconvLiteEncoderStream;
      iconv3.IconvLiteDecoderStream = streams.IconvLiteDecoderStream;
      iconv3.encodeStream = function encodeStream(encoding, options) {
        return new iconv3.IconvLiteEncoderStream(iconv3.getEncoder(encoding, options), options);
      };
      iconv3.decodeStream = function decodeStream(encoding, options) {
        return new iconv3.IconvLiteDecoderStream(iconv3.getDecoder(encoding, options), options);
      };
      iconv3.supportsStreams = true;
    };
    var streamModule;
    try {
      streamModule = require("stream");
    } catch (e) {
    }
    if (streamModule && streamModule.Transform) {
      iconv3.enableStreamingAPI(streamModule);
    } else {
      iconv3.encodeStream = iconv3.decodeStream = function() {
        throw new Error("iconv-lite Streaming API is not enabled. Use iconv.enableStreamingAPI(require('stream')); to enable it.");
      };
    }
    if (false) {
      console.error("iconv-lite warning: js files use non-utf8 encoding. See https://github.com/ashtuchkin/iconv-lite/wiki/Javascript-source-file-encodings for more info.");
    }
  }
});

