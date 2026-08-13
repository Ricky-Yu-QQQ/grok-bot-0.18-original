// ../packages/proto/dist/generated/agent/v1/agent_skills_pb.js
var AgentSkill, AgentSkillMetadata;
var init_agent_skills_pb = __esm({
  "../packages/proto/dist/generated/agent/v1/agent_skills_pb.js"() {
    "use strict";
    init_esm();
    AgentSkill = class _AgentSkill extends Message {
      constructor(data) {
        super();
        this.fullPath = "";
        this.content = "";
        this.description = "";
        this.environments = [];
        this.disabledEnvironments = [];
        this.disableModelInvocation = false;
        this.globs = [];
        this.scopedTo = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentSkill().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentSkill().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentSkill().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentSkill, a, b2);
      }
    };
    AgentSkill.runtime = proto3;
    AgentSkill.typeName = "agent.v1.AgentSkill";
    AgentSkill.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "full_path",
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
      },
      {
        no: 3,
        name: "description",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "parse_error", kind: "scalar", T: 9, opt: true },
      { no: 5, name: "environments", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "disabled_environments", kind: "scalar", T: 9, repeated: true },
      { no: 7, name: "git_remote_origin", kind: "scalar", T: 9, opt: true },
      {
        no: 8,
        name: "disable_model_invocation",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 9, name: "plugin", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "marketplace", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "plugin_id", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "marketplace_id", kind: "scalar", T: 9, opt: true },
      { no: 13, name: "globs", kind: "scalar", T: 9, repeated: true },
      { no: 14, name: "scoped_to", kind: "scalar", T: 9, repeated: true }
    ]);
    AgentSkillMetadata = class _AgentSkillMetadata extends Message {
      constructor(data) {
        super();
        this.fullPath = "";
        this.description = "";
        this.environments = [];
        this.disabledEnvironments = [];
        this.disableModelInvocation = false;
        this.globs = [];
        this.scopedTo = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _AgentSkillMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _AgentSkillMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _AgentSkillMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AgentSkillMetadata, a, b2);
      }
    };
    AgentSkillMetadata.runtime = proto3;
    AgentSkillMetadata.typeName = "agent.v1.AgentSkillMetadata";
    AgentSkillMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "full_path",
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
      { no: 3, name: "parse_error", kind: "scalar", T: 9, opt: true },
      { no: 4, name: "environments", kind: "scalar", T: 9, repeated: true },
      { no: 5, name: "disabled_environments", kind: "scalar", T: 9, repeated: true },
      { no: 6, name: "git_remote_origin", kind: "scalar", T: 9, opt: true },
      {
        no: 7,
        name: "disable_model_invocation",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 8, name: "plugin", kind: "scalar", T: 9, opt: true },
      { no: 9, name: "marketplace", kind: "scalar", T: 9, opt: true },
      { no: 10, name: "plugin_id", kind: "scalar", T: 9, opt: true },
      { no: 11, name: "marketplace_id", kind: "scalar", T: 9, opt: true },
      { no: 12, name: "globs", kind: "scalar", T: 9, repeated: true },
      { no: 13, name: "scoped_to", kind: "scalar", T: 9, repeated: true }
    ]);
  }
});

