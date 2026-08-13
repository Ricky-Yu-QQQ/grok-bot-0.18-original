// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/extension-accessor.js
function getExtension(message, extension2, options) {
  assertExtendee(extension2, message);
  const opt = extension2.runtime.bin.makeReadOptions(options);
  const ufs = filterUnknownFields(message.getType().runtime.bin.listUnknownFields(message), extension2.field);
  const [container, get] = createExtensionContainer(extension2);
  for (const uf of ufs) {
    extension2.runtime.bin.readField(container, opt.readerFactory(uf.data), extension2.field, uf.wireType, opt);
  }
  return get();
}
function setExtension(message, extension2, value, options) {
  assertExtendee(extension2, message);
  const readOpt = extension2.runtime.bin.makeReadOptions(options);
  const writeOpt = extension2.runtime.bin.makeWriteOptions(options);
  if (hasExtension(message, extension2)) {
    const ufs = message.getType().runtime.bin.listUnknownFields(message).filter((uf) => uf.no != extension2.field.no);
    message.getType().runtime.bin.discardUnknownFields(message);
    for (const uf of ufs) {
      message.getType().runtime.bin.onUnknownField(message, uf.no, uf.wireType, uf.data);
    }
  }
  const writer = writeOpt.writerFactory();
  let f2 = extension2.field;
  if (!f2.opt && !f2.repeated && (f2.kind == "enum" || f2.kind == "scalar")) {
    f2 = Object.assign(Object.assign({}, extension2.field), { opt: true });
  }
  extension2.runtime.bin.writeField(f2, value, writer, writeOpt);
  const reader = readOpt.readerFactory(writer.finish());
  while (reader.pos < reader.len) {
    const [no2, wireType] = reader.tag();
    const data = reader.skip(wireType, no2);
    message.getType().runtime.bin.onUnknownField(message, no2, wireType, data);
  }
}
function hasExtension(message, extension2) {
  const messageType = message.getType();
  return extension2.extendee.typeName === messageType.typeName && !!messageType.runtime.bin.listUnknownFields(message).find((uf) => uf.no == extension2.field.no);
}
function assertExtendee(extension2, message) {
  assert(extension2.extendee.typeName == message.getType().typeName, `extension ${extension2.typeName} can only be applied to message ${extension2.extendee.typeName}`);
}
var init_extension_accessor = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/extension-accessor.js"() {
    init_assert();
    init_extensions();
  }
});

