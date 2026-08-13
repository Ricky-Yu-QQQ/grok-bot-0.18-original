// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gifwrap@0.10.1/node_modules/gifwrap/src/gifframe.js
var require_gifframe = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gifwrap@0.10.1/node_modules/gifwrap/src/gifframe.js"(exports2) {
    "use strict";
    var BitmapImage2 = require_bitmapimage();
    var { GifError: GifError2 } = require_gif();
    var GifFrame2 = class _GifFrame extends BitmapImage2 {
      // xOffset - x offset of bitmap on GIF (defaults to 0)
      // yOffset - y offset of bitmap on GIF (defaults to 0)
      // disposalMethod - pixel disposal method when handling partial images
      // delayCentisecs - duration of frame in hundredths of a second
      // interlaced - whether the image is interlaced (defaults to false)
      /**
       * GifFrame is a class representing an image frame of a GIF. GIFs contain one or more instances of GifFrame.
       * 
       * Property | Description
       * --- | ---
       * xOffset | x-coord of position within GIF at which to render the image (defaults to 0)
       * yOffset | y-coord of position within GIF at which to render the image (defaults to 0)
       * disposalMethod | GIF disposal method; only relevant when the frames aren't all the same size (defaults to 2, disposing to background color)
       * delayCentisecs | duration of the frame in hundreths of a second
       * interlaced | boolean indicating whether the frame renders interlaced
       * 
       * Its constructor supports the following signatures:
       * 
       * * new GifFrame(bitmap: {width: number, height: number, data: Buffer}, options?)
       * * new GifFrame(bitmapImage: BitmapImage, options?)
       * * new GifFrame(width: number, height: number, buffer: Buffer, options?)
       * * new GifFrame(width: number, height: number, backgroundRGBA?: number, options?)
       * * new GifFrame(frame: GifFrame)
       * 
       * See the base class BitmapImage for a discussion of all parameters but `options` and `frame`. `options` is an optional argument providing initial values for the above-listed GifFrame properties. Each property within option is itself optional.
       * 
       * Provide a `frame` to the constructor to create a clone of the provided frame. The new frame includes a copy of the provided frame's pixel data so that each can subsequently be modified without affecting each other.
       */
      constructor(...args) {
        super(...args);
        if (args[0] instanceof _GifFrame) {
          const source = args[0];
          this.xOffset = source.xOffset;
          this.yOffset = source.yOffset;
          this.disposalMethod = source.disposalMethod;
          this.delayCentisecs = source.delayCentisecs;
          this.interlaced = source.interlaced;
        } else {
          const lastArg = args[args.length - 1];
          let options2 = {};
          if (typeof lastArg === "object" && !(lastArg instanceof BitmapImage2)) {
            options2 = lastArg;
          }
          this.xOffset = options2.xOffset || 0;
          this.yOffset = options2.yOffset || 0;
          this.disposalMethod = options2.disposalMethod !== void 0 ? options2.disposalMethod : _GifFrame.DisposeToBackgroundColor;
          this.delayCentisecs = options2.delayCentisecs || 8;
          this.interlaced = options2.interlaced || false;
        }
      }
      /**
       * Get a summary of the colors found within the frame. The return value is an object of the following form:
       * 
       * Property | Description
       * --- | ---
       * colors | An array of all the opaque colors found within the frame. Each color is given as an RGB number of the form 0xRRGGBB. The array is sorted by increasing number. Will be an empty array when the image is completely transparent.
       * usesTransparency | boolean indicating whether there are any transparent pixels within the frame. A pixel is considered transparent if its alpha value is 0x00.
       * indexCount | The number of color indexes required to represent this palette of colors. It is equal to the number of opaque colors plus one if the image includes transparency.
       * 
       * @return {object} An object representing a color palette as described above.
       */
      getPalette() {
        const colorSet = /* @__PURE__ */ new Set();
        const buf = this.bitmap.data;
        let i = 0;
        let usesTransparency = false;
        while (i < buf.length) {
          if (buf[i + 3] === 0) {
            usesTransparency = true;
          } else {
            const color = buf.readUInt32BE(i, true) >> 8 & 16777215;
            colorSet.add(color);
          }
          i += 4;
        }
        const colors = new Array(colorSet.size);
        const iter = colorSet.values();
        for (i = 0; i < colors.length; ++i) {
          colors[i] = iter.next().value;
        }
        colors.sort((a, b2) => a - b2);
        let indexCount = colors.length;
        if (usesTransparency) {
          ++indexCount;
        }
        return { colors, usesTransparency, indexCount };
      }
    };
    GifFrame2.DisposeToAnything = 0;
    GifFrame2.DisposeNothing = 1;
    GifFrame2.DisposeToBackgroundColor = 2;
    GifFrame2.DisposeToPrevious = 3;
    exports2.GifFrame = GifFrame2;
  }
});

