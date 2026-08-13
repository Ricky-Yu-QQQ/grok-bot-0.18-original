// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect-node@1.6.1_@bufbuild+protobuf@1.10.1_@connectrpc+connect@1.6.1_patc_c333e1fd2007e07028093d0fe22e3f55/node_modules/@connectrpc/connect-node/dist/esm/compression.js
function wrapZLibErrors(promise2, readMaxBytes) {
  return promise2.catch((e) => {
    const props = getNodeErrorProps(e);
    let code = Code.Internal;
    let message = "decompression failed";
    switch (props.code) {
      case "ERR_BUFFER_TOO_LARGE":
        code = Code.ResourceExhausted;
        message = `message is larger than configured readMaxBytes ${readMaxBytes} after decompression`;
        break;
      case "Z_DATA_ERROR":
      case "ERR_PADDING_2":
        code = Code.InvalidArgument;
        break;
      default:
        if (props.code !== void 0 && props.code.startsWith("ERR__ERROR_FORMAT_")) {
          code = Code.InvalidArgument;
        }
        break;
    }
    return Promise.reject(new ConnectError(message, code, void 0, void 0, e));
  });
}
var zlib, import_util4, gzip2, gunzip2, brotliCompress2, brotliDecompress2, compressionGzip, compressionBrotli;
var init_compression2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect-node@1.6.1_@bufbuild+protobuf@1.10.1_@connectrpc+connect@1.6.1_patc_c333e1fd2007e07028093d0fe22e3f55/node_modules/@connectrpc/connect-node/dist/esm/compression.js"() {
    zlib = __toESM(require("zlib"), 1);
    import_util4 = require("util");
    init_esm15();
    init_node_error();
    gzip2 = (0, import_util4.promisify)(zlib.gzip);
    gunzip2 = (0, import_util4.promisify)(zlib.gunzip);
    brotliCompress2 = (0, import_util4.promisify)(zlib.brotliCompress);
    brotliDecompress2 = (0, import_util4.promisify)(zlib.brotliDecompress);
    compressionGzip = {
      name: "gzip",
      compress(bytes) {
        return gzip2(bytes, {});
      },
      decompress(bytes, readMaxBytes) {
        if (bytes.length == 0) {
          return Promise.resolve(new Uint8Array(0));
        }
        return wrapZLibErrors(gunzip2(bytes, {
          maxOutputLength: readMaxBytes
        }), readMaxBytes);
      }
    };
    compressionBrotli = {
      name: "br",
      compress(bytes) {
        return brotliCompress2(bytes, {});
      },
      decompress(bytes, readMaxBytes) {
        if (bytes.length == 0) {
          return Promise.resolve(new Uint8Array(0));
        }
        return wrapZLibErrors(brotliDecompress2(bytes, {
          maxOutputLength: readMaxBytes
        }), readMaxBytes);
      }
    };
  }
});

