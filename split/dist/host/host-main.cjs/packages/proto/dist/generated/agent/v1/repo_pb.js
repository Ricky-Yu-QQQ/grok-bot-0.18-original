// ../packages/proto/dist/generated/agent/v1/repo_pb.js
var RepositoryIndexingInfo;
var init_repo_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/repo_pb.js"() {
    "use strict";
    init_esm();
    RepositoryIndexingInfo = class _RepositoryIndexingInfo extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.remoteUrls = [];
        this.remoteNames = [];
        this.repoName = "";
        this.repoOwner = "";
        this.isTracked = false;
        this.isLocal = false;
        this.workspaceUri = "";
        this.pathEncryptionKey = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _RepositoryIndexingInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _RepositoryIndexingInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _RepositoryIndexingInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_RepositoryIndexingInfo, a, b2);
      }
    };
    RepositoryIndexingInfo.runtime = proto3;
    RepositoryIndexingInfo.typeName = "agent.v1.RepositoryIndexingInfo";
    RepositoryIndexingInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "remote_urls", kind: "scalar", T: 9, repeated: true },
      { no: 3, name: "remote_names", kind: "scalar", T: 9, repeated: true },
      {
        no: 4,
        name: "repo_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "repo_owner",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "is_tracked",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 7,
        name: "is_local",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 8, name: "orthogonal_transform_seed", kind: "scalar", T: 1, opt: true },
      {
        no: 9,
        name: "workspace_uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 10,
        name: "path_encryption_key",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

