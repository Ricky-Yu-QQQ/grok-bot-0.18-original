// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+utils@1.6.0/node_modules/@jimp/utils/dist/esm/index.js
function scan(image2, xArg, yArg, wArg, hArg, cbArg) {
  let x;
  let y;
  let w2;
  let h;
  let cb;
  if (typeof xArg === "function") {
    cb = xArg;
    x = 0;
    y = 0;
    w2 = image2.bitmap.width;
    h = image2.bitmap.height;
  } else {
    x = xArg;
    if (typeof yArg !== "number")
      throw new Error("y must be a number");
    y = yArg;
    if (typeof wArg !== "number")
      throw new Error("w must be a number");
    w2 = wArg;
    if (typeof hArg !== "number")
      throw new Error("h must be a number");
    h = hArg;
    if (typeof cbArg !== "function")
      throw new Error("cb must be a function");
    cb = cbArg;
  }
  x = Math.round(x);
  y = Math.round(y);
  w2 = Math.round(w2);
  h = Math.round(h);
  const bound = cb.bind(image2);
  for (let _y = y; _y < y + h; _y++) {
    for (let _x = x; _x < x + w2; _x++) {
      const idx = image2.bitmap.width * _y + _x << 2;
      bound(_x, _y, idx);
    }
  }
  return image2;
}
function* scanIterator(image2, x, y, w2, h) {
  x = Math.round(x);
  y = Math.round(y);
  w2 = Math.round(w2);
  h = Math.round(h);
  for (let _y = y; _y < y + h; _y++) {
    for (let _x = x; _x < x + w2; _x++) {
      const idx = image2.bitmap.width * _y + _x << 2;
      yield { x: _x, y: _y, idx, image: image2 };
    }
  }
}
function limit255(n) {
  n = Math.max(n, 0);
  n = Math.min(n, 255);
  return n;
}
function cssColorToHex(cssColor) {
  if (typeof cssColor === "number") {
    return cssColor;
  }
  return parseInt(tinycolor(cssColor).toHex8(), 16);
}
var init_esm5 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+utils@1.6.0/node_modules/@jimp/utils/dist/esm/index.js"() {
    init_tinycolor();
  }
});

