// ../packages/proto/dist/generated/internapi/v1/blob_pb.js
var BlobType, ImageBlobData, BlobData, BlobDataPerMessage;
var init_blob_pb = __esm({
  "../packages/proto/dist/generated/internapi/v1/blob_pb.js"() {
    "use strict";
    init_esm();
    (function(BlobType2) {
      BlobType2[BlobType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BlobType2[BlobType2["IMAGE"] = 1] = "IMAGE";
      BlobType2[BlobType2["INVOCATION_CONTEXT"] = 2] = "INVOCATION_CONTEXT";
      BlobType2[BlobType2["EXTRA_CONTEXT"] = 3] = "EXTRA_CONTEXT";
      BlobType2[BlobType2["GIT_PR_DIFF_SELECTION"] = 4] = "GIT_PR_DIFF_SELECTION";
      BlobType2[BlobType2["SELECTED_PULL_REQUEST"] = 5] = "SELECTED_PULL_REQUEST";
      BlobType2[BlobType2["TEXT"] = 6] = "TEXT";
      BlobType2[BlobType2["RICH_TEXT"] = 7] = "RICH_TEXT";
      BlobType2[BlobType2["EXTERNAL_LINK_PDF"] = 8] = "EXTERNAL_LINK_PDF";
      BlobType2[BlobType2["DOCUMENT"] = 9] = "DOCUMENT";
      BlobType2[BlobType2["VIDEO"] = 10] = "VIDEO";
    })(BlobType || (BlobType = {}));
    proto3.util.setEnumType(BlobType, "internapi.v1.BlobType", [
      { no: 0, name: "BLOB_TYPE_UNSPECIFIED" },
      { no: 1, name: "BLOB_TYPE_IMAGE" },
      { no: 2, name: "BLOB_TYPE_INVOCATION_CONTEXT" },
      { no: 3, name: "BLOB_TYPE_EXTRA_CONTEXT" },
      { no: 4, name: "BLOB_TYPE_GIT_PR_DIFF_SELECTION" },
      { no: 5, name: "BLOB_TYPE_SELECTED_PULL_REQUEST" },
      { no: 6, name: "BLOB_TYPE_TEXT" },
      { no: 7, name: "BLOB_TYPE_RICH_TEXT" },
      { no: 8, name: "BLOB_TYPE_EXTERNAL_LINK_PDF" },
      { no: 9, name: "BLOB_TYPE_DOCUMENT" },
      { no: 10, name: "BLOB_TYPE_VIDEO" }
    ]);
    ImageBlobData = class _ImageBlobData extends Message {
      constructor(data) {
        super();
        this.mimeType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImageBlobData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImageBlobData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImageBlobData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImageBlobData, a, b2);
      }
    };
    ImageBlobData.runtime = proto3;
    ImageBlobData.typeName = "internapi.v1.ImageBlobData";
    ImageBlobData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "mime_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BlobData = class _BlobData extends Message {
      constructor(data) {
        super();
        this.blobType = BlobType.UNSPECIFIED;
        this.blobId = new Uint8Array(0);
        this.index = 0;
        this.typeSpecificData = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BlobData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BlobData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BlobData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlobData, a, b2);
      }
    };
    BlobData.runtime = proto3;
    BlobData.typeName = "internapi.v1.BlobData";
    BlobData.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "blob_type", kind: "enum", T: proto3.getEnumType(BlobType) },
      {
        no: 2,
        name: "blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 3,
        name: "index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "image_data", kind: "message", T: ImageBlobData, oneof: "type_specific_data" }
    ]);
    BlobDataPerMessage = class _BlobDataPerMessage extends Message {
      constructor(data) {
        super();
        this.blobData = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BlobDataPerMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BlobDataPerMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BlobDataPerMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BlobDataPerMessage, a, b2);
      }
    };
    BlobDataPerMessage.runtime = proto3;
    BlobDataPerMessage.typeName = "internapi.v1.BlobDataPerMessage";
    BlobDataPerMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "blob_data", kind: "message", T: BlobData, repeated: true }
    ]);
  }
});

