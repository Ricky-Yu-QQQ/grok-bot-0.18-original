// ../packages/proto/dist/generated/aiserver/v1/privacy_mode_pb.js
var PrivacyMode;
var init_privacy_mode_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/privacy_mode_pb.js"() {
    "use strict";
    init_esm();
    (function(PrivacyMode4) {
      PrivacyMode4[PrivacyMode4["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrivacyMode4[PrivacyMode4["NO_STORAGE"] = 1] = "NO_STORAGE";
      PrivacyMode4[PrivacyMode4["NO_TRAINING"] = 2] = "NO_TRAINING";
      PrivacyMode4[PrivacyMode4["USAGE_DATA_TRAINING_ALLOWED"] = 3] = "USAGE_DATA_TRAINING_ALLOWED";
      PrivacyMode4[PrivacyMode4["USAGE_CODEBASE_TRAINING_ALLOWED"] = 4] = "USAGE_CODEBASE_TRAINING_ALLOWED";
    })(PrivacyMode || (PrivacyMode = {}));
    proto3.util.setEnumType(PrivacyMode, "aiserver.v1.PrivacyMode", [
      { no: 0, name: "PRIVACY_MODE_UNSPECIFIED" },
      { no: 1, name: "PRIVACY_MODE_NO_STORAGE" },
      { no: 2, name: "PRIVACY_MODE_NO_TRAINING" },
      { no: 3, name: "PRIVACY_MODE_USAGE_DATA_TRAINING_ALLOWED" },
      { no: 4, name: "PRIVACY_MODE_USAGE_CODEBASE_TRAINING_ALLOWED" }
    ]);
  }
});

