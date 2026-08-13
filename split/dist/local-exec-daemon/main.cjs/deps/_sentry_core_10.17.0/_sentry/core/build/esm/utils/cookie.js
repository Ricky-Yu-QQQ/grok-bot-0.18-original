// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/cookie.js
function parseCookie(str2) {
  const obj = {};
  let index = 0;
  while (index < str2.length) {
    const eqIdx = str2.indexOf("=", index);
    if (eqIdx === -1) {
      break;
    }
    let endIdx = str2.indexOf(";", index);
    if (endIdx === -1) {
      endIdx = str2.length;
    } else if (endIdx < eqIdx) {
      index = str2.lastIndexOf(";", eqIdx - 1) + 1;
      continue;
    }
    const key = str2.slice(index, eqIdx).trim();
    if (void 0 === obj[key]) {
      let val = str2.slice(eqIdx + 1, endIdx).trim();
      if (val.charCodeAt(0) === 34) {
        val = val.slice(1, -1);
      }
      try {
        obj[key] = val.indexOf("%") !== -1 ? decodeURIComponent(val) : val;
      } catch {
        obj[key] = val;
      }
    }
    index = endIdx + 1;
  }
  return obj;
}

