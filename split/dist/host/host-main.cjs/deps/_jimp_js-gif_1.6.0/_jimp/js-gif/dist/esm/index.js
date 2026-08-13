// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+js-gif@1.6.0/node_modules/@jimp/js-gif/dist/esm/index.js
var esm_exports7 = {};
__export(esm_exports7, {
  default: () => gif
});
function gif() {
  return {
    mime: "image/gif",
    encode: async (bitmap) => {
      const gif2 = new import_gifwrap.BitmapImage(bitmap);
      import_gifwrap.GifUtil.quantizeDekker(gif2, 256);
      const newFrame = new import_gifwrap.GifFrame(bitmap);
      const gifCodec = new import_gifwrap.GifCodec();
      const newGif = await gifCodec.encodeGif([newFrame], {});
      return newGif.buffer;
    },
    decode: (data) => {
      const gifObj = new import_omggif.default.GifReader(data);
      const gifData = Buffer.alloc(gifObj.width * gifObj.height * 4);
      gifObj.decodeAndBlitFrameRGBA(0, gifData);
      return {
        data: gifData,
        width: gifObj.width,
        height: gifObj.height
      };
    }
  };
}
var import_omggif, import_gifwrap;
var init_esm13 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+js-gif@1.6.0/node_modules/@jimp/js-gif/dist/esm/index.js"() {
    import_omggif = __toESM(require_omggif(), 1);
    import_gifwrap = __toESM(require_src2(), 1);
  }
});

