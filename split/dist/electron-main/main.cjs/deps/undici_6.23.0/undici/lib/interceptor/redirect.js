// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/undici@6.23.0/node_modules/undici/lib/interceptor/redirect.js
var require_redirect = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/undici@6.23.0/node_modules/undici/lib/interceptor/redirect.js"(exports2, module2) {
    "use strict";
    var RedirectHandler = require_redirect_handler();
    module2.exports = (opts) => {
      const globalMaxRedirections = opts?.maxRedirections;
      return (dispatch) => {
        return function redirectInterceptor(opts2, handler) {
          const { maxRedirections = globalMaxRedirections, ...baseOpts } = opts2;
          if (!maxRedirections) {
            return dispatch(opts2, handler);
          }
          const redirectHandler = new RedirectHandler(
            dispatch,
            maxRedirections,
            opts2,
            handler
          );
          return dispatch(baseOpts, redirectHandler);
        };
      };
    };
  }
});

