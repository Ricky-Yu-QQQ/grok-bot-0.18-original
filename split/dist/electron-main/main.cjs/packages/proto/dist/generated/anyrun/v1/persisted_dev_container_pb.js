// ../packages/proto/dist/generated/anyrun/v1/persisted_dev_container_pb.js
var IsoEnvExtraDrivePurpose, PersistedGitRepoSource, PersistedTarRepoSource, PersistedLocalRepoSource, PersistedTarGzipUrlSource, PersistedNoopSource, PersistedMultiSourceEntry, PersistedMultiSource, PersistedExternalSnapshot, PersistedEnvVar, PersistedDevContainerConfig, IsoDevContainerMetadata, PersistedDriveDescriptor, PersistedFileDriveDescriptor, PersistedLazySquashfsDriveDescriptor, PersistedLazySnapshotSource, PersistedLazyCheckpointSource, IsoEnvExtraDriveConfig, IsoEnvBalloonConfig, IsoEnvConfig, DockerDevContainerPersistentState, DockerContainerPersistentState, RuntimeStatePersistentState, DaemonCommandHandlerPersistentState, NetworkInfo, WorkspaceConfig;
var init_persisted_dev_container_pb = __esm({
  "../packages/proto/dist/generated/anyrun/v1/persisted_dev_container_pb.js"() {
    "use strict";
    init_esm();
    init_common_pb();
    (function(IsoEnvExtraDrivePurpose2) {
      IsoEnvExtraDrivePurpose2[IsoEnvExtraDrivePurpose2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      IsoEnvExtraDrivePurpose2[IsoEnvExtraDrivePurpose2["CHECKPOINT_SCRATCH"] = 1] = "CHECKPOINT_SCRATCH";
    })(IsoEnvExtraDrivePurpose || (IsoEnvExtraDrivePurpose = {}));
    proto3.util.setEnumType(IsoEnvExtraDrivePurpose, "anyrun.v1.IsoEnvExtraDrivePurpose", [
      { no: 0, name: "ISO_ENV_EXTRA_DRIVE_PURPOSE_UNSPECIFIED" },
      { no: 1, name: "ISO_ENV_EXTRA_DRIVE_PURPOSE_CHECKPOINT_SCRATCH" }
    ]);
    PersistedGitRepoSource = class _PersistedGitRepoSource extends Message {
      constructor(data) {
        super();
        this.cacheUri = "";
        this.commitHash = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedGitRepoSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedGitRepoSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedGitRepoSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedGitRepoSource, a, b2);
      }
    };
    PersistedGitRepoSource.runtime = proto3;
    PersistedGitRepoSource.typeName = "anyrun.v1.PersistedGitRepoSource";
    PersistedGitRepoSource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cache_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "commit_hash",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    PersistedTarRepoSource = class _PersistedTarRepoSource extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedTarRepoSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedTarRepoSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedTarRepoSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedTarRepoSource, a, b2);
      }
    };
    PersistedTarRepoSource.runtime = proto3;
    PersistedTarRepoSource.typeName = "anyrun.v1.PersistedTarRepoSource";
    PersistedTarRepoSource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PersistedLocalRepoSource = class _PersistedLocalRepoSource extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedLocalRepoSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedLocalRepoSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedLocalRepoSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedLocalRepoSource, a, b2);
      }
    };
    PersistedLocalRepoSource.runtime = proto3;
    PersistedLocalRepoSource.typeName = "anyrun.v1.PersistedLocalRepoSource";
    PersistedLocalRepoSource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PersistedTarGzipUrlSource = class _PersistedTarGzipUrlSource extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedTarGzipUrlSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedTarGzipUrlSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedTarGzipUrlSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedTarGzipUrlSource, a, b2);
      }
    };
    PersistedTarGzipUrlSource.runtime = proto3;
    PersistedTarGzipUrlSource.typeName = "anyrun.v1.PersistedTarGzipUrlSource";
    PersistedTarGzipUrlSource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PersistedNoopSource = class _PersistedNoopSource extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedNoopSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedNoopSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedNoopSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedNoopSource, a, b2);
      }
    };
    PersistedNoopSource.runtime = proto3;
    PersistedNoopSource.typeName = "anyrun.v1.PersistedNoopSource";
    PersistedNoopSource.fields = proto3.util.newFieldList(() => []);
    PersistedMultiSourceEntry = class _PersistedMultiSourceEntry extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.source = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedMultiSourceEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedMultiSourceEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedMultiSourceEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedMultiSourceEntry, a, b2);
      }
    };
    PersistedMultiSourceEntry.runtime = proto3;
    PersistedMultiSourceEntry.typeName = "anyrun.v1.PersistedMultiSourceEntry";
    PersistedMultiSourceEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "git", kind: "message", T: PersistedGitRepoSource, oneof: "source" },
      { no: 3, name: "tar", kind: "message", T: PersistedTarRepoSource, oneof: "source" },
      { no: 4, name: "local", kind: "message", T: PersistedLocalRepoSource, oneof: "source" },
      { no: 5, name: "tar_gzip_url", kind: "message", T: PersistedTarGzipUrlSource, oneof: "source" },
      { no: 6, name: "noop", kind: "message", T: PersistedNoopSource, oneof: "source" }
    ]);
    PersistedMultiSource = class _PersistedMultiSource extends Message {
      constructor(data) {
        super();
        this.sources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedMultiSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedMultiSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedMultiSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedMultiSource, a, b2);
      }
    };
    PersistedMultiSource.runtime = proto3;
    PersistedMultiSource.typeName = "anyrun.v1.PersistedMultiSource";
    PersistedMultiSource.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "sources", kind: "message", T: PersistedMultiSourceEntry, repeated: true }
    ]);
    PersistedExternalSnapshot = class _PersistedExternalSnapshot extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedExternalSnapshot().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedExternalSnapshot().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedExternalSnapshot().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedExternalSnapshot, a, b2);
      }
    };
    PersistedExternalSnapshot.runtime = proto3;
    PersistedExternalSnapshot.typeName = "anyrun.v1.PersistedExternalSnapshot";
    PersistedExternalSnapshot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "cpu_baseline_id", kind: "scalar", T: 9, opt: true }
    ]);
    PersistedEnvVar = class _PersistedEnvVar extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedEnvVar().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedEnvVar().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedEnvVar().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedEnvVar, a, b2);
      }
    };
    PersistedEnvVar.runtime = proto3;
    PersistedEnvVar.typeName = "anyrun.v1.PersistedEnvVar";
    PersistedEnvVar.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PersistedDevContainerConfig = class _PersistedDevContainerConfig extends Message {
      constructor(data) {
        super();
        this.source = { case: void 0 };
        this.image = { case: void 0 };
        this.workspace = { case: void 0 };
        this.prepareCommands = [];
        this.installCommands = [];
        this.verifyCommands = [];
        this.startCommands = [];
        this.env = [];
        this.ports = [];
        this.shell = "";
        this.containerRuntime = ContainerRuntime.DOCKERD_UNSPECIFIED;
        this.firecrackerVersion = FirecrackerVersion.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedDevContainerConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedDevContainerConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedDevContainerConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedDevContainerConfig, a, b2);
      }
    };
    PersistedDevContainerConfig.runtime = proto3;
    PersistedDevContainerConfig.typeName = "anyrun.v1.PersistedDevContainerConfig";
    PersistedDevContainerConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "git", kind: "message", T: PersistedGitRepoSource, oneof: "source" },
      { no: 2, name: "tar", kind: "message", T: PersistedTarRepoSource, oneof: "source" },
      { no: 3, name: "local", kind: "message", T: PersistedLocalRepoSource, oneof: "source" },
      { no: 4, name: "tar_gzip_url", kind: "message", T: PersistedTarGzipUrlSource, oneof: "source" },
      { no: 18, name: "noop", kind: "message", T: PersistedNoopSource, oneof: "source" },
      { no: 23, name: "multi", kind: "message", T: PersistedMultiSource, oneof: "source" },
      { no: 5, name: "registry_reference", kind: "scalar", T: 9, oneof: "image" },
      { no: 6, name: "build", kind: "message", T: Build, oneof: "image" },
      { no: 7, name: "snapshot_id", kind: "scalar", T: 9, oneof: "image" },
      { no: 20, name: "external_snapshot", kind: "message", T: PersistedExternalSnapshot, oneof: "image" },
      { no: 21, name: "checkpoint_group_id", kind: "scalar", T: 9, oneof: "image" },
      { no: 24, name: "registry_reference_alias", kind: "enum", T: proto3.getEnumType(DevContainerConfig_RegistryReferenceAlias), oneof: "image" },
      { no: 8, name: "workspace_path", kind: "scalar", T: 9, oneof: "workspace" },
      { no: 9, name: "workdir_relative_path", kind: "scalar", T: 9, oneof: "workspace" },
      { no: 10, name: "prepare_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 11, name: "install_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 19, name: "verify_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 12, name: "start_commands", kind: "message", T: DevContainerExecCommand, repeated: true },
      { no: 13, name: "env", kind: "message", T: PersistedEnvVar, repeated: true },
      { no: 14, name: "ports", kind: "message", T: PortDefinition, repeated: true },
      {
        no: 15,
        name: "shell",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 16, name: "user", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "privileged", kind: "scalar", T: 8, opt: true },
      { no: 22, name: "build_container", kind: "scalar", T: 8, opt: true },
      { no: 25, name: "enable_checkpoint_scratch_drive", kind: "scalar", T: 8, opt: true },
      { no: 26, name: "blob_client_resilience_enabled", kind: "scalar", T: 8, opt: true },
      { no: 27, name: "container_runtime", kind: "enum", T: proto3.getEnumType(ContainerRuntime) },
      { no: 28, name: "firecracker_version", kind: "enum", T: proto3.getEnumType(FirecrackerVersion) },
      { no: 29, name: "enable_lazy_v3_squashfs_snapshot_load", kind: "scalar", T: 8, opt: true },
      { no: 30, name: "enable_lazy_v4_load", kind: "scalar", T: 8, opt: true }
    ]);
    IsoDevContainerMetadata = class _IsoDevContainerMetadata extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.driveDescriptors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsoDevContainerMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsoDevContainerMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsoDevContainerMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsoDevContainerMetadata, a, b2);
      }
    };
    IsoDevContainerMetadata.runtime = proto3;
    IsoDevContainerMetadata.typeName = "anyrun.v1.IsoDevContainerMetadata";
    IsoDevContainerMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "persistent_state", kind: "message", T: DockerDevContainerPersistentState },
      { no: 3, name: "env_config", kind: "message", T: IsoEnvConfig },
      { no: 4, name: "drive_descriptors", kind: "message", T: PersistedDriveDescriptor, repeated: true }
    ]);
    PersistedDriveDescriptor = class _PersistedDriveDescriptor extends Message {
      constructor(data) {
        super();
        this.descriptor = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedDriveDescriptor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedDriveDescriptor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedDriveDescriptor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedDriveDescriptor, a, b2);
      }
    };
    PersistedDriveDescriptor.runtime = proto3;
    PersistedDriveDescriptor.typeName = "anyrun.v1.PersistedDriveDescriptor";
    PersistedDriveDescriptor.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "file_v1", kind: "message", T: PersistedFileDriveDescriptor, oneof: "descriptor" },
      { no: 2, name: "lazy_squashfs_v1", kind: "message", T: PersistedLazySquashfsDriveDescriptor, oneof: "descriptor" }
    ]);
    PersistedFileDriveDescriptor = class _PersistedFileDriveDescriptor extends Message {
      constructor(data) {
        super();
        this.artifactReference = "";
        this.driveId = "";
        this.guestPath = "";
        this.isRootDevice = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedFileDriveDescriptor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedFileDriveDescriptor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedFileDriveDescriptor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedFileDriveDescriptor, a, b2);
      }
    };
    PersistedFileDriveDescriptor.runtime = proto3;
    PersistedFileDriveDescriptor.typeName = "anyrun.v1.PersistedFileDriveDescriptor";
    PersistedFileDriveDescriptor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "artifact_reference",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "drive_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "guest_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "is_root_device",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "size_mib", kind: "scalar", T: 13, opt: true }
    ]);
    PersistedLazySquashfsDriveDescriptor = class _PersistedLazySquashfsDriveDescriptor extends Message {
      constructor(data) {
        super();
        this.driveId = "";
        this.guestPath = "";
        this.source = { case: void 0 };
        this.chunkSize = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedLazySquashfsDriveDescriptor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedLazySquashfsDriveDescriptor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedLazySquashfsDriveDescriptor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedLazySquashfsDriveDescriptor, a, b2);
      }
    };
    PersistedLazySquashfsDriveDescriptor.runtime = proto3;
    PersistedLazySquashfsDriveDescriptor.typeName = "anyrun.v1.PersistedLazySquashfsDriveDescriptor";
    PersistedLazySquashfsDriveDescriptor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "drive_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "guest_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "snapshot", kind: "message", T: PersistedLazySnapshotSource, oneof: "source" },
      { no: 5, name: "checkpoint", kind: "message", T: PersistedLazyCheckpointSource, oneof: "source" },
      {
        no: 4,
        name: "chunk_size",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 6, name: "blob_storage_format", kind: "enum", T: proto3.getEnumType(BlobStorageFormat), opt: true },
      { no: 7, name: "v4_root_archive_options", kind: "message", T: V4RootArchiveOptions, opt: true }
    ]);
    PersistedLazySnapshotSource = class _PersistedLazySnapshotSource extends Message {
      constructor(data) {
        super();
        this.tenantId = "";
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedLazySnapshotSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedLazySnapshotSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedLazySnapshotSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedLazySnapshotSource, a, b2);
      }
    };
    PersistedLazySnapshotSource.runtime = proto3;
    PersistedLazySnapshotSource.typeName = "anyrun.v1.PersistedLazySnapshotSource";
    PersistedLazySnapshotSource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tenant_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PersistedLazyCheckpointSource = class _PersistedLazyCheckpointSource extends Message {
      constructor(data) {
        super();
        this.tenantId = "";
        this.checkpointId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistedLazyCheckpointSource().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistedLazyCheckpointSource().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistedLazyCheckpointSource().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistedLazyCheckpointSource, a, b2);
      }
    };
    PersistedLazyCheckpointSource.runtime = proto3;
    PersistedLazyCheckpointSource.typeName = "anyrun.v1.PersistedLazyCheckpointSource";
    PersistedLazyCheckpointSource.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tenant_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "checkpoint_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IsoEnvExtraDriveConfig = class _IsoEnvExtraDriveConfig extends Message {
      constructor(data) {
        super();
        this.purpose = IsoEnvExtraDrivePurpose.UNSPECIFIED;
        this.sizeMib = 0;
        this.driveId = "";
        this.guestDevice = "";
        this.guestMountPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsoEnvExtraDriveConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsoEnvExtraDriveConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsoEnvExtraDriveConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsoEnvExtraDriveConfig, a, b2);
      }
    };
    IsoEnvExtraDriveConfig.runtime = proto3;
    IsoEnvExtraDriveConfig.typeName = "anyrun.v1.IsoEnvExtraDriveConfig";
    IsoEnvExtraDriveConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "purpose", kind: "enum", T: proto3.getEnumType(IsoEnvExtraDrivePurpose) },
      {
        no: 3,
        name: "size_mib",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 4,
        name: "drive_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "guest_device",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "guest_mount_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    IsoEnvBalloonConfig = class _IsoEnvBalloonConfig extends Message {
      constructor(data) {
        super();
        this.amountMib = 0;
        this.deflateOnOom = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsoEnvBalloonConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsoEnvBalloonConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsoEnvBalloonConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsoEnvBalloonConfig, a, b2);
      }
    };
    IsoEnvBalloonConfig.runtime = proto3;
    IsoEnvBalloonConfig.typeName = "anyrun.v1.IsoEnvBalloonConfig";
    IsoEnvBalloonConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "amount_mib",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "deflate_on_oom",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "stats_polling_interval_s", kind: "scalar", T: 13, opt: true }
    ]);
    IsoEnvConfig = class _IsoEnvConfig extends Message {
      constructor(data) {
        super();
        this.vcpuCount = 0;
        this.memSizeMib = 0;
        this.extraDrives = [];
        this.firecrackerVersion = FirecrackerVersion.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _IsoEnvConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _IsoEnvConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _IsoEnvConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_IsoEnvConfig, a, b2);
      }
    };
    IsoEnvConfig.runtime = proto3;
    IsoEnvConfig.typeName = "anyrun.v1.IsoEnvConfig";
    IsoEnvConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "vcpu_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "mem_size_mib",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 3, name: "swap_size_mib", kind: "scalar", T: 13, opt: true },
      { no: 4, name: "rootfs_size_mib", kind: "scalar", T: 13, opt: true },
      { no: 5, name: "extra_drives", kind: "message", T: IsoEnvExtraDriveConfig, repeated: true },
      { no: 6, name: "balloon", kind: "message", T: IsoEnvBalloonConfig, opt: true },
      { no: 7, name: "firecracker_version", kind: "enum", T: proto3.getEnumType(FirecrackerVersion) }
    ]);
    DockerDevContainerPersistentState = class _DockerDevContainerPersistentState extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.shell = "";
        this.daemonPort = 0;
        this.v2Hydrated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerDevContainerPersistentState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerDevContainerPersistentState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerDevContainerPersistentState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerDevContainerPersistentState, a, b2);
      }
    };
    DockerDevContainerPersistentState.runtime = proto3;
    DockerDevContainerPersistentState.typeName = "anyrun.v1.DockerDevContainerPersistentState";
    DockerDevContainerPersistentState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "container", kind: "message", T: DockerContainerPersistentState },
      { no: 3, name: "runtime_state", kind: "message", T: RuntimeStatePersistentState },
      { no: 4, name: "image_metadata", kind: "message", T: ImageMetadata },
      { no: 5, name: "network_info", kind: "message", T: NetworkInfo },
      { no: 6, name: "user", kind: "scalar", T: 9, opt: true },
      {
        no: 7,
        name: "shell",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "daemon_port",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 9, name: "workspace", kind: "message", T: WorkspaceConfig },
      {
        no: 10,
        name: "v2_hydrated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 11, name: "pod_daemon_auth_token", kind: "scalar", T: 9, opt: true }
    ]);
    DockerContainerPersistentState = class _DockerContainerPersistentState extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.name = "";
        this.stopped = false;
        this.removed = false;
        this.leaked = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerContainerPersistentState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerContainerPersistentState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerContainerPersistentState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerContainerPersistentState, a, b2);
      }
    };
    DockerContainerPersistentState.runtime = proto3;
    DockerContainerPersistentState.typeName = "anyrun.v1.DockerContainerPersistentState";
    DockerContainerPersistentState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "stopped",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "removed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "leaked",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "post_pause_unpause_delay_ms", kind: "scalar", T: 4, opt: true },
      { no: 8, name: "isod_container_name", kind: "scalar", T: 9, opt: true }
    ]);
    RuntimeStatePersistentState = class _RuntimeStatePersistentState extends Message {
      constructor(data) {
        super();
        this.commandHandlers = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RuntimeStatePersistentState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RuntimeStatePersistentState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RuntimeStatePersistentState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RuntimeStatePersistentState, a, b2);
      }
    };
    RuntimeStatePersistentState.runtime = proto3;
    RuntimeStatePersistentState.typeName = "anyrun.v1.RuntimeStatePersistentState";
    RuntimeStatePersistentState.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "command_handlers", kind: "map", K: 9, V: { kind: "message", T: DaemonCommandHandlerPersistentState } }
    ]);
    DaemonCommandHandlerPersistentState = class _DaemonCommandHandlerPersistentState extends Message {
      constructor(data) {
        super();
        this.vpid = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DaemonCommandHandlerPersistentState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DaemonCommandHandlerPersistentState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DaemonCommandHandlerPersistentState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DaemonCommandHandlerPersistentState, a, b2);
      }
    };
    DaemonCommandHandlerPersistentState.runtime = proto3;
    DaemonCommandHandlerPersistentState.typeName = "anyrun.v1.DaemonCommandHandlerPersistentState";
    DaemonCommandHandlerPersistentState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "vpid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "last_event_id", kind: "scalar", T: 9, opt: true }
    ]);
    NetworkInfo = class _NetworkInfo extends Message {
      constructor(data) {
        super();
        this.ipAddress = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NetworkInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NetworkInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NetworkInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NetworkInfo, a, b2);
      }
    };
    NetworkInfo.runtime = proto3;
    NetworkInfo.typeName = "anyrun.v1.NetworkInfo";
    NetworkInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "ip_address",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WorkspaceConfig = class _WorkspaceConfig extends Message {
      constructor(data) {
        super();
        this.config = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorkspaceConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorkspaceConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorkspaceConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkspaceConfig, a, b2);
      }
    };
    WorkspaceConfig.runtime = proto3;
    WorkspaceConfig.typeName = "anyrun.v1.WorkspaceConfig";
    WorkspaceConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "absolute", kind: "scalar", T: 9, oneof: "config" },
      { no: 2, name: "workdir_relative", kind: "scalar", T: 9, oneof: "config" }
    ]);
  }
});

