// ../packages/utils/dist/jimp-minimal.js
function createJimpInstance() {
  return __awaiter18(this, void 0, void 0, function* () {
    const [{ createJimp: createJimp2 }, { default: png2 }, { default: jpeg2 }, { default: bmp2, msBmp: msBmp2 }, { default: gif2 }, { default: tiff2 }, { methods: resizeMethods }] = yield Promise.all([
      Promise.resolve().then(() => (init_esm8(), esm_exports2)),
      Promise.resolve().then(() => (init_esm9(), esm_exports3)),
      Promise.resolve().then(() => (init_esm10(), esm_exports4)),
      Promise.resolve().then(() => (init_esm12(), esm_exports5)),
      Promise.resolve().then(() => (init_esm13(), esm_exports7)),
      Promise.resolve().then(() => (init_esm14(), esm_exports8)),
      Promise.resolve().then(() => (init_esm15(), esm_exports9))
    ]);
    return createJimp2({
      formats: [png2, jpeg2, bmp2, msBmp2, gif2, tiff2],
      plugins: [resizeMethods]
    });
  });
}
function getMinimalJimp() {
  if (jimpPromise === void 0) {
    const initPromise = createJimpInstance().catch((error4) => {
      if (jimpPromise === initPromise) {
        jimpPromise = void 0;
      }
      throw error4;
    });
    jimpPromise = initPromise;
  }
  return jimpPromise;
}
var __awaiter18, jimpPromise;
var init_jimp_minimal = __esm({
  "../packages/utils/dist/jimp-minimal.js"() {
    "use strict";
    __awaiter18 = function(thisArg, _arguments, P2, generator) {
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
  }
});

