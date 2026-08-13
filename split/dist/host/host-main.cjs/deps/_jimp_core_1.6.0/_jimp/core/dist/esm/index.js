// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/index.js
var esm_exports2 = {};
__export(esm_exports2, {
  BlendMode: () => BlendMode,
  HorizontalAlign: () => HorizontalAlign,
  VerticalAlign: () => VerticalAlign,
  composite: () => composite,
  createJimp: () => createJimp,
  getExifOrientation: () => getExifOrientation
});
function bufferFromArrayBuffer(arrayBuffer) {
  const buffer = Buffer.alloc(arrayBuffer.byteLength);
  const view = new Uint8Array(arrayBuffer);
  for (let i = 0; i < buffer.length; ++i) {
    buffer[i] = view[i];
  }
  return buffer;
}
function createJimp({ plugins: pluginsArg, formats: formatsArg } = {}) {
  const plugins = pluginsArg || [];
  const formats = (formatsArg || []).map((format3) => format3());
  const CustomJimp = class Jimp {
    /**
     * The bitmap data of the image
     */
    bitmap = emptyBitmap;
    /**  Default color to use for new pixels */
    background = 0;
    /** Formats that can be used with Jimp */
    formats = [];
    /** The original MIME type of the image */
    mime;
    constructor(options2 = emptyBitmap) {
      this.formats = formats;
      if ("data" in options2) {
        this.bitmap = options2;
      } else {
        this.bitmap = {
          data: Buffer.alloc(options2.width * options2.height * 4),
          width: options2.width,
          height: options2.height
        };
        if (options2.color) {
          this.background = typeof options2.color === "string" ? cssColorToHex(options2.color) : options2.color;
          for (let i = 0; i < this.bitmap.data.length; i += 4) {
            this.bitmap.data.writeUInt32BE(this.background, i);
          }
        }
      }
      for (const methods2 of plugins) {
        for (const key in methods2) {
          this[key] = (...args) => {
            const result = methods2[key]?.(this, ...args);
            if (typeof result === "object" && "bitmap" in result) {
              this.bitmap = result.bitmap;
              return this;
            }
            return result;
          };
        }
      }
    }
    /**
     * Create a Jimp instance from a URL, a file path, or a Buffer
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * // Read from a file path
     * const image = await Jimp.read("test/image.png");
     *
     * // Read from a URL
     * const image = await Jimp.read("https://upload.wikimedia.org/wikipedia/commons/0/01/Bot-Test.jpg");
     * ```
     */
    static async read(url3, options2) {
      if (Buffer.isBuffer(url3) || url3 instanceof ArrayBuffer) {
        return this.fromBuffer(url3);
      }
      if ((0, import_fs2.existsSync)(url3)) {
        return this.fromBuffer(await readFile2(url3));
      }
      const [fetchErr, response] = await (0, import_await_to_js.to)(fetch(url3));
      if (fetchErr) {
        throw new Error(`Could not load Buffer from URL: ${url3}`);
      }
      if (!response.ok) {
        throw new Error(`HTTP Status ${response.status} for url ${url3}`);
      }
      const [arrayBufferErr, data] = await (0, import_await_to_js.to)(response.arrayBuffer());
      if (arrayBufferErr) {
        throw new Error(`Could not load Buffer from ${url3}`);
      }
      const buffer = bufferFromArrayBuffer(data);
      return this.fromBuffer(buffer, options2);
    }
    /**
     * Create a Jimp instance from a bitmap.
     * The difference between this and just using the constructor is that this will
     * convert raw image data into the bitmap format that Jimp uses.
     *
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = Jimp.fromBitmap({
     *   data: Buffer.from([
     *     0xffffffff, 0xffffffff, 0xffffffff,
     *     0xffffffff, 0xffffffff, 0xffffffff,
     *     0xffffffff, 0xffffffff, 0xffffffff,
     *   ]),
     *   width: 3,
     *   height: 3,
     * });
     * ```
     */
    static fromBitmap(bitmap) {
      let data;
      if (bitmap.data instanceof Buffer) {
        data = Buffer.from(bitmap.data);
      }
      if (bitmap.data instanceof Uint8Array || bitmap.data instanceof Uint8ClampedArray) {
        data = Buffer.from(bitmap.data.buffer);
      }
      if (Array.isArray(bitmap.data)) {
        data = Buffer.concat(bitmap.data.map((hex3) => Buffer.from(hex3.toString(16).padStart(8, "0"), "hex")));
      }
      if (!data) {
        throw new Error("data must be a Buffer");
      }
      if (typeof bitmap.height !== "number" || typeof bitmap.width !== "number") {
        throw new Error("bitmap must have width and height");
      }
      return new CustomJimp({
        height: bitmap.height,
        width: bitmap.width,
        data
      });
    }
    /**
     * Parse a bitmap with the loaded image types.
     *
     * @param buffer Raw image data
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const buffer = await fs.readFile("test/image.png");
     * const image = await Jimp.fromBuffer(buffer);
     * ```
     */
    static async fromBuffer(buffer, options2) {
      const actualBuffer = buffer instanceof ArrayBuffer ? bufferFromArrayBuffer(buffer) : buffer;
      const mime2 = await import_core2.default.fromBuffer(actualBuffer);
      if (!mime2 || !mime2.mime) {
        throw new Error("Could not find MIME for Buffer");
      }
      const format3 = formats.find((format4) => format4.mime === mime2.mime);
      if (!format3 || !format3.decode) {
        throw new Error(`Mime type ${mime2.mime} does not support decoding`);
      }
      const image2 = new CustomJimp(await format3.decode(actualBuffer, options2?.[format3.mime]));
      image2.mime = mime2.mime;
      attemptExifRotate(image2, actualBuffer);
      return image2;
    }
    /**
     * Nicely format Jimp object when sent to the console e.g. console.log(image)
     * @returns Pretty printed jimp object
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = await Jimp.read("test/image.png");
     *
     * console.log(image);
     * ```
     */
    inspect() {
      return "<Jimp " + (this.bitmap === emptyBitmap ? "pending..." : this.bitmap.width + "x" + this.bitmap.height) + ">";
    }
    /**
     * Nicely format Jimp object when converted to a string
     * @returns pretty printed
     */
    toString() {
      return "[object Jimp]";
    }
    /** Get the width of the image */
    get width() {
      return this.bitmap.width;
    }
    /** Get the height of the image */
    get height() {
      return this.bitmap.height;
    }
    /**
     * Converts the Jimp instance to an image buffer
     * @param mime The mime type to export to
     * @param options The options to use when exporting
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     * import { promises as fs } from "fs";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffff });
     *
     * await image.write("test/output.jpeg", {
     *   quality: 50,
     * });
     * ```
     */
    async getBuffer(mime2, options2) {
      const format3 = this.formats.find((format4) => format4.mime === mime2);
      if (!format3 || !format3.encode) {
        throw new Error(`Unsupported MIME type: ${mime2}`);
      }
      let outputImage;
      if (format3.hasAlpha) {
        outputImage = this;
      } else {
        outputImage = new CustomJimp({
          width: this.bitmap.width,
          height: this.bitmap.height,
          color: this.background
        });
        composite(outputImage, this);
      }
      return format3.encode(outputImage.bitmap, options2);
    }
    /**
     * Converts the image to a base 64 string
     *
     * @param mime The mime type to export to
     * @param options The options to use when exporting
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = Jimp.fromBuffer(Buffer.from([
     *   0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00,
     *   0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00,
     *   0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00,
     * ]));
     *
     * const base64 = image.getBase64("image/jpeg", {
     *   quality: 50,
     * });
     * ```
     */
    async getBase64(mime2, options2) {
      const data = await this.getBuffer(mime2, options2);
      return "data:" + mime2 + ";base64," + data.toString("base64");
    }
    /**
     * Write the image to a file
     * @param path the path to write the image to
     * @param options the options to use when writing the image
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = Jimp.fromBuffer(Buffer.from([
     *   0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00,
     *   0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00,
     *   0xff, 0x00, 0x00, 0x00, 0xff, 0x00, 0x00, 0x00,
     * ]));
     *
     * await image.write("test/output.png");
     * ```
     */
    async write(path29, options2) {
      const mimeType = import_lite.default.getType(path29);
      await writeFile2(path29, await this.getBuffer(mimeType, options2));
    }
    /**
     * Clone the image into a new Jimp instance.
     * @param this
     * @returns A new Jimp instance
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffff });
     *
     * const clone = image.clone();
     * ```
     */
    clone() {
      return new CustomJimp({
        ...this.bitmap,
        data: Buffer.from(this.bitmap.data)
      });
    }
    /**
     * Returns the offset of a pixel in the bitmap buffer
     * @param x the x coordinate
     * @param y the y coordinate
     * @param edgeHandling (optional) define how to sum pixels from outside the border
     * @returns the index of the pixel or -1 if not found
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffff });
     *
     * image.getPixelIndex(1, 1); // 2
     * ```
     */
    getPixelIndex(x, y, edgeHandling) {
      let xi2;
      let yi2;
      if (!edgeHandling) {
        edgeHandling = Edge.EXTEND;
      }
      if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("x and y must be numbers");
      }
      x = Math.round(x);
      y = Math.round(y);
      xi2 = x;
      yi2 = y;
      if (edgeHandling === Edge.EXTEND) {
        if (x < 0)
          xi2 = 0;
        if (x >= this.bitmap.width)
          xi2 = this.bitmap.width - 1;
        if (y < 0)
          yi2 = 0;
        if (y >= this.bitmap.height)
          yi2 = this.bitmap.height - 1;
      }
      if (edgeHandling === Edge.WRAP) {
        if (x < 0) {
          xi2 = this.bitmap.width + x;
        }
        if (x >= this.bitmap.width) {
          xi2 = x % this.bitmap.width;
        }
        if (y < 0) {
          yi2 = this.bitmap.height + y;
        }
        if (y >= this.bitmap.height) {
          yi2 = y % this.bitmap.height;
        }
      }
      let i = this.bitmap.width * yi2 + xi2 << 2;
      if (xi2 < 0 || xi2 >= this.bitmap.width) {
        i = -1;
      }
      if (yi2 < 0 || yi2 >= this.bitmap.height) {
        i = -1;
      }
      return i;
    }
    /**
     * Returns the hex color value of a pixel
     * @param x the x coordinate
     * @param y the y coordinate
     * @returns the color of the pixel
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffff });
     *
     * image.getPixelColor(1, 1); // 0xffffffff
     * ```
     */
    getPixelColor(x, y) {
      if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("x and y must be numbers");
      }
      const idx = this.getPixelIndex(x, y);
      return this.bitmap.data.readUInt32BE(idx);
    }
    /**
     * Sets the hex colour value of a pixel
     *
     * @param hex color to set
     * @param x the x coordinate
     * @param y the y coordinate
     *
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffff });
     *
     * image.setPixelColor(0xff0000ff, 0, 0);
     * ```
     */
    setPixelColor(hex3, x, y) {
      if (typeof hex3 !== "number" || typeof x !== "number" || typeof y !== "number") {
        throw new Error("hex, x and y must be numbers");
      }
      const idx = this.getPixelIndex(x, y);
      this.bitmap.data.writeUInt32BE(hex3, idx);
      return this;
    }
    /**
     * Determine if the image contains opaque pixels.
     *
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffaa });
     * const image2 = new Jimp({ width: 3, height: 3, color: 0xff0000ff });
     *
     * image.hasAlpha(); // false
     * image2.hasAlpha(); // true
     * ```
     */
    hasAlpha() {
      const { width, height, data } = this.bitmap;
      const byteLen = width * height << 2;
      for (let idx = 3; idx < byteLen; idx += 4) {
        if (data[idx] !== 255) {
          return true;
        }
      }
      return false;
    }
    /**
     * Composites a source image over to this image respecting alpha channels
     * @param src the source Jimp instance
     * @param x the x position to blit the image
     * @param y the y position to blit the image
     * @param options determine what mode to use
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 10, height: 10, color: 0xffffffff });
     * const image2 = new Jimp({ width: 3, height: 3, color: 0xff0000ff });
     *
     * image.composite(image2, 3, 3);
     * ```
     */
    composite(src, x = 0, y = 0, options2 = {}) {
      return composite(this, src, x, y, options2);
    }
    scan(x, y, w2, h, f2) {
      return scan(this, x, y, w2, h, f2);
    }
    /**
     * Iterate scan through a region of the bitmap
     * @param x the x coordinate to begin the scan at
     * @param y the y coordinate to begin the scan at
     * @param w the width of the scan region
     * @param h the height of the scan region
     * @example
     * ```ts
     * import { Jimp } from "jimp";
     *
     * const image = new Jimp({ width: 3, height: 3, color: 0xffffffff });
     *
     * for (const { x, y, idx, image } of j.scanIterator()) {
     *   // do something with the pixel
     * }
     * ```
     */
    scanIterator(x = 0, y = 0, w2 = this.bitmap.width, h = this.bitmap.height) {
      if (typeof x !== "number" || typeof y !== "number") {
        throw new Error("x and y must be numbers");
      }
      if (typeof w2 !== "number" || typeof h !== "number") {
        throw new Error("w and h must be numbers");
      }
      return scanIterator(this, x, y, w2, h);
    }
  };
  return CustomJimp;
}
var import_core2, import_await_to_js, import_lite, emptyBitmap;
var init_esm8 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+core@1.6.0/node_modules/@jimp/core/dist/esm/index.js"() {
    init_esm5();
    init_esm6();
    import_core2 = __toESM(require_core2(), 1);
    import_await_to_js = __toESM(require_await_to_js_umd(), 1);
    init_esm7();
    import_lite = __toESM(require_lite(), 1);
    init_composite();
    init_image_bitmap();
    init_image_bitmap();
    init_composite();
    init_constants();
    emptyBitmap = {
      data: Buffer.alloc(0),
      width: 0,
      height: 0
    };
  }
});

