// ../packages/proto/dist/generated/aiserver/v1/context_ast_pb.js
var ContextAST, ContainerTree, ContainerTreeNode, ContainerTreeNode_Symbol, ContainerTreeNode_Container, ContainerTreeNode_Blob, ContainerTreeNode_Reference;
var init_context_ast_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/context_ast_pb.js"() {
    "use strict";
    init_esm();
    ContextAST = class _ContextAST extends Message {
      constructor(data) {
        super();
        this.files = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContextAST().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContextAST().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContextAST().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContextAST, a, b2);
      }
    };
    ContextAST.runtime = proto3;
    ContextAST.typeName = "aiserver.v1.ContextAST";
    ContextAST.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "files", kind: "message", T: ContainerTree, repeated: true }
    ]);
    ContainerTree = class _ContainerTree extends Message {
      constructor(data) {
        super();
        this.relativeWorkspacePath = "";
        this.nodes = [];
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerTree().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerTree().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerTree().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTree, a, b2);
      }
    };
    ContainerTree.runtime = proto3;
    ContainerTree.typeName = "aiserver.v1.ContainerTree";
    ContainerTree.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 2, name: "nodes", kind: "message", T: ContainerTreeNode, repeated: true }
    ]);
    ContainerTreeNode = class _ContainerTreeNode extends Message {
      constructor(data) {
        super();
        this.node = { case: void 0 };
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerTreeNode().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerTreeNode().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerTreeNode().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode, a, b2);
      }
    };
    ContainerTreeNode.runtime = proto3;
    ContainerTreeNode.typeName = "aiserver.v1.ContainerTreeNode";
    ContainerTreeNode.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "container", kind: "message", T: ContainerTreeNode_Container, oneof: "node" },
      { no: 2, name: "blob", kind: "message", T: ContainerTreeNode_Blob, oneof: "node" },
      { no: 3, name: "symbol", kind: "message", T: ContainerTreeNode_Symbol, oneof: "node" }
    ]);
    ContainerTreeNode_Symbol = class _ContainerTreeNode_Symbol extends Message {
      constructor(data) {
        super();
        this.docString = "";
        this.value = "";
        this.references = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerTreeNode_Symbol().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerTreeNode_Symbol().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerTreeNode_Symbol().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Symbol, a, b2);
      }
    };
    ContainerTreeNode_Symbol.runtime = proto3;
    ContainerTreeNode_Symbol.typeName = "aiserver.v1.ContainerTreeNode.Symbol";
    ContainerTreeNode_Symbol.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_string",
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
      },
      { no: 6, name: "references", kind: "message", T: ContainerTreeNode_Reference, repeated: true },
      {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ContainerTreeNode_Container = class _ContainerTreeNode_Container extends Message {
      constructor(data) {
        super();
        this.docString = "";
        this.header = "";
        this.trailer = "";
        this.children = [];
        this.references = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerTreeNode_Container().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerTreeNode_Container().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerTreeNode_Container().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Container, a, b2);
      }
    };
    ContainerTreeNode_Container.runtime = proto3;
    ContainerTreeNode_Container.typeName = "aiserver.v1.ContainerTreeNode.Container";
    ContainerTreeNode_Container.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "doc_string",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "header",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "trailer",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 5, name: "children", kind: "message", T: ContainerTreeNode, repeated: true },
      { no: 6, name: "references", kind: "message", T: ContainerTreeNode_Reference, repeated: true },
      {
        no: 7,
        name: "score",
        kind: "scalar",
        T: 1
        /* ScalarType.DOUBLE */
      }
    ]);
    ContainerTreeNode_Blob = class _ContainerTreeNode_Blob extends Message {
      constructor(data) {
        super();
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerTreeNode_Blob().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerTreeNode_Blob().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerTreeNode_Blob().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Blob, a, b2);
      }
    };
    ContainerTreeNode_Blob.runtime = proto3;
    ContainerTreeNode_Blob.typeName = "aiserver.v1.ContainerTreeNode.Blob";
    ContainerTreeNode_Blob.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "value", kind: "scalar", T: 9, opt: true }
    ]);
    ContainerTreeNode_Reference = class _ContainerTreeNode_Reference extends Message {
      constructor(data) {
        super();
        this.value = "";
        this.relativeWorkspacePath = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _ContainerTreeNode_Reference().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _ContainerTreeNode_Reference().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _ContainerTreeNode_Reference().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_ContainerTreeNode_Reference, a, b2);
      }
    };
    ContainerTreeNode_Reference.runtime = proto3;
    ContainerTreeNode_Reference.typeName = "aiserver.v1.ContainerTreeNode.Reference";
    ContainerTreeNode_Reference.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "value",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "relative_workspace_path",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      }
    ]);
  }
});

