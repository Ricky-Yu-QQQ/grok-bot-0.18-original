// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+js-png@1.6.0/node_modules/@jimp/js-png/dist/esm/index.js
var esm_exports3 = {};
__export(esm_exports3, {
  PNGColorType: () => PNGColorType,
  PNGFilterType: () => PNGFilterType,
  default: () => png
});
function png() {
  return {
    mime: "image/png",
    hasAlpha: true,
    encode: (bitmap, { deflateLevel = 9, deflateStrategy = 3, filterType = PNGFilterType.AUTO, colorType, inputHasAlpha = true, ...options2 } = {}) => {
      const png2 = new import_pngjs.PNG({
        width: bitmap.width,
        height: bitmap.height
      });
      png2.data = bitmap.data;
      return import_pngjs.PNG.sync.write(png2, {
        ...options2,
        deflateLevel,
        deflateStrategy,
        filterType,
        colorType: typeof colorType !== "undefined" ? colorType : inputHasAlpha ? PNGColorType.COLOR_ALPHA : PNGColorType.COLOR,
        inputHasAlpha
      });
    },
    decode: (data, options2) => {
      const result = import_pngjs.PNG.sync.read(data, options2);
      return {
        data: result.data,
        width: result.width,
        height: result.height
      };
    }
  };
}
var import_pngjs;
var init_esm9 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+js-png@1.6.0/node_modules/@jimp/js-png/dist/esm/index.js"() {
    import_pngjs = __toESM(require_png(), 1);
    init_constants2();
    init_constants2();
  }
});

