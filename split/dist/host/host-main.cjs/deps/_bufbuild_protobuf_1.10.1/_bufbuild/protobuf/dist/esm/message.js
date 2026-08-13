// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/message.js
var Message;
var init_message = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/message.js"() {
    Message = class {
      /**
       * Compare with a message of the same type.
       * Note that this function disregards extensions and unknown fields.
       */
      equals(other) {
        return this.getType().runtime.util.equals(this.getType(), this, other);
      }
      /**
       * Create a deep copy.
       */
      clone() {
        return this.getType().runtime.util.clone(this);
      }
      /**
       * Parse from binary data, merging fields.
       *
       * Repeated fields are appended. Map entries are added, overwriting
       * existing keys.
       *
       * If a message field is already present, it will be merged with the
       * new data.
       */
      fromBinary(bytes, options2) {
        const type2 = this.getType(), format3 = type2.runtime.bin, opt = format3.makeReadOptions(options2);
        format3.readMessage(this, opt.readerFactory(bytes), bytes.byteLength, opt);
        return this;
      }
      /**
       * Parse a message from a JSON value.
       */
      fromJson(jsonValue, options2) {
        const type2 = this.getType(), format3 = type2.runtime.json, opt = format3.makeReadOptions(options2);
        format3.readMessage(type2, jsonValue, opt, this);
        return this;
      }
      /**
       * Parse a message from a JSON string.
       */
      fromJsonString(jsonString, options2) {
        let json3;
        try {
          json3 = JSON.parse(jsonString);
        } catch (e) {
          throw new Error(`cannot decode ${this.getType().typeName} from JSON: ${e instanceof Error ? e.message : String(e)}`);
        }
        return this.fromJson(json3, options2);
      }
      /**
       * Serialize the message to binary data.
       */
      toBinary(options2) {
        const type2 = this.getType(), bin = type2.runtime.bin, opt = bin.makeWriteOptions(options2), writer = opt.writerFactory();
        bin.writeMessage(this, writer, opt);
        return writer.finish();
      }
      /**
       * Serialize the message to a JSON value, a JavaScript value that can be
       * passed to JSON.stringify().
       */
      toJson(options2) {
        const type2 = this.getType(), json3 = type2.runtime.json, opt = json3.makeWriteOptions(options2);
        return json3.writeMessage(this, opt);
      }
      /**
       * Serialize the message to a JSON string.
       */
      toJsonString(options2) {
        var _a21;
        const value = this.toJson(options2);
        return JSON.stringify(value, null, (_a21 = options2 === null || options2 === void 0 ? void 0 : options2.prettySpaces) !== null && _a21 !== void 0 ? _a21 : 0);
      }
      /**
       * Override for serialization behavior. This will be invoked when calling
       * JSON.stringify on this message (i.e. JSON.stringify(msg)).
       *
       * Note that this will not serialize google.protobuf.Any with a packed
       * message because the protobuf JSON format specifies that it needs to be
       * unpacked, and this is only possible with a type registry to look up the
       * message type.  As a result, attempting to serialize a message with this
       * type will throw an Error.
       *
       * This method is protected because you should not need to invoke it
       * directly -- instead use JSON.stringify or toJsonString for
       * stringified JSON.  Alternatively, if actual JSON is desired, you should
       * use toJson.
       */
      toJSON() {
        return this.toJson({
          emitDefaultValues: true
        });
      }
      /**
       * Retrieve the MessageType of this message - a singleton that represents
       * the protobuf message declaration and provides metadata for reflection-
       * based operations.
       */
      getType() {
        return Object.getPrototypeOf(this).constructor;
      }
    };
  }
});

