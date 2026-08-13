// ../packages/proto/dist/generated/aiserver/v1/filesyncserver_pb.js
var FSUploadErrorType, FSSyncErrorType, FSUploadFileRequest, FSUploadFileResponse, FilesyncUpdateWithModelVersion, SingleUpdateRequest, FSSyncFileRequest, FSSyncFileResponse, FSIsEnabledForUserRequest, FSIsEnabledForUserResponse, FSGetFileContentsRequest, FSGetFileContentsResponse, FileRequest, FSGetMultiFileContentsRequest, FileRetrieved, FSGetMultiFileContentsResponse, FSInternalHealthCheckRequest, FSInternalHealthCheckResponse, FSConfigRequest, FSConfigResponse;
var init_filesyncserver_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/filesyncserver_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    (function(FSUploadErrorType2) {
      FSUploadErrorType2[FSUploadErrorType2["FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"] = 0] = "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED";
      FSUploadErrorType2[FSUploadErrorType2["FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"] = 1] = "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT";
      FSUploadErrorType2[FSUploadErrorType2["FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"] = 2] = "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH";
    })(FSUploadErrorType || (FSUploadErrorType = {}));
    proto3.util.setEnumType(FSUploadErrorType, "aiserver.v1.FSUploadErrorType", [
      { no: 0, name: "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED" },
      { no: 1, name: "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT" },
      { no: 2, name: "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH" }
    ]);
    (function(FSSyncErrorType2) {
      FSSyncErrorType2[FSSyncErrorType2["FS_SYNC_ERROR_TYPE_UNSPECIFIED"] = 0] = "FS_SYNC_ERROR_TYPE_UNSPECIFIED";
      FSSyncErrorType2[FSSyncErrorType2["FS_SYNC_ERROR_TYPE_NON_EXISTANT"] = 1] = "FS_SYNC_ERROR_TYPE_NON_EXISTANT";
      FSSyncErrorType2[FSSyncErrorType2["FS_SYNC_ERROR_TYPE_HASH_MISMATCH"] = 2] = "FS_SYNC_ERROR_TYPE_HASH_MISMATCH";
    })(FSSyncErrorType || (FSSyncErrorType = {}));
    proto3.util.setEnumType(FSSyncErrorType, "aiserver.v1.FSSyncErrorType", [
      { no: 0, name: "FS_SYNC_ERROR_TYPE_UNSPECIFIED" },
      { no: 1, name: "FS_SYNC_ERROR_TYPE_NON_EXISTANT" },
      { no: 2, name: "FS_SYNC_ERROR_TYPE_HASH_MISMATCH" }
    ]);
    FSUploadFileRequest = class _FSUploadFileRequest extends Message {
      constructor(data) {
        super();
        this.uuid = "";
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.modelVersion = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSUploadFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSUploadFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSUploadFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSUploadFileRequest, a, b2);
      }
    };
    FSUploadFileRequest.runtime = proto3;
    FSUploadFileRequest.typeName = "aiserver.v1.FSUploadFileRequest";
    FSUploadFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "sha256_hash", kind: "scalar", T: 9, opt: true }
    ]);
    FSUploadFileResponse = class _FSUploadFileResponse extends Message {
      constructor(data) {
        super();
        this.error = FSUploadErrorType.FS_UPLOAD_ERROR_TYPE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSUploadFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSUploadFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSUploadFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSUploadFileResponse, a, b2);
      }
    };
    FSUploadFileResponse.runtime = proto3;
    FSUploadFileResponse.typeName = "aiserver.v1.FSUploadFileResponse";
    FSUploadFileResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "error", kind: "enum", T: proto3.getEnumType(FSUploadErrorType) }
    ]);
    FilesyncUpdateWithModelVersion = class _FilesyncUpdateWithModelVersion extends Message {
      constructor(data) {
        super();
        this.modelVersion = 0;
        this.relativeWorkspacePath = "";
        this.updates = [];
        this.expectedFileLength = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FilesyncUpdateWithModelVersion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FilesyncUpdateWithModelVersion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FilesyncUpdateWithModelVersion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FilesyncUpdateWithModelVersion, a, b2);
      }
    };
    FilesyncUpdateWithModelVersion.runtime = proto3;
    FilesyncUpdateWithModelVersion.typeName = "aiserver.v1.FilesyncUpdateWithModelVersion";
    FilesyncUpdateWithModelVersion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "updates", kind: "message", T: SingleUpdateRequest, repeated: true },
      {
        no: 4,
        name: "expected_file_length",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    SingleUpdateRequest = class _SingleUpdateRequest extends Message {
      constructor(data) {
        super();
        this.startPosition = 0;
        this.endPosition = 0;
        this.changeLength = 0;
        this.replacedString = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SingleUpdateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SingleUpdateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SingleUpdateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SingleUpdateRequest, a, b2);
      }
    };
    SingleUpdateRequest.runtime = proto3;
    SingleUpdateRequest.typeName = "aiserver.v1.SingleUpdateRequest";
    SingleUpdateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_position",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "end_position",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "change_length",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "replaced_string",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "range", kind: "message", T: SimpleRange }
    ]);
    FSSyncFileRequest = class _FSSyncFileRequest extends Message {
      constructor(data) {
        super();
        this.uuid = "";
        this.relativeWorkspacePath = "";
        this.modelVersion = 0;
        this.filesyncUpdates = [];
        this.sha256Hash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSSyncFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSSyncFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSSyncFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSSyncFileRequest, a, b2);
      }
    };
    FSSyncFileRequest.runtime = proto3;
    FSSyncFileRequest.typeName = "aiserver.v1.FSSyncFileRequest";
    FSSyncFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "filesync_updates", kind: "message", T: FilesyncUpdateWithModelVersion, repeated: true },
      {
        no: 5,
        name: "sha256_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FSSyncFileResponse = class _FSSyncFileResponse extends Message {
      constructor(data) {
        super();
        this.error = FSSyncErrorType.FS_SYNC_ERROR_TYPE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSSyncFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSSyncFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSSyncFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSSyncFileResponse, a, b2);
      }
    };
    FSSyncFileResponse.runtime = proto3;
    FSSyncFileResponse.typeName = "aiserver.v1.FSSyncFileResponse";
    FSSyncFileResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "error", kind: "enum", T: proto3.getEnumType(FSSyncErrorType) }
    ]);
    FSIsEnabledForUserRequest = class _FSIsEnabledForUserRequest extends Message {
      constructor(data) {
        super();
        this.uuid = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSIsEnabledForUserRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSIsEnabledForUserRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSIsEnabledForUserRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSIsEnabledForUserRequest, a, b2);
      }
    };
    FSIsEnabledForUserRequest.runtime = proto3;
    FSIsEnabledForUserRequest.typeName = "aiserver.v1.FSIsEnabledForUserRequest";
    FSIsEnabledForUserRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    FSIsEnabledForUserResponse = class _FSIsEnabledForUserResponse extends Message {
      constructor(data) {
        super();
        this.enabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSIsEnabledForUserResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSIsEnabledForUserResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSIsEnabledForUserResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSIsEnabledForUserResponse, a, b2);
      }
    };
    FSIsEnabledForUserResponse.runtime = proto3;
    FSIsEnabledForUserResponse.typeName = "aiserver.v1.FSIsEnabledForUserResponse";
    FSIsEnabledForUserResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    FSGetFileContentsRequest = class _FSGetFileContentsRequest extends Message {
      constructor(data) {
        super();
        this.uuid = "";
        this.authId = "";
        this.relativeWorkspacePath = "";
        this.modelVersion = 0;
        this.filesyncUpdates = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSGetFileContentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSGetFileContentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSGetFileContentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetFileContentsRequest, a, b2);
      }
    };
    FSGetFileContentsRequest.runtime = proto3;
    FSGetFileContentsRequest.typeName = "aiserver.v1.FSGetFileContentsRequest";
    FSGetFileContentsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "auth_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "filesync_updates", kind: "message", T: FilesyncUpdateWithModelVersion, repeated: true },
      { no: 6, name: "sha256_hash", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "earliest_time", kind: "message", T: Timestamp, opt: true }
    ]);
    FSGetFileContentsResponse = class _FSGetFileContentsResponse extends Message {
      constructor(data) {
        super();
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSGetFileContentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSGetFileContentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSGetFileContentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetFileContentsResponse, a, b2);
      }
    };
    FSGetFileContentsResponse.runtime = proto3;
    FSGetFileContentsResponse.typeName = "aiserver.v1.FSGetFileContentsResponse";
    FSGetFileContentsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "sha256_hash", kind: "scalar", T: 9, opt: true }
    ]);
    FileRequest = class _FileRequest extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.required = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileRequest, a, b2);
      }
    };
    FileRequest.runtime = proto3;
    FileRequest.typeName = "aiserver.v1.FileRequest";
    FileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "requested_version", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "sha256_hash", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "required",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "earliest_time", kind: "message", T: Timestamp, opt: true }
    ]);
    FSGetMultiFileContentsRequest = class _FSGetMultiFileContentsRequest extends Message {
      constructor(data) {
        super();
        this.authId = "";
        this.filesyncUpdates = [];
        this.fileRequests = [];
        this.getAllRecentFiles = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSGetMultiFileContentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSGetMultiFileContentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSGetMultiFileContentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetMultiFileContentsRequest, a, b2);
      }
    };
    FSGetMultiFileContentsRequest.runtime = proto3;
    FSGetMultiFileContentsRequest.typeName = "aiserver.v1.FSGetMultiFileContentsRequest";
    FSGetMultiFileContentsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "auth_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "filesync_updates", kind: "message", T: FilesyncUpdateWithModelVersion, repeated: true },
      { no: 3, name: "file_requests", kind: "message", T: FileRequest, repeated: true },
      {
        no: 4,
        name: "get_all_recent_files",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    FileRetrieved = class _FileRetrieved extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        this.modelVersion = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FileRetrieved().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FileRetrieved().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FileRetrieved().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FileRetrieved, a, b2);
      }
    };
    FileRetrieved.runtime = proto3;
    FileRetrieved.typeName = "aiserver.v1.FileRetrieved";
    FileRetrieved.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "model_version",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "last_modified", kind: "message", T: Timestamp }
    ]);
    FSGetMultiFileContentsResponse = class _FSGetMultiFileContentsResponse extends Message {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSGetMultiFileContentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSGetMultiFileContentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSGetMultiFileContentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSGetMultiFileContentsResponse, a, b2);
      }
    };
    FSGetMultiFileContentsResponse.runtime = proto3;
    FSGetMultiFileContentsResponse.typeName = "aiserver.v1.FSGetMultiFileContentsResponse";
    FSGetMultiFileContentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: FileRetrieved, repeated: true }
    ]);
    FSInternalHealthCheckRequest = class _FSInternalHealthCheckRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSInternalHealthCheckRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSInternalHealthCheckRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSInternalHealthCheckRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSInternalHealthCheckRequest, a, b2);
      }
    };
    FSInternalHealthCheckRequest.runtime = proto3;
    FSInternalHealthCheckRequest.typeName = "aiserver.v1.FSInternalHealthCheckRequest";
    FSInternalHealthCheckRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "from_server", kind: "scalar", T: 8, opt: true }
    ]);
    FSInternalHealthCheckResponse = class _FSInternalHealthCheckResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSInternalHealthCheckResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSInternalHealthCheckResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSInternalHealthCheckResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSInternalHealthCheckResponse, a, b2);
      }
    };
    FSInternalHealthCheckResponse.runtime = proto3;
    FSInternalHealthCheckResponse.typeName = "aiserver.v1.FSInternalHealthCheckResponse";
    FSInternalHealthCheckResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    FSConfigRequest = class _FSConfigRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSConfigRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSConfigRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSConfigRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSConfigRequest, a, b2);
      }
    };
    FSConfigRequest.runtime = proto3;
    FSConfigRequest.typeName = "aiserver.v1.FSConfigRequest";
    FSConfigRequest.fields = proto3.util.newFieldList(() => []);
    FSConfigResponse = class _FSConfigResponse extends Message {
      constructor(data) {
        super();
        this.checkFilesyncHashPercent = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FSConfigResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FSConfigResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FSConfigResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FSConfigResponse, a, b2);
      }
    };
    FSConfigResponse.runtime = proto3;
    FSConfigResponse.typeName = "aiserver.v1.FSConfigResponse";
    FSConfigResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "check_filesync_hash_percent",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      { no: 2, name: "rate_limiter_breaker_reset_time_ms", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "rate_limiter_rps", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "rate_limiter_burst_capacity", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "max_recent_updates_stored", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "max_model_version_cache_size", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "max_file_size_to_sync_bytes", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "sync_retry_max_attempts", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "sync_retry_initial_delay_ms", kind: "scalar", T: 5, opt: true },
      { no: 10, name: "sync_retry_time_multiplier", kind: "scalar", T: 5, opt: true },
      { no: 11, name: "file_sync_status_max_cache_size", kind: "scalar", T: 5, opt: true },
      { no: 12, name: "successive_syncs_required_for_reliance", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "extra_successful_syncs_needed_after_errors", kind: "scalar", T: 5, opt: true },
      { no: 14, name: "big_change_stripping_threshold_bytes", kind: "scalar", T: 5, opt: true },
      { no: 15, name: "last_n_updates_to_send", kind: "scalar", T: 5, opt: true },
      { no: 16, name: "file_sync_status_ttl_ms", kind: "scalar", T: 5, opt: true },
      { no: 17, name: "sync_debounce_ms", kind: "scalar", T: 5, opt: true },
      { no: 18, name: "sync_update_threshold", kind: "scalar", T: 5, opt: true }
    ]);
  }
});

