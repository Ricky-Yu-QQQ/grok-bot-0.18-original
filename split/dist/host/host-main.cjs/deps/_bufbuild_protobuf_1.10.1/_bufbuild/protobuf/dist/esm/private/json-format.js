// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/json-format.js
function makeReadOptions(options2) {
  return options2 ? Object.assign(Object.assign({}, jsonReadDefaults), options2) : jsonReadDefaults;
}
function makeWriteOptions(options2) {
  return options2 ? Object.assign(Object.assign({}, jsonWriteDefaults), options2) : jsonWriteDefaults;
}
function makeJsonFormat() {
  return {
    makeReadOptions,
    makeWriteOptions,
    readMessage(type2, json3, options2, message) {
      if (json3 == null || Array.isArray(json3) || typeof json3 != "object") {
        throw new Error(`cannot decode message ${type2.typeName} from JSON: ${debugJsonValue(json3)}`);
      }
      message = message !== null && message !== void 0 ? message : new type2();
      const oneofSeen = /* @__PURE__ */ new Map();
      const registry3 = options2.typeRegistry;
      for (const [jsonKey, jsonValue] of Object.entries(json3)) {
        const field = type2.fields.findJsonName(jsonKey);
        if (field) {
          if (field.oneof) {
            if (jsonValue === null && field.kind == "scalar") {
              continue;
            }
            const seen = oneofSeen.get(field.oneof);
            if (seen !== void 0) {
              throw new Error(`cannot decode message ${type2.typeName} from JSON: multiple keys for oneof "${field.oneof.name}" present: "${seen}", "${jsonKey}"`);
            }
            oneofSeen.set(field.oneof, jsonKey);
          }
          readField(message, jsonValue, field, options2, type2);
        } else {
          let found = false;
          if ((registry3 === null || registry3 === void 0 ? void 0 : registry3.findExtension) && jsonKey.startsWith("[") && jsonKey.endsWith("]")) {
            const ext2 = registry3.findExtension(jsonKey.substring(1, jsonKey.length - 1));
            if (ext2 && ext2.extendee.typeName == type2.typeName) {
              found = true;
              const [container, get] = createExtensionContainer(ext2);
              readField(container, jsonValue, ext2.field, options2, ext2);
              setExtension(message, ext2, get(), options2);
            }
          }
          if (!found && !options2.ignoreUnknownFields) {
            throw new Error(`cannot decode message ${type2.typeName} from JSON: key "${jsonKey}" is unknown`);
          }
        }
      }
      return message;
    },
    writeMessage(message, options2) {
      const type2 = message.getType();
      const json3 = {};
      let field;
      try {
        for (field of type2.fields.byNumber()) {
          if (!isFieldSet(field, message)) {
            if (field.req) {
              throw `required field not set`;
            }
            if (!options2.emitDefaultValues) {
              continue;
            }
            if (!canEmitFieldDefaultValue(field)) {
              continue;
            }
          }
          const value = field.oneof ? message[field.oneof.localName].value : message[field.localName];
          const jsonValue = writeField(field, value, options2);
          if (jsonValue !== void 0) {
            json3[options2.useProtoFieldName ? field.name : field.jsonName] = jsonValue;
          }
        }
        const registry3 = options2.typeRegistry;
        if (registry3 === null || registry3 === void 0 ? void 0 : registry3.findExtensionFor) {
          for (const uf of type2.runtime.bin.listUnknownFields(message)) {
            const ext2 = registry3.findExtensionFor(type2.typeName, uf.no);
            if (ext2 && hasExtension(message, ext2)) {
              const value = getExtension(message, ext2, options2);
              const jsonValue = writeField(ext2.field, value, options2);
              if (jsonValue !== void 0) {
                json3[ext2.field.jsonName] = jsonValue;
              }
            }
          }
        }
      } catch (e) {
        const m2 = field ? `cannot encode field ${type2.typeName}.${field.name} to JSON` : `cannot encode message ${type2.typeName} to JSON`;
        const r = e instanceof Error ? e.message : String(e);
        throw new Error(m2 + (r.length > 0 ? `: ${r}` : ""));
      }
      return json3;
    },
    readScalar(type2, json3, longType) {
      return readScalar(type2, json3, longType !== null && longType !== void 0 ? longType : LongType.BIGINT, true);
    },
    writeScalar(type2, value, emitDefaultValues) {
      if (value === void 0) {
        return void 0;
      }
      if (emitDefaultValues || isScalarZeroValue(type2, value)) {
        return writeScalar(type2, value);
      }
      return void 0;
    },
    debug: debugJsonValue
  };
}
function debugJsonValue(json3) {
  if (json3 === null) {
    return "null";
  }
  switch (typeof json3) {
    case "object":
      return Array.isArray(json3) ? "array" : "object";
    case "string":
      return json3.length > 100 ? "string" : `"${json3.split('"').join('\\"')}"`;
    default:
      return String(json3);
  }
}
function readField(target, jsonValue, field, options2, parentType) {
  let localName = field.localName;
  if (field.repeated) {
    assert(field.kind != "map");
    if (jsonValue === null) {
      return;
    }
    if (!Array.isArray(jsonValue)) {
      throw new Error(`cannot decode field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonValue)}`);
    }
    const targetArray = target[localName];
    for (const jsonItem of jsonValue) {
      if (jsonItem === null) {
        throw new Error(`cannot decode field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonItem)}`);
      }
      switch (field.kind) {
        case "message":
          targetArray.push(field.T.fromJson(jsonItem, options2));
          break;
        case "enum":
          const enumValue = readEnum(field.T, jsonItem, options2.ignoreUnknownFields, true);
          if (enumValue !== tokenIgnoredUnknownEnum) {
            targetArray.push(enumValue);
          }
          break;
        case "scalar":
          try {
            targetArray.push(readScalar(field.T, jsonItem, field.L, true));
          } catch (e) {
            let m2 = `cannot decode field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonItem)}`;
            if (e instanceof Error && e.message.length > 0) {
              m2 += `: ${e.message}`;
            }
            throw new Error(m2);
          }
          break;
      }
    }
  } else if (field.kind == "map") {
    if (jsonValue === null) {
      return;
    }
    if (typeof jsonValue != "object" || Array.isArray(jsonValue)) {
      throw new Error(`cannot decode field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonValue)}`);
    }
    const targetMap = target[localName];
    for (const [jsonMapKey, jsonMapValue] of Object.entries(jsonValue)) {
      if (jsonMapValue === null) {
        throw new Error(`cannot decode field ${parentType.typeName}.${field.name} from JSON: map value null`);
      }
      let key;
      try {
        key = readMapKey(field.K, jsonMapKey);
      } catch (e) {
        let m2 = `cannot decode map key for field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonValue)}`;
        if (e instanceof Error && e.message.length > 0) {
          m2 += `: ${e.message}`;
        }
        throw new Error(m2);
      }
      switch (field.V.kind) {
        case "message":
          targetMap[key] = field.V.T.fromJson(jsonMapValue, options2);
          break;
        case "enum":
          const enumValue = readEnum(field.V.T, jsonMapValue, options2.ignoreUnknownFields, true);
          if (enumValue !== tokenIgnoredUnknownEnum) {
            targetMap[key] = enumValue;
          }
          break;
        case "scalar":
          try {
            targetMap[key] = readScalar(field.V.T, jsonMapValue, LongType.BIGINT, true);
          } catch (e) {
            let m2 = `cannot decode map value for field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonValue)}`;
            if (e instanceof Error && e.message.length > 0) {
              m2 += `: ${e.message}`;
            }
            throw new Error(m2);
          }
          break;
      }
    }
  } else {
    if (field.oneof) {
      target = target[field.oneof.localName] = { case: localName };
      localName = "value";
    }
    switch (field.kind) {
      case "message":
        const messageType = field.T;
        if (jsonValue === null && messageType.typeName != "google.protobuf.Value") {
          return;
        }
        let currentValue = target[localName];
        if (isMessage(currentValue)) {
          currentValue.fromJson(jsonValue, options2);
        } else {
          target[localName] = currentValue = messageType.fromJson(jsonValue, options2);
          if (messageType.fieldWrapper && !field.oneof) {
            target[localName] = messageType.fieldWrapper.unwrapField(currentValue);
          }
        }
        break;
      case "enum":
        const enumValue = readEnum(field.T, jsonValue, options2.ignoreUnknownFields, false);
        switch (enumValue) {
          case tokenNull:
            clearField(field, target);
            break;
          case tokenIgnoredUnknownEnum:
            break;
          default:
            target[localName] = enumValue;
            break;
        }
        break;
      case "scalar":
        try {
          const scalarValue = readScalar(field.T, jsonValue, field.L, false);
          switch (scalarValue) {
            case tokenNull:
              clearField(field, target);
              break;
            default:
              target[localName] = scalarValue;
              break;
          }
        } catch (e) {
          let m2 = `cannot decode field ${parentType.typeName}.${field.name} from JSON: ${debugJsonValue(jsonValue)}`;
          if (e instanceof Error && e.message.length > 0) {
            m2 += `: ${e.message}`;
          }
          throw new Error(m2);
        }
        break;
    }
  }
}
function readMapKey(type2, json3) {
  if (type2 === ScalarType.BOOL) {
    switch (json3) {
      case "true":
        json3 = true;
        break;
      case "false":
        json3 = false;
        break;
    }
  }
  return readScalar(type2, json3, LongType.BIGINT, true).toString();
}
function readScalar(type2, json3, longType, nullAsZeroValue) {
  if (json3 === null) {
    if (nullAsZeroValue) {
      return scalarZeroValue(type2, longType);
    }
    return tokenNull;
  }
  switch (type2) {
    // float, double: JSON value will be a number or one of the special string values "NaN", "Infinity", and "-Infinity".
    // Either numbers or strings are accepted. Exponent notation is also accepted.
    case ScalarType.DOUBLE:
    case ScalarType.FLOAT:
      if (json3 === "NaN")
        return Number.NaN;
      if (json3 === "Infinity")
        return Number.POSITIVE_INFINITY;
      if (json3 === "-Infinity")
        return Number.NEGATIVE_INFINITY;
      if (json3 === "") {
        break;
      }
      if (typeof json3 == "string" && json3.trim().length !== json3.length) {
        break;
      }
      if (typeof json3 != "string" && typeof json3 != "number") {
        break;
      }
      const float2 = Number(json3);
      if (Number.isNaN(float2)) {
        break;
      }
      if (!Number.isFinite(float2)) {
        break;
      }
      if (type2 == ScalarType.FLOAT)
        assertFloat32(float2);
      return float2;
    // int32, fixed32, uint32: JSON value will be a decimal number. Either numbers or strings are accepted.
    case ScalarType.INT32:
    case ScalarType.FIXED32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.UINT32:
      let int322;
      if (typeof json3 == "number")
        int322 = json3;
      else if (typeof json3 == "string" && json3.length > 0) {
        if (json3.trim().length === json3.length)
          int322 = Number(json3);
      }
      if (int322 === void 0)
        break;
      if (type2 == ScalarType.UINT32 || type2 == ScalarType.FIXED32)
        assertUInt32(int322);
      else
        assertInt32(int322);
      return int322;
    // int64, fixed64, uint64: JSON value will be a decimal string. Either numbers or strings are accepted.
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      if (typeof json3 != "number" && typeof json3 != "string")
        break;
      const long = protoInt64.parse(json3);
      return longType ? long.toString() : long;
    case ScalarType.FIXED64:
    case ScalarType.UINT64:
      if (typeof json3 != "number" && typeof json3 != "string")
        break;
      const uLong = protoInt64.uParse(json3);
      return longType ? uLong.toString() : uLong;
    // bool:
    case ScalarType.BOOL:
      if (typeof json3 !== "boolean")
        break;
      return json3;
    // string:
    case ScalarType.STRING:
      if (typeof json3 !== "string") {
        break;
      }
      try {
        encodeURIComponent(json3);
      } catch (e) {
        throw new Error("invalid UTF8");
      }
      return json3;
    // bytes: JSON value will be the data encoded as a string using standard base64 encoding with paddings.
    // Either standard or URL-safe base64 encoding with/without paddings are accepted.
    case ScalarType.BYTES:
      if (json3 === "")
        return new Uint8Array(0);
      if (typeof json3 !== "string")
        break;
      return protoBase64.dec(json3);
  }
  throw new Error();
}
function readEnum(type2, json3, ignoreUnknownFields, nullAsZeroValue) {
  if (json3 === null) {
    if (type2.typeName == "google.protobuf.NullValue") {
      return 0;
    }
    return nullAsZeroValue ? type2.values[0].no : tokenNull;
  }
  switch (typeof json3) {
    case "number":
      if (Number.isInteger(json3)) {
        return json3;
      }
      break;
    case "string":
      const value = type2.findName(json3);
      if (value !== void 0) {
        return value.no;
      }
      if (ignoreUnknownFields) {
        return tokenIgnoredUnknownEnum;
      }
      break;
  }
  throw new Error(`cannot decode enum ${type2.typeName} from JSON: ${debugJsonValue(json3)}`);
}
function canEmitFieldDefaultValue(field) {
  if (field.repeated || field.kind == "map") {
    return true;
  }
  if (field.oneof) {
    return false;
  }
  if (field.kind == "message") {
    return false;
  }
  if (field.opt || field.req) {
    return false;
  }
  return true;
}
function writeField(field, value, options2) {
  if (field.kind == "map") {
    assert(typeof value == "object" && value != null);
    const jsonObj = {};
    const entries = Object.entries(value);
    switch (field.V.kind) {
      case "scalar":
        for (const [entryKey, entryValue] of entries) {
          jsonObj[entryKey.toString()] = writeScalar(field.V.T, entryValue);
        }
        break;
      case "message":
        for (const [entryKey, entryValue] of entries) {
          jsonObj[entryKey.toString()] = entryValue.toJson(options2);
        }
        break;
      case "enum":
        const enumType2 = field.V.T;
        for (const [entryKey, entryValue] of entries) {
          jsonObj[entryKey.toString()] = writeEnum(enumType2, entryValue, options2.enumAsInteger);
        }
        break;
    }
    return options2.emitDefaultValues || entries.length > 0 ? jsonObj : void 0;
  }
  if (field.repeated) {
    assert(Array.isArray(value));
    const jsonArr = [];
    switch (field.kind) {
      case "scalar":
        for (let i = 0; i < value.length; i++) {
          jsonArr.push(writeScalar(field.T, value[i]));
        }
        break;
      case "enum":
        for (let i = 0; i < value.length; i++) {
          jsonArr.push(writeEnum(field.T, value[i], options2.enumAsInteger));
        }
        break;
      case "message":
        for (let i = 0; i < value.length; i++) {
          jsonArr.push(value[i].toJson(options2));
        }
        break;
    }
    return options2.emitDefaultValues || jsonArr.length > 0 ? jsonArr : void 0;
  }
  switch (field.kind) {
    case "scalar":
      return writeScalar(field.T, value);
    case "enum":
      return writeEnum(field.T, value, options2.enumAsInteger);
    case "message":
      return wrapField(field.T, value).toJson(options2);
  }
}
function writeEnum(type2, value, enumAsInteger) {
  var _a21;
  assert(typeof value == "number");
  if (type2.typeName == "google.protobuf.NullValue") {
    return null;
  }
  if (enumAsInteger) {
    return value;
  }
  const val = type2.findNumber(value);
  return (_a21 = val === null || val === void 0 ? void 0 : val.name) !== null && _a21 !== void 0 ? _a21 : value;
}
function writeScalar(type2, value) {
  switch (type2) {
    // int32, fixed32, uint32: JSON value will be a decimal number. Either numbers or strings are accepted.
    case ScalarType.INT32:
    case ScalarType.SFIXED32:
    case ScalarType.SINT32:
    case ScalarType.FIXED32:
    case ScalarType.UINT32:
      assert(typeof value == "number");
      return value;
    // float, double: JSON value will be a number or one of the special string values "NaN", "Infinity", and "-Infinity".
    // Either numbers or strings are accepted. Exponent notation is also accepted.
    case ScalarType.FLOAT:
    // assertFloat32(value);
    case ScalarType.DOUBLE:
      assert(typeof value == "number");
      if (Number.isNaN(value))
        return "NaN";
      if (value === Number.POSITIVE_INFINITY)
        return "Infinity";
      if (value === Number.NEGATIVE_INFINITY)
        return "-Infinity";
      return value;
    // string:
    case ScalarType.STRING:
      assert(typeof value == "string");
      return value;
    // bool:
    case ScalarType.BOOL:
      assert(typeof value == "boolean");
      return value;
    // JSON value will be a decimal string. Either numbers or strings are accepted.
    case ScalarType.UINT64:
    case ScalarType.FIXED64:
    case ScalarType.INT64:
    case ScalarType.SFIXED64:
    case ScalarType.SINT64:
      assert(typeof value == "bigint" || typeof value == "string" || typeof value == "number");
      return value.toString();
    // bytes: JSON value will be the data encoded as a string using standard base64 encoding with paddings.
    // Either standard or URL-safe base64 encoding with/without paddings are accepted.
    case ScalarType.BYTES:
      assert(value instanceof Uint8Array);
      return protoBase64.enc(value);
  }
}
var jsonReadDefaults, jsonWriteDefaults, tokenNull, tokenIgnoredUnknownEnum;
var init_json_format = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/json-format.js"() {
    init_assert();
    init_proto_int64();
    init_proto_base64();
    init_extensions();
    init_extension_accessor();
    init_reflect();
    init_field_wrapper();
    init_scalars();
    init_scalars();
    init_scalar();
    init_is_message();
    jsonReadDefaults = {
      ignoreUnknownFields: false
    };
    jsonWriteDefaults = {
      emitDefaultValues: false,
      enumAsInteger: false,
      useProtoFieldName: false,
      prettySpaces: 0
    };
    tokenNull = /* @__PURE__ */ Symbol();
    tokenIgnoredUnknownEnum = /* @__PURE__ */ Symbol();
  }
});

