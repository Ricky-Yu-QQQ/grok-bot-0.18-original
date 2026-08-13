// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/amqplib.js
var require_amqplib = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-amqplib@0.51.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-amqplib/build/src/amqplib.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.AmqplibInstrumentation = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var core_1 = require_src8();
    var instrumentation_1 = require_src6();
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var types_1 = require_types5();
    var utils_1 = require_utils23();
    var version_1 = require_version22();
    var supportedVersions4 = [">=0.5.5 <1"];
    var AmqplibInstrumentation2 = class extends instrumentation_1.InstrumentationBase {
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, { ...types_1.DEFAULT_CONFIG, ...config5 });
      }
      setConfig(config5 = {}) {
        super.setConfig({ ...types_1.DEFAULT_CONFIG, ...config5 });
      }
      init() {
        const channelModelModuleFile = new instrumentation_1.InstrumentationNodeModuleFile("amqplib/lib/channel_model.js", supportedVersions4, this.patchChannelModel.bind(this), this.unpatchChannelModel.bind(this));
        const callbackModelModuleFile = new instrumentation_1.InstrumentationNodeModuleFile("amqplib/lib/callback_model.js", supportedVersions4, this.patchChannelModel.bind(this), this.unpatchChannelModel.bind(this));
        const connectModuleFile = new instrumentation_1.InstrumentationNodeModuleFile("amqplib/lib/connect.js", supportedVersions4, this.patchConnect.bind(this), this.unpatchConnect.bind(this));
        const module3 = new instrumentation_1.InstrumentationNodeModuleDefinition("amqplib", supportedVersions4, void 0, void 0, [channelModelModuleFile, connectModuleFile, callbackModelModuleFile]);
        return module3;
      }
      patchConnect(moduleExports) {
        moduleExports = this.unpatchConnect(moduleExports);
        if (!(0, instrumentation_1.isWrapped)(moduleExports.connect)) {
          this._wrap(moduleExports, "connect", this.getConnectPatch.bind(this));
        }
        return moduleExports;
      }
      unpatchConnect(moduleExports) {
        if ((0, instrumentation_1.isWrapped)(moduleExports.connect)) {
          this._unwrap(moduleExports, "connect");
        }
        return moduleExports;
      }
      patchChannelModel(moduleExports, moduleVersion) {
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.publish)) {
          this._wrap(moduleExports.Channel.prototype, "publish", this.getPublishPatch.bind(this, moduleVersion));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.consume)) {
          this._wrap(moduleExports.Channel.prototype, "consume", this.getConsumePatch.bind(this, moduleVersion));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.ack)) {
          this._wrap(moduleExports.Channel.prototype, "ack", this.getAckPatch.bind(this, false, types_1.EndOperation.Ack));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.nack)) {
          this._wrap(moduleExports.Channel.prototype, "nack", this.getAckPatch.bind(this, true, types_1.EndOperation.Nack));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.reject)) {
          this._wrap(moduleExports.Channel.prototype, "reject", this.getAckPatch.bind(this, true, types_1.EndOperation.Reject));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.ackAll)) {
          this._wrap(moduleExports.Channel.prototype, "ackAll", this.getAckAllPatch.bind(this, false, types_1.EndOperation.AckAll));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.nackAll)) {
          this._wrap(moduleExports.Channel.prototype, "nackAll", this.getAckAllPatch.bind(this, true, types_1.EndOperation.NackAll));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.emit)) {
          this._wrap(moduleExports.Channel.prototype, "emit", this.getChannelEmitPatch.bind(this));
        }
        if (!(0, instrumentation_1.isWrapped)(moduleExports.ConfirmChannel.prototype.publish)) {
          this._wrap(moduleExports.ConfirmChannel.prototype, "publish", this.getConfirmedPublishPatch.bind(this, moduleVersion));
        }
        return moduleExports;
      }
      unpatchChannelModel(moduleExports) {
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.publish)) {
          this._unwrap(moduleExports.Channel.prototype, "publish");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.consume)) {
          this._unwrap(moduleExports.Channel.prototype, "consume");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.ack)) {
          this._unwrap(moduleExports.Channel.prototype, "ack");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.nack)) {
          this._unwrap(moduleExports.Channel.prototype, "nack");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.reject)) {
          this._unwrap(moduleExports.Channel.prototype, "reject");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.ackAll)) {
          this._unwrap(moduleExports.Channel.prototype, "ackAll");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.nackAll)) {
          this._unwrap(moduleExports.Channel.prototype, "nackAll");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.Channel.prototype.emit)) {
          this._unwrap(moduleExports.Channel.prototype, "emit");
        }
        if ((0, instrumentation_1.isWrapped)(moduleExports.ConfirmChannel.prototype.publish)) {
          this._unwrap(moduleExports.ConfirmChannel.prototype, "publish");
        }
        return moduleExports;
      }
      getConnectPatch(original) {
        return function patchedConnect(url3, socketOptions, openCallback) {
          return original.call(this, url3, socketOptions, function(err, conn) {
            if (err == null) {
              const urlAttributes = (0, utils_1.getConnectionAttributesFromUrl)(url3);
              const serverAttributes = (0, utils_1.getConnectionAttributesFromServer)(conn);
              conn[utils_1.CONNECTION_ATTRIBUTES] = {
                ...urlAttributes,
                ...serverAttributes
              };
            }
            openCallback.apply(this, arguments);
          });
        };
      }
      getChannelEmitPatch(original) {
        const self2 = this;
        return function emit(eventName) {
          if (eventName === "close") {
            self2.endAllSpansOnChannel(this, true, types_1.EndOperation.ChannelClosed, void 0);
            const activeTimer = this[utils_1.CHANNEL_CONSUME_TIMEOUT_TIMER];
            if (activeTimer) {
              clearInterval(activeTimer);
            }
            this[utils_1.CHANNEL_CONSUME_TIMEOUT_TIMER] = void 0;
          } else if (eventName === "error") {
            self2.endAllSpansOnChannel(this, true, types_1.EndOperation.ChannelError, void 0);
          }
          return original.apply(this, arguments);
        };
      }
      getAckAllPatch(isRejected, endOperation, original) {
        const self2 = this;
        return function ackAll(requeueOrEmpty) {
          self2.endAllSpansOnChannel(this, isRejected, endOperation, requeueOrEmpty);
          return original.apply(this, arguments);
        };
      }
      getAckPatch(isRejected, endOperation, original) {
        const self2 = this;
        return function ack(message, allUpToOrRequeue, requeue) {
          const channel3 = this;
          const requeueResolved = endOperation === types_1.EndOperation.Reject ? allUpToOrRequeue : requeue;
          const spansNotEnded = channel3[utils_1.CHANNEL_SPANS_NOT_ENDED] ?? [];
          const msgIndex = spansNotEnded.findIndex((msgDetails) => msgDetails.msg === message);
          if (msgIndex < 0) {
            self2.endConsumerSpan(message, isRejected, endOperation, requeueResolved);
          } else if (endOperation !== types_1.EndOperation.Reject && allUpToOrRequeue) {
            for (let i = 0; i <= msgIndex; i++) {
              self2.endConsumerSpan(spansNotEnded[i].msg, isRejected, endOperation, requeueResolved);
            }
            spansNotEnded.splice(0, msgIndex + 1);
          } else {
            self2.endConsumerSpan(message, isRejected, endOperation, requeueResolved);
            spansNotEnded.splice(msgIndex, 1);
          }
          return original.apply(this, arguments);
        };
      }
      getConsumePatch(moduleVersion, original) {
        const self2 = this;
        return function consume(queue, onMessage, options) {
          const channel3 = this;
          if (!Object.prototype.hasOwnProperty.call(channel3, utils_1.CHANNEL_SPANS_NOT_ENDED)) {
            const { consumeTimeoutMs } = self2.getConfig();
            if (consumeTimeoutMs) {
              const timer2 = setInterval(() => {
                self2.checkConsumeTimeoutOnChannel(channel3);
              }, consumeTimeoutMs);
              timer2.unref();
              channel3[utils_1.CHANNEL_CONSUME_TIMEOUT_TIMER] = timer2;
            }
            channel3[utils_1.CHANNEL_SPANS_NOT_ENDED] = [];
          }
          const patchedOnMessage = function(msg) {
            if (!msg) {
              return onMessage.call(this, msg);
            }
            const headers = msg.properties.headers ?? {};
            let parentContext = api_1.propagation.extract(api_1.ROOT_CONTEXT, headers);
            const exchange = msg.fields?.exchange;
            let links;
            if (self2._config.useLinksForConsume) {
              const parentSpanContext = parentContext ? api_1.trace.getSpan(parentContext)?.spanContext() : void 0;
              parentContext = void 0;
              if (parentSpanContext) {
                links = [
                  {
                    context: parentSpanContext
                  }
                ];
              }
            }
            const span = self2.tracer.startSpan(`${queue} process`, {
              kind: api_1.SpanKind.CONSUMER,
              attributes: {
                ...channel3?.connection?.[utils_1.CONNECTION_ATTRIBUTES],
                [semantic_conventions_1.SEMATTRS_MESSAGING_DESTINATION]: exchange,
                [semantic_conventions_1.SEMATTRS_MESSAGING_DESTINATION_KIND]: semantic_conventions_1.MESSAGINGDESTINATIONKINDVALUES_TOPIC,
                [semantic_conventions_1.SEMATTRS_MESSAGING_RABBITMQ_ROUTING_KEY]: msg.fields?.routingKey,
                [semantic_conventions_1.SEMATTRS_MESSAGING_OPERATION]: semantic_conventions_1.MESSAGINGOPERATIONVALUES_PROCESS,
                [semantic_conventions_1.SEMATTRS_MESSAGING_MESSAGE_ID]: msg?.properties.messageId,
                [semantic_conventions_1.SEMATTRS_MESSAGING_CONVERSATION_ID]: msg?.properties.correlationId
              },
              links
            }, parentContext);
            const { consumeHook } = self2.getConfig();
            if (consumeHook) {
              (0, instrumentation_1.safeExecuteInTheMiddle)(() => consumeHook(span, { moduleVersion, msg }), (e) => {
                if (e) {
                  api_1.diag.error("amqplib instrumentation: consumerHook error", e);
                }
              }, true);
            }
            if (!options?.noAck) {
              channel3[utils_1.CHANNEL_SPANS_NOT_ENDED].push({
                msg,
                timeOfConsume: (0, core_1.hrTime)()
              });
              msg[utils_1.MESSAGE_STORED_SPAN] = span;
            }
            const setContext2 = parentContext ? parentContext : api_1.ROOT_CONTEXT;
            api_1.context.with(api_1.trace.setSpan(setContext2, span), () => {
              onMessage.call(this, msg);
            });
            if (options?.noAck) {
              self2.callConsumeEndHook(span, msg, false, types_1.EndOperation.AutoAck);
              span.end();
            }
          };
          arguments[1] = patchedOnMessage;
          return original.apply(this, arguments);
        };
      }
      getConfirmedPublishPatch(moduleVersion, original) {
        const self2 = this;
        return function confirmedPublish(exchange, routingKey, content, options, callback) {
          const channel3 = this;
          const { span, modifiedOptions } = self2.createPublishSpan(self2, exchange, routingKey, channel3, options);
          const { publishHook } = self2.getConfig();
          if (publishHook) {
            (0, instrumentation_1.safeExecuteInTheMiddle)(() => publishHook(span, {
              moduleVersion,
              exchange,
              routingKey,
              content,
              options: modifiedOptions,
              isConfirmChannel: true
            }), (e) => {
              if (e) {
                api_1.diag.error("amqplib instrumentation: publishHook error", e);
              }
            }, true);
          }
          const patchedOnConfirm = function(err, ok) {
            try {
              callback?.call(this, err, ok);
            } finally {
              const { publishConfirmHook } = self2.getConfig();
              if (publishConfirmHook) {
                (0, instrumentation_1.safeExecuteInTheMiddle)(() => publishConfirmHook(span, {
                  moduleVersion,
                  exchange,
                  routingKey,
                  content,
                  options,
                  isConfirmChannel: true,
                  confirmError: err
                }), (e) => {
                  if (e) {
                    api_1.diag.error("amqplib instrumentation: publishConfirmHook error", e);
                  }
                }, true);
              }
              if (err) {
                span.setStatus({
                  code: api_1.SpanStatusCode.ERROR,
                  message: "message confirmation has been nack'ed"
                });
              }
              span.end();
            }
          };
          const markedContext = (0, utils_1.markConfirmChannelTracing)(api_1.context.active());
          const argumentsCopy = [...arguments];
          argumentsCopy[3] = modifiedOptions;
          argumentsCopy[4] = api_1.context.bind((0, utils_1.unmarkConfirmChannelTracing)(api_1.trace.setSpan(markedContext, span)), patchedOnConfirm);
          return api_1.context.with(markedContext, original.bind(this, ...argumentsCopy));
        };
      }
      getPublishPatch(moduleVersion, original) {
        const self2 = this;
        return function publish(exchange, routingKey, content, options) {
          if ((0, utils_1.isConfirmChannelTracing)(api_1.context.active())) {
            return original.apply(this, arguments);
          } else {
            const channel3 = this;
            const { span, modifiedOptions } = self2.createPublishSpan(self2, exchange, routingKey, channel3, options);
            const { publishHook } = self2.getConfig();
            if (publishHook) {
              (0, instrumentation_1.safeExecuteInTheMiddle)(() => publishHook(span, {
                moduleVersion,
                exchange,
                routingKey,
                content,
                options: modifiedOptions,
                isConfirmChannel: false
              }), (e) => {
                if (e) {
                  api_1.diag.error("amqplib instrumentation: publishHook error", e);
                }
              }, true);
            }
            const argumentsCopy = [...arguments];
            argumentsCopy[3] = modifiedOptions;
            const originalRes = original.apply(this, argumentsCopy);
            span.end();
            return originalRes;
          }
        };
      }
      createPublishSpan(self2, exchange, routingKey, channel3, options) {
        const normalizedExchange = (0, utils_1.normalizeExchange)(exchange);
        const span = self2.tracer.startSpan(`publish ${normalizedExchange}`, {
          kind: api_1.SpanKind.PRODUCER,
          attributes: {
            ...channel3.connection[utils_1.CONNECTION_ATTRIBUTES],
            [semantic_conventions_1.SEMATTRS_MESSAGING_DESTINATION]: exchange,
            [semantic_conventions_1.SEMATTRS_MESSAGING_DESTINATION_KIND]: semantic_conventions_1.MESSAGINGDESTINATIONKINDVALUES_TOPIC,
            [semantic_conventions_1.SEMATTRS_MESSAGING_RABBITMQ_ROUTING_KEY]: routingKey,
            [semantic_conventions_1.SEMATTRS_MESSAGING_MESSAGE_ID]: options?.messageId,
            [semantic_conventions_1.SEMATTRS_MESSAGING_CONVERSATION_ID]: options?.correlationId
          }
        });
        const modifiedOptions = options ?? {};
        modifiedOptions.headers = modifiedOptions.headers ?? {};
        api_1.propagation.inject(api_1.trace.setSpan(api_1.context.active(), span), modifiedOptions.headers);
        return { span, modifiedOptions };
      }
      endConsumerSpan(message, isRejected, operation, requeue) {
        const storedSpan = message[utils_1.MESSAGE_STORED_SPAN];
        if (!storedSpan)
          return;
        if (isRejected !== false) {
          storedSpan.setStatus({
            code: api_1.SpanStatusCode.ERROR,
            message: operation !== types_1.EndOperation.ChannelClosed && operation !== types_1.EndOperation.ChannelError ? `${operation} called on message${requeue === true ? " with requeue" : requeue === false ? " without requeue" : ""}` : operation
          });
        }
        this.callConsumeEndHook(storedSpan, message, isRejected, operation);
        storedSpan.end();
        message[utils_1.MESSAGE_STORED_SPAN] = void 0;
      }
      endAllSpansOnChannel(channel3, isRejected, operation, requeue) {
        const spansNotEnded = channel3[utils_1.CHANNEL_SPANS_NOT_ENDED] ?? [];
        spansNotEnded.forEach((msgDetails) => {
          this.endConsumerSpan(msgDetails.msg, isRejected, operation, requeue);
        });
        channel3[utils_1.CHANNEL_SPANS_NOT_ENDED] = [];
      }
      callConsumeEndHook(span, msg, rejected, endOperation) {
        const { consumeEndHook } = this.getConfig();
        if (!consumeEndHook)
          return;
        (0, instrumentation_1.safeExecuteInTheMiddle)(() => consumeEndHook(span, { msg, rejected, endOperation }), (e) => {
          if (e) {
            api_1.diag.error("amqplib instrumentation: consumerEndHook error", e);
          }
        }, true);
      }
      checkConsumeTimeoutOnChannel(channel3) {
        const currentTime = (0, core_1.hrTime)();
        const spansNotEnded = channel3[utils_1.CHANNEL_SPANS_NOT_ENDED] ?? [];
        let i;
        const { consumeTimeoutMs } = this.getConfig();
        for (i = 0; i < spansNotEnded.length; i++) {
          const currMessage = spansNotEnded[i];
          const timeFromConsume = (0, core_1.hrTimeDuration)(currMessage.timeOfConsume, currentTime);
          if ((0, core_1.hrTimeToMilliseconds)(timeFromConsume) < consumeTimeoutMs) {
            break;
          }
          this.endConsumerSpan(currMessage.msg, null, types_1.EndOperation.InstrumentationTimeout, true);
        }
        spansNotEnded.splice(0, i);
      }
    };
    exports2.AmqplibInstrumentation = AmqplibInstrumentation2;
  }
});

