// ../packages/proto/dist/generated/anyrun/v1/pod_daemon_pb.js
var RestartPolicy, RestartReason, EntryType, CreateProcessRequest, CreateProcessResponse, AttachProcessRequest, StreamMetricsRequest, PodMetricsSample, PodMemoryBreakdown, PodDiskUsage, TopProcess, GetProcessStatusRequest, GetProcessStatusResponse, GetProcessStatusResponse_Running, GetProcessStatusResponse_Completed, ListProcessesRequest, ListedProcess, ListProcessesResponse, ProcessEvent, ProcessSupervision, RestartBackoff, HttpHealthCheck, StdoutData, StderrData, ProcessExited, ProcessRestarted, ListDirectoryRequest, ListDirectoryResponse, DirectoryEntry, ReadTextFileRequest, ReadTextFileResponse, WriteTextFileRequest, WriteTextFileResponse, ReadBinaryFileRequest, ReadBinaryFileResponse, WriteBinaryFileRequest, WriteBinaryFileResponse;
var init_pod_daemon_pb = __esm({
  "../packages/proto/dist/generated/anyrun/v1/pod_daemon_pb.js"() {
    "use strict";
    init_esm();
    (function(RestartPolicy2) {
      RestartPolicy2[RestartPolicy2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RestartPolicy2[RestartPolicy2["NEVER"] = 1] = "NEVER";
      RestartPolicy2[RestartPolicy2["ON_FAILURE"] = 2] = "ON_FAILURE";
      RestartPolicy2[RestartPolicy2["ALWAYS"] = 3] = "ALWAYS";
    })(RestartPolicy || (RestartPolicy = {}));
    proto3.util.setEnumType(RestartPolicy, "anyrun.v1.RestartPolicy", [
      { no: 0, name: "RESTART_POLICY_UNSPECIFIED" },
      { no: 1, name: "RESTART_POLICY_NEVER" },
      { no: 2, name: "RESTART_POLICY_ON_FAILURE" },
      { no: 3, name: "RESTART_POLICY_ALWAYS" }
    ]);
    (function(RestartReason2) {
      RestartReason2[RestartReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      RestartReason2[RestartReason2["PROCESS_EXITED"] = 1] = "PROCESS_EXITED";
      RestartReason2[RestartReason2["HEALTH_CHECK_FAILED"] = 2] = "HEALTH_CHECK_FAILED";
    })(RestartReason || (RestartReason = {}));
    proto3.util.setEnumType(RestartReason, "anyrun.v1.RestartReason", [
      { no: 0, name: "RESTART_REASON_UNSPECIFIED" },
      { no: 1, name: "RESTART_REASON_PROCESS_EXITED" },
      { no: 2, name: "RESTART_REASON_HEALTH_CHECK_FAILED" }
    ]);
    (function(EntryType2) {
      EntryType2[EntryType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EntryType2[EntryType2["FILE"] = 1] = "FILE";
      EntryType2[EntryType2["DIRECTORY"] = 2] = "DIRECTORY";
      EntryType2[EntryType2["SYMLINK"] = 3] = "SYMLINK";
    })(EntryType || (EntryType = {}));
    proto3.util.setEnumType(EntryType, "anyrun.v1.EntryType", [
      { no: 0, name: "ENTRY_TYPE_UNSPECIFIED" },
      { no: 1, name: "ENTRY_TYPE_FILE" },
      { no: 2, name: "ENTRY_TYPE_DIRECTORY" },
      { no: 3, name: "ENTRY_TYPE_SYMLINK" }
    ]);
    CreateProcessRequest = class _CreateProcessRequest extends Message {
      constructor(data) {
        super();
        this.command = [];
        this.user = "";
        this.workingDirectory = "";
        this.env = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateProcessRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateProcessRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateProcessRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateProcessRequest, a, b2);
      }
    };
    CreateProcessRequest.runtime = proto3;
    CreateProcessRequest.typeName = "anyrun.v1.CreateProcessRequest";
    CreateProcessRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "command", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "user",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "working_directory",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "env", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 5, name: "idempotency_key", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "supervision", kind: "message", T: ProcessSupervision, opt: true }
    ]);
    CreateProcessResponse = class _CreateProcessResponse extends Message {
      constructor(data) {
        super();
        this.pid = protoInt64.zero;
        this.reusedExistingPid = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateProcessResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateProcessResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateProcessResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateProcessResponse, a, b2);
      }
    };
    CreateProcessResponse.runtime = proto3;
    CreateProcessResponse.typeName = "anyrun.v1.CreateProcessResponse";
    CreateProcessResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "reused_existing_pid",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "process_pid", kind: "scalar", T: 3, opt: true }
    ]);
    AttachProcessRequest = class _AttachProcessRequest extends Message {
      constructor(data) {
        super();
        this.pid = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachProcessRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachProcessRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachProcessRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachProcessRequest, a, b2);
      }
    };
    AttachProcessRequest.runtime = proto3;
    AttachProcessRequest.typeName = "anyrun.v1.AttachProcessRequest";
    AttachProcessRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "last_event_id", kind: "scalar", T: 9, opt: true }
    ]);
    StreamMetricsRequest = class _StreamMetricsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamMetricsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamMetricsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamMetricsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamMetricsRequest, a, b2);
      }
    };
    StreamMetricsRequest.runtime = proto3;
    StreamMetricsRequest.typeName = "anyrun.v1.StreamMetricsRequest";
    StreamMetricsRequest.fields = proto3.util.newFieldList(() => []);
    PodMetricsSample = class _PodMetricsSample extends Message {
      constructor(data) {
        super();
        this.cpuUsageMcores = protoInt64.zero;
        this.cpuLimitMcores = protoInt64.zero;
        this.memoryUsageBytes = protoInt64.zero;
        this.memoryLimitBytes = protoInt64.zero;
        this.cgroupMemoryCurrentBytes = protoInt64.zero;
        this.cgroupMemoryMaxBytes = protoInt64.zero;
        this.oomKillCount = protoInt64.zero;
        this.pidsCurrent = protoInt64.zero;
        this.pidsMax = protoInt64.zero;
        this.processCount = protoInt64.zero;
        this.newProcsThisInterval = protoInt64.zero;
        this.procsSeenTotal = protoInt64.zero;
        this.processStateCounts = {};
        this.topProcsByName = {};
        this.topProcs = [];
        this.memoryPsiFullAvg10 = 0;
        this.oomVictimPid = protoInt64.zero;
        this.oomVictimComm = "";
        this.oomVictimRssKb = protoInt64.zero;
        this.diskUsageByDevice = [];
        this.eventStreamSubscribersFellBehindTotal = protoInt64.zero;
        this.cpuPsiSomeAvg10 = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodMetricsSample().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodMetricsSample().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodMetricsSample().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodMetricsSample, a, b2);
      }
    };
    PodMetricsSample.runtime = proto3;
    PodMetricsSample.typeName = "anyrun.v1.PodMetricsSample";
    PodMetricsSample.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cpu_usage_mcores",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "cpu_limit_mcores",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "memory_usage_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 4,
        name: "memory_limit_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 5,
        name: "cgroup_memory_current_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 6,
        name: "cgroup_memory_max_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 7,
        name: "oom_kill_count",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 8,
        name: "pids_current",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 9,
        name: "pids_max",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 10,
        name: "process_count",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 12,
        name: "new_procs_this_interval",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 13,
        name: "procs_seen_total",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 14, name: "process_state_counts", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      } },
      { no: 15, name: "top_procs_by_name", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      } },
      { no: 16, name: "top_procs", kind: "message", T: TopProcess, repeated: true },
      {
        no: 17,
        name: "memory_psi_full_avg10",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 18,
        name: "oom_victim_pid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 19,
        name: "oom_victim_comm",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 20,
        name: "oom_victim_rss_kb",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 21, name: "disk_usage_by_device", kind: "message", T: PodDiskUsage, repeated: true },
      {
        no: 22,
        name: "event_stream_subscribers_fell_behind_total",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 23,
        name: "cpu_psi_some_avg10",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 24, name: "memory_breakdown", kind: "message", T: PodMemoryBreakdown }
    ]);
    PodMemoryBreakdown = class _PodMemoryBreakdown extends Message {
      constructor(data) {
        super();
        this.allProcessRssBytes = protoInt64.zero;
        this.processRssCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodMemoryBreakdown().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodMemoryBreakdown().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodMemoryBreakdown().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodMemoryBreakdown, a, b2);
      }
    };
    PodMemoryBreakdown.runtime = proto3;
    PodMemoryBreakdown.typeName = "anyrun.v1.PodMemoryBreakdown";
    PodMemoryBreakdown.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "all_process_rss_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 2,
        name: "process_rss_count",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 3, name: "cgroup_anon_bytes", kind: "scalar", T: 4, opt: true },
      { no: 4, name: "cgroup_file_bytes", kind: "scalar", T: 4, opt: true },
      { no: 5, name: "cgroup_kernel_bytes", kind: "scalar", T: 4, opt: true }
    ]);
    PodDiskUsage = class _PodDiskUsage extends Message {
      constructor(data) {
        super();
        this.device = "";
        this.usageBytes = protoInt64.zero;
        this.limitBytes = protoInt64.zero;
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodDiskUsage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodDiskUsage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodDiskUsage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodDiskUsage, a, b2);
      }
    };
    PodDiskUsage.runtime = proto3;
    PodDiskUsage.typeName = "anyrun.v1.PodDiskUsage";
    PodDiskUsage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "device",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "usage_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 3,
        name: "limit_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 4,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TopProcess = class _TopProcess extends Message {
      constructor(data) {
        super();
        this.pid = protoInt64.zero;
        this.ppid = protoInt64.zero;
        this.comm = "";
        this.state = "";
        this.rssKb = protoInt64.zero;
        this.threads = protoInt64.zero;
        this.numFds = protoInt64.zero;
        this.cpuTicksDelta = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TopProcess().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TopProcess().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TopProcess().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TopProcess, a, b2);
      }
    };
    TopProcess.runtime = proto3;
    TopProcess.typeName = "anyrun.v1.TopProcess";
    TopProcess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "ppid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "comm",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "state",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "rss_kb",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 6,
        name: "threads",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 7,
        name: "num_fds",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 8,
        name: "cpu_ticks_delta",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    GetProcessStatusRequest = class _GetProcessStatusRequest extends Message {
      constructor(data) {
        super();
        this.pid = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetProcessStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetProcessStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetProcessStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProcessStatusRequest, a, b2);
      }
    };
    GetProcessStatusRequest.runtime = proto3;
    GetProcessStatusRequest.typeName = "anyrun.v1.GetProcessStatusRequest";
    GetProcessStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    GetProcessStatusResponse = class _GetProcessStatusResponse extends Message {
      constructor(data) {
        super();
        this.status = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetProcessStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetProcessStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetProcessStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProcessStatusResponse, a, b2);
      }
    };
    GetProcessStatusResponse.runtime = proto3;
    GetProcessStatusResponse.typeName = "anyrun.v1.GetProcessStatusResponse";
    GetProcessStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "running", kind: "message", T: GetProcessStatusResponse_Running, oneof: "status" },
      { no: 2, name: "completed", kind: "message", T: GetProcessStatusResponse_Completed, oneof: "status" }
    ]);
    GetProcessStatusResponse_Running = class _GetProcessStatusResponse_Running extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetProcessStatusResponse_Running().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetProcessStatusResponse_Running().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetProcessStatusResponse_Running().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProcessStatusResponse_Running, a, b2);
      }
    };
    GetProcessStatusResponse_Running.runtime = proto3;
    GetProcessStatusResponse_Running.typeName = "anyrun.v1.GetProcessStatusResponse.Running";
    GetProcessStatusResponse_Running.fields = proto3.util.newFieldList(() => []);
    GetProcessStatusResponse_Completed = class _GetProcessStatusResponse_Completed extends Message {
      constructor(data) {
        super();
        this.exitCode = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetProcessStatusResponse_Completed().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetProcessStatusResponse_Completed().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetProcessStatusResponse_Completed().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProcessStatusResponse_Completed, a, b2);
      }
    };
    GetProcessStatusResponse_Completed.runtime = proto3;
    GetProcessStatusResponse_Completed.typeName = "anyrun.v1.GetProcessStatusResponse.Completed";
    GetProcessStatusResponse_Completed.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ListProcessesRequest = class _ListProcessesRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListProcessesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListProcessesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListProcessesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListProcessesRequest, a, b2);
      }
    };
    ListProcessesRequest.runtime = proto3;
    ListProcessesRequest.typeName = "anyrun.v1.ListProcessesRequest";
    ListProcessesRequest.fields = proto3.util.newFieldList(() => []);
    ListedProcess = class _ListedProcess extends Message {
      constructor(data) {
        super();
        this.pid = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListedProcess().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListedProcess().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListedProcess().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListedProcess, a, b2);
      }
    };
    ListedProcess.runtime = proto3;
    ListedProcess.typeName = "anyrun.v1.ListedProcess";
    ListedProcess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pid",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "status", kind: "message", T: GetProcessStatusResponse }
    ]);
    ListProcessesResponse = class _ListProcessesResponse extends Message {
      constructor(data) {
        super();
        this.processes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListProcessesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListProcessesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListProcessesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListProcessesResponse, a, b2);
      }
    };
    ListProcessesResponse.runtime = proto3;
    ListProcessesResponse.typeName = "anyrun.v1.ListProcessesResponse";
    ListProcessesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "processes", kind: "message", T: ListedProcess, repeated: true }
    ]);
    ProcessEvent = class _ProcessEvent extends Message {
      constructor(data) {
        super();
        this.eventId = "";
        this.data = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProcessEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProcessEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProcessEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessEvent, a, b2);
      }
    };
    ProcessEvent.runtime = proto3;
    ProcessEvent.typeName = "anyrun.v1.ProcessEvent";
    ProcessEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "stdout", kind: "message", T: StdoutData, oneof: "data" },
      { no: 3, name: "stderr", kind: "message", T: StderrData, oneof: "data" },
      { no: 4, name: "exited", kind: "message", T: ProcessExited, oneof: "data" },
      { no: 5, name: "restarted", kind: "message", T: ProcessRestarted, oneof: "data" }
    ]);
    ProcessSupervision = class _ProcessSupervision extends Message {
      constructor(data) {
        super();
        this.restartPolicy = RestartPolicy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProcessSupervision().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProcessSupervision().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProcessSupervision().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessSupervision, a, b2);
      }
    };
    ProcessSupervision.runtime = proto3;
    ProcessSupervision.typeName = "anyrun.v1.ProcessSupervision";
    ProcessSupervision.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "restart_policy", kind: "enum", T: proto3.getEnumType(RestartPolicy) },
      { no: 2, name: "backoff", kind: "message", T: RestartBackoff, opt: true },
      { no: 3, name: "health_check", kind: "message", T: HttpHealthCheck, opt: true },
      { no: 4, name: "exclusive_group", kind: "scalar", T: 9, opt: true }
    ]);
    RestartBackoff = class _RestartBackoff extends Message {
      constructor(data) {
        super();
        this.initialMs = 0;
        this.maxMs = 0;
        this.multiplier = 0;
        this.resetAfterHealthyMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RestartBackoff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RestartBackoff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RestartBackoff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestartBackoff, a, b2);
      }
    };
    RestartBackoff.runtime = proto3;
    RestartBackoff.typeName = "anyrun.v1.RestartBackoff";
    RestartBackoff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "initial_ms",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "max_ms",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "multiplier",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 4,
        name: "reset_after_healthy_ms",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    HttpHealthCheck = class _HttpHealthCheck extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.method = "";
        this.headers = {};
        this.body = new Uint8Array(0);
        this.intervalMs = 0;
        this.timeoutMs = 0;
        this.startPeriodMs = 0;
        this.unhealthyThreshold = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HttpHealthCheck().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HttpHealthCheck().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HttpHealthCheck().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HttpHealthCheck, a, b2);
      }
    };
    HttpHealthCheck.runtime = proto3;
    HttpHealthCheck.typeName = "anyrun.v1.HttpHealthCheck";
    HttpHealthCheck.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "method",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "headers", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      {
        no: 4,
        name: "body",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 5,
        name: "interval_ms",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 6,
        name: "timeout_ms",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 7,
        name: "start_period_ms",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 8,
        name: "unhealthy_threshold",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    StdoutData = class _StdoutData extends Message {
      constructor(data) {
        super();
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StdoutData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StdoutData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StdoutData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StdoutData, a, b2);
      }
    };
    StdoutData.runtime = proto3;
    StdoutData.typeName = "anyrun.v1.StdoutData";
    StdoutData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    StderrData = class _StderrData extends Message {
      constructor(data) {
        super();
        this.data = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StderrData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StderrData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StderrData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StderrData, a, b2);
      }
    };
    StderrData.runtime = proto3;
    StderrData.typeName = "anyrun.v1.StderrData";
    StderrData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "data",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    ProcessExited = class _ProcessExited extends Message {
      constructor(data) {
        super();
        this.exitCode = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProcessExited().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProcessExited().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProcessExited().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessExited, a, b2);
      }
    };
    ProcessExited.runtime = proto3;
    ProcessExited.typeName = "anyrun.v1.ProcessExited";
    ProcessExited.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "exit_code",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ProcessRestarted = class _ProcessRestarted extends Message {
      constructor(data) {
        super();
        this.attempt = 0;
        this.previousExitCode = 0;
        this.reason = RestartReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProcessRestarted().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProcessRestarted().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProcessRestarted().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProcessRestarted, a, b2);
      }
    };
    ProcessRestarted.runtime = proto3;
    ProcessRestarted.typeName = "anyrun.v1.ProcessRestarted";
    ProcessRestarted.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "reason", kind: "enum", T: proto3.getEnumType(RestartReason) }
    ]);
    ListDirectoryRequest = class _ListDirectoryRequest extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.includeHidden = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListDirectoryRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListDirectoryRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListDirectoryRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirectoryRequest, a, b2);
      }
    };
    ListDirectoryRequest.runtime = proto3;
    ListDirectoryRequest.typeName = "anyrun.v1.ListDirectoryRequest";
    ListDirectoryRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "include_hidden",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListDirectoryResponse = class _ListDirectoryResponse extends Message {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListDirectoryResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListDirectoryResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListDirectoryResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDirectoryResponse, a, b2);
      }
    };
    ListDirectoryResponse.runtime = proto3;
    ListDirectoryResponse.typeName = "anyrun.v1.ListDirectoryResponse";
    ListDirectoryResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "entries", kind: "message", T: DirectoryEntry, repeated: true }
    ]);
    DirectoryEntry = class _DirectoryEntry extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.path = "";
        this.type = EntryType.UNSPECIFIED;
        this.sizeBytes = protoInt64.zero;
        this.modifiedAtUnixMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DirectoryEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DirectoryEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DirectoryEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DirectoryEntry, a, b2);
      }
    };
    DirectoryEntry.runtime = proto3;
    DirectoryEntry.typeName = "anyrun.v1.DirectoryEntry";
    DirectoryEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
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
      },
      { no: 3, name: "type", kind: "enum", T: proto3.getEnumType(EntryType) },
      {
        no: 4,
        name: "size_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 5,
        name: "modified_at_unix_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ReadTextFileRequest = class _ReadTextFileRequest extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadTextFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadTextFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadTextFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTextFileRequest, a, b2);
      }
    };
    ReadTextFileRequest.runtime = proto3;
    ReadTextFileRequest.typeName = "anyrun.v1.ReadTextFileRequest";
    ReadTextFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadTextFileResponse = class _ReadTextFileResponse extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadTextFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadTextFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadTextFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadTextFileResponse, a, b2);
      }
    };
    ReadTextFileResponse.runtime = proto3;
    ReadTextFileResponse.typeName = "anyrun.v1.ReadTextFileResponse";
    ReadTextFileResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WriteTextFileRequest = class _WriteTextFileRequest extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteTextFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteTextFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteTextFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteTextFileRequest, a, b2);
      }
    };
    WriteTextFileRequest.runtime = proto3;
    WriteTextFileRequest.typeName = "anyrun.v1.WriteTextFileRequest";
    WriteTextFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WriteTextFileResponse = class _WriteTextFileResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteTextFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteTextFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteTextFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteTextFileResponse, a, b2);
      }
    };
    WriteTextFileResponse.runtime = proto3;
    WriteTextFileResponse.typeName = "anyrun.v1.WriteTextFileResponse";
    WriteTextFileResponse.fields = proto3.util.newFieldList(() => []);
    ReadBinaryFileRequest = class _ReadBinaryFileRequest extends Message {
      constructor(data) {
        super();
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadBinaryFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadBinaryFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadBinaryFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadBinaryFileRequest, a, b2);
      }
    };
    ReadBinaryFileRequest.runtime = proto3;
    ReadBinaryFileRequest.typeName = "anyrun.v1.ReadBinaryFileRequest";
    ReadBinaryFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadBinaryFileResponse = class _ReadBinaryFileResponse extends Message {
      constructor(data) {
        super();
        this.content = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadBinaryFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadBinaryFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadBinaryFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadBinaryFileResponse, a, b2);
      }
    };
    ReadBinaryFileResponse.runtime = proto3;
    ReadBinaryFileResponse.typeName = "anyrun.v1.ReadBinaryFileResponse";
    ReadBinaryFileResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    WriteBinaryFileRequest = class _WriteBinaryFileRequest extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.content = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteBinaryFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteBinaryFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteBinaryFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteBinaryFileRequest, a, b2);
      }
    };
    WriteBinaryFileRequest.runtime = proto3;
    WriteBinaryFileRequest.typeName = "anyrun.v1.WriteBinaryFileRequest";
    WriteBinaryFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "content",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    WriteBinaryFileResponse = class _WriteBinaryFileResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WriteBinaryFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WriteBinaryFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WriteBinaryFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WriteBinaryFileResponse, a, b2);
      }
    };
    WriteBinaryFileResponse.runtime = proto3;
    WriteBinaryFileResponse.typeName = "anyrun.v1.WriteBinaryFileResponse";
    WriteBinaryFileResponse.fields = proto3.util.newFieldList(() => []);
  }
});

