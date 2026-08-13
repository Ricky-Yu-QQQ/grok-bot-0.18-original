// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/eventbuilder.js
function parseStackFrames(stackParser, error6) {
  return stackParser(error6.stack || "", 1);
}
function exceptionFromError(stackParser, error6) {
  const exception2 = {
    type: error6.name || error6.constructor.name,
    value: error6.message
  };
  const frames = parseStackFrames(stackParser, error6);
  if (frames.length) {
    exception2.stacktrace = { frames };
  }
  return exception2;
}
function getErrorPropertyFromObject(obj) {
  for (const prop in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, prop)) {
      const value = obj[prop];
      if (value instanceof Error) {
        return value;
      }
    }
  }
  return void 0;
}
function getMessageForObject(exception2) {
  if ("name" in exception2 && typeof exception2.name === "string") {
    let message = `'${exception2.name}' captured as exception`;
    if ("message" in exception2 && typeof exception2.message === "string") {
      message += ` with message '${exception2.message}'`;
    }
    return message;
  } else if ("message" in exception2 && typeof exception2.message === "string") {
    return exception2.message;
  }
  const keys = extractExceptionKeysForMessage(exception2);
  if (isErrorEvent(exception2)) {
    return `Event \`ErrorEvent\` captured as exception with message \`${exception2.message}\``;
  }
  const className = getObjectClassName(exception2);
  return `${className && className !== "Object" ? `'${className}'` : "Object"} captured as exception with keys: ${keys}`;
}
function getObjectClassName(obj) {
  try {
    const prototype = Object.getPrototypeOf(obj);
    return prototype ? prototype.constructor.name : void 0;
  } catch {
  }
}
function getException(client, mechanism, exception2, hint) {
  if (isError(exception2)) {
    return [exception2, void 0];
  }
  mechanism.synthetic = true;
  if (isPlainObject3(exception2)) {
    const normalizeDepth = client?.getOptions().normalizeDepth;
    const extras = { ["__serialized__"]: normalizeToSize(exception2, normalizeDepth) };
    const errorFromProp = getErrorPropertyFromObject(exception2);
    if (errorFromProp) {
      return [errorFromProp, extras];
    }
    const message = getMessageForObject(exception2);
    const ex2 = hint?.syntheticException || new Error(message);
    ex2.message = message;
    return [ex2, extras];
  }
  const ex = hint?.syntheticException || new Error(exception2);
  ex.message = `${exception2}`;
  return [ex, void 0];
}
function eventFromUnknownInput(client, stackParser, exception2, hint) {
  const providedMechanism = hint?.data && hint.data.mechanism;
  const mechanism = providedMechanism || {
    handled: true,
    type: "generic"
  };
  const [ex, extras] = getException(client, mechanism, exception2, hint);
  const event = {
    exception: {
      values: [exceptionFromError(stackParser, ex)]
    }
  };
  if (extras) {
    event.extra = extras;
  }
  addExceptionTypeValue(event, void 0, void 0);
  addExceptionMechanism(event, mechanism);
  return {
    ...event,
    event_id: hint?.event_id
  };
}
function eventFromMessage(stackParser, message, level = "info", hint, attachStacktrace) {
  const event = {
    event_id: hint?.event_id,
    level
  };
  if (attachStacktrace && hint?.syntheticException) {
    const frames = parseStackFrames(stackParser, hint.syntheticException);
    if (frames.length) {
      event.exception = {
        values: [
          {
            value: message,
            stacktrace: { frames }
          }
        ]
      };
      addExceptionMechanism(event, { synthetic: true });
    }
  }
  if (isParameterizedString(message)) {
    const { __sentry_template_string__, __sentry_template_values__ } = message;
    event.logentry = {
      message: __sentry_template_string__,
      params: __sentry_template_values__
    };
    return event;
  }
  event.message = message;
  return event;
}
var init_eventbuilder = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+core@10.17.0/node_modules/@sentry/core/build/esm/utils/eventbuilder.js"() {
    init_is2();
    init_misc();
    init_normalize3();
    init_object2();
  }
});

