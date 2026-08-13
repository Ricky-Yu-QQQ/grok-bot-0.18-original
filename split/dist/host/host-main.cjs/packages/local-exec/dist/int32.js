// ../packages/local-exec/dist/int32.js
function clampInt32(n) {
  if (Number.isNaN(n)) {
    return 0;
  }
  if (n < INT32_MIN2) {
    return INT32_MIN2;
  }
  if (n > INT32_MAX2) {
    return INT32_MAX2;
  }
  return n;
}
var INT32_MIN2, INT32_MAX2;
var init_int32 = __esm({
  "../packages/local-exec/dist/int32.js"() {
    "use strict";
    INT32_MIN2 = -(2 ** 31);
    INT32_MAX2 = 2 ** 31 - 1;
  }
});

