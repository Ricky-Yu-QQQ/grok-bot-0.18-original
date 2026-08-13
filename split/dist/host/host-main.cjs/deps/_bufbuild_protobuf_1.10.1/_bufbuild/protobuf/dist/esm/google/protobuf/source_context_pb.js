// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/source_context_pb.js
var SourceContext;
var init_source_context_pb = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/source_context_pb.js"() {
    init_message();
    init_proto3();
    SourceContext = class _SourceContext extends Message {
      constructor(data) {
        super();
        this.fileName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SourceContext().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SourceContext().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SourceContext().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SourceContext, a, b2);
      }
    };
    SourceContext.runtime = proto3;
    SourceContext.typeName = "google.protobuf.SourceContext";
    SourceContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "file_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

