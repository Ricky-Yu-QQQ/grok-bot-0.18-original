// ../packages/proto/dist/generated/anyrun/v1/pod_event_pb.js
var PrivateWorkerWaitReason, ClonePurpose, PodIdentity, PodEvent, LifecycleProcessRestarted, LifecycleProcessExited, SpanStarted, SpanEnded, WaitingForWorkerStatus, HydrationProgress, PodErrorEvent, FeatureOutput, FeatureExitCode, BuildStepStarted, BuildStatusLine, InternalBuildMessage, ImagePullStarted, ImagePullLayerUpdate, ProgressDetail, ImagePullStatusUpdate, ImagePullCompleted, InstallCommand, CloneStarted, CloneCompleted;
var init_pod_event_pb = __esm({
  "../packages/proto/dist/generated/anyrun/v1/pod_event_pb.js"() {
    "use strict";
    init_esm();
    init_pod_daemon_pb();
    (function(PrivateWorkerWaitReason2) {
      PrivateWorkerWaitReason2[PrivateWorkerWaitReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrivateWorkerWaitReason2[PrivateWorkerWaitReason2["NO_CONNECTED_WORKERS"] = 1] = "NO_CONNECTED_WORKERS";
      PrivateWorkerWaitReason2[PrivateWorkerWaitReason2["LABEL_MISMATCH"] = 2] = "LABEL_MISMATCH";
      PrivateWorkerWaitReason2[PrivateWorkerWaitReason2["OWNER_FILTERED"] = 3] = "OWNER_FILTERED";
      PrivateWorkerWaitReason2[PrivateWorkerWaitReason2["SHARED_ASSIGNMENT_FILTERED"] = 4] = "SHARED_ASSIGNMENT_FILTERED";
      PrivateWorkerWaitReason2[PrivateWorkerWaitReason2["ALL_BUSY"] = 5] = "ALL_BUSY";
    })(PrivateWorkerWaitReason || (PrivateWorkerWaitReason = {}));
    proto3.util.setEnumType(PrivateWorkerWaitReason, "anyrun.v1.PrivateWorkerWaitReason", [
      { no: 0, name: "PRIVATE_WORKER_WAIT_REASON_UNSPECIFIED" },
      { no: 1, name: "PRIVATE_WORKER_WAIT_REASON_NO_CONNECTED_WORKERS" },
      { no: 2, name: "PRIVATE_WORKER_WAIT_REASON_LABEL_MISMATCH" },
      { no: 3, name: "PRIVATE_WORKER_WAIT_REASON_OWNER_FILTERED" },
      { no: 4, name: "PRIVATE_WORKER_WAIT_REASON_SHARED_ASSIGNMENT_FILTERED" },
      { no: 5, name: "PRIVATE_WORKER_WAIT_REASON_ALL_BUSY" }
    ]);
    (function(ClonePurpose2) {
      ClonePurpose2[ClonePurpose2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ClonePurpose2[ClonePurpose2["DOCKER_BUILD"] = 1] = "DOCKER_BUILD";
      ClonePurpose2[ClonePurpose2["WORKSPACE_SETUP"] = 2] = "WORKSPACE_SETUP";
    })(ClonePurpose || (ClonePurpose = {}));
    proto3.util.setEnumType(ClonePurpose, "anyrun.v1.ClonePurpose", [
      { no: 0, name: "CLONE_PURPOSE_UNSPECIFIED" },
      { no: 1, name: "CLONE_PURPOSE_DOCKER_BUILD" },
      { no: 2, name: "CLONE_PURPOSE_WORKSPACE_SETUP" }
    ]);
    PodIdentity = class _PodIdentity extends Message {
      constructor(data) {
        super();
        this.tenantId = "";
        this.podId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodIdentity().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodIdentity().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodIdentity().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodIdentity, a, b2);
      }
    };
    PodIdentity.runtime = proto3;
    PodIdentity.typeName = "anyrun.v1.PodIdentity";
    PodIdentity.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    PodEvent = class _PodEvent extends Message {
      constructor(data) {
        super();
        this.creationTimestamp = protoInt64.zero;
        this.payload = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodEvent, a, b2);
      }
    };
    PodEvent.runtime = proto3;
    PodEvent.typeName = "anyrun.v1.PodEvent";
    PodEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 49,
        name: "creation_timestamp",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 26, name: "error", kind: "message", T: PodErrorEvent, oneof: "payload" },
      { no: 1, name: "debug_event", kind: "scalar", T: 9, oneof: "payload" },
      { no: 43, name: "hydration_started", kind: "message", T: Empty, oneof: "payload" },
      { no: 44, name: "hydration_progress", kind: "message", T: HydrationProgress, oneof: "payload" },
      { no: 45, name: "hydration_completed", kind: "message", T: Empty, oneof: "payload" },
      { no: 31, name: "clone_started", kind: "message", T: Empty, oneof: "payload" },
      { no: 32, name: "clone_completed", kind: "message", T: Empty, oneof: "payload" },
      { no: 51, name: "clone_started_v2", kind: "message", T: CloneStarted, oneof: "payload" },
      { no: 52, name: "clone_completed_v2", kind: "message", T: CloneCompleted, oneof: "payload" },
      { no: 33, name: "checkout_started", kind: "message", T: Empty, oneof: "payload" },
      { no: 34, name: "checkout_completed", kind: "message", T: Empty, oneof: "payload" },
      { no: 2, name: "build_started", kind: "scalar", T: 9, oneof: "payload" },
      { no: 3, name: "build_status_message", kind: "scalar", T: 9, oneof: "payload" },
      { no: 27, name: "build_step_started", kind: "message", T: BuildStepStarted, oneof: "payload" },
      { no: 28, name: "build_status_line", kind: "message", T: BuildStatusLine, oneof: "payload" },
      { no: 29, name: "internal_build_message", kind: "message", T: InternalBuildMessage, oneof: "payload" },
      { no: 30, name: "build_exit_code", kind: "scalar", T: 5, oneof: "payload" },
      { no: 14, name: "prepare_stdout", kind: "scalar", T: 9, oneof: "payload" },
      { no: 15, name: "prepare_stderr", kind: "scalar", T: 9, oneof: "payload" },
      { no: 16, name: "prepare_exit_code", kind: "scalar", T: 3, oneof: "payload" },
      { no: 50, name: "install_command", kind: "message", T: InstallCommand, oneof: "payload" },
      { no: 17, name: "install_stdout", kind: "scalar", T: 9, oneof: "payload" },
      { no: 18, name: "install_stderr", kind: "scalar", T: 9, oneof: "payload" },
      { no: 19, name: "install_exit_code", kind: "scalar", T: 3, oneof: "payload" },
      { no: 46, name: "verify_stdout", kind: "scalar", T: 9, oneof: "payload" },
      { no: 47, name: "verify_stderr", kind: "scalar", T: 9, oneof: "payload" },
      { no: 48, name: "verify_exit_code", kind: "scalar", T: 3, oneof: "payload" },
      { no: 6, name: "start_stdout", kind: "scalar", T: 9, oneof: "payload" },
      { no: 7, name: "start_stderr", kind: "scalar", T: 9, oneof: "payload" },
      { no: 8, name: "start_exit_code", kind: "scalar", T: 3, oneof: "payload" },
      { no: 20, name: "extension_install_stdout", kind: "message", T: FeatureOutput, oneof: "payload" },
      { no: 21, name: "extension_install_stderr", kind: "message", T: FeatureOutput, oneof: "payload" },
      { no: 22, name: "extension_install_exit_code", kind: "message", T: FeatureExitCode, oneof: "payload" },
      { no: 35, name: "snapshot_started", kind: "message", T: Empty, oneof: "payload" },
      { no: 36, name: "snapshot_completed", kind: "message", T: Empty, oneof: "payload" },
      { no: 9, name: "creation_completed", kind: "message", T: Empty, oneof: "payload" },
      { no: 10, name: "post_start_stdout", kind: "scalar", T: 9, oneof: "payload" },
      { no: 11, name: "post_start_stderr", kind: "scalar", T: 9, oneof: "payload" },
      { no: 12, name: "post_start_exit_code", kind: "scalar", T: 3, oneof: "payload" },
      { no: 23, name: "extension_start_stdout", kind: "message", T: FeatureOutput, oneof: "payload" },
      { no: 24, name: "extension_start_stderr", kind: "message", T: FeatureOutput, oneof: "payload" },
      { no: 25, name: "extension_start_exit_code", kind: "message", T: FeatureExitCode, oneof: "payload" },
      { no: 13, name: "startup_completed", kind: "message", T: Empty, oneof: "payload" },
      { no: 37, name: "image_pull_started", kind: "message", T: ImagePullStarted, oneof: "payload" },
      { no: 38, name: "image_pull_layer_update", kind: "message", T: ImagePullLayerUpdate, oneof: "payload" },
      { no: 39, name: "image_pull_status_update", kind: "message", T: ImagePullStatusUpdate, oneof: "payload" },
      { no: 40, name: "image_pull_completed", kind: "message", T: ImagePullCompleted, oneof: "payload" },
      { no: 41, name: "blocked_repo_state", kind: "message", T: PodIdentity, oneof: "payload" },
      { no: 42, name: "acquired_repo_state", kind: "message", T: Empty, oneof: "payload" },
      { no: 53, name: "private_worker_ready", kind: "message", T: Empty, oneof: "payload" },
      { no: 54, name: "waiting_for_worker", kind: "message", T: WaitingForWorkerStatus, oneof: "payload" },
      { no: 55, name: "span_started", kind: "message", T: SpanStarted, oneof: "payload" },
      { no: 56, name: "span_ended", kind: "message", T: SpanEnded, oneof: "payload" },
      { no: 57, name: "lifecycle_process_restarted", kind: "message", T: LifecycleProcessRestarted, oneof: "payload" },
      { no: 58, name: "lifecycle_process_exited", kind: "message", T: LifecycleProcessExited, oneof: "payload" }
    ]);
    LifecycleProcessRestarted = class _LifecycleProcessRestarted extends Message {
      constructor(data) {
        super();
        this.attempt = 0;
        this.previousExitCode = 0;
        this.reason = RestartReason.UNSPECIFIED;
        this.commandName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LifecycleProcessRestarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LifecycleProcessRestarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LifecycleProcessRestarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LifecycleProcessRestarted, a, b2);
      }
    };
    LifecycleProcessRestarted.runtime = proto3;
    LifecycleProcessRestarted.typeName = "anyrun.v1.LifecycleProcessRestarted";
    LifecycleProcessRestarted.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "attempt",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "previous_exit_code",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "reason", kind: "enum", T: proto3.getEnumType(RestartReason) },
      {
        no: 4,
        name: "command_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LifecycleProcessExited = class _LifecycleProcessExited extends Message {
      constructor(data) {
        super();
        this.exitCode = 0;
        this.commandName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LifecycleProcessExited().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LifecycleProcessExited().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LifecycleProcessExited().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LifecycleProcessExited, a, b2);
      }
    };
    LifecycleProcessExited.runtime = proto3;
    LifecycleProcessExited.typeName = "anyrun.v1.LifecycleProcessExited";
    LifecycleProcessExited.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "command_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SpanStarted = class _SpanStarted extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanStarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanStarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanStarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanStarted, a, b2);
      }
    };
    SpanStarted.runtime = proto3;
    SpanStarted.typeName = "anyrun.v1.SpanStarted";
    SpanStarted.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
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
      { no: 3, name: "parent_span_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "href", kind: "scalar", T: 9, opt: true }
    ]);
    SpanEnded = class _SpanEnded extends Message {
      constructor(data) {
        super();
        this.spanId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SpanEnded().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SpanEnded().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SpanEnded().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SpanEnded, a, b2);
      }
    };
    SpanEnded.runtime = proto3;
    SpanEnded.typeName = "anyrun.v1.SpanEnded";
    SpanEnded.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "span_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WaitingForWorkerStatus = class _WaitingForWorkerStatus extends Message {
      constructor(data) {
        super();
        this.retryCount = 0;
        this.maxRetries = 0;
        this.waitReason = PrivateWorkerWaitReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WaitingForWorkerStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WaitingForWorkerStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WaitingForWorkerStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WaitingForWorkerStatus, a, b2);
      }
    };
    WaitingForWorkerStatus.runtime = proto3;
    WaitingForWorkerStatus.typeName = "anyrun.v1.WaitingForWorkerStatus";
    WaitingForWorkerStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "retry_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "max_retries",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "wait_reason", kind: "enum", T: proto3.getEnumType(PrivateWorkerWaitReason) }
    ]);
    HydrationProgress = class _HydrationProgress extends Message {
      constructor(data) {
        super();
        this.transferred = protoInt64.zero;
        this.total = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HydrationProgress().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HydrationProgress().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HydrationProgress().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HydrationProgress, a, b2);
      }
    };
    HydrationProgress.runtime = proto3;
    HydrationProgress.typeName = "anyrun.v1.HydrationProgress";
    HydrationProgress.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "transferred",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "total",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    PodErrorEvent = class _PodErrorEvent extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodErrorEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodErrorEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodErrorEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodErrorEvent, a, b2);
      }
    };
    PodErrorEvent.runtime = proto3;
    PodErrorEvent.typeName = "anyrun.v1.PodErrorEvent";
    PodErrorEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FeatureOutput = class _FeatureOutput extends Message {
      constructor(data) {
        super();
        this.featureId = "";
        this.output = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FeatureOutput().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FeatureOutput().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FeatureOutput().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FeatureOutput, a, b2);
      }
    };
    FeatureOutput.runtime = proto3;
    FeatureOutput.typeName = "anyrun.v1.FeatureOutput";
    FeatureOutput.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "feature_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "output",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FeatureExitCode = class _FeatureExitCode extends Message {
      constructor(data) {
        super();
        this.featureId = "";
        this.exitCode = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FeatureExitCode().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FeatureExitCode().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FeatureExitCode().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FeatureExitCode, a, b2);
      }
    };
    FeatureExitCode.runtime = proto3;
    FeatureExitCode.typeName = "anyrun.v1.FeatureExitCode";
    FeatureExitCode.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "feature_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "exit_code",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    BuildStepStarted = class _BuildStepStarted extends Message {
      constructor(data) {
        super();
        this.streamId = 0;
        this.step = 0;
        this.totalSteps = 0;
        this.command = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BuildStepStarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BuildStepStarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BuildStepStarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuildStepStarted, a, b2);
      }
    };
    BuildStepStarted.runtime = proto3;
    BuildStepStarted.typeName = "anyrun.v1.BuildStepStarted";
    BuildStepStarted.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "step",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "total_steps",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 4,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BuildStatusLine = class _BuildStatusLine extends Message {
      constructor(data) {
        super();
        this.streamId = 0;
        this.timestamp = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BuildStatusLine().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BuildStatusLine().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BuildStatusLine().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BuildStatusLine, a, b2);
      }
    };
    BuildStatusLine.runtime = proto3;
    BuildStatusLine.typeName = "anyrun.v1.BuildStatusLine";
    BuildStatusLine.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "timestamp",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InternalBuildMessage = class _InternalBuildMessage extends Message {
      constructor(data) {
        super();
        this.streamId = 0;
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InternalBuildMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InternalBuildMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InternalBuildMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InternalBuildMessage, a, b2);
      }
    };
    InternalBuildMessage.runtime = proto3;
    InternalBuildMessage.typeName = "anyrun.v1.InternalBuildMessage";
    InternalBuildMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "stream_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ImagePullStarted = class _ImagePullStarted extends Message {
      constructor(data) {
        super();
        this.imageName = "";
        this.pullId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImagePullStarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImagePullStarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImagePullStarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImagePullStarted, a, b2);
      }
    };
    ImagePullStarted.runtime = proto3;
    ImagePullStarted.typeName = "anyrun.v1.ImagePullStarted";
    ImagePullStarted.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ImagePullLayerUpdate = class _ImagePullLayerUpdate extends Message {
      constructor(data) {
        super();
        this.imageName = "";
        this.pullId = "";
        this.layerId = "";
        this.status = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImagePullLayerUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImagePullLayerUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImagePullLayerUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImagePullLayerUpdate, a, b2);
      }
    };
    ImagePullLayerUpdate.runtime = proto3;
    ImagePullLayerUpdate.typeName = "anyrun.v1.ImagePullLayerUpdate";
    ImagePullLayerUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "layer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "pulling_fs_layer", kind: "scalar", T: 8, oneof: "status" },
      { no: 5, name: "waiting", kind: "scalar", T: 8, oneof: "status" },
      { no: 6, name: "verifying_checksum", kind: "scalar", T: 8, oneof: "status" },
      { no: 7, name: "download_complete", kind: "scalar", T: 8, oneof: "status" },
      { no: 8, name: "pull_complete", kind: "scalar", T: 8, oneof: "status" },
      { no: 9, name: "downloading", kind: "message", T: ProgressDetail, oneof: "status" },
      { no: 10, name: "extracting", kind: "message", T: ProgressDetail, oneof: "status" },
      { no: 11, name: "other", kind: "scalar", T: 9, oneof: "status" }
    ]);
    ProgressDetail = class _ProgressDetail extends Message {
      constructor(data) {
        super();
        this.current = protoInt64.zero;
        this.total = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProgressDetail().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProgressDetail().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProgressDetail().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProgressDetail, a, b2);
      }
    };
    ProgressDetail.runtime = proto3;
    ProgressDetail.typeName = "anyrun.v1.ProgressDetail";
    ProgressDetail.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "current",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "total",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    ImagePullStatusUpdate = class _ImagePullStatusUpdate extends Message {
      constructor(data) {
        super();
        this.imageName = "";
        this.pullId = "";
        this.status = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImagePullStatusUpdate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImagePullStatusUpdate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImagePullStatusUpdate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImagePullStatusUpdate, a, b2);
      }
    };
    ImagePullStatusUpdate.runtime = proto3;
    ImagePullStatusUpdate.typeName = "anyrun.v1.ImagePullStatusUpdate";
    ImagePullStatusUpdate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ImagePullCompleted = class _ImagePullCompleted extends Message {
      constructor(data) {
        super();
        this.imageName = "";
        this.pullId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ImagePullCompleted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ImagePullCompleted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ImagePullCompleted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ImagePullCompleted, a, b2);
      }
    };
    ImagePullCompleted.runtime = proto3;
    ImagePullCompleted.typeName = "anyrun.v1.ImagePullCompleted";
    ImagePullCompleted.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "image_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pull_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InstallCommand = class _InstallCommand extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.command = "";
        this.isSystem = false;
        this.failureTolerant = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InstallCommand().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InstallCommand().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InstallCommand().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InstallCommand, a, b2);
      }
    };
    InstallCommand.runtime = proto3;
    InstallCommand.typeName = "anyrun.v1.InstallCommand";
    InstallCommand.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "command",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "user", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "is_system",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "failure_tolerant",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CloneStarted = class _CloneStarted extends Message {
      constructor(data) {
        super();
        this.purpose = ClonePurpose.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloneStarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloneStarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloneStarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloneStarted, a, b2);
      }
    };
    CloneStarted.runtime = proto3;
    CloneStarted.typeName = "anyrun.v1.CloneStarted";
    CloneStarted.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "purpose", kind: "enum", T: proto3.getEnumType(ClonePurpose) }
    ]);
    CloneCompleted = class _CloneCompleted extends Message {
      constructor(data) {
        super();
        this.purpose = ClonePurpose.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloneCompleted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloneCompleted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloneCompleted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloneCompleted, a, b2);
      }
    };
    CloneCompleted.runtime = proto3;
    CloneCompleted.typeName = "anyrun.v1.CloneCompleted";
    CloneCompleted.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "purpose", kind: "enum", T: proto3.getEnumType(ClonePurpose) }
    ]);
  }
});

