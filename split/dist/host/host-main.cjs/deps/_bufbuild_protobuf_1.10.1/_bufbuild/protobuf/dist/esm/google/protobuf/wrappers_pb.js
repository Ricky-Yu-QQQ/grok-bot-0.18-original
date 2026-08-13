// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/wrappers_pb.js
var DoubleValue, FloatValue, Int64Value, UInt64Value, Int32Value, UInt32Value, BoolValue, StringValue, BytesValue;
var init_wrappers_pb = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/wrappers_pb.js"() {
    init_message();
    init_proto3();
    init_scalar();
    init_proto_int64();
    DoubleValue = class _DoubleValue extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.DOUBLE, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.DOUBLE, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.DoubleValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _DoubleValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DoubleValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DoubleValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DoubleValue, a, b2);
      }
    };
    DoubleValue.runtime = proto3;
    DoubleValue.typeName = "google.protobuf.DoubleValue";
    DoubleValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    DoubleValue.fieldWrapper = {
      wrapField(value) {
        return new DoubleValue({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    FloatValue = class _FloatValue extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.FLOAT, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.FLOAT, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.FloatValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _FloatValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _FloatValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _FloatValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FloatValue, a, b2);
      }
    };
    FloatValue.runtime = proto3;
    FloatValue.typeName = "google.protobuf.FloatValue";
    FloatValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    FloatValue.fieldWrapper = {
      wrapField(value) {
        return new FloatValue({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    Int64Value = class _Int64Value extends Message {
      constructor(data) {
        super();
        this.value = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.INT64, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.INT64, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.Int64Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _Int64Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Int64Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Int64Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Int64Value, a, b2);
      }
    };
    Int64Value.runtime = proto3;
    Int64Value.typeName = "google.protobuf.Int64Value";
    Int64Value.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    Int64Value.fieldWrapper = {
      wrapField(value) {
        return new Int64Value({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    UInt64Value = class _UInt64Value extends Message {
      constructor(data) {
        super();
        this.value = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.UINT64, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.UINT64, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.UInt64Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _UInt64Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UInt64Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UInt64Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UInt64Value, a, b2);
      }
    };
    UInt64Value.runtime = proto3;
    UInt64Value.typeName = "google.protobuf.UInt64Value";
    UInt64Value.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    UInt64Value.fieldWrapper = {
      wrapField(value) {
        return new UInt64Value({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    Int32Value = class _Int32Value extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.INT32, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.INT32, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.Int32Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _Int32Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Int32Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Int32Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Int32Value, a, b2);
      }
    };
    Int32Value.runtime = proto3;
    Int32Value.typeName = "google.protobuf.Int32Value";
    Int32Value.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    Int32Value.fieldWrapper = {
      wrapField(value) {
        return new Int32Value({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    UInt32Value = class _UInt32Value extends Message {
      constructor(data) {
        super();
        this.value = 0;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.UINT32, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.UINT32, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.UInt32Value from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _UInt32Value().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _UInt32Value().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _UInt32Value().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UInt32Value, a, b2);
      }
    };
    UInt32Value.runtime = proto3;
    UInt32Value.typeName = "google.protobuf.UInt32Value";
    UInt32Value.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    UInt32Value.fieldWrapper = {
      wrapField(value) {
        return new UInt32Value({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    BoolValue = class _BoolValue extends Message {
      constructor(data) {
        super();
        this.value = false;
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.BOOL, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.BOOL, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.BoolValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _BoolValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BoolValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BoolValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BoolValue, a, b2);
      }
    };
    BoolValue.runtime = proto3;
    BoolValue.typeName = "google.protobuf.BoolValue";
    BoolValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BoolValue.fieldWrapper = {
      wrapField(value) {
        return new BoolValue({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    StringValue = class _StringValue extends Message {
      constructor(data) {
        super();
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.STRING, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.STRING, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.StringValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _StringValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _StringValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _StringValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StringValue, a, b2);
      }
    };
    StringValue.runtime = proto3;
    StringValue.typeName = "google.protobuf.StringValue";
    StringValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StringValue.fieldWrapper = {
      wrapField(value) {
        return new StringValue({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
    BytesValue = class _BytesValue extends Message {
      constructor(data) {
        super();
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        return proto3.json.writeScalar(ScalarType.BYTES, this.value, true);
      }
      fromJson(json3, options2) {
        try {
          this.value = proto3.json.readScalar(ScalarType.BYTES, json3);
        } catch (e) {
          let m2 = `cannot decode message google.protobuf.BytesValue from JSON"`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        return this;
      }
      static fromBinary(bytes, options2) {
        return new _BytesValue().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _BytesValue().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _BytesValue().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BytesValue, a, b2);
      }
    };
    BytesValue.runtime = proto3;
    BytesValue.typeName = "google.protobuf.BytesValue";
    BytesValue.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    BytesValue.fieldWrapper = {
      wrapField(value) {
        return new BytesValue({ value });
      },
      unwrapField(value) {
        return value.value;
      }
    };
  }
});

