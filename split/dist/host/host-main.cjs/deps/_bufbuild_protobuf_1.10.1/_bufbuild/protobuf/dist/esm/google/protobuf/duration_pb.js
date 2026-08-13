// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/duration_pb.js
var Duration;
var init_duration_pb = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/duration_pb.js"() {
    init_message();
    init_proto_int64();
    init_proto3();
    Duration = class _Duration extends Message {
      constructor(data) {
        super();
        this.seconds = protoInt64.zero;
        this.nanos = 0;
        proto3.util.initPartial(data, this);
      }
      fromJson(json3, options2) {
        if (typeof json3 !== "string") {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(json3)}`);
        }
        const match2 = json3.match(/^(-?[0-9]+)(?:\.([0-9]+))?s/);
        if (match2 === null) {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(json3)}`);
        }
        const longSeconds = Number(match2[1]);
        if (longSeconds > 315576e6 || longSeconds < -315576e6) {
          throw new Error(`cannot decode google.protobuf.Duration from JSON: ${proto3.json.debug(json3)}`);
        }
        this.seconds = protoInt64.parse(longSeconds);
        if (typeof match2[2] == "string") {
          const nanosStr = match2[2] + "0".repeat(9 - match2[2].length);
          this.nanos = parseInt(nanosStr);
          if (longSeconds < 0 || Object.is(longSeconds, -0)) {
            this.nanos = -this.nanos;
          }
        }
        return this;
      }
      toJson(options2) {
        if (Number(this.seconds) > 315576e6 || Number(this.seconds) < -315576e6) {
          throw new Error(`cannot encode google.protobuf.Duration to JSON: value out of range`);
        }
        let text2 = this.seconds.toString();
        if (this.nanos !== 0) {
          let nanosStr = Math.abs(this.nanos).toString();
          nanosStr = "0".repeat(9 - nanosStr.length) + nanosStr;
          if (nanosStr.substring(3) === "000000") {
            nanosStr = nanosStr.substring(0, 3);
          } else if (nanosStr.substring(6) === "000") {
            nanosStr = nanosStr.substring(0, 6);
          }
          text2 += "." + nanosStr;
          if (this.nanos < 0 && Number(this.seconds) == 0) {
            text2 = "-" + text2;
          }
        }
        return text2 + "s";
      }
      static fromBinary(bytes, options2) {
        return new _Duration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Duration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Duration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Duration, a, b2);
      }
    };
    Duration.runtime = proto3;
    Duration.typeName = "google.protobuf.Duration";
    Duration.fields = proto3.util.newFieldList(() => [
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

