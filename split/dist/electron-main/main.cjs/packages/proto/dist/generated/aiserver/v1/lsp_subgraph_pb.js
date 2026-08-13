// ../packages/proto/dist/generated/aiserver/v1/lsp_subgraph_pb.js
var LspSubgraphPosition, LspSubgraphRange, LspSubgraphContextItem, LspSubgraphFullContext;
var init_lsp_subgraph_pb = __esm({
  "../packages/proto/dist/generated/aiserver/v1/lsp_subgraph_pb.js"() {
    "use strict";
    init_esm();
    LspSubgraphPosition = class _LspSubgraphPosition extends Message {
      constructor(data) {
        super();
        this.line = 0;
        this.character = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSubgraphPosition().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSubgraphPosition().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSubgraphPosition().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphPosition, a, b2);
      }
    };
    LspSubgraphPosition.runtime = proto3;
    LspSubgraphPosition.typeName = "aiserver.v1.LspSubgraphPosition";
    LspSubgraphPosition.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "character",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    LspSubgraphRange = class _LspSubgraphRange extends Message {
      constructor(data) {
        super();
        this.startLine = 0;
        this.startCharacter = 0;
        this.endLine = 0;
        this.endCharacter = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSubgraphRange().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSubgraphRange().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSubgraphRange().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphRange, a, b2);
      }
    };
    LspSubgraphRange.runtime = proto3;
    LspSubgraphRange.typeName = "aiserver.v1.LspSubgraphRange";
    LspSubgraphRange.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "start_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 2,
        name: "start_character",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 3,
        name: "end_line",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      },
      {
        no: 4,
        name: "end_character",
        kind: "scalar",
        T: 5
        /* ScalarType.INT32 */
      }
    ]);
    LspSubgraphContextItem = class _LspSubgraphContextItem extends Message {
      constructor(data) {
        super();
        this.type = "";
        this.content = "";
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSubgraphContextItem().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSubgraphContextItem().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSubgraphContextItem().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphContextItem, a, b2);
      }
    };
    LspSubgraphContextItem.runtime = proto3;
    LspSubgraphContextItem.typeName = "aiserver.v1.LspSubgraphContextItem";
    LspSubgraphContextItem.fields = proto3.util.newFieldList(() => [
      { no: 1, name: "uri", kind: "scalar", T: 9, opt: true },
      {
        no: 2,
        name: "type",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 3,
        name: "content",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 4, name: "range", kind: "message", T: LspSubgraphRange, opt: true }
    ]);
    LspSubgraphFullContext = class _LspSubgraphFullContext extends Message {
      constructor(data) {
        super();
        this.uri = "";
        this.symbolName = "";
        this.positions = [];
        this.contextItems = [];
        this.score = 0;
        proto3.util.initPartial(data, this);
      }
      static fromBinary(bytes, options) {
        return new _LspSubgraphFullContext().fromBinary(bytes, options);
      }
      static fromJson(jsonValue, options) {
        return new _LspSubgraphFullContext().fromJson(jsonValue, options);
      }
      static fromJsonString(jsonString, options) {
        return new _LspSubgraphFullContext().fromJsonString(jsonString, options);
      }
      static equals(a, b2) {
        return proto3.util.equals(_LspSubgraphFullContext, a, b2);
      }
    };
    LspSubgraphFullContext.runtime = proto3;
    LspSubgraphFullContext.typeName = "aiserver.v1.LspSubgraphFullContext";
    LspSubgraphFullContext.fields = proto3.util.newFieldList(() => [
      {
        no: 1,
        name: "uri",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      {
        no: 2,
        name: "symbol_name",
        kind: "scalar",
        T: 9
        /* ScalarType.STRING */
      },
      { no: 3, name: "positions", kind: "message", T: LspSubgraphPosition, repeated: true },
      { no: 4, name: "context_items", kind: "message", T: LspSubgraphContextItem, repeated: true },
      {
        no: 5,
        name: "score",
        kind: "scalar",
        T: 2
        /* ScalarType.FLOAT */
      }
    ]);
  }
});

