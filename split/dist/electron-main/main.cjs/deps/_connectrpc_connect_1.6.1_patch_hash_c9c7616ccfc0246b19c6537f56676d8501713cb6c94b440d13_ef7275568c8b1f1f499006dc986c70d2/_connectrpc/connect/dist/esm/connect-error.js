// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/connect-error.js
function createMessage(message, code) {
  return message.length ? `[${codeToString(code)}] ${message}` : `[${codeToString(code)}]`;
}
var ConnectError;
var init_connect_error = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/connect-error.js"() {
    init_code();
    init_code_string();
    ConnectError = class _ConnectError extends Error {
      /**
       * Create a new ConnectError.
       * If no code is provided, code "unknown" is used.
       * Outgoing details are only relevant for the server side - a service may
       * raise an error with details, and it is up to the protocol implementation
       * to encode and send the details along with error.
       */
      constructor(message, code = Code.Unknown, metadata, outgoingDetails, cause) {
        super(createMessage(message, code));
        this.name = "ConnectError";
        Object.setPrototypeOf(this, new.target.prototype);
        this.rawMessage = message;
        this.code = code;
        this.metadata = new Headers(metadata !== null && metadata !== void 0 ? metadata : {});
        this.details = outgoingDetails !== null && outgoingDetails !== void 0 ? outgoingDetails : [];
        this.cause = cause;
      }
      /**
       * Convert any value - typically a caught error into a ConnectError,
       * following these rules:
       * - If the value is already a ConnectError, return it as is.
       * - If the value is an AbortError from the fetch API, return the message
       *   of the AbortError with code Canceled.
       * - For other Errors, return the error message with code Unknown by default.
       * - For other values, return the values String representation as a message,
       *   with the code Unknown by default.
       * The original value will be used for the "cause" property for the new
       * ConnectError.
       */
      static from(reason, code = Code.Unknown) {
        if (reason instanceof _ConnectError) {
          return reason;
        }
        if (reason instanceof Error) {
          if (reason.name == "AbortError") {
            return new _ConnectError(reason.message, Code.Canceled);
          }
          return new _ConnectError(reason.message, code, void 0, void 0, reason);
        }
        return new _ConnectError(String(reason), code, void 0, void 0, reason);
      }
      /*static [Symbol.hasInstance](v) {
          if (!(v instanceof Error)) {
              return false;
          }
          if (Object.getPrototypeOf(v) === ConnectError.prototype) {
              return true;
          }
          return (v.name === "ConnectError" &&
              !("_expectedError" in v) &&
              "code" in v &&
              typeof v.code === "number" &&
              "metadata" in v &&
              "details" in v &&
              Array.isArray(v.details) &&
              "rawMessage" in v &&
              typeof v.rawMessage == "string" &&
              "cause" in v);
      }*/
      findDetails(typeOrRegistry) {
        const registry3 = "typeName" in typeOrRegistry ? {
          findMessage: (typeName) => typeName === typeOrRegistry.typeName ? typeOrRegistry : void 0
        } : typeOrRegistry;
        const details = [];
        for (const data of this.details) {
          if ("getType" in data) {
            if (registry3.findMessage(data.getType().typeName)) {
              details.push(data);
            }
            continue;
          }
          const type2 = registry3.findMessage(data.type);
          if (type2) {
            try {
              details.push(type2.fromBinary(data.value));
            } catch (_2) {
            }
          }
        }
        return details;
      }
    };
  }
});

