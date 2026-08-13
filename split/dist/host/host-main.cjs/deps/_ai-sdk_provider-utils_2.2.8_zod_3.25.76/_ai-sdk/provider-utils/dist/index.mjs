// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@ai-sdk+provider-utils@2.2.8_zod@3.25.76/node_modules/@ai-sdk/provider-utils/dist/index.mjs
function convertAsyncIteratorToReadableStream(iterator) {
  return new ReadableStream({
    /**
     * Called when the consumer wants to pull more data from the stream.
     *
     * @param {ReadableStreamDefaultController<T>} controller - The controller to enqueue data into the stream.
     * @returns {Promise<void>}
     */
    async pull(controller) {
      try {
        const { value, done } = await iterator.next();
        if (done) {
          controller.close();
        } else {
          controller.enqueue(value);
        }
      } catch (error4) {
        controller.error(error4);
      }
    },
    /**
     * Called when the consumer cancels the stream.
     */
    cancel() {
    }
  });
}
function validator(validate) {
  return { [validatorSymbol]: true, validate };
}
function isValidator(value) {
  return typeof value === "object" && value !== null && validatorSymbol in value && value[validatorSymbol] === true && "validate" in value;
}
function asValidator(value) {
  return isValidator(value) ? value : zodValidator(value);
}
function zodValidator(zodSchema2) {
  return validator((value) => {
    const result = zodSchema2.safeParse(value);
    return result.success ? { success: true, value: result.data } : { success: false, error: result.error };
  });
}
function safeValidateTypes({
  value,
  schema: schema2
}) {
  const validator2 = asValidator(schema2);
  try {
    if (validator2.validate == null) {
      return { success: true, value };
    }
    const result = validator2.validate(value);
    if (result.success) {
      return result;
    }
    return {
      success: false,
      error: TypeValidationError.wrap({ value, cause: result.error })
    };
  } catch (error4) {
    return {
      success: false,
      error: TypeValidationError.wrap({ value, cause: error4 })
    };
  }
}
function safeParseJSON({
  text: text2,
  schema: schema2
}) {
  try {
    const value = import_secure_json_parse.default.parse(text2);
    if (schema2 == null) {
      return { success: true, value, rawValue: value };
    }
    const validationResult = safeValidateTypes({ value, schema: schema2 });
    return validationResult.success ? { ...validationResult, rawValue: value } : validationResult;
  } catch (error4) {
    return {
      success: false,
      error: JSONParseError.isInstance(error4) ? error4 : new JSONParseError({ text: text2, cause: error4 })
    };
  }
}
var import_secure_json_parse, createIdGenerator, generateId, validatorSymbol, btoa2, atob2;
var init_dist3 = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@ai-sdk+provider-utils@2.2.8_zod@3.25.76/node_modules/@ai-sdk/provider-utils/dist/index.mjs"() {
    init_dist2();
    init_non_secure();
    init_dist2();
    import_secure_json_parse = __toESM(require_secure_json_parse(), 1);
    init_dist2();
    createIdGenerator = ({
      prefix,
      size: defaultSize = 16,
      alphabet = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
      separator = "-"
    } = {}) => {
      const generator = customAlphabet(alphabet, defaultSize);
      if (prefix == null) {
        return generator;
      }
      if (alphabet.includes(separator)) {
        throw new InvalidArgumentError({
          argument: "separator",
          message: `The separator "${separator}" must not be part of the alphabet "${alphabet}".`
        });
      }
      return (size) => `${prefix}${separator}${generator(size)}`;
    };
    generateId = createIdGenerator();
    validatorSymbol = /* @__PURE__ */ Symbol.for("vercel.ai.validator");
    ({ btoa: btoa2, atob: atob2 } = globalThis);
  }
});

