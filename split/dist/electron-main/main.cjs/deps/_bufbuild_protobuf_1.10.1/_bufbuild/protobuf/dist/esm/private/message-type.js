// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/message-type.js
function makeMessageType(runtime, typeName, fields, opt) {
  var _a4;
  const localName = (_a4 = opt === null || opt === void 0 ? void 0 : opt.localName) !== null && _a4 !== void 0 ? _a4 : typeName.substring(typeName.lastIndexOf(".") + 1);
  const type2 = {
    [localName]: function(data) {
      runtime.util.initFields(this);
      runtime.util.initPartial(data, this);
    }
  }[localName];
  Object.setPrototypeOf(type2.prototype, new Message());
  Object.assign(type2, {
    runtime,
    typeName,
    fields: runtime.util.newFieldList(fields),
    fromBinary(bytes, options) {
      return new type2().fromBinary(bytes, options);
    },
    fromJson(jsonValue, options) {
      return new type2().fromJson(jsonValue, options);
    },
    fromJsonString(jsonString, options) {
      return new type2().fromJsonString(jsonString, options);
    },
    equals(a, b2) {
      return runtime.util.equals(type2, a, b2);
    }
  });
  return type2;
}
var init_message_type = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/message-type.js"() {
    init_message();
  }
});

