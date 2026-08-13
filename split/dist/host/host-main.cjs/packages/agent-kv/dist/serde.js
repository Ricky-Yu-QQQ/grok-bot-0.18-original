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
function toHex3(u8) {
  try {
    return Buffer.from(u8).toString("hex");
  } catch (error4) {
    return Array.from(u8, (b2) => b2.toString(16).padStart(2, "0")).join("");
  }
}
function fromHex(hex3) {
  const clean = hex3.trim().toLowerCase();
  if (clean.length % 2 !== 0)
    throw new Error("Invalid hex string length");
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < clean.length; i += 2) {
    out[i / 2] = parseInt(clean.slice(i, i + 2), 16);
  }
  return out;
}

