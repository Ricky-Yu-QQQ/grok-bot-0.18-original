// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/index.js
var require_exif_parser = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/index.js"(exports2, module2) {
    var Parser3 = require_parser();
    function getGlobal2() {
      return (1, eval)("this");
    }
    module2.exports = {
      create: function(buffer, global2) {
        global2 = global2 || getGlobal2();
        if (buffer instanceof global2.ArrayBuffer) {
          var DOMBufferStream = require_dom_bufferstream();
          return new Parser3(new DOMBufferStream(buffer, 0, buffer.byteLength, true, global2));
        } else {
          var NodeBufferStream = require_bufferstream();
          return new Parser3(new NodeBufferStream(buffer, 0, buffer.length, true));
        }
      }
    };
  }
});

