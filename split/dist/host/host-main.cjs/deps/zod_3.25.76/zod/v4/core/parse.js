// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/v4/core/parse.js
var _parse2, _parseAsync2, _safeParse2, safeParse3, _safeParseAsync2, safeParseAsync3;
var init_parse3 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/v4/core/parse.js"() {
    init_core5();
    init_errors6();
    init_util3();
    _parse2 = (_Err) => (schema2, value, _ctx, _params) => {
      const ctx = _ctx ? Object.assign(_ctx, { async: false }) : { async: false };
      const result = schema2._zod.run({ value, issues: [] }, ctx);
      if (result instanceof Promise) {
        throw new $ZodAsyncError2();
      }
      if (result.issues.length) {
        const e = new (_params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue2(iss, ctx, config2())));
        captureStackTrace2(e, _params?.callee);
        throw e;
      }
      return result.value;
    };
    _parseAsync2 = (_Err) => async (schema2, value, _ctx, params) => {
      const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
      let result = schema2._zod.run({ value, issues: [] }, ctx);
      if (result instanceof Promise)
        result = await result;
      if (result.issues.length) {
        const e = new (params?.Err ?? _Err)(result.issues.map((iss) => finalizeIssue2(iss, ctx, config2())));
        captureStackTrace2(e, params?.callee);
        throw e;
      }
      return result.value;
    };
    _safeParse2 = (_Err) => (schema2, value, _ctx) => {
      const ctx = _ctx ? { ..._ctx, async: false } : { async: false };
      const result = schema2._zod.run({ value, issues: [] }, ctx);
      if (result instanceof Promise) {
        throw new $ZodAsyncError2();
      }
      return result.issues.length ? {
        success: false,
        error: new (_Err ?? $ZodError2)(result.issues.map((iss) => finalizeIssue2(iss, ctx, config2())))
      } : { success: true, data: result.value };
    };
    safeParse3 = /* @__PURE__ */ _safeParse2($ZodRealError2);
    _safeParseAsync2 = (_Err) => async (schema2, value, _ctx) => {
      const ctx = _ctx ? Object.assign(_ctx, { async: true }) : { async: true };
      let result = schema2._zod.run({ value, issues: [] }, ctx);
      if (result instanceof Promise)
        result = await result;
      return result.issues.length ? {
        success: false,
        error: new _Err(result.issues.map((iss) => finalizeIssue2(iss, ctx, config2())))
      } : { success: true, data: result.value };
    };
    safeParseAsync3 = /* @__PURE__ */ _safeParseAsync2($ZodRealError2);
  }
});

