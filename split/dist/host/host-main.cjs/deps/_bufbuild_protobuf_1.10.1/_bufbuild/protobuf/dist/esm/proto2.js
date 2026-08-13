// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/proto2.js
var proto2;
var init_proto2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/proto2.js"() {
    init_proto_runtime();
    init_field_list();
    init_field_normalize();
    proto2 = makeProtoRuntime(
      "proto2",
      (fields) => {
        return new InternalFieldList(fields, (source) => normalizeFieldInfos(source, false));
      },
      // TODO merge with proto3 and initExtensionField, also see initPartial, equals, clone
      (target) => {
        for (const member of target.getType().fields.byMember()) {
          const name17 = member.localName, t = target;
          if (member.repeated) {
            t[name17] = [];
            continue;
          }
          switch (member.kind) {
            case "oneof":
              t[name17] = { case: void 0 };
              break;
            case "map":
              t[name17] = {};
              break;
            case "scalar":
            case "enum":
            case "message":
              break;
          }
        }
      }
    );
  }
});

