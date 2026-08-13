// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/field-wrapper.js
function wrapField(type2, value) {
  if (isMessage(value) || !type2.fieldWrapper) {
    return value;
  }
  return type2.fieldWrapper.wrapField(value);
}
var wktWrapperToScalarType;
var init_field_wrapper = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/field-wrapper.js"() {
    init_scalar();
    init_is_message();
    wktWrapperToScalarType = {
      "google.protobuf.DoubleValue": ScalarType.DOUBLE,
      "google.protobuf.FloatValue": ScalarType.FLOAT,
      "google.protobuf.Int64Value": ScalarType.INT64,
      "google.protobuf.UInt64Value": ScalarType.UINT64,
      "google.protobuf.Int32Value": ScalarType.INT32,
      "google.protobuf.UInt32Value": ScalarType.UINT32,
      "google.protobuf.BoolValue": ScalarType.BOOL,
      "google.protobuf.StringValue": ScalarType.STRING,
      "google.protobuf.BytesValue": ScalarType.BYTES
    };
  }
});

