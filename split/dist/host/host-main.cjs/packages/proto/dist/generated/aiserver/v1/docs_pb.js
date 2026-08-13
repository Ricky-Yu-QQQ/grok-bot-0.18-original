// ../packages/proto/dist/generated/aiserver/v1/docs_pb.js
var DocumentationMetadata, DocumentationChunk, DocumentationQueryRequest, DocumentationQueryResponse, DocumentationQueryResponse_Status;
var init_docs_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/docs_pb.js"() {
    "use strict";
    init_esm();
    DocumentationMetadata = class _DocumentationMetadata extends Message {
      constructor(data) {
        super();
        this.prefixUrl = "";
        this.docName = "";
        this.isDifferentPrefixOrigin = false;
        this.truePrefixUrl = "";
        this.public = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationMetadata().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationMetadata().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationMetadata().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationMetadata, a, b2);
      }
    };
    DocumentationMetadata.runtime = proto3;
    DocumentationMetadata.typeName = "aiserver.v1.DocumentationMetadata";
    DocumentationMetadata.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "prefix_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "doc_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "is_different_prefix_origin",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      {
        no: 4,
        name: "true_prefix_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 5,
        name: "public",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      },
      { no: 6, name: "team_id", kind: "scalar", T: 5, opt: true }
    ]);
    DocumentationChunk = class _DocumentationChunk extends Message {
      constructor(data) {
        super();
        this.docName = "";
        this.pageUrl = "";
        this.documentationChunk = "";
        this.score = 0;
        this.pageTitle = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationChunk().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationChunk().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationChunk().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationChunk, a, b2);
      }
    };
    DocumentationChunk.runtime = proto3;
    DocumentationChunk.typeName = "aiserver.v1.DocumentationChunk";
    DocumentationChunk.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "page_url",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "documentation_chunk",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 4,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      },
      {
        no: 5,
        name: "page_title",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
    DocumentationQueryRequest = class _DocumentationQueryRequest extends Message {
      constructor(data) {
        super();
        this.docIdentifier = "";
        this.query = "";
        this.topK = 0;
        this.rerankResults = false;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationQueryRequest().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationQueryRequest().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationQueryRequest().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationQueryRequest, a, b2);
      }
    };
    DocumentationQueryRequest.runtime = proto3;
    DocumentationQueryRequest.typeName = "aiserver.v1.DocumentationQueryRequest";
    DocumentationQueryRequest.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "query",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "top_k",
        kind: "scalar",
        T: 13
        /* ScalarType.UINT32 */
      },
      {
        no: 4,
        name: "rerank_results",
        kind: "scalar",
        T: 8
        /* ScalarType.BOOL */
      }
    ]);
    DocumentationQueryResponse = class _DocumentationQueryResponse extends Message {
      constructor(data) {
        super();
        this.docIdentifier = "";
        this.docName = "";
        this.docChunks = [];
        this.status = DocumentationQueryResponse_Status.UNSPECIFIED;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options2) {
        return new _DocumentationQueryResponse().fromBinary(bytes, options2);
      }
      static fromJson(jsonValue, options2) {
        return new _DocumentationQueryResponse().fromJson(jsonValue, options2);
      }
      static fromJsonString(jsonString, options2) {
        return new _DocumentationQueryResponse().fromJsonString(jsonString, options2);
      }
      static equals(a, b2) {
        return proto3.util.equals(_DocumentationQueryResponse, a, b2);
      }
    };
    DocumentationQueryResponse.runtime = proto3;
    DocumentationQueryResponse.typeName = "aiserver.v1.DocumentationQueryResponse";
    DocumentationQueryResponse.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_identifier",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "doc_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "doc_chunks", kind: "message", T: DocumentationChunk, repeated: true },
      { no: 4, name: "status", kind: "enum", T: proto3.getEnumType(DocumentationQueryResponse_Status) }
    ]);
    (function(DocumentationQueryResponse_Status2) {
      DocumentationQueryResponse_Status2[DocumentationQueryResponse_Status2["UNSPECIFIED"] = 0] = "UNSPECIFIED";
      DocumentationQueryResponse_Status2[DocumentationQueryResponse_Status2["NOT_FOUND"] = 1] = "NOT_FOUND";
      DocumentationQueryResponse_Status2[DocumentationQueryResponse_Status2["SUCCESS"] = 2] = "SUCCESS";
      DocumentationQueryResponse_Status2[DocumentationQueryResponse_Status2["FAILURE"] = 3] = "FAILURE";
    })(DocumentationQueryResponse_Status || (DocumentationQueryResponse_Status = {}));
    proto3.util.setEnumType(DocumentationQueryResponse_Status, "aiserver.v1.DocumentationQueryResponse.Status", [
      { no: 0, name: "STATUS_UNSPECIFIED" },
      { no: 1, name: "STATUS_NOT_FOUND" },
      { no: 2, name: "STATUS_SUCCESS" },
      { no: 3, name: "STATUS_FAILURE" }
    ]);
  }
});

