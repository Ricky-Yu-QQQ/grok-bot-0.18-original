// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/protocol/envelope.js
function createEnvelopeDecoder(readMaxBytes) {
  return new EnvelopeDecoderImpl(readMaxBytes);
}
async function envelopeCompress(envelope, compression, compressMinBytes) {
  let { flags, data } = envelope;
  if ((flags & compressedFlag) === compressedFlag) {
    throw new ConnectError("invalid envelope, already compressed", Code.Internal);
  }
  if (compression && data.byteLength >= compressMinBytes) {
    data = await compression.compress(data);
    flags = flags | compressedFlag;
  }
  return { data, flags };
}
async function envelopeDecompress(envelope, compression, readMaxBytes) {
  let { flags, data } = envelope;
  if ((flags & compressedFlag) === compressedFlag) {
    if (!compression) {
      throw new ConnectError("received compressed envelope, but do not know how to decompress", Code.Internal);
    }
    data = await compression.decompress(data, readMaxBytes);
    flags = flags ^ compressedFlag;
  }
  return { data, flags };
}
function encodeEnvelope(flags, data) {
  const bytes = new Uint8Array(data.length + 5);
  bytes.set(data, 5);
  const v2 = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  v2.setUint8(0, flags);
  v2.setUint32(1, data.length);
  return bytes;
}
var EnvelopeDecoderImpl;
var init_envelope = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/protocol/envelope.js"() {
    init_connect_error();
    init_code();
    init_compression();
    init_limit_io();
    EnvelopeDecoderImpl = class {
      constructor(readMaxBytes) {
        this.readMaxBytes = readMaxBytes;
        this.header = new Uint8Array(5);
        this.headerView = new DataView(this.header.buffer);
        this.buf = [];
      }
      get byteLength() {
        return this.buf.reduce((a, b2) => a + b2.byteLength, 0);
      }
      decode(chunk) {
        this.buf.push(chunk);
        const envs = [];
        for (; ; ) {
          let env = this.pop();
          if (!env) {
            break;
          }
          envs.push(env);
        }
        return envs;
      }
      // consume an enveloped message
      pop() {
        if (!this.env) {
          this.env = this.head();
          if (!this.env) {
            return void 0;
          }
        }
        if (this.cons(this.env.data)) {
          const env = this.env;
          this.env = void 0;
          return env;
        }
        return void 0;
      }
      // consume header
      head() {
        if (!this.cons(this.header)) {
          return void 0;
        }
        const flags = this.headerView.getUint8(0);
        const length = this.headerView.getUint32(1);
        assertReadMaxBytes(this.readMaxBytes, length, true);
        return {
          flags,
          data: new Uint8Array(length)
        };
      }
      // consume from buffer, fill target
      cons(target) {
        const wantLength = target.byteLength;
        if (this.byteLength < wantLength) {
          return false;
        }
        let offset = 0;
        while (offset < wantLength) {
          const chunk = this.buf.shift();
          if (chunk.byteLength > wantLength - offset) {
            target.set(chunk.subarray(0, wantLength - offset), offset);
            this.buf.unshift(chunk.subarray(wantLength - offset));
            offset += wantLength - offset;
          } else {
            target.set(chunk, offset);
            offset += chunk.byteLength;
          }
        }
        return true;
      }
    };
  }
});

