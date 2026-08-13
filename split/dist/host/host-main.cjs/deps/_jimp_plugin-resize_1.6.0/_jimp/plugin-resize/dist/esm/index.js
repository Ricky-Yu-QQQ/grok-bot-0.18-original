// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+plugin-resize@1.6.0/node_modules/@jimp/plugin-resize/dist/esm/index.js
var esm_exports9 = {};
__export(esm_exports9, {
  ResizeStrategy: () => ResizeStrategy,
  methods: () => methods
});
var ResizeOptionsSchema, ScaleToFitOptionsSchema, ScaleComplexOptionsSchema, methods;
var init_esm15 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+plugin-resize@1.6.0/node_modules/@jimp/plugin-resize/dist/esm/index.js"() {
    init_constants3();
    init_zod();
    init_resize();
    init_resize2();
    init_constants3();
    ResizeOptionsSchema = external_exports.union([
      external_exports.object({
        /** the width to resize the image to */
        w: external_exports.number().min(0),
        /** the height to resize the image to */
        h: external_exports.number().min(0).optional(),
        /** a scaling method (e.g. ResizeStrategy.BEZIER) */
        mode: external_exports.nativeEnum(ResizeStrategy).optional()
      }),
      external_exports.object({
        /** the width to resize the image to */
        w: external_exports.number().min(0).optional(),
        /** the height to resize the image to */
        h: external_exports.number().min(0),
        /** a scaling method (e.g. ResizeStrategy.BEZIER) */
        mode: external_exports.nativeEnum(ResizeStrategy).optional()
      })
    ]);
    ScaleToFitOptionsSchema = external_exports.object({
      /** the width to resize the image to */
      w: external_exports.number().min(0),
      /** the height to resize the image to */
      h: external_exports.number().min(0),
      /** a scaling method (e.g. Jimp.RESIZE_BEZIER) */
      mode: external_exports.nativeEnum(ResizeStrategy).optional()
    });
    ScaleComplexOptionsSchema = external_exports.object({
      /** the width to resize the image to */
      f: external_exports.number().min(0),
      /** a scaling method (e.g. Jimp.RESIZE_BEZIER) */
      mode: external_exports.nativeEnum(ResizeStrategy).optional()
    });
    methods = {
      /**
       * Resizes the image to a set width and height using a 2-pass bilinear algorithm
       * @example
       * ```ts
       * import { Jimp } from "jimp";
       *
       * const image = await Jimp.read("test/image.png");
       *
       * image.resize({ w: 150 });
       * ```
       */
      resize(image2, options2) {
        const { mode } = ResizeOptionsSchema.parse(options2);
        let w2;
        let h;
        if (typeof options2.w === "number") {
          w2 = options2.w;
          h = options2.h ?? image2.bitmap.height * (w2 / image2.bitmap.width);
        } else if (typeof options2.h === "number") {
          h = options2.h;
          w2 = options2.w ?? image2.bitmap.width * (h / image2.bitmap.height);
        } else {
          throw new Error("w must be a number");
        }
        w2 = Math.round(w2) || 1;
        h = Math.round(h) || 1;
        if (mode && typeof operations[mode] === "function") {
          const dst = {
            data: Buffer.alloc(w2 * h * 4),
            width: w2,
            height: h
          };
          operations[mode](image2.bitmap, dst);
          image2.bitmap = dst;
        } else {
          const resize = new resize_default(image2.bitmap.width, image2.bitmap.height, w2, h, true, true, (buffer) => {
            image2.bitmap.data = Buffer.from(buffer);
            image2.bitmap.width = w2;
            image2.bitmap.height = h;
          });
          resize.resize(image2.bitmap.data);
        }
        return image2;
      },
      /**
       * Uniformly scales the image by a factor.
       * @param f the factor to scale the image by
       * @param mode (optional) a scaling method (e.g. Jimp.RESIZE_BEZIER)
       * @example
       * ```ts
       * import { Jimp } from "jimp";
       *
       * const image = await Jimp.read("test/image.png");
       *
       * image.scale(0.5);
       * ```
       */
      scale(image2, options2) {
        const { f: f2, mode } = typeof options2 === "number" ? { f: options2 } : ScaleComplexOptionsSchema.parse(options2);
        const w2 = image2.bitmap.width * f2;
        const h = image2.bitmap.height * f2;
        return this.resize(image2, { w: w2, h, mode });
      },
      /**
       * Scale the image to the largest size that fits inside the rectangle that has the given width and height.
       * @param w the width to resize the image to
       * @param h the height to resize the image to
       * @param mode a scaling method (e.g. ResizeStrategy.BEZIER)
       * @example
       * ```ts
       * import { Jimp } from "jimp";
       *
       * const image = await Jimp.read("test/image.png");
       *
       * image.scaleToFit(100, 100);
       * ```
       */
      scaleToFit(image2, options2) {
        const { h, w: w2, mode } = ScaleToFitOptionsSchema.parse(options2);
        const f2 = w2 / h > image2.bitmap.width / image2.bitmap.height ? h / image2.bitmap.height : w2 / image2.bitmap.width;
        return this.scale(image2, { f: f2, mode });
      }
    };
  }
});

