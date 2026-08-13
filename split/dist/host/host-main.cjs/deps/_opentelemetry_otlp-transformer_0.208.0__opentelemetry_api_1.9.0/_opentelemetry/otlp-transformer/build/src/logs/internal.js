// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+otlp-transformer@0.208.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/otlp-transformer/build/src/logs/internal.js
var require_internal3 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@opentelemetry+otlp-transformer@0.208.0_@opentelemetry+api@1.9.0/node_modules/@opentelemetry/otlp-transformer/build/src/logs/internal.js"(exports2) {
    "use strict";
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.toLogAttributes = exports2.createExportLogsServiceRequest = void 0;
    var utils_1 = require_utils10();
    var internal_1 = require_internal2();
    function createExportLogsServiceRequest(logRecords, options2) {
      const encoder2 = (0, utils_1.getOtlpEncoder)(options2);
      return {
        resourceLogs: logRecordsToResourceLogs(logRecords, encoder2)
      };
    }
    exports2.createExportLogsServiceRequest = createExportLogsServiceRequest;
    function createResourceMap(logRecords) {
      const resourceMap = /* @__PURE__ */ new Map();
      for (const record3 of logRecords) {
        const { resource, instrumentationScope: { name: name17, version: version4 = "", schemaUrl = "" } } = record3;
        let ismMap = resourceMap.get(resource);
        if (!ismMap) {
          ismMap = /* @__PURE__ */ new Map();
          resourceMap.set(resource, ismMap);
        }
        const ismKey = `${name17}@${version4}:${schemaUrl}`;
        let records = ismMap.get(ismKey);
        if (!records) {
          records = [];
          ismMap.set(ismKey, records);
        }
        records.push(record3);
      }
      return resourceMap;
    }
    function logRecordsToResourceLogs(logRecords, encoder2) {
      const resourceMap = createResourceMap(logRecords);
      return Array.from(resourceMap, ([resource, ismMap]) => {
        const processedResource = (0, internal_1.createResource)(resource);
        return {
          resource: processedResource,
          scopeLogs: Array.from(ismMap, ([, scopeLogs]) => {
            return {
              scope: (0, internal_1.createInstrumentationScope)(scopeLogs[0].instrumentationScope),
              logRecords: scopeLogs.map((log4) => toLogRecord(log4, encoder2)),
              schemaUrl: scopeLogs[0].instrumentationScope.schemaUrl
            };
          }),
          schemaUrl: processedResource.schemaUrl
        };
      });
    }
    function toLogRecord(log4, encoder2) {
      return {
        timeUnixNano: encoder2.encodeHrTime(log4.hrTime),
        observedTimeUnixNano: encoder2.encodeHrTime(log4.hrTimeObserved),
        severityNumber: toSeverityNumber(log4.severityNumber),
        severityText: log4.severityText,
        body: (0, internal_1.toAnyValue)(log4.body),
        eventName: log4.eventName,
        attributes: toLogAttributes(log4.attributes),
        droppedAttributesCount: log4.droppedAttributesCount,
        flags: log4.spanContext?.traceFlags,
        traceId: encoder2.encodeOptionalSpanContext(log4.spanContext?.traceId),
        spanId: encoder2.encodeOptionalSpanContext(log4.spanContext?.spanId)
      };
    }
    function toSeverityNumber(severityNumber) {
      return severityNumber;
    }
    function toLogAttributes(attributes) {
      return Object.keys(attributes).map((key) => (0, internal_1.toKeyValue)(key, attributes[key]));
    }
    exports2.toLogAttributes = toLogAttributes;
  }
});

