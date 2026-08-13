// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-kafkajs@0.14.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-kafkajs/build/src/instrumentation.js
var require_instrumentation5 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+instrumentation-kafkajs@0.14.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/instrumentation-kafkajs/build/src/instrumentation.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.KafkaJsInstrumentation = void 0;
    var api_1 = (init_esm(), __toCommonJS(esm_exports));
    var instrumentation_1 = require_src6();
    var semantic_conventions_1 = (init_esm13(), __toCommonJS(esm_exports10));
    var internal_types_1 = require_internal_types4();
    var propagator_1 = require_propagator();
    var semconv_1 = require_semconv6();
    var version_1 = require_version8();
    function prepareCounter(meter, value, attributes) {
      return (errorType) => {
        meter.add(value, {
          ...attributes,
          ...errorType ? { [semantic_conventions_1.ATTR_ERROR_TYPE]: errorType } : {}
        });
      };
    }
    function prepareDurationHistogram(meter, value, attributes) {
      return (errorType) => {
        meter.record((Date.now() - value) / 1e3, {
          ...attributes,
          ...errorType ? { [semantic_conventions_1.ATTR_ERROR_TYPE]: errorType } : {}
        });
      };
    }
    var HISTOGRAM_BUCKET_BOUNDARIES = [
      5e-3,
      0.01,
      0.025,
      0.05,
      0.075,
      0.1,
      0.25,
      0.5,
      0.75,
      1,
      2.5,
      5,
      7.5,
      10
    ];
    var KafkaJsInstrumentation2 = class extends instrumentation_1.InstrumentationBase {
      constructor(config5 = {}) {
        super(version_1.PACKAGE_NAME, version_1.PACKAGE_VERSION, config5);
      }
      _updateMetricInstruments() {
        this._clientDuration = this.meter.createHistogram(semconv_1.METRIC_MESSAGING_CLIENT_OPERATION_DURATION, { advice: { explicitBucketBoundaries: HISTOGRAM_BUCKET_BOUNDARIES } });
        this._sentMessages = this.meter.createCounter(semconv_1.METRIC_MESSAGING_CLIENT_SENT_MESSAGES);
        this._consumedMessages = this.meter.createCounter(semconv_1.METRIC_MESSAGING_CLIENT_CONSUMED_MESSAGES);
        this._processDuration = this.meter.createHistogram(semconv_1.METRIC_MESSAGING_PROCESS_DURATION, { advice: { explicitBucketBoundaries: HISTOGRAM_BUCKET_BOUNDARIES } });
      }
      init() {
        const unpatch = (moduleExports) => {
          if ((0, instrumentation_1.isWrapped)(moduleExports?.Kafka?.prototype.producer)) {
            this._unwrap(moduleExports.Kafka.prototype, "producer");
          }
          if ((0, instrumentation_1.isWrapped)(moduleExports?.Kafka?.prototype.consumer)) {
            this._unwrap(moduleExports.Kafka.prototype, "consumer");
          }
        };
        const module3 = new instrumentation_1.InstrumentationNodeModuleDefinition("kafkajs", [">=0.3.0 <3"], (moduleExports) => {
          unpatch(moduleExports);
          this._wrap(moduleExports?.Kafka?.prototype, "producer", this._getProducerPatch());
          this._wrap(moduleExports?.Kafka?.prototype, "consumer", this._getConsumerPatch());
          return moduleExports;
        }, unpatch);
        return module3;
      }
      _getConsumerPatch() {
        const instrumentation = this;
        return (original) => {
          return function consumer(...args) {
            const newConsumer = original.apply(this, args);
            if ((0, instrumentation_1.isWrapped)(newConsumer.run)) {
              instrumentation._unwrap(newConsumer, "run");
            }
            instrumentation._wrap(newConsumer, "run", instrumentation._getConsumerRunPatch());
            instrumentation._setKafkaEventListeners(newConsumer);
            return newConsumer;
          };
        };
      }
      _setKafkaEventListeners(kafkaObj) {
        if (kafkaObj[internal_types_1.EVENT_LISTENERS_SET])
          return;
        if (kafkaObj.events?.REQUEST) {
          kafkaObj.on(kafkaObj.events.REQUEST, this._recordClientDurationMetric.bind(this));
        }
        kafkaObj[internal_types_1.EVENT_LISTENERS_SET] = true;
      }
      _recordClientDurationMetric(event) {
        const [address, port] = event.payload.broker.split(":");
        this._clientDuration.record(event.payload.duration / 1e3, {
          [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
          [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: `${event.payload.apiName}`,
          [semantic_conventions_1.ATTR_SERVER_ADDRESS]: address,
          [semantic_conventions_1.ATTR_SERVER_PORT]: Number.parseInt(port, 10)
        });
      }
      _getProducerPatch() {
        const instrumentation = this;
        return (original) => {
          return function consumer(...args) {
            const newProducer = original.apply(this, args);
            if ((0, instrumentation_1.isWrapped)(newProducer.sendBatch)) {
              instrumentation._unwrap(newProducer, "sendBatch");
            }
            instrumentation._wrap(newProducer, "sendBatch", instrumentation._getSendBatchPatch());
            if ((0, instrumentation_1.isWrapped)(newProducer.send)) {
              instrumentation._unwrap(newProducer, "send");
            }
            instrumentation._wrap(newProducer, "send", instrumentation._getSendPatch());
            if ((0, instrumentation_1.isWrapped)(newProducer.transaction)) {
              instrumentation._unwrap(newProducer, "transaction");
            }
            instrumentation._wrap(newProducer, "transaction", instrumentation._getProducerTransactionPatch());
            instrumentation._setKafkaEventListeners(newProducer);
            return newProducer;
          };
        };
      }
      _getConsumerRunPatch() {
        const instrumentation = this;
        return (original) => {
          return function run(...args) {
            const config5 = args[0];
            if (config5?.eachMessage) {
              if ((0, instrumentation_1.isWrapped)(config5.eachMessage)) {
                instrumentation._unwrap(config5, "eachMessage");
              }
              instrumentation._wrap(config5, "eachMessage", instrumentation._getConsumerEachMessagePatch());
            }
            if (config5?.eachBatch) {
              if ((0, instrumentation_1.isWrapped)(config5.eachBatch)) {
                instrumentation._unwrap(config5, "eachBatch");
              }
              instrumentation._wrap(config5, "eachBatch", instrumentation._getConsumerEachBatchPatch());
            }
            return original.call(this, config5);
          };
        };
      }
      _getConsumerEachMessagePatch() {
        const instrumentation = this;
        return (original) => {
          return function eachMessage(...args) {
            const payload = args[0];
            const propagatedContext = api_1.propagation.extract(api_1.ROOT_CONTEXT, payload.message.headers, propagator_1.bufferTextMapGetter);
            const span = instrumentation._startConsumerSpan({
              topic: payload.topic,
              message: payload.message,
              operationType: semconv_1.MESSAGING_OPERATION_TYPE_VALUE_PROCESS,
              ctx: propagatedContext,
              attributes: {
                [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.partition)
              }
            });
            const pendingMetrics = [
              prepareDurationHistogram(instrumentation._processDuration, Date.now(), {
                [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
                [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "process",
                [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: payload.topic,
                [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.partition)
              }),
              prepareCounter(instrumentation._consumedMessages, 1, {
                [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
                [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "process",
                [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: payload.topic,
                [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.partition)
              })
            ];
            const eachMessagePromise = api_1.context.with(api_1.trace.setSpan(propagatedContext, span), () => {
              return original.apply(this, args);
            });
            return instrumentation._endSpansOnPromise([span], pendingMetrics, eachMessagePromise);
          };
        };
      }
      _getConsumerEachBatchPatch() {
        return (original) => {
          const instrumentation = this;
          return function eachBatch(...args) {
            const payload = args[0];
            const receivingSpan = instrumentation._startConsumerSpan({
              topic: payload.batch.topic,
              message: void 0,
              operationType: semconv_1.MESSAGING_OPERATION_TYPE_VALUE_RECEIVE,
              ctx: api_1.ROOT_CONTEXT,
              attributes: {
                [semconv_1.ATTR_MESSAGING_BATCH_MESSAGE_COUNT]: payload.batch.messages.length,
                [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.batch.partition)
              }
            });
            return api_1.context.with(api_1.trace.setSpan(api_1.context.active(), receivingSpan), () => {
              const startTime = Date.now();
              const spans = [];
              const pendingMetrics = [
                prepareCounter(instrumentation._consumedMessages, payload.batch.messages.length, {
                  [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
                  [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "process",
                  [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: payload.batch.topic,
                  [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.batch.partition)
                })
              ];
              payload.batch.messages.forEach((message) => {
                const propagatedContext = api_1.propagation.extract(api_1.ROOT_CONTEXT, message.headers, propagator_1.bufferTextMapGetter);
                const spanContext = api_1.trace.getSpan(propagatedContext)?.spanContext();
                let origSpanLink;
                if (spanContext) {
                  origSpanLink = {
                    context: spanContext
                  };
                }
                spans.push(instrumentation._startConsumerSpan({
                  topic: payload.batch.topic,
                  message,
                  operationType: semconv_1.MESSAGING_OPERATION_TYPE_VALUE_PROCESS,
                  link: origSpanLink,
                  attributes: {
                    [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.batch.partition)
                  }
                }));
                pendingMetrics.push(prepareDurationHistogram(instrumentation._processDuration, startTime, {
                  [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
                  [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "process",
                  [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: payload.batch.topic,
                  [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(payload.batch.partition)
                }));
              });
              const batchMessagePromise = original.apply(this, args);
              spans.unshift(receivingSpan);
              return instrumentation._endSpansOnPromise(spans, pendingMetrics, batchMessagePromise);
            });
          };
        };
      }
      _getProducerTransactionPatch() {
        const instrumentation = this;
        return (original) => {
          return function transaction(...args) {
            const transactionSpan = instrumentation.tracer.startSpan("transaction");
            const transactionPromise = original.apply(this, args);
            transactionPromise.then((transaction2) => {
              const originalSend = transaction2.send;
              transaction2.send = function send(...args2) {
                return api_1.context.with(api_1.trace.setSpan(api_1.context.active(), transactionSpan), () => {
                  const patched = instrumentation._getSendPatch()(originalSend);
                  return patched.apply(this, args2).catch((err) => {
                    transactionSpan.setStatus({
                      code: api_1.SpanStatusCode.ERROR,
                      message: err?.message
                    });
                    transactionSpan.recordException(err);
                    throw err;
                  });
                });
              };
              const originalSendBatch = transaction2.sendBatch;
              transaction2.sendBatch = function sendBatch(...args2) {
                return api_1.context.with(api_1.trace.setSpan(api_1.context.active(), transactionSpan), () => {
                  const patched = instrumentation._getSendBatchPatch()(originalSendBatch);
                  return patched.apply(this, args2).catch((err) => {
                    transactionSpan.setStatus({
                      code: api_1.SpanStatusCode.ERROR,
                      message: err?.message
                    });
                    transactionSpan.recordException(err);
                    throw err;
                  });
                });
              };
              const originalCommit = transaction2.commit;
              transaction2.commit = function commit(...args2) {
                const originCommitPromise = originalCommit.apply(this, args2).then(() => {
                  transactionSpan.setStatus({ code: api_1.SpanStatusCode.OK });
                });
                return instrumentation._endSpansOnPromise([transactionSpan], [], originCommitPromise);
              };
              const originalAbort = transaction2.abort;
              transaction2.abort = function abort(...args2) {
                const originAbortPromise = originalAbort.apply(this, args2);
                return instrumentation._endSpansOnPromise([transactionSpan], [], originAbortPromise);
              };
            }).catch((err) => {
              transactionSpan.setStatus({
                code: api_1.SpanStatusCode.ERROR,
                message: err?.message
              });
              transactionSpan.recordException(err);
              transactionSpan.end();
            });
            return transactionPromise;
          };
        };
      }
      _getSendBatchPatch() {
        const instrumentation = this;
        return (original) => {
          return function sendBatch(...args) {
            const batch = args[0];
            const messages = batch.topicMessages || [];
            const spans = [];
            const pendingMetrics = [];
            messages.forEach((topicMessage) => {
              topicMessage.messages.forEach((message) => {
                spans.push(instrumentation._startProducerSpan(topicMessage.topic, message));
                pendingMetrics.push(prepareCounter(instrumentation._sentMessages, 1, {
                  [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
                  [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "send",
                  [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: topicMessage.topic,
                  ...message.partition !== void 0 ? {
                    [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(message.partition)
                  } : {}
                }));
              });
            });
            const origSendResult = original.apply(this, args);
            return instrumentation._endSpansOnPromise(spans, pendingMetrics, origSendResult);
          };
        };
      }
      _getSendPatch() {
        const instrumentation = this;
        return (original) => {
          return function send(...args) {
            const record3 = args[0];
            const spans = record3.messages.map((message) => {
              return instrumentation._startProducerSpan(record3.topic, message);
            });
            const pendingMetrics = record3.messages.map((m2) => prepareCounter(instrumentation._sentMessages, 1, {
              [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
              [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "send",
              [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: record3.topic,
              ...m2.partition !== void 0 ? {
                [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: String(m2.partition)
              } : {}
            }));
            const origSendResult = original.apply(this, args);
            return instrumentation._endSpansOnPromise(spans, pendingMetrics, origSendResult);
          };
        };
      }
      _endSpansOnPromise(spans, pendingMetrics, sendPromise) {
        return Promise.resolve(sendPromise).then((result) => {
          pendingMetrics.forEach((m2) => m2());
          return result;
        }).catch((reason) => {
          let errorMessage2;
          let errorType = semantic_conventions_1.ERROR_TYPE_VALUE_OTHER;
          if (typeof reason === "string" || reason === void 0) {
            errorMessage2 = reason;
          } else if (typeof reason === "object" && Object.prototype.hasOwnProperty.call(reason, "message")) {
            errorMessage2 = reason.message;
            errorType = reason.constructor.name;
          }
          pendingMetrics.forEach((m2) => m2(errorType));
          spans.forEach((span) => {
            span.setAttribute(semantic_conventions_1.ATTR_ERROR_TYPE, errorType);
            span.setStatus({
              code: api_1.SpanStatusCode.ERROR,
              message: errorMessage2
            });
          });
          throw reason;
        }).finally(() => {
          spans.forEach((span) => span.end());
        });
      }
      _startConsumerSpan({ topic, message, operationType, ctx, link, attributes }) {
        const operationName = operationType === semconv_1.MESSAGING_OPERATION_TYPE_VALUE_RECEIVE ? "poll" : operationType;
        const span = this.tracer.startSpan(`${operationName} ${topic}`, {
          kind: operationType === semconv_1.MESSAGING_OPERATION_TYPE_VALUE_RECEIVE ? api_1.SpanKind.CLIENT : api_1.SpanKind.CONSUMER,
          attributes: {
            ...attributes,
            [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
            [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: topic,
            [semconv_1.ATTR_MESSAGING_OPERATION_TYPE]: operationType,
            [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: operationName,
            [semconv_1.ATTR_MESSAGING_KAFKA_MESSAGE_KEY]: message?.key ? String(message.key) : void 0,
            [semconv_1.ATTR_MESSAGING_KAFKA_MESSAGE_TOMBSTONE]: message?.key && message.value === null ? true : void 0,
            [semconv_1.ATTR_MESSAGING_KAFKA_OFFSET]: message?.offset
          },
          links: link ? [link] : []
        }, ctx);
        const { consumerHook } = this.getConfig();
        if (consumerHook && message) {
          (0, instrumentation_1.safeExecuteInTheMiddle)(() => consumerHook(span, { topic, message }), (e) => {
            if (e)
              this._diag.error("consumerHook error", e);
          }, true);
        }
        return span;
      }
      _startProducerSpan(topic, message) {
        const span = this.tracer.startSpan(`send ${topic}`, {
          kind: api_1.SpanKind.PRODUCER,
          attributes: {
            [semconv_1.ATTR_MESSAGING_SYSTEM]: semconv_1.MESSAGING_SYSTEM_VALUE_KAFKA,
            [semconv_1.ATTR_MESSAGING_DESTINATION_NAME]: topic,
            [semconv_1.ATTR_MESSAGING_KAFKA_MESSAGE_KEY]: message.key ? String(message.key) : void 0,
            [semconv_1.ATTR_MESSAGING_KAFKA_MESSAGE_TOMBSTONE]: message.key && message.value === null ? true : void 0,
            [semconv_1.ATTR_MESSAGING_DESTINATION_PARTITION_ID]: message.partition !== void 0 ? String(message.partition) : void 0,
            [semconv_1.ATTR_MESSAGING_OPERATION_NAME]: "send",
            [semconv_1.ATTR_MESSAGING_OPERATION_TYPE]: semconv_1.MESSAGING_OPERATION_TYPE_VALUE_SEND
          }
        });
        message.headers = message.headers ?? {};
        api_1.propagation.inject(api_1.trace.setSpan(api_1.context.active(), span), message.headers);
        const { producerHook } = this.getConfig();
        if (producerHook) {
          (0, instrumentation_1.safeExecuteInTheMiddle)(() => producerHook(span, { topic, message }), (e) => {
            if (e)
              this._diag.error("producerHook error", e);
          }, true);
        }
        return span;
      }
    };
    exports2.KafkaJsInstrumentation = KafkaJsInstrumentation2;
  }
});

