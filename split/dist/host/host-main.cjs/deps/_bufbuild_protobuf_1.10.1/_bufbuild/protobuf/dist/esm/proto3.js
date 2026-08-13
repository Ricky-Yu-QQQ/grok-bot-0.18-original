// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/proto3.js
var proto3;
var init_proto3 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/proto3.js"() {
    init_proto_runtime();
    init_field_list();
    init_scalars();
    init_field_normalize();
    proto3 = makeProtoRuntime(
      "proto3",
      (fields) => {
        return new InternalFieldList(fields, (source) => normalizeFieldInfos(source, true));
      },
      // TODO merge with proto2 and initExtensionField, also see initPartial, equals, clone
      (target) => {
        for (const member of target.getType().fields.byMember()) {
          if (member.opt) {
            continue;
          }
          const name17 = member.localName, t = target;
          if (member.repeated) {
            t[name17] = [];
            continue;
          }
          switch (member.kind) {
            case "oneof":
              t[name17] = { case: void 0 };
              break;
            case "enum":
              t[name17] = 0;
              break;
            case "map":
              t[name17] = {};
              break;
            case "scalar":
              t[name17] = scalarZeroValue(member.T, member.L);
              break;
            case "message":
              break;
          }
        }
      }
    );
  }
});

