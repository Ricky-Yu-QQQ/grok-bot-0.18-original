// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/protocol/serialization.js
function getJsonOptions(options) {
  var _a4;
  const o = Object.assign({}, options);
  (_a4 = o.ignoreUnknownFields) !== null && _a4 !== void 0 ? _a4 : o.ignoreUnknownFields = true;
  return o;
}
function createMethodSerializationLookup(method, binaryOptions, jsonOptions, limitOptions) {
  const inputBinary = limitSerialization(createBinarySerialization(method.I, binaryOptions), limitOptions);
  const inputJson = limitSerialization(createJsonSerialization(method.I, jsonOptions), limitOptions);
  const outputBinary = limitSerialization(createBinarySerialization(method.O, binaryOptions), limitOptions);
  const outputJson = limitSerialization(createJsonSerialization(method.O, jsonOptions), limitOptions);
  return {
    getI(useBinaryFormat) {
      return useBinaryFormat ? inputBinary : inputJson;
    },
    getO(useBinaryFormat) {
      return useBinaryFormat ? outputBinary : outputJson;
    }
  };
}
function limitSerialization(serialization, limitOptions) {
  return {
    serialize(data) {
      const bytes = serialization.serialize(data);
      assertWriteMaxBytes(limitOptions.writeMaxBytes, bytes.byteLength);
      return bytes;
    },
    parse(data) {
      assertReadMaxBytes(limitOptions.readMaxBytes, data.byteLength, true);
      return serialization.parse(data);
    }
  };
}
function createBinarySerialization(messageType, options) {
  return {
    parse(data) {
      try {
        return messageType.fromBinary(data, options);
      } catch (e) {
        const m2 = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`parse binary: ${m2}`, Code.Internal);
      }
    },
    serialize(data) {
      try {
        return data.toBinary(options);
      } catch (e) {
        const m2 = e instanceof Error ? e.message : String(e);
        throw new ConnectError(`serialize binary: ${m2}`, Code.Internal);
      }
    }
  };
}
function createJsonSerialization(messageType, options) {
  var _a4, _b2;
  const textEncoder2 = (_a4 = options === null || options === void 0 ? void 0 : options.textEncoder) !== null && _a4 !== void 0 ? _a4 : new TextEncoder();
  const textDecoder = (_b2 = options === null || options === void 0 ? void 0 : options.textDecoder) !== null && _b2 !== void 0 ? _b2 : new TextDecoder();
  const o = getJsonOptions(options);
  return {
    parse(data) {
      try {
        const json3 = textDecoder.decode(data);
        return messageType.fromJsonString(json3, o);
      } catch (e) {
        throw ConnectError.from(e, Code.InvalidArgument);
      }
    },
    serialize(data) {
      try {
        const json3 = data.toJsonString(o);
        return textEncoder2.encode(json3);
      } catch (e) {
        throw ConnectError.from(e, Code.Internal);
      }
    }
  };
}
var init_serialization2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/protocol/serialization.js"() {
    init_connect_error();
    init_code();
    init_limit_io();
  }
});

