// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+types@1.6.0/node_modules/@jimp/types/dist/esm/index.js
var Edge, JimpClassSchema;
var init_esm4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@jimp+types@1.6.0/node_modules/@jimp/types/dist/esm/index.js"() {
    init_zod();
    (function(Edge2) {
      Edge2[Edge2["EXTEND"] = 1] = "EXTEND";
      Edge2[Edge2["WRAP"] = 2] = "WRAP";
      Edge2[Edge2["CROP"] = 3] = "CROP";
    })(Edge || (Edge = {}));
    JimpClassSchema = external_exports.object({
      bitmap: external_exports.object({
        data: external_exports.union([external_exports.instanceof(Buffer), external_exports.instanceof(Uint8Array)]),
        width: external_exports.number(),
        height: external_exports.number()
      })
    });
  }
});

