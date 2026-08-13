// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/empty_pb.js
var Empty;
var init_empty_pb = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/empty_pb.js"() {
    init_message();
    init_proto3();
    Empty = class _Empty extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _Empty().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Empty().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Empty().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Empty, a, b2);
      }
    };
    Empty.runtime = proto3;
    Empty.typeName = "google.protobuf.Empty";
    Empty.fields = proto3.util.newFieldList(() => []);
  }
});

