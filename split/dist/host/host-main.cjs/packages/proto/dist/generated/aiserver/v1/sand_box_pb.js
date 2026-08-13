// ../packages/proto/dist/generated/aiserver/v1/sand_box_pb.js
init_esm();
var SandSetupManifestScopeKind;
(function(SandSetupManifestScopeKind2) {
  SandSetupManifestScopeKind2[SandSetupManifestScopeKind2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  SandSetupManifestScopeKind2[SandSetupManifestScopeKind2["USER"] = 1] = "USER";
  SandSetupManifestScopeKind2[SandSetupManifestScopeKind2["TEAM"] = 2] = "TEAM";
  SandSetupManifestScopeKind2[SandSetupManifestScopeKind2["ORGANIZATION"] = 3] = "ORGANIZATION";
})(SandSetupManifestScopeKind || (SandSetupManifestScopeKind = {}));
proto3.util.setEnumType(SandSetupManifestScopeKind, "aiserver.v1.SandSetupManifestScopeKind", [
  { no: 0, name: "SAND_SETUP_MANIFEST_SCOPE_KIND_UNSPECIFIED" },
  { no: 1, name: "SAND_SETUP_MANIFEST_SCOPE_KIND_USER" },
  { no: 2, name: "SAND_SETUP_MANIFEST_SCOPE_KIND_TEAM" },
  { no: 3, name: "SAND_SETUP_MANIFEST_SCOPE_KIND_ORGANIZATION" }
]);
var SandBoxMigrationPhase;
(function(SandBoxMigrationPhase2) {
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["BACKING_UP"] = 1] = "BACKING_UP";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["CREATING"] = 2] = "CREATING";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["MOVING"] = 3] = "MOVING";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["CLEANING_UP"] = 4] = "CLEANING_UP";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["WIPING"] = 5] = "WIPING";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["DONE"] = 6] = "DONE";
  SandBoxMigrationPhase2[SandBoxMigrationPhase2["FAILED"] = 7] = "FAILED";
})(SandBoxMigrationPhase || (SandBoxMigrationPhase = {}));
proto3.util.setEnumType(SandBoxMigrationPhase, "aiserver.v1.SandBoxMigrationPhase", [
  { no: 0, name: "SAND_BOX_MIGRATION_PHASE_UNSPECIFIED" },
  { no: 1, name: "SAND_BOX_MIGRATION_PHASE_BACKING_UP" },
  { no: 2, name: "SAND_BOX_MIGRATION_PHASE_CREATING" },
  { no: 3, name: "SAND_BOX_MIGRATION_PHASE_MOVING" },
  { no: 4, name: "SAND_BOX_MIGRATION_PHASE_CLEANING_UP" },
  { no: 5, name: "SAND_BOX_MIGRATION_PHASE_WIPING" },
  { no: 6, name: "SAND_BOX_MIGRATION_PHASE_DONE" },
  { no: 7, name: "SAND_BOX_MIGRATION_PHASE_FAILED" }
]);
var SandBoxRunState;
(function(SandBoxRunState2) {
  SandBoxRunState2[SandBoxRunState2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  SandBoxRunState2[SandBoxRunState2["ABSENT"] = 1] = "ABSENT";
  SandBoxRunState2[SandBoxRunState2["HIBERNATED"] = 2] = "HIBERNATED";
  SandBoxRunState2[SandBoxRunState2["RUNNING"] = 3] = "RUNNING";
})(SandBoxRunState || (SandBoxRunState = {}));
proto3.util.setEnumType(SandBoxRunState, "aiserver.v1.SandBoxRunState", [
  { no: 0, name: "SAND_BOX_RUN_STATE_UNSPECIFIED" },
  { no: 1, name: "SAND_BOX_RUN_STATE_ABSENT" },
  { no: 2, name: "SAND_BOX_RUN_STATE_HIBERNATED" },
  { no: 3, name: "SAND_BOX_RUN_STATE_RUNNING" }
]);
var SandBoxStoreMultipartOperationFailureCode;
(function(SandBoxStoreMultipartOperationFailureCode2) {
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["PRECONDITION_FAILED"] = 1] = "PRECONDITION_FAILED";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["UPLOAD_NOT_FOUND"] = 2] = "UPLOAD_NOT_FOUND";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["INVALID_PARTS"] = 3] = "INVALID_PARTS";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["CHECKSUM_MISMATCH"] = 4] = "CHECKSUM_MISMATCH";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["TRANSIENT"] = 5] = "TRANSIENT";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["INTERNAL"] = 6] = "INTERNAL";
  SandBoxStoreMultipartOperationFailureCode2[SandBoxStoreMultipartOperationFailureCode2["RESTART_REQUIRED"] = 7] = "RESTART_REQUIRED";
})(SandBoxStoreMultipartOperationFailureCode || (SandBoxStoreMultipartOperationFailureCode = {}));
proto3.util.setEnumType(SandBoxStoreMultipartOperationFailureCode, "aiserver.v1.SandBoxStoreMultipartOperationFailureCode", [
  { no: 0, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_UNSPECIFIED" },
  { no: 1, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_PRECONDITION_FAILED" },
  { no: 2, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_UPLOAD_NOT_FOUND" },
  { no: 3, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_INVALID_PARTS" },
  { no: 4, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_CHECKSUM_MISMATCH" },
  { no: 5, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_TRANSIENT" },
  { no: 6, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_INTERNAL" },
  { no: 7, name: "SAND_BOX_STORE_MULTIPART_OPERATION_FAILURE_CODE_RESTART_REQUIRED" }
]);
var NotifySandAgentTurnFinishedRequest = class _NotifySandAgentTurnFinishedRequest extends Message {
  constructor(data) {
    super();
    this.agentId = "";
    this.agentName = "";
    this.messagePreview = "";
    this.lastMessageId = "";
    this.awaitingUserResponse = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _NotifySandAgentTurnFinishedRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _NotifySandAgentTurnFinishedRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _NotifySandAgentTurnFinishedRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_NotifySandAgentTurnFinishedRequest, a, b2);
  }
};
NotifySandAgentTurnFinishedRequest.runtime = proto3;
NotifySandAgentTurnFinishedRequest.typeName = "aiserver.v1.NotifySandAgentTurnFinishedRequest";
NotifySandAgentTurnFinishedRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "agent_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "agent_name",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "message_preview",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "last_message_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "awaiting_user_response",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var NotifySandAgentTurnFinishedResponse = class _NotifySandAgentTurnFinishedResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _NotifySandAgentTurnFinishedResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _NotifySandAgentTurnFinishedResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _NotifySandAgentTurnFinishedResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_NotifySandAgentTurnFinishedResponse, a, b2);
  }
};
NotifySandAgentTurnFinishedResponse.runtime = proto3;
NotifySandAgentTurnFinishedResponse.typeName = "aiserver.v1.NotifySandAgentTurnFinishedResponse";
NotifySandAgentTurnFinishedResponse.fields = proto3.util.newFieldList(() => []);
var ListSandSetupManifestsRequest = class _ListSandSetupManifestsRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandSetupManifestsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandSetupManifestsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandSetupManifestsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandSetupManifestsRequest, a, b2);
  }
};
ListSandSetupManifestsRequest.runtime = proto3;
ListSandSetupManifestsRequest.typeName = "aiserver.v1.ListSandSetupManifestsRequest";
ListSandSetupManifestsRequest.fields = proto3.util.newFieldList(() => []);
var SandSetupManifestEntry = class _SandSetupManifestEntry extends Message {
  constructor(data) {
    super();
    this.id = "";
    this.setup = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandSetupManifestEntry().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandSetupManifestEntry().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandSetupManifestEntry().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandSetupManifestEntry, a, b2);
  }
};
SandSetupManifestEntry.runtime = proto3;
SandSetupManifestEntry.typeName = "aiserver.v1.SandSetupManifestEntry";
SandSetupManifestEntry.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "setup",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "check", kind: "scalar", T: 9, opt: true }
]);
var SandAssignedSetupManifest = class _SandAssignedSetupManifest extends Message {
  constructor(data) {
    super();
    this.scopeKind = SandSetupManifestScopeKind.UNSPECIFIED;
    this.scopeId = "";
    this.manifestId = "";
    this.revision = "";
    this.entries = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandAssignedSetupManifest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandAssignedSetupManifest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandAssignedSetupManifest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandAssignedSetupManifest, a, b2);
  }
};
SandAssignedSetupManifest.runtime = proto3;
SandAssignedSetupManifest.typeName = "aiserver.v1.SandAssignedSetupManifest";
SandAssignedSetupManifest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "scope_kind", kind: "enum", T: proto3.getEnumType(SandSetupManifestScopeKind) },
  {
    no: 2,
    name: "scope_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "manifest_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "revision",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 5, name: "entries", kind: "message", T: SandSetupManifestEntry, repeated: true }
]);
var ListSandSetupManifestsResponse = class _ListSandSetupManifestsResponse extends Message {
  constructor(data) {
    super();
    this.schemaVersion = 0;
    this.manifests = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandSetupManifestsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandSetupManifestsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandSetupManifestsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandSetupManifestsResponse, a, b2);
  }
};
ListSandSetupManifestsResponse.runtime = proto3;
ListSandSetupManifestsResponse.typeName = "aiserver.v1.ListSandSetupManifestsResponse";
ListSandSetupManifestsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "schema_version",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  { no: 2, name: "manifests", kind: "message", T: SandAssignedSetupManifest, repeated: true }
]);
var SandTeamSetupManifest = class _SandTeamSetupManifest extends Message {
  constructor(data) {
    super();
    this.manifestId = "";
    this.revision = "";
    this.etag = "";
    this.entries = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandTeamSetupManifest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandTeamSetupManifest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandTeamSetupManifest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandTeamSetupManifest, a, b2);
  }
};
SandTeamSetupManifest.runtime = proto3;
SandTeamSetupManifest.typeName = "aiserver.v1.SandTeamSetupManifest";
SandTeamSetupManifest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "manifest_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "revision",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "etag",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 4, name: "entries", kind: "message", T: SandSetupManifestEntry, repeated: true }
]);
var ListTeamSandSetupManifestsRequest = class _ListTeamSandSetupManifestsRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListTeamSandSetupManifestsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListTeamSandSetupManifestsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListTeamSandSetupManifestsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListTeamSandSetupManifestsRequest, a, b2);
  }
};
ListTeamSandSetupManifestsRequest.runtime = proto3;
ListTeamSandSetupManifestsRequest.typeName = "aiserver.v1.ListTeamSandSetupManifestsRequest";
ListTeamSandSetupManifestsRequest.fields = proto3.util.newFieldList(() => []);
var ListTeamSandSetupManifestsResponse = class _ListTeamSandSetupManifestsResponse extends Message {
  constructor(data) {
    super();
    this.teamId = "";
    this.canManage = false;
    this.manifests = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListTeamSandSetupManifestsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListTeamSandSetupManifestsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListTeamSandSetupManifestsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListTeamSandSetupManifestsResponse, a, b2);
  }
};
ListTeamSandSetupManifestsResponse.runtime = proto3;
ListTeamSandSetupManifestsResponse.typeName = "aiserver.v1.ListTeamSandSetupManifestsResponse";
ListTeamSandSetupManifestsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "can_manage",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 3, name: "manifests", kind: "message", T: SandTeamSetupManifest, repeated: true }
]);
var SaveTeamSandSetupManifestRequest = class _SaveTeamSandSetupManifestRequest extends Message {
  constructor(data) {
    super();
    this.manifestId = "";
    this.expectedEtag = "";
    this.entries = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SaveTeamSandSetupManifestRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SaveTeamSandSetupManifestRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SaveTeamSandSetupManifestRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SaveTeamSandSetupManifestRequest, a, b2);
  }
};
SaveTeamSandSetupManifestRequest.runtime = proto3;
SaveTeamSandSetupManifestRequest.typeName = "aiserver.v1.SaveTeamSandSetupManifestRequest";
SaveTeamSandSetupManifestRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "manifest_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "expected_etag",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 3, name: "entries", kind: "message", T: SandSetupManifestEntry, repeated: true }
]);
var SaveTeamSandSetupManifestResponse = class _SaveTeamSandSetupManifestResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SaveTeamSandSetupManifestResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SaveTeamSandSetupManifestResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SaveTeamSandSetupManifestResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SaveTeamSandSetupManifestResponse, a, b2);
  }
};
SaveTeamSandSetupManifestResponse.runtime = proto3;
SaveTeamSandSetupManifestResponse.typeName = "aiserver.v1.SaveTeamSandSetupManifestResponse";
SaveTeamSandSetupManifestResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "manifest", kind: "message", T: SandTeamSetupManifest }
]);
var DeleteTeamSandSetupManifestRequest = class _DeleteTeamSandSetupManifestRequest extends Message {
  constructor(data) {
    super();
    this.manifestId = "";
    this.expectedEtag = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DeleteTeamSandSetupManifestRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DeleteTeamSandSetupManifestRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DeleteTeamSandSetupManifestRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DeleteTeamSandSetupManifestRequest, a, b2);
  }
};
DeleteTeamSandSetupManifestRequest.runtime = proto3;
DeleteTeamSandSetupManifestRequest.typeName = "aiserver.v1.DeleteTeamSandSetupManifestRequest";
DeleteTeamSandSetupManifestRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "manifest_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "expected_etag",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var DeleteTeamSandSetupManifestResponse = class _DeleteTeamSandSetupManifestResponse extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _DeleteTeamSandSetupManifestResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _DeleteTeamSandSetupManifestResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _DeleteTeamSandSetupManifestResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_DeleteTeamSandSetupManifestResponse, a, b2);
  }
};
DeleteTeamSandSetupManifestResponse.runtime = proto3;
DeleteTeamSandSetupManifestResponse.typeName = "aiserver.v1.DeleteTeamSandSetupManifestResponse";
DeleteTeamSandSetupManifestResponse.fields = proto3.util.newFieldList(() => []);
var ListTeamMemberSandBoxesRequest = class _ListTeamMemberSandBoxesRequest extends Message {
  constructor(data) {
    super();
    this.teamId = 0;
    this.userId = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListTeamMemberSandBoxesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListTeamMemberSandBoxesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListTeamMemberSandBoxesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListTeamMemberSandBoxesRequest, a, b2);
  }
};
ListTeamMemberSandBoxesRequest.runtime = proto3;
ListTeamMemberSandBoxesRequest.typeName = "aiserver.v1.ListTeamMemberSandBoxesRequest";
ListTeamMemberSandBoxesRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var TeamMemberSandBoxPod = class _TeamMemberSandBoxPod extends Message {
  constructor(data) {
    super();
    this.cluster = "";
    this.podId = "";
    this.tenantId = "";
    this.flavor = "";
    this.runState = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _TeamMemberSandBoxPod().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _TeamMemberSandBoxPod().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _TeamMemberSandBoxPod().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_TeamMemberSandBoxPod, a, b2);
  }
};
TeamMemberSandBoxPod.runtime = proto3;
TeamMemberSandBoxPod.typeName = "aiserver.v1.TeamMemberSandBoxPod";
TeamMemberSandBoxPod.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "cluster",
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
    name: "tenant_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "run_state",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 6, name: "image_tag", kind: "scalar", T: 9, opt: true },
  { no: 7, name: "created_at_ms", kind: "scalar", T: 3, opt: true },
  { no: 8, name: "last_active_at_ms", kind: "scalar", T: 3, opt: true },
  { no: 9, name: "node_id", kind: "scalar", T: 9, opt: true },
  { no: 10, name: "failure_reason", kind: "scalar", T: 9, opt: true }
]);
var ListTeamMemberSandBoxesResponse = class _ListTeamMemberSandBoxesResponse extends Message {
  constructor(data) {
    super();
    this.userId = 0;
    this.email = "";
    this.name = "";
    this.boxes = [];
    this.scanIncomplete = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListTeamMemberSandBoxesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListTeamMemberSandBoxesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListTeamMemberSandBoxesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListTeamMemberSandBoxesResponse, a, b2);
  }
};
ListTeamMemberSandBoxesResponse.runtime = proto3;
ListTeamMemberSandBoxesResponse.typeName = "aiserver.v1.ListTeamMemberSandBoxesResponse";
ListTeamMemberSandBoxesResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "user_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "email",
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
  { no: 4, name: "boxes", kind: "message", T: TeamMemberSandBoxPod, repeated: true },
  {
    no: 5,
    name: "scan_incomplete",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var KillTeamMemberSandBoxRequest = class _KillTeamMemberSandBoxRequest extends Message {
  constructor(data) {
    super();
    this.teamId = 0;
    this.userId = 0;
    this.podId = "";
    this.cluster = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _KillTeamMemberSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _KillTeamMemberSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _KillTeamMemberSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_KillTeamMemberSandBoxRequest, a, b2);
  }
};
KillTeamMemberSandBoxRequest.runtime = proto3;
KillTeamMemberSandBoxRequest.typeName = "aiserver.v1.KillTeamMemberSandBoxRequest";
KillTeamMemberSandBoxRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "team_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 2,
    name: "user_id",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  },
  {
    no: 3,
    name: "pod_id",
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
  }
]);
var KillTeamMemberSandBoxResponse = class _KillTeamMemberSandBoxResponse extends Message {
  constructor(data) {
    super();
    this.killed = false;
    this.reason = "";
    this.deletedCount = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _KillTeamMemberSandBoxResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _KillTeamMemberSandBoxResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _KillTeamMemberSandBoxResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_KillTeamMemberSandBoxResponse, a, b2);
  }
};
KillTeamMemberSandBoxResponse.runtime = proto3;
KillTeamMemberSandBoxResponse.typeName = "aiserver.v1.KillTeamMemberSandBoxResponse";
KillTeamMemberSandBoxResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "killed",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "deleted_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  }
]);
var EnsureSandBoxRequest = class _EnsureSandBoxRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _EnsureSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _EnsureSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _EnsureSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_EnsureSandBoxRequest, a, b2);
  }
};
EnsureSandBoxRequest.runtime = proto3;
EnsureSandBoxRequest.typeName = "aiserver.v1.EnsureSandBoxRequest";
EnsureSandBoxRequest.fields = proto3.util.newFieldList(() => []);
var EnsureSandBoxWindowRequest = class _EnsureSandBoxWindowRequest extends Message {
  constructor(data) {
    super();
    this.windowIndex = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _EnsureSandBoxWindowRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _EnsureSandBoxWindowRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _EnsureSandBoxWindowRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_EnsureSandBoxWindowRequest, a, b2);
  }
};
EnsureSandBoxWindowRequest.runtime = proto3;
EnsureSandBoxWindowRequest.typeName = "aiserver.v1.EnsureSandBoxWindowRequest";
EnsureSandBoxWindowRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 2,
    name: "window_index",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var EnsureSandBoxResponse = class _EnsureSandBoxResponse extends Message {
  constructor(data) {
    super();
    this.cluster = "";
    this.tenantId = "";
    this.podId = "";
    this.networkToken = "";
    this.execDaemonAuthToken = "";
    this.execDaemonUrl = "";
    this.vncUrl = "";
    this.terminalsFolder = "";
    this.forkVncBaseUrl = "";
    this.gatewayUrl = "";
    this.gatewayToken = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _EnsureSandBoxResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _EnsureSandBoxResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _EnsureSandBoxResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_EnsureSandBoxResponse, a, b2);
  }
};
EnsureSandBoxResponse.runtime = proto3;
EnsureSandBoxResponse.typeName = "aiserver.v1.EnsureSandBoxResponse";
EnsureSandBoxResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "cluster",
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
    name: "pod_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "network_token",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "exec_daemon_auth_token",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 6,
    name: "exec_daemon_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 7,
    name: "vnc_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 8,
    name: "terminals_folder",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 12,
    name: "fork_vnc_base_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  { no: 9, name: "image_update_available", kind: "scalar", T: 8, opt: true },
  {
    no: 10,
    name: "gateway_url",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 11,
    name: "gateway_token",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var RecreateSandBoxRequest = class _RecreateSandBoxRequest extends Message {
  constructor(data) {
    super();
    this.preserveData = false;
    this.force = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RecreateSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RecreateSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RecreateSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RecreateSandBoxRequest, a, b2);
  }
};
RecreateSandBoxRequest.runtime = proto3;
RecreateSandBoxRequest.typeName = "aiserver.v1.RecreateSandBoxRequest";
RecreateSandBoxRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "preserve_data",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "force",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var ForceRecreateSandBoxRequest = class _ForceRecreateSandBoxRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ForceRecreateSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ForceRecreateSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ForceRecreateSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ForceRecreateSandBoxRequest, a, b2);
  }
};
ForceRecreateSandBoxRequest.runtime = proto3;
ForceRecreateSandBoxRequest.typeName = "aiserver.v1.ForceRecreateSandBoxRequest";
ForceRecreateSandBoxRequest.fields = proto3.util.newFieldList(() => []);
var RecreateSandBoxResponse = class _RecreateSandBoxResponse extends Message {
  constructor(data) {
    super();
    this.started = false;
    this.reason = "";
    this.operationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _RecreateSandBoxResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _RecreateSandBoxResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _RecreateSandBoxResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_RecreateSandBoxResponse, a, b2);
  }
};
RecreateSandBoxResponse.runtime = proto3;
RecreateSandBoxResponse.typeName = "aiserver.v1.RecreateSandBoxResponse";
RecreateSandBoxResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "operation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminRecreateSandBoxRequest = class _AdminRecreateSandBoxRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    this.preserveData = false;
    this.force = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminRecreateSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminRecreateSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminRecreateSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminRecreateSandBoxRequest, a, b2);
  }
};
AdminRecreateSandBoxRequest.runtime = proto3;
AdminRecreateSandBoxRequest.typeName = "aiserver.v1.AdminRecreateSandBoxRequest";
AdminRecreateSandBoxRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "preserve_data",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 4,
    name: "force",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var AdminForceRecreateSandBoxRequest = class _AdminForceRecreateSandBoxRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminForceRecreateSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminForceRecreateSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminForceRecreateSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminForceRecreateSandBoxRequest, a, b2);
  }
};
AdminForceRecreateSandBoxRequest.runtime = proto3;
AdminForceRecreateSandBoxRequest.typeName = "aiserver.v1.AdminForceRecreateSandBoxRequest";
AdminForceRecreateSandBoxRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminSandBoxStoreStatusRequest = class _AdminSandBoxStoreStatusRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminSandBoxStoreStatusRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminSandBoxStoreStatusRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminSandBoxStoreStatusRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminSandBoxStoreStatusRequest, a, b2);
  }
};
AdminSandBoxStoreStatusRequest.runtime = proto3;
AdminSandBoxStoreStatusRequest.typeName = "aiserver.v1.AdminSandBoxStoreStatusRequest";
AdminSandBoxStoreStatusRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminSandBoxStoreStatusResponse = class _AdminSandBoxStoreStatusResponse extends Message {
  constructor(data) {
    super();
    this.durable = false;
    this.entryCount = protoInt64.zero;
    this.totalBytes = protoInt64.zero;
    this.lastSnapshotAtMs = protoInt64.zero;
    this.reachable = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminSandBoxStoreStatusResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminSandBoxStoreStatusResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminSandBoxStoreStatusResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminSandBoxStoreStatusResponse, a, b2);
  }
};
AdminSandBoxStoreStatusResponse.runtime = proto3;
AdminSandBoxStoreStatusResponse.typeName = "aiserver.v1.AdminSandBoxStoreStatusResponse";
AdminSandBoxStoreStatusResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "durable",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "entry_count",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 3,
    name: "total_bytes",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 4,
    name: "last_snapshot_at_ms",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 5,
    name: "reachable",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var AdminUpdateSandBoxHostRequest = class _AdminUpdateSandBoxHostRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    this.force = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminUpdateSandBoxHostRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminUpdateSandBoxHostRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminUpdateSandBoxHostRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminUpdateSandBoxHostRequest, a, b2);
  }
};
AdminUpdateSandBoxHostRequest.runtime = proto3;
AdminUpdateSandBoxHostRequest.typeName = "aiserver.v1.AdminUpdateSandBoxHostRequest";
AdminUpdateSandBoxHostRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "force",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var AdminUpdateSandBoxHostResponse = class _AdminUpdateSandBoxHostResponse extends Message {
  constructor(data) {
    super();
    this.started = false;
    this.reason = "";
    this.version = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminUpdateSandBoxHostResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminUpdateSandBoxHostResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminUpdateSandBoxHostResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminUpdateSandBoxHostResponse, a, b2);
  }
};
AdminUpdateSandBoxHostResponse.runtime = proto3;
AdminUpdateSandBoxHostResponse.typeName = "aiserver.v1.AdminUpdateSandBoxHostResponse";
AdminUpdateSandBoxHostResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "version",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminSandBoxHostStatusRequest = class _AdminSandBoxHostStatusRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminSandBoxHostStatusRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminSandBoxHostStatusRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminSandBoxHostStatusRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminSandBoxHostStatusRequest, a, b2);
  }
};
AdminSandBoxHostStatusRequest.runtime = proto3;
AdminSandBoxHostStatusRequest.typeName = "aiserver.v1.AdminSandBoxHostStatusRequest";
AdminSandBoxHostStatusRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminSandBoxHostStatusResponse = class _AdminSandBoxHostStatusResponse extends Message {
  constructor(data) {
    super();
    this.gatewayReachable = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminSandBoxHostStatusResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminSandBoxHostStatusResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminSandBoxHostStatusResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminSandBoxHostStatusResponse, a, b2);
  }
};
AdminSandBoxHostStatusResponse.runtime = proto3;
AdminSandBoxHostStatusResponse.typeName = "aiserver.v1.AdminSandBoxHostStatusResponse";
AdminSandBoxHostStatusResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "gateway_reachable",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 2, name: "host_version", kind: "scalar", T: 9, opt: true },
  { no: 3, name: "host_update_available", kind: "scalar", T: 8, opt: true },
  { no: 4, name: "latest_host_version", kind: "scalar", T: 9, opt: true },
  { no: 5, name: "is_busy", kind: "scalar", T: 8, opt: true },
  { no: 6, name: "last_busy_at_ms", kind: "scalar", T: 3, opt: true }
]);
var AdminSnapshotSandBoxStoreRequest = class _AdminSnapshotSandBoxStoreRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminSnapshotSandBoxStoreRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminSnapshotSandBoxStoreRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminSnapshotSandBoxStoreRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminSnapshotSandBoxStoreRequest, a, b2);
  }
};
AdminSnapshotSandBoxStoreRequest.runtime = proto3;
AdminSnapshotSandBoxStoreRequest.typeName = "aiserver.v1.AdminSnapshotSandBoxStoreRequest";
AdminSnapshotSandBoxStoreRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminSnapshotSandBoxStoreResponse = class _AdminSnapshotSandBoxStoreResponse extends Message {
  constructor(data) {
    super();
    this.ok = false;
    this.manifestEntries = protoInt64.zero;
    this.filesUploaded = protoInt64.zero;
    this.reason = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminSnapshotSandBoxStoreResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminSnapshotSandBoxStoreResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminSnapshotSandBoxStoreResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminSnapshotSandBoxStoreResponse, a, b2);
  }
};
AdminSnapshotSandBoxStoreResponse.runtime = proto3;
AdminSnapshotSandBoxStoreResponse.typeName = "aiserver.v1.AdminSnapshotSandBoxStoreResponse";
AdminSnapshotSandBoxStoreResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "ok",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "manifest_entries",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 3,
    name: "files_uploaded",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 4,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminHibernateSandBoxRequest = class _AdminHibernateSandBoxRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    this.force = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminHibernateSandBoxRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminHibernateSandBoxRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminHibernateSandBoxRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminHibernateSandBoxRequest, a, b2);
  }
};
AdminHibernateSandBoxRequest.runtime = proto3;
AdminHibernateSandBoxRequest.typeName = "aiserver.v1.AdminHibernateSandBoxRequest";
AdminHibernateSandBoxRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "force",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var AdminHibernateSandBoxResponse = class _AdminHibernateSandBoxResponse extends Message {
  constructor(data) {
    super();
    this.started = false;
    this.reason = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminHibernateSandBoxResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminHibernateSandBoxResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminHibernateSandBoxResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminHibernateSandBoxResponse, a, b2);
  }
};
AdminHibernateSandBoxResponse.runtime = proto3;
AdminHibernateSandBoxResponse.typeName = "aiserver.v1.AdminHibernateSandBoxResponse";
AdminHibernateSandBoxResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "started",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminListSandAgentsRequest = class _AdminListSandAgentsRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminListSandAgentsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminListSandAgentsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminListSandAgentsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminListSandAgentsRequest, a, b2);
  }
};
AdminListSandAgentsRequest.runtime = proto3;
AdminListSandAgentsRequest.typeName = "aiserver.v1.AdminListSandAgentsRequest";
AdminListSandAgentsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminListSandAgentsResponse = class _AdminListSandAgentsResponse extends Message {
  constructor(data) {
    super();
    this.reachable = false;
    this.agentsJson = "";
    this.reason = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminListSandAgentsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminListSandAgentsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminListSandAgentsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminListSandAgentsResponse, a, b2);
  }
};
AdminListSandAgentsResponse.runtime = proto3;
AdminListSandAgentsResponse.typeName = "aiserver.v1.AdminListSandAgentsResponse";
AdminListSandAgentsResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "reachable",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "agents_json",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var AdminGetSandAgentTranscriptPageRequest = class _AdminGetSandAgentTranscriptPageRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    this.agentId = "";
    this.beforeSeq = protoInt64.zero;
    this.limit = 0;
    this.sinceMs = protoInt64.zero;
    this.untilMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminGetSandAgentTranscriptPageRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminGetSandAgentTranscriptPageRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminGetSandAgentTranscriptPageRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminGetSandAgentTranscriptPageRequest, a, b2);
  }
};
AdminGetSandAgentTranscriptPageRequest.runtime = proto3;
AdminGetSandAgentTranscriptPageRequest.typeName = "aiserver.v1.AdminGetSandAgentTranscriptPageRequest";
AdminGetSandAgentTranscriptPageRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "agent_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "before_seq",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 5,
    name: "limit",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  {
    no: 6,
    name: "since_ms",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 7,
    name: "until_ms",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var AdminGetSandAgentTranscriptPageResponse = class _AdminGetSandAgentTranscriptPageResponse extends Message {
  constructor(data) {
    super();
    this.reachable = false;
    this.entriesJson = "";
    this.reason = "";
    this.nextBeforeSeq = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminGetSandAgentTranscriptPageResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminGetSandAgentTranscriptPageResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminGetSandAgentTranscriptPageResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminGetSandAgentTranscriptPageResponse, a, b2);
  }
};
AdminGetSandAgentTranscriptPageResponse.runtime = proto3;
AdminGetSandAgentTranscriptPageResponse.typeName = "aiserver.v1.AdminGetSandAgentTranscriptPageResponse";
AdminGetSandAgentTranscriptPageResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "reachable",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 2,
    name: "entries_json",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "reason",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 4,
    name: "next_before_seq",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var WatchSandBoxMigrationRequest = class _WatchSandBoxMigrationRequest extends Message {
  constructor(data) {
    super();
    this.fromOffsetKey = "";
    this.includeFinished = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _WatchSandBoxMigrationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _WatchSandBoxMigrationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _WatchSandBoxMigrationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_WatchSandBoxMigrationRequest, a, b2);
  }
};
WatchSandBoxMigrationRequest.runtime = proto3;
WatchSandBoxMigrationRequest.typeName = "aiserver.v1.WatchSandBoxMigrationRequest";
WatchSandBoxMigrationRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "from_offset_key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "include_finished",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var AdminWatchSandBoxMigrationRequest = class _AdminWatchSandBoxMigrationRequest extends Message {
  constructor(data) {
    super();
    this.authId = "";
    this.flavor = "";
    this.fromOffsetKey = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AdminWatchSandBoxMigrationRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AdminWatchSandBoxMigrationRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AdminWatchSandBoxMigrationRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AdminWatchSandBoxMigrationRequest, a, b2);
  }
};
AdminWatchSandBoxMigrationRequest.runtime = proto3;
AdminWatchSandBoxMigrationRequest.typeName = "aiserver.v1.AdminWatchSandBoxMigrationRequest";
AdminWatchSandBoxMigrationRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "auth_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "flavor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "from_offset_key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SandBoxMigrationEvent = class _SandBoxMigrationEvent extends Message {
  constructor(data) {
    super();
    this.phase = SandBoxMigrationPhase.UNSPECIFIED;
    this.detail = "";
    this.atMs = protoInt64.zero;
    this.offsetKey = "";
    this.operationId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxMigrationEvent().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxMigrationEvent().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxMigrationEvent().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxMigrationEvent, a, b2);
  }
};
SandBoxMigrationEvent.runtime = proto3;
SandBoxMigrationEvent.typeName = "aiserver.v1.SandBoxMigrationEvent";
SandBoxMigrationEvent.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "phase", kind: "enum", T: proto3.getEnumType(SandBoxMigrationPhase) },
  {
    no: 2,
    name: "detail",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "at_ms",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 4,
    name: "offset_key",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "operation_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var GetSandBoxRunStateRequest = class _GetSandBoxRunStateRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSandBoxRunStateRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSandBoxRunStateRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSandBoxRunStateRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSandBoxRunStateRequest, a, b2);
  }
};
GetSandBoxRunStateRequest.runtime = proto3;
GetSandBoxRunStateRequest.typeName = "aiserver.v1.GetSandBoxRunStateRequest";
GetSandBoxRunStateRequest.fields = proto3.util.newFieldList(() => []);
var GetSandBoxRunStateResponse = class _GetSandBoxRunStateResponse extends Message {
  constructor(data) {
    super();
    this.state = SandBoxRunState.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _GetSandBoxRunStateResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _GetSandBoxRunStateResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _GetSandBoxRunStateResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_GetSandBoxRunStateResponse, a, b2);
  }
};
GetSandBoxRunStateResponse.runtime = proto3;
GetSandBoxRunStateResponse.typeName = "aiserver.v1.GetSandBoxRunStateResponse";
GetSandBoxRunStateResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "state", kind: "enum", T: proto3.getEnumType(SandBoxRunState) },
  { no: 2, name: "image_update_available", kind: "scalar", T: 8, opt: true }
]);
var SandBoxDescriptor = class _SandBoxDescriptor extends Message {
  constructor(data) {
    super();
    this.running = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxDescriptor().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxDescriptor().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxDescriptor().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxDescriptor, a, b2);
  }
};
SandBoxDescriptor.runtime = proto3;
SandBoxDescriptor.typeName = "aiserver.v1.SandBoxDescriptor";
SandBoxDescriptor.fields = proto3.util.newFieldList(() => [
  {
    no: 2,
    name: "running",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var ListSandBoxesRequest = class _ListSandBoxesRequest extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandBoxesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandBoxesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandBoxesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandBoxesRequest, a, b2);
  }
};
ListSandBoxesRequest.runtime = proto3;
ListSandBoxesRequest.typeName = "aiserver.v1.ListSandBoxesRequest";
ListSandBoxesRequest.fields = proto3.util.newFieldList(() => []);
var ListSandBoxesResponse = class _ListSandBoxesResponse extends Message {
  constructor(data) {
    super();
    this.boxes = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandBoxesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandBoxesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandBoxesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandBoxesResponse, a, b2);
  }
};
ListSandBoxesResponse.runtime = proto3;
ListSandBoxesResponse.typeName = "aiserver.v1.ListSandBoxesResponse";
ListSandBoxesResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "boxes", kind: "message", T: SandBoxDescriptor, repeated: true }
]);
var SandBoxStoreMultipartPart = class _SandBoxStoreMultipartPart extends Message {
  constructor(data) {
    super();
    this.partNumber = 0;
    this.sizeBytes = protoInt64.zero;
    this.sha256 = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartPart().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartPart().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartPart().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartPart, a, b2);
  }
};
SandBoxStoreMultipartPart.runtime = proto3;
SandBoxStoreMultipartPart.typeName = "aiserver.v1.SandBoxStoreMultipartPart";
SandBoxStoreMultipartPart.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "part_number",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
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
    name: "sha256",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SandBoxStoreWriteFile = class _SandBoxStoreWriteFile extends Message {
  constructor(data) {
    super();
    this.relPath = "";
    this.sha256 = "";
    this.sizeBytes = protoInt64.zero;
    this.contentAddressed = false;
    this.ifMatchEtag = "";
    this.expectAbsent = false;
    this.multipartParts = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreWriteFile().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreWriteFile().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreWriteFile().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreWriteFile, a, b2);
  }
};
SandBoxStoreWriteFile.runtime = proto3;
SandBoxStoreWriteFile.typeName = "aiserver.v1.SandBoxStoreWriteFile";
SandBoxStoreWriteFile.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "sha256",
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
    name: "content_addressed",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  {
    no: 5,
    name: "if_match_etag",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 6,
    name: "expect_absent",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  },
  { no: 7, name: "multipart_parts", kind: "message", T: SandBoxStoreMultipartPart, repeated: true }
]);
var PresignSandBoxStoreWritesRequest = class _PresignSandBoxStoreWritesRequest extends Message {
  constructor(data) {
    super();
    this.files = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PresignSandBoxStoreWritesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PresignSandBoxStoreWritesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PresignSandBoxStoreWritesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PresignSandBoxStoreWritesRequest, a, b2);
  }
};
PresignSandBoxStoreWritesRequest.runtime = proto3;
PresignSandBoxStoreWritesRequest.typeName = "aiserver.v1.PresignSandBoxStoreWritesRequest";
PresignSandBoxStoreWritesRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "files", kind: "message", T: SandBoxStoreWriteFile, repeated: true }
]);
var SandBoxStoreMultipartUploadPartInstruction = class _SandBoxStoreMultipartUploadPartInstruction extends Message {
  constructor(data) {
    super();
    this.partNumber = 0;
    this.url = "";
    this.headers = {};
    this.offsetBytes = protoInt64.zero;
    this.sizeBytes = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartUploadPartInstruction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartUploadPartInstruction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartUploadPartInstruction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartUploadPartInstruction, a, b2);
  }
};
SandBoxStoreMultipartUploadPartInstruction.runtime = proto3;
SandBoxStoreMultipartUploadPartInstruction.typeName = "aiserver.v1.SandBoxStoreMultipartUploadPartInstruction";
SandBoxStoreMultipartUploadPartInstruction.fields = proto3.util.newFieldList(() => [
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
var SandBoxStoreMultipartUploadContext = class _SandBoxStoreMultipartUploadContext extends Message {
  constructor(data) {
    super();
    this.uploadId = "";
    this.relPath = "";
    this.sizeBytes = protoInt64.zero;
    this.sha256 = "";
    this.expectedPartCount = 0;
    this.partSha256s = [];
    this.precondition = { case: void 0 };
    this.sessionId = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartUploadContext().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartUploadContext().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartUploadContext().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartUploadContext, a, b2);
  }
};
SandBoxStoreMultipartUploadContext.runtime = proto3;
SandBoxStoreMultipartUploadContext.typeName = "aiserver.v1.SandBoxStoreMultipartUploadContext";
SandBoxStoreMultipartUploadContext.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "upload_id",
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
    name: "size_bytes",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  },
  {
    no: 4,
    name: "sha256",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 5,
    name: "expected_part_count",
    kind: "scalar",
    T: 13
    /* ScalarType.UINT32 */
  },
  { no: 6, name: "part_sha256s", kind: "scalar", T: 9, repeated: true },
  { no: 7, name: "if_match_etag", kind: "scalar", T: 9, oneof: "precondition" },
  { no: 8, name: "expect_absent", kind: "scalar", T: 8, oneof: "precondition" },
  {
    no: 9,
    name: "session_id",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SandBoxStoreMultipartWriteInstruction = class _SandBoxStoreMultipartWriteInstruction extends Message {
  constructor(data) {
    super();
    this.parts = [];
    this.partUrlsExpiresAtMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartWriteInstruction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartWriteInstruction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartWriteInstruction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartWriteInstruction, a, b2);
  }
};
SandBoxStoreMultipartWriteInstruction.runtime = proto3;
SandBoxStoreMultipartWriteInstruction.typeName = "aiserver.v1.SandBoxStoreMultipartWriteInstruction";
SandBoxStoreMultipartWriteInstruction.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "context", kind: "message", T: SandBoxStoreMultipartUploadContext },
  { no: 2, name: "parts", kind: "message", T: SandBoxStoreMultipartUploadPartInstruction, repeated: true },
  {
    no: 3,
    name: "part_urls_expires_at_ms",
    kind: "scalar",
    T: 3
    /* ScalarType.INT64 */
  }
]);
var SandBoxStoreWriteInstruction = class _SandBoxStoreWriteInstruction extends Message {
  constructor(data) {
    super();
    this.relPath = "";
    this.url = "";
    this.headers = {};
    this.expiresAtMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreWriteInstruction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreWriteInstruction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreWriteInstruction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreWriteInstruction, a, b2);
  }
};
SandBoxStoreWriteInstruction.runtime = proto3;
SandBoxStoreWriteInstruction.typeName = "aiserver.v1.SandBoxStoreWriteInstruction";
SandBoxStoreWriteInstruction.fields = proto3.util.newFieldList(() => [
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
  { no: 5, name: "multipart", kind: "message", T: SandBoxStoreMultipartWriteInstruction, opt: true }
]);
var PresignSandBoxStoreWritesResponse = class _PresignSandBoxStoreWritesResponse extends Message {
  constructor(data) {
    super();
    this.instructions = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PresignSandBoxStoreWritesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PresignSandBoxStoreWritesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PresignSandBoxStoreWritesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PresignSandBoxStoreWritesResponse, a, b2);
  }
};
PresignSandBoxStoreWritesResponse.runtime = proto3;
PresignSandBoxStoreWritesResponse.typeName = "aiserver.v1.PresignSandBoxStoreWritesResponse";
PresignSandBoxStoreWritesResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "instructions", kind: "message", T: SandBoxStoreWriteInstruction, repeated: true }
]);
var SandBoxStoreMultipartUploadedPart = class _SandBoxStoreMultipartUploadedPart extends Message {
  constructor(data) {
    super();
    this.partNumber = 0;
    this.etag = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartUploadedPart().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartUploadedPart().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartUploadedPart().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartUploadedPart, a, b2);
  }
};
SandBoxStoreMultipartUploadedPart.runtime = proto3;
SandBoxStoreMultipartUploadedPart.typeName = "aiserver.v1.SandBoxStoreMultipartUploadedPart";
SandBoxStoreMultipartUploadedPart.fields = proto3.util.newFieldList(() => [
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
  }
]);
var SandBoxStoreMultipartWriteCompletion = class _SandBoxStoreMultipartWriteCompletion extends Message {
  constructor(data) {
    super();
    this.parts = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartWriteCompletion().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartWriteCompletion().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartWriteCompletion().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartWriteCompletion, a, b2);
  }
};
SandBoxStoreMultipartWriteCompletion.runtime = proto3;
SandBoxStoreMultipartWriteCompletion.typeName = "aiserver.v1.SandBoxStoreMultipartWriteCompletion";
SandBoxStoreMultipartWriteCompletion.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "context", kind: "message", T: SandBoxStoreMultipartUploadContext },
  { no: 2, name: "parts", kind: "message", T: SandBoxStoreMultipartUploadedPart, repeated: true }
]);
var CompleteSandBoxStoreMultipartWritesRequest = class _CompleteSandBoxStoreMultipartWritesRequest extends Message {
  constructor(data) {
    super();
    this.completions = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CompleteSandBoxStoreMultipartWritesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CompleteSandBoxStoreMultipartWritesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CompleteSandBoxStoreMultipartWritesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CompleteSandBoxStoreMultipartWritesRequest, a, b2);
  }
};
CompleteSandBoxStoreMultipartWritesRequest.runtime = proto3;
CompleteSandBoxStoreMultipartWritesRequest.typeName = "aiserver.v1.CompleteSandBoxStoreMultipartWritesRequest";
CompleteSandBoxStoreMultipartWritesRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "completions", kind: "message", T: SandBoxStoreMultipartWriteCompletion, repeated: true }
]);
var SandBoxStoreMultipartWriteSuccess = class _SandBoxStoreMultipartWriteSuccess extends Message {
  constructor(data) {
    super();
    this.etag = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartWriteSuccess().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartWriteSuccess().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartWriteSuccess().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartWriteSuccess, a, b2);
  }
};
SandBoxStoreMultipartWriteSuccess.runtime = proto3;
SandBoxStoreMultipartWriteSuccess.typeName = "aiserver.v1.SandBoxStoreMultipartWriteSuccess";
SandBoxStoreMultipartWriteSuccess.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "etag",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var SandBoxStoreMultipartOperationFailure = class _SandBoxStoreMultipartOperationFailure extends Message {
  constructor(data) {
    super();
    this.code = SandBoxStoreMultipartOperationFailureCode.UNSPECIFIED;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartOperationFailure().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartOperationFailure().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartOperationFailure().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartOperationFailure, a, b2);
  }
};
SandBoxStoreMultipartOperationFailure.runtime = proto3;
SandBoxStoreMultipartOperationFailure.typeName = "aiserver.v1.SandBoxStoreMultipartOperationFailure";
SandBoxStoreMultipartOperationFailure.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "code", kind: "enum", T: proto3.getEnumType(SandBoxStoreMultipartOperationFailureCode) }
]);
var SandBoxStoreMultipartWriteResult = class _SandBoxStoreMultipartWriteResult extends Message {
  constructor(data) {
    super();
    this.inputIndex = 0;
    this.relPath = "";
    this.outcome = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartWriteResult().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartWriteResult().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartWriteResult().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartWriteResult, a, b2);
  }
};
SandBoxStoreMultipartWriteResult.runtime = proto3;
SandBoxStoreMultipartWriteResult.typeName = "aiserver.v1.SandBoxStoreMultipartWriteResult";
SandBoxStoreMultipartWriteResult.fields = proto3.util.newFieldList(() => [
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
  { no: 3, name: "success", kind: "message", T: SandBoxStoreMultipartWriteSuccess, oneof: "outcome" },
  { no: 4, name: "failure", kind: "message", T: SandBoxStoreMultipartOperationFailure, oneof: "outcome" }
]);
var CompleteSandBoxStoreMultipartWritesResponse = class _CompleteSandBoxStoreMultipartWritesResponse extends Message {
  constructor(data) {
    super();
    this.results = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _CompleteSandBoxStoreMultipartWritesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _CompleteSandBoxStoreMultipartWritesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _CompleteSandBoxStoreMultipartWritesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_CompleteSandBoxStoreMultipartWritesResponse, a, b2);
  }
};
CompleteSandBoxStoreMultipartWritesResponse.runtime = proto3;
CompleteSandBoxStoreMultipartWritesResponse.typeName = "aiserver.v1.CompleteSandBoxStoreMultipartWritesResponse";
CompleteSandBoxStoreMultipartWritesResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "results", kind: "message", T: SandBoxStoreMultipartWriteResult, repeated: true }
]);
var SandBoxStoreMultipartWriteAbort = class _SandBoxStoreMultipartWriteAbort extends Message {
  constructor(data) {
    super();
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartWriteAbort().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartWriteAbort().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartWriteAbort().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartWriteAbort, a, b2);
  }
};
SandBoxStoreMultipartWriteAbort.runtime = proto3;
SandBoxStoreMultipartWriteAbort.typeName = "aiserver.v1.SandBoxStoreMultipartWriteAbort";
SandBoxStoreMultipartWriteAbort.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "context", kind: "message", T: SandBoxStoreMultipartUploadContext }
]);
var AbortSandBoxStoreMultipartWritesRequest = class _AbortSandBoxStoreMultipartWritesRequest extends Message {
  constructor(data) {
    super();
    this.uploads = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AbortSandBoxStoreMultipartWritesRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AbortSandBoxStoreMultipartWritesRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AbortSandBoxStoreMultipartWritesRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AbortSandBoxStoreMultipartWritesRequest, a, b2);
  }
};
AbortSandBoxStoreMultipartWritesRequest.runtime = proto3;
AbortSandBoxStoreMultipartWritesRequest.typeName = "aiserver.v1.AbortSandBoxStoreMultipartWritesRequest";
AbortSandBoxStoreMultipartWritesRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "uploads", kind: "message", T: SandBoxStoreMultipartWriteAbort, repeated: true }
]);
var SandBoxStoreMultipartAbortSuccess = class _SandBoxStoreMultipartAbortSuccess extends Message {
  constructor(data) {
    super();
    this.alreadyFinished = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartAbortSuccess().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartAbortSuccess().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartAbortSuccess().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartAbortSuccess, a, b2);
  }
};
SandBoxStoreMultipartAbortSuccess.runtime = proto3;
SandBoxStoreMultipartAbortSuccess.typeName = "aiserver.v1.SandBoxStoreMultipartAbortSuccess";
SandBoxStoreMultipartAbortSuccess.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "already_finished",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);
var SandBoxStoreMultipartAbortResult = class _SandBoxStoreMultipartAbortResult extends Message {
  constructor(data) {
    super();
    this.inputIndex = 0;
    this.relPath = "";
    this.outcome = { case: void 0 };
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreMultipartAbortResult().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreMultipartAbortResult().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreMultipartAbortResult().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreMultipartAbortResult, a, b2);
  }
};
SandBoxStoreMultipartAbortResult.runtime = proto3;
SandBoxStoreMultipartAbortResult.typeName = "aiserver.v1.SandBoxStoreMultipartAbortResult";
SandBoxStoreMultipartAbortResult.fields = proto3.util.newFieldList(() => [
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
  { no: 3, name: "success", kind: "message", T: SandBoxStoreMultipartAbortSuccess, oneof: "outcome" },
  { no: 4, name: "failure", kind: "message", T: SandBoxStoreMultipartOperationFailure, oneof: "outcome" }
]);
var AbortSandBoxStoreMultipartWritesResponse = class _AbortSandBoxStoreMultipartWritesResponse extends Message {
  constructor(data) {
    super();
    this.results = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _AbortSandBoxStoreMultipartWritesResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _AbortSandBoxStoreMultipartWritesResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _AbortSandBoxStoreMultipartWritesResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_AbortSandBoxStoreMultipartWritesResponse, a, b2);
  }
};
AbortSandBoxStoreMultipartWritesResponse.runtime = proto3;
AbortSandBoxStoreMultipartWritesResponse.typeName = "aiserver.v1.AbortSandBoxStoreMultipartWritesResponse";
AbortSandBoxStoreMultipartWritesResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "results", kind: "message", T: SandBoxStoreMultipartAbortResult, repeated: true }
]);
var PresignSandBoxStoreReadsRequest = class _PresignSandBoxStoreReadsRequest extends Message {
  constructor(data) {
    super();
    this.relPaths = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PresignSandBoxStoreReadsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PresignSandBoxStoreReadsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PresignSandBoxStoreReadsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PresignSandBoxStoreReadsRequest, a, b2);
  }
};
PresignSandBoxStoreReadsRequest.runtime = proto3;
PresignSandBoxStoreReadsRequest.typeName = "aiserver.v1.PresignSandBoxStoreReadsRequest";
PresignSandBoxStoreReadsRequest.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "rel_paths", kind: "scalar", T: 9, repeated: true }
]);
var SandBoxStoreReadInstruction = class _SandBoxStoreReadInstruction extends Message {
  constructor(data) {
    super();
    this.relPath = "";
    this.url = "";
    this.expiresAtMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreReadInstruction().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreReadInstruction().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreReadInstruction().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreReadInstruction, a, b2);
  }
};
SandBoxStoreReadInstruction.runtime = proto3;
SandBoxStoreReadInstruction.typeName = "aiserver.v1.SandBoxStoreReadInstruction";
SandBoxStoreReadInstruction.fields = proto3.util.newFieldList(() => [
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
var PresignSandBoxStoreReadsResponse = class _PresignSandBoxStoreReadsResponse extends Message {
  constructor(data) {
    super();
    this.instructions = [];
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _PresignSandBoxStoreReadsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _PresignSandBoxStoreReadsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _PresignSandBoxStoreReadsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_PresignSandBoxStoreReadsResponse, a, b2);
  }
};
PresignSandBoxStoreReadsResponse.runtime = proto3;
PresignSandBoxStoreReadsResponse.typeName = "aiserver.v1.PresignSandBoxStoreReadsResponse";
PresignSandBoxStoreReadsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "instructions", kind: "message", T: SandBoxStoreReadInstruction, repeated: true }
]);
var StatSandBoxStoreObjectRequest = class _StatSandBoxStoreObjectRequest extends Message {
  constructor(data) {
    super();
    this.relPath = "";
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _StatSandBoxStoreObjectRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _StatSandBoxStoreObjectRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _StatSandBoxStoreObjectRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_StatSandBoxStoreObjectRequest, a, b2);
  }
};
StatSandBoxStoreObjectRequest.runtime = proto3;
StatSandBoxStoreObjectRequest.typeName = "aiserver.v1.StatSandBoxStoreObjectRequest";
StatSandBoxStoreObjectRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "rel_path",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
]);
var StatSandBoxStoreObjectResponse = class _StatSandBoxStoreObjectResponse extends Message {
  constructor(data) {
    super();
    this.exists = false;
    this.etag = "";
    this.sizeBytes = protoInt64.zero;
    this.lastModifiedMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _StatSandBoxStoreObjectResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _StatSandBoxStoreObjectResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _StatSandBoxStoreObjectResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_StatSandBoxStoreObjectResponse, a, b2);
  }
};
StatSandBoxStoreObjectResponse.runtime = proto3;
StatSandBoxStoreObjectResponse.typeName = "aiserver.v1.StatSandBoxStoreObjectResponse";
StatSandBoxStoreObjectResponse.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "exists",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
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
var ListSandBoxStoreObjectsRequest = class _ListSandBoxStoreObjectsRequest extends Message {
  constructor(data) {
    super();
    this.prefix = "";
    this.cursor = "";
    this.maxEntries = 0;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandBoxStoreObjectsRequest().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandBoxStoreObjectsRequest().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandBoxStoreObjectsRequest().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandBoxStoreObjectsRequest, a, b2);
  }
};
ListSandBoxStoreObjectsRequest.runtime = proto3;
ListSandBoxStoreObjectsRequest.typeName = "aiserver.v1.ListSandBoxStoreObjectsRequest";
ListSandBoxStoreObjectsRequest.fields = proto3.util.newFieldList(() => [
  {
    no: 1,
    name: "prefix",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 2,
    name: "cursor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "max_entries",
    kind: "scalar",
    T: 5
    /* ScalarType.INT32 */
  }
]);
var SandBoxStoreObjectEntry = class _SandBoxStoreObjectEntry extends Message {
  constructor(data) {
    super();
    this.relPath = "";
    this.etag = "";
    this.sizeBytes = protoInt64.zero;
    this.lastModifiedMs = protoInt64.zero;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _SandBoxStoreObjectEntry().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _SandBoxStoreObjectEntry().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _SandBoxStoreObjectEntry().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_SandBoxStoreObjectEntry, a, b2);
  }
};
SandBoxStoreObjectEntry.runtime = proto3;
SandBoxStoreObjectEntry.typeName = "aiserver.v1.SandBoxStoreObjectEntry";
SandBoxStoreObjectEntry.fields = proto3.util.newFieldList(() => [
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
var ListSandBoxStoreObjectsResponse = class _ListSandBoxStoreObjectsResponse extends Message {
  constructor(data) {
    super();
    this.entries = [];
    this.nextCursor = "";
    this.truncated = false;
    proto3.util.initPartial(data, this);
  }
  static fromBinary(bytes, options2) {
    return new _ListSandBoxStoreObjectsResponse().fromBinary(bytes, options2);
  }
  static fromJson(jsonValue, options2) {
    return new _ListSandBoxStoreObjectsResponse().fromJson(jsonValue, options2);
  }
  static fromJsonString(jsonString, options2) {
    return new _ListSandBoxStoreObjectsResponse().fromJsonString(jsonString, options2);
  }
  static equals(a, b2) {
    return proto3.util.equals(_ListSandBoxStoreObjectsResponse, a, b2);
  }
};
ListSandBoxStoreObjectsResponse.runtime = proto3;
ListSandBoxStoreObjectsResponse.typeName = "aiserver.v1.ListSandBoxStoreObjectsResponse";
ListSandBoxStoreObjectsResponse.fields = proto3.util.newFieldList(() => [
  { no: 1, name: "entries", kind: "message", T: SandBoxStoreObjectEntry, repeated: true },
  {
    no: 2,
    name: "next_cursor",
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  },
  {
    no: 3,
    name: "truncated",
    kind: "scalar",
    T: 8
    /* ScalarType.BOOL */
  }
]);

