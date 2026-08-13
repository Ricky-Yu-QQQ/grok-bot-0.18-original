// ../packages/proto/dist/generated/anyrun/v1/common_pb.js
var DrainingReason, UploadPriority, WorkspaceGitSetupMode, WarmForkMode, EnvironmentBuildResolution, ContainerRuntime, FirecrackerVersion, BlobStorageFormat, RootArchiveFormat, RootArchiveCompressionAlgorithm, ImageMetadata, PortDefinition, DefaultPortConfig, DevContainerExecCommand, ResourceRequests, ResourceLimits, SnapshotUsageStats, DiskUsage, MemoryUsage, EnvironmentBuildBootInfo, GitRepoSourceReference, TarRepoSourceReference, LocalDirectoryReference, TarGzipUrlSourceReference, NoopSourceReference, MultiSourceEntry, MultiSourceReference, AnygressPodDenyRule, AnygressPodDenyRuleList, AnygressPerPodDenyRules, AnygressLocalPodDenyRules, DevContainerSpec, AntiAffinityTags, DevContainerEnv, ExternalSnapshot, DockerArchiveImage, DevContainerConfig, DevContainerConfig_RegistryReferenceAlias, Build, InlineBuild, DockerBuildSecretEntry, DockerBuildConfig, RegistryCredentials, DockerImageRef, DockerBuildResult, DockerImageBuildEvent, EgressPolicy, EgressRestricted, AllowedDomain, AllowedTcpDestination, ScmConfig, ScmConfig_AuthMethod, RootArchivePayloadSummary, V4RootArchiveOptions;
var init_common_pb = __esm({
  "../packages/proto/dist/generated/anyrun/v1/common_pb.js"() {
    "use strict";
    init_esm();
    init_pod_daemon_pb();
    init_pod_event_pb();
    (function(DrainingReason2) {
      DrainingReason2[DrainingReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      DrainingReason2[DrainingReason2["CAPACITY"] = 1] = "CAPACITY";
      DrainingReason2[DrainingReason2["UPGRADE"] = 2] = "UPGRADE";
      DrainingReason2[DrainingReason2["MANUAL"] = 3] = "MANUAL";
      DrainingReason2[DrainingReason2["HEALTH"] = 4] = "HEALTH";
      DrainingReason2[DrainingReason2["RETIREMENT"] = 5] = "RETIREMENT";
    })(DrainingReason || (DrainingReason = {}));
    proto3.util.setEnumType(DrainingReason, "anyrun.v1.DrainingReason", [
      { no: 0, name: "DRAINING_REASON_UNSPECIFIED" },
      { no: 1, name: "DRAINING_REASON_CAPACITY" },
      { no: 2, name: "DRAINING_REASON_UPGRADE" },
      { no: 3, name: "DRAINING_REASON_MANUAL" },
      { no: 4, name: "DRAINING_REASON_HEALTH" },
      { no: 5, name: "DRAINING_REASON_RETIREMENT" }
    ]);
    (function(UploadPriority2) {
      UploadPriority2[UploadPriority2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      UploadPriority2[UploadPriority2["P0"] = 1] = "P0";
      UploadPriority2[UploadPriority2["P1"] = 2] = "P1";
      UploadPriority2[UploadPriority2["P2"] = 3] = "P2";
    })(UploadPriority || (UploadPriority = {}));
    proto3.util.setEnumType(UploadPriority, "anyrun.v1.UploadPriority", [
      { no: 0, name: "UPLOAD_PRIORITY_UNSPECIFIED" },
      { no: 1, name: "UPLOAD_PRIORITY_P0" },
      { no: 2, name: "UPLOAD_PRIORITY_P1" },
      { no: 3, name: "UPLOAD_PRIORITY_P2" }
    ]);
    (function(WorkspaceGitSetupMode2) {
      WorkspaceGitSetupMode2[WorkspaceGitSetupMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WorkspaceGitSetupMode2[WorkspaceGitSetupMode2["REUSE"] = 1] = "REUSE";
      WorkspaceGitSetupMode2[WorkspaceGitSetupMode2["REUSE_THEN_CHECKOUT"] = 2] = "REUSE_THEN_CHECKOUT";
      WorkspaceGitSetupMode2[WorkspaceGitSetupMode2["NO_REPO"] = 3] = "NO_REPO";
    })(WorkspaceGitSetupMode || (WorkspaceGitSetupMode = {}));
    proto3.util.setEnumType(WorkspaceGitSetupMode, "anyrun.v1.WorkspaceGitSetupMode", [
      { no: 0, name: "WORKSPACE_GIT_SETUP_MODE_UNSPECIFIED" },
      { no: 1, name: "WORKSPACE_GIT_SETUP_MODE_REUSE" },
      { no: 2, name: "WORKSPACE_GIT_SETUP_MODE_REUSE_THEN_CHECKOUT" },
      { no: 3, name: "WORKSPACE_GIT_SETUP_MODE_NO_REPO" }
    ]);
    (function(WarmForkMode2) {
      WarmForkMode2[WarmForkMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WarmForkMode2[WarmForkMode2["NONE"] = 1] = "NONE";
      WarmForkMode2[WarmForkMode2["FORKED"] = 2] = "FORKED";
      WarmForkMode2[WarmForkMode2["COLD_FALLBACK"] = 3] = "COLD_FALLBACK";
      WarmForkMode2[WarmForkMode2["LAZY_LOAD"] = 4] = "LAZY_LOAD";
      WarmForkMode2[WarmForkMode2["COLD_FALLBACK_LAZY_LOAD"] = 5] = "COLD_FALLBACK_LAZY_LOAD";
    })(WarmForkMode || (WarmForkMode = {}));
    proto3.util.setEnumType(WarmForkMode, "anyrun.v1.WarmForkMode", [
      { no: 0, name: "WARM_FORK_MODE_UNSPECIFIED" },
      { no: 1, name: "WARM_FORK_MODE_NONE" },
      { no: 2, name: "WARM_FORK_MODE_FORKED" },
      { no: 3, name: "WARM_FORK_MODE_COLD_FALLBACK" },
      { no: 4, name: "WARM_FORK_MODE_LAZY_LOAD" },
      { no: 5, name: "WARM_FORK_MODE_COLD_FALLBACK_LAZY_LOAD" }
    ]);
    (function(EnvironmentBuildResolution2) {
      EnvironmentBuildResolution2[EnvironmentBuildResolution2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentBuildResolution2[EnvironmentBuildResolution2["RESOLVED"] = 1] = "RESOLVED";
      EnvironmentBuildResolution2[EnvironmentBuildResolution2["NO_FINISHED_BUILDS"] = 2] = "NO_FINISHED_BUILDS";
      EnvironmentBuildResolution2[EnvironmentBuildResolution2["NO_HEALTHY_BUILDS"] = 3] = "NO_HEALTHY_BUILDS";
    })(EnvironmentBuildResolution || (EnvironmentBuildResolution = {}));
    proto3.util.setEnumType(EnvironmentBuildResolution, "anyrun.v1.EnvironmentBuildResolution", [
      { no: 0, name: "ENVIRONMENT_BUILD_RESOLUTION_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_BUILD_RESOLUTION_RESOLVED" },
      { no: 2, name: "ENVIRONMENT_BUILD_RESOLUTION_NO_FINISHED_BUILDS" },
      { no: 3, name: "ENVIRONMENT_BUILD_RESOLUTION_NO_HEALTHY_BUILDS" }
    ]);
    (function(ContainerRuntime2) {
      ContainerRuntime2[ContainerRuntime2["DOCKERD_UNSPECIFIED"] = 0] = "DOCKERD_UNSPECIFIED";
      ContainerRuntime2[ContainerRuntime2["ISOD_RUNC"] = 1] = "ISOD_RUNC";
      ContainerRuntime2[ContainerRuntime2["WINDOWS_GUEST"] = 2] = "WINDOWS_GUEST";
    })(ContainerRuntime || (ContainerRuntime = {}));
    proto3.util.setEnumType(ContainerRuntime, "anyrun.v1.ContainerRuntime", [
      { no: 0, name: "CONTAINER_RUNTIME_DOCKERD_UNSPECIFIED" },
      { no: 1, name: "CONTAINER_RUNTIME_ISOD_RUNC" },
      { no: 2, name: "CONTAINER_RUNTIME_WINDOWS_GUEST" }
    ]);
    (function(FirecrackerVersion2) {
      FirecrackerVersion2[FirecrackerVersion2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      FirecrackerVersion2[FirecrackerVersion2["V1_12_1"] = 1] = "V1_12_1";
      FirecrackerVersion2[FirecrackerVersion2["V1_16_1"] = 2] = "V1_16_1";
    })(FirecrackerVersion || (FirecrackerVersion = {}));
    proto3.util.setEnumType(FirecrackerVersion, "anyrun.v1.FirecrackerVersion", [
      { no: 0, name: "FIRECRACKER_VERSION_UNSPECIFIED" },
      { no: 1, name: "FIRECRACKER_VERSION_V1_12_1" },
      { no: 2, name: "FIRECRACKER_VERSION_V1_16_1" }
    ]);
    (function(BlobStorageFormat2) {
      BlobStorageFormat2[BlobStorageFormat2["LEGACY_UNSPECIFIED"] = 0] = "LEGACY_UNSPECIFIED";
      BlobStorageFormat2[BlobStorageFormat2["V1"] = 1] = "V1";
      BlobStorageFormat2[BlobStorageFormat2["VM_SNAPSHOT_V1"] = 2] = "VM_SNAPSHOT_V1";
      BlobStorageFormat2[BlobStorageFormat2["V2"] = 3] = "V2";
      BlobStorageFormat2[BlobStorageFormat2["V2_LAYERED"] = 4] = "V2_LAYERED";
      BlobStorageFormat2[BlobStorageFormat2["V3"] = 5] = "V3";
      BlobStorageFormat2[BlobStorageFormat2["VM_SNAPSHOT_V2"] = 6] = "VM_SNAPSHOT_V2";
      BlobStorageFormat2[BlobStorageFormat2["V4"] = 7] = "V4";
    })(BlobStorageFormat || (BlobStorageFormat = {}));
    proto3.util.setEnumType(BlobStorageFormat, "anyrun.v1.BlobStorageFormat", [
      { no: 0, name: "BLOB_STORAGE_FORMAT_LEGACY_UNSPECIFIED" },
      { no: 1, name: "BLOB_STORAGE_FORMAT_V1" },
      { no: 2, name: "BLOB_STORAGE_FORMAT_VM_SNAPSHOT_V1" },
      { no: 3, name: "BLOB_STORAGE_FORMAT_V2" },
      { no: 4, name: "BLOB_STORAGE_FORMAT_V2_LAYERED" },
      { no: 5, name: "BLOB_STORAGE_FORMAT_V3" },
      { no: 6, name: "BLOB_STORAGE_FORMAT_VM_SNAPSHOT_V2" },
      { no: 7, name: "BLOB_STORAGE_FORMAT_V4" }
    ]);
    (function(RootArchiveFormat2) {
      RootArchiveFormat2[RootArchiveFormat2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RootArchiveFormat2[RootArchiveFormat2["EXT4"] = 1] = "EXT4";
      RootArchiveFormat2[RootArchiveFormat2["SQUASHFS"] = 2] = "SQUASHFS";
      RootArchiveFormat2[RootArchiveFormat2["EROFS"] = 3] = "EROFS";
    })(RootArchiveFormat || (RootArchiveFormat = {}));
    proto3.util.setEnumType(RootArchiveFormat, "anyrun.v1.RootArchiveFormat", [
      { no: 0, name: "ROOT_ARCHIVE_FORMAT_UNSPECIFIED" },
      { no: 1, name: "ROOT_ARCHIVE_FORMAT_EXT4" },
      { no: 2, name: "ROOT_ARCHIVE_FORMAT_SQUASHFS" },
      { no: 3, name: "ROOT_ARCHIVE_FORMAT_EROFS" }
    ]);
    (function(RootArchiveCompressionAlgorithm2) {
      RootArchiveCompressionAlgorithm2[RootArchiveCompressionAlgorithm2["NONE"] = 0] = "NONE";
      RootArchiveCompressionAlgorithm2[RootArchiveCompressionAlgorithm2["ZSTD"] = 1] = "ZSTD";
    })(RootArchiveCompressionAlgorithm || (RootArchiveCompressionAlgorithm = {}));
    proto3.util.setEnumType(RootArchiveCompressionAlgorithm, "anyrun.v1.RootArchiveCompressionAlgorithm", [
      { no: 0, name: "ROOT_ARCHIVE_COMPRESSION_ALGORITHM_NONE" },
      { no: 1, name: "ROOT_ARCHIVE_COMPRESSION_ALGORITHM_ZSTD" }
    ]);
    ImageMetadata = class _ImageMetadata extends Message {
      constructor(data) {
        super();
        this.env = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImageMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImageMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImageMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImageMetadata, a, b2);
      }
    };
    ImageMetadata.runtime = proto3;
    ImageMetadata.typeName = "anyrun.v1.ImageMetadata";
    ImageMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "user", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "env", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 3, name: "working_dir", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "arch", kind: "scalar", T: 9, opt: true }
    ]);
    PortDefinition = class _PortDefinition extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.port = 0;
        this.visibility = { case: void 0 };
        this.authentication = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PortDefinition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PortDefinition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PortDefinition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PortDefinition, a, b2);
      }
    };
    PortDefinition.runtime = proto3;
    PortDefinition.typeName = "anyrun.v1.PortDefinition";
    PortDefinition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "port",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 3, name: "public", kind: "message", T: Empty, oneof: "visibility" },
      { no: 4, name: "private", kind: "message", T: Empty, oneof: "visibility" },
      { no: 5, name: "open", kind: "message", T: Empty, oneof: "authentication" },
      { no: 6, name: "token", kind: "message", T: Empty, oneof: "authentication" }
    ]);
    DefaultPortConfig = class _DefaultPortConfig extends Message {
      constructor(data) {
        super();
        this.visibility = { case: void 0 };
        this.authentication = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DefaultPortConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DefaultPortConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DefaultPortConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DefaultPortConfig, a, b2);
      }
    };
    DefaultPortConfig.runtime = proto3;
    DefaultPortConfig.typeName = "anyrun.v1.DefaultPortConfig";
    DefaultPortConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "public", kind: "message", T: Empty, oneof: "visibility" },
      { no: 2, name: "private", kind: "message", T: Empty, oneof: "visibility" },
      { no: 3, name: "open", kind: "message", T: Empty, oneof: "authentication" },
      { no: 4, name: "token", kind: "message", T: Empty, oneof: "authentication" }
    ]);
    DevContainerExecCommand = class _DevContainerExecCommand extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.command = "";
        this.isSystem = false;
        this.failureTolerant = false;
        this.dependsOn = [];
        this.dependsOnGitCheckout = false;
        this.ignoreFailureForInstallHealth = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevContainerExecCommand().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevContainerExecCommand().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevContainerExecCommand().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevContainerExecCommand, a, b2);
      }
    };
    DevContainerExecCommand.runtime = proto3;
    DevContainerExecCommand.typeName = "anyrun.v1.DevContainerExecCommand";
    DevContainerExecCommand.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "user", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "is_system",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "cache_key", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "failure_tolerant",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "depends_on", kind: "scalar", T: 9, repeated: true },
      {
        no: 8,
        name: "depends_on_git_checkout",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 9, name: "supervision", kind: "message", T: ProcessSupervision, opt: true },
      {
        no: 10,
        name: "ignore_failure_for_install_health",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ResourceRequests = class _ResourceRequests extends Message {
      constructor(data) {
        super();
        this.cpuMcores = protoInt64.zero;
        this.memoryMb = protoInt64.zero;
        this.diskMb = protoInt64.zero;
        this.gpuCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResourceRequests().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResourceRequests().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResourceRequests().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResourceRequests, a, b2);
      }
    };
    ResourceRequests.runtime = proto3;
    ResourceRequests.typeName = "anyrun.v1.ResourceRequests";
    ResourceRequests.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cpu_mcores",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "memory_mb",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "disk_mb",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 4,
        name: "gpu_count",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    ResourceLimits = class _ResourceLimits extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResourceLimits().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResourceLimits().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResourceLimits().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResourceLimits, a, b2);
      }
    };
    ResourceLimits.runtime = proto3;
    ResourceLimits.typeName = "anyrun.v1.ResourceLimits";
    ResourceLimits.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "cpu_mcores", kind: "scalar", T: 4, opt: true },
      { no: 2, name: "memory_mb", kind: "scalar", T: 4, opt: true },
      { no: 3, name: "disk_mb", kind: "scalar", T: 4, opt: true },
      { no: 4, name: "swap_mb", kind: "scalar", T: 4, opt: true }
    ]);
    SnapshotUsageStats = class _SnapshotUsageStats extends Message {
      constructor(data) {
        super();
        this.maxMemoryBytes = protoInt64.zero;
        this.avgCpuMcores = protoInt64.zero;
        this.sampleCount = 0;
        this.lastUpdatedTimestamp = protoInt64.zero;
        this.cacheAdjustedSampleCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotUsageStats().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotUsageStats().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotUsageStats().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotUsageStats, a, b2);
      }
    };
    SnapshotUsageStats.runtime = proto3;
    SnapshotUsageStats.typeName = "anyrun.v1.SnapshotUsageStats";
    SnapshotUsageStats.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "max_memory_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "avg_cpu_mcores",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "sample_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 4,
        name: "last_updated_timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 5, name: "max_cache_adjusted_memory_bytes", kind: "scalar", T: 4, opt: true },
      {
        no: 6,
        name: "cache_adjusted_sample_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    DiskUsage = class _DiskUsage extends Message {
      constructor(data) {
        super();
        this.bytesUsed = protoInt64.zero;
        this.bytesTotal = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DiskUsage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DiskUsage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DiskUsage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DiskUsage, a, b2);
      }
    };
    DiskUsage.runtime = proto3;
    DiskUsage.typeName = "anyrun.v1.DiskUsage";
    DiskUsage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bytes_used",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "bytes_total",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 3, name: "busy_percentage", kind: "scalar", T: 1, opt: true }
    ]);
    MemoryUsage = class _MemoryUsage extends Message {
      constructor(data) {
        super();
        this.bytesUsed = protoInt64.zero;
        this.bytesTotal = protoInt64.zero;
        this.collectedAtTimestamp = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MemoryUsage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MemoryUsage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MemoryUsage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MemoryUsage, a, b2);
      }
    };
    MemoryUsage.runtime = proto3;
    MemoryUsage.typeName = "anyrun.v1.MemoryUsage";
    MemoryUsage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bytes_used",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "bytes_total",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "collected_at_timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    EnvironmentBuildBootInfo = class _EnvironmentBuildBootInfo extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.workspaceGitSetupMode = WorkspaceGitSetupMode.UNSPECIFIED;
        this.warmForkMode = WarmForkMode.UNSPECIFIED;
        this.fastForwardDefaultBranch = false;
        this.resolution = EnvironmentBuildResolution.UNSPECIFIED;
        this.defaultImageFallback = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentBuildBootInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentBuildBootInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentBuildBootInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildBootInfo, a, b2);
      }
    };
    EnvironmentBuildBootInfo.runtime = proto3;
    EnvironmentBuildBootInfo.typeName = "anyrun.v1.EnvironmentBuildBootInfo";
    EnvironmentBuildBootInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "build_id", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "workspace_git_setup_mode", kind: "enum", T: proto3.getEnumType(WorkspaceGitSetupMode) },
      { no: 4, name: "warm_fork_mode", kind: "enum", T: proto3.getEnumType(WarmForkMode) },
      {
        no: 5,
        name: "fast_forward_default_branch",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "resolution", kind: "enum", T: proto3.getEnumType(EnvironmentBuildResolution) },
      {
        no: 7,
        name: "default_image_fallback",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GitRepoSourceReference = class _GitRepoSourceReference extends Message {
      constructor(data) {
        super();
        this.cacheUri = "";
        this.checkoutUri = "";
        this.commitHash = new Uint8Array(0);
        this.httpProxy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitRepoSourceReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitRepoSourceReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitRepoSourceReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitRepoSourceReference, a, b2);
      }
    };
    GitRepoSourceReference.runtime = proto3;
    GitRepoSourceReference.typeName = "anyrun.v1.GitRepoSourceReference";
    GitRepoSourceReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cache_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "checkout_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "commit_hash",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 5,
        name: "http_proxy",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "mtls_cert_pem", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "mtls_key_pem", kind: "scalar", T: 9, opt: true }
    ]);
    TarRepoSourceReference = class _TarRepoSourceReference extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.tarArchive = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TarRepoSourceReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TarRepoSourceReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TarRepoSourceReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TarRepoSourceReference, a, b2);
      }
    };
    TarRepoSourceReference.runtime = proto3;
    TarRepoSourceReference.typeName = "anyrun.v1.TarRepoSourceReference";
    TarRepoSourceReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tar_archive",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    LocalDirectoryReference = class _LocalDirectoryReference extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LocalDirectoryReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LocalDirectoryReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LocalDirectoryReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LocalDirectoryReference, a, b2);
      }
    };
    LocalDirectoryReference.runtime = proto3;
    LocalDirectoryReference.typeName = "anyrun.v1.LocalDirectoryReference";
    LocalDirectoryReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TarGzipUrlSourceReference = class _TarGzipUrlSourceReference extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TarGzipUrlSourceReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TarGzipUrlSourceReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TarGzipUrlSourceReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TarGzipUrlSourceReference, a, b2);
      }
    };
    TarGzipUrlSourceReference.runtime = proto3;
    TarGzipUrlSourceReference.typeName = "anyrun.v1.TarGzipUrlSourceReference";
    TarGzipUrlSourceReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    NoopSourceReference = class _NoopSourceReference extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NoopSourceReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NoopSourceReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NoopSourceReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NoopSourceReference, a, b2);
      }
    };
    NoopSourceReference.runtime = proto3;
    NoopSourceReference.typeName = "anyrun.v1.NoopSourceReference";
    NoopSourceReference.fields = proto3.util.newFieldList(() => []);
    MultiSourceEntry = class _MultiSourceEntry extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.source = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MultiSourceEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MultiSourceEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MultiSourceEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MultiSourceEntry, a, b2);
      }
    };
    MultiSourceEntry.runtime = proto3;
    MultiSourceEntry.typeName = "anyrun.v1.MultiSourceEntry";
    MultiSourceEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "git", kind: "message", T: GitRepoSourceReference, oneof: "source" },
      { no: 3, name: "tar", kind: "message", T: TarRepoSourceReference, oneof: "source" },
      { no: 4, name: "local", kind: "message", T: LocalDirectoryReference, oneof: "source" },
      { no: 5, name: "tar_gzip_url", kind: "message", T: TarGzipUrlSourceReference, oneof: "source" },
      { no: 6, name: "noop", kind: "message", T: NoopSourceReference, oneof: "source" }
    ]);
    MultiSourceReference = class _MultiSourceReference extends Message {
      constructor(data) {
        super();
        this.sources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MultiSourceReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MultiSourceReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MultiSourceReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MultiSourceReference, a, b2);
      }
    };
    MultiSourceReference.runtime = proto3;
    MultiSourceReference.typeName = "anyrun.v1.MultiSourceReference";
    MultiSourceReference.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "sources", kind: "message", T: MultiSourceEntry, repeated: true }
    ]);
    AnygressPodDenyRule = class _AnygressPodDenyRule extends Message {
      constructor(data) {
        super();
        this.verb = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnygressPodDenyRule().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnygressPodDenyRule().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnygressPodDenyRule().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnygressPodDenyRule, a, b2);
      }
    };
    AnygressPodDenyRule.runtime = proto3;
    AnygressPodDenyRule.typeName = "anyrun.v1.AnygressPodDenyRule";
    AnygressPodDenyRule.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "verb",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AnygressPodDenyRuleList = class _AnygressPodDenyRuleList extends Message {
      constructor(data) {
        super();
        this.rules = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnygressPodDenyRuleList().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnygressPodDenyRuleList().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnygressPodDenyRuleList().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnygressPodDenyRuleList, a, b2);
      }
    };
    AnygressPodDenyRuleList.runtime = proto3;
    AnygressPodDenyRuleList.typeName = "anyrun.v1.AnygressPodDenyRuleList";
    AnygressPodDenyRuleList.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rules", kind: "message", T: AnygressPodDenyRule, repeated: true }
    ]);
    AnygressPerPodDenyRules = class _AnygressPerPodDenyRules extends Message {
      constructor(data) {
        super();
        this.denies = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnygressPerPodDenyRules().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnygressPerPodDenyRules().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnygressPerPodDenyRules().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnygressPerPodDenyRules, a, b2);
      }
    };
    AnygressPerPodDenyRules.runtime = proto3;
    AnygressPerPodDenyRules.typeName = "anyrun.v1.AnygressPerPodDenyRules";
    AnygressPerPodDenyRules.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "denies", kind: "map", K: 9, V: { kind: "message", T: AnygressPodDenyRuleList } }
    ]);
    AnygressLocalPodDenyRules = class _AnygressLocalPodDenyRules extends Message {
      constructor(data) {
        super();
        this.version = 0;
        this.podId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AnygressLocalPodDenyRules().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AnygressLocalPodDenyRules().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AnygressLocalPodDenyRules().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AnygressLocalPodDenyRules, a, b2);
      }
    };
    AnygressLocalPodDenyRules.runtime = proto3;
    AnygressLocalPodDenyRules.typeName = "anyrun.v1.AnygressLocalPodDenyRules";
    AnygressLocalPodDenyRules.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "version",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "deny_rules", kind: "message", T: AnygressPerPodDenyRules }
    ]);
    DevContainerSpec = class _DevContainerSpec extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.podLabels = {};
        this.nodeLabels = {};
        this.lowCardinalityPodLabels = [];
        this.blobStorageFormat = BlobStorageFormat.LEGACY_UNSPECIFIED;
        this.workload = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevContainerSpec().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevContainerSpec().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevContainerSpec().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevContainerSpec, a, b2);
      }
    };
    DevContainerSpec.runtime = proto3;
    DevContainerSpec.typeName = "anyrun.v1.DevContainerSpec";
    DevContainerSpec.fields = proto3.util.newFieldList(() => [
      {
        no: 5,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 23, name: "platform", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "deletion_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 14, name: "hibernation_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 7, name: "pod_labels", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 8, name: "node_labels", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 27, name: "low_cardinality_pod_labels", kind: "scalar", T: 9, repeated: true },
      { no: 9, name: "requests", kind: "message", T: ResourceRequests },
      { no: 16, name: "hibernated_requests", kind: "message", T: ResourceRequests },
      { no: 10, name: "limits", kind: "message", T: ResourceLimits },
      { no: 13, name: "cache", kind: "scalar", T: 8, opt: true },
      { no: 20, name: "enable_base_container_cache", kind: "scalar", T: 8, opt: true },
      { no: 18, name: "enable_checkpoint_read", kind: "scalar", T: 8, opt: true },
      { no: 19, name: "enable_checkpoint_write", kind: "scalar", T: 8, opt: true },
      { no: 17, name: "blob_storage_format", kind: "enum", T: proto3.getEnumType(BlobStorageFormat) },
      { no: 15, name: "cache_tag", kind: "scalar", T: 9, opt: true },
      {
        no: 21,
        name: "workload",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 12, name: "config", kind: "message", T: DevContainerConfig },
      { no: 22, name: "persist_config", kind: "scalar", T: 8, opt: true },
      { no: 24, name: "expected_fork_count", kind: "scalar", T: 13, opt: true },
      { no: 26, name: "egress_policy", kind: "message", T: EgressPolicy, opt: true },
      { no: 28, name: "anygress_per_pod_deny_rules", kind: "message", T: AnygressPerPodDenyRules, opt: true },
      { no: 32, name: "anti_affinity_tags", kind: "message", T: AntiAffinityTags, opt: true },
      { no: 34, name: "enable_lazy_v3_squashfs_snapshot_load", kind: "scalar", T: 8, opt: true },
      { no: 35, name: "v4_root_archive_options", kind: "message", T: V4RootArchiveOptions, opt: true },
      { no: 36, name: "enable_lazy_v4_load", kind: "scalar", T: 8, opt: true }
    ]);
    AntiAffinityTags = class _AntiAffinityTags extends Message {
      constructor(data) {
        super();
        this.tags = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AntiAffinityTags().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AntiAffinityTags().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AntiAffinityTags().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AntiAffinityTags, a, b2);
      }
    };
    AntiAffinityTags.runtime = proto3;
    AntiAffinityTags.typeName = "anyrun.v1.AntiAffinityTags";
    AntiAffinityTags.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tags", kind: "scalar", T: 9, repeated: true }
    ]);
    DevContainerEnv = class _DevContainerEnv extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.value = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevContainerEnv().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevContainerEnv().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevContainerEnv().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevContainerEnv, a, b2);
      }
    };
    DevContainerEnv.runtime = proto3;
    DevContainerEnv.typeName = "anyrun.v1.DevContainerEnv";
    DevContainerEnv.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "inline", kind: "scalar", T: 9, oneof: "value" },
      { no: 3, name: "encrypted", kind: "scalar", T: 9, oneof: "value" },
      { no: 4, name: "value_hash", kind: "scalar", T: 9, opt: true }
    ]);
    ExternalSnapshot = class _ExternalSnapshot extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.presignedUrl = "";
        this.blobStorageFormat = BlobStorageFormat.LEGACY_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ExternalSnapshot().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ExternalSnapshot().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ExternalSnapshot().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExternalSnapshot, a, b2);
      }
    };
    ExternalSnapshot.runtime = proto3;
    ExternalSnapshot.typeName = "anyrun.v1.ExternalSnapshot";
    ExternalSnapshot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "presigned_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "image_metadata", kind: "message", T: ImageMetadata },
      { no: 4, name: "blob_storage_format", kind: "enum", T: proto3.getEnumType(BlobStorageFormat) },
      { no: 5, name: "node_machine_type", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "cpu_baseline_id", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "usage_stats", kind: "message", T: SnapshotUsageStats, opt: true },
      { no: 8, name: "v4_root_archive_options", kind: "message", T: V4RootArchiveOptions, opt: true }
    ]);
    DockerArchiveImage = class _DockerArchiveImage extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.registryReference = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerArchiveImage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerArchiveImage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerArchiveImage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerArchiveImage, a, b2);
      }
    };
    DockerArchiveImage.runtime = proto3;
    DockerArchiveImage.typeName = "anyrun.v1.DockerArchiveImage";
    DockerArchiveImage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "registry_reference",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DevContainerConfig = class _DevContainerConfig extends Message {
      constructor(data) {
        super();
        this.source = { case: void 0 };
        this.image = { case: void 0 };
        this.workspace = { case: void 0 };
        this.prepareCommands = [];
        this.installCommands = [];
        this.verifyCommands = [];
        this.startCommands = [];
        this.ports = [];
        this.env = [];
        this.shell = "";
        this.containerRuntime = ContainerRuntime.DOCKERD_UNSPECIFIED;
        this.firecrackerVersion = FirecrackerVersion.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevContainerConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevContainerConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevContainerConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevContainerConfig, a, b2);
      }
    };
    DevContainerConfig.runtime = proto3;
    DevContainerConfig.typeName = "anyrun.v1.DevContainerConfig";
    DevContainerConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "git", kind: "message", T: GitRepoSourceReference, oneof: "source" },
      { no: 2, name: "tar", kind: "message", T: TarRepoSourceReference, oneof: "source" },
      { no: 15, name: "local", kind: "message", T: LocalDirectoryReference, oneof: "source" },
      { no: 16, name: "tar_gzip_url", kind: "message", T: TarGzipUrlSourceReference, oneof: "source" },
      { no: 22, name: "noop", kind: "message", T: NoopSourceReference, oneof: "source" },
      { no: 31, name: "multi", kind: "message", T: MultiSourceReference, oneof: "source" },
      { no: 4, name: "registry_reference", kind: "scalar", T: 9, oneof: "image" },
      { no: 5, name: "snapshot_id", kind: "scalar", T: 9, oneof: "image" },
      { no: 6, name: "build", kind: "message", T: Build, oneof: "image" },
      { no: 27, name: "external_snapshot", kind: "message", T: ExternalSnapshot, oneof: "image" },
      { no: 28, name: "checkpoint_group_id", kind: "scalar", T: 9, oneof: "image" },
      { no: 32, name: "registry_reference_alias", kind: "enum", T: proto3.getEnumType(DevContainerConfig_RegistryReferenceAlias), oneof: "image" },
      { no: 33, name: "inline_build", kind: "message", T: InlineBuild, oneof: "image" },
      { no: 38, name: "docker_archive", kind: "message", T: DockerArchiveImage, oneof: "image" },
      { no: 7, name: "workspace_path", kind: "scalar", T: 9, oneof: "workspace" },
      { no: 18, name: "workdir_relative_path", kind: "scalar", T: 9, oneof: "workspace" },
      { no: 19, name: "prepare_commands_tag", kind: "scalar", T: 12, opt: true },
      { no: 8, name: "prepare_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 20, name: "install_commands_tag", kind: "scalar", T: 12, opt: true },
      { no: 9, name: "install_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 24, name: "verify_commands_tag", kind: "scalar", T: 12, opt: true },
      { no: 25, name: "verify_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 21, name: "start_commands_tag", kind: "scalar", T: 12, opt: true },
      { no: 10, name: "start_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 11, name: "ports", kind: "message", T: PortDefinition, repeated: true },
      { no: 26, name: "default_port_config", kind: "message", T: DefaultPortConfig, opt: true },
      { no: 12, name: "user", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "env", kind: "message", T: DevContainerEnv, repeated: true },
      {
        no: 14,
        name: "shell",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 17, name: "privileged", kind: "scalar", T: 8, opt: true },
      { no: 29, name: "build_container", kind: "scalar", T: 8, opt: true },
      { no: 23, name: "checkpoint_threshold_ms", kind: "scalar", T: 4, opt: true },
      { no: 30, name: "enable_cgroup_subtree_control", kind: "scalar", T: 8, opt: true },
      { no: 34, name: "enable_checkpoint_scratch_drive", kind: "scalar", T: 8, opt: true },
      { no: 35, name: "blob_client_resilience_enabled", kind: "scalar", T: 8, opt: true },
      { no: 36, name: "skip_workspace_source_checkout", kind: "scalar", T: 8, opt: true },
      { no: 37, name: "container_runtime", kind: "enum", T: proto3.getEnumType(ContainerRuntime) },
      { no: 39, name: "firecracker_version", kind: "enum", T: proto3.getEnumType(FirecrackerVersion) }
    ]);
    (function(DevContainerConfig_RegistryReferenceAlias2) {
      DevContainerConfig_RegistryReferenceAlias2[DevContainerConfig_RegistryReferenceAlias2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      DevContainerConfig_RegistryReferenceAlias2[DevContainerConfig_RegistryReferenceAlias2["BUILDER"] = 1] = "BUILDER";
    })(DevContainerConfig_RegistryReferenceAlias || (DevContainerConfig_RegistryReferenceAlias = {}));
    proto3.util.setEnumType(DevContainerConfig_RegistryReferenceAlias, "anyrun.v1.DevContainerConfig.RegistryReferenceAlias", [
      { no: 0, name: "REGISTRY_REFERENCE_ALIAS_UNSPECIFIED" },
      { no: 1, name: "REGISTRY_REFERENCE_ALIAS_BUILDER" }
    ]);
    Build = class _Build extends Message {
      constructor(data) {
        super();
        this.dockerfile = "";
        this.context = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Build().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Build().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Build().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Build, a, b2);
      }
    };
    Build.runtime = proto3;
    Build.typeName = "anyrun.v1.Build";
    Build.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "dockerfile",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InlineBuild = class _InlineBuild extends Message {
      constructor(data) {
        super();
        this.dockerfileContents = "";
        this.context = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InlineBuild().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InlineBuild().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InlineBuild().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InlineBuild, a, b2);
      }
    };
    InlineBuild.runtime = proto3;
    InlineBuild.typeName = "anyrun.v1.InlineBuild";
    InlineBuild.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "dockerfile_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DockerBuildSecretEntry = class _DockerBuildSecretEntry extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.value = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerBuildSecretEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerBuildSecretEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerBuildSecretEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerBuildSecretEntry, a, b2);
      }
    };
    DockerBuildSecretEntry.runtime = proto3;
    DockerBuildSecretEntry.typeName = "anyrun.v1.DockerBuildSecretEntry";
    DockerBuildSecretEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "inline", kind: "scalar", T: 9, oneof: "value" },
      { no: 3, name: "encrypted", kind: "scalar", T: 9, oneof: "value" },
      { no: 4, name: "value_hash", kind: "scalar", T: 9, opt: true }
    ]);
    DockerBuildConfig = class _DockerBuildConfig extends Message {
      constructor(data) {
        super();
        this.dockerfile = "";
        this.context = "";
        this.user = "";
        this.registryCacheRef = "";
        this.buildSecrets = [];
        this.cacheFromRefs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerBuildConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerBuildConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerBuildConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerBuildConfig, a, b2);
      }
    };
    DockerBuildConfig.runtime = proto3;
    DockerBuildConfig.typeName = "anyrun.v1.DockerBuildConfig";
    DockerBuildConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "dockerfile",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "context",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "user",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "registry_cache_ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "cache_registry_credentials", kind: "message", T: RegistryCredentials },
      { no: 6, name: "build_secrets", kind: "message", T: DockerBuildSecretEntry, repeated: true },
      { no: 7, name: "cache_from_refs", kind: "scalar", T: 9, repeated: true }
    ]);
    RegistryCredentials = class _RegistryCredentials extends Message {
      constructor(data) {
        super();
        this.registryUrl = "";
        this.username = "";
        this.password = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RegistryCredentials().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RegistryCredentials().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RegistryCredentials().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegistryCredentials, a, b2);
      }
    };
    RegistryCredentials.runtime = proto3;
    RegistryCredentials.typeName = "anyrun.v1.RegistryCredentials";
    RegistryCredentials.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "registry_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "username",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "password",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DockerImageRef = class _DockerImageRef extends Message {
      constructor(data) {
        super();
        this.registryReference = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerImageRef().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerImageRef().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerImageRef().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerImageRef, a, b2);
      }
    };
    DockerImageRef.runtime = proto3;
    DockerImageRef.typeName = "anyrun.v1.DockerImageRef";
    DockerImageRef.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "registry_reference",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DockerBuildResult = class _DockerBuildResult extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerBuildResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerBuildResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerBuildResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerBuildResult, a, b2);
      }
    };
    DockerBuildResult.runtime = proto3;
    DockerBuildResult.typeName = "anyrun.v1.DockerBuildResult";
    DockerBuildResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "image", kind: "message", T: DockerImageRef }
    ]);
    DockerImageBuildEvent = class _DockerImageBuildEvent extends Message {
      constructor(data) {
        super();
        this.creationTimestamp = protoInt64.zero;
        this.payload = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerImageBuildEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerImageBuildEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerImageBuildEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerImageBuildEvent, a, b2);
      }
    };
    DockerImageBuildEvent.runtime = proto3;
    DockerImageBuildEvent.typeName = "anyrun.v1.DockerImageBuildEvent";
    DockerImageBuildEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "creation_timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 2, name: "queued", kind: "message", T: Empty, oneof: "payload" },
      { no: 3, name: "started", kind: "message", T: Empty, oneof: "payload" },
      { no: 4, name: "build_status_message", kind: "scalar", T: 9, oneof: "payload" },
      { no: 5, name: "build_step_started", kind: "message", T: BuildStepStarted, oneof: "payload" },
      { no: 6, name: "build_status_line", kind: "message", T: BuildStatusLine, oneof: "payload" },
      { no: 7, name: "internal_build_message", kind: "message", T: InternalBuildMessage, oneof: "payload" },
      { no: 8, name: "error", kind: "message", T: PodErrorEvent, oneof: "payload" },
      { no: 9, name: "completed", kind: "message", T: DockerBuildResult, oneof: "payload" },
      { no: 10, name: "build_exit_code", kind: "scalar", T: 5, oneof: "payload" }
    ]);
    EgressPolicy = class _EgressPolicy extends Message {
      constructor(data) {
        super();
        this.policy = { case: void 0 };
        this.scm = [];
        this.useScmEgressConfig = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EgressPolicy().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EgressPolicy().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EgressPolicy().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EgressPolicy, a, b2);
      }
    };
    EgressPolicy.runtime = proto3;
    EgressPolicy.typeName = "anyrun.v1.EgressPolicy";
    EgressPolicy.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "allow_all", kind: "message", T: Empty, oneof: "policy" },
      { no: 2, name: "restricted", kind: "message", T: EgressRestricted, oneof: "policy" },
      { no: 3, name: "scm", kind: "message", T: ScmConfig, repeated: true },
      {
        no: 4,
        name: "use_scm_egress_config",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    EgressRestricted = class _EgressRestricted extends Message {
      constructor(data) {
        super();
        this.allowedDomains = [];
        this.allowedTcpDestinations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EgressRestricted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EgressRestricted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EgressRestricted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EgressRestricted, a, b2);
      }
    };
    EgressRestricted.runtime = proto3;
    EgressRestricted.typeName = "anyrun.v1.EgressRestricted";
    EgressRestricted.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "allowed_domains", kind: "message", T: AllowedDomain, repeated: true },
      { no: 2, name: "allowed_tcp_destinations", kind: "message", T: AllowedTcpDestination, repeated: true }
    ]);
    AllowedDomain = class _AllowedDomain extends Message {
      constructor(data) {
        super();
        this.domain = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AllowedDomain().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AllowedDomain().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AllowedDomain().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AllowedDomain, a, b2);
      }
    };
    AllowedDomain.runtime = proto3;
    AllowedDomain.typeName = "anyrun.v1.AllowedDomain";
    AllowedDomain.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "domain",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AllowedTcpDestination = class _AllowedTcpDestination extends Message {
      constructor(data) {
        super();
        this.cidr = "";
        this.port = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AllowedTcpDestination().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AllowedTcpDestination().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AllowedTcpDestination().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AllowedTcpDestination, a, b2);
      }
    };
    AllowedTcpDestination.runtime = proto3;
    AllowedTcpDestination.typeName = "anyrun.v1.AllowedTcpDestination";
    AllowedTcpDestination.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cidr",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "port",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    ScmConfig = class _ScmConfig extends Message {
      constructor(data) {
        super();
        this.domain = "";
        this.authValue = "";
        this.proxyUrl = "";
        this.authMethod = ScmConfig_AuthMethod.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ScmConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ScmConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ScmConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ScmConfig, a, b2);
      }
    };
    ScmConfig.runtime = proto3;
    ScmConfig.typeName = "anyrun.v1.ScmConfig";
    ScmConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "domain",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "auth_value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "proxy_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "auth_method", kind: "enum", T: proto3.getEnumType(ScmConfig_AuthMethod) }
    ]);
    (function(ScmConfig_AuthMethod2) {
      ScmConfig_AuthMethod2[ScmConfig_AuthMethod2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ScmConfig_AuthMethod2[ScmConfig_AuthMethod2["BASIC"] = 1] = "BASIC";
      ScmConfig_AuthMethod2[ScmConfig_AuthMethod2["BEARER"] = 2] = "BEARER";
    })(ScmConfig_AuthMethod || (ScmConfig_AuthMethod = {}));
    proto3.util.setEnumType(ScmConfig_AuthMethod, "anyrun.v1.ScmConfig.AuthMethod", [
      { no: 0, name: "AUTH_METHOD_UNSPECIFIED" },
      { no: 1, name: "AUTH_METHOD_BASIC" },
      { no: 2, name: "AUTH_METHOD_BEARER" }
    ]);
    RootArchivePayloadSummary = class _RootArchivePayloadSummary extends Message {
      constructor(data) {
        super();
        this.logicalPayloadLength = protoInt64.zero;
        this.compressionAlgorithm = RootArchiveCompressionAlgorithm.NONE;
        this.compressionBlockSize = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RootArchivePayloadSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RootArchivePayloadSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RootArchivePayloadSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RootArchivePayloadSummary, a, b2);
      }
    };
    RootArchivePayloadSummary.runtime = proto3;
    RootArchivePayloadSummary.typeName = "anyrun.v1.RootArchivePayloadSummary";
    RootArchivePayloadSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "logical_payload_length",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 2, name: "compression_algorithm", kind: "enum", T: proto3.getEnumType(RootArchiveCompressionAlgorithm) },
      {
        no: 3,
        name: "compression_block_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    V4RootArchiveOptions = class _V4RootArchiveOptions extends Message {
      constructor(data) {
        super();
        this.format = RootArchiveFormat.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _V4RootArchiveOptions().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _V4RootArchiveOptions().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _V4RootArchiveOptions().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_V4RootArchiveOptions, a, b2);
      }
    };
    V4RootArchiveOptions.runtime = proto3;
    V4RootArchiveOptions.typeName = "anyrun.v1.V4RootArchiveOptions";
    V4RootArchiveOptions.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "format", kind: "enum", T: proto3.getEnumType(RootArchiveFormat) },
      { no: 2, name: "payload_summary", kind: "message", T: RootArchivePayloadSummary, opt: true }
    ]);
  }
});

