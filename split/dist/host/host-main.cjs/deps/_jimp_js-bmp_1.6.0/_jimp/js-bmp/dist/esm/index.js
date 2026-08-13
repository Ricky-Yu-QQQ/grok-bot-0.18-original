// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+js-bmp@1.6.0/node_modules/@jimp/js-bmp/dist/esm/index.js
var esm_exports5 = {};
__export(esm_exports5, {
  BmpCompression: () => BmpCompression,
  default: () => bmp,
  msBmp: () => msBmp
});
function encode2(image2, options2 = {}) {
  scan({ bitmap: image2 }, 0, 0, image2.width, image2.height, function(_2, __, index) {
    const red = image2.data[index + 0];
    const green = image2.data[index + 1];
    const blue = image2.data[index + 2];
    const alpha = image2.data[index + 3];
    image2.data[index + 0] = alpha;
    image2.data[index + 1] = blue;
    image2.data[index + 2] = green;
    image2.data[index + 3] = red;
  });
  return encode({ ...image2, ...options2 }).data;
}
function decode2(data, options2) {
  const result = decode(data, options2);
  scan({ bitmap: result }, 0, 0, result.width, result.height, function(_2, __, index) {
    const blue = result.data[index + 1];
    const green = result.data[index + 2];
    const red = result.data[index + 3];
    result.data[index + 0] = red;
    result.data[index + 1] = green;
    result.data[index + 2] = blue;
    result.data[index + 3] = 255;
  });
  return result;
}
function msBmp() {
  return {
    mime: "image/x-ms-bmp",
    encode: encode2,
    decode: decode2
  };
}
function bmp() {
  return {
    mime: "image/bmp",
    encode: encode2,
    decode: decode2
  };
}
var init_esm12 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+js-bmp@1.6.0/node_modules/@jimp/js-bmp/dist/esm/index.js"() {
    init_esm11();
    init_esm6();
    init_esm11();
  }
});

