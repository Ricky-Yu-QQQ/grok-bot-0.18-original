// ../packages/agent-kv/dist/serde.js
var decoder = new TextDecoder();
var encoder = new TextEncoder();
var Utf8Serde = class {
  serialize(value) {
    return encoder.encode(value);
  }
  deserialize(blob) {
    return decoder.decode(blob);
  }
  getBlobType() {
    return { kind: "string" };
  }
};
var utf8Serde = new Utf8Serde();
var ProtoSerde = class {
  constructor(proto) {
    this.proto = proto;
  }
  serialize(value) {
    return value.toBinary();
  }
  deserialize(blob) {
    return this.proto.fromBinary(blob);
  }
  getBlobType() {
    return { kind: "proto", typeName: this.proto.typeName };
  }
};
function toHex(u8) {
  try {
    return Buffer.from(u8).toString("hex");
  } catch (error) {
    return Array.from(u8, (b) => b.toString(16).padStart(2, "0")).join("");
  }
}

