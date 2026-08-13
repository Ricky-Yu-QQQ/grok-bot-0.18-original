// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/field-list.js
var InternalFieldList;
var init_field_list = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@bufbuild+protobuf@1.10.1/node_modules/@bufbuild/protobuf/dist/esm/private/field-list.js"() {
    InternalFieldList = class {
      constructor(fields, normalizer) {
        this._fields = fields;
        this._normalizer = normalizer;
      }
      findJsonName(jsonName) {
        if (!this.jsonNames) {
          const t = {};
          for (const f2 of this.list()) {
            t[f2.jsonName] = t[f2.name] = f2;
          }
          this.jsonNames = t;
        }
        return this.jsonNames[jsonName];
      }
      find(fieldNo) {
        if (!this.numbers) {
          const t = {};
          for (const f2 of this.list()) {
            t[f2.no] = f2;
          }
          this.numbers = t;
        }
        return this.numbers[fieldNo];
      }
      list() {
        if (!this.all) {
          this.all = this._normalizer(this._fields);
        }
        return this.all;
      }
      byNumber() {
        if (!this.numbersAsc) {
          this.numbersAsc = this.list().concat().sort((a, b2) => a.no - b2.no);
        }
        return this.numbersAsc;
      }
      byMember() {
        if (!this.members) {
          this.members = [];
          const a = this.members;
          let o;
          for (const f2 of this.list()) {
            if (f2.oneof) {
              if (f2.oneof !== o) {
                o = f2.oneof;
                a.push(o);
              }
            } else {
              a.push(f2);
            }
          }
        }
        return this.members;
      }
    };
  }
});

