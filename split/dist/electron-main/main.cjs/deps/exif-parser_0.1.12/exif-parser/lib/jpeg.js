// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/jpeg.js
var require_jpeg = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/jpeg.js"(exports2, module2) {
    module2.exports = {
      parseSections: function(stream3, iterator) {
        var len, markerType;
        stream3.setBigEndian(true);
        while (stream3.remainingLength() > 0 && markerType !== 218) {
          if (stream3.nextUInt8() !== 255) {
            throw new Error("Invalid JPEG section offset");
          }
          markerType = stream3.nextUInt8();
          if (markerType >= 208 && markerType <= 217 || markerType === 218) {
            len = 0;
          } else {
            len = stream3.nextUInt16() - 2;
          }
          iterator(markerType, stream3.branch(0, len));
          stream3.skip(len);
        }
      },
      //stream should be located after SOF section size and in big endian mode, like passed to parseSections iterator
      getSizeFromSOFSection: function(stream3) {
        stream3.skip(1);
        return {
          height: stream3.nextUInt16(),
          width: stream3.nextUInt16()
        };
      },
      getSectionName: function(markerType) {
        var name, index;
        switch (markerType) {
          case 216:
            name = "SOI";
            break;
          case 196:
            name = "DHT";
            break;
          case 219:
            name = "DQT";
            break;
          case 221:
            name = "DRI";
            break;
          case 218:
            name = "SOS";
            break;
          case 254:
            name = "COM";
            break;
          case 217:
            name = "EOI";
            break;
          default:
            if (markerType >= 224 && markerType <= 239) {
              name = "APP";
              index = markerType - 224;
            } else if (markerType >= 192 && markerType <= 207 && markerType !== 196 && markerType !== 200 && markerType !== 204) {
              name = "SOF";
              index = markerType - 192;
            } else if (markerType >= 208 && markerType <= 215) {
              name = "RST";
              index = markerType - 208;
            }
            break;
        }
        var nameStruct = {
          name
        };
        if (typeof index === "number") {
          nameStruct.index = index;
        }
        return nameStruct;
      }
    };
  }
});

