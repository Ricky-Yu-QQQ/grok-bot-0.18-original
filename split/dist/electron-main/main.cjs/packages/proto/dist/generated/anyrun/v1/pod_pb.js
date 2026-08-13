// ../packages/proto/dist/generated/anyrun/v1/pod_pb.js
var PodStartCacheSource, PodCreatingPhase, GitCloneFailureCategory, ImagePullFailureCategory, PodPorts, PortState, PodStatus, PodMeshLink, Pod, PodCollection, PodUpdate, PodFilter, PodCreatingStatus, PodRunningStatus, PodFailedStatus, PodTerminatedStatus, PodFailureDetails, ContainerWaitFailure, InstallCommandFailure, DockerBuildFailure, GitCloneFailure, GitCheckoutFailure, ImagePullFailure, DaemonPod;
var init_pod_pb = __esm({
  "../packages/proto/dist/generated/anyrun/v1/pod_pb.js"() {
    "use strict";
    init_esm();
    init_common_pb();
    init_persisted_dev_container_pb();
    (function(PodStartCacheSource2) {
      PodStartCacheSource2[PodStartCacheSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PodStartCacheSource2[PodStartCacheSource2["NODE_LOCAL_FIRECRACKER_SNAPSHOT"] = 1] = "NODE_LOCAL_FIRECRACKER_SNAPSHOT";
      PodStartCacheSource2[PodStartCacheSource2["REMOTE_ROOTAR_CHECKPOINT"] = 2] = "REMOTE_ROOTAR_CHECKPOINT";
    })(PodStartCacheSource || (PodStartCacheSource = {}));
    proto3.util.setEnumType(PodStartCacheSource, "anyrun.v1.PodStartCacheSource", [
      { no: 0, name: "POD_START_CACHE_SOURCE_UNSPECIFIED" },
      { no: 1, name: "POD_START_CACHE_SOURCE_NODE_LOCAL_FIRECRACKER_SNAPSHOT" },
      { no: 2, name: "POD_START_CACHE_SOURCE_REMOTE_ROOTAR_CHECKPOINT" }
    ]);
    (function(PodCreatingPhase2) {
      PodCreatingPhase2[PodCreatingPhase2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PodCreatingPhase2[PodCreatingPhase2["CLONE"] = 1] = "CLONE";
      PodCreatingPhase2[PodCreatingPhase2["BUILD"] = 2] = "BUILD";
      PodCreatingPhase2[PodCreatingPhase2["POST_CREATE"] = 3] = "POST_CREATE";
      PodCreatingPhase2[PodCreatingPhase2["UPDATE_CONTENT"] = 4] = "UPDATE_CONTENT";
      PodCreatingPhase2[PodCreatingPhase2["POST_START"] = 5] = "POST_START";
      PodCreatingPhase2[PodCreatingPhase2["QUEUED"] = 6] = "QUEUED";
    })(PodCreatingPhase || (PodCreatingPhase = {}));
    proto3.util.setEnumType(PodCreatingPhase, "anyrun.v1.PodCreatingPhase", [
      { no: 0, name: "POD_CREATING_PHASE_UNSPECIFIED" },
      { no: 1, name: "POD_CREATING_PHASE_CLONE" },
      { no: 2, name: "POD_CREATING_PHASE_BUILD" },
      { no: 3, name: "POD_CREATING_PHASE_POST_CREATE" },
      { no: 4, name: "POD_CREATING_PHASE_UPDATE_CONTENT" },
      { no: 5, name: "POD_CREATING_PHASE_POST_START" },
      { no: 6, name: "POD_CREATING_PHASE_QUEUED" }
    ]);
    (function(GitCloneFailureCategory2) {
      GitCloneFailureCategory2[GitCloneFailureCategory2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GitCloneFailureCategory2[GitCloneFailureCategory2["IP_ALLOW_LIST"] = 1] = "IP_ALLOW_LIST";
      GitCloneFailureCategory2[GitCloneFailureCategory2["INVALID_CREDENTIALS"] = 2] = "INVALID_CREDENTIALS";
      GitCloneFailureCategory2[GitCloneFailureCategory2["SSO_REDIRECT"] = 3] = "SSO_REDIRECT";
      GitCloneFailureCategory2[GitCloneFailureCategory2["PROXY_CONNECT"] = 4] = "PROXY_CONNECT";
      GitCloneFailureCategory2[GitCloneFailureCategory2["CONNECTION_RESET"] = 5] = "CONNECTION_RESET";
      GitCloneFailureCategory2[GitCloneFailureCategory2["TRANSPORT_INTERRUPTED"] = 6] = "TRANSPORT_INTERRUPTED";
      GitCloneFailureCategory2[GitCloneFailureCategory2["REMOTE_FORBIDDEN"] = 7] = "REMOTE_FORBIDDEN";
      GitCloneFailureCategory2[GitCloneFailureCategory2["UPSTREAM_BAD_GATEWAY"] = 8] = "UPSTREAM_BAD_GATEWAY";
    })(GitCloneFailureCategory || (GitCloneFailureCategory = {}));
    proto3.util.setEnumType(GitCloneFailureCategory, "anyrun.v1.GitCloneFailureCategory", [
      { no: 0, name: "GIT_CLONE_FAILURE_CATEGORY_UNSPECIFIED" },
      { no: 1, name: "GIT_CLONE_FAILURE_CATEGORY_IP_ALLOW_LIST" },
      { no: 2, name: "GIT_CLONE_FAILURE_CATEGORY_INVALID_CREDENTIALS" },
      { no: 3, name: "GIT_CLONE_FAILURE_CATEGORY_SSO_REDIRECT" },
      { no: 4, name: "GIT_CLONE_FAILURE_CATEGORY_PROXY_CONNECT" },
      { no: 5, name: "GIT_CLONE_FAILURE_CATEGORY_CONNECTION_RESET" },
      { no: 6, name: "GIT_CLONE_FAILURE_CATEGORY_TRANSPORT_INTERRUPTED" },
      { no: 7, name: "GIT_CLONE_FAILURE_CATEGORY_REMOTE_FORBIDDEN" },
      { no: 8, name: "GIT_CLONE_FAILURE_CATEGORY_UPSTREAM_BAD_GATEWAY" }
    ]);
    (function(ImagePullFailureCategory2) {
      ImagePullFailureCategory2[ImagePullFailureCategory2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ImagePullFailureCategory2[ImagePullFailureCategory2["DENIED"] = 1] = "DENIED";
      ImagePullFailureCategory2[ImagePullFailureCategory2["UNAUTHORIZED"] = 2] = "UNAUTHORIZED";
      ImagePullFailureCategory2[ImagePullFailureCategory2["NOT_FOUND"] = 3] = "NOT_FOUND";
      ImagePullFailureCategory2[ImagePullFailureCategory2["RATE_LIMITED"] = 4] = "RATE_LIMITED";
      ImagePullFailureCategory2[ImagePullFailureCategory2["UPSTREAM"] = 5] = "UPSTREAM";
    })(ImagePullFailureCategory || (ImagePullFailureCategory = {}));
    proto3.util.setEnumType(ImagePullFailureCategory, "anyrun.v1.ImagePullFailureCategory", [
      { no: 0, name: "IMAGE_PULL_FAILURE_CATEGORY_UNSPECIFIED" },
      { no: 1, name: "IMAGE_PULL_FAILURE_CATEGORY_DENIED" },
      { no: 2, name: "IMAGE_PULL_FAILURE_CATEGORY_UNAUTHORIZED" },
      { no: 3, name: "IMAGE_PULL_FAILURE_CATEGORY_NOT_FOUND" },
      { no: 4, name: "IMAGE_PULL_FAILURE_CATEGORY_RATE_LIMITED" },
      { no: 5, name: "IMAGE_PULL_FAILURE_CATEGORY_UPSTREAM" }
    ]);
    PodPorts = class _PodPorts extends Message {
      constructor(data) {
        super();
        this.ports = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodPorts().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodPorts().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodPorts().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodPorts, a, b2);
      }
    };
    PodPorts.runtime = proto3;
    PodPorts.typeName = "anyrun.v1.PodPorts";
    PodPorts.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "ports", kind: "message", T: PortDefinition, repeated: true },
      { no: 2, name: "default_port_config", kind: "message", T: DefaultPortConfig, opt: true }
    ]);
    PortState = class _PortState extends Message {
      constructor(data) {
        super();
        this.portName = "";
        this.containerPort = 0;
        this.hostPort = 0;
        this.visibility = { case: void 0 };
        this.authentication = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PortState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PortState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PortState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PortState, a, b2);
      }
    };
    PortState.runtime = proto3;
    PortState.typeName = "anyrun.v1.PortState";
    PortState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "port_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "container_port",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "host_port",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 4, name: "public", kind: "message", T: Empty, oneof: "visibility" },
      { no: 5, name: "private", kind: "message", T: Empty, oneof: "visibility" },
      { no: 6, name: "open", kind: "message", T: Empty, oneof: "authentication" },
      { no: 7, name: "token", kind: "message", T: Empty, oneof: "authentication" }
    ]);
    PodStatus = class _PodStatus extends Message {
      constructor(data) {
        super();
        this.status = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodStatus, a, b2);
      }
    };
    PodStatus.runtime = proto3;
    PodStatus.typeName = "anyrun.v1.PodStatus";
    PodStatus.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "creating", kind: "message", T: PodCreatingStatus, oneof: "status" },
      { no: 2, name: "running", kind: "message", T: PodRunningStatus, oneof: "status" },
      { no: 3, name: "failed", kind: "message", T: PodFailedStatus, oneof: "status" },
      { no: 4, name: "terminated", kind: "message", T: PodTerminatedStatus, oneof: "status" }
    ]);
    PodMeshLink = class _PodMeshLink extends Message {
      constructor(data) {
        super();
        this.targetPodId = "";
        this.virtualIp = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodMeshLink().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodMeshLink().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodMeshLink().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodMeshLink, a, b2);
      }
    };
    PodMeshLink.runtime = proto3;
    PodMeshLink.typeName = "anyrun.v1.PodMeshLink";
    PodMeshLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "target_pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "virtual_ip",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    Pod = class _Pod extends Message {
      constructor(data) {
        super();
        this.tenantId = "";
        this.podId = "";
        this.resourceVersion = 0;
        this.name = "";
        this.labels = {};
        this.creationTimestamp = protoInt64.zero;
        this.workload = "";
        this.nodeId = "";
        this.networkToken = "";
        this.lowCardinalityLabels = [];
        this.checkpointGroupIds = [];
        this.meshLinks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _Pod().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _Pod().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _Pod().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_Pod, a, b2);
      }
    };
    Pod.runtime = proto3;
    Pod.typeName = "anyrun.v1.Pod";
    Pod.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tenant_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "resource_version",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 10,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 11, name: "labels", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      {
        no: 12,
        name: "creation_timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 13, name: "deletion_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 14, name: "hibernation_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 4, name: "resource_requests", kind: "message", T: ResourceRequests },
      { no: 20, name: "hibernated_resource_requests", kind: "message", T: ResourceRequests },
      { no: 17, name: "resource_limits", kind: "message", T: ResourceLimits, opt: true },
      { no: 18, name: "cache", kind: "scalar", T: 8, opt: true },
      { no: 19, name: "cache_tag", kind: "scalar", T: 9, opt: true },
      {
        no: 21,
        name: "workload",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "node_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 15, name: "hibernated", kind: "scalar", T: 8, opt: true },
      {
        no: 7,
        name: "network_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "status", kind: "message", T: PodStatus },
      { no: 6, name: "ports", kind: "message", T: PodPorts },
      { no: 22, name: "internal_proxy_port", kind: "scalar", T: 13, opt: true },
      { no: 16, name: "config", kind: "message", T: PersistedDevContainerConfig, opt: true },
      { no: 23, name: "modified_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 24, name: "pod_awake_since", kind: "scalar", T: 4, opt: true },
      { no: 25, name: "low_cardinality_labels", kind: "scalar", T: 9, repeated: true },
      { no: 26, name: "checkpoint_group_ids", kind: "scalar", T: 9, repeated: true },
      { no: 27, name: "started_from_checkpoint_group_id", kind: "scalar", T: 9, opt: true },
      { no: 30, name: "started_from_checkpoint_id", kind: "scalar", T: 9, opt: true },
      { no: 28, name: "started_from_cache_source", kind: "enum", T: proto3.getEnumType(PodStartCacheSource), opt: true },
      { no: 29, name: "started_from_checkpoint_creation_timestamp", kind: "scalar", T: 4, opt: true },
      { no: 31, name: "anti_affinity_tags", kind: "message", T: AntiAffinityTags, opt: true },
      { no: 32, name: "collect_metrics", kind: "scalar", T: 8, opt: true },
      { no: 34, name: "mesh_links", kind: "message", T: PodMeshLink, repeated: true }
    ]);
    PodCollection = class _PodCollection extends Message {
      constructor(data) {
        super();
        this.items = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodCollection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodCollection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodCollection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodCollection, a, b2);
      }
    };
    PodCollection.runtime = proto3;
    PodCollection.typeName = "anyrun.v1.PodCollection";
    PodCollection.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "items", kind: "message", T: Pod, repeated: true },
      { no: 2, name: "next_cursor", kind: "scalar", T: 9, opt: true }
    ]);
    PodUpdate = class _PodUpdate extends Message {
      constructor(data) {
        super();
        this.update = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodUpdate, a, b2);
      }
    };
    PodUpdate.runtime = proto3;
    PodUpdate.typeName = "anyrun.v1.PodUpdate";
    PodUpdate.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "event_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "initial", kind: "message", T: PodCollection, oneof: "update" },
      { no: 3, name: "added", kind: "message", T: Pod, oneof: "update" },
      { no: 4, name: "updated", kind: "message", T: Pod, oneof: "update" },
      { no: 5, name: "removed", kind: "message", T: Pod, oneof: "update" }
    ]);
    PodFilter = class _PodFilter extends Message {
      constructor(data) {
        super();
        this.labels = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodFilter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodFilter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodFilter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodFilter, a, b2);
      }
    };
    PodFilter.runtime = proto3;
    PodFilter.typeName = "anyrun.v1.PodFilter";
    PodFilter.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pod_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "labels", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } }
    ]);
    PodCreatingStatus = class _PodCreatingStatus extends Message {
      constructor(data) {
        super();
        this.phase = PodCreatingPhase.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodCreatingStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodCreatingStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodCreatingStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodCreatingStatus, a, b2);
      }
    };
    PodCreatingStatus.runtime = proto3;
    PodCreatingStatus.typeName = "anyrun.v1.PodCreatingStatus";
    PodCreatingStatus.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "phase", kind: "enum", T: proto3.getEnumType(PodCreatingPhase) }
    ]);
    PodRunningStatus = class _PodRunningStatus extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodRunningStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodRunningStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodRunningStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodRunningStatus, a, b2);
      }
    };
    PodRunningStatus.runtime = proto3;
    PodRunningStatus.typeName = "anyrun.v1.PodRunningStatus";
    PodRunningStatus.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "missed_heartbeat_deadline", kind: "scalar", T: 4, opt: true }
    ]);
    PodFailedStatus = class _PodFailedStatus extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodFailedStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodFailedStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodFailedStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodFailedStatus, a, b2);
      }
    };
    PodFailedStatus.runtime = proto3;
    PodFailedStatus.typeName = "anyrun.v1.PodFailedStatus";
    PodFailedStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "failure_details", kind: "message", T: PodFailureDetails, opt: true }
    ]);
    PodTerminatedStatus = class _PodTerminatedStatus extends Message {
      constructor(data) {
        super();
        this.reason = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodTerminatedStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodTerminatedStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodTerminatedStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodTerminatedStatus, a, b2);
      }
    };
    PodTerminatedStatus.runtime = proto3;
    PodTerminatedStatus.typeName = "anyrun.v1.PodTerminatedStatus";
    PodTerminatedStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "reason",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "exit_code", kind: "scalar", T: 13, opt: true }
    ]);
    PodFailureDetails = class _PodFailureDetails extends Message {
      constructor(data) {
        super();
        this.details = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodFailureDetails().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodFailureDetails().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodFailureDetails().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodFailureDetails, a, b2);
      }
    };
    PodFailureDetails.runtime = proto3;
    PodFailureDetails.typeName = "anyrun.v1.PodFailureDetails";
    PodFailureDetails.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "install_command_failure", kind: "message", T: InstallCommandFailure, oneof: "details" },
      { no: 2, name: "docker_build_failure", kind: "message", T: DockerBuildFailure, oneof: "details" },
      { no: 3, name: "git_clone_failure", kind: "message", T: GitCloneFailure, oneof: "details" },
      { no: 4, name: "git_checkout_failure", kind: "message", T: GitCheckoutFailure, oneof: "details" },
      { no: 5, name: "container_wait_failure", kind: "message", T: ContainerWaitFailure, oneof: "details" },
      { no: 6, name: "image_pull_failure", kind: "message", T: ImagePullFailure, oneof: "details" }
    ]);
    ContainerWaitFailure = class _ContainerWaitFailure extends Message {
      constructor(data) {
        super();
        this.exitCode = protoInt64.zero;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerWaitFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerWaitFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerWaitFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerWaitFailure, a, b2);
      }
    };
    ContainerWaitFailure.runtime = proto3;
    ContainerWaitFailure.typeName = "anyrun.v1.ContainerWaitFailure";
    ContainerWaitFailure.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InstallCommandFailure = class _InstallCommandFailure extends Message {
      constructor(data) {
        super();
        this.isSystem = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InstallCommandFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InstallCommandFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InstallCommandFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallCommandFailure, a, b2);
      }
    };
    InstallCommandFailure.runtime = proto3;
    InstallCommandFailure.typeName = "anyrun.v1.InstallCommandFailure";
    InstallCommandFailure.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_system",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DockerBuildFailure = class _DockerBuildFailure extends Message {
      constructor(data) {
        super();
        this.exitCode = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DockerBuildFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DockerBuildFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DockerBuildFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DockerBuildFailure, a, b2);
      }
    };
    DockerBuildFailure.runtime = proto3;
    DockerBuildFailure.typeName = "anyrun.v1.DockerBuildFailure";
    DockerBuildFailure.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    GitCloneFailure = class _GitCloneFailure extends Message {
      constructor(data) {
        super();
        this.exitCode = protoInt64.zero;
        this.category = GitCloneFailureCategory.UNSPECIFIED;
        this.retryable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitCloneFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitCloneFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitCloneFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitCloneFailure, a, b2);
      }
    };
    GitCloneFailure.runtime = proto3;
    GitCloneFailure.typeName = "anyrun.v1.GitCloneFailure";
    GitCloneFailure.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "category", kind: "enum", T: proto3.getEnumType(GitCloneFailureCategory) },
      {
        no: 3,
        name: "retryable",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "remote_host", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "http_status", kind: "scalar", T: 5, opt: true }
    ]);
    GitCheckoutFailure = class _GitCheckoutFailure extends Message {
      constructor(data) {
        super();
        this.exitCode = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitCheckoutFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitCheckoutFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitCheckoutFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitCheckoutFailure, a, b2);
      }
    };
    GitCheckoutFailure.runtime = proto3;
    GitCheckoutFailure.typeName = "anyrun.v1.GitCheckoutFailure";
    GitCheckoutFailure.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ImagePullFailure = class _ImagePullFailure extends Message {
      constructor(data) {
        super();
        this.category = ImagePullFailureCategory.UNSPECIFIED;
        this.retryable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImagePullFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImagePullFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImagePullFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImagePullFailure, a, b2);
      }
    };
    ImagePullFailure.runtime = proto3;
    ImagePullFailure.typeName = "anyrun.v1.ImagePullFailure";
    ImagePullFailure.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "category", kind: "enum", T: proto3.getEnumType(ImagePullFailureCategory) },
      {
        no: 2,
        name: "retryable",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "http_status", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "repository", kind: "scalar", T: 9, opt: true }
    ]);
    DaemonPod = class _DaemonPod extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DaemonPod().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DaemonPod().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DaemonPod().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DaemonPod, a, b2);
      }
    };
    DaemonPod.runtime = proto3;
    DaemonPod.typeName = "anyrun.v1.DaemonPod";
    DaemonPod.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "status", kind: "message", T: PodStatus },
      { no: 3, name: "internal_proxy_port", kind: "scalar", T: 13, opt: true },
      { no: 4, name: "default_port_config", kind: "message", T: DefaultPortConfig, opt: true },
      { no: 5, name: "started_from_checkpoint_group_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "started_from_checkpoint_id", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "started_from_cache_source", kind: "enum", T: proto3.getEnumType(PodStartCacheSource), opt: true },
      { no: 7, name: "started_from_checkpoint_creation_timestamp", kind: "scalar", T: 4, opt: true }
    ]);
  }
});

