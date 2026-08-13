// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/v4/classic/schemas.js
function string5(params) {
  return _string2(ZodString3, params);
}
function url2(params) {
  return _url2(ZodURL2, params);
}
function number5(params) {
  return _number2(ZodNumber3, params);
}
function int3(params) {
  return _int2(ZodNumberFormat2, params);
}
function boolean5(params) {
  return _boolean2(ZodBoolean3, params);
}
function _null7(params) {
  return _null6(ZodNull3, params);
}
function any2() {
  return _any2(ZodAny3);
}
function unknown2() {
  return _unknown2(ZodUnknown3);
}
function never2(params) {
  return _never2(ZodNever3, params);
}
function array2(element, params) {
  return _array2(ZodArray3, element, params);
}
function object3(shape, params) {
  const def = {
    type: "object",
    get shape() {
      util_exports2.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    ...util_exports2.normalizeParams(params)
  };
  return new ZodObject3(def);
}
function looseObject2(shape, params) {
  return new ZodObject3({
    type: "object",
    get shape() {
      util_exports2.assignProp(this, "shape", { ...shape });
      return this.shape;
    },
    catchall: unknown2(),
    ...util_exports2.normalizeParams(params)
  });
}
function union2(options2, params) {
  return new ZodUnion3({
    type: "union",
    options: options2,
    ...util_exports2.normalizeParams(params)
  });
}
function discriminatedUnion2(discriminator, options2, params) {
  return new ZodDiscriminatedUnion3({
    type: "union",
    options: options2,
    discriminator,
    ...util_exports2.normalizeParams(params)
  });
}
function intersection2(left, right) {
  return new ZodIntersection3({
    type: "intersection",
    left,
    right
  });
}
function record2(keyType, valueType, params) {
  return new ZodRecord3({
    type: "record",
    keyType,
    valueType,
    ...util_exports2.normalizeParams(params)
  });
}
function _enum2(values, params) {
  const entries = Array.isArray(values) ? Object.fromEntries(values.map((v2) => [v2, v2])) : values;
  return new ZodEnum3({
    type: "enum",
    entries,
    ...util_exports2.normalizeParams(params)
  });
}
function literal2(value, params) {
  return new ZodLiteral3({
    type: "literal",
    values: Array.isArray(value) ? value : [value],
    ...util_exports2.normalizeParams(params)
  });
}
function transform2(fn) {
  return new ZodTransform2({
    type: "transform",
    transform: fn
  });
}
function optional2(innerType) {
  return new ZodOptional3({
    type: "optional",
    innerType
  });
}
function nullable2(innerType) {
  return new ZodNullable3({
    type: "nullable",
    innerType
  });
}
function _default3(innerType, defaultValue) {
  return new ZodDefault3({
    type: "default",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
function prefault2(innerType, defaultValue) {
  return new ZodPrefault2({
    type: "prefault",
    innerType,
    get defaultValue() {
      return typeof defaultValue === "function" ? defaultValue() : defaultValue;
    }
  });
}
function nonoptional2(innerType, params) {
  return new ZodNonOptional2({
    type: "nonoptional",
    innerType,
    ...util_exports2.normalizeParams(params)
  });
}
function _catch2(innerType, catchValue) {
  return new ZodCatch3({
    type: "catch",
    innerType,
    catchValue: typeof catchValue === "function" ? catchValue : () => catchValue
  });
}
function pipe3(in_, out) {
  return new ZodPipe2({
    type: "pipe",
    in: in_,
    out
    // ...util.normalizeParams(params),
  });
}
function readonly2(innerType) {
  return new ZodReadonly3({
    type: "readonly",
    innerType
  });
}
function check2(fn) {
  const ch = new $ZodCheck2({
    check: "custom"
    // ...util.normalizeParams(params),
  });
  ch._zod.check = fn;
  return ch;
}
function custom3(fn, _params) {
  return _custom2(ZodCustom2, fn ?? (() => true), _params);
}
function refine2(fn, _params = {}) {
  return _refine2(ZodCustom2, fn, _params);
}
function superRefine2(fn) {
  const ch = check2((payload) => {
    payload.addIssue = (issue3) => {
      if (typeof issue3 === "string") {
        payload.issues.push(util_exports2.issue(issue3, payload.value, ch._zod.def));
      } else {
        const _issue = issue3;
        if (_issue.fatal)
          _issue.continue = false;
        _issue.code ?? (_issue.code = "custom");
        _issue.input ?? (_issue.input = payload.value);
        _issue.inst ?? (_issue.inst = ch);
        _issue.continue ?? (_issue.continue = !ch._zod.def.abort);
        payload.issues.push(util_exports2.issue(_issue));
      }
    };
    return fn(payload.value, payload);
  });
  return ch;
}
function preprocess2(fn, schema2) {
  return pipe3(transform2(fn), schema2);
}
var ZodType3, _ZodString2, ZodString3, ZodStringFormat2, ZodEmail2, ZodGUID2, ZodUUID2, ZodURL2, ZodEmoji2, ZodNanoID2, ZodCUID3, ZodCUID22, ZodULID2, ZodXID2, ZodKSUID2, ZodIPv42, ZodIPv62, ZodCIDRv42, ZodCIDRv62, ZodBase642, ZodBase64URL2, ZodE1642, ZodJWT2, ZodNumber3, ZodNumberFormat2, ZodBoolean3, ZodBigInt3, ZodNull3, ZodAny3, ZodUnknown3, ZodNever3, ZodDate3, ZodArray3, ZodObject3, ZodUnion3, ZodDiscriminatedUnion3, ZodIntersection3, ZodRecord3, ZodEnum3, ZodLiteral3, ZodTransform2, ZodOptional3, ZodNullable3, ZodDefault3, ZodPrefault2, ZodNonOptional2, ZodCatch3, ZodPipe2, ZodReadonly3, ZodCustom2;
var init_schemas4 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@3.25.76/node_modules/zod/v4/classic/schemas.js"() {
    init_core6();
    init_core6();
    init_checks4();
    init_iso2();
    init_parse4();
    ZodType3 = /* @__PURE__ */ $constructor2("ZodType", (inst, def) => {
      $ZodType2.init(inst, def);
      inst.def = def;
      Object.defineProperty(inst, "_def", { value: def });
      inst.check = (...checks) => {
        return inst.clone(
          {
            ...def,
            checks: [
              ...def.checks ?? [],
              ...checks.map((ch) => typeof ch === "function" ? { _zod: { check: ch, def: { check: "custom" }, onattach: [] } } : ch)
            ]
          }
          // { parent: true }
        );
      };
      inst.clone = (def2, params) => clone3(inst, def2, params);
      inst.brand = () => inst;
      inst.register = ((reg, meta3) => {
        reg.add(inst, meta3);
        return inst;
      });
      inst.parse = (data, params) => parse9(inst, data, params, { callee: inst.parse });
      inst.safeParse = (data, params) => safeParse4(inst, data, params);
      inst.parseAsync = async (data, params) => parseAsync3(inst, data, params, { callee: inst.parseAsync });
      inst.safeParseAsync = async (data, params) => safeParseAsync4(inst, data, params);
      inst.spa = inst.safeParseAsync;
      inst.refine = (check3, params) => inst.check(refine2(check3, params));
      inst.superRefine = (refinement) => inst.check(superRefine2(refinement));
      inst.overwrite = (fn) => inst.check(_overwrite2(fn));
      inst.optional = () => optional2(inst);
      inst.nullable = () => nullable2(inst);
      inst.nullish = () => optional2(nullable2(inst));
      inst.nonoptional = (params) => nonoptional2(inst, params);
      inst.array = () => array2(inst);
      inst.or = (arg) => union2([inst, arg]);
      inst.and = (arg) => intersection2(inst, arg);
      inst.transform = (tx) => pipe3(inst, transform2(tx));
      inst.default = (def2) => _default3(inst, def2);
      inst.prefault = (def2) => prefault2(inst, def2);
      inst.catch = (params) => _catch2(inst, params);
      inst.pipe = (target) => pipe3(inst, target);
      inst.readonly = () => readonly2(inst);
      inst.describe = (description3) => {
        const cl = inst.clone();
        globalRegistry2.add(cl, { description: description3 });
        return cl;
      };
      Object.defineProperty(inst, "description", {
        get() {
          return globalRegistry2.get(inst)?.description;
        },
        configurable: true
      });
      inst.meta = (...args) => {
        if (args.length === 0) {
          return globalRegistry2.get(inst);
        }
        const cl = inst.clone();
        globalRegistry2.add(cl, args[0]);
        return cl;
      };
      inst.isOptional = () => inst.safeParse(void 0).success;
      inst.isNullable = () => inst.safeParse(null).success;
      return inst;
    });
    _ZodString2 = /* @__PURE__ */ $constructor2("_ZodString", (inst, def) => {
      $ZodString2.init(inst, def);
      ZodType3.init(inst, def);
      const bag = inst._zod.bag;
      inst.format = bag.format ?? null;
      inst.minLength = bag.minimum ?? null;
      inst.maxLength = bag.maximum ?? null;
      inst.regex = (...args) => inst.check(_regex2(...args));
      inst.includes = (...args) => inst.check(_includes2(...args));
      inst.startsWith = (...args) => inst.check(_startsWith2(...args));
      inst.endsWith = (...args) => inst.check(_endsWith2(...args));
      inst.min = (...args) => inst.check(_minLength2(...args));
      inst.max = (...args) => inst.check(_maxLength2(...args));
      inst.length = (...args) => inst.check(_length2(...args));
      inst.nonempty = (...args) => inst.check(_minLength2(1, ...args));
      inst.lowercase = (params) => inst.check(_lowercase2(params));
      inst.uppercase = (params) => inst.check(_uppercase2(params));
      inst.trim = () => inst.check(_trim2());
      inst.normalize = (...args) => inst.check(_normalize2(...args));
      inst.toLowerCase = () => inst.check(_toLowerCase2());
      inst.toUpperCase = () => inst.check(_toUpperCase2());
    });
    ZodString3 = /* @__PURE__ */ $constructor2("ZodString", (inst, def) => {
      $ZodString2.init(inst, def);
      _ZodString2.init(inst, def);
      inst.email = (params) => inst.check(_email2(ZodEmail2, params));
      inst.url = (params) => inst.check(_url2(ZodURL2, params));
      inst.jwt = (params) => inst.check(_jwt2(ZodJWT2, params));
      inst.emoji = (params) => inst.check(_emoji4(ZodEmoji2, params));
      inst.guid = (params) => inst.check(_guid2(ZodGUID2, params));
      inst.uuid = (params) => inst.check(_uuid2(ZodUUID2, params));
      inst.uuidv4 = (params) => inst.check(_uuidv42(ZodUUID2, params));
      inst.uuidv6 = (params) => inst.check(_uuidv62(ZodUUID2, params));
      inst.uuidv7 = (params) => inst.check(_uuidv72(ZodUUID2, params));
      inst.nanoid = (params) => inst.check(_nanoid2(ZodNanoID2, params));
      inst.guid = (params) => inst.check(_guid2(ZodGUID2, params));
      inst.cuid = (params) => inst.check(_cuid3(ZodCUID3, params));
      inst.cuid2 = (params) => inst.check(_cuid22(ZodCUID22, params));
      inst.ulid = (params) => inst.check(_ulid2(ZodULID2, params));
      inst.base64 = (params) => inst.check(_base642(ZodBase642, params));
      inst.base64url = (params) => inst.check(_base64url2(ZodBase64URL2, params));
      inst.xid = (params) => inst.check(_xid2(ZodXID2, params));
      inst.ksuid = (params) => inst.check(_ksuid2(ZodKSUID2, params));
      inst.ipv4 = (params) => inst.check(_ipv42(ZodIPv42, params));
      inst.ipv6 = (params) => inst.check(_ipv62(ZodIPv62, params));
      inst.cidrv4 = (params) => inst.check(_cidrv42(ZodCIDRv42, params));
      inst.cidrv6 = (params) => inst.check(_cidrv62(ZodCIDRv62, params));
      inst.e164 = (params) => inst.check(_e1642(ZodE1642, params));
      inst.datetime = (params) => inst.check(datetime4(params));
      inst.date = (params) => inst.check(date6(params));
      inst.time = (params) => inst.check(time4(params));
      inst.duration = (params) => inst.check(duration4(params));
    });
    ZodStringFormat2 = /* @__PURE__ */ $constructor2("ZodStringFormat", (inst, def) => {
      $ZodStringFormat2.init(inst, def);
      _ZodString2.init(inst, def);
    });
    ZodEmail2 = /* @__PURE__ */ $constructor2("ZodEmail", (inst, def) => {
      $ZodEmail2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodGUID2 = /* @__PURE__ */ $constructor2("ZodGUID", (inst, def) => {
      $ZodGUID2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodUUID2 = /* @__PURE__ */ $constructor2("ZodUUID", (inst, def) => {
      $ZodUUID2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodURL2 = /* @__PURE__ */ $constructor2("ZodURL", (inst, def) => {
      $ZodURL2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodEmoji2 = /* @__PURE__ */ $constructor2("ZodEmoji", (inst, def) => {
      $ZodEmoji2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodNanoID2 = /* @__PURE__ */ $constructor2("ZodNanoID", (inst, def) => {
      $ZodNanoID2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodCUID3 = /* @__PURE__ */ $constructor2("ZodCUID", (inst, def) => {
      $ZodCUID3.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodCUID22 = /* @__PURE__ */ $constructor2("ZodCUID2", (inst, def) => {
      $ZodCUID22.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodULID2 = /* @__PURE__ */ $constructor2("ZodULID", (inst, def) => {
      $ZodULID2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodXID2 = /* @__PURE__ */ $constructor2("ZodXID", (inst, def) => {
      $ZodXID2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodKSUID2 = /* @__PURE__ */ $constructor2("ZodKSUID", (inst, def) => {
      $ZodKSUID2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodIPv42 = /* @__PURE__ */ $constructor2("ZodIPv4", (inst, def) => {
      $ZodIPv42.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodIPv62 = /* @__PURE__ */ $constructor2("ZodIPv6", (inst, def) => {
      $ZodIPv62.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodCIDRv42 = /* @__PURE__ */ $constructor2("ZodCIDRv4", (inst, def) => {
      $ZodCIDRv42.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodCIDRv62 = /* @__PURE__ */ $constructor2("ZodCIDRv6", (inst, def) => {
      $ZodCIDRv62.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodBase642 = /* @__PURE__ */ $constructor2("ZodBase64", (inst, def) => {
      $ZodBase642.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodBase64URL2 = /* @__PURE__ */ $constructor2("ZodBase64URL", (inst, def) => {
      $ZodBase64URL2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodE1642 = /* @__PURE__ */ $constructor2("ZodE164", (inst, def) => {
      $ZodE1642.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodJWT2 = /* @__PURE__ */ $constructor2("ZodJWT", (inst, def) => {
      $ZodJWT2.init(inst, def);
      ZodStringFormat2.init(inst, def);
    });
    ZodNumber3 = /* @__PURE__ */ $constructor2("ZodNumber", (inst, def) => {
      $ZodNumber2.init(inst, def);
      ZodType3.init(inst, def);
      inst.gt = (value, params) => inst.check(_gt2(value, params));
      inst.gte = (value, params) => inst.check(_gte2(value, params));
      inst.min = (value, params) => inst.check(_gte2(value, params));
      inst.lt = (value, params) => inst.check(_lt2(value, params));
      inst.lte = (value, params) => inst.check(_lte2(value, params));
      inst.max = (value, params) => inst.check(_lte2(value, params));
      inst.int = (params) => inst.check(int3(params));
      inst.safe = (params) => inst.check(int3(params));
      inst.positive = (params) => inst.check(_gt2(0, params));
      inst.nonnegative = (params) => inst.check(_gte2(0, params));
      inst.negative = (params) => inst.check(_lt2(0, params));
      inst.nonpositive = (params) => inst.check(_lte2(0, params));
      inst.multipleOf = (value, params) => inst.check(_multipleOf2(value, params));
      inst.step = (value, params) => inst.check(_multipleOf2(value, params));
      inst.finite = () => inst;
      const bag = inst._zod.bag;
      inst.minValue = Math.max(bag.minimum ?? Number.NEGATIVE_INFINITY, bag.exclusiveMinimum ?? Number.NEGATIVE_INFINITY) ?? null;
      inst.maxValue = Math.min(bag.maximum ?? Number.POSITIVE_INFINITY, bag.exclusiveMaximum ?? Number.POSITIVE_INFINITY) ?? null;
      inst.isInt = (bag.format ?? "").includes("int") || Number.isSafeInteger(bag.multipleOf ?? 0.5);
      inst.isFinite = true;
      inst.format = bag.format ?? null;
    });
    ZodNumberFormat2 = /* @__PURE__ */ $constructor2("ZodNumberFormat", (inst, def) => {
      $ZodNumberFormat2.init(inst, def);
      ZodNumber3.init(inst, def);
    });
    ZodBoolean3 = /* @__PURE__ */ $constructor2("ZodBoolean", (inst, def) => {
      $ZodBoolean2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodBigInt3 = /* @__PURE__ */ $constructor2("ZodBigInt", (inst, def) => {
      $ZodBigInt2.init(inst, def);
      ZodType3.init(inst, def);
      inst.gte = (value, params) => inst.check(_gte2(value, params));
      inst.min = (value, params) => inst.check(_gte2(value, params));
      inst.gt = (value, params) => inst.check(_gt2(value, params));
      inst.gte = (value, params) => inst.check(_gte2(value, params));
      inst.min = (value, params) => inst.check(_gte2(value, params));
      inst.lt = (value, params) => inst.check(_lt2(value, params));
      inst.lte = (value, params) => inst.check(_lte2(value, params));
      inst.max = (value, params) => inst.check(_lte2(value, params));
      inst.positive = (params) => inst.check(_gt2(BigInt(0), params));
      inst.negative = (params) => inst.check(_lt2(BigInt(0), params));
      inst.nonpositive = (params) => inst.check(_lte2(BigInt(0), params));
      inst.nonnegative = (params) => inst.check(_gte2(BigInt(0), params));
      inst.multipleOf = (value, params) => inst.check(_multipleOf2(value, params));
      const bag = inst._zod.bag;
      inst.minValue = bag.minimum ?? null;
      inst.maxValue = bag.maximum ?? null;
      inst.format = bag.format ?? null;
    });
    ZodNull3 = /* @__PURE__ */ $constructor2("ZodNull", (inst, def) => {
      $ZodNull2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodAny3 = /* @__PURE__ */ $constructor2("ZodAny", (inst, def) => {
      $ZodAny2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodUnknown3 = /* @__PURE__ */ $constructor2("ZodUnknown", (inst, def) => {
      $ZodUnknown2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodNever3 = /* @__PURE__ */ $constructor2("ZodNever", (inst, def) => {
      $ZodNever2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodDate3 = /* @__PURE__ */ $constructor2("ZodDate", (inst, def) => {
      $ZodDate2.init(inst, def);
      ZodType3.init(inst, def);
      inst.min = (value, params) => inst.check(_gte2(value, params));
      inst.max = (value, params) => inst.check(_lte2(value, params));
      const c = inst._zod.bag;
      inst.minDate = c.minimum ? new Date(c.minimum) : null;
      inst.maxDate = c.maximum ? new Date(c.maximum) : null;
    });
    ZodArray3 = /* @__PURE__ */ $constructor2("ZodArray", (inst, def) => {
      $ZodArray2.init(inst, def);
      ZodType3.init(inst, def);
      inst.element = def.element;
      inst.min = (minLength, params) => inst.check(_minLength2(minLength, params));
      inst.nonempty = (params) => inst.check(_minLength2(1, params));
      inst.max = (maxLength, params) => inst.check(_maxLength2(maxLength, params));
      inst.length = (len, params) => inst.check(_length2(len, params));
      inst.unwrap = () => inst.element;
    });
    ZodObject3 = /* @__PURE__ */ $constructor2("ZodObject", (inst, def) => {
      $ZodObject2.init(inst, def);
      ZodType3.init(inst, def);
      util_exports2.defineLazy(inst, "shape", () => def.shape);
      inst.keyof = () => _enum2(Object.keys(inst._zod.def.shape));
      inst.catchall = (catchall) => inst.clone({ ...inst._zod.def, catchall });
      inst.passthrough = () => inst.clone({ ...inst._zod.def, catchall: unknown2() });
      inst.loose = () => inst.clone({ ...inst._zod.def, catchall: unknown2() });
      inst.strict = () => inst.clone({ ...inst._zod.def, catchall: never2() });
      inst.strip = () => inst.clone({ ...inst._zod.def, catchall: void 0 });
      inst.extend = (incoming) => {
        return util_exports2.extend(inst, incoming);
      };
      inst.merge = (other) => util_exports2.merge(inst, other);
      inst.pick = (mask) => util_exports2.pick(inst, mask);
      inst.omit = (mask) => util_exports2.omit(inst, mask);
      inst.partial = (...args) => util_exports2.partial(ZodOptional3, inst, args[0]);
      inst.required = (...args) => util_exports2.required(ZodNonOptional2, inst, args[0]);
    });
    ZodUnion3 = /* @__PURE__ */ $constructor2("ZodUnion", (inst, def) => {
      $ZodUnion2.init(inst, def);
      ZodType3.init(inst, def);
      inst.options = def.options;
    });
    ZodDiscriminatedUnion3 = /* @__PURE__ */ $constructor2("ZodDiscriminatedUnion", (inst, def) => {
      ZodUnion3.init(inst, def);
      $ZodDiscriminatedUnion2.init(inst, def);
    });
    ZodIntersection3 = /* @__PURE__ */ $constructor2("ZodIntersection", (inst, def) => {
      $ZodIntersection2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodRecord3 = /* @__PURE__ */ $constructor2("ZodRecord", (inst, def) => {
      $ZodRecord2.init(inst, def);
      ZodType3.init(inst, def);
      inst.keyType = def.keyType;
      inst.valueType = def.valueType;
    });
    ZodEnum3 = /* @__PURE__ */ $constructor2("ZodEnum", (inst, def) => {
      $ZodEnum2.init(inst, def);
      ZodType3.init(inst, def);
      inst.enum = def.entries;
      inst.options = Object.values(def.entries);
      const keys = new Set(Object.keys(def.entries));
      inst.extract = (values, params) => {
        const newEntries = {};
        for (const value of values) {
          if (keys.has(value)) {
            newEntries[value] = def.entries[value];
          } else
            throw new Error(`Key ${value} not found in enum`);
        }
        return new ZodEnum3({
          ...def,
          checks: [],
          ...util_exports2.normalizeParams(params),
          entries: newEntries
        });
      };
      inst.exclude = (values, params) => {
        const newEntries = { ...def.entries };
        for (const value of values) {
          if (keys.has(value)) {
            delete newEntries[value];
          } else
            throw new Error(`Key ${value} not found in enum`);
        }
        return new ZodEnum3({
          ...def,
          checks: [],
          ...util_exports2.normalizeParams(params),
          entries: newEntries
        });
      };
    });
    ZodLiteral3 = /* @__PURE__ */ $constructor2("ZodLiteral", (inst, def) => {
      $ZodLiteral2.init(inst, def);
      ZodType3.init(inst, def);
      inst.values = new Set(def.values);
      Object.defineProperty(inst, "value", {
        get() {
          if (def.values.length > 1) {
            throw new Error("This schema contains multiple valid literal values. Use `.values` instead.");
          }
          return def.values[0];
        }
      });
    });
    ZodTransform2 = /* @__PURE__ */ $constructor2("ZodTransform", (inst, def) => {
      $ZodTransform2.init(inst, def);
      ZodType3.init(inst, def);
      inst._zod.parse = (payload, _ctx) => {
        payload.addIssue = (issue3) => {
          if (typeof issue3 === "string") {
            payload.issues.push(util_exports2.issue(issue3, payload.value, def));
          } else {
            const _issue = issue3;
            if (_issue.fatal)
              _issue.continue = false;
            _issue.code ?? (_issue.code = "custom");
            _issue.input ?? (_issue.input = payload.value);
            _issue.inst ?? (_issue.inst = inst);
            _issue.continue ?? (_issue.continue = true);
            payload.issues.push(util_exports2.issue(_issue));
          }
        };
        const output = def.transform(payload.value, payload);
        if (output instanceof Promise) {
          return output.then((output2) => {
            payload.value = output2;
            return payload;
          });
        }
        payload.value = output;
        return payload;
      };
    });
    ZodOptional3 = /* @__PURE__ */ $constructor2("ZodOptional", (inst, def) => {
      $ZodOptional2.init(inst, def);
      ZodType3.init(inst, def);
      inst.unwrap = () => inst._zod.def.innerType;
    });
    ZodNullable3 = /* @__PURE__ */ $constructor2("ZodNullable", (inst, def) => {
      $ZodNullable2.init(inst, def);
      ZodType3.init(inst, def);
      inst.unwrap = () => inst._zod.def.innerType;
    });
    ZodDefault3 = /* @__PURE__ */ $constructor2("ZodDefault", (inst, def) => {
      $ZodDefault2.init(inst, def);
      ZodType3.init(inst, def);
      inst.unwrap = () => inst._zod.def.innerType;
      inst.removeDefault = inst.unwrap;
    });
    ZodPrefault2 = /* @__PURE__ */ $constructor2("ZodPrefault", (inst, def) => {
      $ZodPrefault2.init(inst, def);
      ZodType3.init(inst, def);
      inst.unwrap = () => inst._zod.def.innerType;
    });
    ZodNonOptional2 = /* @__PURE__ */ $constructor2("ZodNonOptional", (inst, def) => {
      $ZodNonOptional2.init(inst, def);
      ZodType3.init(inst, def);
      inst.unwrap = () => inst._zod.def.innerType;
    });
    ZodCatch3 = /* @__PURE__ */ $constructor2("ZodCatch", (inst, def) => {
      $ZodCatch2.init(inst, def);
      ZodType3.init(inst, def);
      inst.unwrap = () => inst._zod.def.innerType;
      inst.removeCatch = inst.unwrap;
    });
    ZodPipe2 = /* @__PURE__ */ $constructor2("ZodPipe", (inst, def) => {
      $ZodPipe2.init(inst, def);
      ZodType3.init(inst, def);
      inst.in = def.in;
      inst.out = def.out;
    });
    ZodReadonly3 = /* @__PURE__ */ $constructor2("ZodReadonly", (inst, def) => {
      $ZodReadonly2.init(inst, def);
      ZodType3.init(inst, def);
    });
    ZodCustom2 = /* @__PURE__ */ $constructor2("ZodCustom", (inst, def) => {
      $ZodCustom2.init(inst, def);
      ZodType3.init(inst, def);
    });
  }
});

