// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/timestamp_pb.js
var Timestamp;
var init_timestamp_pb = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/timestamp_pb.js"() {
    init_message();
    init_proto_int64();
    init_proto3();
    Timestamp = class _Timestamp extends Message {
      constructor(data) {
        super();
        this.seconds = protoInt64.zero;
        this.nanos = 0;
        proto3.util.initPartial(data, this);
      }
      fromJson(json3, options2) {
        if (typeof json3 !== "string") {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: ${proto3.json.debug(json3)}`);
        }
        const matches = json3.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
        if (!matches) {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string`);
        }
        const ms2 = Date.parse(matches[1] + "-" + matches[2] + "-" + matches[3] + "T" + matches[4] + ":" + matches[5] + ":" + matches[6] + (matches[8] ? matches[8] : "Z"));
        if (Number.isNaN(ms2)) {
          throw new Error(`cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string`);
        }
        if (ms2 < Date.parse("0001-01-01T00:00:00Z") || ms2 > Date.parse("9999-12-31T23:59:59Z")) {
          throw new Error(`cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
        }
        this.seconds = protoInt64.parse(ms2 / 1e3);
        this.nanos = 0;
        if (matches[7]) {
          this.nanos = parseInt("1" + matches[7] + "0".repeat(9 - matches[7].length)) - 1e9;
        }
        return this;
      }
      toJson(options2) {
        const ms2 = Number(this.seconds) * 1e3;
        if (ms2 < Date.parse("0001-01-01T00:00:00Z") || ms2 > Date.parse("9999-12-31T23:59:59Z")) {
          throw new Error(`cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive`);
        }
        if (this.nanos < 0) {
          throw new Error(`cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative`);
        }
        let z3 = "Z";
        if (this.nanos > 0) {
          const nanosStr = (this.nanos + 1e9).toString().substring(1);
          if (nanosStr.substring(3) === "000000") {
            z3 = "." + nanosStr.substring(0, 3) + "Z";
          } else if (nanosStr.substring(6) === "000") {
            z3 = "." + nanosStr.substring(0, 6) + "Z";
          } else {
            z3 = "." + nanosStr + "Z";
          }
        }
        return new Date(ms2).toISOString().replace(".000Z", z3);
      }
      toDate() {
        return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
      }
      static now() {
        return _Timestamp.fromDate(/* @__PURE__ */ new Date());
      }
      static fromDate(date8) {
        const ms2 = date8.getTime();
        return new _Timestamp({
          seconds: protoInt64.parse(Math.floor(ms2 / 1e3)),
          nanos: ms2 % 1e3 * 1e6
        });
      }
      static fromBinary(bytes, options2) {
        return new _Timestamp().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Timestamp().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Timestamp().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Timestamp, a, b2);
      }
    };
    Timestamp.runtime = proto3;
    Timestamp.typeName = "google.protobuf.Timestamp";
    Timestamp.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "seconds",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "nanos",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
  }
});

