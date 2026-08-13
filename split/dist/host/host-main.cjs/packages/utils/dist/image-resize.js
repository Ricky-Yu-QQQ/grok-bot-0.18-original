// ../packages/utils/dist/image-resize.js
var __awaiter19, MAX_IMAGE_DIMENSION, MAX_WEBP_IMAGE_DIMENSION, MAX_IMAGE_SIZE_BYTES, toUint8Array, getMimeType, targetDimensions, resizeWebp, resizeImageBufferIfNeeded;
var init_image_resize = __esm({
  "../packages/utils/dist/image-resize.js"() {
    "use strict";
    init_jimp_minimal();
    init_webp_codec();
    __awaiter19 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve30) {
          resolve30(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve30, reject2) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject2(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject2(e);
          }
        }
        function step(result) {
          result.done ? resolve30(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    MAX_IMAGE_DIMENSION = 1024;
    MAX_WEBP_IMAGE_DIMENSION = 1280;
    MAX_IMAGE_SIZE_BYTES = 1024 * 1024;
    toUint8Array = (buffer) => {
      return new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    };
    getMimeType = (image2) => {
      switch (image2.mime) {
        case "image/png":
          return "image/png";
        case "image/bmp":
          return "image/bmp";
        case "image/tiff":
          return "image/tiff";
        case "image/x-ms-bmp":
          return "image/x-ms-bmp";
        case "image/gif":
          return "image/gif";
        case "image/jpeg":
          return "image/jpeg";
        default:
          return "image/png";
      }
    };
    targetDimensions = (width, height, maxDimension = MAX_IMAGE_DIMENSION) => {
      let newWidth = width;
      let newHeight = height;
      if (width > height) {
        if (width > maxDimension) {
          newWidth = maxDimension;
          newHeight = Math.max(1, Math.round(height * maxDimension / width));
        }
      } else {
        if (height > maxDimension) {
          newHeight = maxDimension;
          newWidth = Math.max(1, Math.round(width * maxDimension / height));
        }
      }
      return {
        width: newWidth,
        height: newHeight,
        needsResize: newWidth !== width || newHeight !== height
      };
    };
    resizeWebp = (imageData) => __awaiter19(void 0, void 0, void 0, function* () {
      const dimensions = readWebpDimensions(imageData);
      const withinDimensionCap = dimensions !== void 0 && !targetDimensions(dimensions.width, dimensions.height, MAX_WEBP_IMAGE_DIMENSION).needsResize;
      if (withinDimensionCap && imageData.length <= MAX_IMAGE_SIZE_BYTES) {
        return { data: toUint8Array(imageData), mimeType: "image/webp" };
      }
      const decoded = yield decodeWebp(imageData);
      const Jimp = yield getMinimalJimp();
      const image2 = Jimp.fromBitmap({
        data: Buffer.from(decoded.data),
        width: decoded.width,
        height: decoded.height
      });
      let { width, height, needsResize } = targetDimensions(image2.bitmap.width, image2.bitmap.height, MAX_WEBP_IMAGE_DIMENSION);
      if (needsResize) {
        image2.resize({ w: width, h: height });
      }
      let resultBuffer = yield encodeWebp({
        data: image2.bitmap.data,
        width: image2.bitmap.width,
        height: image2.bitmap.height
      });
      while (resultBuffer.length > MAX_IMAGE_SIZE_BYTES && width > 1 && height > 1) {
        width = Math.max(1, Math.round(width * 0.8));
        height = Math.max(1, Math.round(height * 0.8));
        image2.resize({ w: width, h: height });
        resultBuffer = yield encodeWebp({
          data: image2.bitmap.data,
          width: image2.bitmap.width,
          height: image2.bitmap.height
        });
      }
      return { data: toUint8Array(resultBuffer), mimeType: "image/webp" };
    });
    resizeImageBufferIfNeeded = (imageData) => __awaiter19(void 0, void 0, void 0, function* () {
      if (isWebp(imageData)) {
        return resizeWebp(imageData);
      }
      const Jimp = yield getMinimalJimp();
      const image2 = yield Jimp.read(imageData);
      const sourceMimeType = getMimeType(image2);
      const { width, height, needsResize } = targetDimensions(image2.width, image2.height);
      if (!needsResize && imageData.length <= MAX_IMAGE_SIZE_BYTES) {
        return {
          data: toUint8Array(imageData),
          mimeType: sourceMimeType
        };
      }
      let newWidth = width;
      let newHeight = height;
      if (needsResize) {
        image2.resize({ w: newWidth, h: newHeight });
      }
      let resultBuffer = yield image2.getBuffer(sourceMimeType);
      while (resultBuffer.length > MAX_IMAGE_SIZE_BYTES && newWidth > 1 && newHeight > 1) {
        newWidth = Math.max(1, Math.round(newWidth * 0.8));
        newHeight = Math.max(1, Math.round(newHeight * 0.8));
        image2.resize({ w: newWidth, h: newHeight });
        resultBuffer = yield image2.getBuffer(sourceMimeType);
      }
      return { data: toUint8Array(resultBuffer), mimeType: sourceMimeType };
    });
  }
});

