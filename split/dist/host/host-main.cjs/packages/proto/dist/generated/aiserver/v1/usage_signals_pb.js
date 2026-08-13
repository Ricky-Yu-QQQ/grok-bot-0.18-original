// ../packages/proto/dist/generated/aiserver/v1/usage_signals_pb.js
var SubjectScore, ProjectionScoreSet, GetProjectionSnapshotRequest, GetProjectionSnapshotResponse;
var init_usage_signals_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/usage_signals_pb.js"() {
    "use strict";
    init_esm();
    SubjectScore = class _SubjectScore extends Message {
      constructor(data) {
        super();
        this.subjectKey = "";
        this.score = 0;
        this.sampleCount = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _SubjectScore().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _SubjectScore().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _SubjectScore().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_SubjectScore, a, b2);
      }
    };
    SubjectScore.runtime = proto3;
    SubjectScore.typeName = "aiserver.v1.SubjectScore";
    SubjectScore.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "subject_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "score",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      },
      {
        no: 3,
        name: "sample_count",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ProjectionScoreSet = class _ProjectionScoreSet extends Message {
      constructor(data) {
        super();
        this.sourceWatermarkMs = protoInt64.zero;
        this.generatedAtMs = protoInt64.zero;
        this.expiresAtMs = protoInt64.zero;
        this.scores = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _ProjectionScoreSet().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _ProjectionScoreSet().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _ProjectionScoreSet().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ProjectionScoreSet, a, b2);
      }
    };
    ProjectionScoreSet.runtime = proto3;
    ProjectionScoreSet.typeName = "aiserver.v1.ProjectionScoreSet";
    ProjectionScoreSet.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "source_watermark_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 2,
        name: "generated_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      {
        no: 3,
        name: "expires_at_ms",
        kind: "scalar",
        T: 3
        /* ScalarType.INT64 */
      },
      { no: 4, name: "scores", kind: "message", T: SubjectScore, repeated: true }
    ]);
    GetProjectionSnapshotRequest = class _GetProjectionSnapshotRequest extends Message {
      constructor(data) {
        super();
        this.policyId = "";
        this.knownSnapshotVersion = protoInt64.zero;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectionSnapshotRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectionSnapshotRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectionSnapshotRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectionSnapshotRequest, a, b2);
      }
    };
    GetProjectionSnapshotRequest.runtime = proto3;
    GetProjectionSnapshotRequest.typeName = "aiserver.v1.GetProjectionSnapshotRequest";
    GetProjectionSnapshotRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "policy_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "known_snapshot_version",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      }
    ]);
    GetProjectionSnapshotResponse = class _GetProjectionSnapshotResponse extends Message {
      constructor(data) {
        super();
        this.policyId = "";
        this.policyVersion = 0;
        this.snapshotVersion = protoInt64.zero;
        this.notModified = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetProjectionSnapshotResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetProjectionSnapshotResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetProjectionSnapshotResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetProjectionSnapshotResponse, a, b2);
      }
    };
    GetProjectionSnapshotResponse.runtime = proto3;
    GetProjectionSnapshotResponse.typeName = "aiserver.v1.GetProjectionSnapshotResponse";
    GetProjectionSnapshotResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "policy_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "policy_version",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 3,
        name: "snapshot_version",
        kind: "scalar",
        T: 4
        /* ScalarType.UINT64 */
      },
      { no: 4, name: "team", kind: "message", T: ProjectionScoreSet },
      {
        no: 5,
        name: "not_modified",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
  }
});

