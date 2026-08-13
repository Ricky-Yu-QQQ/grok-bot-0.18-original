// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/proto-base64.js
var encTable, decTable, protoBase64;
var init_proto_base64 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/proto-base64.js"() {
    encTable = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split("");
    decTable = [];
    for (let i = 0; i < encTable.length; i++)
      decTable[encTable[i].charCodeAt(0)] = i;
    decTable["-".charCodeAt(0)] = encTable.indexOf("+");
    decTable["_".charCodeAt(0)] = encTable.indexOf("/");
    protoBase64 = {
      /**
       * Decodes a base64 string to a byte array.
       *
       * - ignores white-space, including line breaks and tabs
       * - allows inner padding (can decode concatenated base64 strings)
       * - does not require padding
       * - understands base64url encoding:
       *   "-" instead of "+",
       *   "_" instead of "/",
       *   no padding
       */
      dec(base64Str) {
        let es2 = base64Str.length * 3 / 4;
        if (base64Str[base64Str.length - 2] == "=")
          es2 -= 2;
        else if (base64Str[base64Str.length - 1] == "=")
          es2 -= 1;
        let bytes = new Uint8Array(es2), bytePos = 0, groupPos = 0, b2, p2 = 0;
        for (let i = 0; i < base64Str.length; i++) {
          b2 = decTable[base64Str.charCodeAt(i)];
          if (b2 === void 0) {
            switch (base64Str[i]) {
              // @ts-ignore TS7029: Fallthrough case in switch
              case "=":
                groupPos = 0;
              // reset state when padding found
              // @ts-ignore TS7029: Fallthrough case in switch
              case "\n":
              case "\r":
              case "	":
              case " ":
                continue;
              // skip white-space, and padding
              default:
                throw Error("invalid base64 string.");
            }
          }
          switch (groupPos) {
            case 0:
              p2 = b2;
              groupPos = 1;
              break;
            case 1:
              bytes[bytePos++] = p2 << 2 | (b2 & 48) >> 4;
              p2 = b2;
              groupPos = 2;
              break;
            case 2:
              bytes[bytePos++] = (p2 & 15) << 4 | (b2 & 60) >> 2;
              p2 = b2;
              groupPos = 3;
              break;
            case 3:
              bytes[bytePos++] = (p2 & 3) << 6 | b2;
              groupPos = 0;
              break;
          }
        }
        if (groupPos == 1)
          throw Error("invalid base64 string.");
        return bytes.subarray(0, bytePos);
      },
      /**
       * Encode a byte array to a base64 string.
       */
      enc(bytes) {
        let base644 = "", groupPos = 0, b2, p2 = 0;
        for (let i = 0; i < bytes.length; i++) {
          b2 = bytes[i];
          switch (groupPos) {
            case 0:
              base644 += encTable[b2 >> 2];
              p2 = (b2 & 3) << 4;
              groupPos = 1;
              break;
            case 1:
              base644 += encTable[p2 | b2 >> 4];
              p2 = (b2 & 15) << 2;
              groupPos = 2;
              break;
            case 2:
              base644 += encTable[p2 | b2 >> 6];
              base644 += encTable[b2 & 63];
              groupPos = 0;
              break;
          }
        }
        if (groupPos) {
          base644 += encTable[p2];
          base644 += "=";
          if (groupPos == 1)
            base644 += "=";
        }
        return base644;
      }
    };
  }
});

