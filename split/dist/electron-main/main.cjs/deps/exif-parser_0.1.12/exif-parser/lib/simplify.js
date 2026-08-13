// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/simplify.js
var require_simplify = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/simplify.js"(exports2, module2) {
    var exif = require_exif();
    var date8 = require_date();
    var degreeTags = [
      {
        section: exif.GPSIFD,
        type: 2,
        name: "GPSLatitude",
        refType: 1,
        refName: "GPSLatitudeRef",
        posVal: "N"
      },
      {
        section: exif.GPSIFD,
        type: 4,
        name: "GPSLongitude",
        refType: 3,
        refName: "GPSLongitudeRef",
        posVal: "E"
      }
    ];
    var dateTags = [
      {
        section: exif.SubIFD,
        type: 306,
        name: "ModifyDate"
      },
      {
        section: exif.SubIFD,
        type: 36867,
        name: "DateTimeOriginal"
      },
      {
        section: exif.SubIFD,
        type: 36868,
        name: "CreateDate"
      },
      {
        section: exif.SubIFD,
        type: 306,
        name: "ModifyDate"
      }
    ];
    module2.exports = {
      castDegreeValues: function(getTagValue, setTagValue2) {
        degreeTags.forEach(function(t) {
          var degreeVal = getTagValue(t);
          if (degreeVal) {
            var degreeRef = getTagValue({ section: t.section, type: t.refType, name: t.refName });
            var degreeNumRef = degreeRef === t.posVal ? 1 : -1;
            var degree = (degreeVal[0] + degreeVal[1] / 60 + degreeVal[2] / 3600) * degreeNumRef;
            setTagValue2(t, degree);
          }
        });
      },
      castDateValues: function(getTagValue, setTagValue2) {
        dateTags.forEach(function(t) {
          var dateStrVal = getTagValue(t);
          if (dateStrVal) {
            var timestamp2 = date8.parseExifDate(dateStrVal);
            if (typeof timestamp2 !== "undefined") {
              setTagValue2(t, timestamp2);
            }
          }
        });
      },
      simplifyValue: function(values, format4) {
        if (Array.isArray(values)) {
          values = values.map(function(value) {
            if (format4 === 10 || format4 === 5) {
              return value[0] / value[1];
            }
            return value;
          });
          if (values.length === 1) {
            values = values[0];
          }
        }
        return values;
      }
    };
  }
});

