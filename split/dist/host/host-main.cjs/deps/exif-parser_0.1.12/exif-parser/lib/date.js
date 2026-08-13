// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/date.js
var require_date = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/date.js"(exports2, module2) {
    function parseNumber2(s3) {
      return parseInt(s3, 10);
    }
    var hours = 3600;
    var minutes = 60;
    function parseDateTimeParts(dateParts, timeParts) {
      dateParts = dateParts.map(parseNumber2);
      timeParts = timeParts.map(parseNumber2);
      var year = dateParts[0];
      var month = dateParts[1] - 1;
      var day = dateParts[2];
      var hours2 = timeParts[0];
      var minutes2 = timeParts[1];
      var seconds = timeParts[2];
      var date8 = Date.UTC(year, month, day, hours2, minutes2, seconds, 0);
      var timestamp2 = date8 / 1e3;
      return timestamp2;
    }
    function parseDateWithTimezoneFormat(dateTimeStr) {
      var dateParts = dateTimeStr.substr(0, 10).split("-");
      var timeParts = dateTimeStr.substr(11, 8).split(":");
      var timezoneStr = dateTimeStr.substr(19, 6);
      var timezoneParts = timezoneStr.split(":").map(parseNumber2);
      var timezoneOffset = timezoneParts[0] * hours + timezoneParts[1] * minutes;
      var timestamp2 = parseDateTimeParts(dateParts, timeParts);
      timestamp2 -= timezoneOffset;
      if (typeof timestamp2 === "number" && !isNaN(timestamp2)) {
        return timestamp2;
      }
    }
    function parseDateWithSpecFormat(dateTimeStr) {
      var parts = dateTimeStr.split(" "), dateParts = parts[0].split(":"), timeParts = parts[1].split(":");
      var timestamp2 = parseDateTimeParts(dateParts, timeParts);
      if (typeof timestamp2 === "number" && !isNaN(timestamp2)) {
        return timestamp2;
      }
    }
    function parseExifDate(dateTimeStr) {
      var isSpecFormat = dateTimeStr.length === 19 && dateTimeStr.charAt(4) === ":";
      var isTimezoneFormat = dateTimeStr.length === 25 && dateTimeStr.charAt(10) === "T";
      var timestamp2;
      if (isTimezoneFormat) {
        return parseDateWithTimezoneFormat(dateTimeStr);
      } else if (isSpecFormat) {
        return parseDateWithSpecFormat(dateTimeStr);
      }
    }
    module2.exports = {
      parseDateWithSpecFormat,
      parseDateWithTimezoneFormat,
      parseExifDate
    };
  }
});

