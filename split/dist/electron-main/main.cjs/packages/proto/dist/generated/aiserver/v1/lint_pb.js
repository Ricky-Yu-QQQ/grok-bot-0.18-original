// ../packages/proto/dist/generated/aiserver/v1/lint_pb.js
var LintDiscriminator, LintGenerator, LintExplanationRequest, LintExplanationResponse, LintExplanationResponse2, LintChunk, LintChunkRequest, LintChunkResponse, LintFimChunkRequest, LintFimChunkResponse, LintFileRequest, TokensWithLogprobs, TokenIndex, LintFileResponse, LintDiscriminatorResult, AiLintBug, LogprobsLintPayload, AiLintInlineSuggestion, AiLintOutOfFlowSuggestion, AiLintRule;
var init_lint_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/lint_pb.js"() {
    "use strict";
    init_esm();
    init_utils_pb2();
    (function(LintDiscriminator2) {
      LintDiscriminator2[LintDiscriminator2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      LintDiscriminator2[LintDiscriminator2["SPECIFIC_RULES"] = 1] = "SPECIFIC_RULES";
      LintDiscriminator2[LintDiscriminator2["COMPILE_ERRORS"] = 2] = "COMPILE_ERRORS";
      LintDiscriminator2[LintDiscriminator2["CHANGE_BEHAVIOR"] = 3] = "CHANGE_BEHAVIOR";
      LintDiscriminator2[LintDiscriminator2["RELEVANCE"] = 5] = "RELEVANCE";
      LintDiscriminator2[LintDiscriminator2["USER_AWARENESS"] = 6] = "USER_AWARENESS";
      LintDiscriminator2[LintDiscriminator2["CORRECTNESS"] = 7] = "CORRECTNESS";
      LintDiscriminator2[LintDiscriminator2["CHUNKING"] = 8] = "CHUNKING";
      LintDiscriminator2[LintDiscriminator2["TYPO"] = 9] = "TYPO";
      LintDiscriminator2[LintDiscriminator2["CONFIDENCE"] = 10] = "CONFIDENCE";
      LintDiscriminator2[LintDiscriminator2["DISMISSED_BUGS"] = 11] = "DISMISSED_BUGS";
    })(LintDiscriminator || (LintDiscriminator = {}));
    proto3.util.setEnumType(LintDiscriminator, "aiserver.v1.LintDiscriminator", [
      { no: 0, name: "LINT_DISCRIMINATOR_UNSPECIFIED" },
      { no: 1, name: "LINT_DISCRIMINATOR_SPECIFIC_RULES" },
      { no: 2, name: "LINT_DISCRIMINATOR_COMPILE_ERRORS" },
      { no: 3, name: "LINT_DISCRIMINATOR_CHANGE_BEHAVIOR" },
      { no: 5, name: "LINT_DISCRIMINATOR_RELEVANCE" },
      { no: 6, name: "LINT_DISCRIMINATOR_USER_AWARENESS" },
      { no: 7, name: "LINT_DISCRIMINATOR_CORRECTNESS" },
      { no: 8, name: "LINT_DISCRIMINATOR_CHUNKING" },
      { no: 9, name: "LINT_DISCRIMINATOR_TYPO" },
      { no: 10, name: "LINT_DISCRIMINATOR_CONFIDENCE" },
      { no: 11, name: "LINT_DISCRIMINATOR_DISMISSED_BUGS" }
    ]);
    (function(LintGenerator2) {
      LintGenerator2[LintGenerator2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      LintGenerator2[LintGenerator2["NAIVE"] = 1] = "NAIVE";
      LintGenerator2[LintGenerator2["COMMENT_PIPELINE"] = 2] = "COMMENT_PIPELINE";
      LintGenerator2[LintGenerator2["SIMPLE_BUG"] = 3] = "SIMPLE_BUG";
      LintGenerator2[LintGenerator2["SIMPLE_LINT_RULES"] = 4] = "SIMPLE_LINT_RULES";
    })(LintGenerator || (LintGenerator = {}));
    proto3.util.setEnumType(LintGenerator, "aiserver.v1.LintGenerator", [
      { no: 0, name: "LINT_GENERATOR_UNSPECIFIED" },
      { no: 1, name: "LINT_GENERATOR_NAIVE" },
      { no: 2, name: "LINT_GENERATOR_COMMENT_PIPELINE" },
      { no: 3, name: "LINT_GENERATOR_SIMPLE_BUG" },
      { no: 4, name: "LINT_GENERATOR_SIMPLE_LINT_RULES" }
    ]);
    LintExplanationRequest = class _LintExplanationRequest extends Message {
      constructor(data) {
        super();
        this.relativeFilePath = "";
        this.lineSelection = "";
        this.tokenStartIndex = 0;
        this.tokenEndIndex = 0;
        this.likelyAlternateToken = "";
        this.lineChunkIndexZeroBased = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintExplanationRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintExplanationRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintExplanationRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintExplanationRequest, a, b2);
      }
    };
    LintExplanationRequest.runtime = proto3;
    LintExplanationRequest.typeName = "aiserver.v1.LintExplanationRequest";
    LintExplanationRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "chunk", kind: "message", T: LintChunk },
      {
        no: 3,
        name: "line_selection",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "token_start_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "token_end_index",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 6,
        name: "likely_alternate_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 7,
        name: "line_chunk_index_zero_based",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    LintExplanationResponse = class _LintExplanationResponse extends Message {
      constructor(data) {
        super();
        this.explanation = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintExplanationResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintExplanationResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintExplanationResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintExplanationResponse, a, b2);
      }
    };
    LintExplanationResponse.runtime = proto3;
    LintExplanationResponse.typeName = "aiserver.v1.LintExplanationResponse";
    LintExplanationResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "explanation",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LintExplanationResponse2 = class _LintExplanationResponse2 extends Message {
      constructor(data) {
        super();
        this.origLine = "";
        this.newLine = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintExplanationResponse2().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintExplanationResponse2().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintExplanationResponse2().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintExplanationResponse2, a, b2);
      }
    };
    LintExplanationResponse2.runtime = proto3;
    LintExplanationResponse2.typeName = "aiserver.v1.LintExplanationResponse2";
    LintExplanationResponse2.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "orig_line",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "new_line",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LintChunk = class _LintChunk extends Message {
      constructor(data) {
        super();
        this.chunkContents = "";
        this.startLineNumber = 0;
        this.numRemainingLines = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintChunk().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintChunk().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintChunk().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintChunk, a, b2);
      }
    };
    LintChunk.runtime = proto3;
    LintChunk.typeName = "aiserver.v1.LintChunk";
    LintChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 2,
        name: "chunk_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "num_remaining_lines",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    LintChunkRequest = class _LintChunkRequest extends Message {
      constructor(data) {
        super();
        this.relativeFilePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintChunkRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintChunkRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintChunkRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintChunkRequest, a, b2);
      }
    };
    LintChunkRequest.runtime = proto3;
    LintChunkRequest.typeName = "aiserver.v1.LintChunkRequest";
    LintChunkRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "chunk", kind: "message", T: LintChunk },
      { no: 3, name: "use_speculative_linter", kind: "scalar", T: 8, opt: true }
    ]);
    LintChunkResponse = class _LintChunkResponse extends Message {
      constructor(data) {
        super();
        this.chunkTokens = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintChunkResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintChunkResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintChunkResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintChunkResponse, a, b2);
      }
    };
    LintChunkResponse.runtime = proto3;
    LintChunkResponse.typeName = "aiserver.v1.LintChunkResponse";
    LintChunkResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "chunk_tokens", kind: "message", T: TokenIndex, repeated: true }
    ]);
    LintFimChunkRequest = class _LintFimChunkRequest extends Message {
      constructor(data) {
        super();
        this.relativeFilePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintFimChunkRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintFimChunkRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintFimChunkRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintFimChunkRequest, a, b2);
      }
    };
    LintFimChunkRequest.runtime = proto3;
    LintFimChunkRequest.typeName = "aiserver.v1.LintFimChunkRequest";
    LintFimChunkRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "prefix", kind: "message", T: LintChunk },
      { no: 3, name: "suffix", kind: "message", T: LintChunk },
      { no: 4, name: "middle", kind: "message", T: LintChunk }
    ]);
    LintFimChunkResponse = class _LintFimChunkResponse extends Message {
      constructor(data) {
        super();
        this.middleChunkTokens = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintFimChunkResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintFimChunkResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintFimChunkResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintFimChunkResponse, a, b2);
      }
    };
    LintFimChunkResponse.runtime = proto3;
    LintFimChunkResponse.typeName = "aiserver.v1.LintFimChunkResponse";
    LintFimChunkResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "middle_chunk_tokens", kind: "message", T: TokenIndex, repeated: true }
    ]);
    LintFileRequest = class _LintFileRequest extends Message {
      constructor(data) {
        super();
        this.relativeFilePath = "";
        this.fileContents = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintFileRequest().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintFileRequest().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintFileRequest().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintFileRequest, a, b2);
      }
    };
    LintFileRequest.runtime = proto3;
    LintFileRequest.typeName = "aiserver.v1.LintFileRequest";
    LintFileRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_file_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "file_contents",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    TokensWithLogprobs = class _TokensWithLogprobs extends Message {
      constructor(data) {
        super();
        this.token = "";
        this.logProbability = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TokensWithLogprobs().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TokensWithLogprobs().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TokensWithLogprobs().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TokensWithLogprobs, a, b2);
      }
    };
    TokensWithLogprobs.runtime = proto3;
    TokensWithLogprobs.typeName = "aiserver.v1.TokensWithLogprobs";
    TokensWithLogprobs.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "log_probability",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
    TokenIndex = class _TokenIndex extends Message {
      constructor(data) {
        super();
        this.tokensWithLogprobs = [];
        this.actualToken = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _TokenIndex().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _TokenIndex().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _TokenIndex().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_TokenIndex, a, b2);
      }
    };
    TokenIndex.runtime = proto3;
    TokenIndex.typeName = "aiserver.v1.TokenIndex";
    TokenIndex.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tokens_with_logprobs", kind: "message", T: TokensWithLogprobs, repeated: true },
      {
        no: 2,
        name: "actual_token",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    LintFileResponse = class _LintFileResponse extends Message {
      constructor(data) {
        super();
        this.tokens = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintFileResponse().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintFileResponse().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintFileResponse().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintFileResponse, a, b2);
      }
    };
    LintFileResponse.runtime = proto3;
    LintFileResponse.typeName = "aiserver.v1.LintFileResponse";
    LintFileResponse.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "tokens", kind: "message", T: TokenIndex, repeated: true }
    ]);
    LintDiscriminatorResult = class _LintDiscriminatorResult extends Message {
      constructor(data) {
        super();
        this.discriminator = LintDiscriminator.UNSPECIFIED;
        this.allow = false;
        this.reasoning = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LintDiscriminatorResult().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LintDiscriminatorResult().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LintDiscriminatorResult().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LintDiscriminatorResult, a, b2);
      }
    };
    LintDiscriminatorResult.runtime = proto3;
    LintDiscriminatorResult.typeName = "aiserver.v1.LintDiscriminatorResult";
    LintDiscriminatorResult.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "discriminator", kind: "enum", T: proto3.getEnumType(LintDiscriminator) },
      {
        no: 2,
        name: "allow",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 3,
        name: "reasoning",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AiLintBug = class _AiLintBug extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.uuid = "";
        this.message = "";
        this.replaceText = "";
        this.replaceInitialText = "";
        this.reevaluateInitialText = "";
        this.generator = LintGenerator.UNSPECIFIED;
        this.discriminatorResults = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiLintBug().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiLintBug().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiLintBug().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiLintBug, a, b2);
      }
    };
    AiLintBug.runtime = proto3;
    AiLintBug.typeName = "aiserver.v1.AiLintBug";
    AiLintBug.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "uuid",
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
      { no: 3, name: "replace_range", kind: "message", T: SimpleRange },
      {
        no: 4,
        name: "replace_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "replace_initial_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 6, name: "reevaluate_range", kind: "message", T: SimpleRange },
      {
        no: 7,
        name: "reevaluate_initial_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 9, name: "generator", kind: "enum", T: proto3.getEnumType(LintGenerator) },
      { no: 10, name: "discriminator_results", kind: "message", T: LintDiscriminatorResult, repeated: true },
      { no: 11, name: "logprobs_payload", kind: "message", T: LogprobsLintPayload }
    ]);
    LogprobsLintPayload = class _LogprobsLintPayload extends Message {
      constructor(data) {
        super();
        this.chunk = "";
        this.problematicLine = "";
        this.startCol = 0;
        this.endCol = 0;
        this.mostLikelyReplace = "";
        this.lineChunkIndexZeroBased = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LogprobsLintPayload().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LogprobsLintPayload().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LogprobsLintPayload().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LogprobsLintPayload, a, b2);
      }
    };
    LogprobsLintPayload.runtime = proto3;
    LogprobsLintPayload.typeName = "aiserver.v1.LogprobsLintPayload";
    LogprobsLintPayload.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "problematic_line",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "start_col",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_col",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 5,
        name: "most_likely_replace",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 6,
        name: "line_chunk_index_zero_based",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    AiLintInlineSuggestion = class _AiLintInlineSuggestion extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.uuid = "";
        this.message = "";
        this.lineNumber = 0;
        this.reevaluateInitialText = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiLintInlineSuggestion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiLintInlineSuggestion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiLintInlineSuggestion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiLintInlineSuggestion, a, b2);
      }
    };
    AiLintInlineSuggestion.runtime = proto3;
    AiLintInlineSuggestion.typeName = "aiserver.v1.AiLintInlineSuggestion";
    AiLintInlineSuggestion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "uuid",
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
        name: "line_number",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      { no: 4, name: "reevaluate_range", kind: "message", T: SimpleRange },
      {
        no: 5,
        name: "reevaluate_initial_text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    AiLintOutOfFlowSuggestion = class _AiLintOutOfFlowSuggestion extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.uuid = "";
        this.message = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiLintOutOfFlowSuggestion().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiLintOutOfFlowSuggestion().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiLintOutOfFlowSuggestion().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiLintOutOfFlowSuggestion, a, b2);
      }
    };
    AiLintOutOfFlowSuggestion.runtime = proto3;
    AiLintOutOfFlowSuggestion.typeName = "aiserver.v1.AiLintOutOfFlowSuggestion";
    AiLintOutOfFlowSuggestion.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 8,
        name: "uuid",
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
      }
    ]);
    AiLintRule = class _AiLintRule extends Message {
      constructor(data) {
        super();
        this.text = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _AiLintRule().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _AiLintRule().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _AiLintRule().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_AiLintRule, a, b2);
      }
    };
    AiLintRule.runtime = proto3;
    AiLintRule.typeName = "aiserver.v1.AiLintRule";
    AiLintRule.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "text",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

