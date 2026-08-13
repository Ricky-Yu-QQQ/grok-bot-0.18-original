// ../packages/proto/dist/generated/aiserver/v1/background_composer_pb.js
var ManagerSpawnKind, WakeBackgroundComposerReason, PrCodeTourRevisionStatus, PrCodeTourRevisionSource, BackgroundComposerStatus, CloudAgentWorkflowStatus, BackgroundComposerSource, OwnerType, CloudAgentDashboardRunStatus, CloudAgentDashboardRunSortField, CloudAgentDashboardRunSortDirection, CloudAgentRunEventCategory, CloudAgentRunEventLogLevel, PRStatus, CloudSubagentParentAgentType, CloudSubagentParentSpawnKind, EnsembleStatus, ForkBackgroundComposerMode, StreamConversationPurpose, PlanFollowupType, CloudAgentTimingEventType, GithubAccessErrorType, EnvironmentWriteSource, EnvironmentType, LogicalEnvironmentScope, EnvironmentBuildRowStatus, EnvironmentBuildRowTriggerType, EnvironmentBuildRowSource, EnvironmentBuildRowFailureType, MultiRepoEnvironmentReusePolicy, EnvironmentVersionSourceKind, EnvironmentUpdateEventKind, AutoCreatePrSetting, BackgroundComposerQuickActionExecutionMode, BackgroundComposerQuickActionSubagentTemplateScope, BackgroundComposerQuickActionSubagentTemplateOperation, PRDeploymentState, PRDeploymentStatusState, PushPlatform, StartingMessageType, NextTurnSystemReminderKind, CloudAgentStartupWarningType, ModelRoutingLoadTestCancelOutcome, CloudAgentMemoryDbLogSource, PrivateWorkerListScope, PrivateWorkerPoolScope, PrivateWorkerStatusFilter, AgentStoreKind, AgentStoreSourceKind, AgentStoreEntryKind, AgentStoreDirectoryListingMode, AgentStoreMultipartOperationFailureCode, PromptUploadCompletionStatus, AgentStoreDeleteFileStatus, AgentStoreShareVisibility, ListSharedAgentStoresScope, UpdateBackgroundComposerEnvironmentRequest, UpdateBackgroundComposerEnvironmentResponse, GetOptimizedDiffDetailsRequest, GetOptimizedDiffDetailsResponse, GetOptimizedDiffDetailsResponse_SubmoduleDiff, NotifyBackgroundComposerShownRequest, NotifyBackgroundComposerShownResponse, RenameBackgroundComposerRequest, RenameBackgroundComposerResponse, ReparentBackgroundComposerRequest, ReparentBackgroundComposerResponse, SetWorkerManagerRequest, SetWorkerManagerResponse, ClearWorkerManagerRequest, ClearWorkerManagerResponse, UpdateBackgroundComposerExperimentalModelOptOutRequest, UpdateBackgroundComposerExperimentalModelOptOutResponse, RefreshGithubAccessTokenInBackgroundComposerRequest, RefreshGithubAccessTokenInBackgroundComposerResponse, BackgroundComposerFollowupContent, CreateBackgroundComposerPodRequest, CreateBackgroundComposerPodResponse, PreWarmPodRequest, PreWarmPodResponse, WakeBackgroundComposerRequest, WakeBackgroundComposerResponse, AttachBackgroundComposerPodRequest, AttachBackgroundComposerPodResponse, AttachBackgroundComposerPodResponse_Event, CreateBackgroundComposerPodSnapshotRequest, CreateBackgroundComposerPodSnapshotResponse, ChangeBackgroundComposerSnapshotVisibilityRequest, ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility, ChangeBackgroundComposerSnapshotVisibilityResponse, GetBackgroundComposerSnapshotInfoRequest, GetBackgroundComposerSnapshotInfoResponse, ListBackgroundComposerSnapshotsByBcIdRequest, BackgroundComposerSnapshotSummary, ListBackgroundComposerSnapshotsByBcIdResponse, ListBackgroundComposerSnapshotStatusesByBcIdsRequest, BackgroundComposerSnapshotStatusByBcId, ListBackgroundComposerSnapshotStatusesByBcIdsResponse, GetBackgroundComposerSnapshotStateRequest, GetBackgroundComposerSnapshotStateResponse, WatchBackgroundComposerSnapshotStateRequest, WatchBackgroundComposerSnapshotStateResponse, GetBackgroundComposerChangesHashRequest, GetBackgroundComposerChangesHashResponse, GetBackgroundComposerDiffDetailsRequest, BackgroundComposerFullDiff, GetBackgroundComposerDiffDetailsResponse, ListPrCodeTourRevisionsRequest, PrCodeTourRevisionInfo, ListPrCodeTourRevisionsResponse, SideChatInfo, StartSideChatBackgroundComposerRequest, StartSideChatBackgroundComposerResponse, ListBackgroundComposerChildrenRequest, ListBackgroundComposerChildrenResponse, OwnerIdentifier, OwnerFilter, ListDetailedBackgroundComposersRequest, ListDetailedBackgroundComposersResponse, CloudAgentDashboardRunSort, CloudAgentRunsCursor, CloudAgentDashboardRunFilter, ListCloudAgentRunsForDashboardRequest, CloudAgentDashboardRunRow, ListCloudAgentRunsForDashboardResponse, AggregateCloudAgentRunsForDashboardRequest, CloudAgentDashboardRunDayBucket, AggregateCloudAgentRunsForDashboardResponse, GetCloudAgentRunForDashboardRequest, GetCloudAgentRunForDashboardResponse, CloudAgentRunEvent, ListCloudAgentRunEventsForDashboardRequest, ListCloudAgentRunEventsForDashboardResponse, PauseBackgroundComposerRequest, PauseBackgroundComposerResponse, CancelBackgroundComposerToolCallRequest, CancelBackgroundComposerToolCallResponse, ArchiveBackgroundComposerRequest, ArchiveBackgroundComposerResponse, ArchiveRepoBackgroundComposersRequest, ArchiveRepoBackgroundComposersResponse, DeleteBackgroundComposerRequest, DeleteBackgroundComposerResponse, ResumeBackgroundComposerRequest, ResumeBackgroundComposerResponse, GetCursorServerUrlRequest, GetCursorServerUrlResponse, GetCursorServerUrlResponse_Header, WarmCursorServerDownloadRequest, WarmCursorServerDownloadResponse, MakePRBackgroundComposerRequest, MakePRBackgroundComposerResponse, OpenPRBackgroundComposerRequest, OpenPRBackgroundComposerResponse, ListBackgroundComposersRequest, BackgroundComposer, BackgroundComposerParticipant, NamedAgentProfile, NamedAgentSession, NamedAgent, ListNamedAgentsRequest, ListNamedAgentsResponse, ListNamedAgentSessionsRequest, ListNamedAgentSessionsResponse, EventSubscription, ListEventSubscriptionsRequest, ListEventSubscriptionsResponse, CloseEventSubscriptionRequest, CloseEventSubscriptionResponse, ExternalSourceMetadata, PrivateWorkspaceIdentifier, AgentWorkspaceBinding, CloudSubagentTaskLineage, CloudSubagentSubscriptionResourceLineage, CloudSubagentParentReference, SlackSourceMetadata, LinearSourceMetadata, GithubSourceMetadata, GitlabSourceMetadata, PinBackgroundComposersRequest, PinBackgroundComposersResponse, UnpinBackgroundComposersRequest, UnpinBackgroundComposersResponse, ListBackgroundComposersResponse, EnvironmentRepoEntry, EnvironmentJsonFileLocation, EnvironmentRepoConfig, RepoStartingRef, DevcontainerStartingPoint, GrindModeConfig, GrindModeConfig_Phase, GrindModeTrackingState, AdmittedCustomModeState, EnvironmentSetupRunStartedMetadata, StartBackgroundComposerFromSnapshotRequest, StartBackgroundComposerFromSnapshotRequest_File, StartBackgroundComposerFromSnapshotRequest_WebhookConfig, StartBackgroundComposerFromSnapshotResponse, ForkBackgroundComposerRequest, ForkBackgroundComposerResponse, AttachBackgroundComposerLogsRequest, AttachBackgroundComposerLogsResponse, AttachBackgroundComposerLogsResponse_Event, AttachBackgroundComposerRequest, AttachBackgroundComposerResponse, StreamConversationRequest, PreFetchedBlobFilter, ConversationStreamMessage, ReadOnlySharedPodLifecycleEvent, ReadOnlySharedPodLifecycleEvent_Phase, WorkerLifecycleEvent, PreFetchedBlob2, StreamConversationResponse, StreamConversationResponse_StreamSignal, StreamConversationResponse_PrefetchedBlobs, StreamConversationResponse_InitialState, StreamConversationResponse_CloudAgentStateWithIdAndOffset, StreamConversationResponse_InteractionUpdateWithOffset, StreamConversationResponse_InteractionQueryWithOffset, StreamConversationResponse_WorkflowStatusWithOffset, StreamConversationResponse_TransientErrorWithOffset, StreamConversationResponse_DevBannerMessage, StreamConversationResponse_StreamHeartbeat, StreamConversationResponse_WorkerLifecycleEventWithOffset, StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset, GetLatestAgentConversationStateRequest, LatestAgentConversationState, GetLatestAgentConversationStateResponse, GetBlobForAgentKVRequest, GetBlobForAgentKVResponse, HeadlessAgenticComposerResponse, HeadlessAgenticComposerResponse_UserMessage, HeadlessAgenticComposerResponse_FinalToolResult, HeadlessAgenticComposerResponse_Error, HeadlessAgenticComposerResponse_Status, HeadlessAgenticComposerResponse_Status_StatusType, HeadlessAgenticComposerRepositoryInfo, HeadlessAgenticComposerPrompt, HeadlessAgenticComposerPrompt_FileSelection, HeadlessAgenticComposerPrompt_FileAttachment, HeadlessAgenticComposerConfig, GetBackgroundComposerStatusRequest, GetBackgroundComposerStatusResponse, AddAsyncFollowupBackgroundComposerRequest, AddAsyncFollowupBackgroundComposerResponse, InjectBackgroundComposerContextRequest, InjectBackgroundComposerContextResponse, InjectBackgroundComposerContextResponse_Outcome, SubmitInteractionResponseBackgroundComposerRequest, SubmitInteractionResponseBackgroundComposerResponse, SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome, ListPendingFollowupsRequest, PendingFollowup, ListPendingFollowupsResponse, UpdatePendingFollowupRequest, UpdatePendingFollowupResponse, DeletePendingFollowupRequest, DeletePendingFollowupResponse, ReorderPendingFollowupRequest, ReorderPendingFollowupResponse, SubmitPendingFollowupNowRequest, SubmitPendingFollowupNowResponse, MarkFollowupEditingRequest, MarkFollowupEditingResponse, StartSlackStreamingForFollowupRequest, StartSlackStreamingForFollowupResponse, StartGithubStreamingForFollowupRequest, StartGithubStreamingForFollowupResponse, StartLinearStreamingForFollowupRequest, StartLinearStreamingForFollowupResponse, GetBackgroundComposerInfoRequest, GetBackgroundComposerTimingsRequest, CloudAgentTimingEvent, UsedEnvironmentBuildInfo, DetailedBackgroundComposer, VmProvisionedSkill, VmProvisionedCommand, BackgroundComposerPr, VideoTimestamp, VideoChapter, VideoAnnotation, VideoAnnotationEntry, GetBackgroundComposerInfoResponse, GetBackgroundComposerTimingsResponse, GetBackgroundComposerRepositoryInfoRequest, GetBackgroundComposerRepositoryInfoResponse, GetMachineRequest, PodReference, WorkerReference, MachineReference, GetMachineResponse, ListWorkspaceFilesRequest, ListWorkspaceFilesResponse, GetGithubAccessTokenForReposRequest, GetGithubAccessTokenForReposResponse, GetGithubAccessTokenForReposResponse_Status, MakeGithubRequestRequest, MakeGithubRequestResponse, GetBackgroundComposerConversationRequest, GetBackgroundComposerConversationResponse, GetBackgroundComposerPullRequestRequest, GetBackgroundComposerPullRequestResponse, CommitBackgroundComposerRequest, CommitBackgroundComposerResponse, LiveEgressReapplyResult, LiveEgressReapplyResult_Outcome, SetPersonalEnvironmentJsonRequest, SetPersonalEnvironmentJsonResponse, GetPersonalEnvironmentJsonRequest, GetPersonalEnvironmentJsonResponse, GetEnvironmentJsonCandidatesRequest, GetEnvironmentJsonCandidatesResponse, ListPersonalEnvironmentsRequest, PersonalEnvironment, ListPersonalEnvironmentsResponse, DeletePersonalEnvironmentJsonRequest, DeletePersonalEnvironmentJsonResponse, PublishEnvironmentRequest, PublishEnvironmentResponse, PublishPersonalEnvironmentRequest, PublishPersonalEnvironmentResponse, ListTeamEnvironmentsRequest, TeamEnvironment, ListTeamEnvironmentsResponse, ListEnvironmentsRequest, LogicalEnvironment, ListEnvironmentsResponse, GetEnvironmentRequest, GetEnvironmentResponse, RenameEnvironmentRequest, RenameEnvironmentResponse, EnvironmentBuildRepoCommit, EnvironmentBuildRow, EnvironmentBuildsCursor, ListEnvironmentBuildsRequest, ListEnvironmentBuildsResponse, GetEnvironmentActiveBuildRequest, GetEnvironmentActiveBuildResponse, GetEnvironmentPersistentRecurringBuildFailuresRequest, GetEnvironmentPersistentRecurringBuildFailuresResponse, PersistentRecurringBuildFailure, GetEnvironmentBuildRequest, GetEnvironmentBuildResponse, UpdateEnvironmentBuildRequest, UpdateEnvironmentBuildResponse, TriggerEnvironmentBuildRequest, TriggerEnvironmentBuildResponse, AttachEnvironmentBuildLogRequest, AttachEnvironmentBuildLogResponse, CancelEnvironmentBuildRequest, CancelEnvironmentBuildResponse, EnvironmentBuildSettings, GetEnvironmentBuildSettingsRequest, GetEnvironmentBuildSettingsResponse, UpdateEnvironmentBuildSettingsRequest, UpdateEnvironmentBuildSettingsResponse, ResolveOrCreateMultiRepoEnvironmentRequest, ResolveOrCreateMultiRepoEnvironmentResponse, ResolveOrCreateDraftEnvironmentRequest, ResolveOrCreateDraftEnvironmentResponse, RepoConfigSummary, EnvironmentVersionRestoreMetadata, EnvironmentVersionSummary, GetBackgroundComposerEnvironmentVersionRequest, GetBackgroundComposerEnvironmentVersionResponse, EnvironmentSetupRunLink, EnvironmentHistoryVersion, EnvironmentHistoryLifecycleEvent, EnvironmentHistoryObject, EnvironmentEffectiveHistoryEvent, GetEnvironmentHistoryRequest, GetEnvironmentHistoryResponse, DeleteTeamEnvironmentRequest, DeleteTeamEnvironmentResponse, RestoreEnvironmentVersionRequest, RestoreEnvironmentVersionResponse, SetTeamEnvironmentJsonRequest, SetTeamEnvironmentJsonResponse, SnapshotAndSaveEnvironmentRequest, SnapshotAndSaveEnvironmentRequest_Target, SnapshotAndSaveEnvironmentRequest_EgressConfig, SnapshotAndSaveEnvironmentResponse, ListReposWithLocalEnvironmentRequest, RepoWithLocalEnvironment, ListReposWithLocalEnvironmentResponse, MarkBackgroundComposerReadRequest, MarkBackgroundComposerReadResponse, MarkBackgroundComposerUnreadRequest, MarkBackgroundComposerUnreadResponse, FetchBackgroundComposerRequest, FetchBackgroundComposerResponse, GetTurnSummaryBackgroundComposerRequest, GetTurnSummaryBackgroundComposerResponse, GetBackgroundComposerNameRequest, GetBackgroundComposerNameResponse, GetBackgroundComposerPromptRequest, GetBackgroundComposerPromptResponse, ListBackgroundComposerArtifactsRequest, BackgroundComposerArtifact, ListBackgroundComposerArtifactsResponse, GetBackgroundComposerArtifactRequest, GetBackgroundComposerArtifactResponse, GetBackgroundComposerArtifactBytesRequest, GetBackgroundComposerArtifactBytesResponse, ReadBinaryFileRequest2, ReadBinaryFileResponse2, StreamBackgroundComposerArtifactRequest, StreamBackgroundComposerArtifactResponse, BackgroundComposerSharedArtifact, ListSharedBackgroundComposerArtifactsRequest, ListSharedBackgroundComposerArtifactsResponse, ShareBackgroundComposerArtifactRequest, ShareBackgroundComposerArtifactResponse, UnshareBackgroundComposerArtifactRequest, UnshareBackgroundComposerArtifactResponse, GetPublicBackgroundComposerArtifactRequest, GetPublicBackgroundComposerArtifactResponse, BackgroundComposerUserEgressPolicy, BackgroundComposerQuickActionSubagentSlot, BackgroundComposerQuickActionSubagentTemplate, BackgroundComposerQuickActionSubagentTemplateMutation, BackgroundComposerQuickActionSettings, BackgroundComposerDefaultEnvironmentSetting, UpdateBackgroundComposerUserSettingsRequest, UpdateBackgroundComposerUserSettingsResponse, GetBackgroundComposerUserSettingsRequest, GetBackgroundComposerUserSettingsResponse, GetRepositoryBranchesRequest, GetRepositoryBranchesResponse, GetRepositoryBranchesResponse_Branch, GetPullRequestMergeStatusRequest, GetPullRequestMergeStatusResponse, GetDetailedPullRequestStatusRequest, PRDeploymentPreviewStatus, PRDeploymentPreview, GetDetailedPullRequestStatusResponse, PRReviewSummary, PRRequestedReviewer, CheckPullRequestMergeabilityRequest, CheckPullRequestMergeabilityResponse, PRReviewComment, PRReviewThread, PRTopLevelComment, PRCommitUser, PRCommit, GetPullRequestDiscussionsRequest, GetPullRequestDiscussionsResponse, GetPullRequestCommitsRequest, GetPullRequestCommitsResponse, GetPullRequestTimelineEventsRequest, GetPullRequestTimelineEventsResponse, PRTimelineEvent, PRTimelineActor, ReplyToReviewThreadRequest, ReplyToReviewThreadResponse, ResolveReviewThreadRequest, ResolveReviewThreadResponse, UnresolveReviewThreadRequest, UnresolveReviewThreadResponse, DeletePullRequestReviewCommentRequest, DeletePullRequestReviewCommentResponse, AddPullRequestReviewCommentRequest, AddPullRequestReviewCommentResponse, MergePullRequestRequest, MergePullRequestResponse, EnablePullRequestAutoMergeRequest, EnablePullRequestAutoMergeResponse, DisablePullRequestAutoMergeRequest, DisablePullRequestAutoMergeResponse, EnvironmentPort, RegisterPushNotificationTokenRequest, RegisterPushNotificationTokenResponse, DeletePushNotificationTokenRequest, DeletePushNotificationTokenResponse, LiveActivityAgentEntry, LiveActivityContentState, SyncLiveActivityRequest, SyncLiveActivityResponse, DeleteLiveActivityRequest, DeleteLiveActivityResponse, VerifyBackgroundComposerAccessRequest, VerifyBackgroundComposerAccessResponse, ConvertPullRequestFromDraftRequest, ConvertPullRequestFromDraftResponse, UpdatePullRequestBranchRequest, UpdatePullRequestBranchResponse, CloudAgentStatePersistedMetadata, CloudAgentStatePersistedMetadata_PersistedMetadataVersion, CloudAgentState, NextTurnSystemReminderEntry, NextTurnSystemRemindersWrapper, PendingPullRequestData, OptimizedDiffState, WorkerCreation, SynthesisSubagentConfig, TransientError, ConversationActionReference, CloudAgentWorkflowControlState, PendingPromotion, PendingContextInjection, CompletedMakePRRequest, CompletedOpenPRRequest, StopHookContinuation, QueuedFollowup, PendingIdleFollowup, PausedInteractionStep, QueuedInteractionResponse, QueuedMakePRRequest, QueuedOpenPRRequest, CloudAgentErrorDetails, CloudAgentStartupWarning, VideoAnnotationsWrapper, GetBackgroundComposerVmUsageRequest, GetBackgroundComposerVmUsageResponse, BackgroundComposerCommit, ListGrindModeComposersRequest, ListGrindModeComposersResponse, GetCloudAgentDebugDetailsRequest, CloudAgentVmHistory, CloudAgentVmHistoryEntry, CloudAgentAnyrunVmInfo, CloudAgentAnyrunPendingDockerBuildVmInfo, GetCloudAgentDebugDetailsResponse, ProvisionSyntheticsServiceAccountsRequest, ProvisionedSyntheticsIdentity, ProvisionSyntheticsServiceAccountsResponse, CloudAgentSyntheticsScenarioInput, StartCloudAgentLoadTestRequest, StartCloudAgentLoadTestResponse, EnsureModelRoutingLoadTestStartedRequest, EnsureModelRoutingLoadTestStartedResponse, CancelModelRoutingLoadTestRequest, CancelModelRoutingLoadTestResponse, MintCustomerPrivatelinkProxyTokenRequest, MintCustomerPrivatelinkProxyTokenResponse, AdminListTeamNamedAgentsRequest, AdminNamedAgentSession, AdminNamedAgent, AdminListTeamNamedAgentsResponse, AdminDeleteNamedAgentRequest, AdminDeleteNamedAgentResponse, GetCloudAgentMemoryDbLogsRequest, GetCloudAgentMemoryDbLogsResponse, CloudAgentMemoryDbLogEntry, CreateAgentShareRequest, CreateAgentShareResponse, GetAgentSharePreviewRequest, GetAgentSharePreviewResponse, ListPrivateWorkersRequest, ListPrivateWorkersResponse, AdminListUserPrivateWorkersRequest, AdminListUserPrivateWorkersResponse, ListPendingPrivateWorkerRequestsRequest, ListPendingPrivateWorkerRequestsResponse, PendingPrivateWorkerRequest, ClaimPendingPrivateWorkerRequestRequest, ClaimPendingPrivateWorkerRequestResponse, PrivateWorkerRepo, PrivateWorker, PrivateWorkerLabel, PrivateWorkerPool, ListPrivateWorkerPoolsRequest, ListPrivateWorkerPoolsResponse, RegisterPrivateWorkerPoolRequest, RegisterPrivateWorkerPoolResponse, DeregisterPrivateWorkerPoolRequest, DeregisterPrivateWorkerPoolResponse, PrivateWorkerOwnerFilter, GetPrivateWorkersSummaryRequest, GetPrivateWorkersSummaryResponse, UserWorkerSummary, TeamWorkerSummary, TeamWorkerLimitSummary, GetPrivateWorkerRequest, GetPrivateWorkerResponse, ReleasePrivateWorkerRequest, ReleasePrivateWorkerResponse, BatchRefreshPullRequestStatusRequest, BatchRefreshPullRequestStatusResponse, BackgroundComposerCachedDetailsProto, AttachAgentStartupTraceRequest, AttachAgentStartupTraceResponse, ListAgentStoresRequest, AgentStoreSourceRef, AgentStoreMount, AgentStore, ListAgentStoresResponse, ListAgentStoreEntriesRequest, AgentStoreEntry, ListAgentStoreEntriesResponse, ReadAgentStoreFileRequest, ReadAgentStoreFileResponse, MintAgentStoreTokenRequest, MintAgentStoreTokenResponse, AgentStoreFileEntry, ListAgentStoreFilesRequest, ListAgentStoreFilesResponse, AgentStoreTombstone, ListAgentStoreDirectoryRequest, ListAgentStoreDirectoryResponse, AgentStoreReadInstruction, PresignAgentStoreReadsRequest, PresignAgentStoreReadsResponse, AgentStoreMultipartUploadPartDescriptor, AgentStoreWriteFileEntry, AgentStoreConflictWriteInstruction, AgentStoreLockRedirect, AgentStoreWriteInstruction, AgentStoreMultipartWriteInstruction, AgentStoreMultipartUploadPartInstruction, AgentStoreMultipartUploadContext, PresignAgentStoreWritesRequest, PresignAgentStoreWritesResponse, AgentStoreMultipartUploadedPart, AgentStoreMultipartWriteCompletion, CompleteAgentStoreMultipartWritesRequest, AgentStoreMultipartWriteSuccess, AgentStoreMultipartOperationFailure, AgentStoreMultipartWriteResult, CompleteAgentStoreMultipartWritesResponse, AgentStoreMultipartWriteAbort, AbortAgentStoreMultipartWritesRequest, AgentStoreMultipartAbortSuccess, AgentStoreMultipartAbortResult, AbortAgentStoreMultipartWritesResponse, PromptUploadPart, PresignPromptUploadRequest, PresignPromptUploadResponse, PresignPromptUploadResponse_Multipart, CompletePromptUploadRequest, CompletePromptUploadResponse, AbortPromptUploadRequest, AbortPromptUploadResponse, AgentStoreFileLockHolder, AcquireAgentStoreFileLockRequest, AcquireAgentStoreFileLockResponse, RenewAgentStoreFileLockRequest, RenewAgentStoreFileLockResponse, ReleaseAgentStoreFileLockRequest, ReleaseAgentStoreFileLockResponse, GetAgentStoreFileLockRequest, GetAgentStoreFileLockResponse, AgentStoreDeleteFileEntry, AgentStoreDeleteFileResult, DeleteAgentStoreFilesRequest, DeleteAgentStoreFilesResponse, SharedAgentStoreInfo, ShareAgentStoreRequest, ShareAgentStoreResponse, UnshareAgentStoreRequest, UnshareAgentStoreResponse, ListSharedAgentStoresRequest, SharedAgentStoreListing, ListSharedAgentStoresResponse;
var init_background_composer_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/background_composer_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    init_pod_pb();
    init_pod_event_pb();
    init_snapshot_pb();
    init_cloud_agent_source_pb();
    init_agent_pb();
    init_chat_pb();
    init_aiserver_pb();
    init_agent_skills_pb();
    init_subagents_pb();
    init_system_prompt_pb();
    init_waterfall_update_pb();
    init_tools_pb();
    init_repository_pb();
    init_blob_pb();
    init_selected_context_pb();
    init_common_pb();
    init_dashboard_pb();
    init_scm_pb();
    init_agent_startup_trace_pb();
    (function(ManagerSpawnKind2) {
      ManagerSpawnKind2[ManagerSpawnKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ManagerSpawnKind2[ManagerSpawnKind2["CREATED"] = 1] = "CREATED";
      ManagerSpawnKind2[ManagerSpawnKind2["ADOPTED"] = 2] = "ADOPTED";
    })(ManagerSpawnKind || (ManagerSpawnKind = {}));
    proto3.util.setEnumType(ManagerSpawnKind, "aiserver.v1.ManagerSpawnKind", [
      { no: 0, name: "MANAGER_SPAWN_KIND_UNSPECIFIED" },
      { no: 1, name: "MANAGER_SPAWN_KIND_CREATED" },
      { no: 2, name: "MANAGER_SPAWN_KIND_ADOPTED" }
    ]);
    (function(WakeBackgroundComposerReason2) {
      WakeBackgroundComposerReason2[WakeBackgroundComposerReason2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      WakeBackgroundComposerReason2[WakeBackgroundComposerReason2["FOLLOWUP_COMPOSE"] = 1] = "FOLLOWUP_COMPOSE";
    })(WakeBackgroundComposerReason || (WakeBackgroundComposerReason = {}));
    proto3.util.setEnumType(WakeBackgroundComposerReason, "aiserver.v1.WakeBackgroundComposerReason", [
      { no: 0, name: "WAKE_BACKGROUND_COMPOSER_REASON_UNSPECIFIED" },
      { no: 1, name: "WAKE_BACKGROUND_COMPOSER_REASON_FOLLOWUP_COMPOSE" }
    ]);
    (function(PrCodeTourRevisionStatus2) {
      PrCodeTourRevisionStatus2[PrCodeTourRevisionStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrCodeTourRevisionStatus2[PrCodeTourRevisionStatus2["GENERATING"] = 1] = "GENERATING";
      PrCodeTourRevisionStatus2[PrCodeTourRevisionStatus2["COMPLETE"] = 2] = "COMPLETE";
      PrCodeTourRevisionStatus2[PrCodeTourRevisionStatus2["ERROR"] = 3] = "ERROR";
    })(PrCodeTourRevisionStatus || (PrCodeTourRevisionStatus = {}));
    proto3.util.setEnumType(PrCodeTourRevisionStatus, "aiserver.v1.PrCodeTourRevisionStatus", [
      { no: 0, name: "PR_CODE_TOUR_REVISION_STATUS_UNSPECIFIED" },
      { no: 1, name: "PR_CODE_TOUR_REVISION_STATUS_GENERATING" },
      { no: 2, name: "PR_CODE_TOUR_REVISION_STATUS_COMPLETE" },
      { no: 3, name: "PR_CODE_TOUR_REVISION_STATUS_ERROR" }
    ]);
    (function(PrCodeTourRevisionSource2) {
      PrCodeTourRevisionSource2[PrCodeTourRevisionSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrCodeTourRevisionSource2[PrCodeTourRevisionSource2["AGENT"] = 1] = "AGENT";
    })(PrCodeTourRevisionSource || (PrCodeTourRevisionSource = {}));
    proto3.util.setEnumType(PrCodeTourRevisionSource, "aiserver.v1.PrCodeTourRevisionSource", [
      { no: 0, name: "PR_CODE_TOUR_REVISION_SOURCE_UNSPECIFIED" },
      { no: 1, name: "PR_CODE_TOUR_REVISION_SOURCE_AGENT" }
    ]);
    (function(BackgroundComposerStatus2) {
      BackgroundComposerStatus2[BackgroundComposerStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundComposerStatus2[BackgroundComposerStatus2["RUNNING"] = 1] = "RUNNING";
      BackgroundComposerStatus2[BackgroundComposerStatus2["FINISHED"] = 2] = "FINISHED";
      BackgroundComposerStatus2[BackgroundComposerStatus2["ERROR"] = 3] = "ERROR";
      BackgroundComposerStatus2[BackgroundComposerStatus2["CREATING"] = 4] = "CREATING";
      BackgroundComposerStatus2[BackgroundComposerStatus2["EXPIRED"] = 5] = "EXPIRED";
    })(BackgroundComposerStatus || (BackgroundComposerStatus = {}));
    proto3.util.setEnumType(BackgroundComposerStatus, "aiserver.v1.BackgroundComposerStatus", [
      { no: 0, name: "BACKGROUND_COMPOSER_STATUS_UNSPECIFIED" },
      { no: 1, name: "BACKGROUND_COMPOSER_STATUS_RUNNING" },
      { no: 2, name: "BACKGROUND_COMPOSER_STATUS_FINISHED" },
      { no: 3, name: "BACKGROUND_COMPOSER_STATUS_ERROR" },
      { no: 4, name: "BACKGROUND_COMPOSER_STATUS_CREATING" },
      { no: 5, name: "BACKGROUND_COMPOSER_STATUS_EXPIRED" }
    ]);
    (function(CloudAgentWorkflowStatus2) {
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["RUNNING"] = 1] = "RUNNING";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["IDLE"] = 2] = "IDLE";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["ERROR"] = 3] = "ERROR";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["ARCHIVED"] = 4] = "ARCHIVED";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["EXPIRED"] = 5] = "EXPIRED";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["NOT_YET_STARTED"] = 6] = "NOT_YET_STARTED";
      CloudAgentWorkflowStatus2[CloudAgentWorkflowStatus2["WAITING_FOR_BACKGROUND_WORK"] = 7] = "WAITING_FOR_BACKGROUND_WORK";
    })(CloudAgentWorkflowStatus || (CloudAgentWorkflowStatus = {}));
    proto3.util.setEnumType(CloudAgentWorkflowStatus, "aiserver.v1.CloudAgentWorkflowStatus", [
      { no: 0, name: "CLOUD_AGENT_WORKFLOW_STATUS_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_WORKFLOW_STATUS_RUNNING" },
      { no: 2, name: "CLOUD_AGENT_WORKFLOW_STATUS_IDLE" },
      { no: 3, name: "CLOUD_AGENT_WORKFLOW_STATUS_ERROR" },
      { no: 4, name: "CLOUD_AGENT_WORKFLOW_STATUS_ARCHIVED" },
      { no: 5, name: "CLOUD_AGENT_WORKFLOW_STATUS_EXPIRED" },
      { no: 6, name: "CLOUD_AGENT_WORKFLOW_STATUS_NOT_YET_STARTED" },
      { no: 7, name: "CLOUD_AGENT_WORKFLOW_STATUS_WAITING_FOR_BACKGROUND_WORK" }
    ]);
    (function(BackgroundComposerSource2) {
      BackgroundComposerSource2[BackgroundComposerSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundComposerSource2[BackgroundComposerSource2["EDITOR"] = 1] = "EDITOR";
      BackgroundComposerSource2[BackgroundComposerSource2["SLACK"] = 2] = "SLACK";
      BackgroundComposerSource2[BackgroundComposerSource2["WEBSITE"] = 3] = "WEBSITE";
      BackgroundComposerSource2[BackgroundComposerSource2["LINEAR"] = 4] = "LINEAR";
      BackgroundComposerSource2[BackgroundComposerSource2["IOS_APP"] = 5] = "IOS_APP";
      BackgroundComposerSource2[BackgroundComposerSource2["API"] = 6] = "API";
      BackgroundComposerSource2[BackgroundComposerSource2["GITHUB"] = 7] = "GITHUB";
      BackgroundComposerSource2[BackgroundComposerSource2["CLI"] = 8] = "CLI";
      BackgroundComposerSource2[BackgroundComposerSource2["GITHUB_CI_AUTOFIX"] = 9] = "GITHUB_CI_AUTOFIX";
      BackgroundComposerSource2[BackgroundComposerSource2["GITLAB"] = 10] = "GITLAB";
      BackgroundComposerSource2[BackgroundComposerSource2["ENVIRONMENT_SETUP_WEB"] = 11] = "ENVIRONMENT_SETUP_WEB";
      BackgroundComposerSource2[BackgroundComposerSource2["GRIND_WEB"] = 12] = "GRIND_WEB";
      BackgroundComposerSource2[BackgroundComposerSource2["BUGBOT_AUTOFIX"] = 13] = "BUGBOT_AUTOFIX";
      BackgroundComposerSource2[BackgroundComposerSource2["AUTOMATIONS"] = 14] = "AUTOMATIONS";
      BackgroundComposerSource2[BackgroundComposerSource2["GRAPHITE_CHAT_WEB"] = 15] = "GRAPHITE_CHAT_WEB";
      BackgroundComposerSource2[BackgroundComposerSource2["GLASS"] = 16] = "GLASS";
      BackgroundComposerSource2[BackgroundComposerSource2["GRAPHITE_FULL_SELF_DRIVING"] = 17] = "GRAPHITE_FULL_SELF_DRIVING";
      BackgroundComposerSource2[BackgroundComposerSource2["TEAMS"] = 18] = "TEAMS";
      BackgroundComposerSource2[BackgroundComposerSource2["LOCAL"] = 19] = "LOCAL";
      BackgroundComposerSource2[BackgroundComposerSource2["JIRA"] = 20] = "JIRA";
      BackgroundComposerSource2[BackgroundComposerSource2["SDK"] = 21] = "SDK";
      BackgroundComposerSource2[BackgroundComposerSource2["FULL_SELF_DRIVING"] = 22] = "FULL_SELF_DRIVING";
      BackgroundComposerSource2[BackgroundComposerSource2["QABOT_FRONTEND"] = 23] = "QABOT_FRONTEND";
      BackgroundComposerSource2[BackgroundComposerSource2["AS_SUBAGENT_FROM_LOCAL"] = 24] = "AS_SUBAGENT_FROM_LOCAL";
      BackgroundComposerSource2[BackgroundComposerSource2["ENVIRONMENT_SETUP_GLASS"] = 25] = "ENVIRONMENT_SETUP_GLASS";
      BackgroundComposerSource2[BackgroundComposerSource2["SAND_CODING_SUBAGENT"] = 26] = "SAND_CODING_SUBAGENT";
      BackgroundComposerSource2[BackgroundComposerSource2["BITBUCKET"] = 27] = "BITBUCKET";
      BackgroundComposerSource2[BackgroundComposerSource2["CLOUD_META_AGENT"] = 28] = "CLOUD_META_AGENT";
      BackgroundComposerSource2[BackgroundComposerSource2["AS_SUBAGENT_FROM_CLOUD"] = 29] = "AS_SUBAGENT_FROM_CLOUD";
      BackgroundComposerSource2[BackgroundComposerSource2["ENVIRONMENT_SETUP_ONBOARDING_AUTO"] = 30] = "ENVIRONMENT_SETUP_ONBOARDING_AUTO";
      BackgroundComposerSource2[BackgroundComposerSource2["ORIGIN"] = 31] = "ORIGIN";
      BackgroundComposerSource2[BackgroundComposerSource2["AS_SIDE_CHAT_FROM_CLOUD"] = 32] = "AS_SIDE_CHAT_FROM_CLOUD";
      BackgroundComposerSource2[BackgroundComposerSource2["GROK_BOT"] = 33] = "GROK_BOT";
    })(BackgroundComposerSource || (BackgroundComposerSource = {}));
    proto3.util.setEnumType(BackgroundComposerSource, "aiserver.v1.BackgroundComposerSource", [
      { no: 0, name: "BACKGROUND_COMPOSER_SOURCE_UNSPECIFIED" },
      { no: 1, name: "BACKGROUND_COMPOSER_SOURCE_EDITOR" },
      { no: 2, name: "BACKGROUND_COMPOSER_SOURCE_SLACK" },
      { no: 3, name: "BACKGROUND_COMPOSER_SOURCE_WEBSITE" },
      { no: 4, name: "BACKGROUND_COMPOSER_SOURCE_LINEAR" },
      { no: 5, name: "BACKGROUND_COMPOSER_SOURCE_IOS_APP" },
      { no: 6, name: "BACKGROUND_COMPOSER_SOURCE_API" },
      { no: 7, name: "BACKGROUND_COMPOSER_SOURCE_GITHUB" },
      { no: 8, name: "BACKGROUND_COMPOSER_SOURCE_CLI" },
      { no: 9, name: "BACKGROUND_COMPOSER_SOURCE_GITHUB_CI_AUTOFIX" },
      { no: 10, name: "BACKGROUND_COMPOSER_SOURCE_GITLAB" },
      { no: 11, name: "BACKGROUND_COMPOSER_SOURCE_ENVIRONMENT_SETUP_WEB" },
      { no: 12, name: "BACKGROUND_COMPOSER_SOURCE_GRIND_WEB" },
      { no: 13, name: "BACKGROUND_COMPOSER_SOURCE_BUGBOT_AUTOFIX" },
      { no: 14, name: "BACKGROUND_COMPOSER_SOURCE_AUTOMATIONS" },
      { no: 15, name: "BACKGROUND_COMPOSER_SOURCE_GRAPHITE_CHAT_WEB" },
      { no: 16, name: "BACKGROUND_COMPOSER_SOURCE_GLASS" },
      { no: 17, name: "BACKGROUND_COMPOSER_SOURCE_GRAPHITE_FULL_SELF_DRIVING" },
      { no: 18, name: "BACKGROUND_COMPOSER_SOURCE_TEAMS" },
      { no: 19, name: "BACKGROUND_COMPOSER_SOURCE_LOCAL" },
      { no: 20, name: "BACKGROUND_COMPOSER_SOURCE_JIRA" },
      { no: 21, name: "BACKGROUND_COMPOSER_SOURCE_SDK" },
      { no: 22, name: "BACKGROUND_COMPOSER_SOURCE_FULL_SELF_DRIVING" },
      { no: 23, name: "BACKGROUND_COMPOSER_SOURCE_QABOT_FRONTEND" },
      { no: 24, name: "BACKGROUND_COMPOSER_SOURCE_AS_SUBAGENT_FROM_LOCAL" },
      { no: 25, name: "BACKGROUND_COMPOSER_SOURCE_ENVIRONMENT_SETUP_GLASS" },
      { no: 26, name: "BACKGROUND_COMPOSER_SOURCE_SAND_CODING_SUBAGENT" },
      { no: 27, name: "BACKGROUND_COMPOSER_SOURCE_BITBUCKET" },
      { no: 28, name: "BACKGROUND_COMPOSER_SOURCE_CLOUD_META_AGENT" },
      { no: 29, name: "BACKGROUND_COMPOSER_SOURCE_AS_SUBAGENT_FROM_CLOUD" },
      { no: 30, name: "BACKGROUND_COMPOSER_SOURCE_ENVIRONMENT_SETUP_ONBOARDING_AUTO" },
      { no: 31, name: "BACKGROUND_COMPOSER_SOURCE_ORIGIN" },
      { no: 32, name: "BACKGROUND_COMPOSER_SOURCE_AS_SIDE_CHAT_FROM_CLOUD" },
      { no: 33, name: "BACKGROUND_COMPOSER_SOURCE_GROK_BOT" }
    ]);
    (function(OwnerType2) {
      OwnerType2[OwnerType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      OwnerType2[OwnerType2["USER"] = 1] = "USER";
      OwnerType2[OwnerType2["SERVICE_ACCOUNT"] = 2] = "SERVICE_ACCOUNT";
    })(OwnerType || (OwnerType = {}));
    proto3.util.setEnumType(OwnerType, "aiserver.v1.OwnerType", [
      { no: 0, name: "OWNER_TYPE_UNSPECIFIED" },
      { no: 1, name: "OWNER_TYPE_USER" },
      { no: 2, name: "OWNER_TYPE_SERVICE_ACCOUNT" }
    ]);
    (function(CloudAgentDashboardRunStatus2) {
      CloudAgentDashboardRunStatus2[CloudAgentDashboardRunStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentDashboardRunStatus2[CloudAgentDashboardRunStatus2["RUNNING"] = 1] = "RUNNING";
      CloudAgentDashboardRunStatus2[CloudAgentDashboardRunStatus2["FINISHED"] = 2] = "FINISHED";
      CloudAgentDashboardRunStatus2[CloudAgentDashboardRunStatus2["ERROR"] = 3] = "ERROR";
      CloudAgentDashboardRunStatus2[CloudAgentDashboardRunStatus2["INSTALL_FAILED"] = 4] = "INSTALL_FAILED";
    })(CloudAgentDashboardRunStatus || (CloudAgentDashboardRunStatus = {}));
    proto3.util.setEnumType(CloudAgentDashboardRunStatus, "aiserver.v1.CloudAgentDashboardRunStatus", [
      { no: 0, name: "CLOUD_AGENT_DASHBOARD_RUN_STATUS_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_DASHBOARD_RUN_STATUS_RUNNING" },
      { no: 2, name: "CLOUD_AGENT_DASHBOARD_RUN_STATUS_FINISHED" },
      { no: 3, name: "CLOUD_AGENT_DASHBOARD_RUN_STATUS_ERROR" },
      { no: 4, name: "CLOUD_AGENT_DASHBOARD_RUN_STATUS_INSTALL_FAILED" }
    ]);
    (function(CloudAgentDashboardRunSortField2) {
      CloudAgentDashboardRunSortField2[CloudAgentDashboardRunSortField2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentDashboardRunSortField2[CloudAgentDashboardRunSortField2["CREATED_AT"] = 1] = "CREATED_AT";
    })(CloudAgentDashboardRunSortField || (CloudAgentDashboardRunSortField = {}));
    proto3.util.setEnumType(CloudAgentDashboardRunSortField, "aiserver.v1.CloudAgentDashboardRunSortField", [
      { no: 0, name: "CLOUD_AGENT_DASHBOARD_RUN_SORT_FIELD_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_DASHBOARD_RUN_SORT_FIELD_CREATED_AT" }
    ]);
    (function(CloudAgentDashboardRunSortDirection2) {
      CloudAgentDashboardRunSortDirection2[CloudAgentDashboardRunSortDirection2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentDashboardRunSortDirection2[CloudAgentDashboardRunSortDirection2["DESC"] = 1] = "DESC";
      CloudAgentDashboardRunSortDirection2[CloudAgentDashboardRunSortDirection2["ASC"] = 2] = "ASC";
    })(CloudAgentDashboardRunSortDirection || (CloudAgentDashboardRunSortDirection = {}));
    proto3.util.setEnumType(CloudAgentDashboardRunSortDirection, "aiserver.v1.CloudAgentDashboardRunSortDirection", [
      { no: 0, name: "CLOUD_AGENT_DASHBOARD_RUN_SORT_DIRECTION_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_DASHBOARD_RUN_SORT_DIRECTION_DESC" },
      { no: 2, name: "CLOUD_AGENT_DASHBOARD_RUN_SORT_DIRECTION_ASC" }
    ]);
    (function(CloudAgentRunEventCategory2) {
      CloudAgentRunEventCategory2[CloudAgentRunEventCategory2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentRunEventCategory2[CloudAgentRunEventCategory2["BUILD"] = 1] = "BUILD";
      CloudAgentRunEventCategory2[CloudAgentRunEventCategory2["AGENT_SETUP"] = 2] = "AGENT_SETUP";
      CloudAgentRunEventCategory2[CloudAgentRunEventCategory2["AGENT_RUN"] = 3] = "AGENT_RUN";
    })(CloudAgentRunEventCategory || (CloudAgentRunEventCategory = {}));
    proto3.util.setEnumType(CloudAgentRunEventCategory, "aiserver.v1.CloudAgentRunEventCategory", [
      { no: 0, name: "CLOUD_AGENT_RUN_EVENT_CATEGORY_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_RUN_EVENT_CATEGORY_BUILD" },
      { no: 2, name: "CLOUD_AGENT_RUN_EVENT_CATEGORY_AGENT_SETUP" },
      { no: 3, name: "CLOUD_AGENT_RUN_EVENT_CATEGORY_AGENT_RUN" }
    ]);
    (function(CloudAgentRunEventLogLevel2) {
      CloudAgentRunEventLogLevel2[CloudAgentRunEventLogLevel2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentRunEventLogLevel2[CloudAgentRunEventLogLevel2["INFO"] = 1] = "INFO";
      CloudAgentRunEventLogLevel2[CloudAgentRunEventLogLevel2["WARN"] = 2] = "WARN";
      CloudAgentRunEventLogLevel2[CloudAgentRunEventLogLevel2["ERROR"] = 3] = "ERROR";
    })(CloudAgentRunEventLogLevel || (CloudAgentRunEventLogLevel = {}));
    proto3.util.setEnumType(CloudAgentRunEventLogLevel, "aiserver.v1.CloudAgentRunEventLogLevel", [
      { no: 0, name: "CLOUD_AGENT_RUN_EVENT_LOG_LEVEL_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_RUN_EVENT_LOG_LEVEL_INFO" },
      { no: 2, name: "CLOUD_AGENT_RUN_EVENT_LOG_LEVEL_WARN" },
      { no: 3, name: "CLOUD_AGENT_RUN_EVENT_LOG_LEVEL_ERROR" }
    ]);
    (function(PRStatus2) {
      PRStatus2[PRStatus2["PR_STATUS_UNSPECIFIED"] = 0] = "PR_STATUS_UNSPECIFIED";
      PRStatus2[PRStatus2["PR_STATUS_OPEN"] = 1] = "PR_STATUS_OPEN";
      PRStatus2[PRStatus2["PR_STATUS_DRAFT"] = 2] = "PR_STATUS_DRAFT";
      PRStatus2[PRStatus2["PR_STATUS_MERGED"] = 3] = "PR_STATUS_MERGED";
      PRStatus2[PRStatus2["PR_STATUS_CLOSED"] = 4] = "PR_STATUS_CLOSED";
    })(PRStatus || (PRStatus = {}));
    proto3.util.setEnumType(PRStatus, "aiserver.v1.PRStatus", [
      { no: 0, name: "PR_STATUS_UNSPECIFIED" },
      { no: 1, name: "PR_STATUS_OPEN" },
      { no: 2, name: "PR_STATUS_DRAFT" },
      { no: 3, name: "PR_STATUS_MERGED" },
      { no: 4, name: "PR_STATUS_CLOSED" }
    ]);
    (function(CloudSubagentParentAgentType2) {
      CloudSubagentParentAgentType2[CloudSubagentParentAgentType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudSubagentParentAgentType2[CloudSubagentParentAgentType2["LOCAL"] = 1] = "LOCAL";
      CloudSubagentParentAgentType2[CloudSubagentParentAgentType2["CLOUD"] = 2] = "CLOUD";
    })(CloudSubagentParentAgentType || (CloudSubagentParentAgentType = {}));
    proto3.util.setEnumType(CloudSubagentParentAgentType, "aiserver.v1.CloudSubagentParentAgentType", [
      { no: 0, name: "CLOUD_SUBAGENT_PARENT_AGENT_TYPE_UNSPECIFIED" },
      { no: 1, name: "CLOUD_SUBAGENT_PARENT_AGENT_TYPE_LOCAL" },
      { no: 2, name: "CLOUD_SUBAGENT_PARENT_AGENT_TYPE_CLOUD" }
    ]);
    (function(CloudSubagentParentSpawnKind2) {
      CloudSubagentParentSpawnKind2[CloudSubagentParentSpawnKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudSubagentParentSpawnKind2[CloudSubagentParentSpawnKind2["TASK"] = 1] = "TASK";
      CloudSubagentParentSpawnKind2[CloudSubagentParentSpawnKind2["EVENT_SUBSCRIPTION"] = 2] = "EVENT_SUBSCRIPTION";
      CloudSubagentParentSpawnKind2[CloudSubagentParentSpawnKind2["ADOPTED"] = 3] = "ADOPTED";
    })(CloudSubagentParentSpawnKind || (CloudSubagentParentSpawnKind = {}));
    proto3.util.setEnumType(CloudSubagentParentSpawnKind, "aiserver.v1.CloudSubagentParentSpawnKind", [
      { no: 0, name: "CLOUD_SUBAGENT_PARENT_SPAWN_KIND_UNSPECIFIED" },
      { no: 1, name: "CLOUD_SUBAGENT_PARENT_SPAWN_KIND_TASK" },
      { no: 2, name: "CLOUD_SUBAGENT_PARENT_SPAWN_KIND_EVENT_SUBSCRIPTION" },
      { no: 3, name: "CLOUD_SUBAGENT_PARENT_SPAWN_KIND_ADOPTED" }
    ]);
    (function(EnsembleStatus2) {
      EnsembleStatus2[EnsembleStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnsembleStatus2[EnsembleStatus2["PARENT"] = 1] = "PARENT";
      EnsembleStatus2[EnsembleStatus2["CHILD"] = 2] = "CHILD";
    })(EnsembleStatus || (EnsembleStatus = {}));
    proto3.util.setEnumType(EnsembleStatus, "aiserver.v1.EnsembleStatus", [
      { no: 0, name: "ENSEMBLE_STATUS_UNSPECIFIED" },
      { no: 1, name: "ENSEMBLE_STATUS_PARENT" },
      { no: 2, name: "ENSEMBLE_STATUS_CHILD" }
    ]);
    (function(ForkBackgroundComposerMode2) {
      ForkBackgroundComposerMode2[ForkBackgroundComposerMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ForkBackgroundComposerMode2[ForkBackgroundComposerMode2["CONVERSATION"] = 1] = "CONVERSATION";
      ForkBackgroundComposerMode2[ForkBackgroundComposerMode2["POD"] = 2] = "POD";
    })(ForkBackgroundComposerMode || (ForkBackgroundComposerMode = {}));
    proto3.util.setEnumType(ForkBackgroundComposerMode, "aiserver.v1.ForkBackgroundComposerMode", [
      { no: 0, name: "FORK_BACKGROUND_COMPOSER_MODE_UNSPECIFIED" },
      { no: 1, name: "FORK_BACKGROUND_COMPOSER_MODE_CONVERSATION" },
      { no: 2, name: "FORK_BACKGROUND_COMPOSER_MODE_POD" }
    ]);
    (function(StreamConversationPurpose2) {
      StreamConversationPurpose2[StreamConversationPurpose2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StreamConversationPurpose2[StreamConversationPurpose2["LIVE"] = 1] = "LIVE";
      StreamConversationPurpose2[StreamConversationPurpose2["PREWARM"] = 2] = "PREWARM";
    })(StreamConversationPurpose || (StreamConversationPurpose = {}));
    proto3.util.setEnumType(StreamConversationPurpose, "aiserver.v1.StreamConversationPurpose", [
      { no: 0, name: "STREAM_CONVERSATION_PURPOSE_UNSPECIFIED" },
      { no: 1, name: "STREAM_CONVERSATION_PURPOSE_LIVE" },
      { no: 2, name: "STREAM_CONVERSATION_PURPOSE_PREWARM" }
    ]);
    (function(PlanFollowupType2) {
      PlanFollowupType2[PlanFollowupType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PlanFollowupType2[PlanFollowupType2["PLAN"] = 1] = "PLAN";
      PlanFollowupType2[PlanFollowupType2["EXECUTE"] = 2] = "EXECUTE";
    })(PlanFollowupType || (PlanFollowupType = {}));
    proto3.util.setEnumType(PlanFollowupType, "aiserver.v1.PlanFollowupType", [
      { no: 0, name: "PLAN_FOLLOWUP_TYPE_UNSPECIFIED" },
      { no: 1, name: "PLAN_FOLLOWUP_TYPE_PLAN" },
      { no: 2, name: "PLAN_FOLLOWUP_TYPE_EXECUTE" }
    ]);
    (function(CloudAgentTimingEventType2) {
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["REQUEST_RECEIVED"] = 1] = "REQUEST_RECEIVED";
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["PREWARMED_POD_RECEIVED"] = 2] = "PREWARMED_POD_RECEIVED";
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["POD_REQUESTED"] = 3] = "POD_REQUESTED";
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["POD_READY"] = 4] = "POD_READY";
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["FIRST_TOKEN"] = 5] = "FIRST_TOKEN";
      CloudAgentTimingEventType2[CloudAgentTimingEventType2["STALE_SNAPSHOT_USED"] = 6] = "STALE_SNAPSHOT_USED";
    })(CloudAgentTimingEventType || (CloudAgentTimingEventType = {}));
    proto3.util.setEnumType(CloudAgentTimingEventType, "aiserver.v1.CloudAgentTimingEventType", [
      { no: 0, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_REQUEST_RECEIVED" },
      { no: 2, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_PREWARMED_POD_RECEIVED" },
      { no: 3, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_POD_REQUESTED" },
      { no: 4, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_POD_READY" },
      { no: 5, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_FIRST_TOKEN" },
      { no: 6, name: "CLOUD_AGENT_TIMING_EVENT_TYPE_STALE_SNAPSHOT_USED" }
    ]);
    (function(GithubAccessErrorType2) {
      GithubAccessErrorType2[GithubAccessErrorType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GithubAccessErrorType2[GithubAccessErrorType2["NONE"] = 1] = "NONE";
      GithubAccessErrorType2[GithubAccessErrorType2["NO_AUTH_TOKEN"] = 2] = "NO_AUTH_TOKEN";
      GithubAccessErrorType2[GithubAccessErrorType2["APP_NOT_INSTALLED"] = 3] = "APP_NOT_INSTALLED";
      GithubAccessErrorType2[GithubAccessErrorType2["USER_NO_ACCESS"] = 4] = "USER_NO_ACCESS";
      GithubAccessErrorType2[GithubAccessErrorType2["APP_INSUFFICIENT_PERMS"] = 5] = "APP_INSUFFICIENT_PERMS";
      GithubAccessErrorType2[GithubAccessErrorType2["PUBLIC_REPO"] = 6] = "PUBLIC_REPO";
    })(GithubAccessErrorType || (GithubAccessErrorType = {}));
    proto3.util.setEnumType(GithubAccessErrorType, "aiserver.v1.GithubAccessErrorType", [
      { no: 0, name: "GITHUB_ACCESS_ERROR_TYPE_UNSPECIFIED" },
      { no: 1, name: "GITHUB_ACCESS_ERROR_TYPE_NONE" },
      { no: 2, name: "GITHUB_ACCESS_ERROR_TYPE_NO_AUTH_TOKEN" },
      { no: 3, name: "GITHUB_ACCESS_ERROR_TYPE_APP_NOT_INSTALLED" },
      { no: 4, name: "GITHUB_ACCESS_ERROR_TYPE_USER_NO_ACCESS" },
      { no: 5, name: "GITHUB_ACCESS_ERROR_TYPE_APP_INSUFFICIENT_PERMS" },
      { no: 6, name: "GITHUB_ACCESS_ERROR_TYPE_PUBLIC_REPO" }
    ]);
    (function(EnvironmentWriteSource2) {
      EnvironmentWriteSource2[EnvironmentWriteSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentWriteSource2[EnvironmentWriteSource2["DASHBOARD"] = 1] = "DASHBOARD";
      EnvironmentWriteSource2[EnvironmentWriteSource2["SETUP_FLOW"] = 2] = "SETUP_FLOW";
      EnvironmentWriteSource2[EnvironmentWriteSource2["SDK_V1"] = 3] = "SDK_V1";
      EnvironmentWriteSource2[EnvironmentWriteSource2["RESTORE"] = 4] = "RESTORE";
    })(EnvironmentWriteSource || (EnvironmentWriteSource = {}));
    proto3.util.setEnumType(EnvironmentWriteSource, "aiserver.v1.EnvironmentWriteSource", [
      { no: 0, name: "ENVIRONMENT_WRITE_SOURCE_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_WRITE_SOURCE_DASHBOARD" },
      { no: 2, name: "ENVIRONMENT_WRITE_SOURCE_SETUP_FLOW" },
      { no: 3, name: "ENVIRONMENT_WRITE_SOURCE_SDK_V1" },
      { no: 4, name: "ENVIRONMENT_WRITE_SOURCE_RESTORE" }
    ]);
    (function(EnvironmentType2) {
      EnvironmentType2[EnvironmentType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentType2[EnvironmentType2["PERSONAL"] = 1] = "PERSONAL";
      EnvironmentType2[EnvironmentType2["TEAM"] = 2] = "TEAM";
    })(EnvironmentType || (EnvironmentType = {}));
    proto3.util.setEnumType(EnvironmentType, "aiserver.v1.EnvironmentType", [
      { no: 0, name: "ENVIRONMENT_TYPE_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_TYPE_PERSONAL" },
      { no: 2, name: "ENVIRONMENT_TYPE_TEAM" }
    ]);
    (function(LogicalEnvironmentScope2) {
      LogicalEnvironmentScope2[LogicalEnvironmentScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      LogicalEnvironmentScope2[LogicalEnvironmentScope2["PERSONAL"] = 1] = "PERSONAL";
      LogicalEnvironmentScope2[LogicalEnvironmentScope2["TEAM"] = 2] = "TEAM";
      LogicalEnvironmentScope2[LogicalEnvironmentScope2["REPOSITORY"] = 3] = "REPOSITORY";
    })(LogicalEnvironmentScope || (LogicalEnvironmentScope = {}));
    proto3.util.setEnumType(LogicalEnvironmentScope, "aiserver.v1.LogicalEnvironmentScope", [
      { no: 0, name: "LOGICAL_ENVIRONMENT_SCOPE_UNSPECIFIED" },
      { no: 1, name: "LOGICAL_ENVIRONMENT_SCOPE_PERSONAL" },
      { no: 2, name: "LOGICAL_ENVIRONMENT_SCOPE_TEAM" },
      { no: 3, name: "LOGICAL_ENVIRONMENT_SCOPE_REPOSITORY" }
    ]);
    (function(EnvironmentBuildRowStatus2) {
      EnvironmentBuildRowStatus2[EnvironmentBuildRowStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentBuildRowStatus2[EnvironmentBuildRowStatus2["IN_PROGRESS"] = 1] = "IN_PROGRESS";
      EnvironmentBuildRowStatus2[EnvironmentBuildRowStatus2["SUCCEEDED"] = 2] = "SUCCEEDED";
      EnvironmentBuildRowStatus2[EnvironmentBuildRowStatus2["FAILED"] = 3] = "FAILED";
      EnvironmentBuildRowStatus2[EnvironmentBuildRowStatus2["CANCELLED"] = 4] = "CANCELLED";
      EnvironmentBuildRowStatus2[EnvironmentBuildRowStatus2["SKIPPED"] = 5] = "SKIPPED";
    })(EnvironmentBuildRowStatus || (EnvironmentBuildRowStatus = {}));
    proto3.util.setEnumType(EnvironmentBuildRowStatus, "aiserver.v1.EnvironmentBuildRowStatus", [
      { no: 0, name: "ENVIRONMENT_BUILD_ROW_STATUS_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_BUILD_ROW_STATUS_IN_PROGRESS" },
      { no: 2, name: "ENVIRONMENT_BUILD_ROW_STATUS_SUCCEEDED" },
      { no: 3, name: "ENVIRONMENT_BUILD_ROW_STATUS_FAILED" },
      { no: 4, name: "ENVIRONMENT_BUILD_ROW_STATUS_CANCELLED" },
      { no: 5, name: "ENVIRONMENT_BUILD_ROW_STATUS_SKIPPED" }
    ]);
    (function(EnvironmentBuildRowTriggerType2) {
      EnvironmentBuildRowTriggerType2[EnvironmentBuildRowTriggerType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentBuildRowTriggerType2[EnvironmentBuildRowTriggerType2["MANUAL"] = 1] = "MANUAL";
      EnvironmentBuildRowTriggerType2[EnvironmentBuildRowTriggerType2["RECURRING"] = 2] = "RECURRING";
      EnvironmentBuildRowTriggerType2[EnvironmentBuildRowTriggerType2["CONFIG_CHANGE"] = 3] = "CONFIG_CHANGE";
    })(EnvironmentBuildRowTriggerType || (EnvironmentBuildRowTriggerType = {}));
    proto3.util.setEnumType(EnvironmentBuildRowTriggerType, "aiserver.v1.EnvironmentBuildRowTriggerType", [
      { no: 0, name: "ENVIRONMENT_BUILD_ROW_TRIGGER_TYPE_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_BUILD_ROW_TRIGGER_TYPE_MANUAL" },
      { no: 2, name: "ENVIRONMENT_BUILD_ROW_TRIGGER_TYPE_RECURRING" },
      { no: 3, name: "ENVIRONMENT_BUILD_ROW_TRIGGER_TYPE_CONFIG_CHANGE" }
    ]);
    (function(EnvironmentBuildRowSource2) {
      EnvironmentBuildRowSource2[EnvironmentBuildRowSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentBuildRowSource2[EnvironmentBuildRowSource2["SYSTEM"] = 1] = "SYSTEM";
      EnvironmentBuildRowSource2[EnvironmentBuildRowSource2["WEBSITE"] = 2] = "WEBSITE";
      EnvironmentBuildRowSource2[EnvironmentBuildRowSource2["API"] = 3] = "API";
      EnvironmentBuildRowSource2[EnvironmentBuildRowSource2["AGENT"] = 4] = "AGENT";
    })(EnvironmentBuildRowSource || (EnvironmentBuildRowSource = {}));
    proto3.util.setEnumType(EnvironmentBuildRowSource, "aiserver.v1.EnvironmentBuildRowSource", [
      { no: 0, name: "ENVIRONMENT_BUILD_ROW_SOURCE_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_BUILD_ROW_SOURCE_SYSTEM" },
      { no: 2, name: "ENVIRONMENT_BUILD_ROW_SOURCE_WEBSITE" },
      { no: 3, name: "ENVIRONMENT_BUILD_ROW_SOURCE_API" },
      { no: 4, name: "ENVIRONMENT_BUILD_ROW_SOURCE_AGENT" }
    ]);
    (function(EnvironmentBuildRowFailureType2) {
      EnvironmentBuildRowFailureType2[EnvironmentBuildRowFailureType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentBuildRowFailureType2[EnvironmentBuildRowFailureType2["INSTALL_FAILED"] = 1] = "INSTALL_FAILED";
      EnvironmentBuildRowFailureType2[EnvironmentBuildRowFailureType2["TERMINAL_FAILURE"] = 2] = "TERMINAL_FAILURE";
    })(EnvironmentBuildRowFailureType || (EnvironmentBuildRowFailureType = {}));
    proto3.util.setEnumType(EnvironmentBuildRowFailureType, "aiserver.v1.EnvironmentBuildRowFailureType", [
      { no: 0, name: "ENVIRONMENT_BUILD_ROW_FAILURE_TYPE_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_BUILD_ROW_FAILURE_TYPE_INSTALL_FAILED" },
      { no: 2, name: "ENVIRONMENT_BUILD_ROW_FAILURE_TYPE_TERMINAL_FAILURE" }
    ]);
    (function(MultiRepoEnvironmentReusePolicy2) {
      MultiRepoEnvironmentReusePolicy2[MultiRepoEnvironmentReusePolicy2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      MultiRepoEnvironmentReusePolicy2[MultiRepoEnvironmentReusePolicy2["SAME_SCOPE_ONLY"] = 1] = "SAME_SCOPE_ONLY";
      MultiRepoEnvironmentReusePolicy2[MultiRepoEnvironmentReusePolicy2["ALLOW_TEAM_NAMED_FOR_PERSONAL"] = 2] = "ALLOW_TEAM_NAMED_FOR_PERSONAL";
    })(MultiRepoEnvironmentReusePolicy || (MultiRepoEnvironmentReusePolicy = {}));
    proto3.util.setEnumType(MultiRepoEnvironmentReusePolicy, "aiserver.v1.MultiRepoEnvironmentReusePolicy", [
      { no: 0, name: "MULTI_REPO_ENVIRONMENT_REUSE_POLICY_UNSPECIFIED" },
      { no: 1, name: "MULTI_REPO_ENVIRONMENT_REUSE_POLICY_SAME_SCOPE_ONLY" },
      { no: 2, name: "MULTI_REPO_ENVIRONMENT_REUSE_POLICY_ALLOW_TEAM_NAMED_FOR_PERSONAL" }
    ]);
    (function(EnvironmentVersionSourceKind2) {
      EnvironmentVersionSourceKind2[EnvironmentVersionSourceKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentVersionSourceKind2[EnvironmentVersionSourceKind2["REPO_FILE"] = 1] = "REPO_FILE";
      EnvironmentVersionSourceKind2[EnvironmentVersionSourceKind2["DATABASE_USER"] = 2] = "DATABASE_USER";
      EnvironmentVersionSourceKind2[EnvironmentVersionSourceKind2["DATABASE_TEAM"] = 3] = "DATABASE_TEAM";
      EnvironmentVersionSourceKind2[EnvironmentVersionSourceKind2["REQUEST_OVERRIDE"] = 4] = "REQUEST_OVERRIDE";
    })(EnvironmentVersionSourceKind || (EnvironmentVersionSourceKind = {}));
    proto3.util.setEnumType(EnvironmentVersionSourceKind, "aiserver.v1.EnvironmentVersionSourceKind", [
      { no: 0, name: "ENVIRONMENT_VERSION_SOURCE_KIND_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_VERSION_SOURCE_KIND_REPO_FILE" },
      { no: 2, name: "ENVIRONMENT_VERSION_SOURCE_KIND_DATABASE_USER" },
      { no: 3, name: "ENVIRONMENT_VERSION_SOURCE_KIND_DATABASE_TEAM" },
      { no: 4, name: "ENVIRONMENT_VERSION_SOURCE_KIND_REQUEST_OVERRIDE" }
    ]);
    (function(EnvironmentUpdateEventKind2) {
      EnvironmentUpdateEventKind2[EnvironmentUpdateEventKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      EnvironmentUpdateEventKind2[EnvironmentUpdateEventKind2["CREATED"] = 1] = "CREATED";
      EnvironmentUpdateEventKind2[EnvironmentUpdateEventKind2["UPDATED"] = 2] = "UPDATED";
      EnvironmentUpdateEventKind2[EnvironmentUpdateEventKind2["DELETED"] = 3] = "DELETED";
      EnvironmentUpdateEventKind2[EnvironmentUpdateEventKind2["FORWARD_FILLED"] = 4] = "FORWARD_FILLED";
    })(EnvironmentUpdateEventKind || (EnvironmentUpdateEventKind = {}));
    proto3.util.setEnumType(EnvironmentUpdateEventKind, "aiserver.v1.EnvironmentUpdateEventKind", [
      { no: 0, name: "ENVIRONMENT_UPDATE_EVENT_KIND_UNSPECIFIED" },
      { no: 1, name: "ENVIRONMENT_UPDATE_EVENT_KIND_CREATED" },
      { no: 2, name: "ENVIRONMENT_UPDATE_EVENT_KIND_UPDATED" },
      { no: 3, name: "ENVIRONMENT_UPDATE_EVENT_KIND_DELETED" },
      { no: 4, name: "ENVIRONMENT_UPDATE_EVENT_KIND_FORWARD_FILLED" }
    ]);
    (function(AutoCreatePrSetting2) {
      AutoCreatePrSetting2[AutoCreatePrSetting2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AutoCreatePrSetting2[AutoCreatePrSetting2["ALWAYS"] = 1] = "ALWAYS";
      AutoCreatePrSetting2[AutoCreatePrSetting2["SINGLE"] = 2] = "SINGLE";
      AutoCreatePrSetting2[AutoCreatePrSetting2["NEVER"] = 3] = "NEVER";
    })(AutoCreatePrSetting || (AutoCreatePrSetting = {}));
    proto3.util.setEnumType(AutoCreatePrSetting, "aiserver.v1.AutoCreatePrSetting", [
      { no: 0, name: "AUTO_CREATE_PR_SETTING_UNSPECIFIED" },
      { no: 1, name: "AUTO_CREATE_PR_SETTING_ALWAYS" },
      { no: 2, name: "AUTO_CREATE_PR_SETTING_SINGLE" },
      { no: 3, name: "AUTO_CREATE_PR_SETTING_NEVER" }
    ]);
    (function(BackgroundComposerQuickActionExecutionMode2) {
      BackgroundComposerQuickActionExecutionMode2[BackgroundComposerQuickActionExecutionMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundComposerQuickActionExecutionMode2[BackgroundComposerQuickActionExecutionMode2["SUBAGENT"] = 1] = "SUBAGENT";
      BackgroundComposerQuickActionExecutionMode2[BackgroundComposerQuickActionExecutionMode2["PARENT_AGENT"] = 2] = "PARENT_AGENT";
    })(BackgroundComposerQuickActionExecutionMode || (BackgroundComposerQuickActionExecutionMode = {}));
    proto3.util.setEnumType(BackgroundComposerQuickActionExecutionMode, "aiserver.v1.BackgroundComposerQuickActionExecutionMode", [
      { no: 0, name: "BACKGROUND_COMPOSER_QUICK_ACTION_EXECUTION_MODE_UNSPECIFIED" },
      { no: 1, name: "BACKGROUND_COMPOSER_QUICK_ACTION_EXECUTION_MODE_SUBAGENT" },
      { no: 2, name: "BACKGROUND_COMPOSER_QUICK_ACTION_EXECUTION_MODE_PARENT_AGENT" }
    ]);
    (function(BackgroundComposerQuickActionSubagentTemplateScope2) {
      BackgroundComposerQuickActionSubagentTemplateScope2[BackgroundComposerQuickActionSubagentTemplateScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundComposerQuickActionSubagentTemplateScope2[BackgroundComposerQuickActionSubagentTemplateScope2["BUILTIN"] = 1] = "BUILTIN";
      BackgroundComposerQuickActionSubagentTemplateScope2[BackgroundComposerQuickActionSubagentTemplateScope2["USER"] = 2] = "USER";
      BackgroundComposerQuickActionSubagentTemplateScope2[BackgroundComposerQuickActionSubagentTemplateScope2["TEAM"] = 3] = "TEAM";
    })(BackgroundComposerQuickActionSubagentTemplateScope || (BackgroundComposerQuickActionSubagentTemplateScope = {}));
    proto3.util.setEnumType(BackgroundComposerQuickActionSubagentTemplateScope, "aiserver.v1.BackgroundComposerQuickActionSubagentTemplateScope", [
      { no: 0, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_UNSPECIFIED" },
      { no: 1, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_BUILTIN" },
      { no: 2, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_USER" },
      { no: 3, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_SCOPE_TEAM" }
    ]);
    (function(BackgroundComposerQuickActionSubagentTemplateOperation2) {
      BackgroundComposerQuickActionSubagentTemplateOperation2[BackgroundComposerQuickActionSubagentTemplateOperation2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      BackgroundComposerQuickActionSubagentTemplateOperation2[BackgroundComposerQuickActionSubagentTemplateOperation2["CREATE"] = 1] = "CREATE";
      BackgroundComposerQuickActionSubagentTemplateOperation2[BackgroundComposerQuickActionSubagentTemplateOperation2["UPDATE"] = 2] = "UPDATE";
      BackgroundComposerQuickActionSubagentTemplateOperation2[BackgroundComposerQuickActionSubagentTemplateOperation2["DELETE"] = 3] = "DELETE";
    })(BackgroundComposerQuickActionSubagentTemplateOperation || (BackgroundComposerQuickActionSubagentTemplateOperation = {}));
    proto3.util.setEnumType(BackgroundComposerQuickActionSubagentTemplateOperation, "aiserver.v1.BackgroundComposerQuickActionSubagentTemplateOperation", [
      { no: 0, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_UNSPECIFIED" },
      { no: 1, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_CREATE" },
      { no: 2, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_UPDATE" },
      { no: 3, name: "BACKGROUND_COMPOSER_QUICK_ACTION_SUBAGENT_TEMPLATE_OPERATION_DELETE" }
    ]);
    (function(PRDeploymentState2) {
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_UNSPECIFIED"] = 0] = "PR_DEPLOYMENT_STATE_UNSPECIFIED";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_UNKNOWN"] = 1] = "PR_DEPLOYMENT_STATE_UNKNOWN";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_PENDING"] = 2] = "PR_DEPLOYMENT_STATE_PENDING";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_QUEUED"] = 3] = "PR_DEPLOYMENT_STATE_QUEUED";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_IN_PROGRESS"] = 4] = "PR_DEPLOYMENT_STATE_IN_PROGRESS";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_SUCCESS"] = 5] = "PR_DEPLOYMENT_STATE_SUCCESS";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_FAILURE"] = 6] = "PR_DEPLOYMENT_STATE_FAILURE";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_ERROR"] = 7] = "PR_DEPLOYMENT_STATE_ERROR";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_INACTIVE"] = 8] = "PR_DEPLOYMENT_STATE_INACTIVE";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_WAITING"] = 9] = "PR_DEPLOYMENT_STATE_WAITING";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_ACTIVE"] = 10] = "PR_DEPLOYMENT_STATE_ACTIVE";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_ABANDONED"] = 11] = "PR_DEPLOYMENT_STATE_ABANDONED";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_DESTROYED"] = 12] = "PR_DEPLOYMENT_STATE_DESTROYED";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_BLOCKED"] = 13] = "PR_DEPLOYMENT_STATE_BLOCKED";
      PRDeploymentState2[PRDeploymentState2["PR_DEPLOYMENT_STATE_CANCELED"] = 14] = "PR_DEPLOYMENT_STATE_CANCELED";
    })(PRDeploymentState || (PRDeploymentState = {}));
    proto3.util.setEnumType(PRDeploymentState, "aiserver.v1.PRDeploymentState", [
      { no: 0, name: "PR_DEPLOYMENT_STATE_UNSPECIFIED" },
      { no: 1, name: "PR_DEPLOYMENT_STATE_UNKNOWN" },
      { no: 2, name: "PR_DEPLOYMENT_STATE_PENDING" },
      { no: 3, name: "PR_DEPLOYMENT_STATE_QUEUED" },
      { no: 4, name: "PR_DEPLOYMENT_STATE_IN_PROGRESS" },
      { no: 5, name: "PR_DEPLOYMENT_STATE_SUCCESS" },
      { no: 6, name: "PR_DEPLOYMENT_STATE_FAILURE" },
      { no: 7, name: "PR_DEPLOYMENT_STATE_ERROR" },
      { no: 8, name: "PR_DEPLOYMENT_STATE_INACTIVE" },
      { no: 9, name: "PR_DEPLOYMENT_STATE_WAITING" },
      { no: 10, name: "PR_DEPLOYMENT_STATE_ACTIVE" },
      { no: 11, name: "PR_DEPLOYMENT_STATE_ABANDONED" },
      { no: 12, name: "PR_DEPLOYMENT_STATE_DESTROYED" },
      { no: 13, name: "PR_DEPLOYMENT_STATE_BLOCKED" },
      { no: 14, name: "PR_DEPLOYMENT_STATE_CANCELED" }
    ]);
    (function(PRDeploymentStatusState2) {
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED"] = 0] = "PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_UNKNOWN"] = 1] = "PR_DEPLOYMENT_STATUS_STATE_UNKNOWN";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_PENDING"] = 2] = "PR_DEPLOYMENT_STATUS_STATE_PENDING";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_QUEUED"] = 3] = "PR_DEPLOYMENT_STATUS_STATE_QUEUED";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS"] = 4] = "PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_SUCCESS"] = 5] = "PR_DEPLOYMENT_STATUS_STATE_SUCCESS";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_FAILURE"] = 6] = "PR_DEPLOYMENT_STATUS_STATE_FAILURE";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_ERROR"] = 7] = "PR_DEPLOYMENT_STATUS_STATE_ERROR";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_INACTIVE"] = 8] = "PR_DEPLOYMENT_STATUS_STATE_INACTIVE";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_WAITING"] = 9] = "PR_DEPLOYMENT_STATUS_STATE_WAITING";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_BLOCKED"] = 10] = "PR_DEPLOYMENT_STATUS_STATE_BLOCKED";
      PRDeploymentStatusState2[PRDeploymentStatusState2["PR_DEPLOYMENT_STATUS_STATE_CANCELED"] = 11] = "PR_DEPLOYMENT_STATUS_STATE_CANCELED";
    })(PRDeploymentStatusState || (PRDeploymentStatusState = {}));
    proto3.util.setEnumType(PRDeploymentStatusState, "aiserver.v1.PRDeploymentStatusState", [
      { no: 0, name: "PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED" },
      { no: 1, name: "PR_DEPLOYMENT_STATUS_STATE_UNKNOWN" },
      { no: 2, name: "PR_DEPLOYMENT_STATUS_STATE_PENDING" },
      { no: 3, name: "PR_DEPLOYMENT_STATUS_STATE_QUEUED" },
      { no: 4, name: "PR_DEPLOYMENT_STATUS_STATE_IN_PROGRESS" },
      { no: 5, name: "PR_DEPLOYMENT_STATUS_STATE_SUCCESS" },
      { no: 6, name: "PR_DEPLOYMENT_STATUS_STATE_FAILURE" },
      { no: 7, name: "PR_DEPLOYMENT_STATUS_STATE_ERROR" },
      { no: 8, name: "PR_DEPLOYMENT_STATUS_STATE_INACTIVE" },
      { no: 9, name: "PR_DEPLOYMENT_STATUS_STATE_WAITING" },
      { no: 10, name: "PR_DEPLOYMENT_STATUS_STATE_BLOCKED" },
      { no: 11, name: "PR_DEPLOYMENT_STATUS_STATE_CANCELED" }
    ]);
    (function(PushPlatform2) {
      PushPlatform2[PushPlatform2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PushPlatform2[PushPlatform2["IOS"] = 1] = "IOS";
      PushPlatform2[PushPlatform2["ANDROID"] = 2] = "ANDROID";
      PushPlatform2[PushPlatform2["WEB"] = 3] = "WEB";
    })(PushPlatform || (PushPlatform = {}));
    proto3.util.setEnumType(PushPlatform, "aiserver.v1.PushPlatform", [
      { no: 0, name: "PUSH_PLATFORM_UNSPECIFIED" },
      { no: 1, name: "PUSH_PLATFORM_IOS" },
      { no: 2, name: "PUSH_PLATFORM_ANDROID" },
      { no: 3, name: "PUSH_PLATFORM_WEB" }
    ]);
    (function(StartingMessageType2) {
      StartingMessageType2[StartingMessageType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StartingMessageType2[StartingMessageType2["USER_MESSAGE"] = 1] = "USER_MESSAGE";
      StartingMessageType2[StartingMessageType2["PLAN_START"] = 2] = "PLAN_START";
      StartingMessageType2[StartingMessageType2["PLAN_EXECUTE"] = 3] = "PLAN_EXECUTE";
    })(StartingMessageType || (StartingMessageType = {}));
    proto3.util.setEnumType(StartingMessageType, "aiserver.v1.StartingMessageType", [
      { no: 0, name: "STARTING_MESSAGE_TYPE_UNSPECIFIED" },
      { no: 1, name: "STARTING_MESSAGE_TYPE_USER_MESSAGE" },
      { no: 2, name: "STARTING_MESSAGE_TYPE_PLAN_START" },
      { no: 3, name: "STARTING_MESSAGE_TYPE_PLAN_EXECUTE" }
    ]);
    (function(NextTurnSystemReminderKind2) {
      NextTurnSystemReminderKind2[NextTurnSystemReminderKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      NextTurnSystemReminderKind2[NextTurnSystemReminderKind2["PR_TITLE_EDITED"] = 1] = "PR_TITLE_EDITED";
      NextTurnSystemReminderKind2[NextTurnSystemReminderKind2["PR_DESCRIPTION_EDITED"] = 2] = "PR_DESCRIPTION_EDITED";
    })(NextTurnSystemReminderKind || (NextTurnSystemReminderKind = {}));
    proto3.util.setEnumType(NextTurnSystemReminderKind, "aiserver.v1.NextTurnSystemReminderKind", [
      { no: 0, name: "NEXT_TURN_SYSTEM_REMINDER_KIND_UNSPECIFIED" },
      { no: 1, name: "NEXT_TURN_SYSTEM_REMINDER_KIND_PR_TITLE_EDITED" },
      { no: 2, name: "NEXT_TURN_SYSTEM_REMINDER_KIND_PR_DESCRIPTION_EDITED" }
    ]);
    (function(CloudAgentStartupWarningType2) {
      CloudAgentStartupWarningType2[CloudAgentStartupWarningType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentStartupWarningType2[CloudAgentStartupWarningType2["SNAPSHOT_EXPIRED"] = 1] = "SNAPSHOT_EXPIRED";
      CloudAgentStartupWarningType2[CloudAgentStartupWarningType2["SNAPSHOT_INVALID"] = 2] = "SNAPSHOT_INVALID";
      CloudAgentStartupWarningType2[CloudAgentStartupWarningType2["SNAPSHOT_NOT_FOUND_OR_NO_ACCESS"] = 3] = "SNAPSHOT_NOT_FOUND_OR_NO_ACCESS";
      CloudAgentStartupWarningType2[CloudAgentStartupWarningType2["SNAPSHOT_COPY_FAILED"] = 4] = "SNAPSHOT_COPY_FAILED";
    })(CloudAgentStartupWarningType || (CloudAgentStartupWarningType = {}));
    proto3.util.setEnumType(CloudAgentStartupWarningType, "aiserver.v1.CloudAgentStartupWarningType", [
      { no: 0, name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_EXPIRED" },
      { no: 2, name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_INVALID" },
      { no: 3, name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_NOT_FOUND_OR_NO_ACCESS" },
      { no: 4, name: "CLOUD_AGENT_STARTUP_WARNING_TYPE_SNAPSHOT_COPY_FAILED" }
    ]);
    (function(ModelRoutingLoadTestCancelOutcome2) {
      ModelRoutingLoadTestCancelOutcome2[ModelRoutingLoadTestCancelOutcome2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ModelRoutingLoadTestCancelOutcome2[ModelRoutingLoadTestCancelOutcome2["CANCEL_REQUESTED"] = 1] = "CANCEL_REQUESTED";
      ModelRoutingLoadTestCancelOutcome2[ModelRoutingLoadTestCancelOutcome2["NOT_FOUND"] = 2] = "NOT_FOUND";
      ModelRoutingLoadTestCancelOutcome2[ModelRoutingLoadTestCancelOutcome2["ALREADY_CLOSED"] = 3] = "ALREADY_CLOSED";
    })(ModelRoutingLoadTestCancelOutcome || (ModelRoutingLoadTestCancelOutcome = {}));
    proto3.util.setEnumType(ModelRoutingLoadTestCancelOutcome, "aiserver.v1.ModelRoutingLoadTestCancelOutcome", [
      { no: 0, name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_UNSPECIFIED" },
      { no: 1, name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_CANCEL_REQUESTED" },
      { no: 2, name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_NOT_FOUND" },
      { no: 3, name: "MODEL_ROUTING_LOAD_TEST_CANCEL_OUTCOME_ALREADY_CLOSED" }
    ]);
    (function(CloudAgentMemoryDbLogSource2) {
      CloudAgentMemoryDbLogSource2[CloudAgentMemoryDbLogSource2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      CloudAgentMemoryDbLogSource2[CloudAgentMemoryDbLogSource2["DOCKER_BUILD"] = 1] = "DOCKER_BUILD";
      CloudAgentMemoryDbLogSource2[CloudAgentMemoryDbLogSource2["SETUP"] = 2] = "SETUP";
    })(CloudAgentMemoryDbLogSource || (CloudAgentMemoryDbLogSource = {}));
    proto3.util.setEnumType(CloudAgentMemoryDbLogSource, "aiserver.v1.CloudAgentMemoryDbLogSource", [
      { no: 0, name: "CLOUD_AGENT_MEMORY_DB_LOG_SOURCE_UNSPECIFIED" },
      { no: 1, name: "CLOUD_AGENT_MEMORY_DB_LOG_SOURCE_DOCKER_BUILD" },
      { no: 2, name: "CLOUD_AGENT_MEMORY_DB_LOG_SOURCE_SETUP" }
    ]);
    (function(PrivateWorkerListScope2) {
      PrivateWorkerListScope2[PrivateWorkerListScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrivateWorkerListScope2[PrivateWorkerListScope2["ALL"] = 1] = "ALL";
      PrivateWorkerListScope2[PrivateWorkerListScope2["TEAM_POOL"] = 2] = "TEAM_POOL";
      PrivateWorkerListScope2[PrivateWorkerListScope2["PERSONAL"] = 3] = "PERSONAL";
    })(PrivateWorkerListScope || (PrivateWorkerListScope = {}));
    proto3.util.setEnumType(PrivateWorkerListScope, "aiserver.v1.PrivateWorkerListScope", [
      { no: 0, name: "PRIVATE_WORKER_LIST_SCOPE_UNSPECIFIED" },
      { no: 1, name: "PRIVATE_WORKER_LIST_SCOPE_ALL" },
      { no: 2, name: "PRIVATE_WORKER_LIST_SCOPE_TEAM_POOL" },
      { no: 3, name: "PRIVATE_WORKER_LIST_SCOPE_PERSONAL" }
    ]);
    (function(PrivateWorkerPoolScope2) {
      PrivateWorkerPoolScope2[PrivateWorkerPoolScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrivateWorkerPoolScope2[PrivateWorkerPoolScope2["USER"] = 1] = "USER";
      PrivateWorkerPoolScope2[PrivateWorkerPoolScope2["TEAM"] = 2] = "TEAM";
    })(PrivateWorkerPoolScope || (PrivateWorkerPoolScope = {}));
    proto3.util.setEnumType(PrivateWorkerPoolScope, "aiserver.v1.PrivateWorkerPoolScope", [
      { no: 0, name: "PRIVATE_WORKER_POOL_SCOPE_UNSPECIFIED" },
      { no: 1, name: "PRIVATE_WORKER_POOL_SCOPE_USER" },
      { no: 2, name: "PRIVATE_WORKER_POOL_SCOPE_TEAM" }
    ]);
    (function(PrivateWorkerStatusFilter2) {
      PrivateWorkerStatusFilter2[PrivateWorkerStatusFilter2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PrivateWorkerStatusFilter2[PrivateWorkerStatusFilter2["ALL"] = 1] = "ALL";
      PrivateWorkerStatusFilter2[PrivateWorkerStatusFilter2["IN_USE"] = 2] = "IN_USE";
      PrivateWorkerStatusFilter2[PrivateWorkerStatusFilter2["IDLE"] = 3] = "IDLE";
    })(PrivateWorkerStatusFilter || (PrivateWorkerStatusFilter = {}));
    proto3.util.setEnumType(PrivateWorkerStatusFilter, "aiserver.v1.PrivateWorkerStatusFilter", [
      { no: 0, name: "PRIVATE_WORKER_STATUS_FILTER_UNSPECIFIED" },
      { no: 1, name: "PRIVATE_WORKER_STATUS_FILTER_ALL" },
      { no: 2, name: "PRIVATE_WORKER_STATUS_FILTER_IN_USE" },
      { no: 3, name: "PRIVATE_WORKER_STATUS_FILTER_IDLE" }
    ]);
    (function(AgentStoreKind2) {
      AgentStoreKind2[AgentStoreKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreKind2[AgentStoreKind2["CLOUD"] = 1] = "CLOUD";
      AgentStoreKind2[AgentStoreKind2["LOCAL"] = 2] = "LOCAL";
      AgentStoreKind2[AgentStoreKind2["AUTOMATION"] = 3] = "AUTOMATION";
      AgentStoreKind2[AgentStoreKind2["USER"] = 4] = "USER";
      AgentStoreKind2[AgentStoreKind2["TEAM"] = 5] = "TEAM";
      AgentStoreKind2[AgentStoreKind2["NAMED_AGENT"] = 6] = "NAMED_AGENT";
    })(AgentStoreKind || (AgentStoreKind = {}));
    proto3.util.setEnumType(AgentStoreKind, "aiserver.v1.AgentStoreKind", [
      { no: 0, name: "AGENT_STORE_KIND_UNSPECIFIED" },
      { no: 1, name: "AGENT_STORE_KIND_CLOUD" },
      { no: 2, name: "AGENT_STORE_KIND_LOCAL" },
      { no: 3, name: "AGENT_STORE_KIND_AUTOMATION" },
      { no: 4, name: "AGENT_STORE_KIND_USER" },
      { no: 5, name: "AGENT_STORE_KIND_TEAM" },
      { no: 6, name: "AGENT_STORE_KIND_NAMED_AGENT" }
    ]);
    (function(AgentStoreSourceKind2) {
      AgentStoreSourceKind2[AgentStoreSourceKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreSourceKind2[AgentStoreSourceKind2["CLOUD"] = 1] = "CLOUD";
      AgentStoreSourceKind2[AgentStoreSourceKind2["LOCAL"] = 2] = "LOCAL";
      AgentStoreSourceKind2[AgentStoreSourceKind2["AUTOMATION"] = 3] = "AUTOMATION";
      AgentStoreSourceKind2[AgentStoreSourceKind2["USER"] = 4] = "USER";
      AgentStoreSourceKind2[AgentStoreSourceKind2["TEAM"] = 5] = "TEAM";
      AgentStoreSourceKind2[AgentStoreSourceKind2["NAMED_AGENT"] = 6] = "NAMED_AGENT";
    })(AgentStoreSourceKind || (AgentStoreSourceKind = {}));
    proto3.util.setEnumType(AgentStoreSourceKind, "aiserver.v1.AgentStoreSourceKind", [
      { no: 0, name: "AGENT_STORE_SOURCE_KIND_UNSPECIFIED" },
      { no: 1, name: "AGENT_STORE_SOURCE_KIND_CLOUD" },
      { no: 2, name: "AGENT_STORE_SOURCE_KIND_LOCAL" },
      { no: 3, name: "AGENT_STORE_SOURCE_KIND_AUTOMATION" },
      { no: 4, name: "AGENT_STORE_SOURCE_KIND_USER" },
      { no: 5, name: "AGENT_STORE_SOURCE_KIND_TEAM" },
      { no: 6, name: "AGENT_STORE_SOURCE_KIND_NAMED_AGENT" }
    ]);
    (function(AgentStoreEntryKind2) {
      AgentStoreEntryKind2[AgentStoreEntryKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreEntryKind2[AgentStoreEntryKind2["DIRECTORY"] = 1] = "DIRECTORY";
      AgentStoreEntryKind2[AgentStoreEntryKind2["FILE"] = 2] = "FILE";
    })(AgentStoreEntryKind || (AgentStoreEntryKind = {}));
    proto3.util.setEnumType(AgentStoreEntryKind, "aiserver.v1.AgentStoreEntryKind", [
      { no: 0, name: "AGENT_STORE_ENTRY_KIND_UNSPECIFIED" },
      { no: 1, name: "AGENT_STORE_ENTRY_KIND_DIRECTORY" },
      { no: 2, name: "AGENT_STORE_ENTRY_KIND_FILE" }
    ]);
    (function(AgentStoreDirectoryListingMode2) {
      AgentStoreDirectoryListingMode2[AgentStoreDirectoryListingMode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreDirectoryListingMode2[AgentStoreDirectoryListingMode2["DIRECTORY_PAGE"] = 1] = "DIRECTORY_PAGE";
      AgentStoreDirectoryListingMode2[AgentStoreDirectoryListingMode2["COMPLETE_FLAT_STORE"] = 2] = "COMPLETE_FLAT_STORE";
    })(AgentStoreDirectoryListingMode || (AgentStoreDirectoryListingMode = {}));
    proto3.util.setEnumType(AgentStoreDirectoryListingMode, "aiserver.v1.AgentStoreDirectoryListingMode", [
      { no: 0, name: "AGENT_STORE_DIRECTORY_LISTING_MODE_UNSPECIFIED" },
      { no: 1, name: "AGENT_STORE_DIRECTORY_LISTING_MODE_DIRECTORY_PAGE" },
      { no: 2, name: "AGENT_STORE_DIRECTORY_LISTING_MODE_COMPLETE_FLAT_STORE" }
    ]);
    (function(AgentStoreMultipartOperationFailureCode2) {
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["PRECONDITION_FAILED"] = 1] = "PRECONDITION_FAILED";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["UPLOAD_NOT_FOUND"] = 2] = "UPLOAD_NOT_FOUND";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["INVALID_PARTS"] = 3] = "INVALID_PARTS";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["CHECKSUM_MISMATCH"] = 4] = "CHECKSUM_MISMATCH";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["TRANSIENT"] = 5] = "TRANSIENT";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["INTERNAL"] = 6] = "INTERNAL";
      AgentStoreMultipartOperationFailureCode2[AgentStoreMultipartOperationFailureCode2["RESTART_REQUIRED"] = 7] = "RESTART_REQUIRED";
    })(AgentStoreMultipartOperationFailureCode || (AgentStoreMultipartOperationFailureCode = {}));
    proto3.util.setEnumType(AgentStoreMultipartOperationFailureCode, "aiserver.v1.AgentStoreMultipartOperationFailureCode", [
      { no: 0, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_UNSPECIFIED" },
      { no: 1, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_PRECONDITION_FAILED" },
      { no: 2, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_UPLOAD_NOT_FOUND" },
      { no: 3, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_INVALID_PARTS" },
      { no: 4, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_CHECKSUM_MISMATCH" },
      { no: 5, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_TRANSIENT" },
      { no: 6, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_INTERNAL" },
      { no: 7, name: "AGENT_STORE_MULTIPART_OPERATION_FAILURE_CODE_RESTART_REQUIRED" }
    ]);
    (function(PromptUploadCompletionStatus2) {
      PromptUploadCompletionStatus2[PromptUploadCompletionStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      PromptUploadCompletionStatus2[PromptUploadCompletionStatus2["COMPLETED"] = 1] = "COMPLETED";
      PromptUploadCompletionStatus2[PromptUploadCompletionStatus2["NOT_FOUND"] = 2] = "NOT_FOUND";
      PromptUploadCompletionStatus2[PromptUploadCompletionStatus2["NO_PARTS"] = 3] = "NO_PARTS";
      PromptUploadCompletionStatus2[PromptUploadCompletionStatus2["INVALID_PARTS"] = 5] = "INVALID_PARTS";
      PromptUploadCompletionStatus2[PromptUploadCompletionStatus2["SIZE_MISMATCH"] = 4] = "SIZE_MISMATCH";
    })(PromptUploadCompletionStatus || (PromptUploadCompletionStatus = {}));
    proto3.util.setEnumType(PromptUploadCompletionStatus, "aiserver.v1.PromptUploadCompletionStatus", [
      { no: 0, name: "PROMPT_UPLOAD_COMPLETION_STATUS_UNSPECIFIED" },
      { no: 1, name: "PROMPT_UPLOAD_COMPLETION_STATUS_COMPLETED" },
      { no: 2, name: "PROMPT_UPLOAD_COMPLETION_STATUS_NOT_FOUND" },
      { no: 3, name: "PROMPT_UPLOAD_COMPLETION_STATUS_NO_PARTS" },
      { no: 5, name: "PROMPT_UPLOAD_COMPLETION_STATUS_INVALID_PARTS" },
      { no: 4, name: "PROMPT_UPLOAD_COMPLETION_STATUS_SIZE_MISMATCH" }
    ]);
    (function(AgentStoreDeleteFileStatus2) {
      AgentStoreDeleteFileStatus2[AgentStoreDeleteFileStatus2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreDeleteFileStatus2[AgentStoreDeleteFileStatus2["DELETED"] = 1] = "DELETED";
      AgentStoreDeleteFileStatus2[AgentStoreDeleteFileStatus2["ALREADY_DELETED"] = 2] = "ALREADY_DELETED";
      AgentStoreDeleteFileStatus2[AgentStoreDeleteFileStatus2["CONFLICT"] = 3] = "CONFLICT";
    })(AgentStoreDeleteFileStatus || (AgentStoreDeleteFileStatus = {}));
    proto3.util.setEnumType(AgentStoreDeleteFileStatus, "aiserver.v1.AgentStoreDeleteFileStatus", [
      { no: 0, name: "AGENT_STORE_DELETE_FILE_STATUS_UNSPECIFIED" },
      { no: 1, name: "AGENT_STORE_DELETE_FILE_STATUS_DELETED" },
      { no: 2, name: "AGENT_STORE_DELETE_FILE_STATUS_ALREADY_DELETED" },
      { no: 3, name: "AGENT_STORE_DELETE_FILE_STATUS_CONFLICT" }
    ]);
    (function(AgentStoreShareVisibility2) {
      AgentStoreShareVisibility2[AgentStoreShareVisibility2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      AgentStoreShareVisibility2[AgentStoreShareVisibility2["TEAM"] = 2] = "TEAM";
      AgentStoreShareVisibility2[AgentStoreShareVisibility2["PUBLIC"] = 3] = "PUBLIC";
    })(AgentStoreShareVisibility || (AgentStoreShareVisibility = {}));
    proto3.util.setEnumType(AgentStoreShareVisibility, "aiserver.v1.AgentStoreShareVisibility", [
      { no: 0, name: "AGENT_STORE_SHARE_VISIBILITY_UNSPECIFIED" },
      { no: 2, name: "AGENT_STORE_SHARE_VISIBILITY_TEAM" },
      { no: 3, name: "AGENT_STORE_SHARE_VISIBILITY_PUBLIC" }
    ]);
    (function(ListSharedAgentStoresScope2) {
      ListSharedAgentStoresScope2[ListSharedAgentStoresScope2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ListSharedAgentStoresScope2[ListSharedAgentStoresScope2["MINE"] = 1] = "MINE";
      ListSharedAgentStoresScope2[ListSharedAgentStoresScope2["TEAM"] = 2] = "TEAM";
    })(ListSharedAgentStoresScope || (ListSharedAgentStoresScope = {}));
    proto3.util.setEnumType(ListSharedAgentStoresScope, "aiserver.v1.ListSharedAgentStoresScope", [
      { no: 0, name: "LIST_SHARED_AGENT_STORES_SCOPE_UNSPECIFIED" },
      { no: 1, name: "LIST_SHARED_AGENT_STORES_SCOPE_MINE" },
      { no: 2, name: "LIST_SHARED_AGENT_STORES_SCOPE_TEAM" }
    ]);
    UpdateBackgroundComposerEnvironmentRequest = class _UpdateBackgroundComposerEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.replace = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateBackgroundComposerEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateBackgroundComposerEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateBackgroundComposerEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerEnvironmentRequest, a, b2);
      }
    };
    UpdateBackgroundComposerEnvironmentRequest.runtime = proto3;
    UpdateBackgroundComposerEnvironmentRequest.typeName = "aiserver.v1.UpdateBackgroundComposerEnvironmentRequest";
    UpdateBackgroundComposerEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "replace",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UpdateBackgroundComposerEnvironmentResponse = class _UpdateBackgroundComposerEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.applied = 0;
        this.removed = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateBackgroundComposerEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateBackgroundComposerEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateBackgroundComposerEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerEnvironmentResponse, a, b2);
      }
    };
    UpdateBackgroundComposerEnvironmentResponse.runtime = proto3;
    UpdateBackgroundComposerEnvironmentResponse.typeName = "aiserver.v1.UpdateBackgroundComposerEnvironmentResponse";
    UpdateBackgroundComposerEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "applied",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "removed",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    GetOptimizedDiffDetailsRequest = class _GetOptimizedDiffDetailsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.excludeBeforeAfterDiffs = false;
        this.committedOnly = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetOptimizedDiffDetailsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetOptimizedDiffDetailsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetOptimizedDiffDetailsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOptimizedDiffDetailsRequest, a, b2);
      }
    };
    GetOptimizedDiffDetailsRequest.runtime = proto3;
    GetOptimizedDiffDetailsRequest.typeName = "aiserver.v1.GetOptimizedDiffDetailsRequest";
    GetOptimizedDiffDetailsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "exclude_before_after_diffs",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "committed_only",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo_url", kind: "scalar", T: 9, opt: true }
    ]);
    GetOptimizedDiffDetailsResponse = class _GetOptimizedDiffDetailsResponse extends Message {
      constructor(data) {
        super();
        this.submoduleDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetOptimizedDiffDetailsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetOptimizedDiffDetailsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetOptimizedDiffDetailsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOptimizedDiffDetailsResponse, a, b2);
      }
    };
    GetOptimizedDiffDetailsResponse.runtime = proto3;
    GetOptimizedDiffDetailsResponse.typeName = "aiserver.v1.GetOptimizedDiffDetailsResponse";
    GetOptimizedDiffDetailsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "diff", kind: "message", T: GitDiff },
      { no: 2, name: "submodule_diffs", kind: "message", T: GetOptimizedDiffDetailsResponse_SubmoduleDiff, repeated: true }
    ]);
    GetOptimizedDiffDetailsResponse_SubmoduleDiff = class _GetOptimizedDiffDetailsResponse_SubmoduleDiff extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.errored = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetOptimizedDiffDetailsResponse_SubmoduleDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetOptimizedDiffDetailsResponse_SubmoduleDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetOptimizedDiffDetailsResponse_SubmoduleDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetOptimizedDiffDetailsResponse_SubmoduleDiff, a, b2);
      }
    };
    GetOptimizedDiffDetailsResponse_SubmoduleDiff.runtime = proto3;
    GetOptimizedDiffDetailsResponse_SubmoduleDiff.typeName = "aiserver.v1.GetOptimizedDiffDetailsResponse.SubmoduleDiff";
    GetOptimizedDiffDetailsResponse_SubmoduleDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "diff", kind: "message", T: GitDiff },
      {
        no: 3,
        name: "errored",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    NotifyBackgroundComposerShownRequest = class _NotifyBackgroundComposerShownRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NotifyBackgroundComposerShownRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NotifyBackgroundComposerShownRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NotifyBackgroundComposerShownRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyBackgroundComposerShownRequest, a, b2);
      }
    };
    NotifyBackgroundComposerShownRequest.runtime = proto3;
    NotifyBackgroundComposerShownRequest.typeName = "aiserver.v1.NotifyBackgroundComposerShownRequest";
    NotifyBackgroundComposerShownRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    NotifyBackgroundComposerShownResponse = class _NotifyBackgroundComposerShownResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NotifyBackgroundComposerShownResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NotifyBackgroundComposerShownResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NotifyBackgroundComposerShownResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NotifyBackgroundComposerShownResponse, a, b2);
      }
    };
    NotifyBackgroundComposerShownResponse.runtime = proto3;
    NotifyBackgroundComposerShownResponse.typeName = "aiserver.v1.NotifyBackgroundComposerShownResponse";
    NotifyBackgroundComposerShownResponse.fields = proto3.util.newFieldList(() => []);
    RenameBackgroundComposerRequest = class _RenameBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.newName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RenameBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RenameBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RenameBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameBackgroundComposerRequest, a, b2);
      }
    };
    RenameBackgroundComposerRequest.runtime = proto3;
    RenameBackgroundComposerRequest.typeName = "aiserver.v1.RenameBackgroundComposerRequest";
    RenameBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "new_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RenameBackgroundComposerResponse = class _RenameBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RenameBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RenameBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RenameBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameBackgroundComposerResponse, a, b2);
      }
    };
    RenameBackgroundComposerResponse.runtime = proto3;
    RenameBackgroundComposerResponse.typeName = "aiserver.v1.RenameBackgroundComposerResponse";
    RenameBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReparentBackgroundComposerRequest = class _ReparentBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.parentAgentId = "";
        this.parentAgentType = CloudSubagentParentAgentType.UNSPECIFIED;
        this.subagentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReparentBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReparentBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReparentBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReparentBackgroundComposerRequest, a, b2);
      }
    };
    ReparentBackgroundComposerRequest.runtime = proto3;
    ReparentBackgroundComposerRequest.typeName = "aiserver.v1.ReparentBackgroundComposerRequest";
    ReparentBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "parent_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "parent_agent_type", kind: "enum", T: proto3.getEnumType(CloudSubagentParentAgentType) },
      {
        no: 4,
        name: "subagent_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReparentBackgroundComposerResponse = class _ReparentBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReparentBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReparentBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReparentBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReparentBackgroundComposerResponse, a, b2);
      }
    };
    ReparentBackgroundComposerResponse.runtime = proto3;
    ReparentBackgroundComposerResponse.typeName = "aiserver.v1.ReparentBackgroundComposerResponse";
    ReparentBackgroundComposerResponse.fields = proto3.util.newFieldList(() => []);
    SetWorkerManagerRequest = class _SetWorkerManagerRequest extends Message {
      constructor(data) {
        super();
        this.workerBcId = "";
        this.managerBcId = "";
        this.spawnKind = ManagerSpawnKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetWorkerManagerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetWorkerManagerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetWorkerManagerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetWorkerManagerRequest, a, b2);
      }
    };
    SetWorkerManagerRequest.runtime = proto3;
    SetWorkerManagerRequest.typeName = "aiserver.v1.SetWorkerManagerRequest";
    SetWorkerManagerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "manager_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "spawn_kind", kind: "enum", T: proto3.getEnumType(ManagerSpawnKind) },
      { no: 4, name: "tool_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    SetWorkerManagerResponse = class _SetWorkerManagerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetWorkerManagerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetWorkerManagerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetWorkerManagerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetWorkerManagerResponse, a, b2);
      }
    };
    SetWorkerManagerResponse.runtime = proto3;
    SetWorkerManagerResponse.typeName = "aiserver.v1.SetWorkerManagerResponse";
    SetWorkerManagerResponse.fields = proto3.util.newFieldList(() => []);
    ClearWorkerManagerRequest = class _ClearWorkerManagerRequest extends Message {
      constructor(data) {
        super();
        this.workerBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ClearWorkerManagerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ClearWorkerManagerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ClearWorkerManagerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClearWorkerManagerRequest, a, b2);
      }
    };
    ClearWorkerManagerRequest.runtime = proto3;
    ClearWorkerManagerRequest.typeName = "aiserver.v1.ClearWorkerManagerRequest";
    ClearWorkerManagerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ClearWorkerManagerResponse = class _ClearWorkerManagerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ClearWorkerManagerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ClearWorkerManagerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ClearWorkerManagerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClearWorkerManagerResponse, a, b2);
      }
    };
    ClearWorkerManagerResponse.runtime = proto3;
    ClearWorkerManagerResponse.typeName = "aiserver.v1.ClearWorkerManagerResponse";
    ClearWorkerManagerResponse.fields = proto3.util.newFieldList(() => []);
    UpdateBackgroundComposerExperimentalModelOptOutRequest = class _UpdateBackgroundComposerExperimentalModelOptOutRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.useExperimentalModelOptOut = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerExperimentalModelOptOutRequest, a, b2);
      }
    };
    UpdateBackgroundComposerExperimentalModelOptOutRequest.runtime = proto3;
    UpdateBackgroundComposerExperimentalModelOptOutRequest.typeName = "aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutRequest";
    UpdateBackgroundComposerExperimentalModelOptOutRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "use_experimental_model_opt_out",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UpdateBackgroundComposerExperimentalModelOptOutResponse = class _UpdateBackgroundComposerExperimentalModelOptOutResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateBackgroundComposerExperimentalModelOptOutResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerExperimentalModelOptOutResponse, a, b2);
      }
    };
    UpdateBackgroundComposerExperimentalModelOptOutResponse.runtime = proto3;
    UpdateBackgroundComposerExperimentalModelOptOutResponse.typeName = "aiserver.v1.UpdateBackgroundComposerExperimentalModelOptOutResponse";
    UpdateBackgroundComposerExperimentalModelOptOutResponse.fields = proto3.util.newFieldList(() => []);
    RefreshGithubAccessTokenInBackgroundComposerRequest = class _RefreshGithubAccessTokenInBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RefreshGithubAccessTokenInBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RefreshGithubAccessTokenInBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RefreshGithubAccessTokenInBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshGithubAccessTokenInBackgroundComposerRequest, a, b2);
      }
    };
    RefreshGithubAccessTokenInBackgroundComposerRequest.runtime = proto3;
    RefreshGithubAccessTokenInBackgroundComposerRequest.typeName = "aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerRequest";
    RefreshGithubAccessTokenInBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RefreshGithubAccessTokenInBackgroundComposerResponse = class _RefreshGithubAccessTokenInBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RefreshGithubAccessTokenInBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RefreshGithubAccessTokenInBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RefreshGithubAccessTokenInBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RefreshGithubAccessTokenInBackgroundComposerResponse, a, b2);
      }
    };
    RefreshGithubAccessTokenInBackgroundComposerResponse.runtime = proto3;
    RefreshGithubAccessTokenInBackgroundComposerResponse.typeName = "aiserver.v1.RefreshGithubAccessTokenInBackgroundComposerResponse";
    RefreshGithubAccessTokenInBackgroundComposerResponse.fields = proto3.util.newFieldList(() => []);
    BackgroundComposerFollowupContent = class _BackgroundComposerFollowupContent extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.richText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerFollowupContent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerFollowupContent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerFollowupContent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFollowupContent, a, b2);
      }
    };
    BackgroundComposerFollowupContent.runtime = proto3;
    BackgroundComposerFollowupContent.typeName = "aiserver.v1.BackgroundComposerFollowupContent";
    BackgroundComposerFollowupContent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rich_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CreateBackgroundComposerPodRequest = class _CreateBackgroundComposerPodRequest extends Message {
      constructor(data) {
        super();
        this.includeSecrets = false;
        this.optimisticPrewarming = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateBackgroundComposerPodRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateBackgroundComposerPodRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateBackgroundComposerPodRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodRequest, a, b2);
      }
    };
    CreateBackgroundComposerPodRequest.runtime = proto3;
    CreateBackgroundComposerPodRequest.typeName = "aiserver.v1.CreateBackgroundComposerPodRequest";
    CreateBackgroundComposerPodRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "devcontainer_starting_point", kind: "message", T: DevcontainerStartingPoint },
      {
        no: 2,
        name: "include_secrets",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "force_cluster", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "force_machine_template", kind: "scalar", T: 9, opt: true },
      { no: 32, name: "client_ip", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "optimistic_prewarming",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CreateBackgroundComposerPodResponse = class _CreateBackgroundComposerPodResponse extends Message {
      constructor(data) {
        super();
        this.podId = "";
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateBackgroundComposerPodResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateBackgroundComposerPodResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateBackgroundComposerPodResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodResponse, a, b2);
      }
    };
    CreateBackgroundComposerPodResponse.runtime = proto3;
    CreateBackgroundComposerPodResponse.typeName = "aiserver.v1.CreateBackgroundComposerPodResponse";
    CreateBackgroundComposerPodResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PreWarmPodRequest = class _PreWarmPodRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PreWarmPodRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PreWarmPodRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PreWarmPodRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreWarmPodRequest, a, b2);
      }
    };
    PreWarmPodRequest.runtime = proto3;
    PreWarmPodRequest.typeName = "aiserver.v1.PreWarmPodRequest";
    PreWarmPodRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "start_request", kind: "message", T: StartBackgroundComposerFromSnapshotRequest }
    ]);
    PreWarmPodResponse = class _PreWarmPodResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PreWarmPodResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PreWarmPodResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PreWarmPodResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreWarmPodResponse, a, b2);
      }
    };
    PreWarmPodResponse.runtime = proto3;
    PreWarmPodResponse.typeName = "aiserver.v1.PreWarmPodResponse";
    PreWarmPodResponse.fields = proto3.util.newFieldList(() => []);
    WakeBackgroundComposerRequest = class _WakeBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.reason = WakeBackgroundComposerReason.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WakeBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WakeBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WakeBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WakeBackgroundComposerRequest, a, b2);
      }
    };
    WakeBackgroundComposerRequest.runtime = proto3;
    WakeBackgroundComposerRequest.typeName = "aiserver.v1.WakeBackgroundComposerRequest";
    WakeBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "reason", kind: "enum", T: proto3.getEnumType(WakeBackgroundComposerReason) }
    ]);
    WakeBackgroundComposerResponse = class _WakeBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.signaled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WakeBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WakeBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WakeBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WakeBackgroundComposerResponse, a, b2);
      }
    };
    WakeBackgroundComposerResponse.runtime = proto3;
    WakeBackgroundComposerResponse.typeName = "aiserver.v1.WakeBackgroundComposerResponse";
    WakeBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "signaled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AttachBackgroundComposerPodRequest = class _AttachBackgroundComposerPodRequest extends Message {
      constructor(data) {
        super();
        this.podId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerPodRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerPodRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerPodRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerPodRequest, a, b2);
      }
    };
    AttachBackgroundComposerPodRequest.runtime = proto3;
    AttachBackgroundComposerPodRequest.typeName = "aiserver.v1.AttachBackgroundComposerPodRequest";
    AttachBackgroundComposerPodRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "last_event_id", kind: "scalar", T: 9, opt: true }
    ]);
    AttachBackgroundComposerPodResponse = class _AttachBackgroundComposerPodResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerPodResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerPodResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerPodResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerPodResponse, a, b2);
      }
    };
    AttachBackgroundComposerPodResponse.runtime = proto3;
    AttachBackgroundComposerPodResponse.typeName = "aiserver.v1.AttachBackgroundComposerPodResponse";
    AttachBackgroundComposerPodResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "event", kind: "message", T: AttachBackgroundComposerPodResponse_Event },
      { no: 2, name: "updated_status", kind: "message", T: PodStatus }
    ]);
    AttachBackgroundComposerPodResponse_Event = class _AttachBackgroundComposerPodResponse_Event extends Message {
      constructor(data) {
        super();
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerPodResponse_Event().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerPodResponse_Event().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerPodResponse_Event().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerPodResponse_Event, a, b2);
      }
    };
    AttachBackgroundComposerPodResponse_Event.runtime = proto3;
    AttachBackgroundComposerPodResponse_Event.typeName = "aiserver.v1.AttachBackgroundComposerPodResponse.Event";
    AttachBackgroundComposerPodResponse_Event.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "event", kind: "message", T: PodEvent }
    ]);
    CreateBackgroundComposerPodSnapshotRequest = class _CreateBackgroundComposerPodSnapshotRequest extends Message {
      constructor(data) {
        super();
        this.podId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateBackgroundComposerPodSnapshotRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateBackgroundComposerPodSnapshotRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateBackgroundComposerPodSnapshotRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodSnapshotRequest, a, b2);
      }
    };
    CreateBackgroundComposerPodSnapshotRequest.runtime = proto3;
    CreateBackgroundComposerPodSnapshotRequest.typeName = "aiserver.v1.CreateBackgroundComposerPodSnapshotRequest";
    CreateBackgroundComposerPodSnapshotRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "visibility", kind: "enum", T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility) },
      { no: 3, name: "bc_id", kind: "scalar", T: 9, opt: true }
    ]);
    CreateBackgroundComposerPodSnapshotResponse = class _CreateBackgroundComposerPodSnapshotResponse extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateBackgroundComposerPodSnapshotResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateBackgroundComposerPodSnapshotResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateBackgroundComposerPodSnapshotResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateBackgroundComposerPodSnapshotResponse, a, b2);
      }
    };
    CreateBackgroundComposerPodSnapshotResponse.runtime = proto3;
    CreateBackgroundComposerPodSnapshotResponse.typeName = "aiserver.v1.CreateBackgroundComposerPodSnapshotResponse";
    CreateBackgroundComposerPodSnapshotResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ChangeBackgroundComposerSnapshotVisibilityRequest = class _ChangeBackgroundComposerSnapshotVisibilityRequest extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChangeBackgroundComposerSnapshotVisibilityRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChangeBackgroundComposerSnapshotVisibilityRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChangeBackgroundComposerSnapshotVisibilityRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeBackgroundComposerSnapshotVisibilityRequest, a, b2);
      }
    };
    ChangeBackgroundComposerSnapshotVisibilityRequest.runtime = proto3;
    ChangeBackgroundComposerSnapshotVisibilityRequest.typeName = "aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest";
    ChangeBackgroundComposerSnapshotVisibilityRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "visibility", kind: "enum", T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility) },
      {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    (function(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2) {
      ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2[ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2[ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2["USER"] = 1] = "USER";
      ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2[ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2["REPO_READ_WRITE"] = 2] = "REPO_READ_WRITE";
      ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2[ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2["PUBLIC"] = 4] = "PUBLIC";
      ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2[ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility2["TEAM"] = 5] = "TEAM";
    })(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility || (ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility = {}));
    proto3.util.setEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility, "aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityRequest.Visibility", [
      { no: 0, name: "VISIBILITY_UNSPECIFIED" },
      { no: 1, name: "VISIBILITY_USER" },
      { no: 2, name: "VISIBILITY_REPO_READ_WRITE" },
      { no: 4, name: "VISIBILITY_PUBLIC" },
      { no: 5, name: "VISIBILITY_TEAM" }
    ]);
    ChangeBackgroundComposerSnapshotVisibilityResponse = class _ChangeBackgroundComposerSnapshotVisibilityResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ChangeBackgroundComposerSnapshotVisibilityResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ChangeBackgroundComposerSnapshotVisibilityResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ChangeBackgroundComposerSnapshotVisibilityResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ChangeBackgroundComposerSnapshotVisibilityResponse, a, b2);
      }
    };
    ChangeBackgroundComposerSnapshotVisibilityResponse.runtime = proto3;
    ChangeBackgroundComposerSnapshotVisibilityResponse.typeName = "aiserver.v1.ChangeBackgroundComposerSnapshotVisibilityResponse";
    ChangeBackgroundComposerSnapshotVisibilityResponse.fields = proto3.util.newFieldList(() => []);
    GetBackgroundComposerSnapshotInfoRequest = class _GetBackgroundComposerSnapshotInfoRequest extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerSnapshotInfoRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerSnapshotInfoRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerSnapshotInfoRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotInfoRequest, a, b2);
      }
    };
    GetBackgroundComposerSnapshotInfoRequest.runtime = proto3;
    GetBackgroundComposerSnapshotInfoRequest.typeName = "aiserver.v1.GetBackgroundComposerSnapshotInfoRequest";
    GetBackgroundComposerSnapshotInfoRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerSnapshotInfoResponse = class _GetBackgroundComposerSnapshotInfoResponse extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        this.repoUrl = "";
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerSnapshotInfoResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerSnapshotInfoResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerSnapshotInfoResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotInfoResponse, a, b2);
      }
    };
    GetBackgroundComposerSnapshotInfoResponse.runtime = proto3;
    GetBackgroundComposerSnapshotInfoResponse.typeName = "aiserver.v1.GetBackgroundComposerSnapshotInfoResponse";
    GetBackgroundComposerSnapshotInfoResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "visibility", kind: "enum", T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility) },
      {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ListBackgroundComposerSnapshotsByBcIdRequest = class _ListBackgroundComposerSnapshotsByBcIdRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerSnapshotsByBcIdRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerSnapshotsByBcIdRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerSnapshotsByBcIdRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotsByBcIdRequest, a, b2);
      }
    };
    ListBackgroundComposerSnapshotsByBcIdRequest.runtime = proto3;
    ListBackgroundComposerSnapshotsByBcIdRequest.typeName = "aiserver.v1.ListBackgroundComposerSnapshotsByBcIdRequest";
    ListBackgroundComposerSnapshotsByBcIdRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "use_primary", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "limit", kind: "scalar", T: 13, opt: true }
    ]);
    BackgroundComposerSnapshotSummary = class _BackgroundComposerSnapshotSummary extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.visibility = ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility.UNSPECIFIED;
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerSnapshotSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerSnapshotSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerSnapshotSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSnapshotSummary, a, b2);
      }
    };
    BackgroundComposerSnapshotSummary.runtime = proto3;
    BackgroundComposerSnapshotSummary.typeName = "aiserver.v1.BackgroundComposerSnapshotSummary";
    BackgroundComposerSnapshotSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "visibility", kind: "enum", T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility) },
      {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ListBackgroundComposerSnapshotsByBcIdResponse = class _ListBackgroundComposerSnapshotsByBcIdResponse extends Message {
      constructor(data) {
        super();
        this.snapshots = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerSnapshotsByBcIdResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerSnapshotsByBcIdResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerSnapshotsByBcIdResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotsByBcIdResponse, a, b2);
      }
    };
    ListBackgroundComposerSnapshotsByBcIdResponse.runtime = proto3;
    ListBackgroundComposerSnapshotsByBcIdResponse.typeName = "aiserver.v1.ListBackgroundComposerSnapshotsByBcIdResponse";
    ListBackgroundComposerSnapshotsByBcIdResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "snapshots", kind: "message", T: BackgroundComposerSnapshotSummary, repeated: true }
    ]);
    ListBackgroundComposerSnapshotStatusesByBcIdsRequest = class _ListBackgroundComposerSnapshotStatusesByBcIdsRequest extends Message {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotStatusesByBcIdsRequest, a, b2);
      }
    };
    ListBackgroundComposerSnapshotStatusesByBcIdsRequest.runtime = proto3;
    ListBackgroundComposerSnapshotStatusesByBcIdsRequest.typeName = "aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsRequest";
    ListBackgroundComposerSnapshotStatusesByBcIdsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bc_ids", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "use_primary", kind: "scalar", T: 8, opt: true }
    ]);
    BackgroundComposerSnapshotStatusByBcId = class _BackgroundComposerSnapshotStatusByBcId extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerSnapshotStatusByBcId().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerSnapshotStatusByBcId().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerSnapshotStatusByBcId().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSnapshotStatusByBcId, a, b2);
      }
    };
    BackgroundComposerSnapshotStatusByBcId.runtime = proto3;
    BackgroundComposerSnapshotStatusByBcId.typeName = "aiserver.v1.BackgroundComposerSnapshotStatusByBcId";
    BackgroundComposerSnapshotStatusByBcId.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "snapshot_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "visibility", kind: "enum", T: proto3.getEnumType(ChangeBackgroundComposerSnapshotVisibilityRequest_Visibility), opt: true },
      { no: 4, name: "created_at_ms", kind: "scalar", T: 1, opt: true }
    ]);
    ListBackgroundComposerSnapshotStatusesByBcIdsResponse = class _ListBackgroundComposerSnapshotStatusesByBcIdsResponse extends Message {
      constructor(data) {
        super();
        this.snapshotStatuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerSnapshotStatusesByBcIdsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerSnapshotStatusesByBcIdsResponse, a, b2);
      }
    };
    ListBackgroundComposerSnapshotStatusesByBcIdsResponse.runtime = proto3;
    ListBackgroundComposerSnapshotStatusesByBcIdsResponse.typeName = "aiserver.v1.ListBackgroundComposerSnapshotStatusesByBcIdsResponse";
    ListBackgroundComposerSnapshotStatusesByBcIdsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "snapshot_statuses", kind: "message", T: BackgroundComposerSnapshotStatusByBcId, repeated: true }
    ]);
    GetBackgroundComposerSnapshotStateRequest = class _GetBackgroundComposerSnapshotStateRequest extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerSnapshotStateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerSnapshotStateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerSnapshotStateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotStateRequest, a, b2);
      }
    };
    GetBackgroundComposerSnapshotStateRequest.runtime = proto3;
    GetBackgroundComposerSnapshotStateRequest.typeName = "aiserver.v1.GetBackgroundComposerSnapshotStateRequest";
    GetBackgroundComposerSnapshotStateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerSnapshotStateResponse = class _GetBackgroundComposerSnapshotStateResponse extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.state = SnapshotState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerSnapshotStateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerSnapshotStateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerSnapshotStateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerSnapshotStateResponse, a, b2);
      }
    };
    GetBackgroundComposerSnapshotStateResponse.runtime = proto3;
    GetBackgroundComposerSnapshotStateResponse.typeName = "aiserver.v1.GetBackgroundComposerSnapshotStateResponse";
    GetBackgroundComposerSnapshotStateResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "state", kind: "enum", T: proto3.getEnumType(SnapshotState) },
      { no: 3, name: "error_message", kind: "scalar", T: 9, opt: true }
    ]);
    WatchBackgroundComposerSnapshotStateRequest = class _WatchBackgroundComposerSnapshotStateRequest extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WatchBackgroundComposerSnapshotStateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WatchBackgroundComposerSnapshotStateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WatchBackgroundComposerSnapshotStateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchBackgroundComposerSnapshotStateRequest, a, b2);
      }
    };
    WatchBackgroundComposerSnapshotStateRequest.runtime = proto3;
    WatchBackgroundComposerSnapshotStateRequest.typeName = "aiserver.v1.WatchBackgroundComposerSnapshotStateRequest";
    WatchBackgroundComposerSnapshotStateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WatchBackgroundComposerSnapshotStateResponse = class _WatchBackgroundComposerSnapshotStateResponse extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        this.state = SnapshotState.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WatchBackgroundComposerSnapshotStateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WatchBackgroundComposerSnapshotStateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WatchBackgroundComposerSnapshotStateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WatchBackgroundComposerSnapshotStateResponse, a, b2);
      }
    };
    WatchBackgroundComposerSnapshotStateResponse.runtime = proto3;
    WatchBackgroundComposerSnapshotStateResponse.typeName = "aiserver.v1.WatchBackgroundComposerSnapshotStateResponse";
    WatchBackgroundComposerSnapshotStateResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "state", kind: "enum", T: proto3.getEnumType(SnapshotState) },
      { no: 3, name: "error_message", kind: "scalar", T: 9, opt: true }
    ]);
    GetBackgroundComposerChangesHashRequest = class _GetBackgroundComposerChangesHashRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerChangesHashRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerChangesHashRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerChangesHashRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerChangesHashRequest, a, b2);
      }
    };
    GetBackgroundComposerChangesHashRequest.runtime = proto3;
    GetBackgroundComposerChangesHashRequest.typeName = "aiserver.v1.GetBackgroundComposerChangesHashRequest";
    GetBackgroundComposerChangesHashRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "branch_name", kind: "scalar", T: 9, opt: true }
    ]);
    GetBackgroundComposerChangesHashResponse = class _GetBackgroundComposerChangesHashResponse extends Message {
      constructor(data) {
        super();
        this.hash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerChangesHashResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerChangesHashResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerChangesHashResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerChangesHashResponse, a, b2);
      }
    };
    GetBackgroundComposerChangesHashResponse.runtime = proto3;
    GetBackgroundComposerChangesHashResponse.typeName = "aiserver.v1.GetBackgroundComposerChangesHashResponse";
    GetBackgroundComposerChangesHashResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerDiffDetailsRequest = class _GetBackgroundComposerDiffDetailsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerDiffDetailsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerDiffDetailsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerDiffDetailsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerDiffDetailsRequest, a, b2);
      }
    };
    GetBackgroundComposerDiffDetailsRequest.runtime = proto3;
    GetBackgroundComposerDiffDetailsRequest.typeName = "aiserver.v1.GetBackgroundComposerDiffDetailsRequest";
    GetBackgroundComposerDiffDetailsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "repo_url", kind: "scalar", T: 9, opt: true }
    ]);
    BackgroundComposerFullDiff = class _BackgroundComposerFullDiff extends Message {
      constructor(data) {
        super();
        this.path = "";
        this.originalContent = "";
        this.modifiedContent = "";
        this.fullPath = "";
        this.baseRef = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerFullDiff().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerFullDiff().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerFullDiff().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerFullDiff, a, b2);
      }
    };
    BackgroundComposerFullDiff.runtime = proto3;
    BackgroundComposerFullDiff.typeName = "aiserver.v1.BackgroundComposerFullDiff";
    BackgroundComposerFullDiff.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "original_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "modified_content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "submodule_path", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "git_diff", kind: "message", T: GitDiff },
      {
        no: 6,
        name: "full_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "base_ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerDiffDetailsResponse = class _GetBackgroundComposerDiffDetailsResponse extends Message {
      constructor(data) {
        super();
        this.branchName = "";
        this.baseBranch = "";
        this.diffs = [];
        this.gitDiffs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerDiffDetailsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerDiffDetailsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerDiffDetailsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerDiffDetailsResponse, a, b2);
      }
    };
    GetBackgroundComposerDiffDetailsResponse.runtime = proto3;
    GetBackgroundComposerDiffDetailsResponse.typeName = "aiserver.v1.GetBackgroundComposerDiffDetailsResponse";
    GetBackgroundComposerDiffDetailsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "diffs", kind: "message", T: BackgroundComposerFullDiff, repeated: true },
      { no: 4, name: "git_diffs", kind: "message", T: GitDiff, repeated: true }
    ]);
    ListPrCodeTourRevisionsRequest = class _ListPrCodeTourRevisionsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPrCodeTourRevisionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPrCodeTourRevisionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPrCodeTourRevisionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrCodeTourRevisionsRequest, a, b2);
      }
    };
    ListPrCodeTourRevisionsRequest.runtime = proto3;
    ListPrCodeTourRevisionsRequest.typeName = "aiserver.v1.ListPrCodeTourRevisionsRequest";
    ListPrCodeTourRevisionsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "include_markdown", kind: "scalar", T: 8, opt: true }
    ]);
    PrCodeTourRevisionInfo = class _PrCodeTourRevisionInfo extends Message {
      constructor(data) {
        super();
        this.revisionId = "";
        this.source = PrCodeTourRevisionSource.UNSPECIFIED;
        this.feedback = "";
        this.status = PrCodeTourRevisionStatus.UNSPECIFIED;
        this.markdown = "";
        this.errorMessage = "";
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.headSha = "";
        this.baseSha = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrCodeTourRevisionInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrCodeTourRevisionInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrCodeTourRevisionInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrCodeTourRevisionInfo, a, b2);
      }
    };
    PrCodeTourRevisionInfo.runtime = proto3;
    PrCodeTourRevisionInfo.typeName = "aiserver.v1.PrCodeTourRevisionInfo";
    PrCodeTourRevisionInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "revision_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "source", kind: "enum", T: proto3.getEnumType(PrCodeTourRevisionSource) },
      {
        no: 3,
        name: "feedback",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "status", kind: "enum", T: proto3.getEnumType(PrCodeTourRevisionStatus) },
      {
        no: 5,
        name: "markdown",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 8,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 9,
        name: "head_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "base_sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListPrCodeTourRevisionsResponse = class _ListPrCodeTourRevisionsResponse extends Message {
      constructor(data) {
        super();
        this.revisions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPrCodeTourRevisionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPrCodeTourRevisionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPrCodeTourRevisionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrCodeTourRevisionsResponse, a, b2);
      }
    };
    ListPrCodeTourRevisionsResponse.runtime = proto3;
    ListPrCodeTourRevisionsResponse.typeName = "aiserver.v1.ListPrCodeTourRevisionsResponse";
    ListPrCodeTourRevisionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "revisions", kind: "message", T: PrCodeTourRevisionInfo, repeated: true }
    ]);
    SideChatInfo = class _SideChatInfo extends Message {
      constructor(data) {
        super();
        this.parentBcId = "";
        this.seedTurnCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SideChatInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SideChatInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SideChatInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SideChatInfo, a, b2);
      }
    };
    SideChatInfo.runtime = proto3;
    SideChatInfo.typeName = "aiserver.v1.SideChatInfo";
    SideChatInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "seed_turn_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    StartSideChatBackgroundComposerRequest = class _StartSideChatBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.parentBcId = "";
        this.creationSource = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartSideChatBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartSideChatBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartSideChatBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSideChatBackgroundComposerRequest, a, b2);
      }
    };
    StartSideChatBackgroundComposerRequest.runtime = proto3;
    StartSideChatBackgroundComposerRequest.typeName = "aiserver.v1.StartSideChatBackgroundComposerRequest";
    StartSideChatBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "creation_source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 4, name: "creation_id", kind: "scalar", T: 9, opt: true }
    ]);
    StartSideChatBackgroundComposerResponse = class _StartSideChatBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartSideChatBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartSideChatBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartSideChatBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSideChatBackgroundComposerResponse, a, b2);
      }
    };
    StartSideChatBackgroundComposerResponse.runtime = proto3;
    StartSideChatBackgroundComposerResponse.typeName = "aiserver.v1.StartSideChatBackgroundComposerResponse";
    StartSideChatBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composer", kind: "message", T: BackgroundComposer }
    ]);
    ListBackgroundComposerChildrenRequest = class _ListBackgroundComposerChildrenRequest extends Message {
      constructor(data) {
        super();
        this.parentBcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerChildrenRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerChildrenRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerChildrenRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerChildrenRequest, a, b2);
      }
    };
    ListBackgroundComposerChildrenRequest.runtime = proto3;
    ListBackgroundComposerChildrenRequest.typeName = "aiserver.v1.ListBackgroundComposerChildrenRequest";
    ListBackgroundComposerChildrenRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parent_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListBackgroundComposerChildrenResponse = class _ListBackgroundComposerChildrenResponse extends Message {
      constructor(data) {
        super();
        this.composers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerChildrenResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerChildrenResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerChildrenResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerChildrenResponse, a, b2);
      }
    };
    ListBackgroundComposerChildrenResponse.runtime = proto3;
    ListBackgroundComposerChildrenResponse.typeName = "aiserver.v1.ListBackgroundComposerChildrenResponse";
    ListBackgroundComposerChildrenResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composers", kind: "message", T: BackgroundComposer, repeated: true }
    ]);
    OwnerIdentifier = class _OwnerIdentifier extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.ownerType = OwnerType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OwnerIdentifier().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OwnerIdentifier().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OwnerIdentifier().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OwnerIdentifier, a, b2);
      }
    };
    OwnerIdentifier.runtime = proto3;
    OwnerIdentifier.typeName = "aiserver.v1.OwnerIdentifier";
    OwnerIdentifier.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "owner_type", kind: "enum", T: proto3.getEnumType(OwnerType) }
    ]);
    OwnerFilter = class _OwnerFilter extends Message {
      constructor(data) {
        super();
        this.owners = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OwnerFilter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OwnerFilter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OwnerFilter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OwnerFilter, a, b2);
      }
    };
    OwnerFilter.runtime = proto3;
    OwnerFilter.typeName = "aiserver.v1.OwnerFilter";
    OwnerFilter.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "owners", kind: "message", T: OwnerIdentifier, repeated: true }
    ]);
    ListDetailedBackgroundComposersRequest = class _ListDetailedBackgroundComposersRequest extends Message {
      constructor(data) {
        super();
        this.includeTeamWide = false;
        this.includeDiff = false;
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListDetailedBackgroundComposersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListDetailedBackgroundComposersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListDetailedBackgroundComposersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDetailedBackgroundComposersRequest, a, b2);
      }
    };
    ListDetailedBackgroundComposersRequest.runtime = proto3;
    ListDetailedBackgroundComposersRequest.typeName = "aiserver.v1.ListDetailedBackgroundComposersRequest";
    ListDetailedBackgroundComposersRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "include_team_wide",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "bc_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "n", kind: "scalar", T: 5, opt: true },
      {
        no: 4,
        name: "include_diff",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "cursor", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "bc_ids", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "owner_filter", kind: "message", T: OwnerFilter, opt: true },
      { no: 8, name: "repo_url_prefix", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "include_archived", kind: "scalar", T: 8, opt: true }
    ]);
    ListDetailedBackgroundComposersResponse = class _ListDetailedBackgroundComposersResponse extends Message {
      constructor(data) {
        super();
        this.composers = [];
        this.participants = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListDetailedBackgroundComposersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListDetailedBackgroundComposersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListDetailedBackgroundComposersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListDetailedBackgroundComposersResponse, a, b2);
      }
    };
    ListDetailedBackgroundComposersResponse.runtime = proto3;
    ListDetailedBackgroundComposersResponse.typeName = "aiserver.v1.ListDetailedBackgroundComposersResponse";
    ListDetailedBackgroundComposersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composers", kind: "message", T: DetailedBackgroundComposer, repeated: true },
      { no: 2, name: "participants", kind: "message", T: BackgroundComposerParticipant, repeated: true }
    ]);
    CloudAgentDashboardRunSort = class _CloudAgentDashboardRunSort extends Message {
      constructor(data) {
        super();
        this.field = CloudAgentDashboardRunSortField.UNSPECIFIED;
        this.direction = CloudAgentDashboardRunSortDirection.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentDashboardRunSort().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentDashboardRunSort().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentDashboardRunSort().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunSort, a, b2);
      }
    };
    CloudAgentDashboardRunSort.runtime = proto3;
    CloudAgentDashboardRunSort.typeName = "aiserver.v1.CloudAgentDashboardRunSort";
    CloudAgentDashboardRunSort.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "field", kind: "enum", T: proto3.getEnumType(CloudAgentDashboardRunSortField) },
      { no: 2, name: "direction", kind: "enum", T: proto3.getEnumType(CloudAgentDashboardRunSortDirection) }
    ]);
    CloudAgentRunsCursor = class _CloudAgentRunsCursor extends Message {
      constructor(data) {
        super();
        this.createdAtMs = protoInt64.zero;
        this.bcId = "";
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentRunsCursor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentRunsCursor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentRunsCursor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentRunsCursor, a, b2);
      }
    };
    CloudAgentRunsCursor.runtime = proto3;
    CloudAgentRunsCursor.typeName = "aiserver.v1.CloudAgentRunsCursor";
    CloudAgentRunsCursor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    CloudAgentDashboardRunFilter = class _CloudAgentDashboardRunFilter extends Message {
      constructor(data) {
        super();
        this.createdAfterMs = protoInt64.zero;
        this.createdBeforeMs = protoInt64.zero;
        this.triggers = [];
        this.statuses = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentDashboardRunFilter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentDashboardRunFilter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentDashboardRunFilter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunFilter, a, b2);
      }
    };
    CloudAgentDashboardRunFilter.runtime = proto3;
    CloudAgentDashboardRunFilter.typeName = "aiserver.v1.CloudAgentDashboardRunFilter";
    CloudAgentDashboardRunFilter.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "team_id", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "created_after_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "created_before_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "triggers", kind: "enum", T: proto3.getEnumType(CloudAgentSourceCategory), repeated: true },
      { no: 5, name: "statuses", kind: "enum", T: proto3.getEnumType(CloudAgentDashboardRunStatus), repeated: true },
      { no: 6, name: "created_by_user_id", kind: "scalar", T: 3, opt: true }
    ]);
    ListCloudAgentRunsForDashboardRequest = class _ListCloudAgentRunsForDashboardRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListCloudAgentRunsForDashboardRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListCloudAgentRunsForDashboardRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListCloudAgentRunsForDashboardRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunsForDashboardRequest, a, b2);
      }
    };
    ListCloudAgentRunsForDashboardRequest.runtime = proto3;
    ListCloudAgentRunsForDashboardRequest.typeName = "aiserver.v1.ListCloudAgentRunsForDashboardRequest";
    ListCloudAgentRunsForDashboardRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "filter", kind: "message", T: CloudAgentDashboardRunFilter },
      { no: 2, name: "sort", kind: "message", T: CloudAgentDashboardRunSort },
      { no: 3, name: "cursor", kind: "message", T: CloudAgentRunsCursor, opt: true }
    ]);
    CloudAgentDashboardRunRow = class _CloudAgentDashboardRunRow extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAtMs = protoInt64.zero;
        this.trigger = CloudAgentSourceCategory.UNSPECIFIED;
        this.status = CloudAgentDashboardRunStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentDashboardRunRow().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentDashboardRunRow().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentDashboardRunRow().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunRow, a, b2);
      }
    };
    CloudAgentDashboardRunRow.runtime = proto3;
    CloudAgentDashboardRunRow.typeName = "aiserver.v1.CloudAgentDashboardRunRow";
    CloudAgentDashboardRunRow.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "trigger", kind: "enum", T: proto3.getEnumType(CloudAgentSourceCategory) },
      { no: 4, name: "created_by_user_id", kind: "scalar", T: 3, opt: true },
      { no: 5, name: "created_by_display", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "status", kind: "enum", T: proto3.getEnumType(CloudAgentDashboardRunStatus) }
    ]);
    ListCloudAgentRunsForDashboardResponse = class _ListCloudAgentRunsForDashboardResponse extends Message {
      constructor(data) {
        super();
        this.rows = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListCloudAgentRunsForDashboardResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListCloudAgentRunsForDashboardResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListCloudAgentRunsForDashboardResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunsForDashboardResponse, a, b2);
      }
    };
    ListCloudAgentRunsForDashboardResponse.runtime = proto3;
    ListCloudAgentRunsForDashboardResponse.typeName = "aiserver.v1.ListCloudAgentRunsForDashboardResponse";
    ListCloudAgentRunsForDashboardResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rows", kind: "message", T: CloudAgentDashboardRunRow, repeated: true },
      {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "next_cursor", kind: "message", T: CloudAgentRunsCursor, opt: true }
    ]);
    AggregateCloudAgentRunsForDashboardRequest = class _AggregateCloudAgentRunsForDashboardRequest extends Message {
      constructor(data) {
        super();
        this.tzOffsetMinutes = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AggregateCloudAgentRunsForDashboardRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AggregateCloudAgentRunsForDashboardRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AggregateCloudAgentRunsForDashboardRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AggregateCloudAgentRunsForDashboardRequest, a, b2);
      }
    };
    AggregateCloudAgentRunsForDashboardRequest.runtime = proto3;
    AggregateCloudAgentRunsForDashboardRequest.typeName = "aiserver.v1.AggregateCloudAgentRunsForDashboardRequest";
    AggregateCloudAgentRunsForDashboardRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "filter", kind: "message", T: CloudAgentDashboardRunFilter },
      {
        no: 2,
        name: "tz_offset_minutes",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    CloudAgentDashboardRunDayBucket = class _CloudAgentDashboardRunDayBucket extends Message {
      constructor(data) {
        super();
        this.dayStartMs = protoInt64.zero;
        this.successCount = protoInt64.zero;
        this.warningCount = protoInt64.zero;
        this.failureCount = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentDashboardRunDayBucket().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentDashboardRunDayBucket().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentDashboardRunDayBucket().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentDashboardRunDayBucket, a, b2);
      }
    };
    CloudAgentDashboardRunDayBucket.runtime = proto3;
    CloudAgentDashboardRunDayBucket.typeName = "aiserver.v1.CloudAgentDashboardRunDayBucket";
    CloudAgentDashboardRunDayBucket.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "day_start_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "success_count",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "warning_count",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "failure_count",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    AggregateCloudAgentRunsForDashboardResponse = class _AggregateCloudAgentRunsForDashboardResponse extends Message {
      constructor(data) {
        super();
        this.buckets = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AggregateCloudAgentRunsForDashboardResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AggregateCloudAgentRunsForDashboardResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AggregateCloudAgentRunsForDashboardResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AggregateCloudAgentRunsForDashboardResponse, a, b2);
      }
    };
    AggregateCloudAgentRunsForDashboardResponse.runtime = proto3;
    AggregateCloudAgentRunsForDashboardResponse.typeName = "aiserver.v1.AggregateCloudAgentRunsForDashboardResponse";
    AggregateCloudAgentRunsForDashboardResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "buckets", kind: "message", T: CloudAgentDashboardRunDayBucket, repeated: true }
    ]);
    GetCloudAgentRunForDashboardRequest = class _GetCloudAgentRunForDashboardRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudAgentRunForDashboardRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudAgentRunForDashboardRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudAgentRunForDashboardRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentRunForDashboardRequest, a, b2);
      }
    };
    GetCloudAgentRunForDashboardRequest.runtime = proto3;
    GetCloudAgentRunForDashboardRequest.typeName = "aiserver.v1.GetCloudAgentRunForDashboardRequest";
    GetCloudAgentRunForDashboardRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetCloudAgentRunForDashboardResponse = class _GetCloudAgentRunForDashboardResponse extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudAgentRunForDashboardResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudAgentRunForDashboardResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudAgentRunForDashboardResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentRunForDashboardResponse, a, b2);
      }
    };
    GetCloudAgentRunForDashboardResponse.runtime = proto3;
    GetCloudAgentRunForDashboardResponse.typeName = "aiserver.v1.GetCloudAgentRunForDashboardResponse";
    GetCloudAgentRunForDashboardResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "row", kind: "message", T: CloudAgentDashboardRunRow },
      {
        no: 2,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloudAgentRunEvent = class _CloudAgentRunEvent extends Message {
      constructor(data) {
        super();
        this.publicId = "";
        this.createdAtMs = protoInt64.zero;
        this.category = CloudAgentRunEventCategory.UNSPECIFIED;
        this.logLevel = CloudAgentRunEventLogLevel.UNSPECIFIED;
        this.kind = "";
        this.title = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentRunEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentRunEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentRunEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentRunEvent, a, b2);
      }
    };
    CloudAgentRunEvent.runtime = proto3;
    CloudAgentRunEvent.typeName = "aiserver.v1.CloudAgentRunEvent";
    CloudAgentRunEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "category", kind: "enum", T: proto3.getEnumType(CloudAgentRunEventCategory) },
      { no: 4, name: "log_level", kind: "enum", T: proto3.getEnumType(CloudAgentRunEventLogLevel) },
      {
        no: 5,
        name: "kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "detail", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "link_url", kind: "scalar", T: 9, opt: true }
    ]);
    ListCloudAgentRunEventsForDashboardRequest = class _ListCloudAgentRunEventsForDashboardRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListCloudAgentRunEventsForDashboardRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListCloudAgentRunEventsForDashboardRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListCloudAgentRunEventsForDashboardRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunEventsForDashboardRequest, a, b2);
      }
    };
    ListCloudAgentRunEventsForDashboardRequest.runtime = proto3;
    ListCloudAgentRunEventsForDashboardRequest.typeName = "aiserver.v1.ListCloudAgentRunEventsForDashboardRequest";
    ListCloudAgentRunEventsForDashboardRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListCloudAgentRunEventsForDashboardResponse = class _ListCloudAgentRunEventsForDashboardResponse extends Message {
      constructor(data) {
        super();
        this.events = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListCloudAgentRunEventsForDashboardResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListCloudAgentRunEventsForDashboardResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListCloudAgentRunEventsForDashboardResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListCloudAgentRunEventsForDashboardResponse, a, b2);
      }
    };
    ListCloudAgentRunEventsForDashboardResponse.runtime = proto3;
    ListCloudAgentRunEventsForDashboardResponse.typeName = "aiserver.v1.ListCloudAgentRunEventsForDashboardResponse";
    ListCloudAgentRunEventsForDashboardResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "events", kind: "message", T: CloudAgentRunEvent, repeated: true }
    ]);
    PauseBackgroundComposerRequest = class _PauseBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PauseBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PauseBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PauseBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PauseBackgroundComposerRequest, a, b2);
      }
    };
    PauseBackgroundComposerRequest.runtime = proto3;
    PauseBackgroundComposerRequest.typeName = "aiserver.v1.PauseBackgroundComposerRequest";
    PauseBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 4, name: "run_id", kind: "scalar", T: 9, opt: true }
    ]);
    PauseBackgroundComposerResponse = class _PauseBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PauseBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PauseBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PauseBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PauseBackgroundComposerResponse, a, b2);
      }
    };
    PauseBackgroundComposerResponse.runtime = proto3;
    PauseBackgroundComposerResponse.typeName = "aiserver.v1.PauseBackgroundComposerResponse";
    PauseBackgroundComposerResponse.fields = proto3.util.newFieldList(() => []);
    CancelBackgroundComposerToolCallRequest = class _CancelBackgroundComposerToolCallRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.toolCallId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CancelBackgroundComposerToolCallRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CancelBackgroundComposerToolCallRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CancelBackgroundComposerToolCallRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelBackgroundComposerToolCallRequest, a, b2);
      }
    };
    CancelBackgroundComposerToolCallRequest.runtime = proto3;
    CancelBackgroundComposerToolCallRequest.typeName = "aiserver.v1.CancelBackgroundComposerToolCallRequest";
    CancelBackgroundComposerToolCallRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) }
    ]);
    CancelBackgroundComposerToolCallResponse = class _CancelBackgroundComposerToolCallResponse extends Message {
      constructor(data) {
        super();
        this.accepted = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CancelBackgroundComposerToolCallResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CancelBackgroundComposerToolCallResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CancelBackgroundComposerToolCallResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelBackgroundComposerToolCallResponse, a, b2);
      }
    };
    CancelBackgroundComposerToolCallResponse.runtime = proto3;
    CancelBackgroundComposerToolCallResponse.typeName = "aiserver.v1.CancelBackgroundComposerToolCallResponse";
    CancelBackgroundComposerToolCallResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "accepted",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ArchiveBackgroundComposerRequest = class _ArchiveBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.unarchive = false;
        this.onlyNotifyRunner = false;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ArchiveBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ArchiveBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ArchiveBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveBackgroundComposerRequest, a, b2);
      }
    };
    ArchiveBackgroundComposerRequest.runtime = proto3;
    ArchiveBackgroundComposerRequest.typeName = "aiserver.v1.ArchiveBackgroundComposerRequest";
    ArchiveBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "unarchive",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "only_notify_runner",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 5, name: "close_pull_request", kind: "scalar", T: 8, opt: true }
    ]);
    ArchiveBackgroundComposerResponse = class _ArchiveBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.closedPullRequest = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ArchiveBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ArchiveBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ArchiveBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveBackgroundComposerResponse, a, b2);
      }
    };
    ArchiveBackgroundComposerResponse.runtime = proto3;
    ArchiveBackgroundComposerResponse.typeName = "aiserver.v1.ArchiveBackgroundComposerResponse";
    ArchiveBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "closed_pull_request",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ArchiveRepoBackgroundComposersRequest = class _ArchiveRepoBackgroundComposersRequest extends Message {
      constructor(data) {
        super();
        this.repoUrls = [];
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.dryRun = false;
        this.removeRepoEnvironmentJson = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ArchiveRepoBackgroundComposersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ArchiveRepoBackgroundComposersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ArchiveRepoBackgroundComposersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveRepoBackgroundComposersRequest, a, b2);
      }
    };
    ArchiveRepoBackgroundComposersRequest.runtime = proto3;
    ArchiveRepoBackgroundComposersRequest.typeName = "aiserver.v1.ArchiveRepoBackgroundComposersRequest";
    ArchiveRepoBackgroundComposersRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "team_id", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      {
        no: 4,
        name: "dry_run",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "remove_repo_environment_json",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ArchiveRepoBackgroundComposersResponse = class _ArchiveRepoBackgroundComposersResponse extends Message {
      constructor(data) {
        super();
        this.archivedBcIds = [];
        this.failedBcIds = [];
        this.remainingCount = 0;
        this.runningCount = 0;
        this.hasRepoEnvironmentJson = false;
        this.removedRepoEnvironmentJson = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ArchiveRepoBackgroundComposersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ArchiveRepoBackgroundComposersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ArchiveRepoBackgroundComposersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ArchiveRepoBackgroundComposersResponse, a, b2);
      }
    };
    ArchiveRepoBackgroundComposersResponse.runtime = proto3;
    ArchiveRepoBackgroundComposersResponse.typeName = "aiserver.v1.ArchiveRepoBackgroundComposersResponse";
    ArchiveRepoBackgroundComposersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "archived_bc_ids", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "failed_bc_ids", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "remaining_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "running_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "has_repo_environment_json",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "removed_repo_environment_json",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DeleteBackgroundComposerRequest = class _DeleteBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBackgroundComposerRequest, a, b2);
      }
    };
    DeleteBackgroundComposerRequest.runtime = proto3;
    DeleteBackgroundComposerRequest.typeName = "aiserver.v1.DeleteBackgroundComposerRequest";
    DeleteBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeleteBackgroundComposerResponse = class _DeleteBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteBackgroundComposerResponse, a, b2);
      }
    };
    DeleteBackgroundComposerResponse.runtime = proto3;
    DeleteBackgroundComposerResponse.typeName = "aiserver.v1.DeleteBackgroundComposerResponse";
    DeleteBackgroundComposerResponse.fields = proto3.util.newFieldList(() => []);
    ResumeBackgroundComposerRequest = class _ResumeBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResumeBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResumeBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResumeBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeBackgroundComposerRequest, a, b2);
      }
    };
    ResumeBackgroundComposerRequest.runtime = proto3;
    ResumeBackgroundComposerRequest.typeName = "aiserver.v1.ResumeBackgroundComposerRequest";
    ResumeBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ResumeBackgroundComposerResponse = class _ResumeBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResumeBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResumeBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResumeBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResumeBackgroundComposerResponse, a, b2);
      }
    };
    ResumeBackgroundComposerResponse.runtime = proto3;
    ResumeBackgroundComposerResponse.typeName = "aiserver.v1.ResumeBackgroundComposerResponse";
    ResumeBackgroundComposerResponse.fields = proto3.util.newFieldList(() => []);
    GetCursorServerUrlRequest = class _GetCursorServerUrlRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.commit = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCursorServerUrlRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCursorServerUrlRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCursorServerUrlRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorServerUrlRequest, a, b2);
      }
    };
    GetCursorServerUrlRequest.runtime = proto3;
    GetCursorServerUrlRequest.typeName = "aiserver.v1.GetCursorServerUrlRequest";
    GetCursorServerUrlRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "commit",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "connection_token", kind: "scalar", T: 9, opt: true }
    ]);
    GetCursorServerUrlResponse = class _GetCursorServerUrlResponse extends Message {
      constructor(data) {
        super();
        this.host = "";
        this.port = 0;
        this.connectionToken = "";
        this.headers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCursorServerUrlResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCursorServerUrlResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCursorServerUrlResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorServerUrlResponse, a, b2);
      }
    };
    GetCursorServerUrlResponse.runtime = proto3;
    GetCursorServerUrlResponse.typeName = "aiserver.v1.GetCursorServerUrlResponse";
    GetCursorServerUrlResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "host",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "port",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "connection_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "headers", kind: "message", T: GetCursorServerUrlResponse_Header, repeated: true }
    ]);
    GetCursorServerUrlResponse_Header = class _GetCursorServerUrlResponse_Header extends Message {
      constructor(data) {
        super();
        this.key = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCursorServerUrlResponse_Header().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCursorServerUrlResponse_Header().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCursorServerUrlResponse_Header().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCursorServerUrlResponse_Header, a, b2);
      }
    };
    GetCursorServerUrlResponse_Header.runtime = proto3;
    GetCursorServerUrlResponse_Header.typeName = "aiserver.v1.GetCursorServerUrlResponse.Header";
    GetCursorServerUrlResponse_Header.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "key",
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
    WarmCursorServerDownloadRequest = class _WarmCursorServerDownloadRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.commit = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmCursorServerDownloadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmCursorServerDownloadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmCursorServerDownloadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmCursorServerDownloadRequest, a, b2);
      }
    };
    WarmCursorServerDownloadRequest.runtime = proto3;
    WarmCursorServerDownloadRequest.typeName = "aiserver.v1.WarmCursorServerDownloadRequest";
    WarmCursorServerDownloadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "commit",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    WarmCursorServerDownloadResponse = class _WarmCursorServerDownloadResponse extends Message {
      constructor(data) {
        super();
        this.alreadyDownloaded = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WarmCursorServerDownloadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WarmCursorServerDownloadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WarmCursorServerDownloadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WarmCursorServerDownloadResponse, a, b2);
      }
    };
    WarmCursorServerDownloadResponse.runtime = proto3;
    WarmCursorServerDownloadResponse.typeName = "aiserver.v1.WarmCursorServerDownloadResponse";
    WarmCursorServerDownloadResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "already_downloaded",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    MakePRBackgroundComposerRequest = class _MakePRBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MakePRBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MakePRBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MakePRBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakePRBackgroundComposerRequest, a, b2);
      }
    };
    MakePRBackgroundComposerRequest.runtime = proto3;
    MakePRBackgroundComposerRequest.typeName = "aiserver.v1.MakePRBackgroundComposerRequest";
    MakePRBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "workflow_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "branch_name", kind: "scalar", T: 9, opt: true }
    ]);
    MakePRBackgroundComposerResponse = class _MakePRBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.branchName = "";
        this.hasCommits = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MakePRBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MakePRBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MakePRBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakePRBackgroundComposerResponse, a, b2);
      }
    };
    MakePRBackgroundComposerResponse.runtime = proto3;
    MakePRBackgroundComposerResponse.typeName = "aiserver.v1.MakePRBackgroundComposerResponse";
    MakePRBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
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
      {
        no: 3,
        name: "has_commits",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "owner", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo", kind: "scalar", T: 9, opt: true }
    ]);
    OpenPRBackgroundComposerRequest = class _OpenPRBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.agentStateBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OpenPRBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OpenPRBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OpenPRBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OpenPRBackgroundComposerRequest, a, b2);
      }
    };
    OpenPRBackgroundComposerRequest.runtime = proto3;
    OpenPRBackgroundComposerRequest.typeName = "aiserver.v1.OpenPRBackgroundComposerRequest";
    OpenPRBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "title", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "body", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "draft", kind: "scalar", T: 8, opt: true },
      { no: 6, name: "open_as_cursor_github_app", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "skip_reviewer_request", kind: "scalar", T: 8, opt: true },
      {
        no: 8,
        name: "agent_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 9, name: "workflow_id", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "repo_url", kind: "scalar", T: 9, opt: true }
    ]);
    OpenPRBackgroundComposerResponse = class _OpenPRBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.prNumber = 0;
        this.branchName = "";
        this.baseBranch = "";
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OpenPRBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OpenPRBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OpenPRBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OpenPRBackgroundComposerResponse, a, b2);
      }
    };
    OpenPRBackgroundComposerResponse.runtime = proto3;
    OpenPRBackgroundComposerResponse.typeName = "aiserver.v1.OpenPRBackgroundComposerResponse";
    OpenPRBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pr_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "branch_name",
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
      },
      {
        no: 5,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    ListBackgroundComposersRequest = class _ListBackgroundComposersRequest extends Message {
      constructor(data) {
        super();
        this.n = 0;
        this.includeTeamWide = false;
        this.additionalRepoUrls = [];
        this.includeStatus = false;
        this.includeSources = [];
        this.includeHiddenSources = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposersRequest, a, b2);
      }
    };
    ListBackgroundComposersRequest.runtime = proto3;
    ListBackgroundComposersRequest.typeName = "aiserver.v1.ListBackgroundComposersRequest";
    ListBackgroundComposersRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "n",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "include_team_wide",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "bc_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "preferred_repo_url", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "additional_repo_urls", kind: "scalar", T: 9, repeated: true },
      {
        no: 6,
        name: "include_status",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "include_sources", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), repeated: true },
      { no: 8, name: "owner_filter", kind: "message", T: OwnerFilter, opt: true },
      { no: 9, name: "last_message_activity_at_ms_offset", kind: "scalar", T: 1, opt: true },
      { no: 10, name: "include_archived", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "should_include_collaborators", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "team_id", kind: "scalar", T: 5, opt: true },
      { no: 13, name: "include_hidden_sources", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), repeated: true },
      { no: 14, name: "preferred_workspace_binding_id", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "include_pinned_state", kind: "scalar", T: 8, opt: true }
    ]);
    BackgroundComposer = class _BackgroundComposer extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        this.workspaceRootPath = "";
        this.isOwnedByDifferentTeamMember = false;
        this.name = "";
        this.branchName = "";
        this.hasStartedVm = false;
        this.repoUrl = "";
        this.isArchived = false;
        this.nId = "";
        this.isKilled = false;
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.isUnread = false;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.githubIssueId = "";
        this.slackChannelId = "";
        this.slackMessageTimestamp = "";
        this.slackTeamId = "";
        this.linearIssueId = "";
        this.linearOrgId = "";
        this.promptGroupId = "";
        this.prUrl = "";
        this.isPrMerged = false;
        this.triggeredPrincipalType = "";
        this.triggeredPrincipalId = "";
        this.visibility = "";
        this.ensembleStatus = EnsembleStatus.UNSPECIFIED;
        this.participantUserIds = [];
        this.repoUrls = [];
        this.initiatedEnvSetup = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposer().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposer().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposer().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposer, a, b2);
      }
    };
    BackgroundComposer.runtime = proto3;
    BackgroundComposer.typeName = "aiserver.v1.BackgroundComposer";
    BackgroundComposer.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 20,
        name: "updated_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 3,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "is_owned_by_different_team_member",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "has_started_vm",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 8,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "is_archived",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "n_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 11,
        name: "is_killed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "status", kind: "enum", T: proto3.getEnumType(BackgroundComposerStatus) },
      {
        no: 13,
        name: "is_unread",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 14, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      {
        no: 24,
        name: "github_issue_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 15,
        name: "slack_channel_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 16,
        name: "slack_message_timestamp",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 17,
        name: "slack_team_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 18,
        name: "linear_issue_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 19,
        name: "linear_org_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 21,
        name: "prompt_group_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 22,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 23,
        name: "is_pr_merged",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 25, name: "lines_added", kind: "scalar", T: 5, opt: true },
      { no: 26, name: "lines_removed", kind: "scalar", T: 5, opt: true },
      { no: 27, name: "files_changed", kind: "scalar", T: 5, opt: true },
      { no: 28, name: "model_details", kind: "message", T: ModelDetails, opt: true },
      {
        no: 29,
        name: "triggered_principal_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 30,
        name: "triggered_principal_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 31,
        name: "visibility",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 32, name: "ensemble_status", kind: "enum", T: proto3.getEnumType(EnsembleStatus) },
      { no: 33, name: "workflow_id", kind: "scalar", T: 9, opt: true },
      { no: 34, name: "agent_session_id", kind: "scalar", T: 9, opt: true },
      { no: 35, name: "kickoff_message_id", kind: "scalar", T: 9, opt: true },
      { no: 36, name: "grind_phase", kind: "scalar", T: 9, opt: true },
      { no: 37, name: "commit_count", kind: "scalar", T: 5, opt: true },
      { no: 38, name: "latest_commit_sha", kind: "scalar", T: 9, opt: true },
      { no: 39, name: "latest_commit_message", kind: "scalar", T: 9, opt: true },
      { no: 40, name: "last_message_activity_at_ms", kind: "scalar", T: 1, opt: true },
      { no: 41, name: "owning_service_account", kind: "scalar", T: 9, opt: true },
      { no: 42, name: "owning_service_account_name", kind: "scalar", T: 9, opt: true },
      { no: 43, name: "pr_status", kind: "enum", T: proto3.getEnumType(PRStatus), opt: true },
      { no: 57, name: "external_source_metadata", kind: "message", T: ExternalSourceMetadata, opt: true },
      { no: 58, name: "worker_id", kind: "scalar", T: 9, opt: true },
      { no: 59, name: "requested_model", kind: "message", T: RequestedModel, opt: true },
      { no: 60, name: "use_private_worker", kind: "scalar", T: 8, opt: true },
      { no: 45, name: "participant_user_ids", kind: "scalar", T: 5, repeated: true },
      { no: 61, name: "cloud_subagent_parent", kind: "message", T: CloudSubagentParentReference, opt: true },
      { no: 62, name: "repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 63, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 64, name: "private_workspace_identifier", kind: "message", T: PrivateWorkspaceIdentifier, opt: true },
      { no: 65, name: "private_worker_display_name", kind: "scalar", T: 9, opt: true },
      { no: 66, name: "workspace_binding", kind: "message", T: AgentWorkspaceBinding, opt: true },
      { no: 67, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true },
      { no: 68, name: "side_chat_info", kind: "message", T: SideChatInfo, opt: true },
      { no: 69, name: "manager_agent_id", kind: "scalar", T: 9, opt: true },
      {
        no: 70,
        name: "initiated_env_setup",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    BackgroundComposerParticipant = class _BackgroundComposerParticipant extends Message {
      constructor(data) {
        super();
        this.userId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerParticipant().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerParticipant().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerParticipant().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerParticipant, a, b2);
      }
    };
    BackgroundComposerParticipant.runtime = proto3;
    BackgroundComposerParticipant.typeName = "aiserver.v1.BackgroundComposerParticipant";
    BackgroundComposerParticipant.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "display_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "email", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "profile_picture_url", kind: "scalar", T: 9, opt: true }
    ]);
    NamedAgentProfile = class _NamedAgentProfile extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NamedAgentProfile().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NamedAgentProfile().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NamedAgentProfile().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NamedAgentProfile, a, b2);
      }
    };
    NamedAgentProfile.runtime = proto3;
    NamedAgentProfile.typeName = "aiserver.v1.NamedAgentProfile";
    NamedAgentProfile.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "profile_picture_url", kind: "scalar", T: 9, opt: true }
    ]);
    NamedAgentSession = class _NamedAgentSession extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.bcId = "";
        this.sessionKey = "";
        this.sessionKind = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NamedAgentSession().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NamedAgentSession().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NamedAgentSession().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NamedAgentSession, a, b2);
      }
    };
    NamedAgentSession.runtime = proto3;
    NamedAgentSession.typeName = "aiserver.v1.NamedAgentSession";
    NamedAgentSession.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "session_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "session_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 11,
        name: "updated_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 12, name: "last_awakened_at_ms", kind: "scalar", T: 1, opt: true },
      { no: 13, name: "slack_channel_id", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "slack_channel_name", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "slack_permalink", kind: "scalar", T: 9, opt: true }
    ]);
    NamedAgent = class _NamedAgent extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.homeBcId = "";
        this.name = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        this.pinned = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NamedAgent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NamedAgent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NamedAgent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NamedAgent, a, b2);
      }
    };
    NamedAgent.runtime = proto3;
    NamedAgent.typeName = "aiserver.v1.NamedAgent";
    NamedAgent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "home_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "creator", kind: "message", T: BackgroundComposerParticipant, opt: true },
      {
        no: 5,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 6,
        name: "updated_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 7,
        name: "pinned",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 8, name: "profile", kind: "message", T: NamedAgentProfile, opt: true }
    ]);
    ListNamedAgentsRequest = class _ListNamedAgentsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListNamedAgentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListNamedAgentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListNamedAgentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentsRequest, a, b2);
      }
    };
    ListNamedAgentsRequest.runtime = proto3;
    ListNamedAgentsRequest.typeName = "aiserver.v1.ListNamedAgentsRequest";
    ListNamedAgentsRequest.fields = proto3.util.newFieldList(() => []);
    ListNamedAgentsResponse = class _ListNamedAgentsResponse extends Message {
      constructor(data) {
        super();
        this.agents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListNamedAgentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListNamedAgentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListNamedAgentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentsResponse, a, b2);
      }
    };
    ListNamedAgentsResponse.runtime = proto3;
    ListNamedAgentsResponse.typeName = "aiserver.v1.ListNamedAgentsResponse";
    ListNamedAgentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "agents", kind: "message", T: NamedAgent, repeated: true }
    ]);
    ListNamedAgentSessionsRequest = class _ListNamedAgentSessionsRequest extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListNamedAgentSessionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListNamedAgentSessionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListNamedAgentSessionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentSessionsRequest, a, b2);
      }
    };
    ListNamedAgentSessionsRequest.runtime = proto3;
    ListNamedAgentSessionsRequest.typeName = "aiserver.v1.ListNamedAgentSessionsRequest";
    ListNamedAgentSessionsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "page_size", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "page_token", kind: "scalar", T: 9, opt: true }
    ]);
    ListNamedAgentSessionsResponse = class _ListNamedAgentSessionsResponse extends Message {
      constructor(data) {
        super();
        this.sessions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListNamedAgentSessionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListNamedAgentSessionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListNamedAgentSessionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListNamedAgentSessionsResponse, a, b2);
      }
    };
    ListNamedAgentSessionsResponse.runtime = proto3;
    ListNamedAgentSessionsResponse.typeName = "aiserver.v1.ListNamedAgentSessionsResponse";
    ListNamedAgentSessionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "sessions", kind: "message", T: NamedAgentSession, repeated: true },
      { no: 2, name: "next_page_token", kind: "scalar", T: 9, opt: true }
    ]);
    EventSubscription = class _EventSubscription extends Message {
      constructor(data) {
        super();
        this.subscriptionId = "";
        this.subscriptionType = "";
        this.subscriptionArgsJson = "";
        this.openTimeMs = 0;
        this.expiresAtMs = 0;
        this.deliveryCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EventSubscription().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EventSubscription().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EventSubscription().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EventSubscription, a, b2);
      }
    };
    EventSubscription.runtime = proto3;
    EventSubscription.typeName = "aiserver.v1.EventSubscription";
    EventSubscription.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "subscription_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "subscription_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "subscription_args_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "subscription_metadata_json", kind: "scalar", T: 9, opt: true },
      {
        no: 10,
        name: "open_time_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 11,
        name: "expires_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 12, name: "last_delivered_at_ms", kind: "scalar", T: 1, opt: true },
      {
        no: 13,
        name: "delivery_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ListEventSubscriptionsRequest = class _ListEventSubscriptionsRequest extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListEventSubscriptionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListEventSubscriptionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListEventSubscriptionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEventSubscriptionsRequest, a, b2);
      }
    };
    ListEventSubscriptionsRequest.runtime = proto3;
    ListEventSubscriptionsRequest.typeName = "aiserver.v1.ListEventSubscriptionsRequest";
    ListEventSubscriptionsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListEventSubscriptionsResponse = class _ListEventSubscriptionsResponse extends Message {
      constructor(data) {
        super();
        this.subscriptions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListEventSubscriptionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListEventSubscriptionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListEventSubscriptionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEventSubscriptionsResponse, a, b2);
      }
    };
    ListEventSubscriptionsResponse.runtime = proto3;
    ListEventSubscriptionsResponse.typeName = "aiserver.v1.ListEventSubscriptionsResponse";
    ListEventSubscriptionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "subscriptions", kind: "message", T: EventSubscription, repeated: true }
    ]);
    CloseEventSubscriptionRequest = class _CloseEventSubscriptionRequest extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.subscriptionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloseEventSubscriptionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloseEventSubscriptionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloseEventSubscriptionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloseEventSubscriptionRequest, a, b2);
      }
    };
    CloseEventSubscriptionRequest.runtime = proto3;
    CloseEventSubscriptionRequest.typeName = "aiserver.v1.CloseEventSubscriptionRequest";
    CloseEventSubscriptionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "subscription_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloseEventSubscriptionResponse = class _CloseEventSubscriptionResponse extends Message {
      constructor(data) {
        super();
        this.closed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloseEventSubscriptionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloseEventSubscriptionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloseEventSubscriptionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloseEventSubscriptionResponse, a, b2);
      }
    };
    CloseEventSubscriptionResponse.runtime = proto3;
    CloseEventSubscriptionResponse.typeName = "aiserver.v1.CloseEventSubscriptionResponse";
    CloseEventSubscriptionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "closed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ExternalSourceMetadata = class _ExternalSourceMetadata extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ExternalSourceMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ExternalSourceMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ExternalSourceMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ExternalSourceMetadata, a, b2);
      }
    };
    ExternalSourceMetadata.runtime = proto3;
    ExternalSourceMetadata.typeName = "aiserver.v1.ExternalSourceMetadata";
    ExternalSourceMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "slack", kind: "message", T: SlackSourceMetadata, opt: true },
      { no: 2, name: "linear", kind: "message", T: LinearSourceMetadata, opt: true },
      { no: 3, name: "github", kind: "message", T: GithubSourceMetadata, opt: true },
      { no: 4, name: "gitlab", kind: "message", T: GitlabSourceMetadata, opt: true }
    ]);
    PrivateWorkspaceIdentifier = class _PrivateWorkspaceIdentifier extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.uri = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivateWorkspaceIdentifier().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivateWorkspaceIdentifier().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivateWorkspaceIdentifier().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkspaceIdentifier, a, b2);
      }
    };
    PrivateWorkspaceIdentifier.runtime = proto3;
    PrivateWorkspaceIdentifier.typeName = "aiserver.v1.PrivateWorkspaceIdentifier";
    PrivateWorkspaceIdentifier.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentWorkspaceBinding = class _AgentWorkspaceBinding extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.displayName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentWorkspaceBinding().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentWorkspaceBinding().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentWorkspaceBinding().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentWorkspaceBinding, a, b2);
      }
    };
    AgentWorkspaceBinding.runtime = proto3;
    AgentWorkspaceBinding.typeName = "aiserver.v1.AgentWorkspaceBinding";
    AgentWorkspaceBinding.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "display_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "private_workspace_identifier", kind: "message", T: PrivateWorkspaceIdentifier, opt: true }
    ]);
    CloudSubagentTaskLineage = class _CloudSubagentTaskLineage extends Message {
      constructor(data) {
        super();
        this.parentToolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudSubagentTaskLineage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudSubagentTaskLineage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudSubagentTaskLineage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentTaskLineage, a, b2);
      }
    };
    CloudSubagentTaskLineage.runtime = proto3;
    CloudSubagentTaskLineage.typeName = "aiserver.v1.CloudSubagentTaskLineage";
    CloudSubagentTaskLineage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parent_tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloudSubagentSubscriptionResourceLineage = class _CloudSubagentSubscriptionResourceLineage extends Message {
      constructor(data) {
        super();
        this.routeId = "";
        this.routeKind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudSubagentSubscriptionResourceLineage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudSubagentSubscriptionResourceLineage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudSubagentSubscriptionResourceLineage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentSubscriptionResourceLineage, a, b2);
      }
    };
    CloudSubagentSubscriptionResourceLineage.runtime = proto3;
    CloudSubagentSubscriptionResourceLineage.typeName = "aiserver.v1.CloudSubagentSubscriptionResourceLineage";
    CloudSubagentSubscriptionResourceLineage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "route_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "route_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloudSubagentParentReference = class _CloudSubagentParentReference extends Message {
      constructor(data) {
        super();
        this.parentAgentId = "";
        this.parentToolCallId = "";
        this.parentAgentType = CloudSubagentParentAgentType.UNSPECIFIED;
        this.lineage = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudSubagentParentReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudSubagentParentReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudSubagentParentReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudSubagentParentReference, a, b2);
      }
    };
    CloudSubagentParentReference.runtime = proto3;
    CloudSubagentParentReference.typeName = "aiserver.v1.CloudSubagentParentReference";
    CloudSubagentParentReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "parent_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "parent_tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "parent_agent_type", kind: "enum", T: proto3.getEnumType(CloudSubagentParentAgentType) },
      { no: 5, name: "subagent_type_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "parent_spawn_kind", kind: "enum", T: proto3.getEnumType(CloudSubagentParentSpawnKind), opt: true },
      { no: 7, name: "parent_spawn_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "task", kind: "message", T: CloudSubagentTaskLineage, oneof: "lineage" },
      { no: 9, name: "subscription_resource", kind: "message", T: CloudSubagentSubscriptionResourceLineage, oneof: "lineage" }
    ]);
    SlackSourceMetadata = class _SlackSourceMetadata extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SlackSourceMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SlackSourceMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SlackSourceMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SlackSourceMetadata, a, b2);
      }
    };
    SlackSourceMetadata.runtime = proto3;
    SlackSourceMetadata.typeName = "aiserver.v1.SlackSourceMetadata";
    SlackSourceMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "channel_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "channel_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "team_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "message_timestamp", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "message_permalink", kind: "scalar", T: 9, opt: true }
    ]);
    LinearSourceMetadata = class _LinearSourceMetadata extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LinearSourceMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LinearSourceMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LinearSourceMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LinearSourceMetadata, a, b2);
      }
    };
    LinearSourceMetadata.runtime = proto3;
    LinearSourceMetadata.typeName = "aiserver.v1.LinearSourceMetadata";
    LinearSourceMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "issue_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "org_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "issue_identifier", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "issue_title", kind: "scalar", T: 9, opt: true }
    ]);
    GithubSourceMetadata = class _GithubSourceMetadata extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GithubSourceMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GithubSourceMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GithubSourceMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GithubSourceMetadata, a, b2);
      }
    };
    GithubSourceMetadata.runtime = proto3;
    GithubSourceMetadata.typeName = "aiserver.v1.GithubSourceMetadata";
    GithubSourceMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "issue_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "pr_number", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "pr_title", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "issue_title", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "issue_url", kind: "scalar", T: 9, opt: true }
    ]);
    GitlabSourceMetadata = class _GitlabSourceMetadata extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GitlabSourceMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GitlabSourceMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GitlabSourceMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GitlabSourceMetadata, a, b2);
      }
    };
    GitlabSourceMetadata.runtime = proto3;
    GitlabSourceMetadata.typeName = "aiserver.v1.GitlabSourceMetadata";
    GitlabSourceMetadata.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "mr_iid", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "mr_title", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "mr_web_url", kind: "scalar", T: 9, opt: true }
    ]);
    PinBackgroundComposersRequest = class _PinBackgroundComposersRequest extends Message {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PinBackgroundComposersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PinBackgroundComposersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PinBackgroundComposersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PinBackgroundComposersRequest, a, b2);
      }
    };
    PinBackgroundComposersRequest.runtime = proto3;
    PinBackgroundComposersRequest.typeName = "aiserver.v1.PinBackgroundComposersRequest";
    PinBackgroundComposersRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bc_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    PinBackgroundComposersResponse = class _PinBackgroundComposersResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PinBackgroundComposersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PinBackgroundComposersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PinBackgroundComposersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PinBackgroundComposersResponse, a, b2);
      }
    };
    PinBackgroundComposersResponse.runtime = proto3;
    PinBackgroundComposersResponse.typeName = "aiserver.v1.PinBackgroundComposersResponse";
    PinBackgroundComposersResponse.fields = proto3.util.newFieldList(() => []);
    UnpinBackgroundComposersRequest = class _UnpinBackgroundComposersRequest extends Message {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnpinBackgroundComposersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnpinBackgroundComposersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnpinBackgroundComposersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnpinBackgroundComposersRequest, a, b2);
      }
    };
    UnpinBackgroundComposersRequest.runtime = proto3;
    UnpinBackgroundComposersRequest.typeName = "aiserver.v1.UnpinBackgroundComposersRequest";
    UnpinBackgroundComposersRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bc_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    UnpinBackgroundComposersResponse = class _UnpinBackgroundComposersResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnpinBackgroundComposersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnpinBackgroundComposersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnpinBackgroundComposersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnpinBackgroundComposersResponse, a, b2);
      }
    };
    UnpinBackgroundComposersResponse.runtime = proto3;
    UnpinBackgroundComposersResponse.typeName = "aiserver.v1.UnpinBackgroundComposersResponse";
    UnpinBackgroundComposersResponse.fields = proto3.util.newFieldList(() => []);
    ListBackgroundComposersResponse = class _ListBackgroundComposersResponse extends Message {
      constructor(data) {
        super();
        this.composers = [];
        this.didLoadStatus = false;
        this.hasMore = false;
        this.participants = [];
        this.pinnedBcIds = [];
        this.didLoadPinnedState = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposersResponse, a, b2);
      }
    };
    ListBackgroundComposersResponse.runtime = proto3;
    ListBackgroundComposersResponse.typeName = "aiserver.v1.ListBackgroundComposersResponse";
    ListBackgroundComposersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composers", kind: "message", T: BackgroundComposer, repeated: true },
      {
        no: 2,
        name: "did_load_status",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "next_page_offset", kind: "scalar", T: 1, opt: true },
      { no: 5, name: "participants", kind: "message", T: BackgroundComposerParticipant, repeated: true },
      { no: 6, name: "pinned_bc_ids", kind: "scalar", T: 9, repeated: true },
      {
        no: 7,
        name: "did_load_pinned_state",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    EnvironmentRepoEntry = class _EnvironmentRepoEntry extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.scmRepoNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentRepoEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentRepoEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentRepoEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentRepoEntry, a, b2);
      }
    };
    EnvironmentRepoEntry.runtime = proto3;
    EnvironmentRepoEntry.typeName = "aiserver.v1.EnvironmentRepoEntry";
    EnvironmentRepoEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "scm_repo_node_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "git_enterprise_uuid", kind: "scalar", T: 9, opt: true }
    ]);
    EnvironmentJsonFileLocation = class _EnvironmentJsonFileLocation extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.path = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentJsonFileLocation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentJsonFileLocation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentJsonFileLocation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentJsonFileLocation, a, b2);
      }
    };
    EnvironmentJsonFileLocation.runtime = proto3;
    EnvironmentJsonFileLocation.typeName = "aiserver.v1.EnvironmentJsonFileLocation";
    EnvironmentJsonFileLocation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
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
    EnvironmentRepoConfig = class _EnvironmentRepoConfig extends Message {
      constructor(data) {
        super();
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentRepoConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentRepoConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentRepoConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentRepoConfig, a, b2);
      }
    };
    EnvironmentRepoConfig.runtime = proto3;
    EnvironmentRepoConfig.typeName = "aiserver.v1.EnvironmentRepoConfig";
    EnvironmentRepoConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repos", kind: "message", T: EnvironmentRepoEntry, repeated: true },
      { no: 2, name: "environment_json_location", kind: "message", T: EnvironmentJsonFileLocation, opt: true }
    ]);
    RepoStartingRef = class _RepoStartingRef extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.ref = "";
        this.baseRef = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RepoStartingRef().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RepoStartingRef().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RepoStartingRef().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoStartingRef, a, b2);
      }
    };
    RepoStartingRef.runtime = proto3;
    RepoStartingRef.typeName = "aiserver.v1.RepoStartingRef";
    RepoStartingRef.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "base_ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DevcontainerStartingPoint = class _DevcontainerStartingPoint extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.ref = "";
        this.userExtensions = [];
        this.cursorServerCommit = "";
        this.environmentJsonOverride = "";
        this.dontAllowReadingEnvironmentJsonFromDatabase = false;
        this.skipBuildCaches = false;
        this.startingRefs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DevcontainerStartingPoint().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DevcontainerStartingPoint().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DevcontainerStartingPoint().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DevcontainerStartingPoint, a, b2);
      }
    };
    DevcontainerStartingPoint.runtime = proto3;
    DevcontainerStartingPoint.typeName = "aiserver.v1.DevcontainerStartingPoint";
    DevcontainerStartingPoint.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "user_extensions", kind: "scalar", T: 9, repeated: true },
      {
        no: 5,
        name: "cursor_server_commit",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "environment_json_override",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "git_diff_to_apply", kind: "message", T: GitDiff },
      {
        no: 9,
        name: "dont_allow_reading_environment_json_from_database",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "skip_build_caches",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 11, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 12, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "environment_id", kind: "scalar", T: 3, opt: true },
      { no: 15, name: "environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "starting_refs", kind: "message", T: RepoStartingRef, repeated: true }
    ]);
    GrindModeConfig = class _GrindModeConfig extends Message {
      constructor(data) {
        super();
        this.timeBudgetMs = protoInt64.zero;
        this.phase = GrindModeConfig_Phase.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GrindModeConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GrindModeConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GrindModeConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrindModeConfig, a, b2);
      }
    };
    GrindModeConfig.runtime = proto3;
    GrindModeConfig.typeName = "aiserver.v1.GrindModeConfig";
    GrindModeConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "time_budget_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "start_time_unix_ms", kind: "scalar", T: 3, opt: true },
      { no: 3, name: "phase", kind: "enum", T: proto3.getEnumType(GrindModeConfig_Phase) },
      { no: 4, name: "auto_proceed_after_planning", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "time_budget_seconds", kind: "scalar", T: 3, opt: true },
      { no: 6, name: "grind_prompt_calibrate_effort", kind: "scalar", T: 8, opt: true }
    ]);
    (function(GrindModeConfig_Phase2) {
      GrindModeConfig_Phase2[GrindModeConfig_Phase2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      GrindModeConfig_Phase2[GrindModeConfig_Phase2["PLANNING"] = 1] = "PLANNING";
      GrindModeConfig_Phase2[GrindModeConfig_Phase2["EXECUTING"] = 2] = "EXECUTING";
      GrindModeConfig_Phase2[GrindModeConfig_Phase2["CONTROLLER"] = 3] = "CONTROLLER";
    })(GrindModeConfig_Phase || (GrindModeConfig_Phase = {}));
    proto3.util.setEnumType(GrindModeConfig_Phase, "aiserver.v1.GrindModeConfig.Phase", [
      { no: 0, name: "PHASE_UNSPECIFIED" },
      { no: 1, name: "PHASE_PLANNING" },
      { no: 2, name: "PHASE_EXECUTING" },
      { no: 3, name: "PHASE_CONTROLLER" }
    ]);
    GrindModeTrackingState = class _GrindModeTrackingState extends Message {
      constructor(data) {
        super();
        this.noToolTurnStreak = 0;
        this.finalSummaryRequested = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GrindModeTrackingState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GrindModeTrackingState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GrindModeTrackingState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GrindModeTrackingState, a, b2);
      }
    };
    GrindModeTrackingState.runtime = proto3;
    GrindModeTrackingState.typeName = "aiserver.v1.GrindModeTrackingState";
    GrindModeTrackingState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "no_tool_turn_streak",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "pending_done_token", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "final_summary_requested",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "start_time_unix_ms", kind: "scalar", T: 3, opt: true }
    ]);
    AdmittedCustomModeState = class _AdmittedCustomModeState extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.source = CustomModeSource.UNSPECIFIED;
        this.activeReminder = "";
        this.admittedByTurnId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdmittedCustomModeState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdmittedCustomModeState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdmittedCustomModeState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdmittedCustomModeState, a, b2);
      }
    };
    AdmittedCustomModeState.runtime = proto3;
    AdmittedCustomModeState.typeName = "aiserver.v1.AdmittedCustomModeState";
    AdmittedCustomModeState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "icon", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "color", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "source", kind: "enum", T: proto3.getEnumType(CustomModeSource) },
      { no: 6, name: "source_path", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "source_hash", kind: "scalar", T: 9, opt: true },
      {
        no: 8,
        name: "active_reminder",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "admitted_by_turn_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 10, name: "description", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "managed_skill_id", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "plugin_id", kind: "scalar", T: 9, opt: true }
    ]);
    EnvironmentSetupRunStartedMetadata = class _EnvironmentSetupRunStartedMetadata extends Message {
      constructor(data) {
        super();
        this.setupSessionId = "";
        this.resumedSession = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentSetupRunStartedMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentSetupRunStartedMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentSetupRunStartedMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentSetupRunStartedMetadata, a, b2);
      }
    };
    EnvironmentSetupRunStartedMetadata.runtime = proto3;
    EnvironmentSetupRunStartedMetadata.typeName = "aiserver.v1.EnvironmentSetupRunStartedMetadata";
    EnvironmentSetupRunStartedMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "setup_session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "surface", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "entrypoint", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "resumed_session",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    StartBackgroundComposerFromSnapshotRequest = class _StartBackgroundComposerFromSnapshotRequest extends Message {
      constructor(data) {
        super();
        this.snapshotNameOrId = "";
        this.prompt = "";
        this.richPrompt = "";
        this.files = [];
        this.additionalModelDetails = [];
        this.requestedModels = [];
        this.snapshotWorkspaceRootPath = "";
        this.startForAuthIdOnTeam = "";
        this.autoBranch = false;
        this.returnImmediately = false;
        this.images = [];
        this.conversationHistory = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.bcId = "";
        this.preFetchedBlobs = [];
        this.labels = [];
        this.skills = [];
        this.customSubagents = [];
        this.requestedAdditionalStoreIds = [];
        this.storeMounts = [];
        this.runEnvVars = {};
        this.externalMetadata = {};
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartBackgroundComposerFromSnapshotRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartBackgroundComposerFromSnapshotRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartBackgroundComposerFromSnapshotRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotRequest, a, b2);
      }
    };
    StartBackgroundComposerFromSnapshotRequest.runtime = proto3;
    StartBackgroundComposerFromSnapshotRequest.typeName = "aiserver.v1.StartBackgroundComposerFromSnapshotRequest";
    StartBackgroundComposerFromSnapshotRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_name_or_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 11, name: "devcontainer_starting_point", kind: "message", T: DevcontainerStartingPoint },
      {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 17,
        name: "rich_prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "files", kind: "message", T: StartBackgroundComposerFromSnapshotRequest_File, repeated: true },
      { no: 4, name: "model_details", kind: "message", T: ModelDetails },
      { no: 16, name: "additional_model_details", kind: "message", T: ModelDetails, repeated: true },
      { no: 58, name: "requested_models", kind: "message", T: RequestedModel, repeated: true },
      { no: 5, name: "repository_info", kind: "message", T: HeadlessAgenticComposerRepositoryInfo },
      {
        no: 6,
        name: "snapshot_workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "start_for_auth_id_on_team",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 9,
        name: "auto_branch",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "return_immediately",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 12, name: "force_vm_backend", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "force_cluster", kind: "scalar", T: 9, opt: true },
      { no: 29, name: "force_machine_template", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "images", kind: "message", T: ImageProto2, repeated: true },
      { no: 14, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "conversation_history", kind: "message", T: ConversationMessage, repeated: true },
      { no: 23, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), opt: true },
      { no: 19, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 20, name: "use_web", kind: "scalar", T: 8, opt: true },
      { no: 21, name: "external_links", kind: "message", T: ComposerExternalLink, repeated: true },
      {
        no: 22,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 24, name: "slack_channel_id", kind: "scalar", T: 9, opt: true },
      { no: 25, name: "slack_message_timestamp", kind: "scalar", T: 9, opt: true },
      { no: 27, name: "slack_team_id", kind: "scalar", T: 9, opt: true },
      { no: 28, name: "linear_issue_id", kind: "scalar", T: 9, opt: true },
      { no: 40, name: "github_issue_id", kind: "scalar", T: 9, opt: true },
      { no: 26, name: "add_initial_message_to_responses", kind: "scalar", T: 8, opt: true },
      { no: 30, name: "linear_org_id", kind: "scalar", T: 9, opt: true },
      { no: 33, name: "linear_issue_identifier", kind: "scalar", T: 9, opt: true },
      { no: 94, name: "external_source_metadata", kind: "message", T: ExternalSourceMetadata, opt: true },
      { no: 31, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 38, name: "custom_branch_name", kind: "scalar", T: 9, opt: true },
      { no: 32, name: "client_ip", kind: "scalar", T: 9, opt: true },
      { no: 34, name: "prompt_group_id", kind: "scalar", T: 9, opt: true },
      { no: 53, name: "should_synthesize", kind: "scalar", T: 8, opt: true },
      { no: 35, name: "pod_id", kind: "scalar", T: 9, opt: true },
      { no: 36, name: "wait_on_branch_name", kind: "scalar", T: 8, opt: true },
      { no: 37, name: "auto_create_pr", kind: "scalar", T: 8, opt: true },
      { no: 39, name: "webhook_config", kind: "message", T: StartBackgroundComposerFromSnapshotRequest_WebhookConfig, opt: true },
      { no: 41, name: "starting_message_type", kind: "enum", T: proto3.getEnumType(StartingMessageType), opt: true },
      { no: 42, name: "open_as_cursor_github_app", kind: "scalar", T: 8, opt: true },
      { no: 43, name: "skip_reviewer_request", kind: "scalar", T: 8, opt: true },
      { no: 44, name: "conversation_action", kind: "message", T: ConversationAction, opt: true },
      { no: 45, name: "test_mode_enabled", kind: "scalar", T: 8, opt: true },
      { no: 60, name: "skip_user_install_commands_and_cloud_testing", kind: "scalar", T: 8, opt: true },
      { no: 46, name: "agent_session_id", kind: "scalar", T: 9, opt: true },
      { no: 47, name: "conversation_state", kind: "message", T: ConversationStateStructure, opt: true },
      { no: 48, name: "pre_fetched_blobs", kind: "message", T: PreFetchedBlob2, repeated: true },
      { no: 49, name: "kickoff_message_id", kind: "scalar", T: 9, opt: true },
      { no: 50, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 51, name: "enable_setup_vm_environment_tool", kind: "scalar", T: 8, opt: true },
      { no: 52, name: "grind_mode_config", kind: "message", T: GrindModeConfig, opt: true },
      { no: 73, name: "automation_id", kind: "scalar", T: 9, opt: true },
      { no: 55, name: "use_private_worker", kind: "scalar", T: 8, opt: true },
      { no: 59, name: "labels", kind: "message", T: PrivateWorkerLabel, repeated: true },
      { no: 97, name: "private_worker_owner_filter", kind: "message", T: PrivateWorkerOwnerFilter, opt: true },
      { no: 100, name: "private_workspace_identifier", kind: "message", T: PrivateWorkspaceIdentifier, opt: true },
      { no: 110, name: "workspace_binding", kind: "message", T: AgentWorkspaceBinding, opt: true },
      { no: 56, name: "force_non_chargeable", kind: "scalar", T: 8, opt: true },
      { no: 57, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 75, name: "effort_mode", kind: "enum", T: proto3.getEnumType(CloudAgentEffortMode), opt: true },
      { no: 76, name: "auto_proceed_after_planning", kind: "scalar", T: 8, opt: true },
      { no: 77, name: "time_budget_seconds", kind: "scalar", T: 3, opt: true },
      { no: 78, name: "time_budget_ms", kind: "scalar", T: 3, opt: true },
      { no: 79, name: "init_empty_repo", kind: "scalar", T: 8, opt: true },
      { no: 80, name: "skills", kind: "message", T: AgentSkill, repeated: true },
      { no: 81, name: "cloud_plugin_manifest_json", kind: "scalar", T: 9, opt: true },
      { no: 82, name: "cloud_plugin_snapshot_token", kind: "scalar", T: 9, opt: true },
      { no: 95, name: "mcp_config_json", kind: "scalar", T: 9, opt: true },
      { no: 96, name: "custom_subagents", kind: "message", T: CustomSubagent, repeated: true },
      { no: 98, name: "team_id", kind: "scalar", T: 5, opt: true },
      { no: 99, name: "cloud_subagent_parent", kind: "message", T: CloudSubagentParentReference, opt: true },
      { no: 101, name: "requested_additional_store_ids", kind: "scalar", T: 9, repeated: true },
      { no: 108, name: "store_mounts", kind: "message", T: AgentStoreMount, repeated: true },
      { no: 104, name: "is_slack_v2", kind: "scalar", T: 8, opt: true },
      { no: 113, name: "is_slack_v1_5", kind: "scalar", T: 8, opt: true },
      { no: 105, name: "named_agent_id", kind: "scalar", T: 9, opt: true },
      { no: 106, name: "named_agent_session_key", kind: "scalar", T: 9, opt: true },
      { no: 107, name: "named_agent_session_kind", kind: "scalar", T: 9, opt: true },
      { no: 109, name: "named_agent_profile", kind: "message", T: NamedAgentProfile, opt: true },
      { no: 111, name: "run_env_vars", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 112, name: "selected_private_worker_id", kind: "scalar", T: 9, opt: true },
      { no: 114, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true },
      { no: 115, name: "forked_from_bc_id", kind: "scalar", T: 9, opt: true },
      { no: 116, name: "requested_environment_build_id", kind: "scalar", T: 9, opt: true },
      { no: 117, name: "external_metadata", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 118, name: "environment_setup_run_started_metadata", kind: "message", T: EnvironmentSetupRunStartedMetadata, opt: true },
      { no: 119, name: "project_details", kind: "message", T: ProjectDetails, opt: true },
      { no: 120, name: "disable_pr_management_tool", kind: "scalar", T: 8, opt: true },
      { no: 121, name: "system_prompt_spec", kind: "message", T: SystemPromptSpec, opt: true }
    ]);
    StartBackgroundComposerFromSnapshotRequest_File = class _StartBackgroundComposerFromSnapshotRequest_File extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartBackgroundComposerFromSnapshotRequest_File().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartBackgroundComposerFromSnapshotRequest_File().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartBackgroundComposerFromSnapshotRequest_File().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotRequest_File, a, b2);
      }
    };
    StartBackgroundComposerFromSnapshotRequest_File.runtime = proto3;
    StartBackgroundComposerFromSnapshotRequest_File.typeName = "aiserver.v1.StartBackgroundComposerFromSnapshotRequest.File";
    StartBackgroundComposerFromSnapshotRequest_File.fields = proto3.util.newFieldList(() => [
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
      }
    ]);
    StartBackgroundComposerFromSnapshotRequest_WebhookConfig = class _StartBackgroundComposerFromSnapshotRequest_WebhookConfig extends Message {
      constructor(data) {
        super();
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartBackgroundComposerFromSnapshotRequest_WebhookConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartBackgroundComposerFromSnapshotRequest_WebhookConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartBackgroundComposerFromSnapshotRequest_WebhookConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotRequest_WebhookConfig, a, b2);
      }
    };
    StartBackgroundComposerFromSnapshotRequest_WebhookConfig.runtime = proto3;
    StartBackgroundComposerFromSnapshotRequest_WebhookConfig.typeName = "aiserver.v1.StartBackgroundComposerFromSnapshotRequest.WebhookConfig";
    StartBackgroundComposerFromSnapshotRequest_WebhookConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "secret", kind: "scalar", T: 9, opt: true }
    ]);
    StartBackgroundComposerFromSnapshotResponse = class _StartBackgroundComposerFromSnapshotResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartBackgroundComposerFromSnapshotResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartBackgroundComposerFromSnapshotResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartBackgroundComposerFromSnapshotResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartBackgroundComposerFromSnapshotResponse, a, b2);
      }
    };
    StartBackgroundComposerFromSnapshotResponse.runtime = proto3;
    StartBackgroundComposerFromSnapshotResponse.typeName = "aiserver.v1.StartBackgroundComposerFromSnapshotResponse";
    StartBackgroundComposerFromSnapshotResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composer", kind: "message", T: BackgroundComposer },
      { no: 2, name: "was_swapped_to_default", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "initial_run_id", kind: "scalar", T: 9, opt: true }
    ]);
    ForkBackgroundComposerRequest = class _ForkBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.sourceBcId = "";
        this.mode = ForkBackgroundComposerMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ForkBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ForkBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ForkBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForkBackgroundComposerRequest, a, b2);
      }
    };
    ForkBackgroundComposerRequest.runtime = proto3;
    ForkBackgroundComposerRequest.typeName = "aiserver.v1.ForkBackgroundComposerRequest";
    ForkBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "source_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "mode", kind: "enum", T: proto3.getEnumType(ForkBackgroundComposerMode) },
      { no: 3, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "turn_count", kind: "scalar", T: 13, opt: true }
    ]);
    ForkBackgroundComposerResponse = class _ForkBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.sourceBcId = "";
        this.mode = ForkBackgroundComposerMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ForkBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ForkBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ForkBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ForkBackgroundComposerResponse, a, b2);
      }
    };
    ForkBackgroundComposerResponse.runtime = proto3;
    ForkBackgroundComposerResponse.typeName = "aiserver.v1.ForkBackgroundComposerResponse";
    ForkBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composer", kind: "message", T: BackgroundComposer },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "source_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "mode", kind: "enum", T: proto3.getEnumType(ForkBackgroundComposerMode) },
      { no: 5, name: "initial_run_id", kind: "scalar", T: 9, opt: true }
    ]);
    AttachBackgroundComposerLogsRequest = class _AttachBackgroundComposerLogsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerLogsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerLogsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerLogsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerLogsRequest, a, b2);
      }
    };
    AttachBackgroundComposerLogsRequest.runtime = proto3;
    AttachBackgroundComposerLogsRequest.typeName = "aiserver.v1.AttachBackgroundComposerLogsRequest";
    AttachBackgroundComposerLogsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "last_event_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "worker_index", kind: "scalar", T: 13, opt: true },
      { no: 4, name: "last_docker_build_event_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "last_setup_event_id", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "associated_pod_key", kind: "scalar", T: 9, opt: true }
    ]);
    AttachBackgroundComposerLogsResponse = class _AttachBackgroundComposerLogsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerLogsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerLogsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerLogsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerLogsResponse, a, b2);
      }
    };
    AttachBackgroundComposerLogsResponse.runtime = proto3;
    AttachBackgroundComposerLogsResponse.typeName = "aiserver.v1.AttachBackgroundComposerLogsResponse";
    AttachBackgroundComposerLogsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "event", kind: "message", T: AttachBackgroundComposerLogsResponse_Event },
      { no: 2, name: "updated_status", kind: "message", T: PodStatus },
      { no: 3, name: "start_error", kind: "message", T: ErrorDetails }
    ]);
    AttachBackgroundComposerLogsResponse_Event = class _AttachBackgroundComposerLogsResponse_Event extends Message {
      constructor(data) {
        super();
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerLogsResponse_Event().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerLogsResponse_Event().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerLogsResponse_Event().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerLogsResponse_Event, a, b2);
      }
    };
    AttachBackgroundComposerLogsResponse_Event.runtime = proto3;
    AttachBackgroundComposerLogsResponse_Event.typeName = "aiserver.v1.AttachBackgroundComposerLogsResponse.Event";
    AttachBackgroundComposerLogsResponse_Event.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "event", kind: "message", T: PodEvent },
      { no: 3, name: "waterfall_update", kind: "message", T: WaterfallUpdate }
    ]);
    AttachBackgroundComposerRequest = class _AttachBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerRequest, a, b2);
      }
    };
    AttachBackgroundComposerRequest.runtime = proto3;
    AttachBackgroundComposerRequest.typeName = "aiserver.v1.AttachBackgroundComposerRequest";
    AttachBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "starting_index", kind: "scalar", T: 5, opt: true }
    ]);
    AttachBackgroundComposerResponse = class _AttachBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.startingCommit = "";
        this.baseBranch = "";
        this.statusUpdate = BackgroundComposerStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachBackgroundComposerResponse, a, b2);
      }
    };
    AttachBackgroundComposerResponse.runtime = proto3;
    AttachBackgroundComposerResponse.typeName = "aiserver.v1.AttachBackgroundComposerResponse";
    AttachBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "headless_agentic_composer_response", kind: "message", T: HeadlessAgenticComposerResponse },
      { no: 2, name: "prompt", kind: "message", T: HeadlessAgenticComposerPrompt },
      {
        no: 4,
        name: "starting_commit",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "status_update", kind: "enum", T: proto3.getEnumType(BackgroundComposerStatus) },
      { no: 3, name: "diff_since_start", kind: "message", T: GitDiff }
    ]);
    StreamConversationRequest = class _StreamConversationRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.shouldSendPrefetchedBlobsFirst = false;
        this.preFetchedBlobIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationRequest, a, b2);
      }
    };
    StreamConversationRequest.runtime = proto3;
    StreamConversationRequest.typeName = "aiserver.v1.StreamConversationRequest";
    StreamConversationRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "offset_key", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "filter_heavy_step_data", kind: "scalar", T: 8, opt: true },
      {
        no: 4,
        name: "should_send_prefetched_blobs_first",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "pre_fetched_blob_ids", kind: "scalar", T: 12, repeated: true },
      { no: 6, name: "prefetch_only_last_step_per_turn", kind: "scalar", T: 8, opt: true },
      { no: 7, name: "send_stream_signal_after_prefetch", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "max_blobs_after_prefetch", kind: "scalar", T: 13, opt: true },
      { no: 9, name: "allow_streaming_when_terminal_status", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "pre_fetched_blob_filter", kind: "message", T: PreFetchedBlobFilter, opt: true },
      { no: 11, name: "include_stream_heartbeats", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "purpose", kind: "enum", T: proto3.getEnumType(StreamConversationPurpose), opt: true }
    ]);
    PreFetchedBlobFilter = class _PreFetchedBlobFilter extends Message {
      constructor(data) {
        super();
        this.seed = 0;
        this.segmentLength = 0;
        this.segmentCount = 0;
        this.fingerprintBits = 0;
        this.slotCount = 0;
        this.packedFingerprints = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PreFetchedBlobFilter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PreFetchedBlobFilter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PreFetchedBlobFilter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreFetchedBlobFilter, a, b2);
      }
    };
    PreFetchedBlobFilter.runtime = proto3;
    PreFetchedBlobFilter.typeName = "aiserver.v1.PreFetchedBlobFilter";
    PreFetchedBlobFilter.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "seed",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "segment_length",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "segment_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 4,
        name: "fingerprint_bits",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 5,
        name: "slot_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 6,
        name: "packed_fingerprints",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    ConversationStreamMessage = class _ConversationStreamMessage extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ConversationStreamMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ConversationStreamMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ConversationStreamMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationStreamMessage, a, b2);
      }
    };
    ConversationStreamMessage.runtime = proto3;
    ConversationStreamMessage.typeName = "aiserver.v1.ConversationStreamMessage";
    ConversationStreamMessage.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "interaction_update", kind: "message", T: InteractionUpdate, oneof: "message" },
      { no: 2, name: "cloud_agent_state_blob_id", kind: "scalar", T: 12, oneof: "message" },
      { no: 3, name: "workflow_status", kind: "enum", T: proto3.getEnumType(CloudAgentWorkflowStatus), oneof: "message" },
      { no: 4, name: "interaction_update_blob_id", kind: "scalar", T: 12, oneof: "message" },
      { no: 5, name: "transient_error", kind: "message", T: TransientError, oneof: "message" },
      { no: 6, name: "worker_lifecycle_event", kind: "message", T: WorkerLifecycleEvent, oneof: "message" },
      { no: 7, name: "transient_error_blob_id", kind: "scalar", T: 12, oneof: "message" },
      { no: 8, name: "interaction_query", kind: "message", T: InteractionQuery, oneof: "message" },
      { no: 9, name: "read_only_shared_pod_lifecycle_event", kind: "message", T: ReadOnlySharedPodLifecycleEvent, oneof: "message" }
    ]);
    ReadOnlySharedPodLifecycleEvent = class _ReadOnlySharedPodLifecycleEvent extends Message {
      constructor(data) {
        super();
        this.phase = ReadOnlySharedPodLifecycleEvent_Phase.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadOnlySharedPodLifecycleEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadOnlySharedPodLifecycleEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadOnlySharedPodLifecycleEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadOnlySharedPodLifecycleEvent, a, b2);
      }
    };
    ReadOnlySharedPodLifecycleEvent.runtime = proto3;
    ReadOnlySharedPodLifecycleEvent.typeName = "aiserver.v1.ReadOnlySharedPodLifecycleEvent";
    ReadOnlySharedPodLifecycleEvent.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "phase", kind: "enum", T: proto3.getEnumType(ReadOnlySharedPodLifecycleEvent_Phase) }
    ]);
    (function(ReadOnlySharedPodLifecycleEvent_Phase2) {
      ReadOnlySharedPodLifecycleEvent_Phase2[ReadOnlySharedPodLifecycleEvent_Phase2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      ReadOnlySharedPodLifecycleEvent_Phase2[ReadOnlySharedPodLifecycleEvent_Phase2["AWAITING_FULL_POD"] = 2] = "AWAITING_FULL_POD";
      ReadOnlySharedPodLifecycleEvent_Phase2[ReadOnlySharedPodLifecycleEvent_Phase2["INACTIVE"] = 3] = "INACTIVE";
    })(ReadOnlySharedPodLifecycleEvent_Phase || (ReadOnlySharedPodLifecycleEvent_Phase = {}));
    proto3.util.setEnumType(ReadOnlySharedPodLifecycleEvent_Phase, "aiserver.v1.ReadOnlySharedPodLifecycleEvent.Phase", [
      { no: 0, name: "PHASE_UNSPECIFIED" },
      { no: 2, name: "PHASE_AWAITING_FULL_POD" },
      { no: 3, name: "PHASE_INACTIVE" }
    ]);
    WorkerLifecycleEvent = class _WorkerLifecycleEvent extends Message {
      constructor(data) {
        super();
        this.workerIndex = 0;
        this.event = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorkerLifecycleEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorkerLifecycleEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorkerLifecycleEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerLifecycleEvent, a, b2);
      }
    };
    WorkerLifecycleEvent.runtime = proto3;
    WorkerLifecycleEvent.typeName = "aiserver.v1.WorkerLifecycleEvent";
    WorkerLifecycleEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 2, name: "creating", kind: "message", T: Empty, oneof: "event" }
    ]);
    PreFetchedBlob2 = class _PreFetchedBlob extends Message {
      constructor(data) {
        super();
        this.id = new Uint8Array(0);
        this.value = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PreFetchedBlob().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PreFetchedBlob().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PreFetchedBlob().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PreFetchedBlob, a, b2);
      }
    };
    PreFetchedBlob2.runtime = proto3;
    PreFetchedBlob2.typeName = "aiserver.v1.PreFetchedBlob";
    PreFetchedBlob2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "value",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    StreamConversationResponse = class _StreamConversationResponse extends Message {
      constructor(data) {
        super();
        this.message = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse, a, b2);
      }
    };
    StreamConversationResponse.runtime = proto3;
    StreamConversationResponse.typeName = "aiserver.v1.StreamConversationResponse";
    StreamConversationResponse.fields = proto3.util.newFieldList(() => [
      { no: 3, name: "initial_state", kind: "message", T: StreamConversationResponse_InitialState, oneof: "message" },
      { no: 4, name: "interaction_update_with_offset", kind: "message", T: StreamConversationResponse_InteractionUpdateWithOffset, oneof: "message" },
      { no: 5, name: "cloud_agent_state_with_id_and_offset", kind: "message", T: StreamConversationResponse_CloudAgentStateWithIdAndOffset, oneof: "message" },
      { no: 6, name: "workflow_status_with_offset", kind: "message", T: StreamConversationResponse_WorkflowStatusWithOffset, oneof: "message" },
      { no: 7, name: "prefetched_blobs", kind: "message", T: StreamConversationResponse_PrefetchedBlobs, oneof: "message" },
      { no: 8, name: "stream_signal", kind: "enum", T: proto3.getEnumType(StreamConversationResponse_StreamSignal), oneof: "message" },
      { no: 9, name: "transient_error_with_offset", kind: "message", T: StreamConversationResponse_TransientErrorWithOffset, oneof: "message" },
      { no: 10, name: "dev_banner_message", kind: "message", T: StreamConversationResponse_DevBannerMessage, oneof: "message" },
      { no: 11, name: "worker_lifecycle_event_with_offset", kind: "message", T: StreamConversationResponse_WorkerLifecycleEventWithOffset, oneof: "message" },
      { no: 12, name: "interaction_query_with_offset", kind: "message", T: StreamConversationResponse_InteractionQueryWithOffset, oneof: "message" },
      { no: 13, name: "read_only_shared_pod_lifecycle_event_with_offset", kind: "message", T: StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset, oneof: "message" },
      { no: 14, name: "stream_heartbeat", kind: "message", T: StreamConversationResponse_StreamHeartbeat, oneof: "message" }
    ]);
    (function(StreamConversationResponse_StreamSignal2) {
      StreamConversationResponse_StreamSignal2[StreamConversationResponse_StreamSignal2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      StreamConversationResponse_StreamSignal2[StreamConversationResponse_StreamSignal2["END_OF_INITIAL_STATE_PREFETCH"] = 1] = "END_OF_INITIAL_STATE_PREFETCH";
    })(StreamConversationResponse_StreamSignal || (StreamConversationResponse_StreamSignal = {}));
    proto3.util.setEnumType(StreamConversationResponse_StreamSignal, "aiserver.v1.StreamConversationResponse.StreamSignal", [
      { no: 0, name: "STREAM_SIGNAL_UNSPECIFIED" },
      { no: 1, name: "STREAM_SIGNAL_END_OF_INITIAL_STATE_PREFETCH" }
    ]);
    StreamConversationResponse_PrefetchedBlobs = class _StreamConversationResponse_PrefetchedBlobs extends Message {
      constructor(data) {
        super();
        this.preFetchedBlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_PrefetchedBlobs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_PrefetchedBlobs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_PrefetchedBlobs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_PrefetchedBlobs, a, b2);
      }
    };
    StreamConversationResponse_PrefetchedBlobs.runtime = proto3;
    StreamConversationResponse_PrefetchedBlobs.typeName = "aiserver.v1.StreamConversationResponse.PrefetchedBlobs";
    StreamConversationResponse_PrefetchedBlobs.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pre_fetched_blobs", kind: "message", T: PreFetchedBlob2, repeated: true }
    ]);
    StreamConversationResponse_InitialState = class _StreamConversationResponse_InitialState extends Message {
      constructor(data) {
        super();
        this.blobId = new Uint8Array(0);
        this.preFetchedBlobs = [];
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        this.userDisplayInfos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_InitialState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_InitialState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_InitialState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InitialState, a, b2);
      }
    };
    StreamConversationResponse_InitialState.runtime = proto3;
    StreamConversationResponse_InitialState.typeName = "aiserver.v1.StreamConversationResponse.InitialState";
    StreamConversationResponse_InitialState.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 2, name: "cloud_agent_state", kind: "message", T: CloudAgentState },
      { no: 4, name: "pre_fetched_blobs", kind: "message", T: PreFetchedBlob2, repeated: true },
      { no: 5, name: "workflow_status", kind: "enum", T: proto3.getEnumType(CloudAgentWorkflowStatus) },
      { no: 6, name: "user_display_infos", kind: "message", T: UserDisplayInfo, repeated: true }
    ]);
    StreamConversationResponse_CloudAgentStateWithIdAndOffset = class _StreamConversationResponse_CloudAgentStateWithIdAndOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.blobId = new Uint8Array(0);
        this.preFetchedBlobs = [];
        this.userDisplayInfos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_CloudAgentStateWithIdAndOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_CloudAgentStateWithIdAndOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_CloudAgentStateWithIdAndOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_CloudAgentStateWithIdAndOffset, a, b2);
      }
    };
    StreamConversationResponse_CloudAgentStateWithIdAndOffset.runtime = proto3;
    StreamConversationResponse_CloudAgentStateWithIdAndOffset.typeName = "aiserver.v1.StreamConversationResponse.CloudAgentStateWithIdAndOffset";
    StreamConversationResponse_CloudAgentStateWithIdAndOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 3, name: "cloud_agent_state", kind: "message", T: CloudAgentState },
      { no: 4, name: "pre_fetched_blobs", kind: "message", T: PreFetchedBlob2, repeated: true },
      { no: 5, name: "user_display_infos", kind: "message", T: UserDisplayInfo, repeated: true }
    ]);
    StreamConversationResponse_InteractionUpdateWithOffset = class _StreamConversationResponse_InteractionUpdateWithOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.userDisplayInfos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_InteractionUpdateWithOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_InteractionUpdateWithOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_InteractionUpdateWithOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InteractionUpdateWithOffset, a, b2);
      }
    };
    StreamConversationResponse_InteractionUpdateWithOffset.runtime = proto3;
    StreamConversationResponse_InteractionUpdateWithOffset.typeName = "aiserver.v1.StreamConversationResponse.InteractionUpdateWithOffset";
    StreamConversationResponse_InteractionUpdateWithOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "interaction_update", kind: "message", T: InteractionUpdate },
      { no: 3, name: "user_display_infos", kind: "message", T: UserDisplayInfo, repeated: true }
    ]);
    StreamConversationResponse_InteractionQueryWithOffset = class _StreamConversationResponse_InteractionQueryWithOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_InteractionQueryWithOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_InteractionQueryWithOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_InteractionQueryWithOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_InteractionQueryWithOffset, a, b2);
      }
    };
    StreamConversationResponse_InteractionQueryWithOffset.runtime = proto3;
    StreamConversationResponse_InteractionQueryWithOffset.typeName = "aiserver.v1.StreamConversationResponse.InteractionQueryWithOffset";
    StreamConversationResponse_InteractionQueryWithOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "interaction_query", kind: "message", T: InteractionQuery }
    ]);
    StreamConversationResponse_WorkflowStatusWithOffset = class _StreamConversationResponse_WorkflowStatusWithOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_WorkflowStatusWithOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_WorkflowStatusWithOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_WorkflowStatusWithOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_WorkflowStatusWithOffset, a, b2);
      }
    };
    StreamConversationResponse_WorkflowStatusWithOffset.runtime = proto3;
    StreamConversationResponse_WorkflowStatusWithOffset.typeName = "aiserver.v1.StreamConversationResponse.WorkflowStatusWithOffset";
    StreamConversationResponse_WorkflowStatusWithOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "workflow_status", kind: "enum", T: proto3.getEnumType(CloudAgentWorkflowStatus) }
    ]);
    StreamConversationResponse_TransientErrorWithOffset = class _StreamConversationResponse_TransientErrorWithOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_TransientErrorWithOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_TransientErrorWithOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_TransientErrorWithOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_TransientErrorWithOffset, a, b2);
      }
    };
    StreamConversationResponse_TransientErrorWithOffset.runtime = proto3;
    StreamConversationResponse_TransientErrorWithOffset.typeName = "aiserver.v1.StreamConversationResponse.TransientErrorWithOffset";
    StreamConversationResponse_TransientErrorWithOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "transient_error", kind: "message", T: TransientError }
    ]);
    StreamConversationResponse_DevBannerMessage = class _StreamConversationResponse_DevBannerMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_DevBannerMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_DevBannerMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_DevBannerMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_DevBannerMessage, a, b2);
      }
    };
    StreamConversationResponse_DevBannerMessage.runtime = proto3;
    StreamConversationResponse_DevBannerMessage.typeName = "aiserver.v1.StreamConversationResponse.DevBannerMessage";
    StreamConversationResponse_DevBannerMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamConversationResponse_StreamHeartbeat = class _StreamConversationResponse_StreamHeartbeat extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_StreamHeartbeat().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_StreamHeartbeat().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_StreamHeartbeat().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_StreamHeartbeat, a, b2);
      }
    };
    StreamConversationResponse_StreamHeartbeat.runtime = proto3;
    StreamConversationResponse_StreamHeartbeat.typeName = "aiserver.v1.StreamConversationResponse.StreamHeartbeat";
    StreamConversationResponse_StreamHeartbeat.fields = proto3.util.newFieldList(() => []);
    StreamConversationResponse_WorkerLifecycleEventWithOffset = class _StreamConversationResponse_WorkerLifecycleEventWithOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_WorkerLifecycleEventWithOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_WorkerLifecycleEventWithOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_WorkerLifecycleEventWithOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_WorkerLifecycleEventWithOffset, a, b2);
      }
    };
    StreamConversationResponse_WorkerLifecycleEventWithOffset.runtime = proto3;
    StreamConversationResponse_WorkerLifecycleEventWithOffset.typeName = "aiserver.v1.StreamConversationResponse.WorkerLifecycleEventWithOffset";
    StreamConversationResponse_WorkerLifecycleEventWithOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "worker_lifecycle_event", kind: "message", T: WorkerLifecycleEvent }
    ]);
    StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset = class _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset extends Message {
      constructor(data) {
        super();
        this.offsetKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset, a, b2);
      }
    };
    StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset.runtime = proto3;
    StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset.typeName = "aiserver.v1.StreamConversationResponse.ReadOnlySharedPodLifecycleEventWithOffset";
    StreamConversationResponse_ReadOnlySharedPodLifecycleEventWithOffset.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "read_only_shared_pod_lifecycle_event", kind: "message", T: ReadOnlySharedPodLifecycleEvent }
    ]);
    GetLatestAgentConversationStateRequest = class _GetLatestAgentConversationStateRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetLatestAgentConversationStateRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetLatestAgentConversationStateRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetLatestAgentConversationStateRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLatestAgentConversationStateRequest, a, b2);
      }
    };
    GetLatestAgentConversationStateRequest.runtime = proto3;
    GetLatestAgentConversationStateRequest.typeName = "aiserver.v1.GetLatestAgentConversationStateRequest";
    GetLatestAgentConversationStateRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LatestAgentConversationState = class _LatestAgentConversationState extends Message {
      constructor(data) {
        super();
        this.numPriorInteractionUpdates = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LatestAgentConversationState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LatestAgentConversationState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LatestAgentConversationState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LatestAgentConversationState, a, b2);
      }
    };
    LatestAgentConversationState.runtime = proto3;
    LatestAgentConversationState.typeName = "aiserver.v1.LatestAgentConversationState";
    LatestAgentConversationState.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation_state", kind: "message", T: ConversationStateStructure },
      {
        no: 2,
        name: "num_prior_interaction_updates",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 3, name: "conversation_rewind_epoch", kind: "scalar", T: 13, opt: true }
    ]);
    GetLatestAgentConversationStateResponse = class _GetLatestAgentConversationStateResponse extends Message {
      constructor(data) {
        super();
        this.preFetchedBlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetLatestAgentConversationStateResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetLatestAgentConversationStateResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetLatestAgentConversationStateResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetLatestAgentConversationStateResponse, a, b2);
      }
    };
    GetLatestAgentConversationStateResponse.runtime = proto3;
    GetLatestAgentConversationStateResponse.typeName = "aiserver.v1.GetLatestAgentConversationStateResponse";
    GetLatestAgentConversationStateResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "latest_conversation_state", kind: "message", T: LatestAgentConversationState },
      { no: 2, name: "pre_fetched_blobs", kind: "message", T: PreFetchedBlob2, repeated: true }
    ]);
    GetBlobForAgentKVRequest = class _GetBlobForAgentKVRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.blobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBlobForAgentKVRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBlobForAgentKVRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBlobForAgentKVRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBlobForAgentKVRequest, a, b2);
      }
    };
    GetBlobForAgentKVRequest.runtime = proto3;
    GetBlobForAgentKVRequest.typeName = "aiserver.v1.GetBlobForAgentKVRequest";
    GetBlobForAgentKVRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    GetBlobForAgentKVResponse = class _GetBlobForAgentKVResponse extends Message {
      constructor(data) {
        super();
        this.blobData = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBlobForAgentKVResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBlobForAgentKVResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBlobForAgentKVResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBlobForAgentKVResponse, a, b2);
      }
    };
    GetBlobForAgentKVResponse.runtime = proto3;
    GetBlobForAgentKVResponse.typeName = "aiserver.v1.GetBlobForAgentKVResponse";
    GetBlobForAgentKVResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "blob_data",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    HeadlessAgenticComposerResponse = class _HeadlessAgenticComposerResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.isMessageDone = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse, a, b2);
      }
    };
    HeadlessAgenticComposerResponse.runtime = proto3;
    HeadlessAgenticComposerResponse.typeName = "aiserver.v1.HeadlessAgenticComposerResponse";
    HeadlessAgenticComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "tool_call", kind: "message", T: ClientSideToolV2Call, opt: true },
      { no: 3, name: "final_tool_result", kind: "message", T: HeadlessAgenticComposerResponse_FinalToolResult, opt: true },
      { no: 6, name: "streamed_back_tool_call", kind: "message", T: StreamedBackToolCall, opt: true },
      { no: 4, name: "user_message", kind: "message", T: HeadlessAgenticComposerResponse_UserMessage },
      {
        no: 5,
        name: "is_message_done",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "error", kind: "message", T: HeadlessAgenticComposerResponse_Error, opt: true },
      { no: 8, name: "human_message", kind: "message", T: ConversationMessage },
      { no: 9, name: "thinking", kind: "message", T: ConversationMessage_Thinking, opt: true },
      { no: 10, name: "thinking_duration_ms", kind: "scalar", T: 5, opt: true },
      { no: 12, name: "thinking_style", kind: "enum", T: proto3.getEnumType(ConversationMessage_ThinkingStyle), opt: true },
      { no: 11, name: "status", kind: "message", T: HeadlessAgenticComposerResponse_Status, opt: true }
    ]);
    HeadlessAgenticComposerResponse_UserMessage = class _HeadlessAgenticComposerResponse_UserMessage extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.richText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerResponse_UserMessage().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerResponse_UserMessage().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerResponse_UserMessage().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_UserMessage, a, b2);
      }
    };
    HeadlessAgenticComposerResponse_UserMessage.runtime = proto3;
    HeadlessAgenticComposerResponse_UserMessage.typeName = "aiserver.v1.HeadlessAgenticComposerResponse.UserMessage";
    HeadlessAgenticComposerResponse_UserMessage.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rich_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    HeadlessAgenticComposerResponse_FinalToolResult = class _HeadlessAgenticComposerResponse_FinalToolResult extends Message {
      constructor(data) {
        super();
        this.toolCallId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerResponse_FinalToolResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerResponse_FinalToolResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerResponse_FinalToolResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_FinalToolResult, a, b2);
      }
    };
    HeadlessAgenticComposerResponse_FinalToolResult.runtime = proto3;
    HeadlessAgenticComposerResponse_FinalToolResult.typeName = "aiserver.v1.HeadlessAgenticComposerResponse.FinalToolResult";
    HeadlessAgenticComposerResponse_FinalToolResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "result", kind: "message", T: ClientSideToolV2Result }
    ]);
    HeadlessAgenticComposerResponse_Error = class _HeadlessAgenticComposerResponse_Error extends Message {
      constructor(data) {
        super();
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerResponse_Error().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerResponse_Error().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerResponse_Error().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_Error, a, b2);
      }
    };
    HeadlessAgenticComposerResponse_Error.runtime = proto3;
    HeadlessAgenticComposerResponse_Error.typeName = "aiserver.v1.HeadlessAgenticComposerResponse.Error";
    HeadlessAgenticComposerResponse_Error.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "error_details", kind: "message", T: ErrorDetails }
    ]);
    HeadlessAgenticComposerResponse_Status = class _HeadlessAgenticComposerResponse_Status extends Message {
      constructor(data) {
        super();
        this.type = HeadlessAgenticComposerResponse_Status_StatusType.UNSPECIFIED;
        this.message = "";
        this.isComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerResponse_Status().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerResponse_Status().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerResponse_Status().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerResponse_Status, a, b2);
      }
    };
    HeadlessAgenticComposerResponse_Status.runtime = proto3;
    HeadlessAgenticComposerResponse_Status.typeName = "aiserver.v1.HeadlessAgenticComposerResponse.Status";
    HeadlessAgenticComposerResponse_Status.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "type", kind: "enum", T: proto3.getEnumType(HeadlessAgenticComposerResponse_Status_StatusType) },
      {
        no: 2,
        name: "message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_complete",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    (function(HeadlessAgenticComposerResponse_Status_StatusType2) {
      HeadlessAgenticComposerResponse_Status_StatusType2[HeadlessAgenticComposerResponse_Status_StatusType2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      HeadlessAgenticComposerResponse_Status_StatusType2[HeadlessAgenticComposerResponse_Status_StatusType2["INDEX_SYNC"] = 1] = "INDEX_SYNC";
      HeadlessAgenticComposerResponse_Status_StatusType2[HeadlessAgenticComposerResponse_Status_StatusType2["GENERIC"] = 2] = "GENERIC";
    })(HeadlessAgenticComposerResponse_Status_StatusType || (HeadlessAgenticComposerResponse_Status_StatusType = {}));
    proto3.util.setEnumType(HeadlessAgenticComposerResponse_Status_StatusType, "aiserver.v1.HeadlessAgenticComposerResponse.Status.StatusType", [
      { no: 0, name: "STATUS_TYPE_UNSPECIFIED" },
      { no: 1, name: "STATUS_TYPE_INDEX_SYNC" },
      { no: 2, name: "STATUS_TYPE_GENERIC" }
    ]);
    HeadlessAgenticComposerRepositoryInfo = class _HeadlessAgenticComposerRepositoryInfo extends Message {
      constructor(data) {
        super();
        this.pathEncryptionKey = "";
        this.repositoryInfoShouldQueryStaging = false;
        this.repositoryInfoShouldQueryProd = false;
        this.repoQueryAuthToken = "";
        this.shouldSyncIndex = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerRepositoryInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerRepositoryInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerRepositoryInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerRepositoryInfo, a, b2);
      }
    };
    HeadlessAgenticComposerRepositoryInfo.runtime = proto3;
    HeadlessAgenticComposerRepositoryInfo.typeName = "aiserver.v1.HeadlessAgenticComposerRepositoryInfo";
    HeadlessAgenticComposerRepositoryInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository_info", kind: "message", T: RepositoryInfo },
      {
        no: 2,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "repository_info_should_query_staging",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "repository_info_should_query_prod",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "repo_query_auth_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "should_sync_index",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "query_only_repo_access", kind: "message", T: QueryOnlyRepoAccess }
    ]);
    HeadlessAgenticComposerPrompt = class _HeadlessAgenticComposerPrompt extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.richText = "";
        this.fileSelections = [];
        this.fileAttachments = [];
        this.images = [];
        this.conversationHistory = [];
        this.documentationIdentifiers = [];
        this.externalLinks = [];
        this.blobDataPerMessage = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerPrompt().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerPrompt().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerPrompt().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerPrompt, a, b2);
      }
    };
    HeadlessAgenticComposerPrompt.runtime = proto3;
    HeadlessAgenticComposerPrompt.typeName = "aiserver.v1.HeadlessAgenticComposerPrompt";
    HeadlessAgenticComposerPrompt.fields = proto3.util.newFieldList(() => [
      { no: 5, name: "base_conversation_message", kind: "message", T: ConversationMessage },
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "rich_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "file_selections", kind: "message", T: HeadlessAgenticComposerPrompt_FileSelection, repeated: true },
      { no: 3, name: "file_attachments", kind: "message", T: HeadlessAgenticComposerPrompt_FileAttachment, repeated: true },
      { no: 4, name: "images", kind: "message", T: ImageProto2, repeated: true },
      { no: 7, name: "conversation_history", kind: "message", T: ConversationMessage, repeated: true },
      { no: 8, name: "documentation_identifiers", kind: "scalar", T: 9, repeated: true },
      { no: 9, name: "use_web", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "external_links", kind: "message", T: ComposerExternalLink, repeated: true },
      { no: 11, name: "blob_data_per_message", kind: "message", T: BlobDataPerMessage, repeated: true }
    ]);
    HeadlessAgenticComposerPrompt_FileSelection = class _HeadlessAgenticComposerPrompt_FileSelection extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerPrompt_FileSelection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerPrompt_FileSelection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerPrompt_FileSelection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerPrompt_FileSelection, a, b2);
      }
    };
    HeadlessAgenticComposerPrompt_FileSelection.runtime = proto3;
    HeadlessAgenticComposerPrompt_FileSelection.typeName = "aiserver.v1.HeadlessAgenticComposerPrompt.FileSelection";
    HeadlessAgenticComposerPrompt_FileSelection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    HeadlessAgenticComposerPrompt_FileAttachment = class _HeadlessAgenticComposerPrompt_FileAttachment extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.contents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerPrompt_FileAttachment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerPrompt_FileAttachment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerPrompt_FileAttachment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerPrompt_FileAttachment, a, b2);
      }
    };
    HeadlessAgenticComposerPrompt_FileAttachment.runtime = proto3;
    HeadlessAgenticComposerPrompt_FileAttachment.typeName = "aiserver.v1.HeadlessAgenticComposerPrompt.FileAttachment";
    HeadlessAgenticComposerPrompt_FileAttachment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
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
      }
    ]);
    HeadlessAgenticComposerConfig = class _HeadlessAgenticComposerConfig extends Message {
      constructor(data) {
        super();
        this.chatModelName = "";
        this.autoCommit = false;
        this.isBackground = false;
        this.additionalModelDetails = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _HeadlessAgenticComposerConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _HeadlessAgenticComposerConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _HeadlessAgenticComposerConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_HeadlessAgenticComposerConfig, a, b2);
      }
    };
    HeadlessAgenticComposerConfig.runtime = proto3;
    HeadlessAgenticComposerConfig.typeName = "aiserver.v1.HeadlessAgenticComposerConfig";
    HeadlessAgenticComposerConfig.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "chat_model_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "chat_model_details", kind: "message", T: ModelDetails },
      {
        no: 4,
        name: "auto_commit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "is_background",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 7, name: "auto_create_pr", kind: "scalar", T: 8, opt: true },
      { no: 8, name: "background_agent_source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), opt: true },
      { no: 9, name: "open_as_cursor_github_app", kind: "scalar", T: 8, opt: true },
      { no: 10, name: "skip_reviewer_request", kind: "scalar", T: 8, opt: true },
      { no: 11, name: "enable_cloud_testing", kind: "scalar", T: 8, opt: true },
      { no: 12, name: "enable_setup_vm_environment_tool", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "additional_model_details", kind: "message", T: ModelDetails, repeated: true },
      { no: 14, name: "should_synthesize", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "show_onboarding_setup_note_for_manual_testing", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "requested_model", kind: "message", T: RequestedModel, opt: true },
      { no: 17, name: "cloud_subagent_parent", kind: "message", T: CloudSubagentParentReference, opt: true },
      { no: 18, name: "enable_computer_use", kind: "scalar", T: 8, opt: true },
      { no: 19, name: "is_slack_v2", kind: "scalar", T: 8, opt: true },
      { no: 25, name: "is_slack_v1_5", kind: "scalar", T: 8, opt: true },
      { no: 20, name: "named_agent_id", kind: "scalar", T: 9, opt: true },
      { no: 21, name: "named_agent_session_key", kind: "scalar", T: 9, opt: true },
      { no: 22, name: "named_agent_session_kind", kind: "scalar", T: 9, opt: true },
      { no: 23, name: "initiating_client_version", kind: "scalar", T: 9, opt: true },
      { no: 24, name: "initiating_client_commit", kind: "scalar", T: 9, opt: true },
      { no: 26, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true },
      { no: 27, name: "disable_computer_use_reflect", kind: "scalar", T: 8, opt: true },
      { no: 28, name: "disable_pr_management_tool", kind: "scalar", T: 8, opt: true },
      { no: 29, name: "supports_managed_review_agents", kind: "scalar", T: 8, opt: true }
    ]);
    GetBackgroundComposerStatusRequest = class _GetBackgroundComposerStatusRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerStatusRequest, a, b2);
      }
    };
    GetBackgroundComposerStatusRequest.runtime = proto3;
    GetBackgroundComposerStatusRequest.typeName = "aiserver.v1.GetBackgroundComposerStatusRequest";
    GetBackgroundComposerStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerStatusResponse = class _GetBackgroundComposerStatusResponse extends Message {
      constructor(data) {
        super();
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.isUnread = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerStatusResponse, a, b2);
      }
    };
    GetBackgroundComposerStatusResponse.runtime = proto3;
    GetBackgroundComposerStatusResponse.typeName = "aiserver.v1.GetBackgroundComposerStatusResponse";
    GetBackgroundComposerStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(BackgroundComposerStatus) },
      {
        no: 2,
        name: "is_unread",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AddAsyncFollowupBackgroundComposerRequest = class _AddAsyncFollowupBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.followup = "";
        this.richFollowup = "";
        this.synchronous = false;
        this.requestedAdditionalStoreIds = [];
        this.runEnvVars = {};
        this.storeMounts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddAsyncFollowupBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddAsyncFollowupBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddAsyncFollowupBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddAsyncFollowupBackgroundComposerRequest, a, b2);
      }
    };
    AddAsyncFollowupBackgroundComposerRequest.runtime = proto3;
    AddAsyncFollowupBackgroundComposerRequest.typeName = "aiserver.v1.AddAsyncFollowupBackgroundComposerRequest";
    AddAsyncFollowupBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "rich_followup",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "synchronous",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "followup_message", kind: "message", T: ConversationMessage },
      { no: 6, name: "model_details", kind: "message", T: ModelDetails, opt: true },
      { no: 15, name: "requested_model", kind: "message", T: RequestedModel, opt: true },
      { no: 7, name: "followup_source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), opt: true },
      { no: 8, name: "continue_rebase", kind: "scalar", T: 8, opt: true },
      { no: 9, name: "plan_followup_type", kind: "enum", T: proto3.getEnumType(PlanFollowupType), opt: true },
      { no: 10, name: "followup_conversation_action", kind: "message", T: ConversationAction, opt: true },
      { no: 11, name: "followup_id", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "time_budget_ms", kind: "scalar", T: 3, opt: true },
      { no: 13, name: "time_budget_seconds", kind: "scalar", T: 3, opt: true },
      { no: 14, name: "followup_system_reminder", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "mcp_config_json", kind: "scalar", T: 9, opt: true },
      { no: 17, name: "requested_additional_store_ids", kind: "scalar", T: 9, repeated: true },
      { no: 18, name: "run_env_vars", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      { no: 19, name: "store_mounts", kind: "message", T: AgentStoreMount, repeated: true },
      { no: 20, name: "resubmit_from_message_id", kind: "scalar", T: 9, opt: true },
      { no: 21, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true },
      { no: 22, name: "coalescing_key", kind: "scalar", T: 9, opt: true }
    ]);
    AddAsyncFollowupBackgroundComposerResponse = class _AddAsyncFollowupBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddAsyncFollowupBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddAsyncFollowupBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddAsyncFollowupBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddAsyncFollowupBackgroundComposerResponse, a, b2);
      }
    };
    AddAsyncFollowupBackgroundComposerResponse.runtime = proto3;
    AddAsyncFollowupBackgroundComposerResponse.typeName = "aiserver.v1.AddAsyncFollowupBackgroundComposerResponse";
    AddAsyncFollowupBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InjectBackgroundComposerContextRequest = class _InjectBackgroundComposerContextRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.promoteFollowupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InjectBackgroundComposerContextRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InjectBackgroundComposerContextRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InjectBackgroundComposerContextRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InjectBackgroundComposerContextRequest, a, b2);
      }
    };
    InjectBackgroundComposerContextRequest.runtime = proto3;
    InjectBackgroundComposerContextRequest.typeName = "aiserver.v1.InjectBackgroundComposerContextRequest";
    InjectBackgroundComposerContextRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "inject_context_action", kind: "message", T: InjectContextAction },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 4, name: "followup_message", kind: "message", T: ConversationMessage },
      {
        no: 5,
        name: "promote_followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    InjectBackgroundComposerContextResponse = class _InjectBackgroundComposerContextResponse extends Message {
      constructor(data) {
        super();
        this.outcome = InjectBackgroundComposerContextResponse_Outcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _InjectBackgroundComposerContextResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _InjectBackgroundComposerContextResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _InjectBackgroundComposerContextResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_InjectBackgroundComposerContextResponse, a, b2);
      }
    };
    InjectBackgroundComposerContextResponse.runtime = proto3;
    InjectBackgroundComposerContextResponse.typeName = "aiserver.v1.InjectBackgroundComposerContextResponse";
    InjectBackgroundComposerContextResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "outcome", kind: "enum", T: proto3.getEnumType(InjectBackgroundComposerContextResponse_Outcome) }
    ]);
    (function(InjectBackgroundComposerContextResponse_Outcome2) {
      InjectBackgroundComposerContextResponse_Outcome2[InjectBackgroundComposerContextResponse_Outcome2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      InjectBackgroundComposerContextResponse_Outcome2[InjectBackgroundComposerContextResponse_Outcome2["QUEUED"] = 1] = "QUEUED";
      InjectBackgroundComposerContextResponse_Outcome2[InjectBackgroundComposerContextResponse_Outcome2["QUEUED_FOR_NEXT_TURN"] = 2] = "QUEUED_FOR_NEXT_TURN";
      InjectBackgroundComposerContextResponse_Outcome2[InjectBackgroundComposerContextResponse_Outcome2["REJECTED"] = 3] = "REJECTED";
    })(InjectBackgroundComposerContextResponse_Outcome || (InjectBackgroundComposerContextResponse_Outcome = {}));
    proto3.util.setEnumType(InjectBackgroundComposerContextResponse_Outcome, "aiserver.v1.InjectBackgroundComposerContextResponse.Outcome", [
      { no: 0, name: "OUTCOME_UNSPECIFIED" },
      { no: 1, name: "OUTCOME_QUEUED" },
      { no: 2, name: "OUTCOME_QUEUED_FOR_NEXT_TURN" },
      { no: 3, name: "OUTCOME_REJECTED" }
    ]);
    SubmitInteractionResponseBackgroundComposerRequest = class _SubmitInteractionResponseBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SubmitInteractionResponseBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SubmitInteractionResponseBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SubmitInteractionResponseBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitInteractionResponseBackgroundComposerRequest, a, b2);
      }
    };
    SubmitInteractionResponseBackgroundComposerRequest.runtime = proto3;
    SubmitInteractionResponseBackgroundComposerRequest.typeName = "aiserver.v1.SubmitInteractionResponseBackgroundComposerRequest";
    SubmitInteractionResponseBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "interaction_response", kind: "message", T: InteractionResponse },
      { no: 3, name: "ask_question_tool_call_id", kind: "scalar", T: 9, opt: true }
    ]);
    SubmitInteractionResponseBackgroundComposerResponse = class _SubmitInteractionResponseBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.resolutionOutcome = SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SubmitInteractionResponseBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SubmitInteractionResponseBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SubmitInteractionResponseBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitInteractionResponseBackgroundComposerResponse, a, b2);
      }
    };
    SubmitInteractionResponseBackgroundComposerResponse.runtime = proto3;
    SubmitInteractionResponseBackgroundComposerResponse.typeName = "aiserver.v1.SubmitInteractionResponseBackgroundComposerResponse";
    SubmitInteractionResponseBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "resolution_outcome", kind: "enum", T: proto3.getEnumType(SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome) }
    ]);
    (function(SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2) {
      SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2[SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2[SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2["SIGNAL_ENQUEUED"] = 1] = "SIGNAL_ENQUEUED";
      SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2[SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2["NOT_PAUSED"] = 2] = "NOT_PAUSED";
      SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2[SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome2["QUERY_ID_SIGNAL_ENQUEUED"] = 3] = "QUERY_ID_SIGNAL_ENQUEUED";
    })(SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome || (SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome = {}));
    proto3.util.setEnumType(SubmitInteractionResponseBackgroundComposerResponse_ResolutionOutcome, "aiserver.v1.SubmitInteractionResponseBackgroundComposerResponse.ResolutionOutcome", [
      { no: 0, name: "RESOLUTION_OUTCOME_UNSPECIFIED" },
      { no: 1, name: "RESOLUTION_OUTCOME_SIGNAL_ENQUEUED" },
      { no: 2, name: "RESOLUTION_OUTCOME_NOT_PAUSED" },
      { no: 3, name: "RESOLUTION_OUTCOME_QUERY_ID_SIGNAL_ENQUEUED" }
    ]);
    ListPendingFollowupsRequest = class _ListPendingFollowupsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPendingFollowupsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPendingFollowupsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPendingFollowupsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingFollowupsRequest, a, b2);
      }
    };
    ListPendingFollowupsRequest.runtime = proto3;
    ListPendingFollowupsRequest.typeName = "aiserver.v1.ListPendingFollowupsRequest";
    ListPendingFollowupsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PendingFollowup = class _PendingFollowup extends Message {
      constructor(data) {
        super();
        this.followupId = "";
        this.text = "";
        this.richText = "";
        this.createdAtMs = protoInt64.zero;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.cursorCommands = [];
        this.cursorCommandsExplicitlySet = false;
        this.pastChats = [];
        this.pastChatsExplicitlySet = false;
        this.blobData = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PendingFollowup().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PendingFollowup().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PendingFollowup().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingFollowup, a, b2);
      }
    };
    PendingFollowup.runtime = proto3;
    PendingFollowup.typeName = "aiserver.v1.PendingFollowup";
    PendingFollowup.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "followup_id",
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
        name: "rich_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 6, name: "cursor_commands", kind: "message", T: SelectedCursorCommand, repeated: true },
      {
        no: 7,
        name: "cursor_commands_explicitly_set",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 8, name: "past_chats", kind: "message", T: SelectedPastChat, repeated: true },
      {
        no: 9,
        name: "past_chats_explicitly_set",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "conversation_action", kind: "message", T: ConversationAction, opt: true },
      { no: 11, name: "blob_data", kind: "message", T: BlobData, repeated: true },
      { no: 12, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true }
    ]);
    ListPendingFollowupsResponse = class _ListPendingFollowupsResponse extends Message {
      constructor(data) {
        super();
        this.pendingFollowups = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPendingFollowupsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPendingFollowupsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPendingFollowupsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingFollowupsResponse, a, b2);
      }
    };
    ListPendingFollowupsResponse.runtime = proto3;
    ListPendingFollowupsResponse.typeName = "aiserver.v1.ListPendingFollowupsResponse";
    ListPendingFollowupsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pending_followups", kind: "message", T: PendingFollowup, repeated: true }
    ]);
    UpdatePendingFollowupRequest = class _UpdatePendingFollowupRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdatePendingFollowupRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdatePendingFollowupRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdatePendingFollowupRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePendingFollowupRequest, a, b2);
      }
    };
    UpdatePendingFollowupRequest.runtime = proto3;
    UpdatePendingFollowupRequest.typeName = "aiserver.v1.UpdatePendingFollowupRequest";
    UpdatePendingFollowupRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "updated_message", kind: "message", T: ConversationMessage }
    ]);
    UpdatePendingFollowupResponse = class _UpdatePendingFollowupResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdatePendingFollowupResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdatePendingFollowupResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdatePendingFollowupResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePendingFollowupResponse, a, b2);
      }
    };
    UpdatePendingFollowupResponse.runtime = proto3;
    UpdatePendingFollowupResponse.typeName = "aiserver.v1.UpdatePendingFollowupResponse";
    UpdatePendingFollowupResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeletePendingFollowupRequest = class _DeletePendingFollowupRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePendingFollowupRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePendingFollowupRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePendingFollowupRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePendingFollowupRequest, a, b2);
      }
    };
    DeletePendingFollowupRequest.runtime = proto3;
    DeletePendingFollowupRequest.typeName = "aiserver.v1.DeletePendingFollowupRequest";
    DeletePendingFollowupRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DeletePendingFollowupResponse = class _DeletePendingFollowupResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePendingFollowupResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePendingFollowupResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePendingFollowupResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePendingFollowupResponse, a, b2);
      }
    };
    DeletePendingFollowupResponse.runtime = proto3;
    DeletePendingFollowupResponse.typeName = "aiserver.v1.DeletePendingFollowupResponse";
    DeletePendingFollowupResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReorderPendingFollowupRequest = class _ReorderPendingFollowupRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        this.targetFollowupId = "";
        this.insertAfter = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReorderPendingFollowupRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReorderPendingFollowupRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReorderPendingFollowupRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReorderPendingFollowupRequest, a, b2);
      }
    };
    ReorderPendingFollowupRequest.runtime = proto3;
    ReorderPendingFollowupRequest.typeName = "aiserver.v1.ReorderPendingFollowupRequest";
    ReorderPendingFollowupRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "target_followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "insert_after",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ReorderPendingFollowupResponse = class _ReorderPendingFollowupResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReorderPendingFollowupResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReorderPendingFollowupResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReorderPendingFollowupResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReorderPendingFollowupResponse, a, b2);
      }
    };
    ReorderPendingFollowupResponse.runtime = proto3;
    ReorderPendingFollowupResponse.typeName = "aiserver.v1.ReorderPendingFollowupResponse";
    ReorderPendingFollowupResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SubmitPendingFollowupNowRequest = class _SubmitPendingFollowupNowRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SubmitPendingFollowupNowRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SubmitPendingFollowupNowRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SubmitPendingFollowupNowRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitPendingFollowupNowRequest, a, b2);
      }
    };
    SubmitPendingFollowupNowRequest.runtime = proto3;
    SubmitPendingFollowupNowRequest.typeName = "aiserver.v1.SubmitPendingFollowupNowRequest";
    SubmitPendingFollowupNowRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SubmitPendingFollowupNowResponse = class _SubmitPendingFollowupNowResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SubmitPendingFollowupNowResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SubmitPendingFollowupNowResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SubmitPendingFollowupNowResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubmitPendingFollowupNowResponse, a, b2);
      }
    };
    SubmitPendingFollowupNowResponse.runtime = proto3;
    SubmitPendingFollowupNowResponse.typeName = "aiserver.v1.SubmitPendingFollowupNowResponse";
    SubmitPendingFollowupNowResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MarkFollowupEditingRequest = class _MarkFollowupEditingRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.followupId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkFollowupEditingRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkFollowupEditingRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkFollowupEditingRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkFollowupEditingRequest, a, b2);
      }
    };
    MarkFollowupEditingRequest.runtime = proto3;
    MarkFollowupEditingRequest.typeName = "aiserver.v1.MarkFollowupEditingRequest";
    MarkFollowupEditingRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "editing", kind: "scalar", T: 8, opt: true }
    ]);
    MarkFollowupEditingResponse = class _MarkFollowupEditingResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkFollowupEditingResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkFollowupEditingResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkFollowupEditingResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkFollowupEditingResponse, a, b2);
      }
    };
    MarkFollowupEditingResponse.runtime = proto3;
    MarkFollowupEditingResponse.typeName = "aiserver.v1.MarkFollowupEditingResponse";
    MarkFollowupEditingResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartSlackStreamingForFollowupRequest = class _StartSlackStreamingForFollowupRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartSlackStreamingForFollowupRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartSlackStreamingForFollowupRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartSlackStreamingForFollowupRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSlackStreamingForFollowupRequest, a, b2);
      }
    };
    StartSlackStreamingForFollowupRequest.runtime = proto3;
    StartSlackStreamingForFollowupRequest.typeName = "aiserver.v1.StartSlackStreamingForFollowupRequest";
    StartSlackStreamingForFollowupRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartSlackStreamingForFollowupResponse = class _StartSlackStreamingForFollowupResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartSlackStreamingForFollowupResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartSlackStreamingForFollowupResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartSlackStreamingForFollowupResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartSlackStreamingForFollowupResponse, a, b2);
      }
    };
    StartSlackStreamingForFollowupResponse.runtime = proto3;
    StartSlackStreamingForFollowupResponse.typeName = "aiserver.v1.StartSlackStreamingForFollowupResponse";
    StartSlackStreamingForFollowupResponse.fields = proto3.util.newFieldList(() => []);
    StartGithubStreamingForFollowupRequest = class _StartGithubStreamingForFollowupRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartGithubStreamingForFollowupRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartGithubStreamingForFollowupRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartGithubStreamingForFollowupRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGithubStreamingForFollowupRequest, a, b2);
      }
    };
    StartGithubStreamingForFollowupRequest.runtime = proto3;
    StartGithubStreamingForFollowupRequest.typeName = "aiserver.v1.StartGithubStreamingForFollowupRequest";
    StartGithubStreamingForFollowupRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartGithubStreamingForFollowupResponse = class _StartGithubStreamingForFollowupResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartGithubStreamingForFollowupResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartGithubStreamingForFollowupResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartGithubStreamingForFollowupResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartGithubStreamingForFollowupResponse, a, b2);
      }
    };
    StartGithubStreamingForFollowupResponse.runtime = proto3;
    StartGithubStreamingForFollowupResponse.typeName = "aiserver.v1.StartGithubStreamingForFollowupResponse";
    StartGithubStreamingForFollowupResponse.fields = proto3.util.newFieldList(() => []);
    StartLinearStreamingForFollowupRequest = class _StartLinearStreamingForFollowupRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartLinearStreamingForFollowupRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartLinearStreamingForFollowupRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartLinearStreamingForFollowupRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartLinearStreamingForFollowupRequest, a, b2);
      }
    };
    StartLinearStreamingForFollowupRequest.runtime = proto3;
    StartLinearStreamingForFollowupRequest.typeName = "aiserver.v1.StartLinearStreamingForFollowupRequest";
    StartLinearStreamingForFollowupRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartLinearStreamingForFollowupResponse = class _StartLinearStreamingForFollowupResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartLinearStreamingForFollowupResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartLinearStreamingForFollowupResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartLinearStreamingForFollowupResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartLinearStreamingForFollowupResponse, a, b2);
      }
    };
    StartLinearStreamingForFollowupResponse.runtime = proto3;
    StartLinearStreamingForFollowupResponse.typeName = "aiserver.v1.StartLinearStreamingForFollowupResponse";
    StartLinearStreamingForFollowupResponse.fields = proto3.util.newFieldList(() => []);
    GetBackgroundComposerInfoRequest = class _GetBackgroundComposerInfoRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.includeDiff = false;
        this.doNotThrowIfSetupNotFinished = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerInfoRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerInfoRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerInfoRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerInfoRequest, a, b2);
      }
    };
    GetBackgroundComposerInfoRequest.runtime = proto3;
    GetBackgroundComposerInfoRequest.typeName = "aiserver.v1.GetBackgroundComposerInfoRequest";
    GetBackgroundComposerInfoRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "include_diff",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "do_not_throw_if_setup_not_finished",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetBackgroundComposerTimingsRequest = class _GetBackgroundComposerTimingsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerTimingsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerTimingsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerTimingsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerTimingsRequest, a, b2);
      }
    };
    GetBackgroundComposerTimingsRequest.runtime = proto3;
    GetBackgroundComposerTimingsRequest.typeName = "aiserver.v1.GetBackgroundComposerTimingsRequest";
    GetBackgroundComposerTimingsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloudAgentTimingEvent = class _CloudAgentTimingEvent extends Message {
      constructor(data) {
        super();
        this.timestampMs = 0;
        this.event = CloudAgentTimingEventType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentTimingEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentTimingEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentTimingEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentTimingEvent, a, b2);
      }
    };
    CloudAgentTimingEvent.runtime = proto3;
    CloudAgentTimingEvent.typeName = "aiserver.v1.CloudAgentTimingEvent";
    CloudAgentTimingEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "timestamp_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 2, name: "event", kind: "enum", T: proto3.getEnumType(CloudAgentTimingEventType) },
      { no: 3, name: "turn_number", kind: "scalar", T: 13, opt: true }
    ]);
    UsedEnvironmentBuildInfo = class _UsedEnvironmentBuildInfo extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UsedEnvironmentBuildInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UsedEnvironmentBuildInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UsedEnvironmentBuildInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UsedEnvironmentBuildInfo, a, b2);
      }
    };
    UsedEnvironmentBuildInfo.runtime = proto3;
    UsedEnvironmentBuildInfo.typeName = "aiserver.v1.UsedEnvironmentBuildInfo";
    UsedEnvironmentBuildInfo.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "boot_info", kind: "message", T: EnvironmentBuildBootInfo, opt: true }
    ]);
    DetailedBackgroundComposer = class _DetailedBackgroundComposer extends Message {
      constructor(data) {
        super();
        this.startingCommit = "";
        this.baseBranch = "";
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.unread = false;
        this.environmentPorts = [];
        this.videoAnnotations = [];
        this.prs = [];
        this.vmProvisionedSkills = [];
        this.labels = [];
        this.startupWarnings = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DetailedBackgroundComposer().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DetailedBackgroundComposer().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DetailedBackgroundComposer().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DetailedBackgroundComposer, a, b2);
      }
    };
    DetailedBackgroundComposer.runtime = proto3;
    DetailedBackgroundComposer.typeName = "aiserver.v1.DetailedBackgroundComposer";
    DetailedBackgroundComposer.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composer", kind: "message", T: BackgroundComposer },
      {
        no: 2,
        name: "starting_commit",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "prompt", kind: "message", T: HeadlessAgenticComposerPrompt },
      { no: 5, name: "status", kind: "enum", T: proto3.getEnumType(BackgroundComposerStatus) },
      { no: 6, name: "diff_since_start", kind: "message", T: GitDiff },
      { no: 7, name: "start_error", kind: "message", T: ErrorDetails },
      { no: 8, name: "model_details", kind: "message", T: ModelDetails },
      {
        no: 9,
        name: "unread",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "environment_ports", kind: "message", T: EnvironmentPort, repeated: true },
      { no: 12, name: "auto_create_pr", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "open_as_cursor_github_app", kind: "scalar", T: 8, opt: true },
      { no: 14, name: "skip_reviewer_request", kind: "scalar", T: 8, opt: true },
      { no: 15, name: "local_state_branch", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "permanent_error", kind: "message", T: ErrorDetails, opt: true },
      { no: 18, name: "video_annotations", kind: "message", T: VideoAnnotationEntry, repeated: true },
      { no: 19, name: "auto_branch", kind: "scalar", T: 8, opt: true },
      { no: 20, name: "prs", kind: "message", T: BackgroundComposerPr, repeated: true },
      { no: 21, name: "vm_provisioned_skills", kind: "message", T: VmProvisionedSkill, repeated: true },
      { no: 22, name: "original_conversation_action", kind: "message", T: ConversationAction, opt: true },
      { no: 23, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 24, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 25, name: "use_private_worker", kind: "scalar", T: 8, opt: true },
      { no: 26, name: "labels", kind: "message", T: PrivateWorkerLabel, repeated: true },
      { no: 27, name: "used_environment_version", kind: "message", T: EnvironmentVersionSummary, opt: true },
      { no: 28, name: "requested_model", kind: "message", T: RequestedModel, opt: true },
      { no: 29, name: "cloud_subagent_parent", kind: "message", T: CloudSubagentParentReference, opt: true },
      { no: 30, name: "startup_warnings", kind: "message", T: CloudAgentStartupWarning, repeated: true },
      { no: 31, name: "used_environment_build", kind: "message", T: UsedEnvironmentBuildInfo, opt: true },
      { no: 34, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true }
    ]);
    VmProvisionedSkill = class _VmProvisionedSkill extends Message {
      constructor(data) {
        super();
        this.skillId = "";
        this.description = "";
        this.environments = [];
        this.disabledEnvironments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VmProvisionedSkill().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VmProvisionedSkill().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VmProvisionedSkill().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VmProvisionedSkill, a, b2);
      }
    };
    VmProvisionedSkill.runtime = proto3;
    VmProvisionedSkill.typeName = "aiserver.v1.VmProvisionedSkill";
    VmProvisionedSkill.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "skill_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "environments", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "disabled_environments", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "custom_mode", kind: "message", T: CustomModeDescriptor, opt: true },
      { no: 6, name: "display_name", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "icon", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "color", kind: "scalar", T: 9, opt: true }
    ]);
    VmProvisionedCommand = class _VmProvisionedCommand extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VmProvisionedCommand().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VmProvisionedCommand().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VmProvisionedCommand().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VmProvisionedCommand, a, b2);
      }
    };
    VmProvisionedCommand.runtime = proto3;
    VmProvisionedCommand.typeName = "aiserver.v1.VmProvisionedCommand";
    VmProvisionedCommand.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BackgroundComposerPr = class _BackgroundComposerPr extends Message {
      constructor(data) {
        super();
        this.branchName = "";
        this.baseBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerPr().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerPr().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerPr().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerPr, a, b2);
      }
    };
    BackgroundComposerPr.runtime = proto3;
    BackgroundComposerPr.typeName = "aiserver.v1.BackgroundComposerPr";
    BackgroundComposerPr.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "scm_repo_node_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "pull_number", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "pr_status", kind: "enum", T: proto3.getEnumType(PRStatus), opt: true },
      { no: 6, name: "pr_url", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "scm_provider", kind: "scalar", T: 9, opt: true }
    ]);
    VideoTimestamp = class _VideoTimestamp extends Message {
      constructor(data) {
        super();
        this.minutes = 0;
        this.seconds = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VideoTimestamp().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VideoTimestamp().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VideoTimestamp().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoTimestamp, a, b2);
      }
    };
    VideoTimestamp.runtime = proto3;
    VideoTimestamp.typeName = "aiserver.v1.VideoTimestamp";
    VideoTimestamp.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "minutes",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "seconds",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    VideoChapter = class _VideoChapter extends Message {
      constructor(data) {
        super();
        this.label = "";
        this.shouldHide = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VideoChapter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VideoChapter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VideoChapter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoChapter, a, b2);
      }
    };
    VideoChapter.runtime = proto3;
    VideoChapter.typeName = "aiserver.v1.VideoChapter";
    VideoChapter.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "start_time", kind: "message", T: VideoTimestamp },
      {
        no: 3,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "should_hide",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    VideoAnnotation = class _VideoAnnotation extends Message {
      constructor(data) {
        super();
        this.labeledChapters = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VideoAnnotation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VideoAnnotation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VideoAnnotation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoAnnotation, a, b2);
      }
    };
    VideoAnnotation.runtime = proto3;
    VideoAnnotation.typeName = "aiserver.v1.VideoAnnotation";
    VideoAnnotation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "labeled_chapters", kind: "message", T: VideoChapter, repeated: true },
      { no: 2, name: "thumbnail_timestamp", kind: "message", T: VideoTimestamp },
      { no: 3, name: "trim_start_seconds", kind: "scalar", T: 1, opt: true },
      { no: 4, name: "trim_end_seconds", kind: "scalar", T: 1, opt: true }
    ]);
    VideoAnnotationEntry = class _VideoAnnotationEntry extends Message {
      constructor(data) {
        super();
        this.artifactPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VideoAnnotationEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VideoAnnotationEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VideoAnnotationEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoAnnotationEntry, a, b2);
      }
    };
    VideoAnnotationEntry.runtime = proto3;
    VideoAnnotationEntry.typeName = "aiserver.v1.VideoAnnotationEntry";
    VideoAnnotationEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "artifact_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "annotation", kind: "message", T: VideoAnnotation }
    ]);
    GetBackgroundComposerInfoResponse = class _GetBackgroundComposerInfoResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerInfoResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerInfoResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerInfoResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerInfoResponse, a, b2);
      }
    };
    GetBackgroundComposerInfoResponse.runtime = proto3;
    GetBackgroundComposerInfoResponse.typeName = "aiserver.v1.GetBackgroundComposerInfoResponse";
    GetBackgroundComposerInfoResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composer", kind: "message", T: DetailedBackgroundComposer }
    ]);
    GetBackgroundComposerTimingsResponse = class _GetBackgroundComposerTimingsResponse extends Message {
      constructor(data) {
        super();
        this.events = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerTimingsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerTimingsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerTimingsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerTimingsResponse, a, b2);
      }
    };
    GetBackgroundComposerTimingsResponse.runtime = proto3;
    GetBackgroundComposerTimingsResponse.typeName = "aiserver.v1.GetBackgroundComposerTimingsResponse";
    GetBackgroundComposerTimingsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "events", kind: "message", T: CloudAgentTimingEvent, repeated: true }
    ]);
    GetBackgroundComposerRepositoryInfoRequest = class _GetBackgroundComposerRepositoryInfoRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerRepositoryInfoRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerRepositoryInfoRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerRepositoryInfoRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerRepositoryInfoRequest, a, b2);
      }
    };
    GetBackgroundComposerRepositoryInfoRequest.runtime = proto3;
    GetBackgroundComposerRepositoryInfoRequest.typeName = "aiserver.v1.GetBackgroundComposerRepositoryInfoRequest";
    GetBackgroundComposerRepositoryInfoRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerRepositoryInfoResponse = class _GetBackgroundComposerRepositoryInfoResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerRepositoryInfoResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerRepositoryInfoResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerRepositoryInfoResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerRepositoryInfoResponse, a, b2);
      }
    };
    GetBackgroundComposerRepositoryInfoResponse.runtime = proto3;
    GetBackgroundComposerRepositoryInfoResponse.typeName = "aiserver.v1.GetBackgroundComposerRepositoryInfoResponse";
    GetBackgroundComposerRepositoryInfoResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repository_info", kind: "message", T: RepositoryInfo },
      { no: 2, name: "path_encryption_key", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "query_only_repo_access", kind: "message", T: QueryOnlyRepoAccess }
    ]);
    GetMachineRequest = class _GetMachineRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetMachineRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetMachineRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetMachineRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMachineRequest, a, b2);
      }
    };
    GetMachineRequest.runtime = proto3;
    GetMachineRequest.typeName = "aiserver.v1.GetMachineRequest";
    GetMachineRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PodReference = class _PodReference extends Message {
      constructor(data) {
        super();
        this.podId = "";
        this.tenantId = "";
        this.networkToken = "";
        this.cluster = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PodReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PodReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PodReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PodReference, a, b2);
      }
    };
    PodReference.runtime = proto3;
    PodReference.typeName = "aiserver.v1.PodReference";
    PodReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pod_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tenant_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "network_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "cluster",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "exec_daemon_auth_token", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "pty_auth_token", kind: "scalar", T: 9, opt: true }
    ]);
    WorkerReference = class _WorkerReference extends Message {
      constructor(data) {
        super();
        this.workerId = "";
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorkerReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorkerReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorkerReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerReference, a, b2);
      }
    };
    WorkerReference.runtime = proto3;
    WorkerReference.typeName = "aiserver.v1.WorkerReference";
    WorkerReference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MachineReference = class _MachineReference extends Message {
      constructor(data) {
        super();
        this.reference = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MachineReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MachineReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MachineReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MachineReference, a, b2);
      }
    };
    MachineReference.runtime = proto3;
    MachineReference.typeName = "aiserver.v1.MachineReference";
    MachineReference.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pod", kind: "message", T: PodReference, oneof: "reference" },
      { no: 2, name: "worker", kind: "message", T: WorkerReference, oneof: "reference" }
    ]);
    GetMachineResponse = class _GetMachineResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetMachineResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetMachineResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetMachineResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetMachineResponse, a, b2);
      }
    };
    GetMachineResponse.runtime = proto3;
    GetMachineResponse.typeName = "aiserver.v1.GetMachineResponse";
    GetMachineResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "machine", kind: "message", T: MachineReference }
    ]);
    ListWorkspaceFilesRequest = class _ListWorkspaceFilesRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListWorkspaceFilesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListWorkspaceFilesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListWorkspaceFilesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListWorkspaceFilesRequest, a, b2);
      }
    };
    ListWorkspaceFilesRequest.runtime = proto3;
    ListWorkspaceFilesRequest.typeName = "aiserver.v1.ListWorkspaceFilesRequest";
    ListWorkspaceFilesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListWorkspaceFilesResponse = class _ListWorkspaceFilesResponse extends Message {
      constructor(data) {
        super();
        this.relativePaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListWorkspaceFilesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListWorkspaceFilesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListWorkspaceFilesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListWorkspaceFilesResponse, a, b2);
      }
    };
    ListWorkspaceFilesResponse.runtime = proto3;
    ListWorkspaceFilesResponse.typeName = "aiserver.v1.ListWorkspaceFilesResponse";
    ListWorkspaceFilesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "relative_paths", kind: "scalar", T: 9, repeated: true }
    ]);
    GetGithubAccessTokenForReposRequest = class _GetGithubAccessTokenForReposRequest extends Message {
      constructor(data) {
        super();
        this.mandatoryRepoUrls = [];
        this.optionalRepoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetGithubAccessTokenForReposRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetGithubAccessTokenForReposRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetGithubAccessTokenForReposRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubAccessTokenForReposRequest, a, b2);
      }
    };
    GetGithubAccessTokenForReposRequest.runtime = proto3;
    GetGithubAccessTokenForReposRequest.typeName = "aiserver.v1.GetGithubAccessTokenForReposRequest";
    GetGithubAccessTokenForReposRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "mandatory_repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "optional_repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "skip_cache", kind: "scalar", T: 8, opt: true }
    ]);
    GetGithubAccessTokenForReposResponse = class _GetGithubAccessTokenForReposResponse extends Message {
      constructor(data) {
        super();
        this.repoUrlStatuses = [];
        this.errorType = GithubAccessErrorType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetGithubAccessTokenForReposResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetGithubAccessTokenForReposResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetGithubAccessTokenForReposResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubAccessTokenForReposResponse, a, b2);
      }
    };
    GetGithubAccessTokenForReposResponse.runtime = proto3;
    GetGithubAccessTokenForReposResponse.typeName = "aiserver.v1.GetGithubAccessTokenForReposResponse";
    GetGithubAccessTokenForReposResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "has_access", kind: "scalar", T: 8, opt: true },
      { no: 2, name: "error", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "repo_url_statuses", kind: "message", T: GetGithubAccessTokenForReposResponse_Status, repeated: true },
      { no: 4, name: "error_type", kind: "enum", T: proto3.getEnumType(GithubAccessErrorType) },
      { no: 5, name: "github_redirect_url", kind: "scalar", T: 9, opt: true }
    ]);
    GetGithubAccessTokenForReposResponse_Status = class _GetGithubAccessTokenForReposResponse_Status extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.hasAccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetGithubAccessTokenForReposResponse_Status().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetGithubAccessTokenForReposResponse_Status().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetGithubAccessTokenForReposResponse_Status().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetGithubAccessTokenForReposResponse_Status, a, b2);
      }
    };
    GetGithubAccessTokenForReposResponse_Status.runtime = proto3;
    GetGithubAccessTokenForReposResponse_Status.typeName = "aiserver.v1.GetGithubAccessTokenForReposResponse.Status";
    GetGithubAccessTokenForReposResponse_Status.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "has_access",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    MakeGithubRequestRequest = class _MakeGithubRequestRequest extends Message {
      constructor(data) {
        super();
        this.method = "";
        this.path = "";
        this.githubUserToken = "";
        this.caller = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MakeGithubRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MakeGithubRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MakeGithubRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakeGithubRequestRequest, a, b2);
      }
    };
    MakeGithubRequestRequest.runtime = proto3;
    MakeGithubRequestRequest.typeName = "aiserver.v1.MakeGithubRequestRequest";
    MakeGithubRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "method",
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
      { no: 3, name: "body_json", kind: "scalar", T: 9, opt: true },
      {
        no: 4,
        name: "github_user_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "caller",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "host", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "path_template", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "accept_header", kind: "scalar", T: 9, opt: true }
    ]);
    MakeGithubRequestResponse = class _MakeGithubRequestResponse extends Message {
      constructor(data) {
        super();
        this.status = 0;
        this.statusText = "";
        this.headers = {};
        this.body = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MakeGithubRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MakeGithubRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MakeGithubRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MakeGithubRequestResponse, a, b2);
      }
    };
    MakeGithubRequestResponse.runtime = proto3;
    MakeGithubRequestResponse.typeName = "aiserver.v1.MakeGithubRequestResponse";
    MakeGithubRequestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "status",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "status_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "headers", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      {
        no: 3,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerConversationRequest = class _GetBackgroundComposerConversationRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerConversationRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerConversationRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerConversationRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerConversationRequest, a, b2);
      }
    };
    GetBackgroundComposerConversationRequest.runtime = proto3;
    GetBackgroundComposerConversationRequest.typeName = "aiserver.v1.GetBackgroundComposerConversationRequest";
    GetBackgroundComposerConversationRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerConversationResponse = class _GetBackgroundComposerConversationResponse extends Message {
      constructor(data) {
        super();
        this.conversation = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerConversationResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerConversationResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerConversationResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerConversationResponse, a, b2);
      }
    };
    GetBackgroundComposerConversationResponse.runtime = proto3;
    GetBackgroundComposerConversationResponse.typeName = "aiserver.v1.GetBackgroundComposerConversationResponse";
    GetBackgroundComposerConversationResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation", kind: "message", T: ConversationMessage, repeated: true }
    ]);
    GetBackgroundComposerPullRequestRequest = class _GetBackgroundComposerPullRequestRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerPullRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerPullRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerPullRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPullRequestRequest, a, b2);
      }
    };
    GetBackgroundComposerPullRequestRequest.runtime = proto3;
    GetBackgroundComposerPullRequestRequest.typeName = "aiserver.v1.GetBackgroundComposerPullRequestRequest";
    GetBackgroundComposerPullRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerPullRequestResponse = class _GetBackgroundComposerPullRequestResponse extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerPullRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerPullRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerPullRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPullRequestResponse, a, b2);
      }
    };
    GetBackgroundComposerPullRequestResponse.runtime = proto3;
    GetBackgroundComposerPullRequestResponse.typeName = "aiserver.v1.GetBackgroundComposerPullRequestResponse";
    GetBackgroundComposerPullRequestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CommitBackgroundComposerRequest = class _CommitBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.commitMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CommitBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CommitBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CommitBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitBackgroundComposerRequest, a, b2);
      }
    };
    CommitBackgroundComposerRequest.runtime = proto3;
    CommitBackgroundComposerRequest.typeName = "aiserver.v1.CommitBackgroundComposerRequest";
    CommitBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "commit_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CommitBackgroundComposerResponse = class _CommitBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.commitHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CommitBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CommitBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CommitBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CommitBackgroundComposerResponse, a, b2);
      }
    };
    CommitBackgroundComposerResponse.runtime = proto3;
    CommitBackgroundComposerResponse.typeName = "aiserver.v1.CommitBackgroundComposerResponse";
    CommitBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "commit_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LiveEgressReapplyResult = class _LiveEgressReapplyResult extends Message {
      constructor(data) {
        super();
        this.outcome = LiveEgressReapplyResult_Outcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LiveEgressReapplyResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LiveEgressReapplyResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LiveEgressReapplyResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LiveEgressReapplyResult, a, b2);
      }
    };
    LiveEgressReapplyResult.runtime = proto3;
    LiveEgressReapplyResult.typeName = "aiserver.v1.LiveEgressReapplyResult";
    LiveEgressReapplyResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "outcome", kind: "enum", T: proto3.getEnumType(LiveEgressReapplyResult_Outcome) }
    ]);
    (function(LiveEgressReapplyResult_Outcome2) {
      LiveEgressReapplyResult_Outcome2[LiveEgressReapplyResult_Outcome2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      LiveEgressReapplyResult_Outcome2[LiveEgressReapplyResult_Outcome2["APPLIED"] = 1] = "APPLIED";
      LiveEgressReapplyResult_Outcome2[LiveEgressReapplyResult_Outcome2["NOT_APPLICABLE"] = 2] = "NOT_APPLICABLE";
      LiveEgressReapplyResult_Outcome2[LiveEgressReapplyResult_Outcome2["STORED_NOT_APPLIED"] = 3] = "STORED_NOT_APPLIED";
      LiveEgressReapplyResult_Outcome2[LiveEgressReapplyResult_Outcome2["FAILED"] = 4] = "FAILED";
    })(LiveEgressReapplyResult_Outcome || (LiveEgressReapplyResult_Outcome = {}));
    proto3.util.setEnumType(LiveEgressReapplyResult_Outcome, "aiserver.v1.LiveEgressReapplyResult.Outcome", [
      { no: 0, name: "OUTCOME_UNSPECIFIED" },
      { no: 1, name: "OUTCOME_APPLIED" },
      { no: 2, name: "OUTCOME_NOT_APPLICABLE" },
      { no: 3, name: "OUTCOME_STORED_NOT_APPLIED" },
      { no: 4, name: "OUTCOME_FAILED" }
    ]);
    SetPersonalEnvironmentJsonRequest = class _SetPersonalEnvironmentJsonRequest extends Message {
      constructor(data) {
        super();
        this.environmentJson = "";
        this.repoUrl = "";
        this.writeSource = EnvironmentWriteSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetPersonalEnvironmentJsonRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetPersonalEnvironmentJsonRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetPersonalEnvironmentJsonRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPersonalEnvironmentJsonRequest, a, b2);
      }
    };
    SetPersonalEnvironmentJsonRequest.runtime = proto3;
    SetPersonalEnvironmentJsonRequest.typeName = "aiserver.v1.SetPersonalEnvironmentJsonRequest";
    SetPersonalEnvironmentJsonRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "write_source", kind: "enum", T: proto3.getEnumType(EnvironmentWriteSource) },
      { no: 4, name: "source_bc_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 7, name: "environment_id", kind: "scalar", T: 3, opt: true },
      { no: 8, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    SetPersonalEnvironmentJsonResponse = class _SetPersonalEnvironmentJsonResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetPersonalEnvironmentJsonResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetPersonalEnvironmentJsonResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetPersonalEnvironmentJsonResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetPersonalEnvironmentJsonResponse, a, b2);
      }
    };
    SetPersonalEnvironmentJsonResponse.runtime = proto3;
    SetPersonalEnvironmentJsonResponse.typeName = "aiserver.v1.SetPersonalEnvironmentJsonResponse";
    SetPersonalEnvironmentJsonResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment, opt: true },
      { no: 2, name: "live_egress_reapply", kind: "message", T: LiveEgressReapplyResult, opt: true }
    ]);
    GetPersonalEnvironmentJsonRequest = class _GetPersonalEnvironmentJsonRequest extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPersonalEnvironmentJsonRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPersonalEnvironmentJsonRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPersonalEnvironmentJsonRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPersonalEnvironmentJsonRequest, a, b2);
      }
    };
    GetPersonalEnvironmentJsonRequest.runtime = proto3;
    GetPersonalEnvironmentJsonRequest.typeName = "aiserver.v1.GetPersonalEnvironmentJsonRequest";
    GetPersonalEnvironmentJsonRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPersonalEnvironmentJsonResponse = class _GetPersonalEnvironmentJsonResponse extends Message {
      constructor(data) {
        super();
        this.environmentJson = "";
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPersonalEnvironmentJsonResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPersonalEnvironmentJsonResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPersonalEnvironmentJsonResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPersonalEnvironmentJsonResponse, a, b2);
      }
    };
    GetPersonalEnvironmentJsonResponse.runtime = proto3;
    GetPersonalEnvironmentJsonResponse.typeName = "aiserver.v1.GetPersonalEnvironmentJsonResponse";
    GetPersonalEnvironmentJsonResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentJsonCandidatesRequest = class _GetEnvironmentJsonCandidatesRequest extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.ref = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentJsonCandidatesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentJsonCandidatesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentJsonCandidatesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentJsonCandidatesRequest, a, b2);
      }
    };
    GetEnvironmentJsonCandidatesRequest.runtime = proto3;
    GetEnvironmentJsonCandidatesRequest.typeName = "aiserver.v1.GetEnvironmentJsonCandidatesRequest";
    GetEnvironmentJsonCandidatesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentJsonCandidatesResponse = class _GetEnvironmentJsonCandidatesResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentJsonCandidatesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentJsonCandidatesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentJsonCandidatesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentJsonCandidatesResponse, a, b2);
      }
    };
    GetEnvironmentJsonCandidatesResponse.runtime = proto3;
    GetEnvironmentJsonCandidatesResponse.typeName = "aiserver.v1.GetEnvironmentJsonCandidatesResponse";
    GetEnvironmentJsonCandidatesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repo_environment_json", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "personal_environment_json", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "team_environment_json", kind: "scalar", T: 9, opt: true }
    ]);
    ListPersonalEnvironmentsRequest = class _ListPersonalEnvironmentsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPersonalEnvironmentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPersonalEnvironmentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPersonalEnvironmentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPersonalEnvironmentsRequest, a, b2);
      }
    };
    ListPersonalEnvironmentsRequest.runtime = proto3;
    ListPersonalEnvironmentsRequest.typeName = "aiserver.v1.ListPersonalEnvironmentsRequest";
    ListPersonalEnvironmentsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "limit", kind: "scalar", T: 5, opt: true }
    ]);
    PersonalEnvironment = class _PersonalEnvironment extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.environmentJson = "";
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersonalEnvironment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersonalEnvironment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersonalEnvironment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersonalEnvironment, a, b2);
      }
    };
    PersonalEnvironment.runtime = proto3;
    PersonalEnvironment.typeName = "aiserver.v1.PersonalEnvironment";
    PersonalEnvironment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "environment_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 6, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    ListPersonalEnvironmentsResponse = class _ListPersonalEnvironmentsResponse extends Message {
      constructor(data) {
        super();
        this.environments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPersonalEnvironmentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPersonalEnvironmentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPersonalEnvironmentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPersonalEnvironmentsResponse, a, b2);
      }
    };
    ListPersonalEnvironmentsResponse.runtime = proto3;
    ListPersonalEnvironmentsResponse.typeName = "aiserver.v1.ListPersonalEnvironmentsResponse";
    ListPersonalEnvironmentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environments", kind: "message", T: PersonalEnvironment, repeated: true }
    ]);
    DeletePersonalEnvironmentJsonRequest = class _DeletePersonalEnvironmentJsonRequest extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePersonalEnvironmentJsonRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePersonalEnvironmentJsonRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePersonalEnvironmentJsonRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePersonalEnvironmentJsonRequest, a, b2);
      }
    };
    DeletePersonalEnvironmentJsonRequest.runtime = proto3;
    DeletePersonalEnvironmentJsonRequest.typeName = "aiserver.v1.DeletePersonalEnvironmentJsonRequest";
    DeletePersonalEnvironmentJsonRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    DeletePersonalEnvironmentJsonResponse = class _DeletePersonalEnvironmentJsonResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePersonalEnvironmentJsonResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePersonalEnvironmentJsonResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePersonalEnvironmentJsonResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePersonalEnvironmentJsonResponse, a, b2);
      }
    };
    DeletePersonalEnvironmentJsonResponse.runtime = proto3;
    DeletePersonalEnvironmentJsonResponse.typeName = "aiserver.v1.DeletePersonalEnvironmentJsonResponse";
    DeletePersonalEnvironmentJsonResponse.fields = proto3.util.newFieldList(() => []);
    PublishEnvironmentRequest = class _PublishEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.environmentType = EnvironmentType.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PublishEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PublishEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PublishEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishEnvironmentRequest, a, b2);
      }
    };
    PublishEnvironmentRequest.runtime = proto3;
    PublishEnvironmentRequest.typeName = "aiserver.v1.PublishEnvironmentRequest";
    PublishEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "environment_type", kind: "enum", T: proto3.getEnumType(EnvironmentType) }
    ]);
    PublishEnvironmentResponse = class _PublishEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.prUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PublishEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PublishEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PublishEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishEnvironmentResponse, a, b2);
      }
    };
    PublishEnvironmentResponse.runtime = proto3;
    PublishEnvironmentResponse.typeName = "aiserver.v1.PublishEnvironmentResponse";
    PublishEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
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
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    PublishPersonalEnvironmentRequest = class _PublishPersonalEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PublishPersonalEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PublishPersonalEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PublishPersonalEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishPersonalEnvironmentRequest, a, b2);
      }
    };
    PublishPersonalEnvironmentRequest.runtime = proto3;
    PublishPersonalEnvironmentRequest.typeName = "aiserver.v1.PublishPersonalEnvironmentRequest";
    PublishPersonalEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    PublishPersonalEnvironmentResponse = class _PublishPersonalEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.prUrl = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PublishPersonalEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PublishPersonalEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PublishPersonalEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PublishPersonalEnvironmentResponse, a, b2);
      }
    };
    PublishPersonalEnvironmentResponse.runtime = proto3;
    PublishPersonalEnvironmentResponse.typeName = "aiserver.v1.PublishPersonalEnvironmentResponse";
    PublishPersonalEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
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
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "error", kind: "scalar", T: 9, opt: true }
    ]);
    ListTeamEnvironmentsRequest = class _ListTeamEnvironmentsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListTeamEnvironmentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListTeamEnvironmentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListTeamEnvironmentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamEnvironmentsRequest, a, b2);
      }
    };
    ListTeamEnvironmentsRequest.runtime = proto3;
    ListTeamEnvironmentsRequest.typeName = "aiserver.v1.ListTeamEnvironmentsRequest";
    ListTeamEnvironmentsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "limit", kind: "scalar", T: 5, opt: true }
    ]);
    TeamEnvironment = class _TeamEnvironment extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.teamId = 0;
        this.repoUrl = "";
        this.environmentJson = "";
        this.createdByUserId = 0;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.scmRepoNodeId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TeamEnvironment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TeamEnvironment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TeamEnvironment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamEnvironment, a, b2);
      }
    };
    TeamEnvironment.runtime = proto3;
    TeamEnvironment.typeName = "aiserver.v1.TeamEnvironment";
    TeamEnvironment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "environment_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "created_by_user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 7,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 8,
        name: "scm_repo_node_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 9, name: "git_enterprise_uuid", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    ListTeamEnvironmentsResponse = class _ListTeamEnvironmentsResponse extends Message {
      constructor(data) {
        super();
        this.environments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListTeamEnvironmentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListTeamEnvironmentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListTeamEnvironmentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListTeamEnvironmentsResponse, a, b2);
      }
    };
    ListTeamEnvironmentsResponse.runtime = proto3;
    ListTeamEnvironmentsResponse.typeName = "aiserver.v1.ListTeamEnvironmentsResponse";
    ListTeamEnvironmentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environments", kind: "message", T: TeamEnvironment, repeated: true }
    ]);
    ListEnvironmentsRequest = class _ListEnvironmentsRequest extends Message {
      constructor(data) {
        super();
        this.repositoryScopeRepoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListEnvironmentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListEnvironmentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListEnvironmentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentsRequest, a, b2);
      }
    };
    ListEnvironmentsRequest.runtime = proto3;
    ListEnvironmentsRequest.typeName = "aiserver.v1.ListEnvironmentsRequest";
    ListEnvironmentsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "limit", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "include_environment_json", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "repository_scope_repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "include_repository_scope_environments", kind: "scalar", T: 8, opt: true }
    ]);
    LogicalEnvironment = class _LogicalEnvironment extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        this.publicId = "";
        this.name = "";
        this.scope = LogicalEnvironmentScope.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogicalEnvironment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogicalEnvironment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogicalEnvironment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogicalEnvironment, a, b2);
      }
    };
    LogicalEnvironment.runtime = proto3;
    LogicalEnvironment.typeName = "aiserver.v1.LogicalEnvironment";
    LogicalEnvironment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "scope", kind: "enum", T: proto3.getEnumType(LogicalEnvironmentScope) },
      { no: 5, name: "owning_team", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "owning_user", kind: "scalar", T: 5, opt: true },
      { no: 7, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      {
        no: 8,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 9,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 10, name: "environment_json", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "latest_environment_version_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    ListEnvironmentsResponse = class _ListEnvironmentsResponse extends Message {
      constructor(data) {
        super();
        this.environments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListEnvironmentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListEnvironmentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListEnvironmentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentsResponse, a, b2);
      }
    };
    ListEnvironmentsResponse.runtime = proto3;
    ListEnvironmentsResponse.typeName = "aiserver.v1.ListEnvironmentsResponse";
    ListEnvironmentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environments", kind: "message", T: LogicalEnvironment, repeated: true },
      { no: 2, name: "dashboard_scope_id", kind: "scalar", T: 9, opt: true }
    ]);
    GetEnvironmentRequest = class _GetEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentRequest, a, b2);
      }
    };
    GetEnvironmentRequest.runtime = proto3;
    GetEnvironmentRequest.typeName = "aiserver.v1.GetEnvironmentRequest";
    GetEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "include_environment_json", kind: "scalar", T: 8, opt: true }
    ]);
    GetEnvironmentResponse = class _GetEnvironmentResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentResponse, a, b2);
      }
    };
    GetEnvironmentResponse.runtime = proto3;
    GetEnvironmentResponse.typeName = "aiserver.v1.GetEnvironmentResponse";
    GetEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment, opt: true }
    ]);
    RenameEnvironmentRequest = class _RenameEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.publicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RenameEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RenameEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RenameEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameEnvironmentRequest, a, b2);
      }
    };
    RenameEnvironmentRequest.runtime = proto3;
    RenameEnvironmentRequest.typeName = "aiserver.v1.RenameEnvironmentRequest";
    RenameEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true }
    ]);
    RenameEnvironmentResponse = class _RenameEnvironmentResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RenameEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RenameEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RenameEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenameEnvironmentResponse, a, b2);
      }
    };
    RenameEnvironmentResponse.runtime = proto3;
    RenameEnvironmentResponse.typeName = "aiserver.v1.RenameEnvironmentResponse";
    RenameEnvironmentResponse.fields = proto3.util.newFieldList(() => []);
    EnvironmentBuildRepoCommit = class _EnvironmentBuildRepoCommit extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.workspaceRootPath = "";
        this.commitHashHex = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentBuildRepoCommit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentBuildRepoCommit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentBuildRepoCommit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildRepoCommit, a, b2);
      }
    };
    EnvironmentBuildRepoCommit.runtime = proto3;
    EnvironmentBuildRepoCommit.typeName = "aiserver.v1.EnvironmentBuildRepoCommit";
    EnvironmentBuildRepoCommit.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "commit_hash_hex",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EnvironmentBuildRow = class _EnvironmentBuildRow extends Message {
      constructor(data) {
        super();
        this.buildId = "";
        this.environmentPublicId = "";
        this.status = EnvironmentBuildRowStatus.UNSPECIFIED;
        this.triggerType = EnvironmentBuildRowTriggerType.UNSPECIFIED;
        this.source = EnvironmentBuildRowSource.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        this.isDraft = false;
        this.hasRefOverrides = false;
        this.requestedRefs = [];
        this.repoCommits = [];
        this.willAdoptEnvironmentSettingsOnActivate = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentBuildRow().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentBuildRow().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentBuildRow().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildRow, a, b2);
      }
    };
    EnvironmentBuildRow.runtime = proto3;
    EnvironmentBuildRow.typeName = "aiserver.v1.EnvironmentBuildRow";
    EnvironmentBuildRow.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "status", kind: "enum", T: proto3.getEnumType(EnvironmentBuildRowStatus) },
      { no: 4, name: "trigger_type", kind: "enum", T: proto3.getEnumType(EnvironmentBuildRowTriggerType) },
      { no: 5, name: "source", kind: "enum", T: proto3.getEnumType(EnvironmentBuildRowSource) },
      { no: 6, name: "failure_type", kind: "enum", T: proto3.getEnumType(EnvironmentBuildRowFailureType), opt: true },
      { no: 7, name: "environment_version_id", kind: "scalar", T: 3, opt: true },
      { no: 8, name: "user_facing_snapshot_id", kind: "scalar", T: 9, opt: true },
      {
        no: 9,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 10,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 11, name: "completed_at_ms", kind: "scalar", T: 3, opt: true },
      {
        no: 12,
        name: "is_draft",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 13,
        name: "has_ref_overrides",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 14, name: "requested_refs", kind: "message", T: RepoStartingRef, repeated: true },
      { no: 15, name: "repo_commits", kind: "message", T: EnvironmentBuildRepoCommit, repeated: true },
      { no: 16, name: "created_by_display", kind: "scalar", T: 9, opt: true },
      {
        no: 17,
        name: "will_adopt_environment_settings_on_activate",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 18, name: "source_bc_id", kind: "scalar", T: 9, opt: true }
    ]);
    EnvironmentBuildsCursor = class _EnvironmentBuildsCursor extends Message {
      constructor(data) {
        super();
        this.createdAtMs = protoInt64.zero;
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentBuildsCursor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentBuildsCursor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentBuildsCursor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildsCursor, a, b2);
      }
    };
    EnvironmentBuildsCursor.runtime = proto3;
    EnvironmentBuildsCursor.typeName = "aiserver.v1.EnvironmentBuildsCursor";
    EnvironmentBuildsCursor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListEnvironmentBuildsRequest = class _ListEnvironmentBuildsRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListEnvironmentBuildsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListEnvironmentBuildsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListEnvironmentBuildsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentBuildsRequest, a, b2);
      }
    };
    ListEnvironmentBuildsRequest.runtime = proto3;
    ListEnvironmentBuildsRequest.typeName = "aiserver.v1.ListEnvironmentBuildsRequest";
    ListEnvironmentBuildsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "cursor", kind: "message", T: EnvironmentBuildsCursor, opt: true }
    ]);
    ListEnvironmentBuildsResponse = class _ListEnvironmentBuildsResponse extends Message {
      constructor(data) {
        super();
        this.rows = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListEnvironmentBuildsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListEnvironmentBuildsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListEnvironmentBuildsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListEnvironmentBuildsResponse, a, b2);
      }
    };
    ListEnvironmentBuildsResponse.runtime = proto3;
    ListEnvironmentBuildsResponse.typeName = "aiserver.v1.ListEnvironmentBuildsResponse";
    ListEnvironmentBuildsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "rows", kind: "message", T: EnvironmentBuildRow, repeated: true },
      {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "next_cursor", kind: "message", T: EnvironmentBuildsCursor, opt: true },
      { no: 4, name: "latest_boot_build_id", kind: "scalar", T: 9, opt: true }
    ]);
    GetEnvironmentActiveBuildRequest = class _GetEnvironmentActiveBuildRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentActiveBuildRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentActiveBuildRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentActiveBuildRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentActiveBuildRequest, a, b2);
      }
    };
    GetEnvironmentActiveBuildRequest.runtime = proto3;
    GetEnvironmentActiveBuildRequest.typeName = "aiserver.v1.GetEnvironmentActiveBuildRequest";
    GetEnvironmentActiveBuildRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentActiveBuildResponse = class _GetEnvironmentActiveBuildResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentActiveBuildResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentActiveBuildResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentActiveBuildResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentActiveBuildResponse, a, b2);
      }
    };
    GetEnvironmentActiveBuildResponse.runtime = proto3;
    GetEnvironmentActiveBuildResponse.typeName = "aiserver.v1.GetEnvironmentActiveBuildResponse";
    GetEnvironmentActiveBuildResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "row", kind: "message", T: EnvironmentBuildRow, opt: true }
    ]);
    GetEnvironmentPersistentRecurringBuildFailuresRequest = class _GetEnvironmentPersistentRecurringBuildFailuresRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentPersistentRecurringBuildFailuresRequest, a, b2);
      }
    };
    GetEnvironmentPersistentRecurringBuildFailuresRequest.runtime = proto3;
    GetEnvironmentPersistentRecurringBuildFailuresRequest.typeName = "aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresRequest";
    GetEnvironmentPersistentRecurringBuildFailuresRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentPersistentRecurringBuildFailuresResponse = class _GetEnvironmentPersistentRecurringBuildFailuresResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentPersistentRecurringBuildFailuresResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentPersistentRecurringBuildFailuresResponse, a, b2);
      }
    };
    GetEnvironmentPersistentRecurringBuildFailuresResponse.runtime = proto3;
    GetEnvironmentPersistentRecurringBuildFailuresResponse.typeName = "aiserver.v1.GetEnvironmentPersistentRecurringBuildFailuresResponse";
    GetEnvironmentPersistentRecurringBuildFailuresResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "failure", kind: "message", T: PersistentRecurringBuildFailure, opt: true }
    ]);
    PersistentRecurringBuildFailure = class _PersistentRecurringBuildFailure extends Message {
      constructor(data) {
        super();
        this.consecutiveFailedCount = 0;
        this.firstFailedAtMs = protoInt64.zero;
        this.lastFailedAtMs = protoInt64.zero;
        this.latestFailedBuildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PersistentRecurringBuildFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PersistentRecurringBuildFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PersistentRecurringBuildFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PersistentRecurringBuildFailure, a, b2);
      }
    };
    PersistentRecurringBuildFailure.runtime = proto3;
    PersistentRecurringBuildFailure.typeName = "aiserver.v1.PersistentRecurringBuildFailure";
    PersistentRecurringBuildFailure.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "consecutive_failed_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "first_failed_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "last_failed_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "latest_failed_build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentBuildRequest = class _GetEnvironmentBuildRequest extends Message {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentBuildRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentBuildRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentBuildRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildRequest, a, b2);
      }
    };
    GetEnvironmentBuildRequest.runtime = proto3;
    GetEnvironmentBuildRequest.typeName = "aiserver.v1.GetEnvironmentBuildRequest";
    GetEnvironmentBuildRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentBuildResponse = class _GetEnvironmentBuildResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentBuildResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentBuildResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentBuildResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildResponse, a, b2);
      }
    };
    GetEnvironmentBuildResponse.runtime = proto3;
    GetEnvironmentBuildResponse.typeName = "aiserver.v1.GetEnvironmentBuildResponse";
    GetEnvironmentBuildResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "row", kind: "message", T: EnvironmentBuildRow }
    ]);
    UpdateEnvironmentBuildRequest = class _UpdateEnvironmentBuildRequest extends Message {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateEnvironmentBuildRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateEnvironmentBuildRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateEnvironmentBuildRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildRequest, a, b2);
      }
    };
    UpdateEnvironmentBuildRequest.runtime = proto3;
    UpdateEnvironmentBuildRequest.typeName = "aiserver.v1.UpdateEnvironmentBuildRequest";
    UpdateEnvironmentBuildRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "is_draft", kind: "scalar", T: 8, opt: true }
    ]);
    UpdateEnvironmentBuildResponse = class _UpdateEnvironmentBuildResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateEnvironmentBuildResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateEnvironmentBuildResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateEnvironmentBuildResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildResponse, a, b2);
      }
    };
    UpdateEnvironmentBuildResponse.runtime = proto3;
    UpdateEnvironmentBuildResponse.typeName = "aiserver.v1.UpdateEnvironmentBuildResponse";
    UpdateEnvironmentBuildResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "row", kind: "message", T: EnvironmentBuildRow }
    ]);
    TriggerEnvironmentBuildRequest = class _TriggerEnvironmentBuildRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        this.refs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TriggerEnvironmentBuildRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TriggerEnvironmentBuildRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TriggerEnvironmentBuildRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TriggerEnvironmentBuildRequest, a, b2);
      }
    };
    TriggerEnvironmentBuildRequest.runtime = proto3;
    TriggerEnvironmentBuildRequest.typeName = "aiserver.v1.TriggerEnvironmentBuildRequest";
    TriggerEnvironmentBuildRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "is_draft", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "refs", kind: "message", T: RepoStartingRef, repeated: true }
    ]);
    TriggerEnvironmentBuildResponse = class _TriggerEnvironmentBuildResponse extends Message {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TriggerEnvironmentBuildResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TriggerEnvironmentBuildResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TriggerEnvironmentBuildResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TriggerEnvironmentBuildResponse, a, b2);
      }
    };
    TriggerEnvironmentBuildResponse.runtime = proto3;
    TriggerEnvironmentBuildResponse.typeName = "aiserver.v1.TriggerEnvironmentBuildResponse";
    TriggerEnvironmentBuildResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AttachEnvironmentBuildLogRequest = class _AttachEnvironmentBuildLogRequest extends Message {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachEnvironmentBuildLogRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachEnvironmentBuildLogRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachEnvironmentBuildLogRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachEnvironmentBuildLogRequest, a, b2);
      }
    };
    AttachEnvironmentBuildLogRequest.runtime = proto3;
    AttachEnvironmentBuildLogRequest.typeName = "aiserver.v1.AttachEnvironmentBuildLogRequest";
    AttachEnvironmentBuildLogRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "cursor", kind: "scalar", T: 9, opt: true }
    ]);
    AttachEnvironmentBuildLogResponse = class _AttachEnvironmentBuildLogResponse extends Message {
      constructor(data) {
        super();
        this.text = "";
        this.nextCursor = "";
        this.status = EnvironmentBuildRowStatus.UNSPECIFIED;
        this.logComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachEnvironmentBuildLogResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachEnvironmentBuildLogResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachEnvironmentBuildLogResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachEnvironmentBuildLogResponse, a, b2);
      }
    };
    AttachEnvironmentBuildLogResponse.runtime = proto3;
    AttachEnvironmentBuildLogResponse.typeName = "aiserver.v1.AttachEnvironmentBuildLogResponse";
    AttachEnvironmentBuildLogResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "next_cursor",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "status", kind: "enum", T: proto3.getEnumType(EnvironmentBuildRowStatus) },
      {
        no: 4,
        name: "log_complete",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CancelEnvironmentBuildRequest = class _CancelEnvironmentBuildRequest extends Message {
      constructor(data) {
        super();
        this.buildId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CancelEnvironmentBuildRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CancelEnvironmentBuildRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CancelEnvironmentBuildRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelEnvironmentBuildRequest, a, b2);
      }
    };
    CancelEnvironmentBuildRequest.runtime = proto3;
    CancelEnvironmentBuildRequest.typeName = "aiserver.v1.CancelEnvironmentBuildRequest";
    CancelEnvironmentBuildRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "build_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CancelEnvironmentBuildResponse = class _CancelEnvironmentBuildResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CancelEnvironmentBuildResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CancelEnvironmentBuildResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CancelEnvironmentBuildResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelEnvironmentBuildResponse, a, b2);
      }
    };
    CancelEnvironmentBuildResponse.runtime = proto3;
    CancelEnvironmentBuildResponse.typeName = "aiserver.v1.CancelEnvironmentBuildResponse";
    CancelEnvironmentBuildResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "row", kind: "message", T: EnvironmentBuildRow }
    ]);
    EnvironmentBuildSettings = class _EnvironmentBuildSettings extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentBuildSettings().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentBuildSettings().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentBuildSettings().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentBuildSettings, a, b2);
      }
    };
    EnvironmentBuildSettings.runtime = proto3;
    EnvironmentBuildSettings.typeName = "aiserver.v1.EnvironmentBuildSettings";
    EnvironmentBuildSettings.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "fast_forward_default_branch", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "auto_fast_forward_staleness_hours", kind: "scalar", T: 5, opt: true },
      { no: 2, name: "builds_enabled", kind: "scalar", T: 8, opt: true }
    ]);
    GetEnvironmentBuildSettingsRequest = class _GetEnvironmentBuildSettingsRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentBuildSettingsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentBuildSettingsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentBuildSettingsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildSettingsRequest, a, b2);
      }
    };
    GetEnvironmentBuildSettingsRequest.runtime = proto3;
    GetEnvironmentBuildSettingsRequest.typeName = "aiserver.v1.GetEnvironmentBuildSettingsRequest";
    GetEnvironmentBuildSettingsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetEnvironmentBuildSettingsResponse = class _GetEnvironmentBuildSettingsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentBuildSettingsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentBuildSettingsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentBuildSettingsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentBuildSettingsResponse, a, b2);
      }
    };
    GetEnvironmentBuildSettingsResponse.runtime = proto3;
    GetEnvironmentBuildSettingsResponse.typeName = "aiserver.v1.GetEnvironmentBuildSettingsResponse";
    GetEnvironmentBuildSettingsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "settings", kind: "message", T: EnvironmentBuildSettings }
    ]);
    UpdateEnvironmentBuildSettingsRequest = class _UpdateEnvironmentBuildSettingsRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicId = "";
        this.clearFastForwardDefaultBranch = false;
        this.clearBuildsEnabled = false;
        this.clearAutoFastForwardStalenessHours = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateEnvironmentBuildSettingsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateEnvironmentBuildSettingsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateEnvironmentBuildSettingsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildSettingsRequest, a, b2);
      }
    };
    UpdateEnvironmentBuildSettingsRequest.runtime = proto3;
    UpdateEnvironmentBuildSettingsRequest.typeName = "aiserver.v1.UpdateEnvironmentBuildSettingsRequest";
    UpdateEnvironmentBuildSettingsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "fast_forward_default_branch", kind: "scalar", T: 8, opt: true },
      {
        no: 3,
        name: "clear_fast_forward_default_branch",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "builds_enabled", kind: "scalar", T: 8, opt: true },
      {
        no: 5,
        name: "clear_builds_enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "auto_fast_forward_staleness_hours", kind: "scalar", T: 5, opt: true },
      {
        no: 7,
        name: "clear_auto_fast_forward_staleness_hours",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UpdateEnvironmentBuildSettingsResponse = class _UpdateEnvironmentBuildSettingsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateEnvironmentBuildSettingsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateEnvironmentBuildSettingsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateEnvironmentBuildSettingsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateEnvironmentBuildSettingsResponse, a, b2);
      }
    };
    UpdateEnvironmentBuildSettingsResponse.runtime = proto3;
    UpdateEnvironmentBuildSettingsResponse.typeName = "aiserver.v1.UpdateEnvironmentBuildSettingsResponse";
    UpdateEnvironmentBuildSettingsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "settings", kind: "message", T: EnvironmentBuildSettings }
    ]);
    ResolveOrCreateMultiRepoEnvironmentRequest = class _ResolveOrCreateMultiRepoEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.ownerId = { case: void 0 };
        this.writeSource = EnvironmentWriteSource.UNSPECIFIED;
        this.reusePolicy = MultiRepoEnvironmentReusePolicy.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResolveOrCreateMultiRepoEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResolveOrCreateMultiRepoEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResolveOrCreateMultiRepoEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateMultiRepoEnvironmentRequest, a, b2);
      }
    };
    ResolveOrCreateMultiRepoEnvironmentRequest.runtime = proto3;
    ResolveOrCreateMultiRepoEnvironmentRequest.typeName = "aiserver.v1.ResolveOrCreateMultiRepoEnvironmentRequest";
    ResolveOrCreateMultiRepoEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "user_id", kind: "scalar", T: 5, oneof: "owner_id" },
      { no: 2, name: "team_id", kind: "scalar", T: 5, oneof: "owner_id" },
      { no: 3, name: "service_account_id", kind: "scalar", T: 9, oneof: "owner_id" },
      { no: 4, name: "repo_config", kind: "message", T: EnvironmentRepoConfig },
      { no: 5, name: "write_source", kind: "enum", T: proto3.getEnumType(EnvironmentWriteSource) },
      { no: 6, name: "reuse_policy", kind: "enum", T: proto3.getEnumType(MultiRepoEnvironmentReusePolicy) }
    ]);
    ResolveOrCreateMultiRepoEnvironmentResponse = class _ResolveOrCreateMultiRepoEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResolveOrCreateMultiRepoEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResolveOrCreateMultiRepoEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResolveOrCreateMultiRepoEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateMultiRepoEnvironmentResponse, a, b2);
      }
    };
    ResolveOrCreateMultiRepoEnvironmentResponse.runtime = proto3;
    ResolveOrCreateMultiRepoEnvironmentResponse.typeName = "aiserver.v1.ResolveOrCreateMultiRepoEnvironmentResponse";
    ResolveOrCreateMultiRepoEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment },
      {
        no: 2,
        name: "created",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ResolveOrCreateDraftEnvironmentRequest = class _ResolveOrCreateDraftEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.targetScope = LogicalEnvironmentScope.UNSPECIFIED;
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResolveOrCreateDraftEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResolveOrCreateDraftEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResolveOrCreateDraftEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateDraftEnvironmentRequest, a, b2);
      }
    };
    ResolveOrCreateDraftEnvironmentRequest.runtime = proto3;
    ResolveOrCreateDraftEnvironmentRequest.typeName = "aiserver.v1.ResolveOrCreateDraftEnvironmentRequest";
    ResolveOrCreateDraftEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "target_scope", kind: "enum", T: proto3.getEnumType(LogicalEnvironmentScope) },
      {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true }
    ]);
    ResolveOrCreateDraftEnvironmentResponse = class _ResolveOrCreateDraftEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.created = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResolveOrCreateDraftEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResolveOrCreateDraftEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResolveOrCreateDraftEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveOrCreateDraftEnvironmentResponse, a, b2);
      }
    };
    ResolveOrCreateDraftEnvironmentResponse.runtime = proto3;
    ResolveOrCreateDraftEnvironmentResponse.typeName = "aiserver.v1.ResolveOrCreateDraftEnvironmentResponse";
    ResolveOrCreateDraftEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment },
      {
        no: 2,
        name: "created",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    RepoConfigSummary = class _RepoConfigSummary extends Message {
      constructor(data) {
        super();
        this.repoUrls = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RepoConfigSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RepoConfigSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RepoConfigSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoConfigSummary, a, b2);
      }
    };
    RepoConfigSummary.runtime = proto3;
    RepoConfigSummary.typeName = "aiserver.v1.RepoConfigSummary";
    RepoConfigSummary.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "environment_json_path", kind: "scalar", T: 9, opt: true }
    ]);
    EnvironmentVersionRestoreMetadata = class _EnvironmentVersionRestoreMetadata extends Message {
      constructor(data) {
        super();
        this.restoredFromEnvironmentVersionPublicId = "";
        this.restoredFromSourceKind = EnvironmentVersionSourceKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentVersionRestoreMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentVersionRestoreMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentVersionRestoreMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentVersionRestoreMetadata, a, b2);
      }
    };
    EnvironmentVersionRestoreMetadata.runtime = proto3;
    EnvironmentVersionRestoreMetadata.typeName = "aiserver.v1.EnvironmentVersionRestoreMetadata";
    EnvironmentVersionRestoreMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "restored_from_environment_version_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "restored_from_source_kind", kind: "enum", T: proto3.getEnumType(EnvironmentVersionSourceKind) },
      { no: 3, name: "restored_from_environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "restored_from_environment_name", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "restored_from_snapshot_id", kind: "scalar", T: 9, opt: true }
    ]);
    EnvironmentVersionSummary = class _EnvironmentVersionSummary extends Message {
      constructor(data) {
        super();
        this.publicId = "";
        this.sourceKind = EnvironmentVersionSourceKind.UNSPECIFIED;
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentVersionSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentVersionSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentVersionSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentVersionSummary, a, b2);
      }
    };
    EnvironmentVersionSummary.runtime = proto3;
    EnvironmentVersionSummary.typeName = "aiserver.v1.EnvironmentVersionSummary";
    EnvironmentVersionSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "source_kind", kind: "enum", T: proto3.getEnumType(EnvironmentVersionSourceKind) },
      { no: 3, name: "commit_hash", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo_config", kind: "message", T: RepoConfigSummary, opt: true },
      {
        no: 6,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 7, name: "environment_json", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "snapshot_id", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "recorded_via", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "update_script", kind: "scalar", T: 9, opt: true }
    ]);
    GetBackgroundComposerEnvironmentVersionRequest = class _GetBackgroundComposerEnvironmentVersionRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerEnvironmentVersionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerEnvironmentVersionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerEnvironmentVersionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerEnvironmentVersionRequest, a, b2);
      }
    };
    GetBackgroundComposerEnvironmentVersionRequest.runtime = proto3;
    GetBackgroundComposerEnvironmentVersionRequest.typeName = "aiserver.v1.GetBackgroundComposerEnvironmentVersionRequest";
    GetBackgroundComposerEnvironmentVersionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerEnvironmentVersionResponse = class _GetBackgroundComposerEnvironmentVersionResponse extends Message {
      constructor(data) {
        super();
        this.environmentVersionHistory = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerEnvironmentVersionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerEnvironmentVersionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerEnvironmentVersionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerEnvironmentVersionResponse, a, b2);
      }
    };
    GetBackgroundComposerEnvironmentVersionResponse.runtime = proto3;
    GetBackgroundComposerEnvironmentVersionResponse.typeName = "aiserver.v1.GetBackgroundComposerEnvironmentVersionResponse";
    GetBackgroundComposerEnvironmentVersionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment_version_history", kind: "message", T: EnvironmentVersionSummary, repeated: true }
    ]);
    EnvironmentSetupRunLink = class _EnvironmentSetupRunLink extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentSetupRunLink().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentSetupRunLink().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentSetupRunLink().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentSetupRunLink, a, b2);
      }
    };
    EnvironmentSetupRunLink.runtime = proto3;
    EnvironmentSetupRunLink.typeName = "aiserver.v1.EnvironmentSetupRunLink";
    EnvironmentSetupRunLink.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "status", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "snapshot_id", kind: "scalar", T: 9, opt: true }
    ]);
    EnvironmentHistoryVersion = class _EnvironmentHistoryVersion extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentHistoryVersion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentHistoryVersion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentHistoryVersion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentHistoryVersion, a, b2);
      }
    };
    EnvironmentHistoryVersion.runtime = proto3;
    EnvironmentHistoryVersion.typeName = "aiserver.v1.EnvironmentHistoryVersion";
    EnvironmentHistoryVersion.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "version", kind: "message", T: EnvironmentVersionSummary },
      { no: 2, name: "setup_run", kind: "message", T: EnvironmentSetupRunLink, opt: true }
    ]);
    EnvironmentHistoryLifecycleEvent = class _EnvironmentHistoryLifecycleEvent extends Message {
      constructor(data) {
        super();
        this.publicId = "";
        this.eventKind = EnvironmentUpdateEventKind.UNSPECIFIED;
        this.sourceKind = EnvironmentVersionSourceKind.UNSPECIFIED;
        this.recordedVia = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentHistoryLifecycleEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentHistoryLifecycleEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentHistoryLifecycleEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentHistoryLifecycleEvent, a, b2);
      }
    };
    EnvironmentHistoryLifecycleEvent.runtime = proto3;
    EnvironmentHistoryLifecycleEvent.typeName = "aiserver.v1.EnvironmentHistoryLifecycleEvent";
    EnvironmentHistoryLifecycleEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "event_kind", kind: "enum", T: proto3.getEnumType(EnvironmentUpdateEventKind) },
      { no: 3, name: "source_kind", kind: "enum", T: proto3.getEnumType(EnvironmentVersionSourceKind) },
      {
        no: 4,
        name: "recorded_via",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 6, name: "version", kind: "message", T: EnvironmentVersionSummary, opt: true },
      { no: 7, name: "setup_run", kind: "message", T: EnvironmentSetupRunLink, opt: true },
      { no: 8, name: "restore_metadata", kind: "message", T: EnvironmentVersionRestoreMetadata, opt: true }
    ]);
    EnvironmentHistoryObject = class _EnvironmentHistoryObject extends Message {
      constructor(data) {
        super();
        this.versions = [];
        this.lifecycleEvents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentHistoryObject().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentHistoryObject().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentHistoryObject().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentHistoryObject, a, b2);
      }
    };
    EnvironmentHistoryObject.runtime = proto3;
    EnvironmentHistoryObject.typeName = "aiserver.v1.EnvironmentHistoryObject";
    EnvironmentHistoryObject.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment },
      { no: 2, name: "versions", kind: "message", T: EnvironmentHistoryVersion, repeated: true },
      { no: 3, name: "lifecycle_events", kind: "message", T: EnvironmentHistoryLifecycleEvent, repeated: true }
    ]);
    EnvironmentEffectiveHistoryEvent = class _EnvironmentEffectiveHistoryEvent extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.createdAtMs = protoInt64.zero;
        this.scope = LogicalEnvironmentScope.UNSPECIFIED;
        this.eventKind = EnvironmentUpdateEventKind.UNSPECIFIED;
        this.title = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentEffectiveHistoryEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentEffectiveHistoryEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentEffectiveHistoryEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentEffectiveHistoryEvent, a, b2);
      }
    };
    EnvironmentEffectiveHistoryEvent.runtime = proto3;
    EnvironmentEffectiveHistoryEvent.typeName = "aiserver.v1.EnvironmentEffectiveHistoryEvent";
    EnvironmentEffectiveHistoryEvent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "scope", kind: "enum", T: proto3.getEnumType(LogicalEnvironmentScope) },
      { no: 4, name: "event_kind", kind: "enum", T: proto3.getEnumType(EnvironmentUpdateEventKind) },
      {
        no: 5,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 7, name: "version", kind: "message", T: EnvironmentVersionSummary, opt: true },
      { no: 8, name: "fallback_version", kind: "message", T: EnvironmentVersionSummary, opt: true },
      { no: 9, name: "setup_run", kind: "message", T: EnvironmentSetupRunLink, opt: true },
      { no: 10, name: "environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "restore_metadata", kind: "message", T: EnvironmentVersionRestoreMetadata, opt: true }
    ]);
    GetEnvironmentHistoryRequest = class _GetEnvironmentHistoryRequest extends Message {
      constructor(data) {
        super();
        this.environmentPublicIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentHistoryRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentHistoryRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentHistoryRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentHistoryRequest, a, b2);
      }
    };
    GetEnvironmentHistoryRequest.runtime = proto3;
    GetEnvironmentHistoryRequest.typeName = "aiserver.v1.GetEnvironmentHistoryRequest";
    GetEnvironmentHistoryRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 2, name: "environment_public_ids", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "dashboard_scope_id", kind: "scalar", T: 9, opt: true }
    ]);
    GetEnvironmentHistoryResponse = class _GetEnvironmentHistoryResponse extends Message {
      constructor(data) {
        super();
        this.effectiveEvents = [];
        this.environmentHistories = [];
        this.truncated = false;
        this.dashboardScopeUnavailable = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetEnvironmentHistoryResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetEnvironmentHistoryResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetEnvironmentHistoryResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetEnvironmentHistoryResponse, a, b2);
      }
    };
    GetEnvironmentHistoryResponse.runtime = proto3;
    GetEnvironmentHistoryResponse.typeName = "aiserver.v1.GetEnvironmentHistoryResponse";
    GetEnvironmentHistoryResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "effective_events", kind: "message", T: EnvironmentEffectiveHistoryEvent, repeated: true },
      { no: 2, name: "environment_histories", kind: "message", T: EnvironmentHistoryObject, repeated: true },
      {
        no: 3,
        name: "truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "dashboard_scope_unavailable",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DeleteTeamEnvironmentRequest = class _DeleteTeamEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.id = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteTeamEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteTeamEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteTeamEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamEnvironmentRequest, a, b2);
      }
    };
    DeleteTeamEnvironmentRequest.runtime = proto3;
    DeleteTeamEnvironmentRequest.typeName = "aiserver.v1.DeleteTeamEnvironmentRequest";
    DeleteTeamEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 2, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    DeleteTeamEnvironmentResponse = class _DeleteTeamEnvironmentResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteTeamEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteTeamEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteTeamEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteTeamEnvironmentResponse, a, b2);
      }
    };
    DeleteTeamEnvironmentResponse.runtime = proto3;
    DeleteTeamEnvironmentResponse.typeName = "aiserver.v1.DeleteTeamEnvironmentResponse";
    DeleteTeamEnvironmentResponse.fields = proto3.util.newFieldList(() => []);
    RestoreEnvironmentVersionRequest = class _RestoreEnvironmentVersionRequest extends Message {
      constructor(data) {
        super();
        this.environmentVersionPublicId = "";
        this.targetScope = LogicalEnvironmentScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RestoreEnvironmentVersionRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RestoreEnvironmentVersionRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RestoreEnvironmentVersionRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoreEnvironmentVersionRequest, a, b2);
      }
    };
    RestoreEnvironmentVersionRequest.runtime = proto3;
    RestoreEnvironmentVersionRequest.typeName = "aiserver.v1.RestoreEnvironmentVersionRequest";
    RestoreEnvironmentVersionRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_version_public_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "target_scope", kind: "enum", T: proto3.getEnumType(LogicalEnvironmentScope) },
      { no: 3, name: "target_environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "delete_personal_environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    RestoreEnvironmentVersionResponse = class _RestoreEnvironmentVersionResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RestoreEnvironmentVersionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RestoreEnvironmentVersionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RestoreEnvironmentVersionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RestoreEnvironmentVersionResponse, a, b2);
      }
    };
    RestoreEnvironmentVersionResponse.runtime = proto3;
    RestoreEnvironmentVersionResponse.typeName = "aiserver.v1.RestoreEnvironmentVersionResponse";
    RestoreEnvironmentVersionResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment, opt: true }
    ]);
    SetTeamEnvironmentJsonRequest = class _SetTeamEnvironmentJsonRequest extends Message {
      constructor(data) {
        super();
        this.environmentJson = "";
        this.repoUrl = "";
        this.scmRepoNodeId = "";
        this.deletePersonalEnvironment = false;
        this.writeSource = EnvironmentWriteSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetTeamEnvironmentJsonRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetTeamEnvironmentJsonRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetTeamEnvironmentJsonRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamEnvironmentJsonRequest, a, b2);
      }
    };
    SetTeamEnvironmentJsonRequest.runtime = proto3;
    SetTeamEnvironmentJsonRequest.typeName = "aiserver.v1.SetTeamEnvironmentJsonRequest";
    SetTeamEnvironmentJsonRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_json",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "scm_repo_node_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "git_enterprise_uuid", kind: "scalar", T: 9, opt: true },
      {
        no: 5,
        name: "delete_personal_environment",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "write_source", kind: "enum", T: proto3.getEnumType(EnvironmentWriteSource) },
      { no: 7, name: "source_bc_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 10, name: "environment_id", kind: "scalar", T: 3, opt: true },
      { no: 11, name: "environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "delete_personal_environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    SetTeamEnvironmentJsonResponse = class _SetTeamEnvironmentJsonResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SetTeamEnvironmentJsonResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SetTeamEnvironmentJsonResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SetTeamEnvironmentJsonResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SetTeamEnvironmentJsonResponse, a, b2);
      }
    };
    SetTeamEnvironmentJsonResponse.runtime = proto3;
    SetTeamEnvironmentJsonResponse.typeName = "aiserver.v1.SetTeamEnvironmentJsonResponse";
    SetTeamEnvironmentJsonResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "environment", kind: "message", T: LogicalEnvironment, opt: true },
      { no: 2, name: "live_egress_reapply", kind: "message", T: LiveEgressReapplyResult, opt: true }
    ]);
    SnapshotAndSaveEnvironmentRequest = class _SnapshotAndSaveEnvironmentRequest extends Message {
      constructor(data) {
        super();
        this.target = SnapshotAndSaveEnvironmentRequest_Target.UNSPECIFIED;
        this.bcId = "";
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotAndSaveEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotAndSaveEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotAndSaveEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotAndSaveEnvironmentRequest, a, b2);
      }
    };
    SnapshotAndSaveEnvironmentRequest.runtime = proto3;
    SnapshotAndSaveEnvironmentRequest.typeName = "aiserver.v1.SnapshotAndSaveEnvironmentRequest";
    SnapshotAndSaveEnvironmentRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "target", kind: "enum", T: proto3.getEnumType(SnapshotAndSaveEnvironmentRequest_Target) },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "install_command", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "existing_snapshot_id", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "scm_repo_node_id", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "git_enterprise_uuid", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "environment_name", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 10, name: "environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "egress_config", kind: "message", T: SnapshotAndSaveEnvironmentRequest_EgressConfig, opt: true },
      { no: 12, name: "start_command", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "environment_build_id", kind: "scalar", T: 9, opt: true }
    ]);
    (function(SnapshotAndSaveEnvironmentRequest_Target2) {
      SnapshotAndSaveEnvironmentRequest_Target2[SnapshotAndSaveEnvironmentRequest_Target2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      SnapshotAndSaveEnvironmentRequest_Target2[SnapshotAndSaveEnvironmentRequest_Target2["PERSONAL"] = 1] = "PERSONAL";
      SnapshotAndSaveEnvironmentRequest_Target2[SnapshotAndSaveEnvironmentRequest_Target2["TEAM"] = 2] = "TEAM";
    })(SnapshotAndSaveEnvironmentRequest_Target || (SnapshotAndSaveEnvironmentRequest_Target = {}));
    proto3.util.setEnumType(SnapshotAndSaveEnvironmentRequest_Target, "aiserver.v1.SnapshotAndSaveEnvironmentRequest.Target", [
      { no: 0, name: "TARGET_UNSPECIFIED" },
      { no: 1, name: "TARGET_PERSONAL" },
      { no: 2, name: "TARGET_TEAM" }
    ]);
    SnapshotAndSaveEnvironmentRequest_EgressConfig = class _SnapshotAndSaveEnvironmentRequest_EgressConfig extends Message {
      constructor(data) {
        super();
        this.mode = CloudAgentEgressProtectionMode.UNSPECIFIED;
        this.allowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotAndSaveEnvironmentRequest_EgressConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotAndSaveEnvironmentRequest_EgressConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotAndSaveEnvironmentRequest_EgressConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotAndSaveEnvironmentRequest_EgressConfig, a, b2);
      }
    };
    SnapshotAndSaveEnvironmentRequest_EgressConfig.runtime = proto3;
    SnapshotAndSaveEnvironmentRequest_EgressConfig.typeName = "aiserver.v1.SnapshotAndSaveEnvironmentRequest.EgressConfig";
    SnapshotAndSaveEnvironmentRequest_EgressConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "mode", kind: "enum", T: proto3.getEnumType(CloudAgentEgressProtectionMode) },
      { no: 2, name: "allowlist", kind: "scalar", T: 9, repeated: true }
    ]);
    SnapshotAndSaveEnvironmentResponse = class _SnapshotAndSaveEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.snapshotId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SnapshotAndSaveEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SnapshotAndSaveEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SnapshotAndSaveEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SnapshotAndSaveEnvironmentResponse, a, b2);
      }
    };
    SnapshotAndSaveEnvironmentResponse.runtime = proto3;
    SnapshotAndSaveEnvironmentResponse.typeName = "aiserver.v1.SnapshotAndSaveEnvironmentResponse";
    SnapshotAndSaveEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "snapshot_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListReposWithLocalEnvironmentRequest = class _ListReposWithLocalEnvironmentRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListReposWithLocalEnvironmentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListReposWithLocalEnvironmentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListReposWithLocalEnvironmentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListReposWithLocalEnvironmentRequest, a, b2);
      }
    };
    ListReposWithLocalEnvironmentRequest.runtime = proto3;
    ListReposWithLocalEnvironmentRequest.typeName = "aiserver.v1.ListReposWithLocalEnvironmentRequest";
    ListReposWithLocalEnvironmentRequest.fields = proto3.util.newFieldList(() => []);
    RepoWithLocalEnvironment = class _RepoWithLocalEnvironment extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        this.fileExists = false;
        this.lastSeenAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RepoWithLocalEnvironment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RepoWithLocalEnvironment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RepoWithLocalEnvironment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepoWithLocalEnvironment, a, b2);
      }
    };
    RepoWithLocalEnvironment.runtime = proto3;
    RepoWithLocalEnvironment.typeName = "aiserver.v1.RepoWithLocalEnvironment";
    RepoWithLocalEnvironment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_exists",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "last_seen_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ListReposWithLocalEnvironmentResponse = class _ListReposWithLocalEnvironmentResponse extends Message {
      constructor(data) {
        super();
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListReposWithLocalEnvironmentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListReposWithLocalEnvironmentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListReposWithLocalEnvironmentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListReposWithLocalEnvironmentResponse, a, b2);
      }
    };
    ListReposWithLocalEnvironmentResponse.runtime = proto3;
    ListReposWithLocalEnvironmentResponse.typeName = "aiserver.v1.ListReposWithLocalEnvironmentResponse";
    ListReposWithLocalEnvironmentResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repos", kind: "message", T: RepoWithLocalEnvironment, repeated: true }
    ]);
    MarkBackgroundComposerReadRequest = class _MarkBackgroundComposerReadRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkBackgroundComposerReadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkBackgroundComposerReadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkBackgroundComposerReadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerReadRequest, a, b2);
      }
    };
    MarkBackgroundComposerReadRequest.runtime = proto3;
    MarkBackgroundComposerReadRequest.typeName = "aiserver.v1.MarkBackgroundComposerReadRequest";
    MarkBackgroundComposerReadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MarkBackgroundComposerReadResponse = class _MarkBackgroundComposerReadResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkBackgroundComposerReadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkBackgroundComposerReadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkBackgroundComposerReadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerReadResponse, a, b2);
      }
    };
    MarkBackgroundComposerReadResponse.runtime = proto3;
    MarkBackgroundComposerReadResponse.typeName = "aiserver.v1.MarkBackgroundComposerReadResponse";
    MarkBackgroundComposerReadResponse.fields = proto3.util.newFieldList(() => []);
    MarkBackgroundComposerUnreadRequest = class _MarkBackgroundComposerUnreadRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkBackgroundComposerUnreadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkBackgroundComposerUnreadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkBackgroundComposerUnreadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerUnreadRequest, a, b2);
      }
    };
    MarkBackgroundComposerUnreadRequest.runtime = proto3;
    MarkBackgroundComposerUnreadRequest.typeName = "aiserver.v1.MarkBackgroundComposerUnreadRequest";
    MarkBackgroundComposerUnreadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MarkBackgroundComposerUnreadResponse = class _MarkBackgroundComposerUnreadResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MarkBackgroundComposerUnreadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MarkBackgroundComposerUnreadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MarkBackgroundComposerUnreadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MarkBackgroundComposerUnreadResponse, a, b2);
      }
    };
    MarkBackgroundComposerUnreadResponse.runtime = proto3;
    MarkBackgroundComposerUnreadResponse.typeName = "aiserver.v1.MarkBackgroundComposerUnreadResponse";
    MarkBackgroundComposerUnreadResponse.fields = proto3.util.newFieldList(() => []);
    FetchBackgroundComposerRequest = class _FetchBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.startIndex = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FetchBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FetchBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FetchBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchBackgroundComposerRequest, a, b2);
      }
    };
    FetchBackgroundComposerRequest.runtime = proto3;
    FetchBackgroundComposerRequest.typeName = "aiserver.v1.FetchBackgroundComposerRequest";
    FetchBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "start_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true }
    ]);
    FetchBackgroundComposerResponse = class _FetchBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.responses = [];
        this.totalResponses = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _FetchBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _FetchBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _FetchBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_FetchBackgroundComposerResponse, a, b2);
      }
    };
    FetchBackgroundComposerResponse.runtime = proto3;
    FetchBackgroundComposerResponse.typeName = "aiserver.v1.FetchBackgroundComposerResponse";
    FetchBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "responses", kind: "message", T: HeadlessAgenticComposerResponse, repeated: true },
      {
        no: 2,
        name: "total_responses",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetTurnSummaryBackgroundComposerRequest = class _GetTurnSummaryBackgroundComposerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetTurnSummaryBackgroundComposerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetTurnSummaryBackgroundComposerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetTurnSummaryBackgroundComposerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTurnSummaryBackgroundComposerRequest, a, b2);
      }
    };
    GetTurnSummaryBackgroundComposerRequest.runtime = proto3;
    GetTurnSummaryBackgroundComposerRequest.typeName = "aiserver.v1.GetTurnSummaryBackgroundComposerRequest";
    GetTurnSummaryBackgroundComposerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "source_type", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), opt: true }
    ]);
    GetTurnSummaryBackgroundComposerResponse = class _GetTurnSummaryBackgroundComposerResponse extends Message {
      constructor(data) {
        super();
        this.summary = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetTurnSummaryBackgroundComposerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetTurnSummaryBackgroundComposerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetTurnSummaryBackgroundComposerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetTurnSummaryBackgroundComposerResponse, a, b2);
      }
    };
    GetTurnSummaryBackgroundComposerResponse.runtime = proto3;
    GetTurnSummaryBackgroundComposerResponse.typeName = "aiserver.v1.GetTurnSummaryBackgroundComposerResponse";
    GetTurnSummaryBackgroundComposerResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "summary",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerNameRequest = class _GetBackgroundComposerNameRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerNameRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerNameRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerNameRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerNameRequest, a, b2);
      }
    };
    GetBackgroundComposerNameRequest.runtime = proto3;
    GetBackgroundComposerNameRequest.typeName = "aiserver.v1.GetBackgroundComposerNameRequest";
    GetBackgroundComposerNameRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerNameResponse = class _GetBackgroundComposerNameResponse extends Message {
      constructor(data) {
        super();
        this.name = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerNameResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerNameResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerNameResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerNameResponse, a, b2);
      }
    };
    GetBackgroundComposerNameResponse.runtime = proto3;
    GetBackgroundComposerNameResponse.typeName = "aiserver.v1.GetBackgroundComposerNameResponse";
    GetBackgroundComposerNameResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerPromptRequest = class _GetBackgroundComposerPromptRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerPromptRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerPromptRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerPromptRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPromptRequest, a, b2);
      }
    };
    GetBackgroundComposerPromptRequest.runtime = proto3;
    GetBackgroundComposerPromptRequest.typeName = "aiserver.v1.GetBackgroundComposerPromptRequest";
    GetBackgroundComposerPromptRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerPromptResponse = class _GetBackgroundComposerPromptResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerPromptResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerPromptResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerPromptResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerPromptResponse, a, b2);
      }
    };
    GetBackgroundComposerPromptResponse.runtime = proto3;
    GetBackgroundComposerPromptResponse.typeName = "aiserver.v1.GetBackgroundComposerPromptResponse";
    GetBackgroundComposerPromptResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "prompt", kind: "message", T: ConversationMessage }
    ]);
    ListBackgroundComposerArtifactsRequest = class _ListBackgroundComposerArtifactsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerArtifactsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerArtifactsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerArtifactsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerArtifactsRequest, a, b2);
      }
    };
    ListBackgroundComposerArtifactsRequest.runtime = proto3;
    ListBackgroundComposerArtifactsRequest.typeName = "aiserver.v1.ListBackgroundComposerArtifactsRequest";
    ListBackgroundComposerArtifactsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    BackgroundComposerArtifact = class _BackgroundComposerArtifact extends Message {
      constructor(data) {
        super();
        this.absolutePath = "";
        this.sizeBytes = protoInt64.zero;
        this.updatedAtUnixMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerArtifact().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerArtifact().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerArtifact().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerArtifact, a, b2);
      }
    };
    BackgroundComposerArtifact.runtime = proto3;
    BackgroundComposerArtifact.typeName = "aiserver.v1.BackgroundComposerArtifact";
    BackgroundComposerArtifact.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "updated_at_unix_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ListBackgroundComposerArtifactsResponse = class _ListBackgroundComposerArtifactsResponse extends Message {
      constructor(data) {
        super();
        this.artifacts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListBackgroundComposerArtifactsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListBackgroundComposerArtifactsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListBackgroundComposerArtifactsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListBackgroundComposerArtifactsResponse, a, b2);
      }
    };
    ListBackgroundComposerArtifactsResponse.runtime = proto3;
    ListBackgroundComposerArtifactsResponse.typeName = "aiserver.v1.ListBackgroundComposerArtifactsResponse";
    ListBackgroundComposerArtifactsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "artifacts", kind: "message", T: BackgroundComposerArtifact, repeated: true }
    ]);
    GetBackgroundComposerArtifactRequest = class _GetBackgroundComposerArtifactRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerArtifactRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerArtifactRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerArtifactRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactRequest, a, b2);
      }
    };
    GetBackgroundComposerArtifactRequest.runtime = proto3;
    GetBackgroundComposerArtifactRequest.typeName = "aiserver.v1.GetBackgroundComposerArtifactRequest";
    GetBackgroundComposerArtifactRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerArtifactResponse = class _GetBackgroundComposerArtifactResponse extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.expiresAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerArtifactResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerArtifactResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerArtifactResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactResponse, a, b2);
      }
    };
    GetBackgroundComposerArtifactResponse.runtime = proto3;
    GetBackgroundComposerArtifactResponse.typeName = "aiserver.v1.GetBackgroundComposerArtifactResponse";
    GetBackgroundComposerArtifactResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "expires_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerArtifactBytesRequest = class _GetBackgroundComposerArtifactBytesRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerArtifactBytesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerArtifactBytesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerArtifactBytesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactBytesRequest, a, b2);
      }
    };
    GetBackgroundComposerArtifactBytesRequest.runtime = proto3;
    GetBackgroundComposerArtifactBytesRequest.typeName = "aiserver.v1.GetBackgroundComposerArtifactBytesRequest";
    GetBackgroundComposerArtifactBytesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerArtifactBytesResponse = class _GetBackgroundComposerArtifactBytesResponse extends Message {
      constructor(data) {
        super();
        this.content = new Uint8Array(0);
        this.contentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerArtifactBytesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerArtifactBytesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerArtifactBytesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerArtifactBytesResponse, a, b2);
      }
    };
    GetBackgroundComposerArtifactBytesResponse.runtime = proto3;
    GetBackgroundComposerArtifactBytesResponse.typeName = "aiserver.v1.GetBackgroundComposerArtifactBytesResponse";
    GetBackgroundComposerArtifactBytesResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "content_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReadBinaryFileRequest2 = class _ReadBinaryFileRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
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
    ReadBinaryFileRequest2.runtime = proto3;
    ReadBinaryFileRequest2.typeName = "aiserver.v1.ReadBinaryFileRequest";
    ReadBinaryFileRequest2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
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
    ReadBinaryFileResponse2 = class _ReadBinaryFileResponse extends Message {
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
    ReadBinaryFileResponse2.runtime = proto3;
    ReadBinaryFileResponse2.typeName = "aiserver.v1.ReadBinaryFileResponse";
    ReadBinaryFileResponse2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    StreamBackgroundComposerArtifactRequest = class _StreamBackgroundComposerArtifactRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBackgroundComposerArtifactRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBackgroundComposerArtifactRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBackgroundComposerArtifactRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBackgroundComposerArtifactRequest, a, b2);
      }
    };
    StreamBackgroundComposerArtifactRequest.runtime = proto3;
    StreamBackgroundComposerArtifactRequest.typeName = "aiserver.v1.StreamBackgroundComposerArtifactRequest";
    StreamBackgroundComposerArtifactRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StreamBackgroundComposerArtifactResponse = class _StreamBackgroundComposerArtifactResponse extends Message {
      constructor(data) {
        super();
        this.contentChunk = new Uint8Array(0);
        this.contentType = "";
        this.totalSize = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StreamBackgroundComposerArtifactResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StreamBackgroundComposerArtifactResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StreamBackgroundComposerArtifactResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StreamBackgroundComposerArtifactResponse, a, b2);
      }
    };
    StreamBackgroundComposerArtifactResponse.runtime = proto3;
    StreamBackgroundComposerArtifactResponse.typeName = "aiserver.v1.StreamBackgroundComposerArtifactResponse";
    StreamBackgroundComposerArtifactResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content_chunk",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "content_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "total_size",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    BackgroundComposerSharedArtifact = class _BackgroundComposerSharedArtifact extends Message {
      constructor(data) {
        super();
        this.artifactId = "";
        this.sourceBcId = "";
        this.sourceAbsolutePath = "";
        this.publicUrl = "";
        this.title = "";
        this.contentType = "";
        this.shareSource = "";
        this.createdAtMs = protoInt64.zero;
        this.updatedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerSharedArtifact().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerSharedArtifact().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerSharedArtifact().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerSharedArtifact, a, b2);
      }
    };
    BackgroundComposerSharedArtifact.runtime = proto3;
    BackgroundComposerSharedArtifact.typeName = "aiserver.v1.BackgroundComposerSharedArtifact";
    BackgroundComposerSharedArtifact.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "artifact_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "source_bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "source_absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "public_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "content_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "share_source",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "revoked_at_ms", kind: "scalar", T: 3, opt: true },
      {
        no: 9,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 10,
        name: "updated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ListSharedBackgroundComposerArtifactsRequest = class _ListSharedBackgroundComposerArtifactsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListSharedBackgroundComposerArtifactsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListSharedBackgroundComposerArtifactsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListSharedBackgroundComposerArtifactsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedBackgroundComposerArtifactsRequest, a, b2);
      }
    };
    ListSharedBackgroundComposerArtifactsRequest.runtime = proto3;
    ListSharedBackgroundComposerArtifactsRequest.typeName = "aiserver.v1.ListSharedBackgroundComposerArtifactsRequest";
    ListSharedBackgroundComposerArtifactsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListSharedBackgroundComposerArtifactsResponse = class _ListSharedBackgroundComposerArtifactsResponse extends Message {
      constructor(data) {
        super();
        this.artifacts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListSharedBackgroundComposerArtifactsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListSharedBackgroundComposerArtifactsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListSharedBackgroundComposerArtifactsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedBackgroundComposerArtifactsResponse, a, b2);
      }
    };
    ListSharedBackgroundComposerArtifactsResponse.runtime = proto3;
    ListSharedBackgroundComposerArtifactsResponse.typeName = "aiserver.v1.ListSharedBackgroundComposerArtifactsResponse";
    ListSharedBackgroundComposerArtifactsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "artifacts", kind: "message", T: BackgroundComposerSharedArtifact, repeated: true }
    ]);
    ShareBackgroundComposerArtifactRequest = class _ShareBackgroundComposerArtifactRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.absolutePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShareBackgroundComposerArtifactRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShareBackgroundComposerArtifactRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShareBackgroundComposerArtifactRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareBackgroundComposerArtifactRequest, a, b2);
      }
    };
    ShareBackgroundComposerArtifactRequest.runtime = proto3;
    ShareBackgroundComposerArtifactRequest.typeName = "aiserver.v1.ShareBackgroundComposerArtifactRequest";
    ShareBackgroundComposerArtifactRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "absolute_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "title", kind: "scalar", T: 9, opt: true }
    ]);
    ShareBackgroundComposerArtifactResponse = class _ShareBackgroundComposerArtifactResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShareBackgroundComposerArtifactResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShareBackgroundComposerArtifactResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShareBackgroundComposerArtifactResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareBackgroundComposerArtifactResponse, a, b2);
      }
    };
    ShareBackgroundComposerArtifactResponse.runtime = proto3;
    ShareBackgroundComposerArtifactResponse.typeName = "aiserver.v1.ShareBackgroundComposerArtifactResponse";
    ShareBackgroundComposerArtifactResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "artifact", kind: "message", T: BackgroundComposerSharedArtifact }
    ]);
    UnshareBackgroundComposerArtifactRequest = class _UnshareBackgroundComposerArtifactRequest extends Message {
      constructor(data) {
        super();
        this.artifactId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnshareBackgroundComposerArtifactRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnshareBackgroundComposerArtifactRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnshareBackgroundComposerArtifactRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareBackgroundComposerArtifactRequest, a, b2);
      }
    };
    UnshareBackgroundComposerArtifactRequest.runtime = proto3;
    UnshareBackgroundComposerArtifactRequest.typeName = "aiserver.v1.UnshareBackgroundComposerArtifactRequest";
    UnshareBackgroundComposerArtifactRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "artifact_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UnshareBackgroundComposerArtifactResponse = class _UnshareBackgroundComposerArtifactResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnshareBackgroundComposerArtifactResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnshareBackgroundComposerArtifactResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnshareBackgroundComposerArtifactResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareBackgroundComposerArtifactResponse, a, b2);
      }
    };
    UnshareBackgroundComposerArtifactResponse.runtime = proto3;
    UnshareBackgroundComposerArtifactResponse.typeName = "aiserver.v1.UnshareBackgroundComposerArtifactResponse";
    UnshareBackgroundComposerArtifactResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "artifact", kind: "message", T: BackgroundComposerSharedArtifact, opt: true }
    ]);
    GetPublicBackgroundComposerArtifactRequest = class _GetPublicBackgroundComposerArtifactRequest extends Message {
      constructor(data) {
        super();
        this.artifactId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPublicBackgroundComposerArtifactRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPublicBackgroundComposerArtifactRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPublicBackgroundComposerArtifactRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicBackgroundComposerArtifactRequest, a, b2);
      }
    };
    GetPublicBackgroundComposerArtifactRequest.runtime = proto3;
    GetPublicBackgroundComposerArtifactRequest.typeName = "aiserver.v1.GetPublicBackgroundComposerArtifactRequest";
    GetPublicBackgroundComposerArtifactRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "artifact_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPublicBackgroundComposerArtifactResponse = class _GetPublicBackgroundComposerArtifactResponse extends Message {
      constructor(data) {
        super();
        this.url = "";
        this.contentType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPublicBackgroundComposerArtifactResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPublicBackgroundComposerArtifactResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPublicBackgroundComposerArtifactResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPublicBackgroundComposerArtifactResponse, a, b2);
      }
    };
    GetPublicBackgroundComposerArtifactResponse.runtime = proto3;
    GetPublicBackgroundComposerArtifactResponse.typeName = "aiserver.v1.GetPublicBackgroundComposerArtifactResponse";
    GetPublicBackgroundComposerArtifactResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "content_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "title", kind: "scalar", T: 9, opt: true }
    ]);
    BackgroundComposerUserEgressPolicy = class _BackgroundComposerUserEgressPolicy extends Message {
      constructor(data) {
        super();
        this.allowlist = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerUserEgressPolicy().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerUserEgressPolicy().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerUserEgressPolicy().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerUserEgressPolicy, a, b2);
      }
    };
    BackgroundComposerUserEgressPolicy.runtime = proto3;
    BackgroundComposerUserEgressPolicy.typeName = "aiserver.v1.BackgroundComposerUserEgressPolicy";
    BackgroundComposerUserEgressPolicy.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "allowlist", kind: "scalar", T: 9, repeated: true }
    ]);
    BackgroundComposerQuickActionSubagentSlot = class _BackgroundComposerQuickActionSubagentSlot extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.label = "";
        this.templateId = "";
        this.subagentType = "";
        this.enabled = false;
        this.order = 0;
        this.executionMode = BackgroundComposerQuickActionExecutionMode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerQuickActionSubagentSlot().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerQuickActionSubagentSlot().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerQuickActionSubagentSlot().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSubagentSlot, a, b2);
      }
    };
    BackgroundComposerQuickActionSubagentSlot.runtime = proto3;
    BackgroundComposerQuickActionSubagentSlot.typeName = "aiserver.v1.BackgroundComposerQuickActionSubagentSlot";
    BackgroundComposerQuickActionSubagentSlot.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "template_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "subagent_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "order",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 7, name: "execution_mode", kind: "enum", T: proto3.getEnumType(BackgroundComposerQuickActionExecutionMode) }
    ]);
    BackgroundComposerQuickActionSubagentTemplate = class _BackgroundComposerQuickActionSubagentTemplate extends Message {
      constructor(data) {
        super();
        this.templateId = "";
        this.label = "";
        this.description = "";
        this.subagentType = "";
        this.scope = BackgroundComposerQuickActionSubagentTemplateScope.UNSPECIFIED;
        this.canEdit = false;
        this.canDelete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerQuickActionSubagentTemplate().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerQuickActionSubagentTemplate().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerQuickActionSubagentTemplate().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSubagentTemplate, a, b2);
      }
    };
    BackgroundComposerQuickActionSubagentTemplate.runtime = proto3;
    BackgroundComposerQuickActionSubagentTemplate.typeName = "aiserver.v1.BackgroundComposerQuickActionSubagentTemplate";
    BackgroundComposerQuickActionSubagentTemplate.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "template_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "label",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "subagent_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "prompt", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "scope", kind: "enum", T: proto3.getEnumType(BackgroundComposerQuickActionSubagentTemplateScope) },
      {
        no: 7,
        name: "can_edit",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 8,
        name: "can_delete",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 9, name: "icon_name", kind: "scalar", T: 9, opt: true }
    ]);
    BackgroundComposerQuickActionSubagentTemplateMutation = class _BackgroundComposerQuickActionSubagentTemplateMutation extends Message {
      constructor(data) {
        super();
        this.operation = BackgroundComposerQuickActionSubagentTemplateOperation.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerQuickActionSubagentTemplateMutation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerQuickActionSubagentTemplateMutation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerQuickActionSubagentTemplateMutation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSubagentTemplateMutation, a, b2);
      }
    };
    BackgroundComposerQuickActionSubagentTemplateMutation.runtime = proto3;
    BackgroundComposerQuickActionSubagentTemplateMutation.typeName = "aiserver.v1.BackgroundComposerQuickActionSubagentTemplateMutation";
    BackgroundComposerQuickActionSubagentTemplateMutation.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "operation", kind: "enum", T: proto3.getEnumType(BackgroundComposerQuickActionSubagentTemplateOperation) },
      { no: 2, name: "template", kind: "message", T: BackgroundComposerQuickActionSubagentTemplate }
    ]);
    BackgroundComposerQuickActionSettings = class _BackgroundComposerQuickActionSettings extends Message {
      constructor(data) {
        super();
        this.quickActionSubagentSlots = [];
        this.quickActionSubagentSlotsExplicitlySet = false;
        this.quickActionSubagentTemplates = [];
        this.quickActionSubagentTemplateMutations = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerQuickActionSettings().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerQuickActionSettings().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerQuickActionSettings().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerQuickActionSettings, a, b2);
      }
    };
    BackgroundComposerQuickActionSettings.runtime = proto3;
    BackgroundComposerQuickActionSettings.typeName = "aiserver.v1.BackgroundComposerQuickActionSettings";
    BackgroundComposerQuickActionSettings.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "quick_action_subagent_slots", kind: "message", T: BackgroundComposerQuickActionSubagentSlot, repeated: true },
      {
        no: 2,
        name: "quick_action_subagent_slots_explicitly_set",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "quick_action_subagent_catalog_version", kind: "scalar", T: 13, opt: true },
      { no: 4, name: "quick_action_subagent_templates", kind: "message", T: BackgroundComposerQuickActionSubagentTemplate, repeated: true },
      { no: 5, name: "quick_action_subagent_template_mutations", kind: "message", T: BackgroundComposerQuickActionSubagentTemplateMutation, repeated: true }
    ]);
    BackgroundComposerDefaultEnvironmentSetting = class _BackgroundComposerDefaultEnvironmentSetting extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerDefaultEnvironmentSetting().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerDefaultEnvironmentSetting().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerDefaultEnvironmentSetting().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerDefaultEnvironmentSetting, a, b2);
      }
    };
    BackgroundComposerDefaultEnvironmentSetting.runtime = proto3;
    BackgroundComposerDefaultEnvironmentSetting.typeName = "aiserver.v1.BackgroundComposerDefaultEnvironmentSetting";
    BackgroundComposerDefaultEnvironmentSetting.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "repo_config", kind: "message", T: EnvironmentRepoConfig, opt: true },
      { no: 2, name: "environment_public_id", kind: "scalar", T: 9, opt: true }
    ]);
    UpdateBackgroundComposerUserSettingsRequest = class _UpdateBackgroundComposerUserSettingsRequest extends Message {
      constructor(data) {
        super();
        this.defaultEnvironmentSettings = [];
        this.sidebarNamedAgentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateBackgroundComposerUserSettingsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateBackgroundComposerUserSettingsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateBackgroundComposerUserSettingsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerUserSettingsRequest, a, b2);
      }
    };
    UpdateBackgroundComposerUserSettingsRequest.runtime = proto3;
    UpdateBackgroundComposerUserSettingsRequest.typeName = "aiserver.v1.UpdateBackgroundComposerUserSettingsRequest";
    UpdateBackgroundComposerUserSettingsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "slack_notifications_for_web_enabled", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "ci_failure_followup_enabled", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "browser_use_enabled", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "auto_create_pr_setting", kind: "enum", T: proto3.getEnumType(AutoCreatePrSetting), opt: true },
      { no: 6, name: "pr_review_open_destination", kind: "enum", T: proto3.getEnumType(PrReviewOpenDestinationMode), opt: true },
      { no: 7, name: "github_artifact_posting", kind: "enum", T: proto3.getEnumType(GithubArtifactPostingMode), opt: true },
      { no: 8, name: "egress_protection_mode", kind: "enum", T: proto3.getEnumType(CloudAgentEgressProtectionMode), opt: true },
      { no: 9, name: "egress_policy", kind: "message", T: BackgroundComposerUserEgressPolicy, opt: true },
      { no: 10, name: "branch_prefix", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "quick_action_settings", kind: "message", T: BackgroundComposerQuickActionSettings, opt: true },
      { no: 12, name: "allow_private_workers", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "bc_id", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "default_environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "default_environment_settings", kind: "message", T: BackgroundComposerDefaultEnvironmentSetting, repeated: true },
      { no: 16, name: "remote_control_enabled", kind: "scalar", T: 8, opt: true },
      { no: 17, name: "pr_review_open_surface", kind: "enum", T: proto3.getEnumType(PrReviewOpenSurfaceMode), opt: true },
      { no: 18, name: "sidebar_named_agent_ids", kind: "scalar", T: 9, repeated: true },
      { no: 19, name: "sidebar_named_agent_ids_explicitly_set", kind: "scalar", T: 8, opt: true },
      { no: 20, name: "default_model_selection", kind: "message", T: CloudAgentModelSelection, opt: true },
      { no: 21, name: "ask_question_auto_answer_timeout_minutes", kind: "scalar", T: 5, opt: true }
    ]);
    UpdateBackgroundComposerUserSettingsResponse = class _UpdateBackgroundComposerUserSettingsResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdateBackgroundComposerUserSettingsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdateBackgroundComposerUserSettingsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdateBackgroundComposerUserSettingsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdateBackgroundComposerUserSettingsResponse, a, b2);
      }
    };
    UpdateBackgroundComposerUserSettingsResponse.runtime = proto3;
    UpdateBackgroundComposerUserSettingsResponse.typeName = "aiserver.v1.UpdateBackgroundComposerUserSettingsResponse";
    UpdateBackgroundComposerUserSettingsResponse.fields = proto3.util.newFieldList(() => []);
    GetBackgroundComposerUserSettingsRequest = class _GetBackgroundComposerUserSettingsRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerUserSettingsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerUserSettingsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerUserSettingsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerUserSettingsRequest, a, b2);
      }
    };
    GetBackgroundComposerUserSettingsRequest.runtime = proto3;
    GetBackgroundComposerUserSettingsRequest.typeName = "aiserver.v1.GetBackgroundComposerUserSettingsRequest";
    GetBackgroundComposerUserSettingsRequest.fields = proto3.util.newFieldList(() => []);
    GetBackgroundComposerUserSettingsResponse = class _GetBackgroundComposerUserSettingsResponse extends Message {
      constructor(data) {
        super();
        this.defaultEnvironmentSettings = [];
        this.sidebarNamedAgentIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerUserSettingsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerUserSettingsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerUserSettingsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerUserSettingsResponse, a, b2);
      }
    };
    GetBackgroundComposerUserSettingsResponse.runtime = proto3;
    GetBackgroundComposerUserSettingsResponse.typeName = "aiserver.v1.GetBackgroundComposerUserSettingsResponse";
    GetBackgroundComposerUserSettingsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "model_name", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "slack_notifications_for_web_enabled", kind: "scalar", T: 8, opt: true },
      { no: 3, name: "ci_failure_followup_enabled", kind: "scalar", T: 8, opt: true },
      { no: 4, name: "browser_use_enabled", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "auto_create_pr_setting", kind: "enum", T: proto3.getEnumType(AutoCreatePrSetting), opt: true },
      { no: 6, name: "pr_review_open_destination", kind: "enum", T: proto3.getEnumType(PrReviewOpenDestinationMode), opt: true },
      { no: 7, name: "github_artifact_posting", kind: "enum", T: proto3.getEnumType(GithubArtifactPostingMode), opt: true },
      { no: 8, name: "egress_protection_mode", kind: "enum", T: proto3.getEnumType(CloudAgentEgressProtectionMode), opt: true },
      { no: 9, name: "egress_policy", kind: "message", T: BackgroundComposerUserEgressPolicy, opt: true },
      { no: 10, name: "branch_prefix", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "quick_action_settings", kind: "message", T: BackgroundComposerQuickActionSettings, opt: true },
      { no: 12, name: "allow_private_workers", kind: "scalar", T: 8, opt: true },
      { no: 13, name: "default_environment_public_id", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "default_environment_settings", kind: "message", T: BackgroundComposerDefaultEnvironmentSetting, repeated: true },
      { no: 15, name: "remote_control_enabled", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "pr_review_open_surface", kind: "enum", T: proto3.getEnumType(PrReviewOpenSurfaceMode), opt: true },
      { no: 17, name: "sidebar_named_agent_ids", kind: "scalar", T: 9, repeated: true },
      { no: 18, name: "default_model_selection", kind: "message", T: CloudAgentModelSelection, opt: true },
      { no: 19, name: "ask_question_auto_answer_timeout_minutes", kind: "scalar", T: 5, opt: true }
    ]);
    GetRepositoryBranchesRequest = class _GetRepositoryBranchesRequest extends Message {
      constructor(data) {
        super();
        this.repoUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRepositoryBranchesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRepositoryBranchesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRepositoryBranchesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryBranchesRequest, a, b2);
      }
    };
    GetRepositoryBranchesRequest.runtime = proto3;
    GetRepositoryBranchesRequest.typeName = "aiserver.v1.GetRepositoryBranchesRequest";
    GetRepositoryBranchesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "page", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "query", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "only_user_branches", kind: "scalar", T: 8, opt: true },
      { no: 5, name: "team_id", kind: "scalar", T: 5, opt: true }
    ]);
    GetRepositoryBranchesResponse = class _GetRepositoryBranchesResponse extends Message {
      constructor(data) {
        super();
        this.branches = [];
        this.hasMore = false;
        this.page = 0;
        this.isEmptyRepo = false;
        this.bootstrapBranch = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRepositoryBranchesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRepositoryBranchesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRepositoryBranchesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryBranchesResponse, a, b2);
      }
    };
    GetRepositoryBranchesResponse.runtime = proto3;
    GetRepositoryBranchesResponse.typeName = "aiserver.v1.GetRepositoryBranchesResponse";
    GetRepositoryBranchesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "branches", kind: "message", T: GetRepositoryBranchesResponse_Branch, repeated: true },
      {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "page",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "is_empty_repo",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "bootstrap_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetRepositoryBranchesResponse_Branch = class _GetRepositoryBranchesResponse_Branch extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.isDefault = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetRepositoryBranchesResponse_Branch().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetRepositoryBranchesResponse_Branch().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetRepositoryBranchesResponse_Branch().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetRepositoryBranchesResponse_Branch, a, b2);
      }
    };
    GetRepositoryBranchesResponse_Branch.runtime = proto3;
    GetRepositoryBranchesResponse_Branch.typeName = "aiserver.v1.GetRepositoryBranchesResponse.Branch";
    GetRepositoryBranchesResponse_Branch.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "is_default",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetPullRequestMergeStatusRequest = class _GetPullRequestMergeStatusRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestMergeStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestMergeStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestMergeStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestMergeStatusRequest, a, b2);
      }
    };
    GetPullRequestMergeStatusRequest.runtime = proto3;
    GetPullRequestMergeStatusRequest.typeName = "aiserver.v1.GetPullRequestMergeStatusRequest";
    GetPullRequestMergeStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "include_behind_count", kind: "scalar", T: 8, opt: true }
    ]);
    GetPullRequestMergeStatusResponse = class _GetPullRequestMergeStatusResponse extends Message {
      constructor(data) {
        super();
        this.isMerged = false;
        this.isClosed = false;
        this.mergeableState = "";
        this.state = "";
        this.isDraft = false;
        this.title = "";
        this.baseBranch = "";
        this.behindBy = 0;
        this.canUpdateBranch = false;
        this.isAutoMergeEnabled = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestMergeStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestMergeStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestMergeStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestMergeStatusResponse, a, b2);
      }
    };
    GetPullRequestMergeStatusResponse.runtime = proto3;
    GetPullRequestMergeStatusResponse.typeName = "aiserver.v1.GetPullRequestMergeStatusResponse";
    GetPullRequestMergeStatusResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_merged",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "is_closed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "mergeable_state",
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
        name: "is_draft",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "behind_by",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 9,
        name: "can_update_branch",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 10,
        name: "is_auto_merge_enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 11, name: "viewer_can_enable_auto_merge", kind: "scalar", T: 8, opt: true }
    ]);
    GetDetailedPullRequestStatusRequest = class _GetDetailedPullRequestStatusRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDetailedPullRequestStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDetailedPullRequestStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDetailedPullRequestStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDetailedPullRequestStatusRequest, a, b2);
      }
    };
    GetDetailedPullRequestStatusRequest.runtime = proto3;
    GetDetailedPullRequestStatusRequest.typeName = "aiserver.v1.GetDetailedPullRequestStatusRequest";
    GetDetailedPullRequestStatusRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "cache_expiration_seconds", kind: "scalar", T: 5, opt: true }
    ]);
    PRDeploymentPreviewStatus = class _PRDeploymentPreviewStatus extends Message {
      constructor(data) {
        super();
        this.environmentUrl = "";
        this.logUrl = "";
        this.state = PRDeploymentStatusState.PR_DEPLOYMENT_STATUS_STATE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRDeploymentPreviewStatus().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRDeploymentPreviewStatus().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRDeploymentPreviewStatus().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRDeploymentPreviewStatus, a, b2);
      }
    };
    PRDeploymentPreviewStatus.runtime = proto3;
    PRDeploymentPreviewStatus.typeName = "aiserver.v1.PRDeploymentPreviewStatus";
    PRDeploymentPreviewStatus.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "log_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "state", kind: "enum", T: proto3.getEnumType(PRDeploymentStatusState) }
    ]);
    PRDeploymentPreview = class _PRDeploymentPreview extends Message {
      constructor(data) {
        super();
        this.environment = "";
        this.state = PRDeploymentState.PR_DEPLOYMENT_STATE_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRDeploymentPreview().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRDeploymentPreview().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRDeploymentPreview().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRDeploymentPreview, a, b2);
      }
    };
    PRDeploymentPreview.runtime = proto3;
    PRDeploymentPreview.typeName = "aiserver.v1.PRDeploymentPreview";
    PRDeploymentPreview.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "environment",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "state", kind: "enum", T: proto3.getEnumType(PRDeploymentState) },
      { no: 3, name: "latest_status", kind: "message", T: PRDeploymentPreviewStatus }
    ]);
    GetDetailedPullRequestStatusResponse = class _GetDetailedPullRequestStatusResponse extends Message {
      constructor(data) {
        super();
        this.isMerged = false;
        this.isClosed = false;
        this.mergeableState = "";
        this.state = "";
        this.isDraft = false;
        this.title = "";
        this.baseBranch = "";
        this.behindBy = 0;
        this.canUpdateBranch = false;
        this.isAutoMergeEnabled = false;
        this.deploymentPreviews = [];
        this.reviewers = [];
        this.requestedReviewers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetDetailedPullRequestStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetDetailedPullRequestStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetDetailedPullRequestStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetDetailedPullRequestStatusResponse, a, b2);
      }
    };
    GetDetailedPullRequestStatusResponse.runtime = proto3;
    GetDetailedPullRequestStatusResponse.typeName = "aiserver.v1.GetDetailedPullRequestStatusResponse";
    GetDetailedPullRequestStatusResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "is_merged",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "is_closed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "mergeable_state",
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
        name: "is_draft",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 6,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "base_branch",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "behind_by",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 9,
        name: "can_update_branch",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "check_status", kind: "message", T: PRCheckStatus, opt: true },
      { no: 11, name: "review_decision", kind: "scalar", T: 9, opt: true },
      {
        no: 12,
        name: "is_auto_merge_enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 13, name: "head_sha", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "base_sha", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "viewer_can_enable_auto_merge", kind: "scalar", T: 8, opt: true },
      { no: 16, name: "deployment_previews", kind: "message", T: PRDeploymentPreview, repeated: true },
      { no: 17, name: "additions", kind: "scalar", T: 5, opt: true },
      { no: 18, name: "deletions", kind: "scalar", T: 5, opt: true },
      { no: 19, name: "commit_count", kind: "scalar", T: 5, opt: true },
      { no: 20, name: "review_count", kind: "scalar", T: 5, opt: true },
      { no: 21, name: "reviewers", kind: "message", T: PRReviewSummary, repeated: true },
      { no: 22, name: "requested_reviewers", kind: "message", T: PRRequestedReviewer, repeated: true }
    ]);
    PRReviewSummary = class _PRReviewSummary extends Message {
      constructor(data) {
        super();
        this.authorLogin = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRReviewSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRReviewSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRReviewSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRReviewSummary, a, b2);
      }
    };
    PRReviewSummary.runtime = proto3;
    PRReviewSummary.typeName = "aiserver.v1.PRReviewSummary";
    PRReviewSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "author_login",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "author_name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "author_avatar_url", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "state", kind: "scalar", T: 9, opt: true }
    ]);
    PRRequestedReviewer = class _PRRequestedReviewer extends Message {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRRequestedReviewer().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRRequestedReviewer().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRRequestedReviewer().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRRequestedReviewer, a, b2);
      }
    };
    PRRequestedReviewer.runtime = proto3;
    PRRequestedReviewer.typeName = "aiserver.v1.PRRequestedReviewer";
    PRRequestedReviewer.fields = proto3.util.newFieldList(() => [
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
    CheckPullRequestMergeabilityRequest = class _CheckPullRequestMergeabilityRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckPullRequestMergeabilityRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckPullRequestMergeabilityRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckPullRequestMergeabilityRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckPullRequestMergeabilityRequest, a, b2);
      }
    };
    CheckPullRequestMergeabilityRequest.runtime = proto3;
    CheckPullRequestMergeabilityRequest.typeName = "aiserver.v1.CheckPullRequestMergeabilityRequest";
    CheckPullRequestMergeabilityRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CheckPullRequestMergeabilityResponse = class _CheckPullRequestMergeabilityResponse extends Message {
      constructor(data) {
        super();
        this.canMerge = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CheckPullRequestMergeabilityResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CheckPullRequestMergeabilityResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CheckPullRequestMergeabilityResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CheckPullRequestMergeabilityResponse, a, b2);
      }
    };
    CheckPullRequestMergeabilityResponse.runtime = proto3;
    CheckPullRequestMergeabilityResponse.typeName = "aiserver.v1.CheckPullRequestMergeabilityResponse";
    CheckPullRequestMergeabilityResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "can_merge",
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
      { no: 3, name: "mergeable_state", kind: "scalar", T: 9, opt: true }
    ]);
    PRReviewComment = class _PRReviewComment extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.authorLogin = "";
        this.avatarUrl = "";
        this.body = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRReviewComment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRReviewComment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRReviewComment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRReviewComment, a, b2);
      }
    };
    PRReviewComment.runtime = proto3;
    PRReviewComment.typeName = "aiserver.v1.PRReviewComment";
    PRReviewComment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "author_login",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "avatar_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "diff_hunk", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "body_html", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "author_name", kind: "scalar", T: 9, opt: true }
    ]);
    PRReviewThread = class _PRReviewThread extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.path = "";
        this.diffSide = "";
        this.isResolved = false;
        this.isOutdated = false;
        this.comments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRReviewThread().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRReviewThread().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRReviewThread().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRReviewThread, a, b2);
      }
    };
    PRReviewThread.runtime = proto3;
    PRReviewThread.typeName = "aiserver.v1.PRReviewThread";
    PRReviewThread.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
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
      { no: 3, name: "line", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "start_line", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "original_line", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "original_start_line", kind: "scalar", T: 5, opt: true },
      {
        no: 7,
        name: "diff_side",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "is_resolved",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 9,
        name: "is_outdated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "comments", kind: "message", T: PRReviewComment, repeated: true },
      { no: 11, name: "pull_request_review_id", kind: "scalar", T: 9, opt: true }
    ]);
    PRTopLevelComment = class _PRTopLevelComment extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.authorLogin = "";
        this.avatarUrl = "";
        this.body = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRTopLevelComment().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRTopLevelComment().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRTopLevelComment().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRTopLevelComment, a, b2);
      }
    };
    PRTopLevelComment.runtime = proto3;
    PRTopLevelComment.typeName = "aiserver.v1.PRTopLevelComment";
    PRTopLevelComment.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "author_login",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "avatar_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "body_html", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "author_name", kind: "scalar", T: 9, opt: true }
    ]);
    PRCommitUser = class _PRCommitUser extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRCommitUser().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRCommitUser().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRCommitUser().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCommitUser, a, b2);
      }
    };
    PRCommitUser.runtime = proto3;
    PRCommitUser.typeName = "aiserver.v1.PRCommitUser";
    PRCommitUser.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "email", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "avatar_url", kind: "scalar", T: 9, opt: true }
    ]);
    PRCommit = class _PRCommit extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.committedDate = "";
        this.additions = 0;
        this.deletions = 0;
        this.authors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRCommit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRCommit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRCommit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRCommit, a, b2);
      }
    };
    PRCommit.runtime = proto3;
    PRCommit.typeName = "aiserver.v1.PRCommit";
    PRCommit.fields = proto3.util.newFieldList(() => [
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
      {
        no: 3,
        name: "committed_date",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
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
      { no: 7, name: "author", kind: "message", T: PRCommitUser },
      { no: 8, name: "committer", kind: "message", T: PRCommitUser },
      { no: 9, name: "authors", kind: "message", T: PRCommitUser, repeated: true }
    ]);
    GetPullRequestDiscussionsRequest = class _GetPullRequestDiscussionsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestDiscussionsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestDiscussionsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestDiscussionsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiscussionsRequest, a, b2);
      }
    };
    GetPullRequestDiscussionsRequest.runtime = proto3;
    GetPullRequestDiscussionsRequest.typeName = "aiserver.v1.GetPullRequestDiscussionsRequest";
    GetPullRequestDiscussionsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "skip_cache", kind: "scalar", T: 8, opt: true }
    ]);
    GetPullRequestDiscussionsResponse = class _GetPullRequestDiscussionsResponse extends Message {
      constructor(data) {
        super();
        this.threads = [];
        this.topLevelComments = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestDiscussionsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestDiscussionsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestDiscussionsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestDiscussionsResponse, a, b2);
      }
    };
    GetPullRequestDiscussionsResponse.runtime = proto3;
    GetPullRequestDiscussionsResponse.typeName = "aiserver.v1.GetPullRequestDiscussionsResponse";
    GetPullRequestDiscussionsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "threads", kind: "message", T: PRReviewThread, repeated: true },
      { no: 2, name: "top_level_comments", kind: "message", T: PRTopLevelComment, repeated: true },
      { no: 3, name: "check_status", kind: "message", T: PRCheckStatus, opt: true }
    ]);
    GetPullRequestCommitsRequest = class _GetPullRequestCommitsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestCommitsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestCommitsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestCommitsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCommitsRequest, a, b2);
      }
    };
    GetPullRequestCommitsRequest.runtime = proto3;
    GetPullRequestCommitsRequest.typeName = "aiserver.v1.GetPullRequestCommitsRequest";
    GetPullRequestCommitsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "after_cursor", kind: "scalar", T: 9, opt: true }
    ]);
    GetPullRequestCommitsResponse = class _GetPullRequestCommitsResponse extends Message {
      constructor(data) {
        super();
        this.commits = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestCommitsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestCommitsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestCommitsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestCommitsResponse, a, b2);
      }
    };
    GetPullRequestCommitsResponse.runtime = proto3;
    GetPullRequestCommitsResponse.typeName = "aiserver.v1.GetPullRequestCommitsResponse";
    GetPullRequestCommitsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "commits", kind: "message", T: PRCommit, repeated: true },
      {
        no: 2,
        name: "has_next_page",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "end_cursor", kind: "scalar", T: 9, opt: true }
    ]);
    GetPullRequestTimelineEventsRequest = class _GetPullRequestTimelineEventsRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestTimelineEventsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestTimelineEventsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestTimelineEventsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestTimelineEventsRequest, a, b2);
      }
    };
    GetPullRequestTimelineEventsRequest.runtime = proto3;
    GetPullRequestTimelineEventsRequest.typeName = "aiserver.v1.GetPullRequestTimelineEventsRequest";
    GetPullRequestTimelineEventsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "page", kind: "scalar", T: 5, opt: true }
    ]);
    GetPullRequestTimelineEventsResponse = class _GetPullRequestTimelineEventsResponse extends Message {
      constructor(data) {
        super();
        this.events = [];
        this.hasNextPage = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPullRequestTimelineEventsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPullRequestTimelineEventsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPullRequestTimelineEventsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPullRequestTimelineEventsResponse, a, b2);
      }
    };
    GetPullRequestTimelineEventsResponse.runtime = proto3;
    GetPullRequestTimelineEventsResponse.typeName = "aiserver.v1.GetPullRequestTimelineEventsResponse";
    GetPullRequestTimelineEventsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "events", kind: "message", T: PRTimelineEvent, repeated: true },
      {
        no: 2,
        name: "has_next_page",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "next_page", kind: "scalar", T: 5, opt: true }
    ]);
    PRTimelineEvent = class _PRTimelineEvent extends Message {
      constructor(data) {
        super();
        this.id = "";
        this.eventType = "";
        this.createdAt = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRTimelineEvent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRTimelineEvent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRTimelineEvent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRTimelineEvent, a, b2);
      }
    };
    PRTimelineEvent.runtime = proto3;
    PRTimelineEvent.typeName = "aiserver.v1.PRTimelineEvent";
    PRTimelineEvent.fields = proto3.util.newFieldList(() => [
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
      { no: 4, name: "actor", kind: "message", T: PRTimelineActor, opt: true },
      { no: 5, name: "label", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "body", kind: "scalar", T: 9, opt: true }
    ]);
    PRTimelineActor = class _PRTimelineActor extends Message {
      constructor(data) {
        super();
        this.login = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PRTimelineActor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PRTimelineActor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PRTimelineActor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PRTimelineActor, a, b2);
      }
    };
    PRTimelineActor.runtime = proto3;
    PRTimelineActor.typeName = "aiserver.v1.PRTimelineActor";
    PRTimelineActor.fields = proto3.util.newFieldList(() => [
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
    ReplyToReviewThreadRequest = class _ReplyToReviewThreadRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.threadId = "";
        this.body = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReplyToReviewThreadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReplyToReviewThreadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReplyToReviewThreadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplyToReviewThreadRequest, a, b2);
      }
    };
    ReplyToReviewThreadRequest.runtime = proto3;
    ReplyToReviewThreadRequest.typeName = "aiserver.v1.ReplyToReviewThreadRequest";
    ReplyToReviewThreadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "thread_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReplyToReviewThreadResponse = class _ReplyToReviewThreadResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReplyToReviewThreadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReplyToReviewThreadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReplyToReviewThreadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReplyToReviewThreadResponse, a, b2);
      }
    };
    ReplyToReviewThreadResponse.runtime = proto3;
    ReplyToReviewThreadResponse.typeName = "aiserver.v1.ReplyToReviewThreadResponse";
    ReplyToReviewThreadResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "thread", kind: "message", T: PRReviewThread, opt: true }
    ]);
    ResolveReviewThreadRequest = class _ResolveReviewThreadRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.threadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResolveReviewThreadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResolveReviewThreadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResolveReviewThreadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveReviewThreadRequest, a, b2);
      }
    };
    ResolveReviewThreadRequest.runtime = proto3;
    ResolveReviewThreadRequest.typeName = "aiserver.v1.ResolveReviewThreadRequest";
    ResolveReviewThreadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "thread_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ResolveReviewThreadResponse = class _ResolveReviewThreadResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ResolveReviewThreadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ResolveReviewThreadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ResolveReviewThreadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ResolveReviewThreadResponse, a, b2);
      }
    };
    ResolveReviewThreadResponse.runtime = proto3;
    ResolveReviewThreadResponse.typeName = "aiserver.v1.ResolveReviewThreadResponse";
    ResolveReviewThreadResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    UnresolveReviewThreadRequest = class _UnresolveReviewThreadRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.threadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnresolveReviewThreadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnresolveReviewThreadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnresolveReviewThreadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnresolveReviewThreadRequest, a, b2);
      }
    };
    UnresolveReviewThreadRequest.runtime = proto3;
    UnresolveReviewThreadRequest.typeName = "aiserver.v1.UnresolveReviewThreadRequest";
    UnresolveReviewThreadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "thread_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UnresolveReviewThreadResponse = class _UnresolveReviewThreadResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnresolveReviewThreadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnresolveReviewThreadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnresolveReviewThreadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnresolveReviewThreadResponse, a, b2);
      }
    };
    UnresolveReviewThreadResponse.runtime = proto3;
    UnresolveReviewThreadResponse.typeName = "aiserver.v1.UnresolveReviewThreadResponse";
    UnresolveReviewThreadResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DeletePullRequestReviewCommentRequest = class _DeletePullRequestReviewCommentRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.commentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePullRequestReviewCommentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePullRequestReviewCommentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePullRequestReviewCommentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePullRequestReviewCommentRequest, a, b2);
      }
    };
    DeletePullRequestReviewCommentRequest.runtime = proto3;
    DeletePullRequestReviewCommentRequest.typeName = "aiserver.v1.DeletePullRequestReviewCommentRequest";
    DeletePullRequestReviewCommentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "comment_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "comment_kind", kind: "scalar", T: 9, opt: true }
    ]);
    DeletePullRequestReviewCommentResponse = class _DeletePullRequestReviewCommentResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePullRequestReviewCommentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePullRequestReviewCommentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePullRequestReviewCommentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePullRequestReviewCommentResponse, a, b2);
      }
    };
    DeletePullRequestReviewCommentResponse.runtime = proto3;
    DeletePullRequestReviewCommentResponse.typeName = "aiserver.v1.DeletePullRequestReviewCommentResponse";
    DeletePullRequestReviewCommentResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "success",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AddPullRequestReviewCommentRequest = class _AddPullRequestReviewCommentRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        this.path = "";
        this.body = "";
        this.line = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddPullRequestReviewCommentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddPullRequestReviewCommentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddPullRequestReviewCommentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddPullRequestReviewCommentRequest, a, b2);
      }
    };
    AddPullRequestReviewCommentRequest.runtime = proto3;
    AddPullRequestReviewCommentRequest.typeName = "aiserver.v1.AddPullRequestReviewCommentRequest";
    AddPullRequestReviewCommentRequest.fields = proto3.util.newFieldList(() => [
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
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "start_line", kind: "scalar", T: 5, opt: true },
      { no: 6, name: "diff_side", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "commit_oid", kind: "scalar", T: 9, opt: true }
    ]);
    AddPullRequestReviewCommentResponse = class _AddPullRequestReviewCommentResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AddPullRequestReviewCommentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AddPullRequestReviewCommentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AddPullRequestReviewCommentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AddPullRequestReviewCommentResponse, a, b2);
      }
    };
    AddPullRequestReviewCommentResponse.runtime = proto3;
    AddPullRequestReviewCommentResponse.typeName = "aiserver.v1.AddPullRequestReviewCommentResponse";
    AddPullRequestReviewCommentResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "thread", kind: "message", T: PRReviewThread, opt: true }
    ]);
    MergePullRequestRequest = class _MergePullRequestRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MergePullRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MergePullRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MergePullRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergePullRequestRequest, a, b2);
      }
    };
    MergePullRequestRequest.runtime = proto3;
    MergePullRequestRequest.typeName = "aiserver.v1.MergePullRequestRequest";
    MergePullRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "merge_method", kind: "scalar", T: 9, opt: true }
    ]);
    MergePullRequestResponse = class _MergePullRequestResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MergePullRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MergePullRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MergePullRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MergePullRequestResponse, a, b2);
      }
    };
    MergePullRequestResponse.runtime = proto3;
    MergePullRequestResponse.typeName = "aiserver.v1.MergePullRequestResponse";
    MergePullRequestResponse.fields = proto3.util.newFieldList(() => [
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
    EnablePullRequestAutoMergeRequest = class _EnablePullRequestAutoMergeRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnablePullRequestAutoMergeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnablePullRequestAutoMergeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnablePullRequestAutoMergeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnablePullRequestAutoMergeRequest, a, b2);
      }
    };
    EnablePullRequestAutoMergeRequest.runtime = proto3;
    EnablePullRequestAutoMergeRequest.typeName = "aiserver.v1.EnablePullRequestAutoMergeRequest";
    EnablePullRequestAutoMergeRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "merge_method", kind: "scalar", T: 9, opt: true }
    ]);
    EnablePullRequestAutoMergeResponse = class _EnablePullRequestAutoMergeResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnablePullRequestAutoMergeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnablePullRequestAutoMergeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnablePullRequestAutoMergeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnablePullRequestAutoMergeResponse, a, b2);
      }
    };
    EnablePullRequestAutoMergeResponse.runtime = proto3;
    EnablePullRequestAutoMergeResponse.typeName = "aiserver.v1.EnablePullRequestAutoMergeResponse";
    EnablePullRequestAutoMergeResponse.fields = proto3.util.newFieldList(() => [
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
    DisablePullRequestAutoMergeRequest = class _DisablePullRequestAutoMergeRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DisablePullRequestAutoMergeRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DisablePullRequestAutoMergeRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DisablePullRequestAutoMergeRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisablePullRequestAutoMergeRequest, a, b2);
      }
    };
    DisablePullRequestAutoMergeRequest.runtime = proto3;
    DisablePullRequestAutoMergeRequest.typeName = "aiserver.v1.DisablePullRequestAutoMergeRequest";
    DisablePullRequestAutoMergeRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DisablePullRequestAutoMergeResponse = class _DisablePullRequestAutoMergeResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DisablePullRequestAutoMergeResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DisablePullRequestAutoMergeResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DisablePullRequestAutoMergeResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DisablePullRequestAutoMergeResponse, a, b2);
      }
    };
    DisablePullRequestAutoMergeResponse.runtime = proto3;
    DisablePullRequestAutoMergeResponse.typeName = "aiserver.v1.DisablePullRequestAutoMergeResponse";
    DisablePullRequestAutoMergeResponse.fields = proto3.util.newFieldList(() => [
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
    EnvironmentPort = class _EnvironmentPort extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.port = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnvironmentPort().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnvironmentPort().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnvironmentPort().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnvironmentPort, a, b2);
      }
    };
    EnvironmentPort.runtime = proto3;
    EnvironmentPort.typeName = "aiserver.v1.EnvironmentPort";
    EnvironmentPort.fields = proto3.util.newFieldList(() => [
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
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    RegisterPushNotificationTokenRequest = class _RegisterPushNotificationTokenRequest extends Message {
      constructor(data) {
        super();
        this.token = "";
        this.platform = PushPlatform.UNSPECIFIED;
        this.deviceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RegisterPushNotificationTokenRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RegisterPushNotificationTokenRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RegisterPushNotificationTokenRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPushNotificationTokenRequest, a, b2);
      }
    };
    RegisterPushNotificationTokenRequest.runtime = proto3;
    RegisterPushNotificationTokenRequest.typeName = "aiserver.v1.RegisterPushNotificationTokenRequest";
    RegisterPushNotificationTokenRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "platform", kind: "enum", T: proto3.getEnumType(PushPlatform) },
      {
        no: 3,
        name: "device_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RegisterPushNotificationTokenResponse = class _RegisterPushNotificationTokenResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RegisterPushNotificationTokenResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RegisterPushNotificationTokenResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RegisterPushNotificationTokenResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPushNotificationTokenResponse, a, b2);
      }
    };
    RegisterPushNotificationTokenResponse.runtime = proto3;
    RegisterPushNotificationTokenResponse.typeName = "aiserver.v1.RegisterPushNotificationTokenResponse";
    RegisterPushNotificationTokenResponse.fields = proto3.util.newFieldList(() => []);
    DeletePushNotificationTokenRequest = class _DeletePushNotificationTokenRequest extends Message {
      constructor(data) {
        super();
        this.deviceId = "";
        this.platform = PushPlatform.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePushNotificationTokenRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePushNotificationTokenRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePushNotificationTokenRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePushNotificationTokenRequest, a, b2);
      }
    };
    DeletePushNotificationTokenRequest.runtime = proto3;
    DeletePushNotificationTokenRequest.typeName = "aiserver.v1.DeletePushNotificationTokenRequest";
    DeletePushNotificationTokenRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "device_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "platform", kind: "enum", T: proto3.getEnumType(PushPlatform) }
    ]);
    DeletePushNotificationTokenResponse = class _DeletePushNotificationTokenResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeletePushNotificationTokenResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeletePushNotificationTokenResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeletePushNotificationTokenResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeletePushNotificationTokenResponse, a, b2);
      }
    };
    DeletePushNotificationTokenResponse.runtime = proto3;
    DeletePushNotificationTokenResponse.typeName = "aiserver.v1.DeletePushNotificationTokenResponse";
    DeletePushNotificationTokenResponse.fields = proto3.util.newFieldList(() => []);
    LiveActivityAgentEntry = class _LiveActivityAgentEntry extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.title = "";
        this.status = BackgroundComposerStatus.UNSPECIFIED;
        this.startedAtEpochSeconds = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LiveActivityAgentEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LiveActivityAgentEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LiveActivityAgentEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LiveActivityAgentEntry, a, b2);
      }
    };
    LiveActivityAgentEntry.runtime = proto3;
    LiveActivityAgentEntry.typeName = "aiserver.v1.LiveActivityAgentEntry";
    LiveActivityAgentEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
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
      },
      { no: 3, name: "status", kind: "enum", T: proto3.getEnumType(BackgroundComposerStatus) },
      {
        no: 4,
        name: "started_at_epoch_seconds",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "repo_label", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "finished_at_epoch_seconds", kind: "scalar", T: 3, opt: true },
      { no: 8, name: "result_type", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "lines_added", kind: "scalar", T: 5, opt: true },
      { no: 10, name: "lines_removed", kind: "scalar", T: 5, opt: true },
      { no: 11, name: "changed_files", kind: "scalar", T: 5, opt: true }
    ]);
    LiveActivityContentState = class _LiveActivityContentState extends Message {
      constructor(data) {
        super();
        this.agents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LiveActivityContentState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LiveActivityContentState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LiveActivityContentState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LiveActivityContentState, a, b2);
      }
    };
    LiveActivityContentState.runtime = proto3;
    LiveActivityContentState.typeName = "aiserver.v1.LiveActivityContentState";
    LiveActivityContentState.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "agents", kind: "message", T: LiveActivityAgentEntry, repeated: true }
    ]);
    SyncLiveActivityRequest = class _SyncLiveActivityRequest extends Message {
      constructor(data) {
        super();
        this.deviceId = "";
        this.platform = PushPlatform.UNSPECIFIED;
        this.activityPushToken = "";
        this.stateVersion = protoInt64.zero;
        this.bundleId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SyncLiveActivityRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SyncLiveActivityRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SyncLiveActivityRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncLiveActivityRequest, a, b2);
      }
    };
    SyncLiveActivityRequest.runtime = proto3;
    SyncLiveActivityRequest.typeName = "aiserver.v1.SyncLiveActivityRequest";
    SyncLiveActivityRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "device_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "platform", kind: "enum", T: proto3.getEnumType(PushPlatform) },
      {
        no: 3,
        name: "activity_push_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "content_state", kind: "message", T: LiveActivityContentState },
      {
        no: 5,
        name: "state_version",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      {
        no: 6,
        name: "bundle_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    SyncLiveActivityResponse = class _SyncLiveActivityResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SyncLiveActivityResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SyncLiveActivityResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SyncLiveActivityResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SyncLiveActivityResponse, a, b2);
      }
    };
    SyncLiveActivityResponse.runtime = proto3;
    SyncLiveActivityResponse.typeName = "aiserver.v1.SyncLiveActivityResponse";
    SyncLiveActivityResponse.fields = proto3.util.newFieldList(() => []);
    DeleteLiveActivityRequest = class _DeleteLiveActivityRequest extends Message {
      constructor(data) {
        super();
        this.deviceId = "";
        this.platform = PushPlatform.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteLiveActivityRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteLiveActivityRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteLiveActivityRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteLiveActivityRequest, a, b2);
      }
    };
    DeleteLiveActivityRequest.runtime = proto3;
    DeleteLiveActivityRequest.typeName = "aiserver.v1.DeleteLiveActivityRequest";
    DeleteLiveActivityRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "device_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "platform", kind: "enum", T: proto3.getEnumType(PushPlatform) }
    ]);
    DeleteLiveActivityResponse = class _DeleteLiveActivityResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteLiveActivityResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteLiveActivityResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteLiveActivityResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteLiveActivityResponse, a, b2);
      }
    };
    DeleteLiveActivityResponse.runtime = proto3;
    DeleteLiveActivityResponse.typeName = "aiserver.v1.DeleteLiveActivityResponse";
    DeleteLiveActivityResponse.fields = proto3.util.newFieldList(() => []);
    VerifyBackgroundComposerAccessRequest = class _VerifyBackgroundComposerAccessRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.accessType = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VerifyBackgroundComposerAccessRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VerifyBackgroundComposerAccessRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VerifyBackgroundComposerAccessRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyBackgroundComposerAccessRequest, a, b2);
      }
    };
    VerifyBackgroundComposerAccessRequest.runtime = proto3;
    VerifyBackgroundComposerAccessRequest.typeName = "aiserver.v1.VerifyBackgroundComposerAccessRequest";
    VerifyBackgroundComposerAccessRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "access_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    VerifyBackgroundComposerAccessResponse = class _VerifyBackgroundComposerAccessResponse extends Message {
      constructor(data) {
        super();
        this.hasAccess = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VerifyBackgroundComposerAccessResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VerifyBackgroundComposerAccessResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VerifyBackgroundComposerAccessResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VerifyBackgroundComposerAccessResponse, a, b2);
      }
    };
    VerifyBackgroundComposerAccessResponse.runtime = proto3;
    VerifyBackgroundComposerAccessResponse.typeName = "aiserver.v1.VerifyBackgroundComposerAccessResponse";
    VerifyBackgroundComposerAccessResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "has_access",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ConvertPullRequestFromDraftRequest = class _ConvertPullRequestFromDraftRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ConvertPullRequestFromDraftRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ConvertPullRequestFromDraftRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ConvertPullRequestFromDraftRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertPullRequestFromDraftRequest, a, b2);
      }
    };
    ConvertPullRequestFromDraftRequest.runtime = proto3;
    ConvertPullRequestFromDraftRequest.typeName = "aiserver.v1.ConvertPullRequestFromDraftRequest";
    ConvertPullRequestFromDraftRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "pr_url", kind: "scalar", T: 9, opt: true }
    ]);
    ConvertPullRequestFromDraftResponse = class _ConvertPullRequestFromDraftResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ConvertPullRequestFromDraftResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ConvertPullRequestFromDraftResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ConvertPullRequestFromDraftResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConvertPullRequestFromDraftResponse, a, b2);
      }
    };
    ConvertPullRequestFromDraftResponse.runtime = proto3;
    ConvertPullRequestFromDraftResponse.typeName = "aiserver.v1.ConvertPullRequestFromDraftResponse";
    ConvertPullRequestFromDraftResponse.fields = proto3.util.newFieldList(() => [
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
    UpdatePullRequestBranchRequest = class _UpdatePullRequestBranchRequest extends Message {
      constructor(data) {
        super();
        this.prUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdatePullRequestBranchRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdatePullRequestBranchRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdatePullRequestBranchRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePullRequestBranchRequest, a, b2);
      }
    };
    UpdatePullRequestBranchRequest.runtime = proto3;
    UpdatePullRequestBranchRequest.typeName = "aiserver.v1.UpdatePullRequestBranchRequest";
    UpdatePullRequestBranchRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "pr_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UpdatePullRequestBranchResponse = class _UpdatePullRequestBranchResponse extends Message {
      constructor(data) {
        super();
        this.success = false;
        this.error = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UpdatePullRequestBranchResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UpdatePullRequestBranchResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UpdatePullRequestBranchResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UpdatePullRequestBranchResponse, a, b2);
      }
    };
    UpdatePullRequestBranchResponse.runtime = proto3;
    UpdatePullRequestBranchResponse.typeName = "aiserver.v1.UpdatePullRequestBranchResponse";
    UpdatePullRequestBranchResponse.fields = proto3.util.newFieldList(() => [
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
      { no: 3, name: "new_head_sha", kind: "scalar", T: 9, opt: true }
    ]);
    CloudAgentStatePersistedMetadata = class _CloudAgentStatePersistedMetadata extends Message {
      constructor(data) {
        super();
        this.cloudAgentStateBlobId = new Uint8Array(0);
        this.offsetKey = "";
        this.timestampMs = 0;
        this.workflowStatus = CloudAgentWorkflowStatus.UNSPECIFIED;
        this.version = CloudAgentStatePersistedMetadata_PersistedMetadataVersion.PERSISTED_METADATA_VERSION_UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentStatePersistedMetadata().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentStatePersistedMetadata().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentStatePersistedMetadata().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentStatePersistedMetadata, a, b2);
      }
    };
    CloudAgentStatePersistedMetadata.runtime = proto3;
    CloudAgentStatePersistedMetadata.typeName = "aiserver.v1.CloudAgentStatePersistedMetadata";
    CloudAgentStatePersistedMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cloud_agent_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "timestamp_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 4, name: "workflow_status", kind: "enum", T: proto3.getEnumType(CloudAgentWorkflowStatus) },
      { no: 5, name: "version", kind: "enum", T: proto3.getEnumType(CloudAgentStatePersistedMetadata_PersistedMetadataVersion) }
    ]);
    (function(CloudAgentStatePersistedMetadata_PersistedMetadataVersion2) {
      CloudAgentStatePersistedMetadata_PersistedMetadataVersion2[CloudAgentStatePersistedMetadata_PersistedMetadataVersion2["PERSISTED_METADATA_VERSION_UNSPECIFIED"] = 0] = "PERSISTED_METADATA_VERSION_UNSPECIFIED";
      CloudAgentStatePersistedMetadata_PersistedMetadataVersion2[CloudAgentStatePersistedMetadata_PersistedMetadataVersion2["PERSISTED_METADATA_VERSION_1"] = 1] = "PERSISTED_METADATA_VERSION_1";
    })(CloudAgentStatePersistedMetadata_PersistedMetadataVersion || (CloudAgentStatePersistedMetadata_PersistedMetadataVersion = {}));
    proto3.util.setEnumType(CloudAgentStatePersistedMetadata_PersistedMetadataVersion, "aiserver.v1.CloudAgentStatePersistedMetadata.PersistedMetadataVersion", [
      { no: 0, name: "PERSISTED_METADATA_VERSION_UNSPECIFIED" },
      { no: 1, name: "PERSISTED_METADATA_VERSION_1" }
    ]);
    CloudAgentState = class _CloudAgentState extends Message {
      constructor(data) {
        super();
        this.numPriorInteractionUpdates = 0;
        this.prBody = new Uint8Array(0);
        this.summary = new Uint8Array(0);
        this.branchName = new Uint8Array(0);
        this.prUrl = new Uint8Array(0);
        this.agentName = new Uint8Array(0);
        this.lastInteractionUpdateOffsetKey = "";
        this.config = new Uint8Array(0);
        this.originalPromptBlobId = new Uint8Array(0);
        this.repositoryInfoBlobId = new Uint8Array(0);
        this.originalConversationActionBlobId = new Uint8Array(0);
        this.videoAnnotationsBlobId = new Uint8Array(0);
        this.turnStartTodoIds = [];
        this.commits = [];
        this.numCompletedTurns = 0;
        this.startRequestBlobId = new Uint8Array(0);
        this.commitReminderStateBlobId = new Uint8Array(0);
        this.grindModeTrackingStateBlobId = new Uint8Array(0);
        this.workflowControlStateBlobId = new Uint8Array(0);
        this.workerCreations = [];
        this.resolvedEgressPolicyBlobId = new Uint8Array(0);
        this.pendingPrBlobId = new Uint8Array(0);
        this.nextTurnSystemRemindersBlobId = new Uint8Array(0);
        this.cloudPluginManifestBlobId = new Uint8Array(0);
        this.perBranchOptimizedDiffs = {};
        this.startupWarnings = [];
        this.pendingSummarizationStateBlobId = new Uint8Array(0);
        this.pendingSummarizationSnapshotBlobId = new Uint8Array(0);
        this.admittedCustomModeStateBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentState, a, b2);
      }
    };
    CloudAgentState.runtime = proto3;
    CloudAgentState.typeName = "aiserver.v1.CloudAgentState";
    CloudAgentState.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation_state", kind: "message", T: ConversationStateStructure },
      {
        no: 2,
        name: "num_prior_interaction_updates",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "pr_body",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 4,
        name: "summary",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 5,
        name: "branch_name",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 6,
        name: "pr_url",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 8,
        name: "agent_name",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 7,
        name: "last_interaction_update_offset_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 9, name: "starting_commit", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "base_branch", kind: "scalar", T: 9, opt: true },
      {
        no: 11,
        name: "config",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 12, name: "local_state_branch", kind: "scalar", T: 9, opt: true },
      {
        no: 13,
        name: "original_prompt_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 14,
        name: "repository_info_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 15,
        name: "original_conversation_action_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 16,
        name: "video_annotations_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 17, name: "last_user_turn_commit", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "last_followup_source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), opt: true },
      { no: 19, name: "continue_rebase", kind: "scalar", T: 8, opt: true },
      { no: 20, name: "turn_start_todo_ids", kind: "scalar", T: 9, repeated: true },
      { no: 21, name: "original_request_start_unix_ms", kind: "scalar", T: 3, opt: true },
      { no: 22, name: "initial_turn_latency_reported", kind: "scalar", T: 8, opt: true },
      { no: 23, name: "agent_session_id", kind: "scalar", T: 9, opt: true },
      { no: 24, name: "kickoff_message_id", kind: "scalar", T: 9, opt: true },
      { no: 25, name: "grind_mode_config", kind: "message", T: GrindModeConfig, opt: true },
      { no: 26, name: "commits", kind: "message", T: BackgroundComposerCommit, repeated: true },
      { no: 27, name: "commit_count", kind: "scalar", T: 5, opt: true },
      { no: 28, name: "user_facing_error_details", kind: "message", T: CloudAgentErrorDetails, opt: true },
      { no: 29, name: "initial_source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource), opt: true },
      {
        no: 30,
        name: "num_completed_turns",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 31, name: "synthesis_subagent_config", kind: "message", T: SynthesisSubagentConfig, opt: true },
      {
        no: 32,
        name: "start_request_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 33,
        name: "commit_reminder_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 34,
        name: "grind_mode_tracking_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 35,
        name: "workflow_control_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 36, name: "worker_creations", kind: "message", T: WorkerCreation, repeated: true },
      { no: 37, name: "is_time_limit_expired", kind: "scalar", T: 8, opt: true },
      {
        no: 38,
        name: "resolved_egress_policy_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 39, name: "optimized_diff", kind: "message", T: OptimizedDiffState, opt: true },
      {
        no: 40,
        name: "pending_pr_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 41, name: "is_pod_finalized", kind: "scalar", T: 8, opt: true },
      {
        no: 42,
        name: "next_turn_system_reminders_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 43,
        name: "cloud_plugin_manifest_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 44, name: "per_branch_optimized_diffs", kind: "map", K: 9, V: { kind: "message", T: OptimizedDiffState } },
      { no: 45, name: "startup_warnings", kind: "message", T: CloudAgentStartupWarning, repeated: true },
      { no: 46, name: "private_workspace_identifier", kind: "message", T: PrivateWorkspaceIdentifier, opt: true },
      { no: 48, name: "uses_first_class_subagents", kind: "scalar", T: 8, opt: true },
      { no: 49, name: "conversation_rewind_epoch", kind: "scalar", T: 13, opt: true },
      {
        no: 50,
        name: "pending_summarization_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 51,
        name: "pending_summarization_snapshot_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 52,
        name: "admitted_custom_mode_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 53, name: "agent_store_artifacts_symlink_enabled", kind: "scalar", T: 8, opt: true },
      { no: 54, name: "project_details", kind: "message", T: ProjectDetails, opt: true },
      { no: 55, name: "uses_coordinator_membership", kind: "scalar", T: 8, opt: true }
    ]);
    NextTurnSystemReminderEntry = class _NextTurnSystemReminderEntry extends Message {
      constructor(data) {
        super();
        this.kind = NextTurnSystemReminderKind.UNSPECIFIED;
        this.reminder = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NextTurnSystemReminderEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NextTurnSystemReminderEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NextTurnSystemReminderEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NextTurnSystemReminderEntry, a, b2);
      }
    };
    NextTurnSystemReminderEntry.runtime = proto3;
    NextTurnSystemReminderEntry.typeName = "aiserver.v1.NextTurnSystemReminderEntry";
    NextTurnSystemReminderEntry.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "kind", kind: "enum", T: proto3.getEnumType(NextTurnSystemReminderKind) },
      {
        no: 2,
        name: "reminder",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    NextTurnSystemRemindersWrapper = class _NextTurnSystemRemindersWrapper extends Message {
      constructor(data) {
        super();
        this.reminders = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _NextTurnSystemRemindersWrapper().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _NextTurnSystemRemindersWrapper().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _NextTurnSystemRemindersWrapper().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_NextTurnSystemRemindersWrapper, a, b2);
      }
    };
    NextTurnSystemRemindersWrapper.runtime = proto3;
    NextTurnSystemRemindersWrapper.typeName = "aiserver.v1.NextTurnSystemRemindersWrapper";
    NextTurnSystemRemindersWrapper.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "reminders", kind: "message", T: NextTurnSystemReminderEntry, repeated: true }
    ]);
    PendingPullRequestData = class _PendingPullRequestData extends Message {
      constructor(data) {
        super();
        this.title = "";
        this.body = "";
        this.branchName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PendingPullRequestData().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PendingPullRequestData().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PendingPullRequestData().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingPullRequestData, a, b2);
      }
    };
    PendingPullRequestData.runtime = proto3;
    PendingPullRequestData.typeName = "aiserver.v1.PendingPullRequestData";
    PendingPullRequestData.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "body",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "branch_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "base_branch", kind: "scalar", T: 9, opt: true }
    ]);
    OptimizedDiffState = class _OptimizedDiffState extends Message {
      constructor(data) {
        super();
        this.state = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _OptimizedDiffState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _OptimizedDiffState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _OptimizedDiffState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_OptimizedDiffState, a, b2);
      }
    };
    OptimizedDiffState.runtime = proto3;
    OptimizedDiffState.typeName = "aiserver.v1.OptimizedDiffState";
    OptimizedDiffState.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pending", kind: "message", T: Empty, oneof: "state" },
      { no: 2, name: "diff_blob_id", kind: "scalar", T: 12, oneof: "state" },
      { no: 3, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "base_branch", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo_url", kind: "scalar", T: 9, opt: true }
    ]);
    WorkerCreation = class _WorkerCreation extends Message {
      constructor(data) {
        super();
        this.workerIndex = 0;
        this.createdAtUnixMs = protoInt64.zero;
        this.numCompletedTurns = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _WorkerCreation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _WorkerCreation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _WorkerCreation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_WorkerCreation, a, b2);
      }
    };
    WorkerCreation.runtime = proto3;
    WorkerCreation.typeName = "aiserver.v1.WorkerCreation";
    WorkerCreation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "created_at_unix_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "num_completed_turns",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    SynthesisSubagentConfig = class _SynthesisSubagentConfig extends Message {
      constructor(data) {
        super();
        this.additionalModelNames = [];
        this.originalUserPromptBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SynthesisSubagentConfig().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SynthesisSubagentConfig().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SynthesisSubagentConfig().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SynthesisSubagentConfig, a, b2);
      }
    };
    SynthesisSubagentConfig.runtime = proto3;
    SynthesisSubagentConfig.typeName = "aiserver.v1.SynthesisSubagentConfig";
    SynthesisSubagentConfig.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "additional_model_names", kind: "scalar", T: 9, repeated: true },
      {
        no: 2,
        name: "original_user_prompt_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    TransientError = class _TransientError extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TransientError().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TransientError().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TransientError().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TransientError, a, b2);
      }
    };
    TransientError.runtime = proto3;
    TransientError.typeName = "aiserver.v1.TransientError";
    TransientError.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ConversationActionReference = class _ConversationActionReference extends Message {
      constructor(data) {
        super();
        this.conversationActionBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ConversationActionReference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ConversationActionReference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ConversationActionReference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ConversationActionReference, a, b2);
      }
    };
    ConversationActionReference.runtime = proto3;
    ConversationActionReference.typeName = "aiserver.v1.ConversationActionReference";
    ConversationActionReference.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "conversation_action", kind: "message", T: ConversationAction, opt: true },
      {
        no: 2,
        name: "conversation_action_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    CloudAgentWorkflowControlState = class _CloudAgentWorkflowControlState extends Message {
      constructor(data) {
        super();
        this.pendingFollowups = [];
        this.followupCompletionCount = 0;
        this.runningDesired = false;
        this.canRunLoop = false;
        this.pendingMakePrRequests = [];
        this.pendingOpenPrRequests = [];
        this.immediateFollowupIds = [];
        this.lastUpdatedMs = protoInt64.zero;
        this.completedFollowupIds = [];
        this.skippedInputActions = [];
        this.completedMakePrRequests = [];
        this.completedOpenPrRequests = [];
        this.pendingInteractionResponses = [];
        this.completedInteractionQueryIds = [];
        this.pendingIdleFollowups = [];
        this.skippedInputActionRefs = [];
        this.pendingContextInjections = [];
        this.completedInjectionIds = [];
        this.completedDeliveryBatchIds = [];
        this.pendingPromotions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentWorkflowControlState().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentWorkflowControlState().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentWorkflowControlState().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentWorkflowControlState, a, b2);
      }
    };
    CloudAgentWorkflowControlState.runtime = proto3;
    CloudAgentWorkflowControlState.typeName = "aiserver.v1.CloudAgentWorkflowControlState";
    CloudAgentWorkflowControlState.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pending_followups", kind: "message", T: QueuedFollowup, repeated: true },
      {
        no: 2,
        name: "followup_completion_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "running_desired",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "can_run_loop",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 5, name: "pending_make_pr_requests", kind: "message", T: QueuedMakePRRequest, repeated: true },
      { no: 6, name: "pending_open_pr_requests", kind: "message", T: QueuedOpenPRRequest, repeated: true },
      { no: 7, name: "immediate_followup_ids", kind: "scalar", T: 9, repeated: true },
      {
        no: 8,
        name: "last_updated_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 9, name: "completed_followup_ids", kind: "scalar", T: 9, repeated: true },
      { no: 10, name: "skipped_input_actions", kind: "message", T: ConversationAction, repeated: true },
      { no: 11, name: "completed_make_pr_requests", kind: "message", T: CompletedMakePRRequest, repeated: true },
      { no: 12, name: "completed_open_pr_requests", kind: "message", T: CompletedOpenPRRequest, repeated: true },
      { no: 13, name: "paused_interaction_step", kind: "message", T: PausedInteractionStep, opt: true },
      { no: 14, name: "pending_interaction_responses", kind: "message", T: QueuedInteractionResponse, repeated: true },
      { no: 15, name: "completed_interaction_query_ids", kind: "scalar", T: 13, repeated: true },
      { no: 16, name: "pending_idle_followups", kind: "message", T: PendingIdleFollowup, repeated: true },
      { no: 17, name: "skipped_input_action_refs", kind: "message", T: ConversationActionReference, repeated: true },
      { no: 18, name: "last_completed_resubmit_followup_id", kind: "scalar", T: 9, opt: true },
      { no: 19, name: "async_subagent_completion_epoch", kind: "scalar", T: 13, opt: true },
      { no: 20, name: "pending_context_injections", kind: "message", T: PendingContextInjection, repeated: true },
      { no: 21, name: "completed_injection_ids", kind: "scalar", T: 9, repeated: true },
      { no: 22, name: "completed_delivery_batch_ids", kind: "scalar", T: 9, repeated: true },
      { no: 23, name: "pending_promotions", kind: "message", T: PendingPromotion, repeated: true }
    ]);
    PendingPromotion = class _PendingPromotion extends Message {
      constructor(data) {
        super();
        this.followupId = "";
        this.createdAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PendingPromotion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PendingPromotion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PendingPromotion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingPromotion, a, b2);
      }
    };
    PendingPromotion.runtime = proto3;
    PendingPromotion.typeName = "aiserver.v1.PendingPromotion";
    PendingPromotion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "expected_run_id", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    PendingContextInjection = class _PendingContextInjection extends Message {
      constructor(data) {
        super();
        this.injectionId = "";
        this.expectedRunId = "";
        this.createdAtMs = protoInt64.zero;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PendingContextInjection().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PendingContextInjection().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PendingContextInjection().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingContextInjection, a, b2);
      }
    };
    PendingContextInjection.runtime = proto3;
    PendingContextInjection.typeName = "aiserver.v1.PendingContextInjection";
    PendingContextInjection.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "injection_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "expected_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 5, name: "conversation_action_ref", kind: "message", T: ConversationActionReference },
      { no: 6, name: "delivery_batch_id", kind: "scalar", T: 9, opt: true }
    ]);
    CompletedMakePRRequest = class _CompletedMakePRRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.completedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CompletedMakePRRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CompletedMakePRRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CompletedMakePRRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletedMakePRRequest, a, b2);
      }
    };
    CompletedMakePRRequest.runtime = proto3;
    CompletedMakePRRequest.typeName = "aiserver.v1.CompletedMakePRRequest";
    CompletedMakePRRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "completed_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "response", kind: "message", T: MakePRBackgroundComposerResponse, opt: true },
      { no: 4, name: "error_message", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "error_code", kind: "scalar", T: 9, opt: true }
    ]);
    CompletedOpenPRRequest = class _CompletedOpenPRRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.completedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CompletedOpenPRRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CompletedOpenPRRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CompletedOpenPRRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletedOpenPRRequest, a, b2);
      }
    };
    CompletedOpenPRRequest.runtime = proto3;
    CompletedOpenPRRequest.typeName = "aiserver.v1.CompletedOpenPRRequest";
    CompletedOpenPRRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "completed_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "response", kind: "message", T: OpenPRBackgroundComposerResponse, opt: true },
      { no: 4, name: "error_message", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "error_code", kind: "scalar", T: 9, opt: true }
    ]);
    StopHookContinuation = class _StopHookContinuation extends Message {
      constructor(data) {
        super();
        this.baseRunId = "";
        this.loopCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StopHookContinuation().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StopHookContinuation().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StopHookContinuation().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StopHookContinuation, a, b2);
      }
    };
    StopHookContinuation.runtime = proto3;
    StopHookContinuation.typeName = "aiserver.v1.StopHookContinuation";
    StopHookContinuation.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "base_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "loop_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    QueuedFollowup = class _QueuedFollowup extends Message {
      constructor(data) {
        super();
        this.followupId = "";
        this.createdAtMs = protoInt64.zero;
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.isSimulated = false;
        this.synchronous = false;
        this.cursorCommands = [];
        this.cursorCommandsExplicitlySet = false;
        this.blobData = [];
        this.conversationActionBlobId = new Uint8Array(0);
        this.coalescingKey = "";
        this.mergedFollowupIds = [];
        this.mergedActionRefs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _QueuedFollowup().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _QueuedFollowup().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _QueuedFollowup().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedFollowup, a, b2);
      }
    };
    QueuedFollowup.runtime = proto3;
    QueuedFollowup.typeName = "aiserver.v1.QueuedFollowup";
    QueuedFollowup.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      {
        no: 4,
        name: "is_simulated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "synchronous",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "cursor_commands", kind: "message", T: SelectedCursorCommand, repeated: true },
      {
        no: 7,
        name: "cursor_commands_explicitly_set",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 8, name: "conversation_action", kind: "message", T: ConversationAction, opt: true },
      { no: 9, name: "blob_data", kind: "message", T: BlobData, repeated: true },
      { no: 10, name: "model_details", kind: "message", T: ModelDetails, opt: true },
      { no: 11, name: "editing_started_at_ms", kind: "scalar", T: 3, opt: true },
      { no: 12, name: "run_id", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "requested_model", kind: "message", T: RequestedModel, opt: true },
      { no: 14, name: "turn_start_unix_ms", kind: "scalar", T: 3, opt: true },
      { no: 15, name: "not_before_unix_ms", kind: "scalar", T: 3, opt: true },
      {
        no: 16,
        name: "conversation_action_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 17, name: "request_id", kind: "scalar", T: 9, opt: true },
      { no: 18, name: "stop_hook_continuation", kind: "message", T: StopHookContinuation, opt: true },
      { no: 19, name: "resubmit_from_message_id", kind: "scalar", T: 9, opt: true },
      { no: 20, name: "use_experimental_model_opt_out", kind: "scalar", T: 8, opt: true },
      {
        no: 21,
        name: "coalescing_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 22, name: "merged_followup_ids", kind: "scalar", T: 9, repeated: true },
      { no: 23, name: "merged_action_refs", kind: "message", T: ConversationActionReference, repeated: true },
      { no: 24, name: "coalesce_not_before_unix_ms", kind: "scalar", T: 3, opt: true }
    ]);
    PendingIdleFollowup = class _PendingIdleFollowup extends Message {
      constructor(data) {
        super();
        this.groupingIdentifier = "";
        this.followupId = "";
        this.source = BackgroundComposerSource.UNSPECIFIED;
        this.mergedFollowupIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PendingIdleFollowup().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PendingIdleFollowup().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PendingIdleFollowup().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingIdleFollowup, a, b2);
      }
    };
    PendingIdleFollowup.runtime = proto3;
    PendingIdleFollowup.typeName = "aiserver.v1.PendingIdleFollowup";
    PendingIdleFollowup.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "grouping_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "followup_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "source", kind: "enum", T: proto3.getEnumType(BackgroundComposerSource) },
      { no: 4, name: "conversation_action", kind: "message", T: ConversationAction },
      { no: 5, name: "merged_followup_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    PausedInteractionStep = class _PausedInteractionStep extends Message {
      constructor(data) {
        super();
        this.stepContextBlobId = new Uint8Array(0);
        this.agentStateBlobId = new Uint8Array(0);
        this.isTimeLimitExpired = false;
        this.useStepSeparation = false;
        this.toolCallIndex = 0;
        this.queryId = 0;
        this.toolCallId = "";
        this.currentStepInTurn = 0;
        this.requestContextBlobId = new Uint8Array(0);
        this.supersededQueryIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PausedInteractionStep().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PausedInteractionStep().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PausedInteractionStep().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PausedInteractionStep, a, b2);
      }
    };
    PausedInteractionStep.runtime = proto3;
    PausedInteractionStep.typeName = "aiserver.v1.PausedInteractionStep";
    PausedInteractionStep.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "step_context_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 2,
        name: "agent_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      {
        no: 3,
        name: "is_time_limit_expired",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "use_step_separation",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 5,
        name: "tool_call_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 6,
        name: "query_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 7,
        name: "tool_call_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "current_step_in_turn",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 9,
        name: "request_context_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 11, name: "superseded_query_ids", kind: "scalar", T: 13, repeated: true }
    ]);
    QueuedInteractionResponse = class _QueuedInteractionResponse extends Message {
      constructor(data) {
        super();
        this.queryId = 0;
        this.submittedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _QueuedInteractionResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _QueuedInteractionResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _QueuedInteractionResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedInteractionResponse, a, b2);
      }
    };
    QueuedInteractionResponse.runtime = proto3;
    QueuedInteractionResponse.typeName = "aiserver.v1.QueuedInteractionResponse";
    QueuedInteractionResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "query_id",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 2, name: "interaction_response", kind: "message", T: InteractionResponse },
      {
        no: 3,
        name: "submitted_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    QueuedMakePRRequest = class _QueuedMakePRRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.createdAtMs = protoInt64.zero;
        this.requestBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _QueuedMakePRRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _QueuedMakePRRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _QueuedMakePRRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedMakePRRequest, a, b2);
      }
    };
    QueuedMakePRRequest.runtime = proto3;
    QueuedMakePRRequest.typeName = "aiserver.v1.QueuedMakePRRequest";
    QueuedMakePRRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "request_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    QueuedOpenPRRequest = class _QueuedOpenPRRequest extends Message {
      constructor(data) {
        super();
        this.requestId = "";
        this.createdAtMs = protoInt64.zero;
        this.requestBlobId = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _QueuedOpenPRRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _QueuedOpenPRRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _QueuedOpenPRRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_QueuedOpenPRRequest, a, b2);
      }
    };
    QueuedOpenPRRequest.runtime = proto3;
    QueuedOpenPRRequest.typeName = "aiserver.v1.QueuedOpenPRRequest";
    QueuedOpenPRRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "request_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "created_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "request_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    CloudAgentErrorDetails = class _CloudAgentErrorDetails extends Message {
      constructor(data) {
        super();
        this.errorMessage = "";
        this.errorCode = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentErrorDetails().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentErrorDetails().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentErrorDetails().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentErrorDetails, a, b2);
      }
    };
    CloudAgentErrorDetails.runtime = proto3;
    CloudAgentErrorDetails.typeName = "aiserver.v1.CloudAgentErrorDetails";
    CloudAgentErrorDetails.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "error_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "error_code",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "dev_only_message", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "error_details", kind: "message", T: ErrorDetails, opt: true }
    ]);
    CloudAgentStartupWarning = class _CloudAgentStartupWarning extends Message {
      constructor(data) {
        super();
        this.warningType = CloudAgentStartupWarningType.UNSPECIFIED;
        this.userFacingMessage = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentStartupWarning().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentStartupWarning().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentStartupWarning().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentStartupWarning, a, b2);
      }
    };
    CloudAgentStartupWarning.runtime = proto3;
    CloudAgentStartupWarning.typeName = "aiserver.v1.CloudAgentStartupWarning";
    CloudAgentStartupWarning.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "warning_type", kind: "enum", T: proto3.getEnumType(CloudAgentStartupWarningType) },
      {
        no: 2,
        name: "user_facing_message",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    VideoAnnotationsWrapper = class _VideoAnnotationsWrapper extends Message {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _VideoAnnotationsWrapper().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _VideoAnnotationsWrapper().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _VideoAnnotationsWrapper().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_VideoAnnotationsWrapper, a, b2);
      }
    };
    VideoAnnotationsWrapper.runtime = proto3;
    VideoAnnotationsWrapper.typeName = "aiserver.v1.VideoAnnotationsWrapper";
    VideoAnnotationsWrapper.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "entries", kind: "message", T: VideoAnnotationEntry, repeated: true }
    ]);
    GetBackgroundComposerVmUsageRequest = class _GetBackgroundComposerVmUsageRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerVmUsageRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerVmUsageRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerVmUsageRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerVmUsageRequest, a, b2);
      }
    };
    GetBackgroundComposerVmUsageRequest.runtime = proto3;
    GetBackgroundComposerVmUsageRequest.typeName = "aiserver.v1.GetBackgroundComposerVmUsageRequest";
    GetBackgroundComposerVmUsageRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetBackgroundComposerVmUsageResponse = class _GetBackgroundComposerVmUsageResponse extends Message {
      constructor(data) {
        super();
        this.totalDurationMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetBackgroundComposerVmUsageResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetBackgroundComposerVmUsageResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetBackgroundComposerVmUsageResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetBackgroundComposerVmUsageResponse, a, b2);
      }
    };
    GetBackgroundComposerVmUsageResponse.runtime = proto3;
    GetBackgroundComposerVmUsageResponse.typeName = "aiserver.v1.GetBackgroundComposerVmUsageResponse";
    GetBackgroundComposerVmUsageResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "total_duration_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    BackgroundComposerCommit = class _BackgroundComposerCommit extends Message {
      constructor(data) {
        super();
        this.sha = "";
        this.message = "";
        this.authorName = "";
        this.authorEmail = "";
        this.timestamp = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerCommit().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerCommit().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerCommit().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerCommit, a, b2);
      }
    };
    BackgroundComposerCommit.runtime = proto3;
    BackgroundComposerCommit.typeName = "aiserver.v1.BackgroundComposerCommit";
    BackgroundComposerCommit.fields = proto3.util.newFieldList(() => [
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
      {
        no: 3,
        name: "author_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "author_email",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "timestamp",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ListGrindModeComposersRequest = class _ListGrindModeComposersRequest extends Message {
      constructor(data) {
        super();
        this.limit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListGrindModeComposersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListGrindModeComposersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListGrindModeComposersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrindModeComposersRequest, a, b2);
      }
    };
    ListGrindModeComposersRequest.runtime = proto3;
    ListGrindModeComposersRequest.typeName = "aiserver.v1.ListGrindModeComposersRequest";
    ListGrindModeComposersRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    ListGrindModeComposersResponse = class _ListGrindModeComposersResponse extends Message {
      constructor(data) {
        super();
        this.composers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListGrindModeComposersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListGrindModeComposersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListGrindModeComposersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListGrindModeComposersResponse, a, b2);
      }
    };
    ListGrindModeComposersResponse.runtime = proto3;
    ListGrindModeComposersResponse.typeName = "aiserver.v1.ListGrindModeComposersResponse";
    ListGrindModeComposersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "composers", kind: "message", T: BackgroundComposer, repeated: true }
    ]);
    GetCloudAgentDebugDetailsRequest = class _GetCloudAgentDebugDetailsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudAgentDebugDetailsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudAgentDebugDetailsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudAgentDebugDetailsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentDebugDetailsRequest, a, b2);
      }
    };
    GetCloudAgentDebugDetailsRequest.runtime = proto3;
    GetCloudAgentDebugDetailsRequest.typeName = "aiserver.v1.GetCloudAgentDebugDetailsRequest";
    GetCloudAgentDebugDetailsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "agent_blob_id", kind: "scalar", T: 12, opt: true },
      { no: 3, name: "blob_id", kind: "scalar", T: 12, opt: true }
    ]);
    CloudAgentVmHistory = class _CloudAgentVmHistory extends Message {
      constructor(data) {
        super();
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentVmHistory().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentVmHistory().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentVmHistory().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentVmHistory, a, b2);
      }
    };
    CloudAgentVmHistory.runtime = proto3;
    CloudAgentVmHistory.typeName = "aiserver.v1.CloudAgentVmHistory";
    CloudAgentVmHistory.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "entries", kind: "message", T: CloudAgentVmHistoryEntry, repeated: true }
    ]);
    CloudAgentVmHistoryEntry = class _CloudAgentVmHistoryEntry extends Message {
      constructor(data) {
        super();
        this.workerIndex = 0;
        this.isCurrentWorker = false;
        this.info = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentVmHistoryEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentVmHistoryEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentVmHistoryEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentVmHistoryEntry, a, b2);
      }
    };
    CloudAgentVmHistoryEntry.runtime = proto3;
    CloudAgentVmHistoryEntry.typeName = "aiserver.v1.CloudAgentVmHistoryEntry";
    CloudAgentVmHistoryEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "is_current_worker",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "environment_version_id", kind: "scalar", T: 3, opt: true },
      { no: 4, name: "replaced_at_unix_ms", kind: "scalar", T: 3, opt: true },
      { no: 5, name: "anyrun", kind: "message", T: CloudAgentAnyrunVmInfo, oneof: "info" },
      { no: 6, name: "anyrun_pending_docker_build", kind: "message", T: CloudAgentAnyrunPendingDockerBuildVmInfo, oneof: "info" }
    ]);
    CloudAgentAnyrunVmInfo = class _CloudAgentAnyrunVmInfo extends Message {
      constructor(data) {
        super();
        this.tenantId = "";
        this.podId = "";
        this.anyrunCluster = "";
        this.workspaceRootPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentAnyrunVmInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentAnyrunVmInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentAnyrunVmInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentAnyrunVmInfo, a, b2);
      }
    };
    CloudAgentAnyrunVmInfo.runtime = proto3;
    CloudAgentAnyrunVmInfo.typeName = "aiserver.v1.CloudAgentAnyrunVmInfo";
    CloudAgentAnyrunVmInfo.fields = proto3.util.newFieldList(() => [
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
        no: 3,
        name: "anyrun_cluster",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "docker_build_events_redis_stream_key", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "setup_events_redis_stream_key", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "prewarm_workflow_id", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "environment_build_boot_info", kind: "message", T: EnvironmentBuildBootInfo, opt: true }
    ]);
    CloudAgentAnyrunPendingDockerBuildVmInfo = class _CloudAgentAnyrunPendingDockerBuildVmInfo extends Message {
      constructor(data) {
        super();
        this.anyrunCluster = "";
        this.dockerBuildEventsRedisStreamKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentAnyrunPendingDockerBuildVmInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentAnyrunPendingDockerBuildVmInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentAnyrunPendingDockerBuildVmInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentAnyrunPendingDockerBuildVmInfo, a, b2);
      }
    };
    CloudAgentAnyrunPendingDockerBuildVmInfo.runtime = proto3;
    CloudAgentAnyrunPendingDockerBuildVmInfo.typeName = "aiserver.v1.CloudAgentAnyrunPendingDockerBuildVmInfo";
    CloudAgentAnyrunPendingDockerBuildVmInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "anyrun_cluster",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "docker_build_events_redis_stream_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetCloudAgentDebugDetailsResponse = class _GetCloudAgentDebugDetailsResponse extends Message {
      constructor(data) {
        super();
        this.cloudAgentStateBlobId = new Uint8Array(0);
        this.streamMessages = [];
        this.preFetchedBlobs = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudAgentDebugDetailsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudAgentDebugDetailsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudAgentDebugDetailsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentDebugDetailsResponse, a, b2);
      }
    };
    GetCloudAgentDebugDetailsResponse.runtime = proto3;
    GetCloudAgentDebugDetailsResponse.typeName = "aiserver.v1.GetCloudAgentDebugDetailsResponse";
    GetCloudAgentDebugDetailsResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "cloud_agent_state_blob_id",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      },
      { no: 2, name: "cloud_agent_state", kind: "message", T: CloudAgentState },
      { no: 3, name: "stream_messages", kind: "message", T: StreamConversationResponse, repeated: true },
      { no: 4, name: "pre_fetched_blobs", kind: "message", T: PreFetchedBlob2, repeated: true },
      { no: 5, name: "vm_history", kind: "message", T: CloudAgentVmHistory }
    ]);
    ProvisionSyntheticsServiceAccountsRequest = class _ProvisionSyntheticsServiceAccountsRequest extends Message {
      constructor(data) {
        super();
        this.teamId = 0;
        this.count = 0;
        this.namePrefix = "";
        this.poolName = "";
        this.createdBy = "";
        this.provisionOriginRepos = false;
        this.originNamespace = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProvisionSyntheticsServiceAccountsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProvisionSyntheticsServiceAccountsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProvisionSyntheticsServiceAccountsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionSyntheticsServiceAccountsRequest, a, b2);
      }
    };
    ProvisionSyntheticsServiceAccountsRequest.runtime = proto3;
    ProvisionSyntheticsServiceAccountsRequest.typeName = "aiserver.v1.ProvisionSyntheticsServiceAccountsRequest";
    ProvisionSyntheticsServiceAccountsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "team_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "name_prefix",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "pool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "created_by",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "provision_origin_repos",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "origin_namespace",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ProvisionedSyntheticsIdentity = class _ProvisionedSyntheticsIdentity extends Message {
      constructor(data) {
        super();
        this.identityId = "";
        this.serviceAccountId = "";
        this.serviceAccountName = "";
        this.maskedApiKey = "";
        this.repoUrl = "";
        this.repoRef = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProvisionedSyntheticsIdentity().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProvisionedSyntheticsIdentity().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProvisionedSyntheticsIdentity().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionedSyntheticsIdentity, a, b2);
      }
    };
    ProvisionedSyntheticsIdentity.runtime = proto3;
    ProvisionedSyntheticsIdentity.typeName = "aiserver.v1.ProvisionedSyntheticsIdentity";
    ProvisionedSyntheticsIdentity.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "identity_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "service_account_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "service_account_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "masked_api_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "repo_ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ProvisionSyntheticsServiceAccountsResponse = class _ProvisionSyntheticsServiceAccountsResponse extends Message {
      constructor(data) {
        super();
        this.identities = [];
        this.poolId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ProvisionSyntheticsServiceAccountsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ProvisionSyntheticsServiceAccountsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ProvisionSyntheticsServiceAccountsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProvisionSyntheticsServiceAccountsResponse, a, b2);
      }
    };
    ProvisionSyntheticsServiceAccountsResponse.runtime = proto3;
    ProvisionSyntheticsServiceAccountsResponse.typeName = "aiserver.v1.ProvisionSyntheticsServiceAccountsResponse";
    ProvisionSyntheticsServiceAccountsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "identities", kind: "message", T: ProvisionedSyntheticsIdentity, repeated: true },
      {
        no: 2,
        name: "pool_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CloudAgentSyntheticsScenarioInput = class _CloudAgentSyntheticsScenarioInput extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.prompt = "";
        this.model = "";
        this.repoUrl = "";
        this.repoRef = "";
        this.canary = false;
        this.maxDurationSec = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentSyntheticsScenarioInput().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentSyntheticsScenarioInput().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentSyntheticsScenarioInput().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentSyntheticsScenarioInput, a, b2);
      }
    };
    CloudAgentSyntheticsScenarioInput.runtime = proto3;
    CloudAgentSyntheticsScenarioInput.typeName = "aiserver.v1.CloudAgentSyntheticsScenarioInput";
    CloudAgentSyntheticsScenarioInput.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "prompt",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "model",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "repo_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "repo_ref",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "canary",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "max_duration_sec",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    StartCloudAgentLoadTestRequest = class _StartCloudAgentLoadTestRequest extends Message {
      constructor(data) {
        super();
        this.scenarioName = "";
        this.poolId = "";
        this.count = 0;
        this.perIdentityCreatePerMin = 0;
        this.rampUpSec = 0;
        this.createdBy = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartCloudAgentLoadTestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartCloudAgentLoadTestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartCloudAgentLoadTestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudAgentLoadTestRequest, a, b2);
      }
    };
    StartCloudAgentLoadTestRequest.runtime = proto3;
    StartCloudAgentLoadTestRequest.typeName = "aiserver.v1.StartCloudAgentLoadTestRequest";
    StartCloudAgentLoadTestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "scenario_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "custom_scenario", kind: "message", T: CloudAgentSyntheticsScenarioInput },
      {
        no: 3,
        name: "pool_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 5,
        name: "per_identity_create_per_min",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 6,
        name: "ramp_up_sec",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 7,
        name: "created_by",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    StartCloudAgentLoadTestResponse = class _StartCloudAgentLoadTestResponse extends Message {
      constructor(data) {
        super();
        this.temporalWorkflowId = "";
        this.temporalRunId = "";
        this.loadTestRunId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _StartCloudAgentLoadTestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _StartCloudAgentLoadTestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _StartCloudAgentLoadTestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_StartCloudAgentLoadTestResponse, a, b2);
      }
    };
    StartCloudAgentLoadTestResponse.runtime = proto3;
    StartCloudAgentLoadTestResponse.typeName = "aiserver.v1.StartCloudAgentLoadTestResponse";
    StartCloudAgentLoadTestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "temporal_workflow_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "temporal_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "load_test_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EnsureModelRoutingLoadTestStartedRequest = class _EnsureModelRoutingLoadTestStartedRequest extends Message {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnsureModelRoutingLoadTestStartedRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnsureModelRoutingLoadTestStartedRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnsureModelRoutingLoadTestStartedRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureModelRoutingLoadTestStartedRequest, a, b2);
      }
    };
    EnsureModelRoutingLoadTestStartedRequest.runtime = proto3;
    EnsureModelRoutingLoadTestStartedRequest.typeName = "aiserver.v1.EnsureModelRoutingLoadTestStartedRequest";
    EnsureModelRoutingLoadTestStartedRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    EnsureModelRoutingLoadTestStartedResponse = class _EnsureModelRoutingLoadTestStartedResponse extends Message {
      constructor(data) {
        super();
        this.temporalRunId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _EnsureModelRoutingLoadTestStartedResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _EnsureModelRoutingLoadTestStartedResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _EnsureModelRoutingLoadTestStartedResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_EnsureModelRoutingLoadTestStartedResponse, a, b2);
      }
    };
    EnsureModelRoutingLoadTestStartedResponse.runtime = proto3;
    EnsureModelRoutingLoadTestStartedResponse.typeName = "aiserver.v1.EnsureModelRoutingLoadTestStartedResponse";
    EnsureModelRoutingLoadTestStartedResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "temporal_run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CancelModelRoutingLoadTestRequest = class _CancelModelRoutingLoadTestRequest extends Message {
      constructor(data) {
        super();
        this.runId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CancelModelRoutingLoadTestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CancelModelRoutingLoadTestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CancelModelRoutingLoadTestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelModelRoutingLoadTestRequest, a, b2);
      }
    };
    CancelModelRoutingLoadTestRequest.runtime = proto3;
    CancelModelRoutingLoadTestRequest.typeName = "aiserver.v1.CancelModelRoutingLoadTestRequest";
    CancelModelRoutingLoadTestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "run_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CancelModelRoutingLoadTestResponse = class _CancelModelRoutingLoadTestResponse extends Message {
      constructor(data) {
        super();
        this.outcome = ModelRoutingLoadTestCancelOutcome.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CancelModelRoutingLoadTestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CancelModelRoutingLoadTestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CancelModelRoutingLoadTestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CancelModelRoutingLoadTestResponse, a, b2);
      }
    };
    CancelModelRoutingLoadTestResponse.runtime = proto3;
    CancelModelRoutingLoadTestResponse.typeName = "aiserver.v1.CancelModelRoutingLoadTestResponse";
    CancelModelRoutingLoadTestResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "outcome", kind: "enum", T: proto3.getEnumType(ModelRoutingLoadTestCancelOutcome) }
    ]);
    MintCustomerPrivatelinkProxyTokenRequest = class _MintCustomerPrivatelinkProxyTokenRequest extends Message {
      constructor(data) {
        super();
        this.teamId = 0;
        this.allowedHosts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MintCustomerPrivatelinkProxyTokenRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MintCustomerPrivatelinkProxyTokenRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MintCustomerPrivatelinkProxyTokenRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintCustomerPrivatelinkProxyTokenRequest, a, b2);
      }
    };
    MintCustomerPrivatelinkProxyTokenRequest.runtime = proto3;
    MintCustomerPrivatelinkProxyTokenRequest.typeName = "aiserver.v1.MintCustomerPrivatelinkProxyTokenRequest";
    MintCustomerPrivatelinkProxyTokenRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "team_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "allowed_hosts", kind: "scalar", T: 9, repeated: true }
    ]);
    MintCustomerPrivatelinkProxyTokenResponse = class _MintCustomerPrivatelinkProxyTokenResponse extends Message {
      constructor(data) {
        super();
        this.proxyUsername = "";
        this.token = "";
        this.allowedHosts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MintCustomerPrivatelinkProxyTokenResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MintCustomerPrivatelinkProxyTokenResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MintCustomerPrivatelinkProxyTokenResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintCustomerPrivatelinkProxyTokenResponse, a, b2);
      }
    };
    MintCustomerPrivatelinkProxyTokenResponse.runtime = proto3;
    MintCustomerPrivatelinkProxyTokenResponse.typeName = "aiserver.v1.MintCustomerPrivatelinkProxyTokenResponse";
    MintCustomerPrivatelinkProxyTokenResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "proxy_username",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "allowed_hosts", kind: "scalar", T: 9, repeated: true }
    ]);
    AdminListTeamNamedAgentsRequest = class _AdminListTeamNamedAgentsRequest extends Message {
      constructor(data) {
        super();
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminListTeamNamedAgentsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminListTeamNamedAgentsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminListTeamNamedAgentsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListTeamNamedAgentsRequest, a, b2);
      }
    };
    AdminListTeamNamedAgentsRequest.runtime = proto3;
    AdminListTeamNamedAgentsRequest.typeName = "aiserver.v1.AdminListTeamNamedAgentsRequest";
    AdminListTeamNamedAgentsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "team_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    AdminNamedAgentSession = class _AdminNamedAgentSession extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.sessionKey = "";
        this.sessionKind = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminNamedAgentSession().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminNamedAgentSession().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminNamedAgentSession().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminNamedAgentSession, a, b2);
      }
    };
    AdminNamedAgentSession.runtime = proto3;
    AdminNamedAgentSession.typeName = "aiserver.v1.AdminNamedAgentSession";
    AdminNamedAgentSession.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "session_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "session_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AdminNamedAgent = class _AdminNamedAgent extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.createdAt = "";
        this.updatedAt = "";
        this.sessions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminNamedAgent().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminNamedAgent().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminNamedAgent().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminNamedAgent, a, b2);
      }
    };
    AdminNamedAgent.runtime = proto3;
    AdminNamedAgent.typeName = "aiserver.v1.AdminNamedAgent";
    AdminNamedAgent.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "profile_picture_url", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "owning_user", kind: "scalar", T: 5, opt: true },
      { no: 5, name: "owning_team", kind: "scalar", T: 5, opt: true },
      {
        no: 6,
        name: "created_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "updated_at",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 8, name: "sessions", kind: "message", T: AdminNamedAgentSession, repeated: true }
    ]);
    AdminListTeamNamedAgentsResponse = class _AdminListTeamNamedAgentsResponse extends Message {
      constructor(data) {
        super();
        this.namedAgents = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminListTeamNamedAgentsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminListTeamNamedAgentsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminListTeamNamedAgentsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListTeamNamedAgentsResponse, a, b2);
      }
    };
    AdminListTeamNamedAgentsResponse.runtime = proto3;
    AdminListTeamNamedAgentsResponse.typeName = "aiserver.v1.AdminListTeamNamedAgentsResponse";
    AdminListTeamNamedAgentsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "named_agents", kind: "message", T: AdminNamedAgent, repeated: true }
    ]);
    AdminDeleteNamedAgentRequest = class _AdminDeleteNamedAgentRequest extends Message {
      constructor(data) {
        super();
        this.namedAgentId = "";
        this.teamId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminDeleteNamedAgentRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminDeleteNamedAgentRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminDeleteNamedAgentRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminDeleteNamedAgentRequest, a, b2);
      }
    };
    AdminDeleteNamedAgentRequest.runtime = proto3;
    AdminDeleteNamedAgentRequest.typeName = "aiserver.v1.AdminDeleteNamedAgentRequest";
    AdminDeleteNamedAgentRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "named_agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "team_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    AdminDeleteNamedAgentResponse = class _AdminDeleteNamedAgentResponse extends Message {
      constructor(data) {
        super();
        this.deletedBcIds = [];
        this.failedBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminDeleteNamedAgentResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminDeleteNamedAgentResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminDeleteNamedAgentResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminDeleteNamedAgentResponse, a, b2);
      }
    };
    AdminDeleteNamedAgentResponse.runtime = proto3;
    AdminDeleteNamedAgentResponse.typeName = "aiserver.v1.AdminDeleteNamedAgentResponse";
    AdminDeleteNamedAgentResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "deleted_bc_ids", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "failed_bc_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    GetCloudAgentMemoryDbLogsRequest = class _GetCloudAgentMemoryDbLogsRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudAgentMemoryDbLogsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudAgentMemoryDbLogsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudAgentMemoryDbLogsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentMemoryDbLogsRequest, a, b2);
      }
    };
    GetCloudAgentMemoryDbLogsRequest.runtime = proto3;
    GetCloudAgentMemoryDbLogsRequest.typeName = "aiserver.v1.GetCloudAgentMemoryDbLogsRequest";
    GetCloudAgentMemoryDbLogsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "worker_index", kind: "scalar", T: 13, opt: true },
      { no: 3, name: "limit", kind: "scalar", T: 5, opt: true }
    ]);
    GetCloudAgentMemoryDbLogsResponse = class _GetCloudAgentMemoryDbLogsResponse extends Message {
      constructor(data) {
        super();
        this.entries = [];
        this.truncated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetCloudAgentMemoryDbLogsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetCloudAgentMemoryDbLogsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetCloudAgentMemoryDbLogsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetCloudAgentMemoryDbLogsResponse, a, b2);
      }
    };
    GetCloudAgentMemoryDbLogsResponse.runtime = proto3;
    GetCloudAgentMemoryDbLogsResponse.typeName = "aiserver.v1.GetCloudAgentMemoryDbLogsResponse";
    GetCloudAgentMemoryDbLogsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "entries", kind: "message", T: CloudAgentMemoryDbLogEntry, repeated: true },
      {
        no: 2,
        name: "truncated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    CloudAgentMemoryDbLogEntry = class _CloudAgentMemoryDbLogEntry extends Message {
      constructor(data) {
        super();
        this.source = CloudAgentMemoryDbLogSource.UNSPECIFIED;
        this.log = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CloudAgentMemoryDbLogEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CloudAgentMemoryDbLogEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CloudAgentMemoryDbLogEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CloudAgentMemoryDbLogEntry, a, b2);
      }
    };
    CloudAgentMemoryDbLogEntry.runtime = proto3;
    CloudAgentMemoryDbLogEntry.typeName = "aiserver.v1.CloudAgentMemoryDbLogEntry";
    CloudAgentMemoryDbLogEntry.fields = proto3.util.newFieldList(() => [
      { no: 2, name: "source", kind: "enum", T: proto3.getEnumType(CloudAgentMemoryDbLogSource) },
      { no: 3, name: "worker_index", kind: "scalar", T: 13, opt: true },
      { no: 4, name: "event", kind: "message", T: PodEvent, oneof: "log" },
      { no: 5, name: "waterfall_update", kind: "message", T: WaterfallUpdate, oneof: "log" }
    ]);
    CreateAgentShareRequest = class _CreateAgentShareRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateAgentShareRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateAgentShareRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateAgentShareRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentShareRequest, a, b2);
      }
    };
    CreateAgentShareRequest.runtime = proto3;
    CreateAgentShareRequest.typeName = "aiserver.v1.CreateAgentShareRequest";
    CreateAgentShareRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CreateAgentShareResponse = class _CreateAgentShareResponse extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        this.shareUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CreateAgentShareResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CreateAgentShareResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CreateAgentShareResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CreateAgentShareResponse, a, b2);
      }
    };
    CreateAgentShareResponse.runtime = proto3;
    CreateAgentShareResponse.typeName = "aiserver.v1.CreateAgentShareResponse";
    CreateAgentShareResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "share_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetAgentSharePreviewRequest = class _GetAgentSharePreviewRequest extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetAgentSharePreviewRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetAgentSharePreviewRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetAgentSharePreviewRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentSharePreviewRequest, a, b2);
      }
    };
    GetAgentSharePreviewRequest.runtime = proto3;
    GetAgentSharePreviewRequest.typeName = "aiserver.v1.GetAgentSharePreviewRequest";
    GetAgentSharePreviewRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "include_preview_image", kind: "scalar", T: 8, opt: true }
    ]);
    GetAgentSharePreviewResponse = class _GetAgentSharePreviewResponse extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetAgentSharePreviewResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetAgentSharePreviewResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetAgentSharePreviewResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentSharePreviewResponse, a, b2);
      }
    };
    GetAgentSharePreviewResponse.runtime = proto3;
    GetAgentSharePreviewResponse.typeName = "aiserver.v1.GetAgentSharePreviewResponse";
    GetAgentSharePreviewResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "name", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "summary", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "status", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "error_message", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "branch_name", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "artifact_image_url", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "preview_image_png", kind: "scalar", T: 12, opt: true }
    ]);
    ListPrivateWorkersRequest = class _ListPrivateWorkersRequest extends Message {
      constructor(data) {
        super();
        this.statusFilter = PrivateWorkerStatusFilter.UNSPECIFIED;
        this.pageSize = 0;
        this.listScope = PrivateWorkerListScope.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPrivateWorkersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPrivateWorkersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPrivateWorkersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkersRequest, a, b2);
      }
    };
    ListPrivateWorkersRequest.runtime = proto3;
    ListPrivateWorkersRequest.typeName = "aiserver.v1.ListPrivateWorkersRequest";
    ListPrivateWorkersRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status_filter", kind: "enum", T: proto3.getEnumType(PrivateWorkerStatusFilter) },
      {
        no: 2,
        name: "page_size",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "page_token", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "list_scope", kind: "enum", T: proto3.getEnumType(PrivateWorkerListScope) }
    ]);
    ListPrivateWorkersResponse = class _ListPrivateWorkersResponse extends Message {
      constructor(data) {
        super();
        this.workers = [];
        this.nextPageToken = "";
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPrivateWorkersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPrivateWorkersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPrivateWorkersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkersResponse, a, b2);
      }
    };
    ListPrivateWorkersResponse.runtime = proto3;
    ListPrivateWorkersResponse.typeName = "aiserver.v1.ListPrivateWorkersResponse";
    ListPrivateWorkersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "workers", kind: "message", T: PrivateWorker, repeated: true },
      {
        no: 2,
        name: "next_page_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "total_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    AdminListUserPrivateWorkersRequest = class _AdminListUserPrivateWorkersRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminListUserPrivateWorkersRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminListUserPrivateWorkersRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminListUserPrivateWorkersRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListUserPrivateWorkersRequest, a, b2);
      }
    };
    AdminListUserPrivateWorkersRequest.runtime = proto3;
    AdminListUserPrivateWorkersRequest.typeName = "aiserver.v1.AdminListUserPrivateWorkersRequest";
    AdminListUserPrivateWorkersRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "auth_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "user_id", kind: "scalar", T: 5, opt: true },
      { no: 3, name: "email", kind: "scalar", T: 9, opt: true }
    ]);
    AdminListUserPrivateWorkersResponse = class _AdminListUserPrivateWorkersResponse extends Message {
      constructor(data) {
        super();
        this.userId = 0;
        this.authId = "";
        this.email = "";
        this.teamIds = [];
        this.privateWorkers = [];
        this.remoteControlEnabled = false;
        this.teamRemoteControlAllowed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AdminListUserPrivateWorkersResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AdminListUserPrivateWorkersResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AdminListUserPrivateWorkersResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AdminListUserPrivateWorkersResponse, a, b2);
      }
    };
    AdminListUserPrivateWorkersResponse.runtime = proto3;
    AdminListUserPrivateWorkersResponse.typeName = "aiserver.v1.AdminListUserPrivateWorkersResponse";
    AdminListUserPrivateWorkersResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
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
        name: "email",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "team_ids", kind: "scalar", T: 5, repeated: true },
      { no: 5, name: "private_workers", kind: "message", T: PrivateWorker, repeated: true },
      {
        no: 7,
        name: "remote_control_enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 8,
        name: "team_remote_control_allowed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListPendingPrivateWorkerRequestsRequest = class _ListPendingPrivateWorkerRequestsRequest extends Message {
      constructor(data) {
        super();
        this.pageSize = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPendingPrivateWorkerRequestsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPendingPrivateWorkerRequestsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPendingPrivateWorkerRequestsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingPrivateWorkerRequestsRequest, a, b2);
      }
    };
    ListPendingPrivateWorkerRequestsRequest.runtime = proto3;
    ListPendingPrivateWorkerRequestsRequest.typeName = "aiserver.v1.ListPendingPrivateWorkerRequestsRequest";
    ListPendingPrivateWorkerRequestsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "page_size",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "page_token", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "repository", kind: "scalar", T: 9, opt: true }
    ]);
    ListPendingPrivateWorkerRequestsResponse = class _ListPendingPrivateWorkerRequestsResponse extends Message {
      constructor(data) {
        super();
        this.requests = [];
        this.nextPageToken = "";
        this.totalCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPendingPrivateWorkerRequestsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPendingPrivateWorkerRequestsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPendingPrivateWorkerRequestsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPendingPrivateWorkerRequestsResponse, a, b2);
      }
    };
    ListPendingPrivateWorkerRequestsResponse.runtime = proto3;
    ListPendingPrivateWorkerRequestsResponse.typeName = "aiserver.v1.ListPendingPrivateWorkerRequestsResponse";
    ListPendingPrivateWorkerRequestsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "requests", kind: "message", T: PendingPrivateWorkerRequest, repeated: true },
      {
        no: 2,
        name: "next_page_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "total_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    PendingPrivateWorkerRequest = class _PendingPrivateWorkerRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.userId = 0;
        this.labels = [];
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PendingPrivateWorkerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PendingPrivateWorkerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PendingPrivateWorkerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PendingPrivateWorkerRequest, a, b2);
      }
    };
    PendingPrivateWorkerRequest.runtime = proto3;
    PendingPrivateWorkerRequest.typeName = "aiserver.v1.PendingPrivateWorkerRequest";
    PendingPrivateWorkerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 3, name: "service_account_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "repo_owner", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 7, name: "labels", kind: "message", T: PrivateWorkerLabel, repeated: true },
      {
        no: 8,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ClaimPendingPrivateWorkerRequestRequest = class _ClaimPendingPrivateWorkerRequestRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ClaimPendingPrivateWorkerRequestRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ClaimPendingPrivateWorkerRequestRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ClaimPendingPrivateWorkerRequestRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimPendingPrivateWorkerRequestRequest, a, b2);
      }
    };
    ClaimPendingPrivateWorkerRequestRequest.runtime = proto3;
    ClaimPendingPrivateWorkerRequestRequest.typeName = "aiserver.v1.ClaimPendingPrivateWorkerRequestRequest";
    ClaimPendingPrivateWorkerRequestRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "worker_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ClaimPendingPrivateWorkerRequestResponse = class _ClaimPendingPrivateWorkerRequestResponse extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ClaimPendingPrivateWorkerRequestResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ClaimPendingPrivateWorkerRequestResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ClaimPendingPrivateWorkerRequestResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ClaimPendingPrivateWorkerRequestResponse, a, b2);
      }
    };
    ClaimPendingPrivateWorkerRequestResponse.runtime = proto3;
    ClaimPendingPrivateWorkerRequestResponse.typeName = "aiserver.v1.ClaimPendingPrivateWorkerRequestResponse";
    ClaimPendingPrivateWorkerRequestResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "worker_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrivateWorkerRepo = class _PrivateWorkerRepo extends Message {
      constructor(data) {
        super();
        this.owner = "";
        this.name = "";
        this.url = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivateWorkerRepo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivateWorkerRepo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivateWorkerRepo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerRepo, a, b2);
      }
    };
    PrivateWorkerRepo.runtime = proto3;
    PrivateWorkerRepo.typeName = "aiserver.v1.PrivateWorkerRepo";
    PrivateWorkerRepo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "owner",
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
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PrivateWorker = class _PrivateWorker extends Message {
      constructor(data) {
        super();
        this.workerId = "";
        this.repoOwner = "";
        this.repoName = "";
        this.workspaceRootPath = "";
        this.connectedAtMs = 0;
        this.userId = 0;
        this.isInUse = false;
        this.labels = [];
        this.repos = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivateWorker().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivateWorker().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivateWorker().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorker, a, b2);
      }
    };
    PrivateWorker.runtime = proto3;
    PrivateWorker.typeName = "aiserver.v1.PrivateWorker";
    PrivateWorker.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "repo_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "repo_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "workspace_root_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "connected_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 6,
        name: "user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 7, name: "team_id", kind: "scalar", T: 5, opt: true },
      { no: 8, name: "service_account_id", kind: "scalar", T: 9, opt: true },
      {
        no: 9,
        name: "is_in_use",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 10, name: "active_bc_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "labels", kind: "message", T: PrivateWorkerLabel, repeated: true },
      { no: 12, name: "repo_url", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "display_name", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "machine_id", kind: "scalar", T: 9, opt: true },
      { no: 15, name: "machine_display_name", kind: "scalar", T: 9, opt: true },
      { no: 16, name: "repos", kind: "message", T: PrivateWorkerRepo, repeated: true }
    ]);
    PrivateWorkerLabel = class _PrivateWorkerLabel extends Message {
      constructor(data) {
        super();
        this.key = "";
        this.value = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivateWorkerLabel().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivateWorkerLabel().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivateWorkerLabel().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerLabel, a, b2);
      }
    };
    PrivateWorkerLabel.runtime = proto3;
    PrivateWorkerLabel.typeName = "aiserver.v1.PrivateWorkerLabel";
    PrivateWorkerLabel.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "key",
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
    PrivateWorkerPool = class _PrivateWorkerPool extends Message {
      constructor(data) {
        super();
        this.scope = PrivateWorkerPoolScope.UNSPECIFIED;
        this.ownerId = 0;
        this.poolName = "";
        this.connectedWorkerCount = 0;
        this.inUseWorkerCount = 0;
        this.firstSeenAtMs = 0;
        this.lastSeenAtMs = 0;
        this.isStale = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivateWorkerPool().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivateWorkerPool().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivateWorkerPool().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerPool, a, b2);
      }
    };
    PrivateWorkerPool.runtime = proto3;
    PrivateWorkerPool.typeName = "aiserver.v1.PrivateWorkerPool";
    PrivateWorkerPool.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "scope", kind: "enum", T: proto3.getEnumType(PrivateWorkerPoolScope) },
      {
        no: 2,
        name: "owner_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "pool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "repo_owner", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo_name", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "repo_url", kind: "scalar", T: 9, opt: true },
      {
        no: 7,
        name: "connected_worker_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 8,
        name: "in_use_worker_count",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 9,
        name: "first_seen_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 10,
        name: "last_seen_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 11,
        name: "is_stale",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListPrivateWorkerPoolsRequest = class _ListPrivateWorkerPoolsRequest extends Message {
      constructor(data) {
        super();
        this.listScope = PrivateWorkerListScope.UNSPECIFIED;
        this.includeStale = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPrivateWorkerPoolsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPrivateWorkerPoolsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPrivateWorkerPoolsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkerPoolsRequest, a, b2);
      }
    };
    ListPrivateWorkerPoolsRequest.runtime = proto3;
    ListPrivateWorkerPoolsRequest.typeName = "aiserver.v1.ListPrivateWorkerPoolsRequest";
    ListPrivateWorkerPoolsRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "list_scope", kind: "enum", T: proto3.getEnumType(PrivateWorkerListScope) },
      {
        no: 2,
        name: "include_stale",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListPrivateWorkerPoolsResponse = class _ListPrivateWorkerPoolsResponse extends Message {
      constructor(data) {
        super();
        this.pools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListPrivateWorkerPoolsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListPrivateWorkerPoolsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListPrivateWorkerPoolsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListPrivateWorkerPoolsResponse, a, b2);
      }
    };
    ListPrivateWorkerPoolsResponse.runtime = proto3;
    ListPrivateWorkerPoolsResponse.typeName = "aiserver.v1.ListPrivateWorkerPoolsResponse";
    ListPrivateWorkerPoolsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "pools", kind: "message", T: PrivateWorkerPool, repeated: true }
    ]);
    RegisterPrivateWorkerPoolRequest = class _RegisterPrivateWorkerPoolRequest extends Message {
      constructor(data) {
        super();
        this.scope = PrivateWorkerPoolScope.UNSPECIFIED;
        this.poolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RegisterPrivateWorkerPoolRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RegisterPrivateWorkerPoolRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RegisterPrivateWorkerPoolRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPrivateWorkerPoolRequest, a, b2);
      }
    };
    RegisterPrivateWorkerPoolRequest.runtime = proto3;
    RegisterPrivateWorkerPoolRequest.typeName = "aiserver.v1.RegisterPrivateWorkerPoolRequest";
    RegisterPrivateWorkerPoolRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "scope", kind: "enum", T: proto3.getEnumType(PrivateWorkerPoolScope) },
      {
        no: 2,
        name: "pool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "repo_owner", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "repo_name", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "repo_url", kind: "scalar", T: 9, opt: true }
    ]);
    RegisterPrivateWorkerPoolResponse = class _RegisterPrivateWorkerPoolResponse extends Message {
      constructor(data) {
        super();
        this.registered = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RegisterPrivateWorkerPoolResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RegisterPrivateWorkerPoolResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RegisterPrivateWorkerPoolResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RegisterPrivateWorkerPoolResponse, a, b2);
      }
    };
    RegisterPrivateWorkerPoolResponse.runtime = proto3;
    RegisterPrivateWorkerPoolResponse.typeName = "aiserver.v1.RegisterPrivateWorkerPoolResponse";
    RegisterPrivateWorkerPoolResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "registered",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DeregisterPrivateWorkerPoolRequest = class _DeregisterPrivateWorkerPoolRequest extends Message {
      constructor(data) {
        super();
        this.scope = PrivateWorkerPoolScope.UNSPECIFIED;
        this.poolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeregisterPrivateWorkerPoolRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeregisterPrivateWorkerPoolRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeregisterPrivateWorkerPoolRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeregisterPrivateWorkerPoolRequest, a, b2);
      }
    };
    DeregisterPrivateWorkerPoolRequest.runtime = proto3;
    DeregisterPrivateWorkerPoolRequest.typeName = "aiserver.v1.DeregisterPrivateWorkerPoolRequest";
    DeregisterPrivateWorkerPoolRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "scope", kind: "enum", T: proto3.getEnumType(PrivateWorkerPoolScope) },
      {
        no: 2,
        name: "pool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "repo_owner", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "repo_name", kind: "scalar", T: 9, opt: true }
    ]);
    DeregisterPrivateWorkerPoolResponse = class _DeregisterPrivateWorkerPoolResponse extends Message {
      constructor(data) {
        super();
        this.deregistered = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeregisterPrivateWorkerPoolResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeregisterPrivateWorkerPoolResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeregisterPrivateWorkerPoolResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeregisterPrivateWorkerPoolResponse, a, b2);
      }
    };
    DeregisterPrivateWorkerPoolResponse.runtime = proto3;
    DeregisterPrivateWorkerPoolResponse.typeName = "aiserver.v1.DeregisterPrivateWorkerPoolResponse";
    DeregisterPrivateWorkerPoolResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "deregistered",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    PrivateWorkerOwnerFilter = class _PrivateWorkerOwnerFilter extends Message {
      constructor(data) {
        super();
        this.ownerCursorUserId = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PrivateWorkerOwnerFilter().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PrivateWorkerOwnerFilter().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PrivateWorkerOwnerFilter().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PrivateWorkerOwnerFilter, a, b2);
      }
    };
    PrivateWorkerOwnerFilter.runtime = proto3;
    PrivateWorkerOwnerFilter.typeName = "aiserver.v1.PrivateWorkerOwnerFilter";
    PrivateWorkerOwnerFilter.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "owner_cursor_user_id",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetPrivateWorkersSummaryRequest = class _GetPrivateWorkersSummaryRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPrivateWorkersSummaryRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPrivateWorkersSummaryRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPrivateWorkersSummaryRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkersSummaryRequest, a, b2);
      }
    };
    GetPrivateWorkersSummaryRequest.runtime = proto3;
    GetPrivateWorkersSummaryRequest.typeName = "aiserver.v1.GetPrivateWorkersSummaryRequest";
    GetPrivateWorkersSummaryRequest.fields = proto3.util.newFieldList(() => []);
    GetPrivateWorkersSummaryResponse = class _GetPrivateWorkersSummaryResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPrivateWorkersSummaryResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPrivateWorkersSummaryResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPrivateWorkersSummaryResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkersSummaryResponse, a, b2);
      }
    };
    GetPrivateWorkersSummaryResponse.runtime = proto3;
    GetPrivateWorkersSummaryResponse.typeName = "aiserver.v1.GetPrivateWorkersSummaryResponse";
    GetPrivateWorkersSummaryResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "user_summary", kind: "message", T: UserWorkerSummary, opt: true },
      { no: 2, name: "team_summary", kind: "message", T: TeamWorkerSummary, opt: true },
      { no: 3, name: "team_limit_summary", kind: "message", T: TeamWorkerLimitSummary, opt: true }
    ]);
    UserWorkerSummary = class _UserWorkerSummary extends Message {
      constructor(data) {
        super();
        this.totalConnected = 0;
        this.inUse = 0;
        this.teamWorkersInUseByUser = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UserWorkerSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UserWorkerSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UserWorkerSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UserWorkerSummary, a, b2);
      }
    };
    UserWorkerSummary.runtime = proto3;
    UserWorkerSummary.typeName = "aiserver.v1.UserWorkerSummary";
    UserWorkerSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "total_connected",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "in_use",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "team_workers_in_use_by_user",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TeamWorkerSummary = class _TeamWorkerSummary extends Message {
      constructor(data) {
        super();
        this.totalConnected = 0;
        this.inUse = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TeamWorkerSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TeamWorkerSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TeamWorkerSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamWorkerSummary, a, b2);
      }
    };
    TeamWorkerSummary.runtime = proto3;
    TeamWorkerSummary.typeName = "aiserver.v1.TeamWorkerSummary";
    TeamWorkerSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "total_connected",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "in_use",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    TeamWorkerLimitSummary = class _TeamWorkerLimitSummary extends Message {
      constructor(data) {
        super();
        this.totalConnected = 0;
        this.maxWorkers = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TeamWorkerLimitSummary().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TeamWorkerLimitSummary().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TeamWorkerLimitSummary().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TeamWorkerLimitSummary, a, b2);
      }
    };
    TeamWorkerLimitSummary.runtime = proto3;
    TeamWorkerLimitSummary.typeName = "aiserver.v1.TeamWorkerLimitSummary";
    TeamWorkerLimitSummary.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "total_connected",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "max_workers",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    GetPrivateWorkerRequest = class _GetPrivateWorkerRequest extends Message {
      constructor(data) {
        super();
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPrivateWorkerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPrivateWorkerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPrivateWorkerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkerRequest, a, b2);
      }
    };
    GetPrivateWorkerRequest.runtime = proto3;
    GetPrivateWorkerRequest.typeName = "aiserver.v1.GetPrivateWorkerRequest";
    GetPrivateWorkerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetPrivateWorkerResponse = class _GetPrivateWorkerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetPrivateWorkerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetPrivateWorkerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetPrivateWorkerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetPrivateWorkerResponse, a, b2);
      }
    };
    GetPrivateWorkerResponse.runtime = proto3;
    GetPrivateWorkerResponse.typeName = "aiserver.v1.GetPrivateWorkerResponse";
    GetPrivateWorkerResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "worker", kind: "message", T: PrivateWorker }
    ]);
    ReleasePrivateWorkerRequest = class _ReleasePrivateWorkerRequest extends Message {
      constructor(data) {
        super();
        this.workerId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReleasePrivateWorkerRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReleasePrivateWorkerRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReleasePrivateWorkerRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleasePrivateWorkerRequest, a, b2);
      }
    };
    ReleasePrivateWorkerRequest.runtime = proto3;
    ReleasePrivateWorkerRequest.typeName = "aiserver.v1.ReleasePrivateWorkerRequest";
    ReleasePrivateWorkerRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "worker_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReleasePrivateWorkerResponse = class _ReleasePrivateWorkerResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReleasePrivateWorkerResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReleasePrivateWorkerResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReleasePrivateWorkerResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleasePrivateWorkerResponse, a, b2);
      }
    };
    ReleasePrivateWorkerResponse.runtime = proto3;
    ReleasePrivateWorkerResponse.typeName = "aiserver.v1.ReleasePrivateWorkerResponse";
    ReleasePrivateWorkerResponse.fields = proto3.util.newFieldList(() => []);
    BatchRefreshPullRequestStatusRequest = class _BatchRefreshPullRequestStatusRequest extends Message {
      constructor(data) {
        super();
        this.bcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BatchRefreshPullRequestStatusRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BatchRefreshPullRequestStatusRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BatchRefreshPullRequestStatusRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchRefreshPullRequestStatusRequest, a, b2);
      }
    };
    BatchRefreshPullRequestStatusRequest.runtime = proto3;
    BatchRefreshPullRequestStatusRequest.typeName = "aiserver.v1.BatchRefreshPullRequestStatusRequest";
    BatchRefreshPullRequestStatusRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "bc_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    BatchRefreshPullRequestStatusResponse = class _BatchRefreshPullRequestStatusResponse extends Message {
      constructor(data) {
        super();
        this.results = {};
        this.failedBcIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BatchRefreshPullRequestStatusResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BatchRefreshPullRequestStatusResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BatchRefreshPullRequestStatusResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BatchRefreshPullRequestStatusResponse, a, b2);
      }
    };
    BatchRefreshPullRequestStatusResponse.runtime = proto3;
    BatchRefreshPullRequestStatusResponse.typeName = "aiserver.v1.BatchRefreshPullRequestStatusResponse";
    BatchRefreshPullRequestStatusResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "map", K: 9, V: { kind: "message", T: GetDetailedPullRequestStatusResponse } },
      { no: 2, name: "failed_bc_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    BackgroundComposerCachedDetailsProto = class _BackgroundComposerCachedDetailsProto extends Message {
      constructor(data) {
        super();
        this.diffChangesHash = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _BackgroundComposerCachedDetailsProto().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _BackgroundComposerCachedDetailsProto().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _BackgroundComposerCachedDetailsProto().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_BackgroundComposerCachedDetailsProto, a, b2);
      }
    };
    BackgroundComposerCachedDetailsProto.runtime = proto3;
    BackgroundComposerCachedDetailsProto.typeName = "aiserver.v1.BackgroundComposerCachedDetailsProto";
    BackgroundComposerCachedDetailsProto.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "diff_changes_hash",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "detailed_diff", kind: "message", T: GetDiffResponse },
      { no: 3, name: "bc", kind: "message", T: DetailedBackgroundComposer }
    ]);
    AttachAgentStartupTraceRequest = class _AttachAgentStartupTraceRequest extends Message {
      constructor(data) {
        super();
        this.bcId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachAgentStartupTraceRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachAgentStartupTraceRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachAgentStartupTraceRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachAgentStartupTraceRequest, a, b2);
      }
    };
    AttachAgentStartupTraceRequest.runtime = proto3;
    AttachAgentStartupTraceRequest.typeName = "aiserver.v1.AttachAgentStartupTraceRequest";
    AttachAgentStartupTraceRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "bc_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "last_event_id", kind: "scalar", T: 9, opt: true }
    ]);
    AttachAgentStartupTraceResponse = class _AttachAgentStartupTraceResponse extends Message {
      constructor(data) {
        super();
        this.eventId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AttachAgentStartupTraceResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AttachAgentStartupTraceResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AttachAgentStartupTraceResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AttachAgentStartupTraceResponse, a, b2);
      }
    };
    AttachAgentStartupTraceResponse.runtime = proto3;
    AttachAgentStartupTraceResponse.typeName = "aiserver.v1.AttachAgentStartupTraceResponse";
    AttachAgentStartupTraceResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "event_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "trace_event", kind: "message", T: AgentStartupTraceEvent }
    ]);
    ListAgentStoresRequest = class _ListAgentStoresRequest extends Message {
      constructor(data) {
        super();
        this.n = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoresRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoresRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoresRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoresRequest, a, b2);
      }
    };
    ListAgentStoresRequest.runtime = proto3;
    ListAgentStoresRequest.typeName = "aiserver.v1.ListAgentStoresRequest";
    ListAgentStoresRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "n",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 5, name: "page_token", kind: "scalar", T: 9, opt: true }
    ]);
    AgentStoreSourceRef = class _AgentStoreSourceRef extends Message {
      constructor(data) {
        super();
        this.kind = AgentStoreSourceKind.UNSPECIFIED;
        this.sourceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreSourceRef().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreSourceRef().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreSourceRef().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreSourceRef, a, b2);
      }
    };
    AgentStoreSourceRef.runtime = proto3;
    AgentStoreSourceRef.typeName = "aiserver.v1.AgentStoreSourceRef";
    AgentStoreSourceRef.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "kind", kind: "enum", T: proto3.getEnumType(AgentStoreSourceKind) },
      {
        no: 2,
        name: "source_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentStoreMount = class _AgentStoreMount extends Message {
      constructor(data) {
        super();
        this.target = { case: void 0 };
        this.serverGenerated = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMount().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMount().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMount().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMount, a, b2);
      }
    };
    AgentStoreMount.runtime = proto3;
    AgentStoreMount.typeName = "aiserver.v1.AgentStoreMount";
    AgentStoreMount.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "mount_name", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "source", kind: "message", T: AgentStoreSourceRef, oneof: "target" },
      { no: 3, name: "store_id", kind: "scalar", T: 9, oneof: "target" },
      { no: 4, name: "share_id", kind: "scalar", T: 9, oneof: "target" },
      {
        no: 5,
        name: "server_generated",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AgentStore = class _AgentStore extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.createdAtMs = 0;
        this.updatedAtMs = 0;
        this.repoUrls = [];
        this.shares = [];
        this.kind = AgentStoreKind.UNSPECIFIED;
        this.sourceId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStore().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStore().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStore().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStore, a, b2);
      }
    };
    AgentStore.runtime = proto3;
    AgentStore.typeName = "aiserver.v1.AgentStore";
    AgentStore.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 5,
        name: "updated_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 8, name: "repo_urls", kind: "scalar", T: 9, repeated: true },
      { no: 9, name: "shares", kind: "message", T: SharedAgentStoreInfo, repeated: true },
      { no: 10, name: "kind", kind: "enum", T: proto3.getEnumType(AgentStoreKind) },
      { no: 11, name: "last_file_write_at_ms", kind: "scalar", T: 1, opt: true },
      {
        no: 12,
        name: "source_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 13, name: "source_display_name", kind: "scalar", T: 9, opt: true },
      { no: 14, name: "source", kind: "message", T: AgentStoreSourceRef }
    ]);
    ListAgentStoresResponse = class _ListAgentStoresResponse extends Message {
      constructor(data) {
        super();
        this.stores = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoresResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoresResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoresResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoresResponse, a, b2);
      }
    };
    ListAgentStoresResponse.runtime = proto3;
    ListAgentStoresResponse.typeName = "aiserver.v1.ListAgentStoresResponse";
    ListAgentStoresResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "stores", kind: "message", T: AgentStore, repeated: true },
      {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 4, name: "next_page_token", kind: "scalar", T: 9, opt: true }
    ]);
    ListAgentStoreEntriesRequest = class _ListAgentStoreEntriesRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoreEntriesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoreEntriesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoreEntriesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreEntriesRequest, a, b2);
      }
    };
    ListAgentStoreEntriesRequest.runtime = proto3;
    ListAgentStoreEntriesRequest.typeName = "aiserver.v1.ListAgentStoreEntriesRequest";
    ListAgentStoreEntriesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "share_id", kind: "scalar", T: 9, opt: true }
    ]);
    AgentStoreEntry = class _AgentStoreEntry extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.relativePath = "";
        this.kind = AgentStoreEntryKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreEntry, a, b2);
      }
    };
    AgentStoreEntry.runtime = proto3;
    AgentStoreEntry.typeName = "aiserver.v1.AgentStoreEntry";
    AgentStoreEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "kind", kind: "enum", T: proto3.getEnumType(AgentStoreEntryKind) },
      { no: 4, name: "size_bytes", kind: "scalar", T: 3, opt: true },
      { no: 5, name: "updated_at_ms", kind: "scalar", T: 1, opt: true }
    ]);
    ListAgentStoreEntriesResponse = class _ListAgentStoreEntriesResponse extends Message {
      constructor(data) {
        super();
        this.normalizedRelativePath = "";
        this.entries = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoreEntriesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoreEntriesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoreEntriesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreEntriesResponse, a, b2);
      }
    };
    ListAgentStoreEntriesResponse.runtime = proto3;
    ListAgentStoreEntriesResponse.typeName = "aiserver.v1.ListAgentStoreEntriesResponse";
    ListAgentStoreEntriesResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "normalized_relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "entries", kind: "message", T: AgentStoreEntry, repeated: true }
    ]);
    ReadAgentStoreFileRequest = class _ReadAgentStoreFileRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.relativePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadAgentStoreFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadAgentStoreFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadAgentStoreFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentStoreFileRequest, a, b2);
      }
    };
    ReadAgentStoreFileRequest.runtime = proto3;
    ReadAgentStoreFileRequest.typeName = "aiserver.v1.ReadAgentStoreFileRequest";
    ReadAgentStoreFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "share_id", kind: "scalar", T: 9, opt: true }
    ]);
    ReadAgentStoreFileResponse = class _ReadAgentStoreFileResponse extends Message {
      constructor(data) {
        super();
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReadAgentStoreFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReadAgentStoreFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReadAgentStoreFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReadAgentStoreFileResponse, a, b2);
      }
    };
    ReadAgentStoreFileResponse.runtime = proto3;
    ReadAgentStoreFileResponse.typeName = "aiserver.v1.ReadAgentStoreFileResponse";
    ReadAgentStoreFileResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    MintAgentStoreTokenRequest = class _MintAgentStoreTokenRequest extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MintAgentStoreTokenRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MintAgentStoreTokenRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MintAgentStoreTokenRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintAgentStoreTokenRequest, a, b2);
      }
    };
    MintAgentStoreTokenRequest.runtime = proto3;
    MintAgentStoreTokenRequest.typeName = "aiserver.v1.MintAgentStoreTokenRequest";
    MintAgentStoreTokenRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "share_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "store_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "source", kind: "message", T: AgentStoreSourceRef }
    ]);
    MintAgentStoreTokenResponse = class _MintAgentStoreTokenResponse extends Message {
      constructor(data) {
        super();
        this.token = "";
        this.expiresAtMs = protoInt64.zero;
        this.agentIds = [];
        this.storeIds = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _MintAgentStoreTokenResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _MintAgentStoreTokenResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _MintAgentStoreTokenResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MintAgentStoreTokenResponse, a, b2);
      }
    };
    MintAgentStoreTokenResponse.runtime = proto3;
    MintAgentStoreTokenResponse.typeName = "aiserver.v1.MintAgentStoreTokenResponse";
    MintAgentStoreTokenResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 3, name: "agent_ids", kind: "scalar", T: 9, repeated: true },
      { no: 4, name: "store_ids", kind: "scalar", T: 9, repeated: true }
    ]);
    AgentStoreFileEntry = class _AgentStoreFileEntry extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.etag = "";
        this.sizeBytes = protoInt64.zero;
        this.lastModifiedMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreFileEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreFileEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreFileEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreFileEntry, a, b2);
      }
    };
    AgentStoreFileEntry.runtime = proto3;
    AgentStoreFileEntry.typeName = "aiserver.v1.AgentStoreFileEntry";
    AgentStoreFileEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "etag",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "last_modified_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ListAgentStoreFilesRequest = class _ListAgentStoreFilesRequest extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoreFilesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoreFilesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoreFilesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreFilesRequest, a, b2);
      }
    };
    ListAgentStoreFilesRequest.runtime = proto3;
    ListAgentStoreFilesRequest.typeName = "aiserver.v1.ListAgentStoreFilesRequest";
    ListAgentStoreFilesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "share_id", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "store_id", kind: "scalar", T: 9, opt: true }
    ]);
    ListAgentStoreFilesResponse = class _ListAgentStoreFilesResponse extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.tombstones = [];
        this.listingComplete = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoreFilesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoreFilesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoreFilesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreFilesResponse, a, b2);
      }
    };
    ListAgentStoreFilesResponse.runtime = proto3;
    ListAgentStoreFilesResponse.typeName = "aiserver.v1.ListAgentStoreFilesResponse";
    ListAgentStoreFilesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: AgentStoreFileEntry, repeated: true },
      { no: 2, name: "tombstones", kind: "message", T: AgentStoreTombstone, repeated: true },
      {
        no: 3,
        name: "listing_complete",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AgentStoreTombstone = class _AgentStoreTombstone extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.tombstoneEtag = "";
        this.deletedAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreTombstone().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreTombstone().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreTombstone().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreTombstone, a, b2);
      }
    };
    AgentStoreTombstone.runtime = proto3;
    AgentStoreTombstone.typeName = "aiserver.v1.AgentStoreTombstone";
    AgentStoreTombstone.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "tombstone_etag",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "deleted_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ListAgentStoreDirectoryRequest = class _ListAgentStoreDirectoryRequest extends Message {
      constructor(data) {
        super();
        this.relativePath = "";
        this.pageSize = 0;
        this.pageToken = "";
        this.preferCompleteFlatStore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoreDirectoryRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoreDirectoryRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoreDirectoryRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreDirectoryRequest, a, b2);
      }
    };
    ListAgentStoreDirectoryRequest.runtime = proto3;
    ListAgentStoreDirectoryRequest.typeName = "aiserver.v1.ListAgentStoreDirectoryRequest";
    ListAgentStoreDirectoryRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "store_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "share_id", kind: "scalar", T: 9, opt: true },
      {
        no: 3,
        name: "relative_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "page_size",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "page_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "prefer_complete_flat_store",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    ListAgentStoreDirectoryResponse = class _ListAgentStoreDirectoryResponse extends Message {
      constructor(data) {
        super();
        this.files = [];
        this.subdirs = [];
        this.nextPageToken = "";
        this.mode = AgentStoreDirectoryListingMode.UNSPECIFIED;
        this.tombstones = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListAgentStoreDirectoryResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListAgentStoreDirectoryResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListAgentStoreDirectoryResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListAgentStoreDirectoryResponse, a, b2);
      }
    };
    ListAgentStoreDirectoryResponse.runtime = proto3;
    ListAgentStoreDirectoryResponse.typeName = "aiserver.v1.ListAgentStoreDirectoryResponse";
    ListAgentStoreDirectoryResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: AgentStoreFileEntry, repeated: true },
      { no: 2, name: "subdirs", kind: "scalar", T: 9, repeated: true },
      {
        no: 3,
        name: "next_page_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "mode", kind: "enum", T: proto3.getEnumType(AgentStoreDirectoryListingMode) },
      { no: 5, name: "tombstones", kind: "message", T: AgentStoreTombstone, repeated: true }
    ]);
    AgentStoreReadInstruction = class _AgentStoreReadInstruction extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.url = "";
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreReadInstruction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreReadInstruction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreReadInstruction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreReadInstruction, a, b2);
      }
    };
    AgentStoreReadInstruction.runtime = proto3;
    AgentStoreReadInstruction.typeName = "aiserver.v1.AgentStoreReadInstruction";
    AgentStoreReadInstruction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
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
      },
      {
        no: 3,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    PresignAgentStoreReadsRequest = class _PresignAgentStoreReadsRequest extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        this.relPaths = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignAgentStoreReadsRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignAgentStoreReadsRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignAgentStoreReadsRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreReadsRequest, a, b2);
      }
    };
    PresignAgentStoreReadsRequest.runtime = proto3;
    PresignAgentStoreReadsRequest.typeName = "aiserver.v1.PresignAgentStoreReadsRequest";
    PresignAgentStoreReadsRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "rel_paths", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "share_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "store_id", kind: "scalar", T: 9, opt: true }
    ]);
    PresignAgentStoreReadsResponse = class _PresignAgentStoreReadsResponse extends Message {
      constructor(data) {
        super();
        this.instructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignAgentStoreReadsResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignAgentStoreReadsResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignAgentStoreReadsResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreReadsResponse, a, b2);
      }
    };
    PresignAgentStoreReadsResponse.runtime = proto3;
    PresignAgentStoreReadsResponse.typeName = "aiserver.v1.PresignAgentStoreReadsResponse";
    PresignAgentStoreReadsResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "instructions", kind: "message", T: AgentStoreReadInstruction, repeated: true }
    ]);
    AgentStoreMultipartUploadPartDescriptor = class _AgentStoreMultipartUploadPartDescriptor extends Message {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.offsetBytes = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        this.checksumSha256 = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartUploadPartDescriptor().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartUploadPartDescriptor().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartUploadPartDescriptor().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadPartDescriptor, a, b2);
      }
    };
    AgentStoreMultipartUploadPartDescriptor.runtime = proto3;
    AgentStoreMultipartUploadPartDescriptor.typeName = "aiserver.v1.AgentStoreMultipartUploadPartDescriptor";
    AgentStoreMultipartUploadPartDescriptor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "part_number",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "offset_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "checksum_sha256",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    AgentStoreWriteFileEntry = class _AgentStoreWriteFileEntry extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.sizeBytes = protoInt64.zero;
        this.sha = "";
        this.precondition = { case: void 0 };
        this.multipartParts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreWriteFileEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreWriteFileEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreWriteFileEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreWriteFileEntry, a, b2);
      }
    };
    AgentStoreWriteFileEntry.runtime = proto3;
    AgentStoreWriteFileEntry.typeName = "aiserver.v1.AgentStoreWriteFileEntry";
    AgentStoreWriteFileEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "base_etag", kind: "scalar", T: 9, oneof: "precondition" },
      { no: 5, name: "expect_absent", kind: "scalar", T: 8, oneof: "precondition" },
      { no: 6, name: "multipart_parts", kind: "message", T: AgentStoreMultipartUploadPartDescriptor, repeated: true }
    ]);
    AgentStoreConflictWriteInstruction = class _AgentStoreConflictWriteInstruction extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.url = "";
        this.headers = {};
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreConflictWriteInstruction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreConflictWriteInstruction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreConflictWriteInstruction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreConflictWriteInstruction, a, b2);
      }
    };
    AgentStoreConflictWriteInstruction.runtime = proto3;
    AgentStoreConflictWriteInstruction.typeName = "aiserver.v1.AgentStoreConflictWriteInstruction";
    AgentStoreConflictWriteInstruction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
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
      },
      { no: 3, name: "headers", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      {
        no: 4,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "multipart", kind: "message", T: AgentStoreMultipartWriteInstruction, opt: true }
    ]);
    AgentStoreLockRedirect = class _AgentStoreLockRedirect extends Message {
      constructor(data) {
        super();
        this.conflictRelPath = "";
        this.lockExpiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreLockRedirect().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreLockRedirect().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreLockRedirect().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreLockRedirect, a, b2);
      }
    };
    AgentStoreLockRedirect.runtime = proto3;
    AgentStoreLockRedirect.typeName = "aiserver.v1.AgentStoreLockRedirect";
    AgentStoreLockRedirect.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "holder", kind: "message", T: AgentStoreFileLockHolder, opt: true },
      {
        no: 2,
        name: "conflict_rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "lock_expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    AgentStoreWriteInstruction = class _AgentStoreWriteInstruction extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.url = "";
        this.headers = {};
        this.expiresAtMs = protoInt64.zero;
        this.primaryPreconditionFailed = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreWriteInstruction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreWriteInstruction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreWriteInstruction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreWriteInstruction, a, b2);
      }
    };
    AgentStoreWriteInstruction.runtime = proto3;
    AgentStoreWriteInstruction.typeName = "aiserver.v1.AgentStoreWriteInstruction";
    AgentStoreWriteInstruction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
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
      },
      { no: 3, name: "headers", kind: "map", K: 9, V: {
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      } },
      {
        no: 4,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "conflict", kind: "message", T: AgentStoreConflictWriteInstruction, opt: true },
      { no: 6, name: "lock_redirect", kind: "message", T: AgentStoreLockRedirect, opt: true },
      { no: 7, name: "multipart", kind: "message", T: AgentStoreMultipartWriteInstruction, opt: true },
      {
        no: 8,
        name: "primary_precondition_failed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AgentStoreMultipartWriteInstruction = class _AgentStoreMultipartWriteInstruction extends Message {
      constructor(data) {
        super();
        this.parts = [];
        this.partUrlsExpiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartWriteInstruction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartWriteInstruction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartWriteInstruction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteInstruction, a, b2);
      }
    };
    AgentStoreMultipartWriteInstruction.runtime = proto3;
    AgentStoreMultipartWriteInstruction.typeName = "aiserver.v1.AgentStoreMultipartWriteInstruction";
    AgentStoreMultipartWriteInstruction.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context", kind: "message", T: AgentStoreMultipartUploadContext },
      { no: 2, name: "parts", kind: "message", T: AgentStoreMultipartUploadPartInstruction, repeated: true },
      {
        no: 3,
        name: "part_urls_expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    AgentStoreMultipartUploadPartInstruction = class _AgentStoreMultipartUploadPartInstruction extends Message {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.url = "";
        this.headers = {};
        this.offsetBytes = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartUploadPartInstruction().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartUploadPartInstruction().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartUploadPartInstruction().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadPartInstruction, a, b2);
      }
    };
    AgentStoreMultipartUploadPartInstruction.runtime = proto3;
    AgentStoreMultipartUploadPartInstruction.typeName = "aiserver.v1.AgentStoreMultipartUploadPartInstruction";
    AgentStoreMultipartUploadPartInstruction.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "part_number",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "url",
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
        name: "offset_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    AgentStoreMultipartUploadContext = class _AgentStoreMultipartUploadContext extends Message {
      constructor(data) {
        super();
        this.uploadId = "";
        this.storeId = "";
        this.relPath = "";
        this.sizeBytes = protoInt64.zero;
        this.sha = "";
        this.expectedPartCount = 0;
        this.precondition = { case: void 0 };
        this.sessionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartUploadContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartUploadContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartUploadContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadContext, a, b2);
      }
    };
    AgentStoreMultipartUploadContext.runtime = proto3;
    AgentStoreMultipartUploadContext.typeName = "aiserver.v1.AgentStoreMultipartUploadContext";
    AgentStoreMultipartUploadContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 5,
        name: "sha",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "expected_part_count",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      { no: 7, name: "base_etag", kind: "scalar", T: 9, oneof: "precondition" },
      { no: 8, name: "expect_absent", kind: "scalar", T: 8, oneof: "precondition" },
      {
        no: 9,
        name: "session_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    PresignAgentStoreWritesRequest = class _PresignAgentStoreWritesRequest extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignAgentStoreWritesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignAgentStoreWritesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignAgentStoreWritesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreWritesRequest, a, b2);
      }
    };
    PresignAgentStoreWritesRequest.runtime = proto3;
    PresignAgentStoreWritesRequest.typeName = "aiserver.v1.PresignAgentStoreWritesRequest";
    PresignAgentStoreWritesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "files", kind: "message", T: AgentStoreWriteFileEntry, repeated: true },
      { no: 3, name: "store_id", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "lock_token", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "lock_client_uuid", kind: "scalar", T: 9, opt: true }
    ]);
    PresignAgentStoreWritesResponse = class _PresignAgentStoreWritesResponse extends Message {
      constructor(data) {
        super();
        this.instructions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignAgentStoreWritesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignAgentStoreWritesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignAgentStoreWritesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignAgentStoreWritesResponse, a, b2);
      }
    };
    PresignAgentStoreWritesResponse.runtime = proto3;
    PresignAgentStoreWritesResponse.typeName = "aiserver.v1.PresignAgentStoreWritesResponse";
    PresignAgentStoreWritesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "instructions", kind: "message", T: AgentStoreWriteInstruction, repeated: true }
    ]);
    AgentStoreMultipartUploadedPart = class _AgentStoreMultipartUploadedPart extends Message {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.etag = "";
        this.checksumSha256 = new Uint8Array(0);
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartUploadedPart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartUploadedPart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartUploadedPart().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartUploadedPart, a, b2);
      }
    };
    AgentStoreMultipartUploadedPart.runtime = proto3;
    AgentStoreMultipartUploadedPart.typeName = "aiserver.v1.AgentStoreMultipartUploadedPart";
    AgentStoreMultipartUploadedPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "part_number",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "etag",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "checksum_sha256",
        kind: "scalar",
        T: 12
        /* ScalarType.BYTES */
      }
    ]);
    AgentStoreMultipartWriteCompletion = class _AgentStoreMultipartWriteCompletion extends Message {
      constructor(data) {
        super();
        this.parts = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartWriteCompletion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartWriteCompletion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartWriteCompletion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteCompletion, a, b2);
      }
    };
    AgentStoreMultipartWriteCompletion.runtime = proto3;
    AgentStoreMultipartWriteCompletion.typeName = "aiserver.v1.AgentStoreMultipartWriteCompletion";
    AgentStoreMultipartWriteCompletion.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context", kind: "message", T: AgentStoreMultipartUploadContext },
      { no: 2, name: "parts", kind: "message", T: AgentStoreMultipartUploadedPart, repeated: true }
    ]);
    CompleteAgentStoreMultipartWritesRequest = class _CompleteAgentStoreMultipartWritesRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.completions = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CompleteAgentStoreMultipartWritesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CompleteAgentStoreMultipartWritesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CompleteAgentStoreMultipartWritesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteAgentStoreMultipartWritesRequest, a, b2);
      }
    };
    CompleteAgentStoreMultipartWritesRequest.runtime = proto3;
    CompleteAgentStoreMultipartWritesRequest.typeName = "aiserver.v1.CompleteAgentStoreMultipartWritesRequest";
    CompleteAgentStoreMultipartWritesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "completions", kind: "message", T: AgentStoreMultipartWriteCompletion, repeated: true }
    ]);
    AgentStoreMultipartWriteSuccess = class _AgentStoreMultipartWriteSuccess extends Message {
      constructor(data) {
        super();
        this.etag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartWriteSuccess().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartWriteSuccess().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartWriteSuccess().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteSuccess, a, b2);
      }
    };
    AgentStoreMultipartWriteSuccess.runtime = proto3;
    AgentStoreMultipartWriteSuccess.typeName = "aiserver.v1.AgentStoreMultipartWriteSuccess";
    AgentStoreMultipartWriteSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "etag",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AgentStoreMultipartOperationFailure = class _AgentStoreMultipartOperationFailure extends Message {
      constructor(data) {
        super();
        this.code = AgentStoreMultipartOperationFailureCode.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartOperationFailure().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartOperationFailure().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartOperationFailure().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartOperationFailure, a, b2);
      }
    };
    AgentStoreMultipartOperationFailure.runtime = proto3;
    AgentStoreMultipartOperationFailure.typeName = "aiserver.v1.AgentStoreMultipartOperationFailure";
    AgentStoreMultipartOperationFailure.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "code", kind: "enum", T: proto3.getEnumType(AgentStoreMultipartOperationFailureCode) }
    ]);
    AgentStoreMultipartWriteResult = class _AgentStoreMultipartWriteResult extends Message {
      constructor(data) {
        super();
        this.inputIndex = 0;
        this.relPath = "";
        this.outcome = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartWriteResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartWriteResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartWriteResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteResult, a, b2);
      }
    };
    AgentStoreMultipartWriteResult.runtime = proto3;
    AgentStoreMultipartWriteResult.typeName = "aiserver.v1.AgentStoreMultipartWriteResult";
    AgentStoreMultipartWriteResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "input_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "success", kind: "message", T: AgentStoreMultipartWriteSuccess, oneof: "outcome" },
      { no: 4, name: "failure", kind: "message", T: AgentStoreMultipartOperationFailure, oneof: "outcome" }
    ]);
    CompleteAgentStoreMultipartWritesResponse = class _CompleteAgentStoreMultipartWritesResponse extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CompleteAgentStoreMultipartWritesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CompleteAgentStoreMultipartWritesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CompleteAgentStoreMultipartWritesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompleteAgentStoreMultipartWritesResponse, a, b2);
      }
    };
    CompleteAgentStoreMultipartWritesResponse.runtime = proto3;
    CompleteAgentStoreMultipartWritesResponse.typeName = "aiserver.v1.CompleteAgentStoreMultipartWritesResponse";
    CompleteAgentStoreMultipartWritesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: AgentStoreMultipartWriteResult, repeated: true }
    ]);
    AgentStoreMultipartWriteAbort = class _AgentStoreMultipartWriteAbort extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartWriteAbort().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartWriteAbort().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartWriteAbort().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartWriteAbort, a, b2);
      }
    };
    AgentStoreMultipartWriteAbort.runtime = proto3;
    AgentStoreMultipartWriteAbort.typeName = "aiserver.v1.AgentStoreMultipartWriteAbort";
    AgentStoreMultipartWriteAbort.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "context", kind: "message", T: AgentStoreMultipartUploadContext }
    ]);
    AbortAgentStoreMultipartWritesRequest = class _AbortAgentStoreMultipartWritesRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.uploads = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AbortAgentStoreMultipartWritesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AbortAgentStoreMultipartWritesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AbortAgentStoreMultipartWritesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAgentStoreMultipartWritesRequest, a, b2);
      }
    };
    AbortAgentStoreMultipartWritesRequest.runtime = proto3;
    AbortAgentStoreMultipartWritesRequest.typeName = "aiserver.v1.AbortAgentStoreMultipartWritesRequest";
    AbortAgentStoreMultipartWritesRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "uploads", kind: "message", T: AgentStoreMultipartWriteAbort, repeated: true }
    ]);
    AgentStoreMultipartAbortSuccess = class _AgentStoreMultipartAbortSuccess extends Message {
      constructor(data) {
        super();
        this.alreadyFinished = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartAbortSuccess().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartAbortSuccess().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartAbortSuccess().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartAbortSuccess, a, b2);
      }
    };
    AgentStoreMultipartAbortSuccess.runtime = proto3;
    AgentStoreMultipartAbortSuccess.typeName = "aiserver.v1.AgentStoreMultipartAbortSuccess";
    AgentStoreMultipartAbortSuccess.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "already_finished",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    AgentStoreMultipartAbortResult = class _AgentStoreMultipartAbortResult extends Message {
      constructor(data) {
        super();
        this.inputIndex = 0;
        this.relPath = "";
        this.outcome = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreMultipartAbortResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreMultipartAbortResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreMultipartAbortResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreMultipartAbortResult, a, b2);
      }
    };
    AgentStoreMultipartAbortResult.runtime = proto3;
    AgentStoreMultipartAbortResult.typeName = "aiserver.v1.AgentStoreMultipartAbortResult";
    AgentStoreMultipartAbortResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "input_index",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 2,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "success", kind: "message", T: AgentStoreMultipartAbortSuccess, oneof: "outcome" },
      { no: 4, name: "failure", kind: "message", T: AgentStoreMultipartOperationFailure, oneof: "outcome" }
    ]);
    AbortAgentStoreMultipartWritesResponse = class _AbortAgentStoreMultipartWritesResponse extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AbortAgentStoreMultipartWritesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AbortAgentStoreMultipartWritesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AbortAgentStoreMultipartWritesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortAgentStoreMultipartWritesResponse, a, b2);
      }
    };
    AbortAgentStoreMultipartWritesResponse.runtime = proto3;
    AbortAgentStoreMultipartWritesResponse.typeName = "aiserver.v1.AbortAgentStoreMultipartWritesResponse";
    AbortAgentStoreMultipartWritesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: AgentStoreMultipartAbortResult, repeated: true }
    ]);
    PromptUploadPart = class _PromptUploadPart extends Message {
      constructor(data) {
        super();
        this.partNumber = 0;
        this.url = "";
        this.offsetBytes = protoInt64.zero;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PromptUploadPart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PromptUploadPart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PromptUploadPart().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PromptUploadPart, a, b2);
      }
    };
    PromptUploadPart.runtime = proto3;
    PromptUploadPart.typeName = "aiserver.v1.PromptUploadPart";
    PromptUploadPart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "part_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "offset_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 4,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    PresignPromptUploadRequest = class _PresignPromptUploadRequest extends Message {
      constructor(data) {
        super();
        this.filename = "";
        this.mimeType = "";
        this.contentLengthBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignPromptUploadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignPromptUploadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignPromptUploadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignPromptUploadRequest, a, b2);
      }
    };
    PresignPromptUploadRequest.runtime = proto3;
    PresignPromptUploadRequest.typeName = "aiserver.v1.PresignPromptUploadRequest";
    PresignPromptUploadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "filename",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "mime_type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "content_length_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "team_id", kind: "scalar", T: 5, opt: true }
    ]);
    PresignPromptUploadResponse = class _PresignPromptUploadResponse extends Message {
      constructor(data) {
        super();
        this.uploadId = "";
        this.urlsExpireAtMs = protoInt64.zero;
        this.upload = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignPromptUploadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignPromptUploadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignPromptUploadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignPromptUploadResponse, a, b2);
      }
    };
    PresignPromptUploadResponse.runtime = proto3;
    PresignPromptUploadResponse.typeName = "aiserver.v1.PresignPromptUploadResponse";
    PresignPromptUploadResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "urls_expire_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 5, name: "multipart", kind: "message", T: PresignPromptUploadResponse_Multipart, oneof: "upload" }
    ]);
    PresignPromptUploadResponse_Multipart = class _PresignPromptUploadResponse_Multipart extends Message {
      constructor(data) {
        super();
        this.s3UploadId = "";
        this.parts = [];
        this.partSizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _PresignPromptUploadResponse_Multipart().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _PresignPromptUploadResponse_Multipart().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _PresignPromptUploadResponse_Multipart().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_PresignPromptUploadResponse_Multipart, a, b2);
      }
    };
    PresignPromptUploadResponse_Multipart.runtime = proto3;
    PresignPromptUploadResponse_Multipart.typeName = "aiserver.v1.PresignPromptUploadResponse.Multipart";
    PresignPromptUploadResponse_Multipart.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "s3_upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "parts", kind: "message", T: PromptUploadPart, repeated: true },
      {
        no: 3,
        name: "part_size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    CompletePromptUploadRequest = class _CompletePromptUploadRequest extends Message {
      constructor(data) {
        super();
        this.uploadId = "";
        this.s3UploadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CompletePromptUploadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CompletePromptUploadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CompletePromptUploadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletePromptUploadRequest, a, b2);
      }
    };
    CompletePromptUploadRequest.runtime = proto3;
    CompletePromptUploadRequest.typeName = "aiserver.v1.CompletePromptUploadRequest";
    CompletePromptUploadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "s3_upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    CompletePromptUploadResponse = class _CompletePromptUploadResponse extends Message {
      constructor(data) {
        super();
        this.status = PromptUploadCompletionStatus.UNSPECIFIED;
        this.sizeBytes = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _CompletePromptUploadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _CompletePromptUploadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _CompletePromptUploadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_CompletePromptUploadResponse, a, b2);
      }
    };
    CompletePromptUploadResponse.runtime = proto3;
    CompletePromptUploadResponse.typeName = "aiserver.v1.CompletePromptUploadResponse";
    CompletePromptUploadResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "status", kind: "enum", T: proto3.getEnumType(PromptUploadCompletionStatus) },
      {
        no: 2,
        name: "size_bytes",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    AbortPromptUploadRequest = class _AbortPromptUploadRequest extends Message {
      constructor(data) {
        super();
        this.uploadId = "";
        this.s3UploadId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AbortPromptUploadRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AbortPromptUploadRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AbortPromptUploadRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortPromptUploadRequest, a, b2);
      }
    };
    AbortPromptUploadRequest.runtime = proto3;
    AbortPromptUploadRequest.typeName = "aiserver.v1.AbortPromptUploadRequest";
    AbortPromptUploadRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "s3_upload_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AbortPromptUploadResponse = class _AbortPromptUploadResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AbortPromptUploadResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AbortPromptUploadResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AbortPromptUploadResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AbortPromptUploadResponse, a, b2);
      }
    };
    AbortPromptUploadResponse.runtime = proto3;
    AbortPromptUploadResponse.typeName = "aiserver.v1.AbortPromptUploadResponse";
    AbortPromptUploadResponse.fields = proto3.util.newFieldList(() => []);
    AgentStoreFileLockHolder = class _AgentStoreFileLockHolder extends Message {
      constructor(data) {
        super();
        this.clientUuid = "";
        this.pid = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreFileLockHolder().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreFileLockHolder().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreFileLockHolder().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreFileLockHolder, a, b2);
      }
    };
    AgentStoreFileLockHolder.runtime = proto3;
    AgentStoreFileLockHolder.typeName = "aiserver.v1.AgentStoreFileLockHolder";
    AgentStoreFileLockHolder.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "client_uuid",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "pid",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      }
    ]);
    AcquireAgentStoreFileLockRequest = class _AcquireAgentStoreFileLockRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        this.acquisitionId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AcquireAgentStoreFileLockRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AcquireAgentStoreFileLockRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AcquireAgentStoreFileLockRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcquireAgentStoreFileLockRequest, a, b2);
      }
    };
    AcquireAgentStoreFileLockRequest.runtime = proto3;
    AcquireAgentStoreFileLockRequest.typeName = "aiserver.v1.AcquireAgentStoreFileLockRequest";
    AcquireAgentStoreFileLockRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "holder", kind: "message", T: AgentStoreFileLockHolder },
      {
        no: 4,
        name: "acquisition_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "ttl_seconds", kind: "scalar", T: 3, opt: true }
    ]);
    AcquireAgentStoreFileLockResponse = class _AcquireAgentStoreFileLockResponse extends Message {
      constructor(data) {
        super();
        this.acquired = false;
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AcquireAgentStoreFileLockResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AcquireAgentStoreFileLockResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AcquireAgentStoreFileLockResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AcquireAgentStoreFileLockResponse, a, b2);
      }
    };
    AcquireAgentStoreFileLockResponse.runtime = proto3;
    AcquireAgentStoreFileLockResponse.typeName = "aiserver.v1.AcquireAgentStoreFileLockResponse";
    AcquireAgentStoreFileLockResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "acquired",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "lock_token", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "current_holder", kind: "message", T: AgentStoreFileLockHolder, opt: true },
      {
        no: 4,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    RenewAgentStoreFileLockRequest = class _RenewAgentStoreFileLockRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        this.lockToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RenewAgentStoreFileLockRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RenewAgentStoreFileLockRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RenewAgentStoreFileLockRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenewAgentStoreFileLockRequest, a, b2);
      }
    };
    RenewAgentStoreFileLockRequest.runtime = proto3;
    RenewAgentStoreFileLockRequest.typeName = "aiserver.v1.RenewAgentStoreFileLockRequest";
    RenewAgentStoreFileLockRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "lock_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    RenewAgentStoreFileLockResponse = class _RenewAgentStoreFileLockResponse extends Message {
      constructor(data) {
        super();
        this.renewed = false;
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _RenewAgentStoreFileLockResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _RenewAgentStoreFileLockResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _RenewAgentStoreFileLockResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RenewAgentStoreFileLockResponse, a, b2);
      }
    };
    RenewAgentStoreFileLockResponse.runtime = proto3;
    RenewAgentStoreFileLockResponse.typeName = "aiserver.v1.RenewAgentStoreFileLockResponse";
    RenewAgentStoreFileLockResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "renewed",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    ReleaseAgentStoreFileLockRequest = class _ReleaseAgentStoreFileLockRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        this.lockToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReleaseAgentStoreFileLockRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReleaseAgentStoreFileLockRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReleaseAgentStoreFileLockRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleaseAgentStoreFileLockRequest, a, b2);
      }
    };
    ReleaseAgentStoreFileLockRequest.runtime = proto3;
    ReleaseAgentStoreFileLockRequest.typeName = "aiserver.v1.ReleaseAgentStoreFileLockRequest";
    ReleaseAgentStoreFileLockRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "lock_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    ReleaseAgentStoreFileLockResponse = class _ReleaseAgentStoreFileLockResponse extends Message {
      constructor(data) {
        super();
        this.released = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ReleaseAgentStoreFileLockResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ReleaseAgentStoreFileLockResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ReleaseAgentStoreFileLockResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ReleaseAgentStoreFileLockResponse, a, b2);
      }
    };
    ReleaseAgentStoreFileLockResponse.runtime = proto3;
    ReleaseAgentStoreFileLockResponse.typeName = "aiserver.v1.ReleaseAgentStoreFileLockResponse";
    ReleaseAgentStoreFileLockResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "released",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    GetAgentStoreFileLockRequest = class _GetAgentStoreFileLockRequest extends Message {
      constructor(data) {
        super();
        this.storeId = "";
        this.relPath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetAgentStoreFileLockRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetAgentStoreFileLockRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetAgentStoreFileLockRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStoreFileLockRequest, a, b2);
      }
    };
    GetAgentStoreFileLockRequest.runtime = proto3;
    GetAgentStoreFileLockRequest.typeName = "aiserver.v1.GetAgentStoreFileLockRequest";
    GetAgentStoreFileLockRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    GetAgentStoreFileLockResponse = class _GetAgentStoreFileLockResponse extends Message {
      constructor(data) {
        super();
        this.held = false;
        this.expiresAtMs = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _GetAgentStoreFileLockResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _GetAgentStoreFileLockResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _GetAgentStoreFileLockResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetAgentStoreFileLockResponse, a, b2);
      }
    };
    GetAgentStoreFileLockResponse.runtime = proto3;
    GetAgentStoreFileLockResponse.typeName = "aiserver.v1.GetAgentStoreFileLockResponse";
    GetAgentStoreFileLockResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "held",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "holder", kind: "message", T: AgentStoreFileLockHolder, opt: true },
      {
        no: 3,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      }
    ]);
    AgentStoreDeleteFileEntry = class _AgentStoreDeleteFileEntry extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.baseEtag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreDeleteFileEntry().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreDeleteFileEntry().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreDeleteFileEntry().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreDeleteFileEntry, a, b2);
      }
    };
    AgentStoreDeleteFileEntry.runtime = proto3;
    AgentStoreDeleteFileEntry.typeName = "aiserver.v1.AgentStoreDeleteFileEntry";
    AgentStoreDeleteFileEntry.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "base_etag",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "mutation_id", kind: "scalar", T: 9, opt: true }
    ]);
    AgentStoreDeleteFileResult = class _AgentStoreDeleteFileResult extends Message {
      constructor(data) {
        super();
        this.relPath = "";
        this.status = AgentStoreDeleteFileStatus.UNSPECIFIED;
        this.tombstoneEtag = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AgentStoreDeleteFileResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AgentStoreDeleteFileResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AgentStoreDeleteFileResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentStoreDeleteFileResult, a, b2);
      }
    };
    AgentStoreDeleteFileResult.runtime = proto3;
    AgentStoreDeleteFileResult.typeName = "aiserver.v1.AgentStoreDeleteFileResult";
    AgentStoreDeleteFileResult.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "rel_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "status", kind: "enum", T: proto3.getEnumType(AgentStoreDeleteFileStatus) },
      {
        no: 3,
        name: "tombstone_etag",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "current_etag", kind: "scalar", T: 9, opt: true }
    ]);
    DeleteAgentStoreFilesRequest = class _DeleteAgentStoreFilesRequest extends Message {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteAgentStoreFilesRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteAgentStoreFilesRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteAgentStoreFilesRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAgentStoreFilesRequest, a, b2);
      }
    };
    DeleteAgentStoreFilesRequest.runtime = proto3;
    DeleteAgentStoreFilesRequest.typeName = "aiserver.v1.DeleteAgentStoreFilesRequest";
    DeleteAgentStoreFilesRequest.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "store_id", kind: "scalar", T: 9, opt: true },
      { no: 2, name: "files", kind: "message", T: AgentStoreDeleteFileEntry, repeated: true }
    ]);
    DeleteAgentStoreFilesResponse = class _DeleteAgentStoreFilesResponse extends Message {
      constructor(data) {
        super();
        this.results = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _DeleteAgentStoreFilesResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _DeleteAgentStoreFilesResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _DeleteAgentStoreFilesResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DeleteAgentStoreFilesResponse, a, b2);
      }
    };
    DeleteAgentStoreFilesResponse.runtime = proto3;
    DeleteAgentStoreFilesResponse.typeName = "aiserver.v1.DeleteAgentStoreFilesResponse";
    DeleteAgentStoreFilesResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "results", kind: "message", T: AgentStoreDeleteFileResult, repeated: true }
    ]);
    SharedAgentStoreInfo = class _SharedAgentStoreInfo extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        this.pathPrefix = "";
        this.visibility = AgentStoreShareVisibility.UNSPECIFIED;
        this.createdAtMs = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SharedAgentStoreInfo().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SharedAgentStoreInfo().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SharedAgentStoreInfo().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedAgentStoreInfo, a, b2);
      }
    };
    SharedAgentStoreInfo.runtime = proto3;
    SharedAgentStoreInfo.typeName = "aiserver.v1.SharedAgentStoreInfo";
    SharedAgentStoreInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "path_prefix",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "visibility", kind: "enum", T: proto3.getEnumType(AgentStoreShareVisibility) },
      {
        no: 4,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 5, name: "revoked_at_ms", kind: "scalar", T: 1, opt: true }
    ]);
    ShareAgentStoreRequest = class _ShareAgentStoreRequest extends Message {
      constructor(data) {
        super();
        this.agentId = "";
        this.pathPrefix = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShareAgentStoreRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShareAgentStoreRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShareAgentStoreRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareAgentStoreRequest, a, b2);
      }
    };
    ShareAgentStoreRequest.runtime = proto3;
    ShareAgentStoreRequest.typeName = "aiserver.v1.ShareAgentStoreRequest";
    ShareAgentStoreRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "path_prefix",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "store_id", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "source", kind: "message", T: AgentStoreSourceRef }
    ]);
    ShareAgentStoreResponse = class _ShareAgentStoreResponse extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        this.shareUrl = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ShareAgentStoreResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ShareAgentStoreResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ShareAgentStoreResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ShareAgentStoreResponse, a, b2);
      }
    };
    ShareAgentStoreResponse.runtime = proto3;
    ShareAgentStoreResponse.typeName = "aiserver.v1.ShareAgentStoreResponse";
    ShareAgentStoreResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "share_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UnshareAgentStoreRequest = class _UnshareAgentStoreRequest extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnshareAgentStoreRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnshareAgentStoreRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnshareAgentStoreRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareAgentStoreRequest, a, b2);
      }
    };
    UnshareAgentStoreRequest.runtime = proto3;
    UnshareAgentStoreRequest.typeName = "aiserver.v1.UnshareAgentStoreRequest";
    UnshareAgentStoreRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    UnshareAgentStoreResponse = class _UnshareAgentStoreResponse extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _UnshareAgentStoreResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _UnshareAgentStoreResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _UnshareAgentStoreResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_UnshareAgentStoreResponse, a, b2);
      }
    };
    UnshareAgentStoreResponse.runtime = proto3;
    UnshareAgentStoreResponse.typeName = "aiserver.v1.UnshareAgentStoreResponse";
    UnshareAgentStoreResponse.fields = proto3.util.newFieldList(() => []);
    ListSharedAgentStoresRequest = class _ListSharedAgentStoresRequest extends Message {
      constructor(data) {
        super();
        this.limit = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListSharedAgentStoresRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListSharedAgentStoresRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListSharedAgentStoresRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedAgentStoresRequest, a, b2);
      }
    };
    ListSharedAgentStoresRequest.runtime = proto3;
    ListSharedAgentStoresRequest.typeName = "aiserver.v1.ListSharedAgentStoresRequest";
    ListSharedAgentStoresRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "limit",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 2, name: "created_before_ms", kind: "scalar", T: 1, opt: true },
      { no: 3, name: "owning_user_id", kind: "scalar", T: 5, opt: true },
      { no: 4, name: "search_query", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "scope", kind: "enum", T: proto3.getEnumType(ListSharedAgentStoresScope), opt: true },
      { no: 6, name: "created_before_share_id", kind: "scalar", T: 9, opt: true }
    ]);
    SharedAgentStoreListing = class _SharedAgentStoreListing extends Message {
      constructor(data) {
        super();
        this.shareId = "";
        this.agentId = "";
        this.storeId = "";
        this.pathPrefix = "";
        this.visibility = AgentStoreShareVisibility.UNSPECIFIED;
        this.createdAtMs = 0;
        this.ownerDisplayName = "";
        this.storeKind = "";
        this.kind = AgentStoreKind.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _SharedAgentStoreListing().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _SharedAgentStoreListing().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _SharedAgentStoreListing().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SharedAgentStoreListing, a, b2);
      }
    };
    SharedAgentStoreListing.runtime = proto3;
    SharedAgentStoreListing.typeName = "aiserver.v1.SharedAgentStoreListing";
    SharedAgentStoreListing.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "share_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "agent_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "store_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "path_prefix",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "visibility", kind: "enum", T: proto3.getEnumType(AgentStoreShareVisibility) },
      {
        no: 6,
        name: "created_at_ms",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      { no: 7, name: "revoked_at_ms", kind: "scalar", T: 1, opt: true },
      { no: 8, name: "owning_user_id", kind: "scalar", T: 5, opt: true },
      { no: 9, name: "owning_team_id", kind: "scalar", T: 5, opt: true },
      {
        no: 10,
        name: "owner_display_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 11,
        name: "store_kind",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 12, name: "kind", kind: "enum", T: proto3.getEnumType(AgentStoreKind) },
      { no: 13, name: "source", kind: "message", T: AgentStoreSourceRef }
    ]);
    ListSharedAgentStoresResponse = class _ListSharedAgentStoresResponse extends Message {
      constructor(data) {
        super();
        this.listings = [];
        this.hasMore = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ListSharedAgentStoresResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ListSharedAgentStoresResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ListSharedAgentStoresResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ListSharedAgentStoresResponse, a, b2);
      }
    };
    ListSharedAgentStoresResponse.runtime = proto3;
    ListSharedAgentStoresResponse.typeName = "aiserver.v1.ListSharedAgentStoresResponse";
    ListSharedAgentStoresResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "listings", kind: "message", T: SharedAgentStoreListing, repeated: true },
      {
        no: 2,
        name: "has_more",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 3, name: "next_created_before_ms", kind: "scalar", T: 1, opt: true },
      { no: 4, name: "next_created_before_share_id", kind: "scalar", T: 9, opt: true }
    ]);
  }
});

