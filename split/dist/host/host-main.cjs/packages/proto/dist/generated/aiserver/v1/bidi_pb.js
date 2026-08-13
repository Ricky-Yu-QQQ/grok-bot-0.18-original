// ../packages/proto/dist/generated/aiserver/v1/bidi_pb.js
var BidiRequestId, BidiAppendRequest, BidiAppendResponse, BidiPollRequest, BidiPollResponse;
var init_bidi_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/bidi_pb.js"() {
    "use strict";
    init_esm();
    BidiRequestId = class _BidiRequestId extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiRequestId().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiRequestId().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiRequestId().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiRequestId, a, b2);
      }
    };
    BidiRequestId.runtime = proto3;
    BidiRequestId.typeName = "aiserver.v1.BidiRequestId";
    BidiRequestId.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BidiAppendRequest = class _BidiAppendRequest extends Message {
      constructor(data) {
        super();
        this.data = "";
        this.appendSeqno = protoInt64.zero;
        this.dataBinary = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiAppendRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiAppendRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiAppendRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiAppendRequest, a, b2);
      }
    };
    BidiAppendRequest.runtime = proto3;
    BidiAppendRequest.typeName = "aiserver.v1.BidiAppendRequest";
    BidiAppendRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "request_id", kind: "message", T: BidiRequestId },
      {
        no: 3,
        name: "append_seqno",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "data_binary",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    BidiAppendResponse = class _BidiAppendResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiAppendResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiAppendResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiAppendResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiAppendResponse, a, b2);
      }
    };
    BidiAppendResponse.runtime = proto3;
    BidiAppendResponse.typeName = "aiserver.v1.BidiAppendResponse";
    BidiAppendResponse.fields = proto3.util.newFieldList(() => []);
    BidiPollRequest = class _BidiPollRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiPollRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiPollRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiPollRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiPollRequest, a, b2);
      }
    };
    BidiPollRequest.runtime = proto3;
    BidiPollRequest.typeName = "aiserver.v1.BidiPollRequest";
    BidiPollRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "request_id", kind: "message", T: BidiRequestId },
      { no: 2, name: "start_request", kind: "scalar", T: 8, opt: true }
    ]);
    BidiPollResponse = class _BidiPollResponse extends Message {
      constructor(data) {
        super();
        this.seqno = protoInt64.zero;
        this.data = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _BidiPollResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BidiPollResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BidiPollResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BidiPollResponse, a, b2);
      }
    };
    BidiPollResponse.runtime = proto3;
    BidiPollResponse.typeName = "aiserver.v1.BidiPollResponse";
    BidiPollResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "seqno",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "data",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "eof", kind: "scalar", T: 8, opt: true }
    ]);
  }
});

