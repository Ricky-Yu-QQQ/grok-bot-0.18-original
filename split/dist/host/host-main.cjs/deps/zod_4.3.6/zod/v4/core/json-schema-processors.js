// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@4.3.6/node_modules/zod/v4/core/json-schema-processors.js
var formatMap, stringProcessor, numberProcessor, booleanProcessor, bigintProcessor, symbolProcessor, nullProcessor, undefinedProcessor, voidProcessor, neverProcessor, anyProcessor, unknownProcessor, dateProcessor, enumProcessor, literalProcessor, nanProcessor, templateLiteralProcessor, fileProcessor, successProcessor, customProcessor, functionProcessor, transformProcessor, mapProcessor, setProcessor, arrayProcessor, objectProcessor, unionProcessor, intersectionProcessor, tupleProcessor, recordProcessor, nullableProcessor, nonoptionalProcessor, defaultProcessor, prefaultProcessor, catchProcessor, pipeProcessor, readonlyProcessor, promiseProcessor, optionalProcessor, lazyProcessor;
var init_json_schema_processors = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/zod@4.3.6/node_modules/zod/v4/core/json-schema-processors.js"() {
    init_to_json_schema();
    init_util2();
    formatMap = {
      guid: "uuid",
      url: "uri",
      datetime: "date-time",
      json_string: "json-string",
      regex: ""
      // do not set
    };
    stringProcessor = (schema2, ctx, _json, _params) => {
      const json3 = _json;
      json3.type = "string";
      const { minimum, maximum, format: format3, patterns, contentEncoding } = schema2._zod.bag;
      if (typeof minimum === "number")
        json3.minLength = minimum;
      if (typeof maximum === "number")
        json3.maxLength = maximum;
      if (format3) {
        json3.format = formatMap[format3] ?? format3;
        if (json3.format === "")
          delete json3.format;
        if (format3 === "time") {
          delete json3.format;
        }
      }
      if (contentEncoding)
        json3.contentEncoding = contentEncoding;
      if (patterns && patterns.size > 0) {
        const regexes = [...patterns];
        if (regexes.length === 1)
          json3.pattern = regexes[0].source;
        else if (regexes.length > 1) {
          json3.allOf = [
            ...regexes.map((regex) => ({
              ...ctx.target === "draft-07" || ctx.target === "draft-04" || ctx.target === "openapi-3.0" ? { type: "string" } : {},
              pattern: regex.source
            }))
          ];
        }
      }
    };
    numberProcessor = (schema2, ctx, _json, _params) => {
      const json3 = _json;
      const { minimum, maximum, format: format3, multipleOf, exclusiveMaximum, exclusiveMinimum } = schema2._zod.bag;
      if (typeof format3 === "string" && format3.includes("int"))
        json3.type = "integer";
      else
        json3.type = "number";
      if (typeof exclusiveMinimum === "number") {
        if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
          json3.minimum = exclusiveMinimum;
          json3.exclusiveMinimum = true;
        } else {
          json3.exclusiveMinimum = exclusiveMinimum;
        }
      }
      if (typeof minimum === "number") {
        json3.minimum = minimum;
        if (typeof exclusiveMinimum === "number" && ctx.target !== "draft-04") {
          if (exclusiveMinimum >= minimum)
            delete json3.minimum;
          else
            delete json3.exclusiveMinimum;
        }
      }
      if (typeof exclusiveMaximum === "number") {
        if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
          json3.maximum = exclusiveMaximum;
          json3.exclusiveMaximum = true;
        } else {
          json3.exclusiveMaximum = exclusiveMaximum;
        }
      }
      if (typeof maximum === "number") {
        json3.maximum = maximum;
        if (typeof exclusiveMaximum === "number" && ctx.target !== "draft-04") {
          if (exclusiveMaximum <= maximum)
            delete json3.maximum;
          else
            delete json3.exclusiveMaximum;
        }
      }
      if (typeof multipleOf === "number")
        json3.multipleOf = multipleOf;
    };
    booleanProcessor = (_schema, _ctx, json3, _params) => {
      json3.type = "boolean";
    };
    bigintProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("BigInt cannot be represented in JSON Schema");
      }
    };
    symbolProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Symbols cannot be represented in JSON Schema");
      }
    };
    nullProcessor = (_schema, ctx, json3, _params) => {
      if (ctx.target === "openapi-3.0") {
        json3.type = "string";
        json3.nullable = true;
        json3.enum = [null];
      } else {
        json3.type = "null";
      }
    };
    undefinedProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Undefined cannot be represented in JSON Schema");
      }
    };
    voidProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Void cannot be represented in JSON Schema");
      }
    };
    neverProcessor = (_schema, _ctx, json3, _params) => {
      json3.not = {};
    };
    anyProcessor = (_schema, _ctx, _json, _params) => {
    };
    unknownProcessor = (_schema, _ctx, _json, _params) => {
    };
    dateProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Date cannot be represented in JSON Schema");
      }
    };
    enumProcessor = (schema2, _ctx, json3, _params) => {
      const def = schema2._zod.def;
      const values = getEnumValues(def.entries);
      if (values.every((v2) => typeof v2 === "number"))
        json3.type = "number";
      if (values.every((v2) => typeof v2 === "string"))
        json3.type = "string";
      json3.enum = values;
    };
    literalProcessor = (schema2, ctx, json3, _params) => {
      const def = schema2._zod.def;
      const vals = [];
      for (const val of def.values) {
        if (val === void 0) {
          if (ctx.unrepresentable === "throw") {
            throw new Error("Literal `undefined` cannot be represented in JSON Schema");
          } else {
          }
        } else if (typeof val === "bigint") {
          if (ctx.unrepresentable === "throw") {
            throw new Error("BigInt literals cannot be represented in JSON Schema");
          } else {
            vals.push(Number(val));
          }
        } else {
          vals.push(val);
        }
      }
      if (vals.length === 0) {
      } else if (vals.length === 1) {
        const val = vals[0];
        json3.type = val === null ? "null" : typeof val;
        if (ctx.target === "draft-04" || ctx.target === "openapi-3.0") {
          json3.enum = [val];
        } else {
          json3.const = val;
        }
      } else {
        if (vals.every((v2) => typeof v2 === "number"))
          json3.type = "number";
        if (vals.every((v2) => typeof v2 === "string"))
          json3.type = "string";
        if (vals.every((v2) => typeof v2 === "boolean"))
          json3.type = "boolean";
        if (vals.every((v2) => v2 === null))
          json3.type = "null";
        json3.enum = vals;
      }
    };
    nanProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("NaN cannot be represented in JSON Schema");
      }
    };
    templateLiteralProcessor = (schema2, _ctx, json3, _params) => {
      const _json = json3;
      const pattern = schema2._zod.pattern;
      if (!pattern)
        throw new Error("Pattern not found in template literal");
      _json.type = "string";
      _json.pattern = pattern.source;
    };
    fileProcessor = (schema2, _ctx, json3, _params) => {
      const _json = json3;
      const file2 = {
        type: "string",
        format: "binary",
        contentEncoding: "binary"
      };
      const { minimum, maximum, mime: mime2 } = schema2._zod.bag;
      if (minimum !== void 0)
        file2.minLength = minimum;
      if (maximum !== void 0)
        file2.maxLength = maximum;
      if (mime2) {
        if (mime2.length === 1) {
          file2.contentMediaType = mime2[0];
          Object.assign(_json, file2);
        } else {
          Object.assign(_json, file2);
          _json.anyOf = mime2.map((m2) => ({ contentMediaType: m2 }));
        }
      } else {
        Object.assign(_json, file2);
      }
    };
    successProcessor = (_schema, _ctx, json3, _params) => {
      json3.type = "boolean";
    };
    customProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Custom types cannot be represented in JSON Schema");
      }
    };
    functionProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Function types cannot be represented in JSON Schema");
      }
    };
    transformProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Transforms cannot be represented in JSON Schema");
      }
    };
    mapProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Map cannot be represented in JSON Schema");
      }
    };
    setProcessor = (_schema, ctx, _json, _params) => {
      if (ctx.unrepresentable === "throw") {
        throw new Error("Set cannot be represented in JSON Schema");
      }
    };
    arrayProcessor = (schema2, ctx, _json, params) => {
      const json3 = _json;
      const def = schema2._zod.def;
      const { minimum, maximum } = schema2._zod.bag;
      if (typeof minimum === "number")
        json3.minItems = minimum;
      if (typeof maximum === "number")
        json3.maxItems = maximum;
      json3.type = "array";
      json3.items = process2(def.element, ctx, { ...params, path: [...params.path, "items"] });
    };
    objectProcessor = (schema2, ctx, _json, params) => {
      const json3 = _json;
      const def = schema2._zod.def;
      json3.type = "object";
      json3.properties = {};
      const shape = def.shape;
      for (const key in shape) {
        json3.properties[key] = process2(shape[key], ctx, {
          ...params,
          path: [...params.path, "properties", key]
        });
      }
      const allKeys = new Set(Object.keys(shape));
      const requiredKeys = new Set([...allKeys].filter((key) => {
        const v2 = def.shape[key]._zod;
        if (ctx.io === "input") {
          return v2.optin === void 0;
        } else {
          return v2.optout === void 0;
        }
      }));
      if (requiredKeys.size > 0) {
        json3.required = Array.from(requiredKeys);
      }
      if (def.catchall?._zod.def.type === "never") {
        json3.additionalProperties = false;
      } else if (!def.catchall) {
        if (ctx.io === "output")
          json3.additionalProperties = false;
      } else if (def.catchall) {
        json3.additionalProperties = process2(def.catchall, ctx, {
          ...params,
          path: [...params.path, "additionalProperties"]
        });
      }
    };
    unionProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      const isExclusive = def.inclusive === false;
      const options2 = def.options.map((x, i) => process2(x, ctx, {
        ...params,
        path: [...params.path, isExclusive ? "oneOf" : "anyOf", i]
      }));
      if (isExclusive) {
        json3.oneOf = options2;
      } else {
        json3.anyOf = options2;
      }
    };
    intersectionProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      const a = process2(def.left, ctx, {
        ...params,
        path: [...params.path, "allOf", 0]
      });
      const b2 = process2(def.right, ctx, {
        ...params,
        path: [...params.path, "allOf", 1]
      });
      const isSimpleIntersection = (val) => "allOf" in val && Object.keys(val).length === 1;
      const allOf = [
        ...isSimpleIntersection(a) ? a.allOf : [a],
        ...isSimpleIntersection(b2) ? b2.allOf : [b2]
      ];
      json3.allOf = allOf;
    };
    tupleProcessor = (schema2, ctx, _json, params) => {
      const json3 = _json;
      const def = schema2._zod.def;
      json3.type = "array";
      const prefixPath = ctx.target === "draft-2020-12" ? "prefixItems" : "items";
      const restPath = ctx.target === "draft-2020-12" ? "items" : ctx.target === "openapi-3.0" ? "items" : "additionalItems";
      const prefixItems = def.items.map((x, i) => process2(x, ctx, {
        ...params,
        path: [...params.path, prefixPath, i]
      }));
      const rest = def.rest ? process2(def.rest, ctx, {
        ...params,
        path: [...params.path, restPath, ...ctx.target === "openapi-3.0" ? [def.items.length] : []]
      }) : null;
      if (ctx.target === "draft-2020-12") {
        json3.prefixItems = prefixItems;
        if (rest) {
          json3.items = rest;
        }
      } else if (ctx.target === "openapi-3.0") {
        json3.items = {
          anyOf: prefixItems
        };
        if (rest) {
          json3.items.anyOf.push(rest);
        }
        json3.minItems = prefixItems.length;
        if (!rest) {
          json3.maxItems = prefixItems.length;
        }
      } else {
        json3.items = prefixItems;
        if (rest) {
          json3.additionalItems = rest;
        }
      }
      const { minimum, maximum } = schema2._zod.bag;
      if (typeof minimum === "number")
        json3.minItems = minimum;
      if (typeof maximum === "number")
        json3.maxItems = maximum;
    };
    recordProcessor = (schema2, ctx, _json, params) => {
      const json3 = _json;
      const def = schema2._zod.def;
      json3.type = "object";
      const keyType = def.keyType;
      const keyBag = keyType._zod.bag;
      const patterns = keyBag?.patterns;
      if (def.mode === "loose" && patterns && patterns.size > 0) {
        const valueSchema = process2(def.valueType, ctx, {
          ...params,
          path: [...params.path, "patternProperties", "*"]
        });
        json3.patternProperties = {};
        for (const pattern of patterns) {
          json3.patternProperties[pattern.source] = valueSchema;
        }
      } else {
        if (ctx.target === "draft-07" || ctx.target === "draft-2020-12") {
          json3.propertyNames = process2(def.keyType, ctx, {
            ...params,
            path: [...params.path, "propertyNames"]
          });
        }
        json3.additionalProperties = process2(def.valueType, ctx, {
          ...params,
          path: [...params.path, "additionalProperties"]
        });
      }
      const keyValues = keyType._zod.values;
      if (keyValues) {
        const validKeyValues = [...keyValues].filter((v2) => typeof v2 === "string" || typeof v2 === "number");
        if (validKeyValues.length > 0) {
          json3.required = validKeyValues;
        }
      }
    };
    nullableProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      const inner = process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      if (ctx.target === "openapi-3.0") {
        seen.ref = def.innerType;
        json3.nullable = true;
      } else {
        json3.anyOf = [inner, { type: "null" }];
      }
    };
    nonoptionalProcessor = (schema2, ctx, _json, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
    };
    defaultProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
      json3.default = JSON.parse(JSON.stringify(def.defaultValue));
    };
    prefaultProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
      if (ctx.io === "input")
        json3._prefault = JSON.parse(JSON.stringify(def.defaultValue));
    };
    catchProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
      let catchValue;
      try {
        catchValue = def.catchValue(void 0);
      } catch {
        throw new Error("Dynamic catch values are not supported in JSON Schema");
      }
      json3.default = catchValue;
    };
    pipeProcessor = (schema2, ctx, _json, params) => {
      const def = schema2._zod.def;
      const innerType = ctx.io === "input" ? def.in._zod.def.type === "transform" ? def.out : def.in : def.out;
      process2(innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = innerType;
    };
    readonlyProcessor = (schema2, ctx, json3, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
      json3.readOnly = true;
    };
    promiseProcessor = (schema2, ctx, _json, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
    };
    optionalProcessor = (schema2, ctx, _json, params) => {
      const def = schema2._zod.def;
      process2(def.innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = def.innerType;
    };
    lazyProcessor = (schema2, ctx, _json, params) => {
      const innerType = schema2._zod.innerType;
      process2(innerType, ctx, params);
      const seen = ctx.seen.get(schema2);
      seen.ref = innerType;
    };
  }
});

