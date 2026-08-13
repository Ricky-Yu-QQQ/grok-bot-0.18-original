// ../packages/proto/dist/generated/agent/v1/mcp_pb.js
var McpToolDefinition, McpTools, McpInstructions, McpDescriptor, McpToolDescriptor, McpFileSystemOptions, McpMetaToolOptions;
var init_mcp_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/mcp_pb.js"() {
    "use strict";
    init_esm();
    McpToolDefinition = class _McpToolDefinition extends Message {
      constructor(data) {
        super();
        this.name = "";
        this.providerIdentifier = "";
        this.toolName = "";
        this.description = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolDefinition().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolDefinition().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolDefinition().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolDefinition, a, b2);
      }
    };
    McpToolDefinition.runtime = proto3;
    McpToolDefinition.typeName = "agent.v1.McpToolDefinition";
    McpToolDefinition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "provider_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "tool_name",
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
      { no: 3, name: "input_schema", kind: "message", T: Value },
      { no: 6, name: "input_schema_json", kind: "scalar", T: 9, opt: true }
    ]);
    McpTools = class _McpTools extends Message {
      constructor(data) {
        super();
        this.mcpTools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpTools().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpTools().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpTools().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpTools, a, b2);
      }
    };
    McpTools.runtime = proto3;
    McpTools.typeName = "agent.v1.McpTools";
    McpTools.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "mcp_tools", kind: "message", T: McpToolDefinition, repeated: true }
    ]);
    McpInstructions = class _McpInstructions extends Message {
      constructor(data) {
        super();
        this.serverName = "";
        this.instructions = "";
        this.serverIdentifier = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpInstructions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpInstructions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpInstructions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpInstructions, a, b2);
      }
    };
    McpInstructions.runtime = proto3;
    McpInstructions.typeName = "agent.v1.McpInstructions";
    McpInstructions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "instructions",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "server_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    McpDescriptor = class _McpDescriptor extends Message {
      constructor(data) {
        super();
        this.serverName = "";
        this.serverIdentifier = "";
        this.tools = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpDescriptor, a, b2);
      }
    };
    McpDescriptor.runtime = proto3;
    McpDescriptor.typeName = "agent.v1.McpDescriptor";
    McpDescriptor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "server_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "server_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "folder_path", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "server_use_instructions", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "tools", kind: "message", T: McpToolDescriptor, repeated: true },
      { no: 7, name: "plugin", kind: "scalar", T: 9, opt: true },
      { no: 8, name: "marketplace", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "plugin_db_id", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "marketplace_id", kind: "scalar", T: 9, opt: true }
    ]);
    McpToolDescriptor = class _McpToolDescriptor extends Message {
      constructor(data) {
        super();
        this.toolName = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpToolDescriptor().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpToolDescriptor().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpToolDescriptor().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpToolDescriptor, a, b2);
      }
    };
    McpToolDescriptor.runtime = proto3;
    McpToolDescriptor.typeName = "agent.v1.McpToolDescriptor";
    McpToolDescriptor.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "tool_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "definition_path", kind: "scalar", T: 9, opt: true },
      { no: 3, name: "description", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "input_schema", kind: "message", T: Value, opt: true },
      { no: 5, name: "input_schema_json", kind: "scalar", T: 9, opt: true },
      { no: 6, name: "annotations_json", kind: "scalar", T: 9, opt: true }
    ]);
    McpFileSystemOptions = class _McpFileSystemOptions extends Message {
      constructor(data) {
        super();
        this.enabled = false;
        this.workspaceProjectDir = "";
        this.mcpDescriptors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpFileSystemOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpFileSystemOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpFileSystemOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpFileSystemOptions, a, b2);
      }
    };
    McpFileSystemOptions.runtime = proto3;
    McpFileSystemOptions.typeName = "agent.v1.McpFileSystemOptions";
    McpFileSystemOptions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 2,
        name: "workspace_project_dir",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "mcp_descriptors", kind: "message", T: McpDescriptor, repeated: true }
    ]);
    McpMetaToolOptions = class _McpMetaToolOptions extends Message {
      constructor(data) {
        super();
        this.enabled = false;
        this.mcpDescriptors = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _McpMetaToolOptions().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _McpMetaToolOptions().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _McpMetaToolOptions().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_McpMetaToolOptions, a, b2);
      }
    };
    McpMetaToolOptions.runtime = proto3;
    McpMetaToolOptions.typeName = "agent.v1.McpMetaToolOptions";
    McpMetaToolOptions.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "enabled",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 2, name: "mcp_descriptors", kind: "message", T: McpDescriptor, repeated: true }
    ]);
  }
});

