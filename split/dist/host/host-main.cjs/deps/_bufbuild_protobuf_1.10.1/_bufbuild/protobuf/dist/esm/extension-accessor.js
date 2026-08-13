// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/extension-accessor.js
function getExtension(message, extension3, options2) {
  assertExtendee(extension3, message);
  const opt = extension3.runtime.bin.makeReadOptions(options2);
  const ufs = filterUnknownFields(message.getType().runtime.bin.listUnknownFields(message), extension3.field);
  const [container, get] = createExtensionContainer(extension3);
  for (const uf of ufs) {
    extension3.runtime.bin.readField(container, opt.readerFactory(uf.data), extension3.field, uf.wireType, opt);
  }
  return get();
}
function setExtension(message, extension3, value, options2) {
  assertExtendee(extension3, message);
  const readOpt = extension3.runtime.bin.makeReadOptions(options2);
  const writeOpt = extension3.runtime.bin.makeWriteOptions(options2);
  if (hasExtension(message, extension3)) {
    const ufs = message.getType().runtime.bin.listUnknownFields(message).filter((uf) => uf.no != extension3.field.no);
    message.getType().runtime.bin.discardUnknownFields(message);
    for (const uf of ufs) {
      message.getType().runtime.bin.onUnknownField(message, uf.no, uf.wireType, uf.data);
    }
  }
  const writer = writeOpt.writerFactory();
  let f2 = extension3.field;
  if (!f2.opt && !f2.repeated && (f2.kind == "enum" || f2.kind == "scalar")) {
    f2 = Object.assign(Object.assign({}, extension3.field), { opt: true });
  }
  extension3.runtime.bin.writeField(f2, value, writer, writeOpt);
  const reader = readOpt.readerFactory(writer.finish());
  while (reader.pos < reader.len) {
    const [no2, wireType] = reader.tag();
    const data = reader.skip(wireType, no2);
    message.getType().runtime.bin.onUnknownField(message, no2, wireType, data);
  }
}
function hasExtension(message, extension3) {
  const messageType = message.getType();
  return extension3.extendee.typeName === messageType.typeName && !!messageType.runtime.bin.listUnknownFields(message).find((uf) => uf.no == extension3.field.no);
}
function assertExtendee(extension3, message) {
  assert(extension3.extendee.typeName == message.getType().typeName, `extension ${extension3.typeName} can only be applied to message ${extension3.extendee.typeName}`);
}
var init_extension_accessor = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/extension-accessor.js"() {
    init_assert();
    init_extensions();
  }
});

