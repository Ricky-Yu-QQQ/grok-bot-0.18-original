// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/sentry-minidump/minidump-parser.js
function readHeader(buf) {
  return {
    //   pub signature: u32,
    signature: buf.subarray(0, 4).toString(),
    //   pub version: u32,
    version: buf.readUInt32LE(4),
    //   pub stream_count: u32,
    streamCount: buf.readUInt32LE(8),
    //   pub stream_directory_rva: u32,
    streamDirectoryRva: buf.readUInt32LE(12),
    //   pub checksum: u32,
    checksum: buf.readUInt32LE(16),
    //   pub time_date_stamp: u32,
    timeDateStamp: new Date(buf.readUInt32LE(20) * 1e3),
    //   pub flags: u64,
    flags: buf.readBigUInt64LE(24)
  };
}
function readLocationDescriptor(buf, base) {
  return {
    //   pub data_size: u32,
    dataSize: buf.readUInt32LE(base),
    //   pub rva: u32,
    rva: buf.readUInt32LE(base + 4)
  };
}
function readDirectoryStream(buf, rva) {
  return {
    //   pub stream_type: u32,
    streamType: buf.readUInt32LE(rva),
    //   pub location: [u32, u32],
    location: readLocationDescriptor(buf, rva + 4)
  };
}
function readCrashpadInfoBuffer(buf, location) {
  return buf.subarray(location.rva, location.rva + location.dataSize);
}
function readCrashpadModuleInfoAnnotationObjectsLocation(buf, base) {
  const annotation_objects = readLocationDescriptor(buf, base + 20);
  return annotation_objects;
}
function readStringUtf8Unterminated(buf, rva) {
  const length = buf.readUInt32LE(rva);
  return buf.toString("utf8", rva + 4, rva + 4 + length);
}
function readAnnotationObject(buf, all, offset) {
  const name = buf.readUInt32LE(offset);
  const ty = buf.readUInt16LE(offset + 4);
  const value = buf.readUInt32LE(offset + 8);
  if (ty === 1) {
    return { name: readStringUtf8Unterminated(all, name), value: readStringUtf8Unterminated(all, value) };
  }
  return void 0;
}
function readAnnotationObjects(buf, location) {
  const data = buf.subarray(location.rva, location.rva + location.dataSize);
  if (data.length === 0) {
    return {};
  }
  const annotationObjectsLocation = readCrashpadModuleInfoAnnotationObjectsLocation(data, 0);
  const annotationObjectsData = buf.subarray(annotationObjectsLocation.rva, annotationObjectsLocation.rva + annotationObjectsLocation.dataSize);
  const count = annotationObjectsData.readUInt32LE(0);
  let offset = 4;
  const annotationObjects = {};
  for (let i = 0; i < count; i++) {
    const annotation = readAnnotationObject(annotationObjectsData, buf, offset);
    if (annotation) {
      const { name, value } = annotation;
      annotationObjects[name] = value;
    }
    offset += 12;
  }
  return annotationObjects;
}
function readCrashpadModuleLinks(buf, location) {
  const data = buf.subarray(location.rva, location.rva + location.dataSize);
  if (data.length === 0) {
    return {};
  }
  const count = data.readUInt32LE(0);
  let offset = 4;
  let annotationObjects = {};
  for (let i = 0; i < count; i++) {
    const annotationObjectsLocation = readLocationDescriptor(data, offset + 4);
    annotationObjects = { ...annotationObjects, ...readAnnotationObjects(buf, annotationObjectsLocation) };
    offset += 12;
  }
  return annotationObjects;
}
function parseCrashpadInfo(buf, info2) {
  const module_list = readLocationDescriptor(info2, 44);
  return readCrashpadModuleLinks(buf, module_list);
}
function parseMinidump(buf) {
  if (buf.length < 1e4) {
    throw new Error("Minidump was less than 10KB so likely incomplete.");
  }
  let header;
  try {
    header = readHeader(buf);
  } catch (_2) {
    throw new Error("Failed to parse minidump header");
  }
  if (header.signature !== MINIDUMP_MAGIC_SIGNATURE) {
    throw new Error(`Minidump signature was not '${MINIDUMP_MAGIC_SIGNATURE}'`);
  }
  try {
    for (let i = 0; i < header.streamCount; i++) {
      const stream3 = readDirectoryStream(buf, header.streamDirectoryRva + i * 12);
      if (stream3.streamType === 1129316353) {
        const crashpadInfo = readCrashpadInfoBuffer(buf, stream3.location);
        const crashpadAnnotations = parseCrashpadInfo(buf, crashpadInfo);
        return {
          header,
          crashpadAnnotations
        };
      }
    }
  } catch (_2) {
  }
  return { header };
}
var MINIDUMP_MAGIC_SIGNATURE;
var init_minidump_parser = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/integrations/sentry-minidump/minidump-parser.js"() {
    MINIDUMP_MAGIC_SIGNATURE = "MDMP";
  }
});

