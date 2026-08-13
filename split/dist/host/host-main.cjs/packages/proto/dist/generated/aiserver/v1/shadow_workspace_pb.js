// ../packages/proto/dist/generated/aiserver/v1/shadow_workspace_pb.js
var SwTrackModelRequest, SwTrackModelResponse, SwCallDiagnosticsExecutorRequest, SwCallDiagnosticsExecutorResponse, SwWriteTextFileWithLintsRequest, SwWriteTextFileWithLintsResponse, SwGetExplicitContextRequest, SwGetExplicitContextResponse, SwGetEnvironmentInfoRequest, SwGetEnvironmentInfoResponse, SwGetLinterErrorsRequest, SwGetLinterErrorsResponse, SwGetMcpToolsRequest, SwGetMcpToolsResponse, SwCallClientSideV2ToolRequest, SwCallClientSideV2ToolResponse, SwCompileRepoIncludeExcludePatternsRequest, SwCompileRepoIncludeExcludePatternsResponse, SwProvideTemporaryAccessTokenRequest, SwProvideTemporaryAccessTokenResponse, ShadowHealthCheckRequest, ShadowHealthCheckResponse, SwSyncIndexRequest, SwSyncIndexResponse, GetLintsForChangeRequest, GetLintsForChangeRequest_File, GetLintsForChangeRequest_File_RangeCollection, GetLintsForChangeRequest_File_IRange, GetLintsForChangeResponse, GetLintsForChangeResponse_Lint, GetLintsForChangeResponse_Lint_QuickFix, GetLintsForChangeResponse_Lint_QuickFix_Edit;
var init_shadow_workspace_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/shadow_workspace_pb.js"() {
    "use strict";
    init_esm();
    init_diagnostics_exec_pb();
    init_utils_pb();
    init_tools_pb();
    init_repository_pb();
    SwTrackModelRequest = class _SwTrackModelRequest extends Message {
      constructor(data) {
        super();
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwTrackModelRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwTrackModelRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwTrackModelRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwTrackModelRequest, a, b2);
      }
    };
    SwTrackModelRequest.runtime = proto3;
    SwTrackModelRequest.typeName = "aiserver.v1.SwTrackModelRequest";
    SwTrackModelRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwTrackModelResponse = class _SwTrackModelResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwTrackModelResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwTrackModelResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwTrackModelResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwTrackModelResponse, a, b2);
      }
    };
    SwTrackModelResponse.runtime = proto3;
    SwTrackModelResponse.typeName = "aiserver.v1.SwTrackModelResponse";
    SwTrackModelResponse.fields = proto3.util.newFieldList(() => []);
    SwCallDiagnosticsExecutorRequest = class _SwCallDiagnosticsExecutorRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwCallDiagnosticsExecutorRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwCallDiagnosticsExecutorRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwCallDiagnosticsExecutorRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwCallDiagnosticsExecutorRequest, a, b2);
      }
    };
    SwCallDiagnosticsExecutorRequest.runtime = proto3;
    SwCallDiagnosticsExecutorRequest.typeName = "aiserver.v1.SwCallDiagnosticsExecutorRequest";
    SwCallDiagnosticsExecutorRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diagnostics_args", kind: "message", T: DiagnosticsArgs }
    ]);
    SwCallDiagnosticsExecutorResponse = class _SwCallDiagnosticsExecutorResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwCallDiagnosticsExecutorResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwCallDiagnosticsExecutorResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwCallDiagnosticsExecutorResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwCallDiagnosticsExecutorResponse, a, b2);
      }
    };
    SwCallDiagnosticsExecutorResponse.runtime = proto3;
    SwCallDiagnosticsExecutorResponse.typeName = "aiserver.v1.SwCallDiagnosticsExecutorResponse";
    SwCallDiagnosticsExecutorResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diagnostics_result", kind: "message", T: DiagnosticsResult }
    ]);
    SwWriteTextFileWithLintsRequest = class _SwWriteTextFileWithLintsRequest extends Message {
      constructor(data) {
        super();
        this.absolutePath = "";
        this.newContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwWriteTextFileWithLintsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwWriteTextFileWithLintsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwWriteTextFileWithLintsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwWriteTextFileWithLintsRequest, a, b2);
      }
    };
    SwWriteTextFileWithLintsRequest.runtime = proto3;
    SwWriteTextFileWithLintsRequest.typeName = "aiserver.v1.SwWriteTextFileWithLintsRequest";
    SwWriteTextFileWithLintsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "new_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwWriteTextFileWithLintsResponse = class _SwWriteTextFileWithLintsResponse extends Message {
      constructor(data) {
        super();
        this.newLinterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwWriteTextFileWithLintsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwWriteTextFileWithLintsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwWriteTextFileWithLintsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwWriteTextFileWithLintsResponse, a, b2);
      }
    };
    SwWriteTextFileWithLintsResponse.runtime = proto3;
    SwWriteTextFileWithLintsResponse.typeName = "aiserver.v1.SwWriteTextFileWithLintsResponse";
    SwWriteTextFileWithLintsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "new_linter_errors", kind: "message", T: LinterError, repeated: true }
    ]);
    SwGetExplicitContextRequest = class _SwGetExplicitContextRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetExplicitContextRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetExplicitContextRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetExplicitContextRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetExplicitContextRequest, a, b2);
      }
    };
    SwGetExplicitContextRequest.runtime = proto3;
    SwGetExplicitContextRequest.typeName = "aiserver.v1.SwGetExplicitContextRequest";
    SwGetExplicitContextRequest.fields = proto3.util.newFieldList(() => []);
    SwGetExplicitContextResponse = class _SwGetExplicitContextResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetExplicitContextResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetExplicitContextResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetExplicitContextResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetExplicitContextResponse, a, b2);
      }
    };
    SwGetExplicitContextResponse.runtime = proto3;
    SwGetExplicitContextResponse.typeName = "aiserver.v1.SwGetExplicitContextResponse";
    SwGetExplicitContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "explicit_context", kind: "message", T: ExplicitContext }
    ]);
    SwGetEnvironmentInfoRequest = class _SwGetEnvironmentInfoRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetEnvironmentInfoRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetEnvironmentInfoRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetEnvironmentInfoRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetEnvironmentInfoRequest, a, b2);
      }
    };
    SwGetEnvironmentInfoRequest.runtime = proto3;
    SwGetEnvironmentInfoRequest.typeName = "aiserver.v1.SwGetEnvironmentInfoRequest";
    SwGetEnvironmentInfoRequest.fields = proto3.util.newFieldList(() => []);
    SwGetEnvironmentInfoResponse = class _SwGetEnvironmentInfoResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetEnvironmentInfoResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetEnvironmentInfoResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetEnvironmentInfoResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetEnvironmentInfoResponse, a, b2);
      }
    };
    SwGetEnvironmentInfoResponse.runtime = proto3;
    SwGetEnvironmentInfoResponse.typeName = "aiserver.v1.SwGetEnvironmentInfoResponse";
    SwGetEnvironmentInfoResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment_info", kind: "message", T: EnvironmentInfo }
    ]);
    SwGetLinterErrorsRequest = class _SwGetLinterErrorsRequest extends Message {
      constructor(data) {
        super();
        this.absolutePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetLinterErrorsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetLinterErrorsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetLinterErrorsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetLinterErrorsRequest, a, b2);
      }
    };
    SwGetLinterErrorsRequest.runtime = proto3;
    SwGetLinterErrorsRequest.typeName = "aiserver.v1.SwGetLinterErrorsRequest";
    SwGetLinterErrorsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "absolute_paths", kind: "scalar", T: 9, repeated: true }
    ]);
    SwGetLinterErrorsResponse = class _SwGetLinterErrorsResponse extends Message {
      constructor(data) {
        super();
        this.linterErrors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetLinterErrorsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetLinterErrorsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetLinterErrorsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetLinterErrorsResponse, a, b2);
      }
    };
    SwGetLinterErrorsResponse.runtime = proto3;
    SwGetLinterErrorsResponse.typeName = "aiserver.v1.SwGetLinterErrorsResponse";
    SwGetLinterErrorsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "linter_errors", kind: "message", T: LinterErrors, repeated: true }
    ]);
    SwGetMcpToolsRequest = class _SwGetMcpToolsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetMcpToolsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetMcpToolsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetMcpToolsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetMcpToolsRequest, a, b2);
      }
    };
    SwGetMcpToolsRequest.runtime = proto3;
    SwGetMcpToolsRequest.typeName = "aiserver.v1.SwGetMcpToolsRequest";
    SwGetMcpToolsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "browser_integration_preference", kind: "scalar", T: 9, opt: true }
    ]);
    SwGetMcpToolsResponse = class _SwGetMcpToolsResponse extends Message {
      constructor(data) {
        super();
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwGetMcpToolsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwGetMcpToolsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwGetMcpToolsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwGetMcpToolsResponse, a, b2);
      }
    };
    SwGetMcpToolsResponse.runtime = proto3;
    SwGetMcpToolsResponse.typeName = "aiserver.v1.SwGetMcpToolsResponse";
    SwGetMcpToolsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tools", kind: "message", T: MCPParams_Tool, repeated: true }
    ]);
    SwCallClientSideV2ToolRequest = class _SwCallClientSideV2ToolRequest extends Message {
      constructor(data) {
        super();
        this.composerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwCallClientSideV2ToolRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwCallClientSideV2ToolRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwCallClientSideV2ToolRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwCallClientSideV2ToolRequest, a, b2);
      }
    };
    SwCallClientSideV2ToolRequest.runtime = proto3;
    SwCallClientSideV2ToolRequest.typeName = "aiserver.v1.SwCallClientSideV2ToolRequest";
    SwCallClientSideV2ToolRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool_call", kind: "message", T: ClientSideToolV2Call },
      {
        no: 2,
        name: "composer_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwCallClientSideV2ToolResponse = class _SwCallClientSideV2ToolResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwCallClientSideV2ToolResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwCallClientSideV2ToolResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwCallClientSideV2ToolResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwCallClientSideV2ToolResponse, a, b2);
      }
    };
    SwCallClientSideV2ToolResponse.runtime = proto3;
    SwCallClientSideV2ToolResponse.typeName = "aiserver.v1.SwCallClientSideV2ToolResponse";
    SwCallClientSideV2ToolResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tool_result", kind: "message", T: ClientSideToolV2Result }
    ]);
    SwCompileRepoIncludeExcludePatternsRequest = class _SwCompileRepoIncludeExcludePatternsRequest extends Message {
      constructor(data) {
        super();
        this.pathEncryptionKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwCompileRepoIncludeExcludePatternsRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwCompileRepoIncludeExcludePatternsRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwCompileRepoIncludeExcludePatternsRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwCompileRepoIncludeExcludePatternsRequest, a, b2);
      }
    };
    SwCompileRepoIncludeExcludePatternsRequest.runtime = proto3;
    SwCompileRepoIncludeExcludePatternsRequest.typeName = "aiserver.v1.SwCompileRepoIncludeExcludePatternsRequest";
    SwCompileRepoIncludeExcludePatternsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "include_pattern", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "exclude_pattern", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "repository_info", kind: "message", T: RepositoryInfo }
    ]);
    SwCompileRepoIncludeExcludePatternsResponse = class _SwCompileRepoIncludeExcludePatternsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwCompileRepoIncludeExcludePatternsResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwCompileRepoIncludeExcludePatternsResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwCompileRepoIncludeExcludePatternsResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwCompileRepoIncludeExcludePatternsResponse, a, b2);
      }
    };
    SwCompileRepoIncludeExcludePatternsResponse.runtime = proto3;
    SwCompileRepoIncludeExcludePatternsResponse.typeName = "aiserver.v1.SwCompileRepoIncludeExcludePatternsResponse";
    SwCompileRepoIncludeExcludePatternsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "glob_filter", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "not_glob_filter", kind: "scalar", T: 9, opt: true }
    ]);
    SwProvideTemporaryAccessTokenRequest = class _SwProvideTemporaryAccessTokenRequest extends Message {
      constructor(data) {
        super();
        this.accessToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwProvideTemporaryAccessTokenRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwProvideTemporaryAccessTokenRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwProvideTemporaryAccessTokenRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwProvideTemporaryAccessTokenRequest, a, b2);
      }
    };
    SwProvideTemporaryAccessTokenRequest.runtime = proto3;
    SwProvideTemporaryAccessTokenRequest.typeName = "aiserver.v1.SwProvideTemporaryAccessTokenRequest";
    SwProvideTemporaryAccessTokenRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "access_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SwProvideTemporaryAccessTokenResponse = class _SwProvideTemporaryAccessTokenResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwProvideTemporaryAccessTokenResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwProvideTemporaryAccessTokenResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwProvideTemporaryAccessTokenResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwProvideTemporaryAccessTokenResponse, a, b2);
      }
    };
    SwProvideTemporaryAccessTokenResponse.runtime = proto3;
    SwProvideTemporaryAccessTokenResponse.typeName = "aiserver.v1.SwProvideTemporaryAccessTokenResponse";
    SwProvideTemporaryAccessTokenResponse.fields = proto3.util.newFieldList(() => []);
    ShadowHealthCheckRequest = class _ShadowHealthCheckRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShadowHealthCheckRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShadowHealthCheckRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShadowHealthCheckRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShadowHealthCheckRequest, a, b2);
      }
    };
    ShadowHealthCheckRequest.runtime = proto3;
    ShadowHealthCheckRequest.typeName = "aiserver.v1.ShadowHealthCheckRequest";
    ShadowHealthCheckRequest.fields = proto3.util.newFieldList(() => []);
    ShadowHealthCheckResponse = class _ShadowHealthCheckResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ShadowHealthCheckResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ShadowHealthCheckResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ShadowHealthCheckResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShadowHealthCheckResponse, a, b2);
      }
    };
    ShadowHealthCheckResponse.runtime = proto3;
    ShadowHealthCheckResponse.typeName = "aiserver.v1.ShadowHealthCheckResponse";
    ShadowHealthCheckResponse.fields = proto3.util.newFieldList(() => []);
    SwSyncIndexRequest = class _SwSyncIndexRequest extends Message {
      constructor(data) {
        super();
        this.pathEncryptionKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwSyncIndexRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwSyncIndexRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwSyncIndexRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwSyncIndexRequest, a, b2);
      }
    };
    SwSyncIndexRequest.runtime = proto3;
    SwSyncIndexRequest.typeName = "aiserver.v1.SwSyncIndexRequest";
    SwSyncIndexRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository_info", kind: "message", T: RepositoryInfo },
      {
        no: 2,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "indexing_progress_threshold", kind: "scalar", T: 1, opt: true }
    ]);
    SwSyncIndexResponse = class _SwSyncIndexResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SwSyncIndexResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SwSyncIndexResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SwSyncIndexResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SwSyncIndexResponse, a, b2);
      }
    };
    SwSyncIndexResponse.runtime = proto3;
    SwSyncIndexResponse.typeName = "aiserver.v1.SwSyncIndexResponse";
    SwSyncIndexResponse.fields = proto3.util.newFieldList(() => []);
    GetLintsForChangeRequest = class _GetLintsForChangeRequest extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.includeQuickFixes = false;
        this.doNotUseInProdNewFilesShouldBeTemporarilyCreatedForIncreasedAccuracy = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeRequest, a, b2);
      }
    };
    GetLintsForChangeRequest.runtime = proto3;
    GetLintsForChangeRequest.typeName = "aiserver.v1.GetLintsForChangeRequest";
    GetLintsForChangeRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: GetLintsForChangeRequest_File, repeated: true },
      {
        no: 2,
        name: "include_quick_fixes",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "do_not_use_in_prod_new_files_should_be_temporarily_created_for_increased_accuracy",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetLintsForChangeRequest_File = class _GetLintsForChangeRequest_File extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.initialContent = "";
        this.finalContent = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeRequest_File().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeRequest_File().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeRequest_File().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeRequest_File, a, b2);
      }
    };
    GetLintsForChangeRequest_File.runtime = proto3;
    GetLintsForChangeRequest_File.typeName = "aiserver.v1.GetLintsForChangeRequest.File";
    GetLintsForChangeRequest_File.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "initial_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "final_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "get_all_lints_not_just_delta_lints_for_ranges_in_final_model", kind: "message", T: GetLintsForChangeRequest_File_RangeCollection, opt: true }
    ]);
    GetLintsForChangeRequest_File_RangeCollection = class _GetLintsForChangeRequest_File_RangeCollection extends Message {
      constructor(data) {
        super();
        this.ranges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeRequest_File_RangeCollection().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeRequest_File_RangeCollection().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeRequest_File_RangeCollection().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeRequest_File_RangeCollection, a, b2);
      }
    };
    GetLintsForChangeRequest_File_RangeCollection.runtime = proto3;
    GetLintsForChangeRequest_File_RangeCollection.typeName = "aiserver.v1.GetLintsForChangeRequest.File.RangeCollection";
    GetLintsForChangeRequest_File_RangeCollection.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "ranges", kind: "message", T: GetLintsForChangeRequest_File_IRange, repeated: true }
    ]);
    GetLintsForChangeRequest_File_IRange = class _GetLintsForChangeRequest_File_IRange extends Message {
      constructor(data) {
        super();
        this.startLineNumber = 0;
        this.startColumn = 0;
        this.endLineNumber = 0;
        this.endColumn = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeRequest_File_IRange().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeRequest_File_IRange().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeRequest_File_IRange().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeRequest_File_IRange, a, b2);
      }
    };
    GetLintsForChangeRequest_File_IRange.runtime = proto3;
    GetLintsForChangeRequest_File_IRange.typeName = "aiserver.v1.GetLintsForChangeRequest.File.IRange";
    GetLintsForChangeRequest_File_IRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "start_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "end_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_column",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetLintsForChangeResponse = class _GetLintsForChangeResponse extends Message {
      constructor(data) {
        super();
        this.lints = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeResponse, a, b2);
      }
    };
    GetLintsForChangeResponse.runtime = proto3;
    GetLintsForChangeResponse.typeName = "aiserver.v1.GetLintsForChangeResponse";
    GetLintsForChangeResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "lints", kind: "message", T: GetLintsForChangeResponse_Lint, repeated: true }
    ]);
    GetLintsForChangeResponse_Lint = class _GetLintsForChangeResponse_Lint extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.severity = "";
        this.relativeWorkspacePath = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        this.quickFixes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeResponse_Lint().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeResponse_Lint().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeResponse_Lint().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeResponse_Lint, a, b2);
      }
    };
    GetLintsForChangeResponse_Lint.runtime = proto3;
    GetLintsForChangeResponse_Lint.typeName = "aiserver.v1.GetLintsForChangeResponse.Lint";
    GetLintsForChangeResponse_Lint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "severity",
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
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 9, name: "quick_fixes", kind: "message", T: GetLintsForChangeResponse_Lint_QuickFix, repeated: true }
    ]);
    GetLintsForChangeResponse_Lint_QuickFix = class _GetLintsForChangeResponse_Lint_QuickFix extends Message {
      constructor(data) {
        super();
        this.message = "";
        this.kind = "";
        this.isPreferred = false;
        this.edits = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeResponse_Lint_QuickFix().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeResponse_Lint_QuickFix().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeResponse_Lint_QuickFix().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeResponse_Lint_QuickFix, a, b2);
      }
    };
    GetLintsForChangeResponse_Lint_QuickFix.runtime = proto3;
    GetLintsForChangeResponse_Lint_QuickFix.typeName = "aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix";
    GetLintsForChangeResponse_Lint_QuickFix.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_preferred",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "edits", kind: "message", T: GetLintsForChangeResponse_Lint_QuickFix_Edit, repeated: true }
    ]);
    GetLintsForChangeResponse_Lint_QuickFix_Edit = class _GetLintsForChangeResponse_Lint_QuickFix_Edit extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.text = "";
        this.startLineNumberOneIndexed = 0;
        this.startColumnOneIndexed = 0;
        this.endLineNumberInclusiveOneIndexed = 0;
        this.endColumnOneIndexed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetLintsForChangeResponse_Lint_QuickFix_Edit().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetLintsForChangeResponse_Lint_QuickFix_Edit().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetLintsForChangeResponse_Lint_QuickFix_Edit().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLintsForChangeResponse_Lint_QuickFix_Edit, a, b2);
      }
    };
    GetLintsForChangeResponse_Lint_QuickFix_Edit.runtime = proto3;
    GetLintsForChangeResponse_Lint_QuickFix_Edit.typeName = "aiserver.v1.GetLintsForChangeResponse.Lint.QuickFix.Edit";
    GetLintsForChangeResponse_Lint_QuickFix_Edit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_line_number_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "start_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "end_line_number_inclusive_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "end_column_one_indexed",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
  }
});

