// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/image-type@4.1.0/node_modules/image-type/index.js
var require_image_type = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/image-type@4.1.0/node_modules/image-type/index.js"(exports2, module2) {
    "use strict";
    var fileType3 = require_file_type();
    var imageExts = /* @__PURE__ */ new Set([
      "jpg",
      "png",
      "gif",
      "webp",
      "flif",
      "cr2",
      "tif",
      "bmp",
      "jxr",
      "psd",
      "ico",
      "bpg",
      "jp2",
      "jpm",
      "jpx",
      "heic",
      "cur",
      "dcm"
    ]);
    var imageType2 = (input) => {
      const ret = fileType3(input);
      return imageExts.has(ret && ret.ext) ? ret : null;
    };
    module2.exports = imageType2;
    module2.exports.default = imageType2;
    Object.defineProperty(imageType2, "minimumBytes", { value: fileType3.minimumBytes });
  }
});

