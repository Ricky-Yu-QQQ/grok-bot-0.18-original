// ../packages/constants/dist/sand-box.js
var SAND_BOX_IMAGE_TAG_PREFIX, SAND_BOX_IMAGE_TAG_LATEST, SHORT_GIT_SHA_REGEX, SAND_BOX_PRIMARY_NOVNC_PORT, SAND_BOX_FORK_NOVNC_PORT;
var init_sand_box = __esm({
  "../packages/constants/dist/sand-box.js"() {
    "use strict";
    SAND_BOX_IMAGE_TAG_PREFIX = "sand-box-";
    SAND_BOX_IMAGE_TAG_LATEST = `${SAND_BOX_IMAGE_TAG_PREFIX}latest`;
    SHORT_GIT_SHA_REGEX = /^[0-9a-f]{7,40}$/;
    SAND_BOX_PRIMARY_NOVNC_PORT = 6080;
    SAND_BOX_FORK_NOVNC_PORT = 6081;
  }
});

