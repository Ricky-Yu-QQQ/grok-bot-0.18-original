// ../packages/proto/dist/generated/aiserver/v1/mcp_pb.js
var McpOAuthStoredData, McpOAuthStoredClientInfo, MCPKnownServerInfo, MCPServerRegistration, GetKnownServersRequest, GetKnownServersResponse;
var init_mcp_pb2 = __esm({
  "../packages/proto/dist/generated/aiserver/v1/mcp_pb.js"() {
    "use strict";
    init_esm();
    McpOAuthStoredData = class _McpOAuthStoredData extends Message {
      constructor(data) {
        super();
        this.clientId = "";
        this.redirectUris = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpOAuthStoredData().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpOAuthStoredData().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpOAuthStoredData().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpOAuthStoredData, a, b2);
      }
    };
    McpOAuthStoredData.runtime = proto3;
    McpOAuthStoredData.typeName = "aiserver.v1.McpOAuthStoredData";
    McpOAuthStoredData.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "refresh_token", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "client_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "client_secret", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "redirect_uris", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "access_token", kind: "scalar", T: 9, opt: true }
    ]);
    McpOAuthStoredClientInfo = class _McpOAuthStoredClientInfo extends Message {
      constructor(data) {
        super();
        this.clientId = "";
        this.redirectUris = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpOAuthStoredClientInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpOAuthStoredClientInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpOAuthStoredClientInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpOAuthStoredClientInfo, a, b2);
      }
    };
    McpOAuthStoredClientInfo.runtime = proto3;
    McpOAuthStoredClientInfo.typeName = "aiserver.v1.McpOAuthStoredClientInfo";
    McpOAuthStoredClientInfo.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "client_id",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "client_secret", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "redirect_uris", kind: "scalar", T: 9, repeated: true }
    ]);
    MCPKnownServerInfo = class _MCPKnownServerInfo extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.description = "";
        this.icon = "";
        this.endpoint = "";
        this.isFeatured = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPKnownServerInfo().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPKnownServerInfo().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPKnownServerInfo().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPKnownServerInfo, a, b2);
      }
    };
    MCPKnownServerInfo.runtime = proto3;
    MCPKnownServerInfo.typeName = "aiserver.v1.MCPKnownServerInfo";
    MCPKnownServerInfo.fields = proto3.util.newFieldList(() => [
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
      },
      {
        no: 3,
        name: "icon",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "endpoint",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "is_featured",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    MCPServerRegistration = class _MCPServerRegistration extends Message {
      constructor(data) {
        super();
        this.domains = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _MCPServerRegistration().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _MCPServerRegistration().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _MCPServerRegistration().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_MCPServerRegistration, a, b2);
      }
    };
    MCPServerRegistration.runtime = proto3;
    MCPServerRegistration.typeName = "aiserver.v1.MCPServerRegistration";
    MCPServerRegistration.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "domains", kind: "scalar", T: 9, repeated: true },
      { no: 2, name: "info", kind: "message", T: MCPKnownServerInfo }
    ]);
    GetKnownServersRequest = class _GetKnownServersRequest extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetKnownServersRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetKnownServersRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetKnownServersRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetKnownServersRequest, a, b2);
      }
    };
    GetKnownServersRequest.runtime = proto3;
    GetKnownServersRequest.typeName = "aiserver.v1.GetKnownServersRequest";
    GetKnownServersRequest.fields = proto3.util.newFieldList(() => []);
    GetKnownServersResponse = class _GetKnownServersResponse extends Message {
      constructor(data) {
        super();
        this.servers = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _GetKnownServersResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _GetKnownServersResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _GetKnownServersResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_GetKnownServersResponse, a, b2);
      }
    };
    GetKnownServersResponse.runtime = proto3;
    GetKnownServersResponse.typeName = "aiserver.v1.GetKnownServersResponse";
    GetKnownServersResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "servers", kind: "message", T: MCPServerRegistration, repeated: true }
    ]);
  }
});

