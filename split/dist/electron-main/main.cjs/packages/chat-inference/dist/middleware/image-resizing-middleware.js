// ../packages/chat-inference/dist/middleware/image-resizing-middleware.js
function resizeImagesInMessage(ctx, message) {
  return __awaiter10(this, void 0, void 0, function* () {
    var _a4, _b2;
    if (message.role === "user") {
      if (typeof message.content === "string" || !Array.isArray(message.content)) {
        return message;
      }
      let hasUpdates = false;
      const updatedContent = [];
      for (const part of message.content) {
        if (part.type === "image") {
          if (!(part.image instanceof Uint8Array)) {
            updatedContent.push(part);
            continue;
          }
          try {
            const imageBuffer = Buffer.from(part.image);
            const resizedImage = yield resizeImageBufferIfNeeded(imageBuffer);
            const wasResized = resizedImage.data.length !== part.image.length || resizedImage.mimeType !== part.mimeType;
            if (wasResized) {
              hasUpdates = true;
              logger5.info(ctx, "Resized image in user message", {
                originalSize: part.image.length,
                newSize: resizedImage.data.length,
                newMimeType: resizedImage.mimeType
              });
              const resizedPart = Object.assign(Object.assign({}, part), { image: resizedImage.data, mimeType: resizedImage.mimeType });
              updatedContent.push(resizedPart);
            } else {
              updatedContent.push(part);
            }
          } catch (error6) {
            if (part.image.length > MAX_IMAGE_SIZE_BYTES) {
              hasUpdates = true;
              logger5.error(ctx, "Failed to resize oversized image, dropping it", error6, { originalSize: part.image.length });
              updatedContent.push({
                type: "text",
                text: `[image omitted: failed to process ${part.image.length} bytes (${(_a4 = part.mimeType) !== null && _a4 !== void 0 ? _a4 : "unknown"})]`
              });
            } else {
              logger5.error(ctx, "Failed to resize image, keeping original", error6);
              updatedContent.push(part);
            }
          }
        } else {
          updatedContent.push(part);
        }
      }
      if (hasUpdates) {
        return Object.assign(Object.assign({}, message), { content: updatedContent });
      }
      return message;
    }
    if (message.role === "tool") {
      if (!Array.isArray(message.content)) {
        return message;
      }
      let messageHasUpdates = false;
      const updatedContent = [...message.content];
      for (let partIndex = 0; partIndex < message.content.length; partIndex++) {
        const part = message.content[partIndex];
        if (part.type === "tool-result") {
          const expContent = part.experimental_content;
          if (!Array.isArray(expContent)) {
            continue;
          }
          let expContentHasUpdates = false;
          const updatedExpContent = [...expContent];
          for (let expContentIndex = 0; expContentIndex < expContent.length; expContentIndex++) {
            const expPart = expContent[expContentIndex];
            if (expPart.type === "image") {
              let imageBuffer;
              if (typeof expPart.data === "string") {
                try {
                  imageBuffer = Buffer.from(expPart.data, "base64");
                } catch (e) {
                  logger5.error(ctx, "Failed to decode base64 image in tool result", e, {
                    partIndex,
                    expContentIndex
                  });
                  continue;
                }
              } else {
                continue;
              }
              try {
                const resizedImage = yield resizeImageBufferIfNeeded(imageBuffer);
                const wasResized = resizedImage.data.length !== imageBuffer.length || resizedImage.mimeType !== expPart.mimeType;
                if (wasResized) {
                  expContentHasUpdates = true;
                  messageHasUpdates = true;
                  logger5.info(ctx, "Resized image in tool result", {
                    partIndex,
                    expContentIndex,
                    originalSize: imageBuffer.length,
                    newSize: resizedImage.data.length,
                    newMimeType: resizedImage.mimeType
                  });
                  const resizedBase64 = Buffer.from(resizedImage.data).toString("base64");
                  updatedExpContent[expContentIndex] = Object.assign(Object.assign({}, expPart), { data: resizedBase64, mimeType: resizedImage.mimeType });
                }
              } catch (error6) {
                if (imageBuffer.length > MAX_IMAGE_SIZE_BYTES) {
                  expContentHasUpdates = true;
                  messageHasUpdates = true;
                  logger5.error(ctx, "Failed to resize oversized image in tool result, dropping it", error6, {
                    partIndex,
                    expContentIndex,
                    originalSize: imageBuffer.length
                  });
                  updatedExpContent[expContentIndex] = {
                    type: "text",
                    text: `[image omitted: failed to process ${imageBuffer.length} bytes (${(_b2 = expPart.mimeType) !== null && _b2 !== void 0 ? _b2 : "unknown"})]`
                  };
                } else {
                  logger5.error(ctx, "Failed to resize image in tool result, keeping original", error6, {
                    partIndex,
                    expContentIndex
                  });
                }
              }
            }
          }
          if (expContentHasUpdates) {
            updatedContent[partIndex] = Object.assign(Object.assign({}, part), { experimental_content: updatedExpContent });
          }
        }
      }
      if (messageHasUpdates) {
        return Object.assign(Object.assign({}, message), { content: updatedContent });
      }
    }
    return message;
  });
}
function resizeImagesInMessages(ctx, messages) {
  return __awaiter10(this, void 0, void 0, function* () {
    return asyncMapValues(messages, (message) => resizeImagesInMessage(ctx, message), { max: IMAGE_RESIZE_CONCURRENCY });
  });
}
function createImageResizingMiddleware() {
  return (executor) => {
    return new ImageResizingPromptExecutor(executor);
  };
}
var __awaiter10, __await4, __asyncValues3, __asyncDelegator, __asyncGenerator4, logger5, IMAGE_RESIZE_CONCURRENCY, ImageResizingPromptExecutor, imageResizingMiddleware;
var init_image_resizing_middleware = __esm({
  "../packages/chat-inference/dist/middleware/image-resizing-middleware.js"() {
    "use strict";
    init_dist();
    init_dist3();
    init_image_resize();
    init_base2();
    __awaiter10 = function(thisArg, _arguments, P2, generator) {
      function adopt(value) {
        return value instanceof P2 ? value : new P2(function(resolve14) {
          resolve14(value);
        });
      }
      return new (P2 || (P2 = Promise))(function(resolve14, reject3) {
        function fulfilled(value) {
          try {
            step(generator.next(value));
          } catch (e) {
            reject3(e);
          }
        }
        function rejected(value) {
          try {
            step(generator["throw"](value));
          } catch (e) {
            reject3(e);
          }
        }
        function step(result) {
          result.done ? resolve14(result.value) : adopt(result.value).then(fulfilled, rejected);
        }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
      });
    };
    __await4 = function(v2) {
      return this instanceof __await4 ? (this.v = v2, this) : new __await4(v2);
    };
    __asyncValues3 = function(o) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var m2 = o[Symbol.asyncIterator], i;
      return m2 ? m2.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
        return this;
      }, i);
      function verb(n) {
        i[n] = o[n] && function(v2) {
          return new Promise(function(resolve14, reject3) {
            v2 = o[n](v2), settle(resolve14, reject3, v2.done, v2.value);
          });
        };
      }
      function settle(resolve14, reject3, d, v2) {
        Promise.resolve(v2).then(function(v3) {
          resolve14({ value: v3, done: d });
        }, reject3);
      }
    };
    __asyncDelegator = function(o) {
      var i, p2;
      return i = {}, verb("next"), verb("throw", function(e) {
        throw e;
      }), verb("return"), i[Symbol.iterator] = function() {
        return this;
      }, i;
      function verb(n, f2) {
        i[n] = o[n] ? function(v2) {
          return (p2 = !p2) ? { value: __await4(o[n](v2)), done: false } : f2 ? f2(v2) : v2;
        } : f2;
      }
    };
    __asyncGenerator4 = function(thisArg, _arguments, generator) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var g2 = generator.apply(thisArg, _arguments || []), i, q2 = [];
      return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
        return this;
      }, i;
      function awaitReturn(f2) {
        return function(v2) {
          return Promise.resolve(v2).then(f2, reject3);
        };
      }
      function verb(n, f2) {
        if (g2[n]) {
          i[n] = function(v2) {
            return new Promise(function(a, b2) {
              q2.push([n, v2, a, b2]) > 1 || resume(n, v2);
            });
          };
          if (f2) i[n] = f2(i[n]);
        }
      }
      function resume(n, v2) {
        try {
          step(g2[n](v2));
        } catch (e) {
          settle(q2[0][3], e);
        }
      }
      function step(r) {
        r.value instanceof __await4 ? Promise.resolve(r.value.v).then(fulfill, reject3) : settle(q2[0][2], r);
      }
      function fulfill(value) {
        resume("next", value);
      }
      function reject3(value) {
        resume("throw", value);
      }
      function settle(f2, v2) {
        if (f2(v2), q2.shift(), q2.length) resume(q2[0][0], q2[0][1]);
      }
    };
    logger5 = createLogger("@anysphere/chat-inference/image-resizing-middleware");
    IMAGE_RESIZE_CONCURRENCY = 4;
    ImageResizingPromptExecutor = class extends BaseMiddleware {
      // Wrap the stream method to resize images before streaming
      stream(ctx, invocationId, tools, options) {
        const messages = this.innerExecutor.getMessages();
        const processAndStream = () => __awaiter10(this, void 0, void 0, function* () {
          const processedMessages = yield resizeImagesInMessages(ctx, messages);
          this.innerExecutor.clearMessages();
          this.innerExecutor.appendMessages(processedMessages);
          return this.innerExecutor.stream(ctx, invocationId, tools, options);
        });
        const processingPromise = processAndStream();
        return {
          fullStream: (function() {
            return __asyncGenerator4(this, arguments, function* () {
              const result = yield __await4(processingPromise);
              yield __await4(yield* __asyncDelegator(__asyncValues3(result.fullStream)));
            });
          })(),
          response: (() => __awaiter10(this, void 0, void 0, function* () {
            const result = yield processingPromise;
            return yield result.response;
          }))(),
          usage: (() => __awaiter10(this, void 0, void 0, function* () {
            const result = yield processingPromise;
            return yield result.usage;
          }))(),
          providerMetadata: (() => __awaiter10(this, void 0, void 0, function* () {
            const result = yield processingPromise;
            return yield result.providerMetadata;
          }))(),
          extendedUsage: (() => __awaiter10(this, void 0, void 0, function* () {
            const result = yield processingPromise;
            return yield result.extendedUsage;
          }))(),
          invocationId: (() => __awaiter10(this, void 0, void 0, function* () {
            const result = yield processingPromise;
            return yield result.invocationId;
          }))()
        };
      }
    };
    imageResizingMiddleware = createImageResizingMiddleware();
  }
});

