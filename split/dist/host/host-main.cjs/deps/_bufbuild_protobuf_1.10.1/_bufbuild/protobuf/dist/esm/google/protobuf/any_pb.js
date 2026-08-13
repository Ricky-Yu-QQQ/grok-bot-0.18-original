// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/any_pb.js
var Any;
var init_any_pb = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/google/protobuf/any_pb.js"() {
    init_message();
    init_proto3();
    Any = class _Any extends Message {
      constructor(data) {
        super();
        this.typeUrl = "";
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      toJson(options2) {
        var _a21;
        if (this.typeUrl === "") {
          return {};
        }
        const typeName = this.typeUrlToName(this.typeUrl);
        const messageType = (_a21 = options2 === null || options2 === void 0 ? void 0 : options2.typeRegistry) === null || _a21 === void 0 ? void 0 : _a21.findMessage(typeName);
        if (!messageType) {
          throw new Error(`cannot encode message google.protobuf.Any to JSON: "${this.typeUrl}" is not in the type registry`);
        }
        const message = messageType.fromBinary(this.value);
        let json3 = message.toJson(options2);
        if (typeName.startsWith("google.protobuf.") || (json3 === null || Array.isArray(json3) || typeof json3 !== "object")) {
          json3 = { value: json3 };
        }
        json3["@type"] = this.typeUrl;
        return json3;
      }
      fromJson(json3, options2) {
        var _a21;
        if (json3 === null || Array.isArray(json3) || typeof json3 != "object") {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: expected object but got ${json3 === null ? "null" : Array.isArray(json3) ? "array" : typeof json3}`);
        }
        if (Object.keys(json3).length == 0) {
          return this;
        }
        const typeUrl = json3["@type"];
        if (typeof typeUrl != "string" || typeUrl == "") {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: "@type" is empty`);
        }
        const typeName = this.typeUrlToName(typeUrl), messageType = (_a21 = options2 === null || options2 === void 0 ? void 0 : options2.typeRegistry) === null || _a21 === void 0 ? void 0 : _a21.findMessage(typeName);
        if (!messageType) {
          throw new Error(`cannot decode message google.protobuf.Any from JSON: ${typeUrl} is not in the type registry`);
        }
        let message;
        if (typeName.startsWith("google.protobuf.") && Object.prototype.hasOwnProperty.call(json3, "value")) {
          message = messageType.fromJson(json3["value"], options2);
        } else {
          const copy = Object.assign({}, json3);
          delete copy["@type"];
          message = messageType.fromJson(copy, options2);
        }
        this.packFrom(message);
        return this;
      }
      packFrom(message) {
        this.value = message.toBinary();
        this.typeUrl = this.typeNameToUrl(message.getType().typeName);
      }
      unpackTo(target) {
        if (!this.is(target.getType())) {
          return false;
        }
        target.fromBinary(this.value);
        return true;
      }
      unpack(registry3) {
        if (this.typeUrl === "") {
          return void 0;
        }
        const messageType = registry3.findMessage(this.typeUrlToName(this.typeUrl));
        if (!messageType) {
          return void 0;
        }
        return messageType.fromBinary(this.value);
      }
      is(type2) {
        if (this.typeUrl === "") {
          return false;
        }
        const name17 = this.typeUrlToName(this.typeUrl);
        let typeName = "";
        if (typeof type2 === "string") {
          typeName = type2;
        } else {
          typeName = type2.typeName;
        }
        return name17 === typeName;
      }
      typeNameToUrl(name17) {
        return `type.googleapis.com/${name17}`;
      }
      typeUrlToName(url3) {
        if (!url3.length) {
          throw new Error(`invalid type url: ${url3}`);
        }
        const slash = url3.lastIndexOf("/");
        const name17 = slash >= 0 ? url3.substring(slash + 1) : url3;
        if (!name17.length) {
          throw new Error(`invalid type url: ${url3}`);
        }
        return name17;
      }
      static pack(message) {
        const any3 = new _Any();
        any3.packFrom(message);
        return any3;
      }
      static fromBinary(bytes, options2) {
        return new _Any().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _Any().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _Any().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Any, a, b2);
      }
    };
    Any.runtime = proto3;
    Any.typeName = "google.protobuf.Any";
    Any.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "type_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
  }
});

