// ../packages/cursor-plugins/dist/cloud-manifest.js
function getReleasePluginSource(fields, fallbackReleaseTag) {
  var _a21;
  const releaseTag = (_a21 = fields.releaseTag) !== null && _a21 !== void 0 ? _a21 : fallbackReleaseTag;
  if (fields.releaseRepo && fields.releaseAsset && releaseTag) {
    return {
      kind: "release",
      releaseRepo: fields.releaseRepo,
      releaseAsset: fields.releaseAsset,
      releaseTag
    };
  }
  return void 0;
}
var init_cloud_manifest = __esm({
  "../packages/cursor-plugins/dist/cloud-manifest.js"() {
    "use strict";
  }
});

