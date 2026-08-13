// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/utils/image-bitmap.js
function getExifOrientation(img) {
  const _exif = img._exif;
  return _exif && _exif.tags && _exif.tags.Orientation || 1;
}
function getExifOrientationTransformation(img) {
  const w2 = img.bitmap.width;
  const h = img.bitmap.height;
  switch (getExifOrientation(img)) {
    case 1:
      return null;
    case 2:
      return function(x, y) {
        return [w2 - x - 1, y];
      };
    case 3:
      return function(x, y) {
        return [w2 - x - 1, h - y - 1];
      };
    case 4:
      return function(x, y) {
        return [x, h - y - 1];
      };
    case 5:
      return function(x, y) {
        return [y, x];
      };
    case 6:
      return function(x, y) {
        return [y, h - x - 1];
      };
    case 7:
      return function(x, y) {
        return [w2 - y - 1, h - x - 1];
      };
    case 8:
      return function(x, y) {
        return [w2 - y - 1, x];
      };
    default:
      return null;
  }
}
function transformBitmap(img, width, height, transformation) {
  const _data = img.bitmap.data;
  const _width = img.bitmap.width;
  const data = Buffer.alloc(_data.length);
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      const [_x, _y] = transformation(x, y);
      const idx = width * y + x << 2;
      const _idx = _width * _y + _x << 2;
      const pixel2 = _data.readUInt32BE(_idx);
      data.writeUInt32BE(pixel2, idx);
    }
  }
  img.bitmap.data = data;
  img.bitmap.width = width;
  img.bitmap.height = height;
  img._exif.tags.Orientation = 1;
}
function exifRotate(img) {
  if (getExifOrientation(img) < 2) {
    return;
  }
  const transformation = getExifOrientationTransformation(img);
  const swapDimensions = getExifOrientation(img) > 4;
  const newWidth = swapDimensions ? img.bitmap.height : img.bitmap.width;
  const newHeight = swapDimensions ? img.bitmap.width : img.bitmap.height;
  if (transformation) {
    transformBitmap(img, newWidth, newHeight, transformation);
  }
}
async function attemptExifRotate(image2, buffer) {
  try {
    image2._exif = import_exif_parser.default.create(buffer).parse();
    exifRotate(image2);
  } catch {
  }
}
var import_exif_parser;
var init_image_bitmap = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/utils/image-bitmap.js"() {
    import_exif_parser = __toESM(require_exif_parser(), 1);
  }
});

