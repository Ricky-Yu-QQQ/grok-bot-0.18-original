// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/protocol/normalize.js
function normalize2(type2, message) {
  return message instanceof type2 ? message : new type2(message);
}
function normalizeIterable(messageType, input) {
  function transform3(result) {
    if (result.done === true) {
      return result;
    }
    return {
      done: result.done,
      value: normalize2(messageType, result.value)
    };
  }
  return {
    [Symbol.asyncIterator]() {
      const it2 = input[Symbol.asyncIterator]();
      const res = {
        next: () => it2.next().then(transform3)
      };
      if (it2.throw !== void 0) {
        res.throw = (e) => it2.throw(e).then(transform3);
      }
      if (it2.return !== void 0) {
        res.return = (v2) => it2.return(v2).then(transform3);
      }
      return res;
    }
  };
}
var init_normalize2 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@connectrpc+connect@1.6.1_patch_hash=c9c7616ccfc0246b19c6537f56676d8501713cb6c94b440d13_ef7275568c8b1f1f499006dc986c70d2/node_modules/@connectrpc/connect/dist/esm/protocol/normalize.js"() {
  }
});

