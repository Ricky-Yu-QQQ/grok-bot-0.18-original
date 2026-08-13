// ../packages/proto/dist/generated/anyrun/v1/snapshot_pb.js
var SnapshotState, SnapshotCategory, SnapshotMemoryHashAlgorithm, Snapshot, SnapshotCollection, SnapshotFileChunk, SnapshotExtraDriveFile, SnapshotVmSnapshotV1Metadata, SnapshotMemoryCell, SnapshotMemoryCellAttributes, SnapshotMemoryPrefetchHint, SnapshotVmSnapshotV2Metadata;
var init_snapshot_pb = __esm({
  "../packages/proto/dist/generated/anyrun/v1/snapshot_pb.js"() {
    "use strict";
    init_esm();
    init_persisted_dev_container_pb();
    init_common_pb();
    (function(SnapshotState2) {
      SnapshotState2[SnapshotState2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SnapshotState2[SnapshotState2["CREATING"] = 1] = "CREATING";
      SnapshotState2[SnapshotState2["READY"] = 2] = "READY";
      SnapshotState2[SnapshotState2["FAILED"] = 3] = "FAILED";
      SnapshotState2[SnapshotState2["FINALIZING"] = 4] = "FINALIZING";
    })(SnapshotState || (SnapshotState = {}));
    proto3.util.setEnumType(SnapshotState, "anyrun.v1.SnapshotState", [
      { no: 0, name: "SNAPSHOT_STATE_UNSPECIFIED" },
      { no: 1, name: "SNAPSHOT_STATE_CREATING" },
      { no: 2, name: "SNAPSHOT_STATE_READY" },
      { no: 3, name: "SNAPSHOT_STATE_FAILED" },
      { no: 4, name: "SNAPSHOT_STATE_FINALIZING" }
    ]);
    (function(SnapshotCategory2) {
      SnapshotCategory2[SnapshotCategory2["EXPLICIT_FORMAT"] = 0] = "EXPLICIT_FORMAT";
      SnapshotCategory2[SnapshotCategory2["FULL_VM"] = 1] = "FULL_VM";
    })(SnapshotCategory || (SnapshotCategory = {}));
    proto3.util.setEnumType(SnapshotCategory, "anyrun.v1.SnapshotCategory", [
      { no: 0, name: "SNAPSHOT_CATEGORY_EXPLICIT_FORMAT" },
      { no: 1, name: "SNAPSHOT_CATEGORY_FULL_VM" }
    ]);
    (function(SnapshotMemoryHashAlgorithm2) {
      SnapshotMemoryHashAlgorithm2[SnapshotMemoryHashAlgorithm2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SnapshotMemoryHashAlgorithm2[SnapshotMemoryHashAlgorithm2["SHA256"] = 1] = "SHA256";
      SnapshotMemoryHashAlgorithm2[SnapshotMemoryHashAlgorithm2["BLAKE3"] = 2] = "BLAKE3";
    })(SnapshotMemoryHashAlgorithm || (SnapshotMemoryHashAlgorithm = {}));
    proto3.util.setEnumType(SnapshotMemoryHashAlgorithm, "anyrun.v1.SnapshotMemoryHashAlgorithm", [
      { no: 0, name: "SNAPSHOT_MEMORY_HASH_ALGORITHM_UNSPECIFIED" },
      { no: 1, name: "SNAPSHOT_MEMORY_HASH_ALGORITHM_SHA256" },
      { no: 2, name: "SNAPSHOT_MEMORY_HASH_ALGORITHM_BLAKE3" }
    ]);
    Snapshot = class _Snapshot extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.resourceVersion = 0;
        this.name = "";
        this.labels = {};
        this.creationTimestamp = protoInt64.zero;
        this.tenantId = "";
        this.podId = "";
        this.state = SnapshotState.UNSPECIFIED;
        this.blobStorageFormat = BlobStorageFormat.LEGACY_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Snapshot().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Snapshot().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Snapshot().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Snapshot, a, b2);
      }
    };
    Snapshot.runtime = proto3;
    Snapshot.typeName = "anyrun.v1.Snapshot";
    Snapshot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "resource_version",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "labels", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      {
        no: 5,
        name: "creation_timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 6, name: "deletion_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 12, name: "deletion_duration_ms", kind: "scalar", T: 4, opt: true },
      { no: 14, name: "archive_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 15, name: "archive_duration_ms", kind: "scalar", T: 4, opt: true },
      {
        no: 7,
        name: "tenant_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 13, name: "pod_config", kind: "message", T: PersistedDevContainerConfig, opt: true },
      { no: 9, name: "state", kind: "enum", T: proto3.getEnumType(SnapshotState) },
      { no: 10, name: "image_metadata", kind: "message", T: ImageMetadata },
      { no: 11, name: "blob_storage_format", kind: "enum", T: proto3.getEnumType(BlobStorageFormat) },
      { no: 16, name: "node_machine_type", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "resource_requests", kind: "message", T: ResourceRequests, opt: true },
      { no: 18, name: "resource_limits", kind: "message", T: ResourceLimits, opt: true },
      { no: 19, name: "cpu_baseline_id", kind: "scalar", T: 9, opt: true },
      { no: 20, name: "usage_stats", kind: "message", T: SnapshotUsageStats, opt: true },
      { no: 21, name: "object_size_bytes", kind: "scalar", T: 4, opt: true },
      { no: 22, name: "v4_root_archive_options", kind: "message", T: V4RootArchiveOptions, opt: true },
      { no: 23, name: "failure_reason", kind: "scalar", T: 9, opt: true }
    ]);
    SnapshotCollection = class _SnapshotCollection extends Message {
      constructor(data) {
        super();
        this.items = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotCollection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotCollection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotCollection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotCollection, a, b2);
      }
    };
    SnapshotCollection.runtime = proto3;
    SnapshotCollection.typeName = "anyrun.v1.SnapshotCollection";
    SnapshotCollection.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "items", kind: "message", T: Snapshot, repeated: true },
      { no: 2, name: "next_cursor", kind: "scalar", T: 9, opt: true }
    ]);
    SnapshotFileChunk = class _SnapshotFileChunk extends Message {
      constructor(data) {
        super();
        this.blobBegin = protoInt64.zero;
        this.blobEnd = protoInt64.zero;
        this.fileBegin = protoInt64.zero;
        this.fileEnd = protoInt64.zero;
        this.hash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotFileChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotFileChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotFileChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotFileChunk, a, b2);
      }
    };
    SnapshotFileChunk.runtime = proto3;
    SnapshotFileChunk.typeName = "anyrun.v1.SnapshotFileChunk";
    SnapshotFileChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "blob_begin",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "blob_end",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "file_begin",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 4,
        name: "file_end",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 5,
        name: "hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SnapshotExtraDriveFile = class _SnapshotExtraDriveFile extends Message {
      constructor(data) {
        super();
        this.driveId = "";
        this.fileChunks = [];
        this.fileSize = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotExtraDriveFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotExtraDriveFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotExtraDriveFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotExtraDriveFile, a, b2);
      }
    };
    SnapshotExtraDriveFile.runtime = proto3;
    SnapshotExtraDriveFile.typeName = "anyrun.v1.SnapshotExtraDriveFile";
    SnapshotExtraDriveFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "drive_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "file_chunks", kind: "message", T: SnapshotFileChunk, repeated: true },
      {
        no: 3,
        name: "file_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    SnapshotVmSnapshotV1Metadata = class _SnapshotVmSnapshotV1Metadata extends Message {
      constructor(data) {
        super();
        this.rootfsFileChunks = [];
        this.rootfsFileSize = protoInt64.zero;
        this.extraDriveFiles = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotVmSnapshotV1Metadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotVmSnapshotV1Metadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotVmSnapshotV1Metadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotVmSnapshotV1Metadata, a, b2);
      }
    };
    SnapshotVmSnapshotV1Metadata.runtime = proto3;
    SnapshotVmSnapshotV1Metadata.typeName = "anyrun.v1.SnapshotVmSnapshotV1Metadata";
    SnapshotVmSnapshotV1Metadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rootfs_file_chunks", kind: "message", T: SnapshotFileChunk, repeated: true },
      {
        no: 2,
        name: "rootfs_file_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 3, name: "memory_file_chunk", kind: "message", T: SnapshotFileChunk },
      { no: 4, name: "state_file_chunk", kind: "message", T: SnapshotFileChunk },
      { no: 5, name: "kernel_file_chunk", kind: "message", T: SnapshotFileChunk },
      { no: 6, name: "dev_container_metadata", kind: "message", T: IsoDevContainerMetadata },
      { no: 7, name: "extra_drive_files", kind: "message", T: SnapshotExtraDriveFile, repeated: true }
    ]);
    SnapshotMemoryCell = class _SnapshotMemoryCell extends Message {
      constructor(data) {
        super();
        this.blobBegin = protoInt64.zero;
        this.blobEnd = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotMemoryCell().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotMemoryCell().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotMemoryCell().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotMemoryCell, a, b2);
      }
    };
    SnapshotMemoryCell.runtime = proto3;
    SnapshotMemoryCell.typeName = "anyrun.v1.SnapshotMemoryCell";
    SnapshotMemoryCell.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "blob_begin",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "blob_end",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    SnapshotMemoryCellAttributes = class _SnapshotMemoryCellAttributes extends Message {
      constructor(data) {
        super();
        this.chunkIndex = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotMemoryCellAttributes().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotMemoryCellAttributes().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotMemoryCellAttributes().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotMemoryCellAttributes, a, b2);
      }
    };
    SnapshotMemoryCellAttributes.runtime = proto3;
    SnapshotMemoryCellAttributes.typeName = "anyrun.v1.SnapshotMemoryCellAttributes";
    SnapshotMemoryCellAttributes.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "chunk_index",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 2, name: "hash", kind: "scalar", T: 12, opt: true }
    ]);
    SnapshotMemoryPrefetchHint = class _SnapshotMemoryPrefetchHint extends Message {
      constructor(data) {
        super();
        this.version = 0;
        this.payload = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotMemoryPrefetchHint().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotMemoryPrefetchHint().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotMemoryPrefetchHint().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotMemoryPrefetchHint, a, b2);
      }
    };
    SnapshotMemoryPrefetchHint.runtime = proto3;
    SnapshotMemoryPrefetchHint.typeName = "anyrun.v1.SnapshotMemoryPrefetchHint";
    SnapshotMemoryPrefetchHint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "version",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "payload",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    SnapshotVmSnapshotV2Metadata = class _SnapshotVmSnapshotV2Metadata extends Message {
      constructor(data) {
        super();
        this.rootfsFileChunks = [];
        this.rootfsFileSize = protoInt64.zero;
        this.memoryCells = [];
        this.memoryFileSize = protoInt64.zero;
        this.memoryCellSize = protoInt64.zero;
        this.extraDriveFiles = [];
        this.memoryHashAlgorithm = SnapshotMemoryHashAlgorithm.UNSPECIFIED;
        this.memoryCellAttrs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotVmSnapshotV2Metadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotVmSnapshotV2Metadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotVmSnapshotV2Metadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotVmSnapshotV2Metadata, a, b2);
      }
    };
    SnapshotVmSnapshotV2Metadata.runtime = proto3;
    SnapshotVmSnapshotV2Metadata.typeName = "anyrun.v1.SnapshotVmSnapshotV2Metadata";
    SnapshotVmSnapshotV2Metadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rootfs_file_chunks", kind: "message", T: SnapshotFileChunk, repeated: true },
      {
        no: 2,
        name: "rootfs_file_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 3, name: "memory_cells", kind: "message", T: SnapshotMemoryCell, repeated: true },
      {
        no: 4,
        name: "memory_file_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 5,
        name: "memory_cell_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 6, name: "state_file_chunk", kind: "message", T: SnapshotFileChunk },
      { no: 7, name: "kernel_file_chunk", kind: "message", T: SnapshotFileChunk },
      { no: 8, name: "dev_container_metadata", kind: "message", T: IsoDevContainerMetadata },
      { no: 9, name: "extra_drive_files", kind: "message", T: SnapshotExtraDriveFile, repeated: true },
      { no: 10, name: "memory_prefetch_hint", kind: "message", T: SnapshotMemoryPrefetchHint, opt: true },
      { no: 11, name: "memory_hash_algorithm", kind: "enum", T: proto3.getEnumType(SnapshotMemoryHashAlgorithm) },
      { no: 12, name: "memory_cell_attrs", kind: "message", T: SnapshotMemoryCellAttributes, repeated: true }
    ]);
  }
});

