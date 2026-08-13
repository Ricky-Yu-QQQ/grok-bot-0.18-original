// ../packages/proto/dist/generated/aiserver/v1/scm_pb.js
var SCMPullRequestState, SCMMergeability, SCMCiStatus, SCMPullRequestDiffFileStatus, SCMMergeMethod, SCMPullRequestStackSource, PullRequestFileContentsStatus, CheckLogExcerptStatus, GetPullRequestRequest, GetPullRequestResponse, GetPullRequestStackRequest, GetPullRequestStackResponse, SCMPullRequestStack, SCMPullRequestStackMember, SCMPullRequestStackEdge, BatchGetPullRequestsRequest, BatchGetPullRequestsResponse, BatchGetPullRequestStatusRequest, BatchGetPullRequestStatusResponse, SCMPullRequestStatus, SCMPullRequest, SCMPullRequestReviewer, SCMPullRequestRequestedReviewer, GetPullRequestDiffRequest, GetPullRequestFileContentsRequest, GetPullRequestFileContentsResponse, GetPullRequestChecksRequest, GetPullRequestChecksResponse, PRCheckStatus, PRCheckAnnotation, PRCheck, GetSCMPullRequestCommitsRequest, GetSCMPullRequestCommitsResponse, SCMPullRequestCommit, SCMPullRequestCommitUser, GetSCMPullRequestTimelineEventsRequest, GetSCMPullRequestTimelineEventsResponse, SCMPullRequestTimelineEvent, SCMPullRequestTimelineActor, GetPullRequestDiffResponse, GetBranchComparisonRequest, GetBranchComparisonResponse, SCMGetPullRequestForBranchRequest, SCMGetPullRequestForBranchResponse, SCMBranchRef, SCMBatchGetPullRequestForBranchRequest, SCMBranchPullRequests, SCMBatchGetPullRequestForBranchResponse, SCMPullRequestDiffFile, SCMMergePullRequestRequest, SCMMergePullRequestResponse, SCMUpdatePullRequestTitleRequest, SCMUpdatePullRequestTitleResponse, SCMMakePullRequestReadyRequest, SCMMakePullRequestReadyResponse, SCMClosePullRequestRequest, SCMClosePullRequestResponse, SCMReopenPullRequestRequest, SCMReopenPullRequestResponse, SCMEnablePullRequestAutoMergeRequest, SCMEnablePullRequestAutoMergeResponse, SCMDisablePullRequestAutoMergeRequest, SCMDisablePullRequestAutoMergeResponse, GetPullRequestCheckLogExcerptRequest, GetPullRequestCodeownersRequest, PullRequestPathCodeowners, GetPullRequestCodeownersResponse, StreamPullRequestUpdatesRequest, PullRequestUpdatedNotification, PullRequestUpdatesHeartbeat, PullRequestUpdatedEvent, GetPullRequestCheckLogExcerptResponse;
var init_scm_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/scm_pb.js"() {
    "use strict";
    init_esm();
    (function(SCMPullRequestState2) {
      SCMPullRequestState2[SCMPullRequestState2["SCM_PULL_REQUEST_STATE_UNSPECIFIED"] = 0] = "SCM_PULL_REQUEST_STATE_UNSPECIFIED";
      SCMPullRequestState2[SCMPullRequestState2["SCM_PULL_REQUEST_STATE_OPEN"] = 1] = "SCM_PULL_REQUEST_STATE_OPEN";
      SCMPullRequestState2[SCMPullRequestState2["SCM_PULL_REQUEST_STATE_CLOSED"] = 2] = "SCM_PULL_REQUEST_STATE_CLOSED";
      SCMPullRequestState2[SCMPullRequestState2["SCM_PULL_REQUEST_STATE_MERGED"] = 3] = "SCM_PULL_REQUEST_STATE_MERGED";
    })(SCMPullRequestState || (SCMPullRequestState = {}));
    proto3.util.setEnumType(SCMPullRequestState, "aiserver.v1.SCMPullRequestState", [
      { no: 0, name: "SCM_PULL_REQUEST_STATE_UNSPECIFIED" },
      { no: 1, name: "SCM_PULL_REQUEST_STATE_OPEN" },
      { no: 2, name: "SCM_PULL_REQUEST_STATE_CLOSED" },
      { no: 3, name: "SCM_PULL_REQUEST_STATE_MERGED" }
    ]);
    (function(SCMMergeability2) {
      SCMMergeability2[SCMMergeability2["SCM_MERGEABILITY_UNSPECIFIED"] = 0] = "SCM_MERGEABILITY_UNSPECIFIED";
      SCMMergeability2[SCMMergeability2["SCM_MERGEABILITY_UNKNOWN"] = 1] = "SCM_MERGEABILITY_UNKNOWN";
      SCMMergeability2[SCMMergeability2["SCM_MERGEABILITY_MERGEABLE"] = 2] = "SCM_MERGEABILITY_MERGEABLE";
      SCMMergeability2[SCMMergeability2["SCM_MERGEABILITY_CONFLICTING"] = 3] = "SCM_MERGEABILITY_CONFLICTING";
    })(SCMMergeability || (SCMMergeability = {}));
    proto3.util.setEnumType(SCMMergeability, "aiserver.v1.SCMMergeability", [
      { no: 0, name: "SCM_MERGEABILITY_UNSPECIFIED" },
      { no: 1, name: "SCM_MERGEABILITY_UNKNOWN" },
      { no: 2, name: "SCM_MERGEABILITY_MERGEABLE" },
      { no: 3, name: "SCM_MERGEABILITY_CONFLICTING" }
    ]);
    (function(SCMCiStatus2) {
      SCMCiStatus2[SCMCiStatus2["SCM_CI_STATUS_UNSPECIFIED"] = 0] = "SCM_CI_STATUS_UNSPECIFIED";
      SCMCiStatus2[SCMCiStatus2["SCM_CI_STATUS_UNKNOWN"] = 1] = "SCM_CI_STATUS_UNKNOWN";
      SCMCiStatus2[SCMCiStatus2["SCM_CI_STATUS_SUCCESS"] = 2] = "SCM_CI_STATUS_SUCCESS";
      SCMCiStatus2[SCMCiStatus2["SCM_CI_STATUS_FAILURE"] = 3] = "SCM_CI_STATUS_FAILURE";
      SCMCiStatus2[SCMCiStatus2["SCM_CI_STATUS_PENDING"] = 4] = "SCM_CI_STATUS_PENDING";
    })(SCMCiStatus || (SCMCiStatus = {}));
    proto3.util.setEnumType(SCMCiStatus, "aiserver.v1.SCMCiStatus", [
      { no: 0, name: "SCM_CI_STATUS_UNSPECIFIED" },
      { no: 1, name: "SCM_CI_STATUS_UNKNOWN" },
      { no: 2, name: "SCM_CI_STATUS_SUCCESS" },
      { no: 3, name: "SCM_CI_STATUS_FAILURE" },
      { no: 4, name: "SCM_CI_STATUS_PENDING" }
    ]);
    (function(SCMPullRequestDiffFileStatus2) {
      SCMPullRequestDiffFileStatus2[SCMPullRequestDiffFileStatus2["SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED"] = 0] = "SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED";
      SCMPullRequestDiffFileStatus2[SCMPullRequestDiffFileStatus2["SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED"] = 1] = "SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED";
      SCMPullRequestDiffFileStatus2[SCMPullRequestDiffFileStatus2["SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED"] = 2] = "SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED";
      SCMPullRequestDiffFileStatus2[SCMPullRequestDiffFileStatus2["SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED"] = 3] = "SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED";
      SCMPullRequestDiffFileStatus2[SCMPullRequestDiffFileStatus2["SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED"] = 4] = "SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED";
    })(SCMPullRequestDiffFileStatus || (SCMPullRequestDiffFileStatus = {}));
    proto3.util.setEnumType(SCMPullRequestDiffFileStatus, "aiserver.v1.SCMPullRequestDiffFileStatus", [
      { no: 0, name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED" },
      { no: 1, name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_ADDED" },
      { no: 2, name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_DELETED" },
      { no: 3, name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_MODIFIED" },
      { no: 4, name: "SCM_PULL_REQUEST_DIFF_FILE_STATUS_RENAMED" }
    ]);
    (function(SCMMergeMethod2) {
      SCMMergeMethod2[SCMMergeMethod2["SCM_MERGE_METHOD_UNSPECIFIED"] = 0] = "SCM_MERGE_METHOD_UNSPECIFIED";
      SCMMergeMethod2[SCMMergeMethod2["SCM_MERGE_METHOD_MERGE"] = 1] = "SCM_MERGE_METHOD_MERGE";
      SCMMergeMethod2[SCMMergeMethod2["SCM_MERGE_METHOD_SQUASH"] = 2] = "SCM_MERGE_METHOD_SQUASH";
      SCMMergeMethod2[SCMMergeMethod2["SCM_MERGE_METHOD_REBASE"] = 3] = "SCM_MERGE_METHOD_REBASE";
    })(SCMMergeMethod || (SCMMergeMethod = {}));
    proto3.util.setEnumType(SCMMergeMethod, "aiserver.v1.SCMMergeMethod", [
      { no: 0, name: "SCM_MERGE_METHOD_UNSPECIFIED" },
      { no: 1, name: "SCM_MERGE_METHOD_MERGE" },
      { no: 2, name: "SCM_MERGE_METHOD_SQUASH" },
      { no: 3, name: "SCM_MERGE_METHOD_REBASE" }
    ]);
    (function(SCMPullRequestStackSource2) {
      SCMPullRequestStackSource2[SCMPullRequestStackSource2["SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED"] = 0] = "SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED";
      SCMPullRequestStackSource2[SCMPullRequestStackSource2["SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN"] = 1] = "SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN";
      SCMPullRequestStackSource2[SCMPullRequestStackSource2["SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE"] = 2] = "SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE";
      SCMPullRequestStackSource2[SCMPullRequestStackSource2["SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE"] = 3] = "SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE";
    })(SCMPullRequestStackSource || (SCMPullRequestStackSource = {}));
    proto3.util.setEnumType(SCMPullRequestStackSource, "aiserver.v1.SCMPullRequestStackSource", [
      { no: 0, name: "SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED" },
      { no: 1, name: "SCM_PULL_REQUEST_STACK_SOURCE_ORIGIN" },
      { no: 2, name: "SCM_PULL_REQUEST_STACK_SOURCE_GRAPHITE" },
      { no: 3, name: "SCM_PULL_REQUEST_STACK_SOURCE_GITHUB_NATIVE" }
    ]);
    (function(PullRequestFileContentsStatus2) {
      PullRequestFileContentsStatus2[PullRequestFileContentsStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PullRequestFileContentsStatus2[PullRequestFileContentsStatus2["OK"] = 1] = "OK";
      PullRequestFileContentsStatus2[PullRequestFileContentsStatus2["NOT_FOUND"] = 2] = "NOT_FOUND";
      PullRequestFileContentsStatus2[PullRequestFileContentsStatus2["TOO_LARGE"] = 3] = "TOO_LARGE";
      PullRequestFileContentsStatus2[PullRequestFileContentsStatus2["NOT_SUPPORTED"] = 4] = "NOT_SUPPORTED";
      PullRequestFileContentsStatus2[PullRequestFileContentsStatus2["ERROR"] = 5] = "ERROR";
    })(PullRequestFileContentsStatus || (PullRequestFileContentsStatus = {}));
    proto3.util.setEnumType(PullRequestFileContentsStatus, "aiserver.v1.PullRequestFileContentsStatus", [
      { no: 0, name: "PULL_REQUEST_FILE_CONTENTS_STATUS_UNSPECIFIED" },
      { no: 1, name: "PULL_REQUEST_FILE_CONTENTS_STATUS_OK" },
      { no: 2, name: "PULL_REQUEST_FILE_CONTENTS_STATUS_NOT_FOUND" },
      { no: 3, name: "PULL_REQUEST_FILE_CONTENTS_STATUS_TOO_LARGE" },
      { no: 4, name: "PULL_REQUEST_FILE_CONTENTS_STATUS_NOT_SUPPORTED" },
      { no: 5, name: "PULL_REQUEST_FILE_CONTENTS_STATUS_ERROR" }
    ]);
    (function(CheckLogExcerptStatus2) {
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["OK"] = 1] = "OK";
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["NOT_SUPPORTED"] = 2] = "NOT_SUPPORTED";
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["NOT_FOUND"] = 3] = "NOT_FOUND";
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["INSUFFICIENT_PERMISSIONS"] = 4] = "INSUFFICIENT_PERMISSIONS";
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["AUTH_REQUIRED"] = 5] = "AUTH_REQUIRED";
      CheckLogExcerptStatus2[CheckLogExcerptStatus2["ERROR"] = 6] = "ERROR";
    })(CheckLogExcerptStatus || (CheckLogExcerptStatus = {}));
    proto3.util.setEnumType(CheckLogExcerptStatus, "aiserver.v1.CheckLogExcerptStatus", [
      { no: 0, name: "CHECK_LOG_EXCERPT_STATUS_UNSPECIFIED" },
      { no: 1, name: "CHECK_LOG_EXCERPT_STATUS_OK" },
      { no: 2, name: "CHECK_LOG_EXCERPT_STATUS_NOT_SUPPORTED" },
      { no: 3, name: "CHECK_LOG_EXCERPT_STATUS_NOT_FOUND" },
      { no: 4, name: "CHECK_LOG_EXCERPT_STATUS_INSUFFICIENT_PERMISSIONS" },
      { no: 5, name: "CHECK_LOG_EXCERPT_STATUS_AUTH_REQUIRED" },
      { no: 6, name: "CHECK_LOG_EXCERPT_STATUS_ERROR" }
    ]);
    GetPullRequestRequest = class _GetPullRequestRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestRequest, a, b2);
      }
    };
    GetPullRequestRequest.runtime = proto3;
    GetPullRequestRequest.typeName = "aiserver.v1.GetPullRequestRequest";
    GetPullRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetPullRequestResponse = class _GetPullRequestResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestResponse, a, b2);
      }
    };
    GetPullRequestResponse.runtime = proto3;
    GetPullRequestResponse.typeName = "aiserver.v1.GetPullRequestResponse";
    GetPullRequestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pull_request", kind: "message", T: SCMPullRequest }
    ]);
    GetPullRequestStackRequest = class _GetPullRequestStackRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestStackRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestStackRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestStackRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestStackRequest, a, b2);
      }
    };
    GetPullRequestStackRequest.runtime = proto3;
    GetPullRequestStackRequest.typeName = "aiserver.v1.GetPullRequestStackRequest";
    GetPullRequestStackRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPullRequestStackResponse = class _GetPullRequestStackResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestStackResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestStackResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestStackResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestStackResponse, a, b2);
      }
    };
    GetPullRequestStackResponse.runtime = proto3;
    GetPullRequestStackResponse.typeName = "aiserver.v1.GetPullRequestStackResponse";
    GetPullRequestStackResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "stack", kind: "message", T: SCMPullRequestStack, opt: true }
    ]);
    SCMPullRequestStack = class _SCMPullRequestStack extends Message {
      constructor(data) {
        super();
        this.source = SCMPullRequestStackSource.SCM_PULL_REQUEST_STACK_SOURCE_UNSPECIFIED;
        this.members = [];
        this.edges = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestStack().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestStack().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestStack().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStack, a, b2);
      }
    };
    SCMPullRequestStack.runtime = proto3;
    SCMPullRequestStack.typeName = "aiserver.v1.SCMPullRequestStack";
    SCMPullRequestStack.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "source", kind: "enum", T: proto3.getEnumType(SCMPullRequestStackSource) },
      { no: 2, name: "members", kind: "message", T: SCMPullRequestStackMember, repeated: true },
      { no: 3, name: "edges", kind: "message", T: SCMPullRequestStackEdge, repeated: true },
      { no: 4, name: "base_ref_name", kind: "scalar", T: 9, opt: true }
    ]);
    SCMPullRequestStackMember = class _SCMPullRequestStackMember extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestStackMember().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestStackMember().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestStackMember().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStackMember, a, b2);
      }
    };
    SCMPullRequestStackMember.runtime = proto3;
    SCMPullRequestStackMember.typeName = "aiserver.v1.SCMPullRequestStackMember";
    SCMPullRequestStackMember.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pull_request", kind: "message", T: SCMPullRequest },
      { no: 2, name: "position", kind: "scalar", T: 5, opt: true }
    ]);
    SCMPullRequestStackEdge = class _SCMPullRequestStackEdge extends Message {
      constructor(data) {
        super();
        this.parentPrUrl = "";
        this.childPrUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestStackEdge().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestStackEdge().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestStackEdge().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStackEdge, a, b2);
      }
    };
    SCMPullRequestStackEdge.runtime = proto3;
    SCMPullRequestStackEdge.typeName = "aiserver.v1.SCMPullRequestStackEdge";
    SCMPullRequestStackEdge.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parent_pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "child_pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BatchGetPullRequestsRequest = class _BatchGetPullRequestsRequest extends Message {
      constructor(data) {
        super();
        this.prUrls = [];
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BatchGetPullRequestsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BatchGetPullRequestsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BatchGetPullRequestsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestsRequest, a, b2);
      }
    };
    BatchGetPullRequestsRequest.runtime = proto3;
    BatchGetPullRequestsRequest.typeName = "aiserver.v1.BatchGetPullRequestsRequest";
    BatchGetPullRequestsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_urls", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BatchGetPullRequestsResponse = class _BatchGetPullRequestsResponse extends Message {
      constructor(data) {
        super();
        this.pullRequests = {};
        this.failedPrUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BatchGetPullRequestsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BatchGetPullRequestsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BatchGetPullRequestsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestsResponse, a, b2);
      }
    };
    BatchGetPullRequestsResponse.runtime = proto3;
    BatchGetPullRequestsResponse.typeName = "aiserver.v1.BatchGetPullRequestsResponse";
    BatchGetPullRequestsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pull_requests", kind: "map", K: 9, V: { kind: "message", T: SCMPullRequest } },
      { no: 2, name: "failed_pr_urls", kind: "scalar", T: 9, repeated: true }
    ]);
    BatchGetPullRequestStatusRequest = class _BatchGetPullRequestStatusRequest extends Message {
      constructor(data) {
        super();
        this.prUrls = [];
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BatchGetPullRequestStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BatchGetPullRequestStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BatchGetPullRequestStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestStatusRequest, a, b2);
      }
    };
    BatchGetPullRequestStatusRequest.runtime = proto3;
    BatchGetPullRequestStatusRequest.typeName = "aiserver.v1.BatchGetPullRequestStatusRequest";
    BatchGetPullRequestStatusRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_urls", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BatchGetPullRequestStatusResponse = class _BatchGetPullRequestStatusResponse extends Message {
      constructor(data) {
        super();
        this.statuses = {};
        this.failedPrUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BatchGetPullRequestStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BatchGetPullRequestStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BatchGetPullRequestStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchGetPullRequestStatusResponse, a, b2);
      }
    };
    BatchGetPullRequestStatusResponse.runtime = proto3;
    BatchGetPullRequestStatusResponse.typeName = "aiserver.v1.BatchGetPullRequestStatusResponse";
    BatchGetPullRequestStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "statuses", kind: "map", K: 9, V: { kind: "message", T: SCMPullRequestStatus } },
      { no: 2, name: "failed_pr_urls", kind: "scalar", T: 9, repeated: true }
    ]);
    SCMPullRequestStatus = class _SCMPullRequestStatus extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.state = SCMPullRequestState.SCM_PULL_REQUEST_STATE_UNSPECIFIED;
        this.isMerged = false;
        this.isDraft = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestStatus, a, b2);
      }
    };
    SCMPullRequestStatus.runtime = proto3;
    SCMPullRequestStatus.typeName = "aiserver.v1.SCMPullRequestStatus";
    SCMPullRequestStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "state", kind: "enum", T: proto3.getEnumType(SCMPullRequestState) },
      {
        no: 3,
        name: "is_merged",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "is_draft",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "degraded_by_rate_limit", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "updated_at", kind: "scalar", T: 9, opt: true }
    ]);
    SCMPullRequest = class _SCMPullRequest extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.prUrl = "";
        this.number = 0;
        this.title = "";
        this.state = SCMPullRequestState.SCM_PULL_REQUEST_STATE_UNSPECIFIED;
        this.isMerged = false;
        this.isDraft = false;
        this.repository = "";
        this.mergeable = SCMMergeability.SCM_MERGEABILITY_UNSPECIFIED;
        this.mergeStateStatus = "";
        this.ciStatus = SCMCiStatus.SCM_CI_STATUS_UNSPECIFIED;
        this.isAutoMergeEnabled = false;
        this.reviewers = [];
        this.requestedReviewers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequest, a, b2);
      }
    };
    SCMPullRequest.runtime = proto3;
    SCMPullRequest.typeName = "aiserver.v1.SCMPullRequest";
    SCMPullRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "state", kind: "enum", T: proto3.getEnumType(SCMPullRequestState) },
      {
        no: 6,
        name: "is_merged",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "is_draft",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 8,
        name: "repository",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 9, name: "head_ref_name", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "base_ref_name", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "mergeable", kind: "enum", T: proto3.getEnumType(SCMMergeability) },
      {
        no: 12,
        name: "merge_state_status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 13, name: "review_decision", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "ci_status", kind: "enum", T: proto3.getEnumType(SCMCiStatus) },
      { no: 15, name: "author_login", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "created_at", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "updated_at", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "merged_at", kind: "scalar", T: 9, opt: true },
      { no: 19, name: "closed_at", kind: "scalar", T: 9, opt: true },
      {
        no: 20,
        name: "is_auto_merge_enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 21, name: "viewer_can_enable_auto_merge", kind: "scalar", T: 8, opt: true },
      { no: 22, name: "body", kind: "scalar", T: 9, opt: true },
      { no: 23, name: "commit_count", kind: "scalar", T: 5, opt: true },
      { no: 24, name: "review_count", kind: "scalar", T: 5, opt: true },
      { no: 25, name: "reviewers", kind: "message", T: SCMPullRequestReviewer, repeated: true },
      { no: 26, name: "requested_reviewers", kind: "message", T: SCMPullRequestRequestedReviewer, repeated: true },
      { no: 27, name: "merge_status_degraded_by_rate_limit", kind: "scalar", T: 8, opt: true }
    ]);
    SCMPullRequestReviewer = class _SCMPullRequestReviewer extends Message {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestReviewer().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestReviewer().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestReviewer().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestReviewer, a, b2);
      }
    };
    SCMPullRequestReviewer.runtime = proto3;
    SCMPullRequestReviewer.typeName = "aiserver.v1.SCMPullRequestReviewer";
    SCMPullRequestReviewer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "login",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "avatar_url", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "state", kind: "scalar", T: 9, opt: true }
    ]);
    SCMPullRequestRequestedReviewer = class _SCMPullRequestRequestedReviewer extends Message {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestRequestedReviewer().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestRequestedReviewer().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestRequestedReviewer().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestRequestedReviewer, a, b2);
      }
    };
    SCMPullRequestRequestedReviewer.runtime = proto3;
    SCMPullRequestRequestedReviewer.typeName = "aiserver.v1.SCMPullRequestRequestedReviewer";
    SCMPullRequestRequestedReviewer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "login",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "avatar_url", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "kind", kind: "scalar", T: 9, opt: true }
    ]);
    GetPullRequestDiffRequest = class _GetPullRequestDiffRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestDiffRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestDiffRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestDiffRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiffRequest, a, b2);
      }
    };
    GetPullRequestDiffRequest.runtime = proto3;
    GetPullRequestDiffRequest.typeName = "aiserver.v1.GetPullRequestDiffRequest";
    GetPullRequestDiffRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPullRequestFileContentsRequest = class _GetPullRequestFileContentsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.path = "";
        this.ref = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestFileContentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestFileContentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestFileContentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestFileContentsRequest, a, b2);
      }
    };
    GetPullRequestFileContentsRequest.runtime = proto3;
    GetPullRequestFileContentsRequest.typeName = "aiserver.v1.GetPullRequestFileContentsRequest";
    GetPullRequestFileContentsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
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
      {
        no: 3,
        name: "ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "max_bytes", kind: "scalar", T: 13, opt: true }
    ]);
    GetPullRequestFileContentsResponse = class _GetPullRequestFileContentsResponse extends Message {
      constructor(data) {
        super();
        this.status = PullRequestFileContentsStatus.UNSPECIFIED;
        this.contentBase64 = "";
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestFileContentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestFileContentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestFileContentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestFileContentsResponse, a, b2);
      }
    };
    GetPullRequestFileContentsResponse.runtime = proto3;
    GetPullRequestFileContentsResponse.typeName = "aiserver.v1.GetPullRequestFileContentsResponse";
    GetPullRequestFileContentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(PullRequestFileContentsStatus) },
      {
        no: 2,
        name: "content_base64",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "size_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    GetPullRequestChecksRequest = class _GetPullRequestChecksRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestChecksRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestChecksRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestChecksRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestChecksRequest, a, b2);
      }
    };
    GetPullRequestChecksRequest.runtime = proto3;
    GetPullRequestChecksRequest.typeName = "aiserver.v1.GetPullRequestChecksRequest";
    GetPullRequestChecksRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetPullRequestChecksResponse = class _GetPullRequestChecksResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestChecksResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestChecksResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestChecksResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestChecksResponse, a, b2);
      }
    };
    GetPullRequestChecksResponse.runtime = proto3;
    GetPullRequestChecksResponse.typeName = "aiserver.v1.GetPullRequestChecksResponse";
    GetPullRequestChecksResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "check_status", kind: "message", T: PRCheckStatus, opt: true }
    ]);
    PRCheckStatus = class _PRCheckStatus extends Message {
      constructor(data) {
        super();
        this.overallState = "";
        this.successCount = 0;
        this.failureCount = 0;
        this.pendingCount = 0;
        this.neutralCount = 0;
        this.skippedCount = 0;
        this.totalCount = 0;
        this.checks = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRCheckStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRCheckStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRCheckStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCheckStatus, a, b2);
      }
    };
    PRCheckStatus.runtime = proto3;
    PRCheckStatus.typeName = "aiserver.v1.PRCheckStatus";
    PRCheckStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "overall_state",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "success_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "failure_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "pending_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "neutral_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "skipped_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 7,
        name: "total_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 8, name: "checks", kind: "message", T: PRCheck, repeated: true },
      { no: 9, name: "required_failure_count", kind: "scalar", T: 5, opt: true },
      { no: 10, name: "required_pending_count", kind: "scalar", T: 5, opt: true }
    ]);
    PRCheckAnnotation = class _PRCheckAnnotation extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRCheckAnnotation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRCheckAnnotation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRCheckAnnotation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCheckAnnotation, a, b2);
      }
    };
    PRCheckAnnotation.runtime = proto3;
    PRCheckAnnotation.typeName = "aiserver.v1.PRCheckAnnotation";
    PRCheckAnnotation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "start_line", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "end_line", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "annotation_level", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "title", kind: "scalar", T: 9, opt: true },
      {
        no: 6,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PRCheck = class _PRCheck extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.status = "";
        this.canRerun = false;
        this.annotations = [];
        this.annotationsTruncated = false;
        this.isRequired = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRCheck().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRCheck().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRCheck().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCheck, a, b2);
      }
    };
    PRCheck.runtime = proto3;
    PRCheck.typeName = "aiserver.v1.PRCheck";
    PRCheck.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "status",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "details_url", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "started_at", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "completed_at", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "provider", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "provider_check_id", kind: "scalar", T: 9, opt: true },
      {
        no: 9,
        name: "can_rerun",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "rerun_disabled_reason", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "annotations", kind: "message", T: PRCheckAnnotation, repeated: true },
      {
        no: 12,
        name: "annotations_truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 13,
        name: "is_required",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetSCMPullRequestCommitsRequest = class _GetSCMPullRequestCommitsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSCMPullRequestCommitsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSCMPullRequestCommitsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSCMPullRequestCommitsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestCommitsRequest, a, b2);
      }
    };
    GetSCMPullRequestCommitsRequest.runtime = proto3;
    GetSCMPullRequestCommitsRequest.typeName = "aiserver.v1.GetSCMPullRequestCommitsRequest";
    GetSCMPullRequestCommitsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "after_cursor", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetSCMPullRequestCommitsResponse = class _GetSCMPullRequestCommitsResponse extends Message {
      constructor(data) {
        super();
        this.commits = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSCMPullRequestCommitsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSCMPullRequestCommitsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSCMPullRequestCommitsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestCommitsResponse, a, b2);
      }
    };
    GetSCMPullRequestCommitsResponse.runtime = proto3;
    GetSCMPullRequestCommitsResponse.typeName = "aiserver.v1.GetSCMPullRequestCommitsResponse";
    GetSCMPullRequestCommitsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "commits", kind: "message", T: SCMPullRequestCommit, repeated: true },
      {
        no: 2,
        name: "has_next_page",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "end_cursor", kind: "scalar", T: 9, opt: true }
    ]);
    SCMPullRequestCommit = class _SCMPullRequestCommit extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.additions = 0;
        this.deletions = 0;
        this.authors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestCommit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestCommit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestCommit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestCommit, a, b2);
      }
    };
    SCMPullRequestCommit.runtime = proto3;
    SCMPullRequestCommit.typeName = "aiserver.v1.SCMPullRequestCommit";
    SCMPullRequestCommit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "committed_date", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "additions",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "deletions",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 6, name: "changed_files", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "author", kind: "message", T: SCMPullRequestCommitUser, opt: true },
      { no: 8, name: "committer", kind: "message", T: SCMPullRequestCommitUser, opt: true },
      { no: 9, name: "authors", kind: "message", T: SCMPullRequestCommitUser, repeated: true }
    ]);
    SCMPullRequestCommitUser = class _SCMPullRequestCommitUser extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestCommitUser().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestCommitUser().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestCommitUser().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestCommitUser, a, b2);
      }
    };
    SCMPullRequestCommitUser.runtime = proto3;
    SCMPullRequestCommitUser.typeName = "aiserver.v1.SCMPullRequestCommitUser";
    SCMPullRequestCommitUser.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "email", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "avatar_url", kind: "scalar", T: 9, opt: true }
    ]);
    GetSCMPullRequestTimelineEventsRequest = class _GetSCMPullRequestTimelineEventsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSCMPullRequestTimelineEventsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSCMPullRequestTimelineEventsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSCMPullRequestTimelineEventsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestTimelineEventsRequest, a, b2);
      }
    };
    GetSCMPullRequestTimelineEventsRequest.runtime = proto3;
    GetSCMPullRequestTimelineEventsRequest.typeName = "aiserver.v1.GetSCMPullRequestTimelineEventsRequest";
    GetSCMPullRequestTimelineEventsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "page", kind: "scalar", T: 5, opt: true },
      {
        no: 3,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetSCMPullRequestTimelineEventsResponse = class _GetSCMPullRequestTimelineEventsResponse extends Message {
      constructor(data) {
        super();
        this.events = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetSCMPullRequestTimelineEventsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetSCMPullRequestTimelineEventsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetSCMPullRequestTimelineEventsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetSCMPullRequestTimelineEventsResponse, a, b2);
      }
    };
    GetSCMPullRequestTimelineEventsResponse.runtime = proto3;
    GetSCMPullRequestTimelineEventsResponse.typeName = "aiserver.v1.GetSCMPullRequestTimelineEventsResponse";
    GetSCMPullRequestTimelineEventsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "events", kind: "message", T: SCMPullRequestTimelineEvent, repeated: true },
      {
        no: 2,
        name: "has_next_page",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "next_page", kind: "scalar", T: 5, opt: true }
    ]);
    SCMPullRequestTimelineEvent = class _SCMPullRequestTimelineEvent extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.eventType = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestTimelineEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestTimelineEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestTimelineEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestTimelineEvent, a, b2);
      }
    };
    SCMPullRequestTimelineEvent.runtime = proto3;
    SCMPullRequestTimelineEvent.typeName = "aiserver.v1.SCMPullRequestTimelineEvent";
    SCMPullRequestTimelineEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "event_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "actor", kind: "message", T: SCMPullRequestTimelineActor, opt: true },
      { no: 5, name: "label", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "body", kind: "scalar", T: 9, opt: true }
    ]);
    SCMPullRequestTimelineActor = class _SCMPullRequestTimelineActor extends Message {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestTimelineActor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestTimelineActor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestTimelineActor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestTimelineActor, a, b2);
      }
    };
    SCMPullRequestTimelineActor.runtime = proto3;
    SCMPullRequestTimelineActor.typeName = "aiserver.v1.SCMPullRequestTimelineActor";
    SCMPullRequestTimelineActor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "login",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "avatar_url", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "name", kind: "scalar", T: 9, opt: true }
    ]);
    GetPullRequestDiffResponse = class _GetPullRequestDiffResponse extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.baseSha = "";
        this.headSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestDiffResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestDiffResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestDiffResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiffResponse, a, b2);
      }
    };
    GetPullRequestDiffResponse.runtime = proto3;
    GetPullRequestDiffResponse.typeName = "aiserver.v1.GetPullRequestDiffResponse";
    GetPullRequestDiffResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: SCMPullRequestDiffFile, repeated: true },
      {
        no: 2,
        name: "base_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "head_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "base_ref_name", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "head_ref_name", kind: "scalar", T: 9, opt: true }
    ]);
    GetBranchComparisonRequest = class _GetBranchComparisonRequest extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBranchComparisonRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBranchComparisonRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBranchComparisonRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBranchComparisonRequest, a, b2);
      }
    };
    GetBranchComparisonRequest.runtime = proto3;
    GetBranchComparisonRequest.typeName = "aiserver.v1.GetBranchComparisonRequest";
    GetBranchComparisonRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "base_branch", kind: "scalar", T: 9, opt: true }
    ]);
    GetBranchComparisonResponse = class _GetBranchComparisonResponse extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.baseSha = "";
        this.headSha = "";
        this.baseBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBranchComparisonResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBranchComparisonResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBranchComparisonResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBranchComparisonResponse, a, b2);
      }
    };
    GetBranchComparisonResponse.runtime = proto3;
    GetBranchComparisonResponse.typeName = "aiserver.v1.GetBranchComparisonResponse";
    GetBranchComparisonResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: SCMPullRequestDiffFile, repeated: true },
      {
        no: 2,
        name: "base_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "head_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMGetPullRequestForBranchRequest = class _SCMGetPullRequestForBranchRequest extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMGetPullRequestForBranchRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMGetPullRequestForBranchRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMGetPullRequestForBranchRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMGetPullRequestForBranchRequest, a, b2);
      }
    };
    SCMGetPullRequestForBranchRequest.runtime = proto3;
    SCMGetPullRequestForBranchRequest.typeName = "aiserver.v1.SCMGetPullRequestForBranchRequest";
    SCMGetPullRequestForBranchRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "skip_cache", kind: "scalar", T: 8, opt: true }
    ]);
    SCMGetPullRequestForBranchResponse = class _SCMGetPullRequestForBranchResponse extends Message {
      constructor(data) {
        super();
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMGetPullRequestForBranchResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMGetPullRequestForBranchResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMGetPullRequestForBranchResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMGetPullRequestForBranchResponse, a, b2);
      }
    };
    SCMGetPullRequestForBranchResponse.runtime = proto3;
    SCMGetPullRequestForBranchResponse.typeName = "aiserver.v1.SCMGetPullRequestForBranchResponse";
    SCMGetPullRequestForBranchResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_urls", kind: "scalar", T: 9, repeated: true }
    ]);
    SCMBranchRef = class _SCMBranchRef extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMBranchRef().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMBranchRef().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMBranchRef().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBranchRef, a, b2);
      }
    };
    SCMBranchRef.runtime = proto3;
    SCMBranchRef.typeName = "aiserver.v1.SCMBranchRef";
    SCMBranchRef.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMBatchGetPullRequestForBranchRequest = class _SCMBatchGetPullRequestForBranchRequest extends Message {
      constructor(data) {
        super();
        this.branches = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMBatchGetPullRequestForBranchRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMBatchGetPullRequestForBranchRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMBatchGetPullRequestForBranchRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBatchGetPullRequestForBranchRequest, a, b2);
      }
    };
    SCMBatchGetPullRequestForBranchRequest.runtime = proto3;
    SCMBatchGetPullRequestForBranchRequest.typeName = "aiserver.v1.SCMBatchGetPullRequestForBranchRequest";
    SCMBatchGetPullRequestForBranchRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "branches", kind: "message", T: SCMBranchRef, repeated: true },
      { no: 2, name: "skip_cache", kind: "scalar", T: 8, opt: true }
    ]);
    SCMBranchPullRequests = class _SCMBranchPullRequests extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.branchName = "";
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMBranchPullRequests().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMBranchPullRequests().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMBranchPullRequests().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBranchPullRequests, a, b2);
      }
    };
    SCMBranchPullRequests.runtime = proto3;
    SCMBranchPullRequests.typeName = "aiserver.v1.SCMBranchPullRequests";
    SCMBranchPullRequests.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "pr_urls", kind: "scalar", T: 9, repeated: true }
    ]);
    SCMBatchGetPullRequestForBranchResponse = class _SCMBatchGetPullRequestForBranchResponse extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMBatchGetPullRequestForBranchResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMBatchGetPullRequestForBranchResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMBatchGetPullRequestForBranchResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMBatchGetPullRequestForBranchResponse, a, b2);
      }
    };
    SCMBatchGetPullRequestForBranchResponse.runtime = proto3;
    SCMBatchGetPullRequestForBranchResponse.typeName = "aiserver.v1.SCMBatchGetPullRequestForBranchResponse";
    SCMBatchGetPullRequestForBranchResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: SCMBranchPullRequests, repeated: true }
    ]);
    SCMPullRequestDiffFile = class _SCMPullRequestDiffFile extends Message {
      constructor(data) {
        super();
        this.filename = "";
        this.status = SCMPullRequestDiffFileStatus.SCM_PULL_REQUEST_DIFF_FILE_STATUS_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMPullRequestDiffFile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMPullRequestDiffFile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMPullRequestDiffFile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMPullRequestDiffFile, a, b2);
      }
    };
    SCMPullRequestDiffFile.runtime = proto3;
    SCMPullRequestDiffFile.typeName = "aiserver.v1.SCMPullRequestDiffFile";
    SCMPullRequestDiffFile.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "filename",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "previous_filename", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "status", kind: "enum", T: proto3.getEnumType(SCMPullRequestDiffFileStatus) },
      { no: 4, name: "original_contents", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "modified_contents", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "patch", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "is_generated", kind: "scalar", T: 8, opt: true }
    ]);
    SCMMergePullRequestRequest = class _SCMMergePullRequestRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.mergeMethod = SCMMergeMethod.SCM_MERGE_METHOD_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMMergePullRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMMergePullRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMMergePullRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMergePullRequestRequest, a, b2);
      }
    };
    SCMMergePullRequestRequest.runtime = proto3;
    SCMMergePullRequestRequest.typeName = "aiserver.v1.SCMMergePullRequestRequest";
    SCMMergePullRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "merge_method", kind: "enum", T: proto3.getEnumType(SCMMergeMethod) }
    ]);
    SCMMergePullRequestResponse = class _SCMMergePullRequestResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMMergePullRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMMergePullRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMMergePullRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMergePullRequestResponse, a, b2);
      }
    };
    SCMMergePullRequestResponse.runtime = proto3;
    SCMMergePullRequestResponse.typeName = "aiserver.v1.SCMMergePullRequestResponse";
    SCMMergePullRequestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "pr_node_id", kind: "scalar", T: 9, opt: true }
    ]);
    SCMUpdatePullRequestTitleRequest = class _SCMUpdatePullRequestTitleRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMUpdatePullRequestTitleRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMUpdatePullRequestTitleRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMUpdatePullRequestTitleRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMUpdatePullRequestTitleRequest, a, b2);
      }
    };
    SCMUpdatePullRequestTitleRequest.runtime = proto3;
    SCMUpdatePullRequestTitleRequest.typeName = "aiserver.v1.SCMUpdatePullRequestTitleRequest";
    SCMUpdatePullRequestTitleRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMUpdatePullRequestTitleResponse = class _SCMUpdatePullRequestTitleResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMUpdatePullRequestTitleResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMUpdatePullRequestTitleResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMUpdatePullRequestTitleResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMUpdatePullRequestTitleResponse, a, b2);
      }
    };
    SCMUpdatePullRequestTitleResponse.runtime = proto3;
    SCMUpdatePullRequestTitleResponse.typeName = "aiserver.v1.SCMUpdatePullRequestTitleResponse";
    SCMUpdatePullRequestTitleResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMMakePullRequestReadyRequest = class _SCMMakePullRequestReadyRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMMakePullRequestReadyRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMMakePullRequestReadyRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMMakePullRequestReadyRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMakePullRequestReadyRequest, a, b2);
      }
    };
    SCMMakePullRequestReadyRequest.runtime = proto3;
    SCMMakePullRequestReadyRequest.typeName = "aiserver.v1.SCMMakePullRequestReadyRequest";
    SCMMakePullRequestReadyRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMMakePullRequestReadyResponse = class _SCMMakePullRequestReadyResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMMakePullRequestReadyResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMMakePullRequestReadyResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMMakePullRequestReadyResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMMakePullRequestReadyResponse, a, b2);
      }
    };
    SCMMakePullRequestReadyResponse.runtime = proto3;
    SCMMakePullRequestReadyResponse.typeName = "aiserver.v1.SCMMakePullRequestReadyResponse";
    SCMMakePullRequestReadyResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMClosePullRequestRequest = class _SCMClosePullRequestRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMClosePullRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMClosePullRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMClosePullRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMClosePullRequestRequest, a, b2);
      }
    };
    SCMClosePullRequestRequest.runtime = proto3;
    SCMClosePullRequestRequest.typeName = "aiserver.v1.SCMClosePullRequestRequest";
    SCMClosePullRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMClosePullRequestResponse = class _SCMClosePullRequestResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMClosePullRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMClosePullRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMClosePullRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMClosePullRequestResponse, a, b2);
      }
    };
    SCMClosePullRequestResponse.runtime = proto3;
    SCMClosePullRequestResponse.typeName = "aiserver.v1.SCMClosePullRequestResponse";
    SCMClosePullRequestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMReopenPullRequestRequest = class _SCMReopenPullRequestRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMReopenPullRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMReopenPullRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMReopenPullRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMReopenPullRequestRequest, a, b2);
      }
    };
    SCMReopenPullRequestRequest.runtime = proto3;
    SCMReopenPullRequestRequest.typeName = "aiserver.v1.SCMReopenPullRequestRequest";
    SCMReopenPullRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMReopenPullRequestResponse = class _SCMReopenPullRequestResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMReopenPullRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMReopenPullRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMReopenPullRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMReopenPullRequestResponse, a, b2);
      }
    };
    SCMReopenPullRequestResponse.runtime = proto3;
    SCMReopenPullRequestResponse.typeName = "aiserver.v1.SCMReopenPullRequestResponse";
    SCMReopenPullRequestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMEnablePullRequestAutoMergeRequest = class _SCMEnablePullRequestAutoMergeRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.mergeMethod = SCMMergeMethod.SCM_MERGE_METHOD_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMEnablePullRequestAutoMergeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMEnablePullRequestAutoMergeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMEnablePullRequestAutoMergeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMEnablePullRequestAutoMergeRequest, a, b2);
      }
    };
    SCMEnablePullRequestAutoMergeRequest.runtime = proto3;
    SCMEnablePullRequestAutoMergeRequest.typeName = "aiserver.v1.SCMEnablePullRequestAutoMergeRequest";
    SCMEnablePullRequestAutoMergeRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "merge_method", kind: "enum", T: proto3.getEnumType(SCMMergeMethod) }
    ]);
    SCMEnablePullRequestAutoMergeResponse = class _SCMEnablePullRequestAutoMergeResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMEnablePullRequestAutoMergeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMEnablePullRequestAutoMergeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMEnablePullRequestAutoMergeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMEnablePullRequestAutoMergeResponse, a, b2);
      }
    };
    SCMEnablePullRequestAutoMergeResponse.runtime = proto3;
    SCMEnablePullRequestAutoMergeResponse.typeName = "aiserver.v1.SCMEnablePullRequestAutoMergeResponse";
    SCMEnablePullRequestAutoMergeResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "pr_node_id", kind: "scalar", T: 9, opt: true }
    ]);
    SCMDisablePullRequestAutoMergeRequest = class _SCMDisablePullRequestAutoMergeRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMDisablePullRequestAutoMergeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMDisablePullRequestAutoMergeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMDisablePullRequestAutoMergeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMDisablePullRequestAutoMergeRequest, a, b2);
      }
    };
    SCMDisablePullRequestAutoMergeRequest.runtime = proto3;
    SCMDisablePullRequestAutoMergeRequest.typeName = "aiserver.v1.SCMDisablePullRequestAutoMergeRequest";
    SCMDisablePullRequestAutoMergeRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SCMDisablePullRequestAutoMergeResponse = class _SCMDisablePullRequestAutoMergeResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SCMDisablePullRequestAutoMergeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SCMDisablePullRequestAutoMergeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SCMDisablePullRequestAutoMergeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SCMDisablePullRequestAutoMergeResponse, a, b2);
      }
    };
    SCMDisablePullRequestAutoMergeResponse.runtime = proto3;
    SCMDisablePullRequestAutoMergeResponse.typeName = "aiserver.v1.SCMDisablePullRequestAutoMergeResponse";
    SCMDisablePullRequestAutoMergeResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "pr_node_id", kind: "scalar", T: 9, opt: true }
    ]);
    GetPullRequestCheckLogExcerptRequest = class _GetPullRequestCheckLogExcerptRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.provider = "";
        this.providerCheckId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestCheckLogExcerptRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestCheckLogExcerptRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestCheckLogExcerptRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCheckLogExcerptRequest, a, b2);
      }
    };
    GetPullRequestCheckLogExcerptRequest.runtime = proto3;
    GetPullRequestCheckLogExcerptRequest.typeName = "aiserver.v1.GetPullRequestCheckLogExcerptRequest";
    GetPullRequestCheckLogExcerptRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "provider",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "provider_check_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "max_bytes", kind: "scalar", T: 13, opt: true }
    ]);
    GetPullRequestCodeownersRequest = class _GetPullRequestCodeownersRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.paths = [];
        this.skipCache = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestCodeownersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestCodeownersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestCodeownersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCodeownersRequest, a, b2);
      }
    };
    GetPullRequestCodeownersRequest.runtime = proto3;
    GetPullRequestCodeownersRequest.typeName = "aiserver.v1.GetPullRequestCodeownersRequest";
    GetPullRequestCodeownersRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "paths", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "skip_cache",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    PullRequestPathCodeowners = class _PullRequestPathCodeowners extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.owners = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PullRequestPathCodeowners().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PullRequestPathCodeowners().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PullRequestPathCodeowners().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestPathCodeowners, a, b2);
      }
    };
    PullRequestPathCodeowners.runtime = proto3;
    PullRequestPathCodeowners.typeName = "aiserver.v1.PullRequestPathCodeowners";
    PullRequestPathCodeowners.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "owners", kind: "scalar", T: 9, repeated: true }
    ]);
    GetPullRequestCodeownersResponse = class _GetPullRequestCodeownersResponse extends Message {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestCodeownersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestCodeownersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestCodeownersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCodeownersResponse, a, b2);
      }
    };
    GetPullRequestCodeownersResponse.runtime = proto3;
    GetPullRequestCodeownersResponse.typeName = "aiserver.v1.GetPullRequestCodeownersResponse";
    GetPullRequestCodeownersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "entries", kind: "message", T: PullRequestPathCodeowners, repeated: true }
    ]);
    StreamPullRequestUpdatesRequest = class _StreamPullRequestUpdatesRequest extends Message {
      constructor(data) {
        super();
        this.prUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamPullRequestUpdatesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamPullRequestUpdatesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamPullRequestUpdatesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamPullRequestUpdatesRequest, a, b2);
      }
    };
    StreamPullRequestUpdatesRequest.runtime = proto3;
    StreamPullRequestUpdatesRequest.typeName = "aiserver.v1.StreamPullRequestUpdatesRequest";
    StreamPullRequestUpdatesRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pr_urls", kind: "scalar", T: 9, repeated: true }
    ]);
    PullRequestUpdatedNotification = class _PullRequestUpdatedNotification extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PullRequestUpdatedNotification().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PullRequestUpdatedNotification().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PullRequestUpdatedNotification().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestUpdatedNotification, a, b2);
      }
    };
    PullRequestUpdatedNotification.runtime = proto3;
    PullRequestUpdatedNotification.typeName = "aiserver.v1.PullRequestUpdatedNotification";
    PullRequestUpdatedNotification.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PullRequestUpdatesHeartbeat = class _PullRequestUpdatesHeartbeat extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PullRequestUpdatesHeartbeat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PullRequestUpdatesHeartbeat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PullRequestUpdatesHeartbeat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestUpdatesHeartbeat, a, b2);
      }
    };
    PullRequestUpdatesHeartbeat.runtime = proto3;
    PullRequestUpdatesHeartbeat.typeName = "aiserver.v1.PullRequestUpdatesHeartbeat";
    PullRequestUpdatesHeartbeat.fields = proto3.util.newFieldList(() => []);
    PullRequestUpdatedEvent = class _PullRequestUpdatedEvent extends Message {
      constructor(data) {
        super();
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PullRequestUpdatedEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PullRequestUpdatedEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PullRequestUpdatedEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PullRequestUpdatedEvent, a, b2);
      }
    };
    PullRequestUpdatedEvent.runtime = proto3;
    PullRequestUpdatedEvent.typeName = "aiserver.v1.PullRequestUpdatedEvent";
    PullRequestUpdatedEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "updated", kind: "message", T: PullRequestUpdatedNotification, oneof: "event" },
      { no: 2, name: "heartbeat", kind: "message", T: PullRequestUpdatesHeartbeat, oneof: "event" }
    ]);
    GetPullRequestCheckLogExcerptResponse = class _GetPullRequestCheckLogExcerptResponse extends Message {
      constructor(data) {
        super();
        this.status = CheckLogExcerptStatus.UNSPECIFIED;
        this.excerpt = "";
        this.totalBytes = protoInt64.zero;
        this.truncated = false;
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestCheckLogExcerptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestCheckLogExcerptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestCheckLogExcerptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCheckLogExcerptResponse, a, b2);
      }
    };
    GetPullRequestCheckLogExcerptResponse.runtime = proto3;
    GetPullRequestCheckLogExcerptResponse.typeName = "aiserver.v1.GetPullRequestCheckLogExcerptResponse";
    GetPullRequestCheckLogExcerptResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(CheckLogExcerptStatus) },
      {
        no: 2,
        name: "excerpt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "total_bytes",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 4,
        name: "truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

